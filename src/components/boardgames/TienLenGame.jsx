import React, { useState, useEffect, useRef } from 'react';
import {
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Check,
  Eye,
  RefreshCw,
  Flame
} from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';
import {
  dealCards,
  sortCards,
  getCombination,
  canBeat,
  botChooseMove
} from '../../utils/tienlenLogic';

const BOT_NAMES = [
  { name: 'Nam Bịp', avatar: '🕶️', title: 'Thần Bài Chợ Lớn' },
  { name: 'Lan Sát Phạt', avatar: '💃', title: 'Bà Trùm Tứ Quý' },
  { name: 'Tuấn Gà Mờ', avatar: '🐣', title: 'Tập Sự Chặt Heo' }
];

export default function TienLenGame({ currentUser, onBack }) {
  const [hands, setHands] = useState(() => dealCards());
  const [selectedCards, setSelectedCards] = useState([]);
  const [tableCards, setTableCards] = useState(null);
  const [prevTableCards, setPrevTableCards] = useState(null); // Xấp bài cũ nằm dưới tạo chiều sâu thật
  const [turn, setTurn] = useState(0);
  const [passedPlayers, setPassedPlayers] = useState(new Set());
  const [historyAnnounce, setHistoryAnnounce] = useState('Ván mới bắt đầu! Hãy đánh bài để mở vòng.');
  const [sortBy, setSortBy] = useState('rank');

  const [ranks, setRanks] = useState([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [botSay, setBotSay] = useState({});

  // Hiệu ứng đồ họa 3D & Xoay bàn
  const [is3DView, setIs3DView] = useState(true);
  const [tableRotation, setTableRotation] = useState(0); // 0, 90, 180, 270
  const [isShaking, setIsShaking] = useState(false);
  const [chatHeoFlash, setChatHeoFlash] = useState(false);

  const turnTimerRef = useRef(null);

  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';
  const playerAvatar = currentUser?.avatar || '🦁';

  const currentComb = tableCards?.combination || null;
  const validation = canBeat(currentComb, selectedCards);

  useEffect(() => {
    if (isGameOver || turn === 0) return;
    if (hands[turn].length === 0) {
      nextTurn();
      return;
    }
    const activeCurrentComb = passedPlayers.size >= 3 ? null : currentComb;
    turnTimerRef.current = setTimeout(() => {
      handleBotMove(turn, activeCurrentComb);
    }, 850 + Math.random() * 450);

    return () => clearTimeout(turnTimerRef.current);
  }, [turn, isGameOver, passedPlayers, currentComb]);

  const triggerChatHeoEffect = () => {
    setIsShaking(true);
    setChatHeoFlash(true);
    setTimeout(() => setIsShaking(false), 500);
    setTimeout(() => setChatHeoFlash(false), 1800);
  };

  const nextTurn = (newPassed = passedPlayers, currentLeaderIndex = tableCards?.playerIndex) => {
    let next = (turn + 1) % 4;
    let count = 0;
    while (hands[next].length === 0 && count < 4) {
      next = (next + 1) % 4;
      count++;
    }

    const playersRemainingInRound = [0, 1, 2, 3].filter(
      idx => hands[idx].length > 0 && !newPassed.has(idx)
    );

    if (playersRemainingInRound.length <= 1) {
      const roundWinner = playersRemainingInRound[0] !== undefined ? playersRemainingInRound[0] : (currentLeaderIndex ?? 0);
      setPrevTableCards(null);
      setTableCards(null);
      setPassedPlayers(new Set());
      setHistoryAnnounce(`🌟 ${getParticipantName(roundWinner)} thắng vòng & mở vòng mới!`);
      sound.playClick();
      setTurn(roundWinner);
      return;
    }

    setTurn(next);
  };

  const handleBotMove = (botIdx, activeComb) => {
    const botHand = hands[botIdx];
    const chosenCards = botChooseMove(botHand, activeComb);

    if (chosenCards && chosenCards.length > 0) {
      const comb = getCombination(chosenCards);
      const isChatHeo = activeComb?.isHeo && (comb.type === 'FOUR_OF_A_KIND' || comb.type === 'THREE_PAIRS_SEQUENCE' || comb.type === 'FOUR_PAIRS_SEQUENCE');

      const chosenIds = new Set(chosenCards.map(c => c.id));
      const remaining = botHand.filter(c => !chosenIds.has(c.id));
      const newHands = [...hands];
      newHands[botIdx] = remaining;
      setHands(newHands);

      if (tableCards) setPrevTableCards(tableCards.cards);
      setTableCards({ cards: chosenCards, playerIndex: botIdx, combination: comb, key: Date.now() });

      if (isChatHeo) {
        sound.playStreak();
        triggerChatHeoEffect();
        triggerBotChat(botIdx, '🔥 CHẶT HEO NÈ!');
        setHistoryAnnounce(`💥 ${BOT_NAMES[botIdx - 1].name} CHẶT HEO ngoạn mục!`);
      } else if (comb.isHeo) {
        sound.playWrong();
        triggerBotChat(botIdx, '🐷 Xuống Heo!');
        setHistoryAnnounce(`🐷 ${BOT_NAMES[botIdx - 1].name} đánh Heo ${comb.highestCard.label}${comb.highestCard.suitSymbol}!`);
      } else {
        sound.playClick();
        setHistoryAnnounce(`${BOT_NAMES[botIdx - 1].name} đánh ${comb.length} lá (${comb.highestCard.label}${comb.highestCard.suitSymbol})`);
      }

      if (remaining.length === 0) {
        handlePlayerFinished(botIdx);
      } else {
        nextTurn(passedPlayers, botIdx);
      }
    } else {
      const newPassed = new Set(passedPlayers);
      newPassed.add(botIdx);
      setPassedPlayers(newPassed);
      triggerBotChat(botIdx, Math.random() < 0.5 ? 'Bỏ lượt!' : 'Không đè được!');
      sound.playWrong();
      nextTurn(newPassed);
    }
  };

  const handlePlayerPlay = () => {
    if (!validation.valid || turn !== 0) return;

    const comb = validation.combination;
    const isChatHeo = validation.isChatHeo;

    const chosenIds = new Set(selectedCards.map(c => c.id));
    const remaining = hands[0].filter(c => !chosenIds.has(c.id));
    const newHands = [...hands];
    newHands[0] = remaining;
    setHands(newHands);

    if (tableCards) setPrevTableCards(tableCards.cards);
    setTableCards({ cards: selectedCards, playerIndex: 0, combination: comb, key: Date.now() });
    setSelectedCards([]);

    if (isChatHeo) {
      sound.playStreak();
      triggerChatHeoEffect();
      setHistoryAnnounce('🔥 BẠN VỪA CHẶT HEO THÀNH CÔNG! ĐỈNH CAO!');
    } else if (comb.isHeo) {
      sound.playClick();
      setHistoryAnnounce(`🐷 Bạn đánh Heo ${comb.highestCard.label}${comb.highestCard.suitSymbol}!`);
    } else {
      sound.playClick();
      setHistoryAnnounce(`Bạn đánh ${comb.length} lá (${comb.highestCard.label}${comb.highestCard.suitSymbol})`);
    }

    if (remaining.length === 0) {
      handlePlayerFinished(0);
    } else {
      nextTurn(passedPlayers, 0);
    }
  };

  const handlePlayerPass = () => {
    if (turn !== 0 || !tableCards) return;
    const newPassed = new Set(passedPlayers);
    newPassed.add(0);
    setPassedPlayers(newPassed);
    setSelectedCards([]);
    sound.playWrong();
    setHistoryAnnounce('Bạn đã bỏ lượt vòng này.');
    nextTurn(newPassed);
  };

  const handlePlayerFinished = (finisherIdx) => {
    const newRanks = [...ranks, finisherIdx];
    setRanks(newRanks);
    sound.playStreak();

    if (newRanks.length >= 3) {
      const all = [0, 1, 2, 3];
      const lastOne = all.find(idx => !newRanks.includes(idx));
      setRanks([...newRanks, lastOne]);
      setIsGameOver(true);
      return;
    }

    nextTurn(passedPlayers, finisherIdx);
  };

  const toggleSelectCard = (card) => {
    if (turn !== 0) return;
    sound.playClick();
    setSelectedCards(prev => {
      const exists = prev.some(c => c.id === card.id);
      return exists ? prev.filter(c => c.id !== card.id) : [...prev, card];
    });
  };

  const handleAutoHint = () => {
    const hint = botChooseMove(hands[0], currentComb);
    if (hint && hint.length > 0) {
      setSelectedCards(hint);
      sound.playClick();
    } else {
      alert('Không có bài nào trên tay đè được bàn hiện tại! Hãy Bỏ Lượt.');
    }
  };

  const handleSortHand = () => {
    sound.playClick();
    const newSort = sortBy === 'rank' ? 'suit' : 'rank';
    setSortBy(newSort);
    const newHands = [...hands];
    newHands[0] = sortCards(newHands[0], newSort);
    setHands(newHands);
  };

  const handleNewGame = () => {
    sound.playStreak();
    setHands(dealCards());
    setSelectedCards([]);
    setPrevTableCards(null);
    setTableCards(null);
    setPassedPlayers(new Set());
    setRanks([]);
    setIsGameOver(false);
    setTurn(0);
    setHistoryAnnounce('Ván mới bắt đầu! Đánh bài hợp lệ để mở vòng.');
  };

  const triggerBotChat = (botIdx, text) => {
    setBotSay(prev => ({ ...prev, [botIdx]: text }));
    setTimeout(() => {
      setBotSay(prev => {
        const next = { ...prev };
        delete next[botIdx];
        return next;
      });
    }, 2200);
  };

  const getParticipantName = (idx) => (idx === 0 ? playerName : BOT_NAMES[idx - 1]?.name || `Bot ${idx}`);

  // Render 1 lá bài Tây sắc nét như thật
  const renderRealisticCard = (card, { isSmall = false, isSelected = false, onClick = null, style = {} } = {}) => {
    const isRed = card.suit === 2 || card.suit === 3;
    const textColor = isRed ? 'text-red-600' : 'text-slate-900';

    return (
      <button
        key={card.id}
        type="button"
        onClick={onClick}
        style={style}
        className={`relative rounded-xl bg-gradient-to-br from-white via-slate-50 to-slate-100 border select-none flex flex-col justify-between transition-all duration-200 shrink-0 ${
          isSmall ? 'w-12 h-18 sm:w-15 sm:h-22 p-1.5' : 'w-14 h-22 sm:w-18 sm:h-28 p-1.5 sm:p-2'
        } ${
          isSelected
            ? 'border-amber-400 ring-4 ring-amber-400/70 shadow-[0_18px_30px_rgba(251,191,36,0.45)] z-30'
            : 'border-slate-300/90 shadow-[0_8px_18px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_24px_rgba(0,0,0,0.6)]'
        }`}
      >
        {/* Góc trên trái */}
        <div className={`flex flex-col items-center leading-none w-fit ${textColor}`}>
          <span className="text-xs sm:text-sm font-black tracking-tighter">{card.label}</span>
          <span className="text-[10px] sm:text-xs">{card.suitSymbol}</span>
        </div>

        {/* Tâm lá bài */}
        <div className={`text-2xl sm:text-4xl text-center leading-none drop-shadow-sm ${textColor}`}>
          {card.rank === 15 ? '🐷' : card.suitSymbol}
        </div>

        {/* Góc dưới phải đảo ngược */}
        <div className={`flex flex-col items-center leading-none w-fit self-end rotate-180 ${textColor}`}>
          <span className="text-xs sm:text-sm font-black tracking-tighter">{card.label}</span>
          <span className="text-[10px] sm:text-xs">{card.suitSymbol}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-3 space-y-3 animate-fade-in select-none">
      
      {/* Top Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-900/95 text-white border border-amber-500/30 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Quay lại sảnh game"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base text-amber-300 flex items-center gap-2">
              <span>🃏 TIẾN LÊN MIỀN NAM 3D</span>
            </h2>
            <p className="text-[10px] sm:text-[11px] text-emerald-300 font-mono">
              Sòng bài thật • Xoay góc bàn 3D • Cánh quạt xếp bài
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <button
            onClick={() => {
              sound.playClick();
              setIs3DView(v => !v);
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-black transition flex items-center gap-1 ${
              is3DView
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                : 'bg-slate-800 text-slate-200 border-slate-600'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{is3DView ? 'Góc 3D: BẬT' : 'Góc 2D'}</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setTableRotation(r => (r + 90) % 360);
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 transition active:scale-95"
            title="Xoay hướng bàn ngồi"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Xoay bàn ({tableRotation}°)</span>
          </button>

          <button
            onClick={handleSortHand}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Xếp: {sortBy === 'rank' ? 'Số' : 'Chất'}</span>
          </button>

          <button
            onClick={handleNewGame}
            className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black shadow-md flex items-center gap-1 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ván mới</span>
          </button>
        </div>
      </div>

      {/* =================================================
          SÒNG BÀI CASINO 3D TABLETOP (KHÔNG GIAN PERSPECTIVE)
          ================================================= */}
      <div className={`tabletop-scene py-2 ${isShaking ? 'animate-table-shake' : ''}`}>
        
        {/* BÀN GỖ & MẶT NỈ CÓ THỂ NGHIÊNG 3D VÀ XOAY GÓC */}
        <div
          className={`casino-wood-rim rounded-[48px] p-3 sm:p-5 mx-auto relative ${is3DView ? 'tabletop-3d' : 'tabletop-flat'}`}
        >
          {/* Khung mặt nỉ xanh hoàng gia */}
          <div className="casino-felt rounded-[38px] border-2 border-amber-400/40 min-h-[420px] sm:min-h-[460px] p-3 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-inner">
            
            {/* Đường chỉ vàng khâu nổi quanh mép bàn */}
            <div className="absolute inset-3 rounded-[30px] border border-dashed border-amber-400/25 pointer-events-none" />

            {/* Hiệu ứng nổ chữ CHẶT HEO */}
            {chatHeoFlash && (
              <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
                <div className="px-8 py-4 rounded-3xl bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 text-white font-black text-2xl sm:text-4xl shadow-[0_0_50px_rgba(244,63,94,0.9)] border-4 border-yellow-300 animate-bounce flex items-center gap-3">
                  <Flame className="w-8 h-8 fill-yellow-300 text-yellow-300" />
                  <span>CHẶT HEO!!!</span>
                </div>
              </div>
            )}

            {/* Lưới bàn xoay được góc */}
            <div
              className="flex-1 flex flex-col justify-between transition-transform duration-500"
              style={{ transform: `rotate(${tableRotation}deg)` }}
            >
              {/* BOT 2: ĐỐI DIỆN */}
              <div className="flex flex-col items-center relative z-10" style={{ transform: `rotate(-${tableRotation}deg)` }}>
                <div className={`px-3.5 py-2 rounded-2xl border backdrop-blur-md flex items-center gap-2.5 shadow-xl transition-all ${
                  turn === 2 ? 'bg-amber-500/30 border-amber-300 ring-4 ring-amber-400/40 scale-105' : 'bg-slate-950/75 border-white/15'
                }`}>
                  <ChibiAvatar variant="lan" size={44} isTurn={turn === 2} isSpeaking={!!botSay[2]} />
                  <div>
                    <div className="text-xs font-black text-white flex items-center gap-1.5">
                      <span>{BOT_NAMES[1].name}</span>
                      {passedPlayers.has(2) && <span className="px-1.5 py-0.2 rounded bg-rose-600 text-[9px] text-white">BỎ</span>}
                    </div>
                    <div className="text-[10px] font-mono text-amber-300">
                      {hands[2].length === 0 ? '🏆 ĐÃ VỀ' : `Còn ${hands[2].length} lá`}
                    </div>
                  </div>
                </div>
                {botSay[2] && (
                  <div className="mt-1 px-3 py-1 rounded-xl bg-amber-400 text-slate-950 font-black text-[11px] shadow-xl animate-pop">
                    💬 {botSay[2]}
                  </div>
                )}
                {/* Xấp bài úp hoa văn hoàng gia */}
                <div className="flex -space-x-4 mt-1.5">
                  {hands[2].slice(0, 8).map((_, i) => (
                    <div key={i} className="w-6 h-9 rounded-md card-back-pattern border border-amber-300/60 shadow-md" />
                  ))}
                </div>
              </div>

              {/* HÀNG GIỮA: BOT 1 + BÀI TRÊN BÀN + BOT 3 */}
              <div className="flex items-center justify-between gap-2 my-auto py-4">
                
                {/* BOT 1 */}
                <div className="flex flex-col items-center w-24 sm:w-32 relative z-10" style={{ transform: `rotate(-${tableRotation}deg)` }}>
                  <div className={`p-2 rounded-2xl border backdrop-blur-md flex items-center gap-2 shadow-xl transition-all ${
                    turn === 1 ? 'bg-amber-500/30 border-amber-300 ring-4 ring-amber-400/40 scale-105' : 'bg-slate-950/75 border-white/15'
                  }`}>
                    <ChibiAvatar variant="nam" size={40} isTurn={turn === 1} isSpeaking={!!botSay[1]} />
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-white truncate">{BOT_NAMES[0].name}</div>
                      <div className="text-[10px] font-mono text-amber-300">{hands[1].length} lá</div>
                      {passedPlayers.has(1) && <span className="px-1 rounded bg-rose-600 text-[9px] text-white font-bold">BỎ</span>}
                    </div>
                  </div>
                  {botSay[1] && (
                    <div className="mt-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[10px] shadow-lg animate-pop">
                      💬 {botSay[1]}
                    </div>
                  )}
                </div>

                {/* TRUNG TÂM BÀN: HIỂN THỊ BÀI ĐÃ ĐÁNH & XẤP BÀI CŨ */}
                <div className="flex-1 flex flex-col items-center justify-center relative min-h-[160px]" style={{ transform: `rotate(-${tableRotation}deg)` }}>
                  <div className="mb-3 px-3.5 py-1 rounded-full bg-black/55 border border-amber-400/30 text-amber-300 font-bold text-[11px] sm:text-xs shadow-md text-center">
                    {historyAnnounce}
                  </div>

                  <div className="relative flex items-center justify-center">
                    {/* Xấp bài lượt trước nằm mờ bên dưới tạo chiều sâu */}
                    {prevTableCards && prevTableCards.length > 0 && (
                      <div className="absolute -translate-x-4 -translate-y-2 flex -space-x-6 opacity-40 scale-90 -rotate-6 pointer-events-none">
                        {prevTableCards.map(c => renderRealisticCard(c, { isSmall: true }))}
                      </div>
                    )}

                    {/* Xấp bài mới đánh bay lên trên */}
                    {tableCards?.cards && tableCards.cards.length > 0 ? (
                      <div key={tableCards.key} className="relative z-10 flex items-center justify-center -space-x-4 sm:-space-x-5">
                        {tableCards.cards.map((c, idx) => {
                          const rot = (idx - (tableCards.cards.length - 1) / 2) * 5;
                          return renderRealisticCard(c, {
                            isSmall: false,
                            style: {
                              '--card-rot': `${rot}deg`,
                              transform: `rotate(${rot}deg)`
                            },
                            onClick: null
                          });
                        })}
                      </div>
                    ) : (
                      <div className="py-6 px-10 rounded-3xl border-2 border-dashed border-amber-400/25 text-emerald-200/50 text-xs font-bold">
                        ✨ Chờ đánh bài mở vòng
                      </div>
                    )}
                  </div>
                </div>

                {/* BOT 3 */}
                <div className="flex flex-col items-center w-24 sm:w-32 relative z-10" style={{ transform: `rotate(-${tableRotation}deg)` }}>
                  <div className={`p-2 rounded-2xl border backdrop-blur-md flex items-center gap-2 shadow-xl transition-all ${
                    turn === 3 ? 'bg-amber-500/30 border-amber-300 ring-4 ring-amber-400/40 scale-105' : 'bg-slate-950/75 border-white/15'
                  }`}>
                    <ChibiAvatar variant="tuan" size={40} isTurn={turn === 3} isSpeaking={!!botSay[3]} />
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-white truncate">{BOT_NAMES[2].name}</div>
                      <div className="text-[10px] font-mono text-amber-300">{hands[3].length} lá</div>
                      {passedPlayers.has(3) && <span className="px-1 rounded bg-rose-600 text-[9px] text-white font-bold">BỎ</span>}
                    </div>
                  </div>
                  {botSay[3] && (
                    <div className="mt-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[10px] shadow-lg animate-pop">
                      💬 {botSay[3]}
                    </div>
                  )}
                </div>
              </div>

              {/* VỊ TRÍ ĐÁY BÀN */}
              <div className="text-center text-[11px] font-bold text-emerald-200/70" style={{ transform: `rotate(-${tableRotation}deg)` }}>
                {turn === 0 ? '⚡ ĐẾN LƯỢT BẠN ĐÁNH BÀI!' : `Đang chờ ${getParticipantName(turn)} ra bài...`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================
          KHU VỰC CẦM BÀI CÁNH QUẠT & NÚT ĐIỀU KHIỂN CỦA BẠN
          ================================================= */}
      <div className="rounded-3xl bg-slate-900/95 border border-slate-700/80 p-4 shadow-2xl space-y-3">
        
        {/* Thanh Thông Báo Chi Tiết Bộ Bài Đang Chọn (Minh bạch luật) */}
        {selectedCards.length > 0 && (
          <div className="text-center">
            <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-black border ${
              validation.valid
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-rose-500/20 border-rose-400 text-rose-300'
            }`}>
              {validation.valid
                ? `✓ Hợp lệ: ${
                    validation.combination?.type === 'SINGLE' ? 'Lá lẻ' :
                    validation.combination?.type === 'PAIR' ? 'Đôi' :
                    validation.combination?.type === 'TRIPLE' ? 'Sám cô' :
                    validation.combination?.type === 'STRAIGHT' ? `Sảnh ${validation.combination.length} lá` :
                    validation.combination?.type === 'FOUR_OF_A_KIND' ? '🔥 TỨ QUÝ' :
                    validation.combination?.type === 'THREE_PAIRS_SEQUENCE' ? '🔥 3 ĐÔI THÔNG' :
                    '🔥 4 ĐÔI THÔNG'
                  }${validation.isChatHeo ? ' (CHẶT HEO!)' : ''}`
                : `✗ ${validation.reason || 'Chưa hợp lệ'}`}
            </span>
          </div>
        )}

        {/* Hàng nút đánh bài */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-black text-white mr-2">
            <ChibiAvatar variant="player" size={34} isTurn={turn === 0} />
            <span>{playerName}</span>
            {turn === 0 && <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />}
          </div>

          <button
            onClick={handlePlayerPlay}
            disabled={turn !== 0 || !validation.valid}
            className={`px-6 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-xl flex items-center gap-1.5 transition active:scale-95 ${
              turn === 0 && validation.valid
                ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 text-slate-950 shadow-emerald-500/40 hover:brightness-110 animate-bounce'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>ĐÁNH BÀI ({selectedCards.length})</span>
          </button>

          <button
            onClick={handlePlayerPass}
            disabled={turn !== 0 || !tableCards}
            className="px-4 py-2.5 rounded-2xl bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 font-bold text-xs sm:text-sm transition active:scale-95 disabled:opacity-40"
          >
            BỎ LƯỢT
          </button>

          <button
            onClick={handleAutoHint}
            disabled={turn !== 0}
            className="px-4 py-2.5 rounded-2xl bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/40 font-bold text-xs transition active:scale-95 disabled:opacity-40"
          >
            💡 Gợi ý
          </button>
        </div>

        {/* XẾP BÀI CÁNH QUẠT CONG TỰ NHIÊN (FAN LAYOUT) */}
        <div className="flex items-end justify-center -space-x-5 sm:-space-x-6 pt-8 pb-3 overflow-x-auto px-4">
          {hands[0].map((card, idx) => {
            const isSelected = selectedCards.some(c => c.id === card.id);
            const total = hands[0].length;
            const mid = (total - 1) / 2;
            const offset = idx - mid;
            const angle = offset * 2.3; // Góc xòe cánh quạt
            const archY = Math.abs(offset) * 1.6; // Độ cong vòng cung

            return renderRealisticCard(card, {
              isSmall: false,
              isSelected,
              onClick: () => toggleSelectCard(card),
              style: {
                transform: isSelected
                  ? `translateY(-28px) rotate(${angle}deg) scale(1.06)`
                  : `translateY(${archY}px) rotate(${angle}deg)`,
                transformOrigin: 'bottom center'
              }
            });
          })}
        </div>
      </div>

      {/* POPUP KẾT QUẢ */}
      {isGameOver && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border-2 border-amber-500/80 p-6 text-center shadow-2xl space-y-5 animate-pop">
            <div className="text-5xl animate-bounce">🏆</div>
            <h3 className="text-2xl font-black text-amber-400">VÁN ĐẤU HOÀN TẤT!</h3>
            <div className="space-y-2 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-left">
              {ranks.map((playerIdx, rankPos) => {
                const medal = rankPos === 0 ? '🥇 NHẤT' : rankPos === 1 ? '🥈 NHÌ' : rankPos === 2 ? '🥉 BA' : '💀 BÉT';
                return (
                  <div key={playerIdx} className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold ${
                    playerIdx === 0 ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}>
                    <span>{medal} • {getParticipantName(playerIdx)}</span>
                    <span className="text-amber-400 font-mono">
                      {rankPos === 0 ? '+1.000 Xu' : rankPos === 1 ? '+500 Xu' : rankPos === 2 ? '+200 Xu' : '-500 Xu'}
                    </span>
                  </div>
                );
              })}
            </div>
            <button onClick={handleNewGame} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black">
              Chơi Ván Mới ➔
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
