import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, RotateCcw, Sparkles, Flame } from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';

const COLORS = [
  { id: 'red', name: 'Đỏ', bg: 'bg-rose-600', border: 'border-rose-300', ring: 'ring-rose-500' },
  { id: 'blue', name: 'Xanh dương', bg: 'bg-blue-600', border: 'border-blue-300', ring: 'ring-blue-500' },
  { id: 'green', name: 'Xanh lá', bg: 'bg-emerald-600', border: 'border-emerald-300', ring: 'ring-emerald-500' },
  { id: 'yellow', name: 'Vàng', bg: 'bg-amber-500', border: 'border-amber-200', ring: 'ring-amber-400' }
];

const BOT_LIST = [
  { name: 'Mèo Ú', avatar: '🐱' },
  { name: 'Cáo Tinh', avatar: '🦊' },
  { name: 'Gấu Trúc', avatar: '🐼' }
];

function createUnoDeck() {
  const deck = [];
  let id = 0;
  for (const c of COLORS) {
    // 0-9
    for (let n = 0; n <= 9; n++) {
      deck.push({ id: id++, color: c.id, value: String(n), label: String(n), type: 'number' });
      if (n > 0) deck.push({ id: id++, color: c.id, value: String(n), label: String(n), type: 'number' });
    }
    // Chức năng: Skip, Reverse, +2
    ['🚫', '🔄', '+2'].forEach(sym => {
      deck.push({ id: id++, color: c.id, value: sym, label: sym, type: 'action' });
      deck.push({ id: id++, color: c.id, value: sym, label: sym, type: 'action' });
    });
  }
  // Wild & +4
  for (let i = 0; i < 4; i++) {
    deck.push({ id: id++, color: 'wild', value: 'WILD', label: '🌈', type: 'wild' });
    deck.push({ id: id++, color: 'wild', value: '+4', label: '+4', type: 'wild4' });
  }
  // Shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function UnoGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';

  const initGame = () => {
    const deck = createUnoDeck();
    const hands = [
      deck.splice(0, 7),
      deck.splice(0, 7),
      deck.splice(0, 7),
      deck.splice(0, 7)
    ];
    // Tìm 1 lá số làm lá mở đầu
    const firstIdx = deck.findIndex(c => c.type === 'number');
    const firstCard = firstIdx >= 0 ? deck.splice(firstIdx, 1)[0] : deck.pop();
    return { deck, hands, topCard: firstCard, activeColor: firstCard.color };
  };

  const initial = useRef(initGame());
  const [deck, setDeck] = useState(initial.current.deck);
  const [hands, setHands] = useState(initial.current.hands);
  const [topCard, setTopCard] = useState(initial.current.topCard);
  const [activeColor, setActiveColor] = useState(initial.current.activeColor);
  const [turn, setTurn] = useState(0);
  const [direction, setDirection] = useState(1); // 1: thuận, -1: ngược
  const [statusMsg, setStatusMsg] = useState('Đến lượt bạn! Đánh bài trùng màu hoặc trùng số.');
  const [pickColorModal, setPickColorModal] = useState(null); // Lưu lá bài wild chờ chọn màu
  const [winner, setWinner] = useState(null);
  const [unoCalled, setUnoCalled] = useState(false);

  const canPlayCard = (card) => {
    if (card.color === 'wild') return true;
    return card.color === activeColor || card.value === topCard.value;
  };

  const getNextPlayer = (fromTurn, dir = direction, steps = 1) => {
    return (fromTurn + dir * steps + 8) % 4;
  };

  // BOT tự động chơi
  useEffect(() => {
    if (winner || pickColorModal || turn === 0) return;

    const timer = setTimeout(() => {
      const botHand = hands[turn];
      const playable = botHand.find(c => canPlayCard(c));

      if (playable) {
        const chosenColor = playable.color === 'wild'
          ? COLORS[Math.floor(Math.random() * COLORS.length)].id
          : playable.color;
        executePlay(turn, playable, chosenColor);
      } else {
        // Rút 1 lá
        drawCards(turn, 1);
        setStatusMsg(`${BOT_LIST[turn - 1].name} rút 1 lá bài và qua lượt.`);
        sound.playWrong();
        setTurn(getNextPlayer(turn));
      }
    }, 950);

    return () => clearTimeout(timer);
  }, [turn, winner, pickColorModal, topCard, activeColor, direction, hands]);

  const drawCards = (playerIdx, count) => {
    setDeck(prevDeck => {
      let currentDeck = [...prevDeck];
      if (currentDeck.length < count) {
        currentDeck = [...currentDeck, ...createUnoDeck()];
      }
      const drawn = currentDeck.splice(0, count);
      setHands(prevHands => prevHands.map((h, idx) => idx === playerIdx ? [...h, ...drawn] : h));
      return currentDeck;
    });
  };

  const executePlay = (playerIdx, card, chosenColor) => {
    // Xóa lá bài khỏi tay người đánh
    const remaining = hands[playerIdx].filter(c => c.id !== card.id);
    const newHands = hands.map((h, idx) => idx === playerIdx ? remaining : h);
    setHands(newHands);
    setTopCard(card);
    setActiveColor(chosenColor);

    const pName = playerIdx === 0 ? playerName : BOT_LIST[playerIdx - 1].name;

    if (remaining.length === 0) {
      setWinner(pName);
      sound.playStreak();
      setStatusMsg(`🏆 ${pName} ĐÃ VỀ NHẤT VÀ CHIẾN THẮNG UNO!`);
      return;
    }

    if (remaining.length === 1 && playerIdx === 0 && !unoCalled) {
      // Quên hô UNO nhắc nhẹ
      setStatusMsg('⚠️ Bạn chỉ còn 1 lá! Nhớ bấm nút HÔ UNO nhé!');
    }

    sound.playClick();

    let nextDir = direction;
    let step = 1;

    if (card.value === '🔄') {
      nextDir = direction * -1;
      setDirection(nextDir);
      setStatusMsg(`🔄 ${pName} ĐỔI CHIỀU vòng chơi!`);
    } else if (card.value === '🚫') {
      step = 2;
      setStatusMsg(`🚫 ${pName} CẤM LƯỢT người kế tiếp!`);
    } else if (card.value === '+2') {
      const victim = getNextPlayer(playerIdx, nextDir, 1);
      drawCards(victim, 2);
      step = 2;
      setStatusMsg(`💥 ${pName} đánh +2! Người kế rút 2 lá & mất lượt!`);
      sound.playStreak();
    } else if (card.value === '+4') {
      const victim = getNextPlayer(playerIdx, nextDir, 1);
      drawCards(victim, 4);
      step = 2;
      setStatusMsg(`🔥 ${pName} tung lá +4 HỦY DIỆT! Đổi sang màu ${COLORS.find(c => c.id === chosenColor)?.name}!`);
      sound.playStreak();
    } else if (card.value === 'WILD') {
      setStatusMsg(`🌈 ${pName} đổi sang màu ${COLORS.find(c => c.id === chosenColor)?.name}!`);
    } else {
      setStatusMsg(`${pName} đánh lá ${card.label}`);
    }

    setTurn(getNextPlayer(playerIdx, nextDir, step));
  };

  const handlePlayerCardClick = (card) => {
    if (turn !== 0 || winner || !canPlayCard(card)) return;
    if (card.color === 'wild') {
      setPickColorModal(card);
    } else {
      executePlay(0, card, card.color);
    }
  };

  const handlePlayerDraw = () => {
    if (turn !== 0 || winner) return;
    sound.playWrong();
    drawCards(0, 1);
    setUnoCalled(false);
    setStatusMsg('Bạn đã rút 1 lá bài và chuyển lượt.');
    setTurn(getNextPlayer(0));
  };

  const handleReset = () => {
    sound.playStreak();
    const g = initGame();
    setDeck(g.deck);
    setHands(g.hands);
    setTopCard(g.topCard);
    setActiveColor(g.activeColor);
    setTurn(0);
    setDirection(1);
    setWinner(null);
    setPickColorModal(null);
    setUnoCalled(false);
    setStatusMsg('Ván UNO mới đã bắt đầu!');
  };

  const getColorStyle = (colorId) => {
    return COLORS.find(c => c.id === colorId) || { bg: 'bg-slate-800', border: 'border-white/40', name: 'Đa sắc' };
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-4 space-y-4 animate-fade-in select-none">
      {/* Header */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/90 text-white border border-slate-700 shadow-xl">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base flex items-center gap-2">
              <span>🎴 UNÔ CLASSIC</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-slate-950 font-black">4 Người</span>
            </h2>
            <p className="text-[11px] text-amber-300 font-mono">Đánh trùng màu hoặc số • +2 / +4 Hủy diệt</p>
          </div>
        </div>
        <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center gap-1">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Chia lại</span>
        </button>
      </div>

      {/* Bàn chơi UNO 3D Tabletop */}
      <div className="tabletop-scene py-1">
        <div className="casino-wood-rim rounded-[36px] p-2.5 sm:p-4 tabletop-3d">
          <div className="relative rounded-[28px] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 border-2 border-amber-400/30 p-4 sm:p-6 shadow-inner space-y-6">
        
        {/* 3 BOTs ở trên */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {BOT_LIST.map((bot, i) => {
            const idx = i + 1;
            const isTurn = turn === idx;
            const variants = ['nam', 'lan', 'tuan'];
            return (
              <div key={idx} className={`p-2.5 rounded-2xl border flex items-center justify-between transition-all ${
                isTurn ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/50 scale-105' : 'bg-slate-900/80 border-slate-700'
              }`}>
                <div className="flex items-center gap-2 min-w-0">
                  <ChibiAvatar variant={variants[i]} size={38} isTurn={isTurn} />
                  <div className="min-w-0">
                    <div className="text-xs font-black text-white truncate">{bot.name}</div>
                    <div className="text-[11px] font-mono text-amber-300">Còn {hands[idx].length} lá</div>
                  </div>
                </div>
                {hands[idx].length === 1 && (
                  <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px] font-black animate-bounce">UNO!</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Khu vực trung tâm: Bộ bài rút + Lá bài trên cùng */}
        <div className="flex flex-col items-center justify-center py-4 space-y-4">
          <div className="px-4 py-1.5 rounded-full bg-black/50 border border-white/10 text-xs font-bold text-amber-300 text-center">
            {statusMsg} • Chiều: {direction === 1 ? '➡️ Thuận' : '⬅️ Ngược'}
          </div>

          <div className="flex items-center justify-center gap-6 sm:gap-10">
            {/* Xấp Bài Rút */}
            <button
              onClick={handlePlayerDraw}
              disabled={turn !== 0 || !!winner}
              className="w-20 h-28 sm:w-24 sm:h-36 rounded-2xl bg-gradient-to-br from-slate-900 to-black border-4 border-white shadow-[0_12px_25px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center gap-1 hover:scale-105 active:scale-95 transition disabled:opacity-50 relative overflow-hidden"
            >
              <div className="w-16 h-24 rounded-full bg-rose-600/90 -rotate-12 flex items-center justify-center shadow-inner">
                <span className="text-xl font-black text-amber-300 italic drop-shadow">UNO</span>
              </div>
              <span className="text-[10px] font-bold text-slate-300 absolute bottom-1.5">Rút (+1)</span>
            </button>

            {/* Lá bài trên bàn thiết kế oval chéo */}
            <div className="relative">
              <div className={`w-22 h-32 sm:w-28 sm:h-40 rounded-2xl ${getColorStyle(activeColor).bg} border-4 border-white shadow-[0_16px_32px_rgba(0,0,0,0.6)] flex items-center justify-center relative overflow-hidden animate-card-throw`}>
                <div className="w-[88%] h-[68%] rounded-[50%] border-4 border-white/80 -rotate-12 flex items-center justify-center bg-black/15 shadow-inner">
                  <span className="text-white font-black text-4xl sm:text-5xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] rotate-12">{topCard.label}</span>
                </div>
                <span className="absolute top-1.5 left-2 text-xs font-black text-white">{topCard.label}</span>
                <span className="absolute bottom-1.5 right-2 text-xs font-black text-white rotate-180">{topCard.label}</span>
              </div>
              <div className="mt-1.5 text-center text-[11px] font-bold text-slate-300">
                Màu: <span className="text-white uppercase font-black">{getColorStyle(activeColor).name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Khu vực người chơi */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-black text-white">
              <span>{currentUser?.avatar || '🦁'} {playerName} ({hands[0].length} lá)</span>
              {turn === 0 && <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 animate-pulse">LƯỢT CỦA BẠN!</span>}
            </div>

            {hands[0].length <= 2 && (
              <button
                onClick={() => {
                  setUnoCalled(true);
                  sound.playStreak();
                  setStatusMsg(`📣 ${playerName} HÔ TO: UNÔ!!!`);
                }}
                className={`px-4 py-1.5 rounded-xl font-black text-xs shadow-lg transition active:scale-95 ${
                  unoCalled ? 'bg-emerald-500 text-slate-950' : 'bg-gradient-to-r from-rose-500 to-amber-500 text-white animate-bounce'
                }`}
              >
                {unoCalled ? '✓ ĐÃ HÔ UNO!' : '📣 HÔ UNO!'}
              </button>
            )}
          </div>

          <div className="flex items-center justify-center flex-wrap gap-2">
            {hands[0].map((card) => {
              const playable = turn === 0 && canPlayCard(card);
              const style = getColorStyle(card.color);
              return (
                <button
                  key={card.id}
                  onClick={() => handlePlayerCardClick(card)}
                  disabled={!playable}
                  className={`w-14 h-22 sm:w-16 sm:h-24 rounded-xl ${style.bg} border-2 border-white text-white font-black shadow-lg flex items-center justify-center relative overflow-hidden transition-all ${
                    playable
                      ? 'hover:-translate-y-4 cursor-pointer ring-2 ring-amber-300 shadow-[0_12px_20px_rgba(0,0,0,0.5)]'
                      : 'opacity-45 cursor-not-allowed'
                  }`}
                >
                  <div className="w-[86%] h-[68%] rounded-[50%] border-2 border-white/75 -rotate-12 flex items-center justify-center bg-black/15">
                    <span className="text-xl sm:text-2xl rotate-12 drop-shadow">{card.label}</span>
                  </div>
                  <span className="absolute top-0.5 left-1 text-[9px]">{card.label}</span>
                  <span className="absolute bottom-0.5 right-1 text-[9px] rotate-180">{card.label}</span>
                </button>
              );
            })}
          </div>
        </div>
          </div>
        </div>
      </div>

      {/* Modal chọn màu cho Wild / +4 */}
      {pickColorModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-white/20 rounded-3xl p-6 max-w-xs w-full text-center space-y-4 animate-pop">
            <h3 className="text-lg font-black text-white">Chọn màu muốn đổi:</h3>
            <div className="grid grid-cols-2 gap-3">
              {COLORS.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    const card = pickColorModal;
                    setPickColorModal(null);
                    executePlay(0, card, c.id);
                  }}
                  className={`py-4 rounded-2xl ${c.bg} text-white font-black shadow-lg hover:scale-105 transition`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Winner */}
      {winner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 animate-pop">
            <div className="text-5xl animate-bounce">🏆</div>
            <h3 className="text-2xl font-black text-amber-400">{winner} CHIẾN THẮNG!</h3>
            <p className="text-xs text-slate-300">Chúc mừng nhà vô địch UNO!</p>
            <button onClick={handleReset} className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black">
              Chơi ván mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
