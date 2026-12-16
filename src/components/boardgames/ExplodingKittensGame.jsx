import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Bomb, ShieldCheck, Eye, Zap, Shuffle } from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';

const CARD_TYPES = {
  DEFUSE: { type: 'DEFUSE', name: 'Gỡ Bom', emoji: '🔧', desc: 'Vô hiệu hóa Mèo Nổ!', color: 'from-emerald-500 to-teal-600' },
  SKIP: { type: 'SKIP', name: 'Bỏ Lượt', emoji: '🏃', desc: 'Không phải rút bài lượt này', color: 'from-sky-500 to-blue-600' },
  ATTACK: { type: 'ATTACK', name: 'Tấn Công', emoji: '⚔️', desc: 'Ép người kế rút 2 lượt!', color: 'from-rose-500 to-red-600' },
  SEE_FUTURE: { type: 'SEE_FUTURE', name: 'Tiên Tri', emoji: '🔮', desc: 'Xem trước 3 lá trên cùng', color: 'from-purple-500 to-indigo-600' },
  SHUFFLE: { type: 'SHUFFLE', name: 'Xáo Bài', emoji: '🌪️', desc: 'Xáo trộn toàn bộ xấp bài', color: 'from-amber-500 to-orange-600' },
  CAT: { type: 'CAT', name: 'Mèo Béo', emoji: '🐱', desc: 'Lá mèo vô hại giữ cho vui', color: 'from-slate-600 to-slate-700' },
  BOMB: { type: 'BOMB', name: 'MÈO NỔ!', emoji: '💣', desc: 'BÙM! Nổ tung ngay lập tức!', color: 'from-red-700 to-black' }
};

function buildGameDeck() {
  const cards = [];
  let id = 0;
  const add = (cardObj, count) => {
    for (let i = 0; i < count; i++) cards.push({ ...cardObj, id: id++ });
  };

  add(CARD_TYPES.SKIP, 4);
  add(CARD_TYPES.ATTACK, 3);
  add(CARD_TYPES.SEE_FUTURE, 4);
  add(CARD_TYPES.SHUFFLE, 3);
  add(CARD_TYPES.CAT, 6);

  // Xáo các lá thường trước khi chia
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  // Chia mỗi người 4 lá + 1 lá Defuse
  const pHand = [ ...cards.splice(0, 4), { ...CARD_TYPES.DEFUSE, id: id++ } ];
  const b1Hand = [ ...cards.splice(0, 4), { ...CARD_TYPES.DEFUSE, id: id++ } ];
  const b2Hand = [ ...cards.splice(0, 4), { ...CARD_TYPES.DEFUSE, id: id++ } ];

  // Nhét thêm 1 Defuse và 2 quả Mèo Nổ (vì có 3 người chơi -> 2 quả bom)
  cards.push({ ...CARD_TYPES.DEFUSE, id: id++ });
  cards.push({ ...CARD_TYPES.BOMB, id: id++ });
  cards.push({ ...CARD_TYPES.BOMB, id: id++ });

  // Xáo lại xấp bài rút
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return { deck: cards, hands: [pHand, b1Hand, b2Hand] };
}

export default function ExplodingKittensGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';

  const [gameState, setGameState] = useState(() => buildGameDeck());
  const [alive, setAlive] = useState([true, true, true]); // 0: Bạn, 1: Bot Mèo Đen, 2: Bot Mèo Cam
  const [turn, setTurn] = useState(0);
  const [drawsLeft, setDrawsLeft] = useState(1);
  const [logs, setLogs] = useState(['💣 Chào mừng tới Mèo Nổ! Cẩn thận kẻo bốc trúng Bom!']);
  const [futureCards, setFutureCards] = useState(null);
  const [winner, setWinner] = useState(null);

  const participants = [
    { name: playerName, avatar: currentUser?.avatar || '🦁' },
    { name: 'Mèo Đen', avatar: '🐈‍⬛' },
    { name: 'Mèo Cam', avatar: '🐈' }
  ];

  const addLog = (msg) => setLogs(prev => [msg, ...prev].slice(0, 6));

  // Check Winner
  useEffect(() => {
    const aliveIndices = alive.map((isA, idx) => isA ? idx : -1).filter(i => i !== -1);
    if (aliveIndices.length === 1 && !winner) {
      setWinner(participants[aliveIndices[0]]);
      sound.playStreak();
    }
  }, [alive, winner]);

  // BOT Turn
  useEffect(() => {
    if (winner || turn === 0 || !alive[turn]) return;

    const timer = setTimeout(() => {
      const botHand = gameState.hands[turn];
      // Bot ưu tiên dùng Skip hoặc Attack nếu có (>35% xác suất)
      const actionCard = botHand.find(c => ['SKIP', 'ATTACK', 'SHUFFLE'].includes(c.type));
      if (actionCard && Math.random() < 0.45) {
        playCard(turn, actionCard);
      } else {
        drawCard(turn);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [turn, drawsLeft, winner, alive, gameState]);

  const advanceTurn = (customNext = null, customDraws = 1) => {
    let next = customNext !== null ? customNext : (turn + 1) % 3;
    let guard = 0;
    while (!alive[next] && guard < 3) {
      next = (next + 1) % 3;
      guard++;
    }
    setTurn(next);
    setDrawsLeft(customDraws);
  };

  const playCard = (playerIdx, card) => {
    if (card.type === 'BOMB' || card.type === 'DEFUSE' || card.type === 'CAT') return;

    const pName = participants[playerIdx].name;
    // Bỏ lá bài vừa dùng
    const newHands = gameState.hands.map((h, idx) => idx === playerIdx ? h.filter(c => c.id !== card.id) : h);
    let newDeck = [...gameState.deck];

    if (card.type === 'SKIP') {
      sound.playClick();
      addLog(`🏃 ${pName} dùng Bỏ Lượt (Skip)! Thoát rút bài.`);
      setGameState({ deck: newDeck, hands: newHands });
      if (drawsLeft > 1) {
        setDrawsLeft(drawsLeft - 1);
      } else {
        advanceTurn();
      }
    } else if (card.type === 'ATTACK') {
      sound.playStreak();
      addLog(`⚔️ ${pName} dùng TẤN CÔNG! Người kế tiếp phải rút 2 lượt!`);
      setGameState({ deck: newDeck, hands: newHands });
      advanceTurn(null, 2);
    } else if (card.type === 'SHUFFLE') {
      sound.playClick();
      for (let i = newDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
      }
      addLog(`🌪️ ${pName} vừa Xáo Trộn toàn bộ xấp bài!`);
      setGameState({ deck: newDeck, hands: newHands });
    } else if (card.type === 'SEE_FUTURE') {
      sound.playClick();
      if (playerIdx === 0) {
        setFutureCards(newDeck.slice(0, 3));
      }
      addLog(`🔮 ${pName} dùng Tiên Tri soi 3 lá trên cùng!`);
      setGameState({ deck: newDeck, hands: newHands });
    }
  };

  const drawCard = (playerIdx) => {
    if (gameState.deck.length === 0) return;
    const pName = participants[playerIdx].name;
    const newDeck = [...gameState.deck];
    const drawn = newDeck.shift();

    if (drawn.type === 'BOMB') {
      // Kiểm tra có lá Gỡ Bom (DEFUSE) không
      const hand = gameState.hands[playerIdx];
      const defuseCard = hand.find(c => c.type === 'DEFUSE');

      if (defuseCard) {
        // Gỡ bom thành công và nhét lại bom vào vị trí ngẫu nhiên
        const updatedHand = hand.filter(c => c.id !== defuseCard.id);
        const newHands = gameState.hands.map((h, idx) => idx === playerIdx ? updatedHand : h);
        const insertPos = Math.floor(Math.random() * (newDeck.length + 1));
        newDeck.splice(insertPos, 0, drawn);

        setGameState({ deck: newDeck, hands: newHands });
        sound.playStreak();
        addLog(`🔧 HÚ HỒN! ${pName} rút trúng MÈO NỔ nhưng đã GỠ BOM thành công!`);
      } else {
        // BÙM! Nổ tung
        const newAlive = alive.map((a, idx) => idx === playerIdx ? false : a);
        setAlive(newAlive);
        setGameState({ deck: newDeck, hands: gameState.hands });
        sound.playWrong();
        addLog(`💥 BÙM!! ${pName} rút trúng MÈO NỔ và không có Gỡ Bom -> BAY MÀU!`);
        advanceTurn(null, 1);
        return;
      }
    } else {
      const newHands = gameState.hands.map((h, idx) => idx === playerIdx ? [...h, drawn] : h);
      setGameState({ deck: newDeck, hands: newHands });
      sound.playClick();
      addLog(`🃏 ${pName} rút 1 lá an toàn.`);
    }

    if (drawsLeft > 1) {
      setDrawsLeft(drawsLeft - 1);
    } else {
      advanceTurn(null, 1);
    }
  };

  const handleReset = () => {
    sound.playStreak();
    setGameState(buildGameDeck());
    setAlive([true, true, true]);
    setTurn(0);
    setDrawsLeft(1);
    setFutureCards(null);
    setWinner(null);
    setLogs(['💣 Ván Mèo Nổ mới đã bắt đầu! Chúc bạn may mắn!']);
  };

  const bombsCount = gameState.deck.filter(c => c.type === 'BOMB').length;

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
              <span>💣 MÈO NỔ (EXPLODING KITTENS)</span>
            </h2>
            <p className="text-[11px] text-rose-300 font-mono">Rút bài sinh tồn • Gỡ bom Defuse • Dùng thẻ phá đối thủ</p>
          </div>
        </div>
        <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center gap-1">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Chơi lại</span>
        </button>
      </div>

      {/* Arena 3D Tabletop */}
      <div className="tabletop-scene py-1">
        <div className="casino-wood-rim rounded-[40px] p-3 sm:p-5 tabletop-3d">
          <div className="rounded-[32px] bg-gradient-to-br from-rose-950 via-slate-900 to-amber-950 border-2 border-amber-400/40 p-4 sm:p-6 shadow-inner space-y-6">
        
        {/* Bots Status */}
        <div className="grid grid-cols-2 gap-3">
          {[1, 2].map(idx => (
            <div key={idx} className={`p-3 rounded-2xl border flex items-center justify-between ${
              !alive[idx] ? 'bg-black/40 border-rose-900 opacity-50' : turn === idx ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/40 scale-[1.02]' : 'bg-slate-900/80 border-slate-700'
            }`}>
              <div className="flex items-center gap-2.5">
                {alive[idx] ? <ChibiAvatar variant={idx === 1 ? 'nam' : 'lan'} size={42} isTurn={turn === idx} /> : <span className="text-3xl">💀</span>}
                <div>
                  <div className="text-xs font-black text-white">{participants[idx].name}</div>
                  <div className="text-[11px] font-mono text-amber-300">
                    {alive[idx] ? `Còn ${gameState.hands[idx].length} lá` : 'ĐÃ NỔ TUNG!'}
                  </div>
                </div>
              </div>
              {turn === idx && alive[idx] && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black animate-pulse">Đang rút...</span>}
            </div>
          ))}
        </div>

        {/* Central Deck & Logs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-3">
          <button
            onClick={() => turn === 0 && alive[0] && drawCard(0)}
            disabled={turn !== 0 || !alive[0] || !!winner}
            className="w-36 h-48 rounded-3xl bg-gradient-to-br from-rose-600 via-red-700 to-slate-900 border-4 border-amber-400/70 shadow-2xl flex flex-col items-center justify-center gap-2 hover:scale-105 active:scale-95 transition disabled:opacity-50 group"
          >
            <span className="text-5xl group-hover:animate-bounce">💣</span>
            <div className="text-sm font-black text-white uppercase">RÚT BÀI</div>
            <div className="text-[10px] font-mono text-amber-300 bg-black/50 px-2.5 py-0.5 rounded-full">
              Còn {gameState.deck.length} lá ({bombsCount} Bom)
            </div>
            {turn === 0 && drawsLeft > 1 && (
              <span className="text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-full font-black animate-pulse">
                Phải rút {drawsLeft} lượt!
              </span>
            )}
          </button>

          <div className="flex-1 w-full bg-black/50 rounded-2xl p-3.5 border border-white/10 space-y-1.5 max-h-48 overflow-y-auto">
            <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Diễn biến bàn chơi:</div>
            {logs.map((l, i) => (
              <div key={i} className={`text-xs ${i === 0 ? 'text-amber-300 font-bold' : 'text-slate-400'}`}>{l}</div>
            ))}
          </div>
        </div>

        {/* Future Vision Popup */}
        {futureCards && (
          <div className="p-3 rounded-2xl bg-purple-950/90 border border-purple-400 text-center space-y-2 animate-pop">
            <div className="text-xs font-black text-purple-300 flex items-center justify-center gap-2">
              <span>🔮 TIÊN TRI: 3 LÁ TRÊN CÙNG SẮP RÚT (Từ trái qua phải)</span>
              <button onClick={() => setFutureCards(null)} className="text-white bg-purple-700 px-2 py-0.5 rounded text-[10px]">Đóng</button>
            </div>
            <div className="flex items-center justify-center gap-3">
              {futureCards.map((c, i) => (
                <div key={i} className={`px-3 py-2 rounded-xl bg-gradient-to-br ${c.color} text-white text-xs font-bold shadow-lg`}>
                  <div>{c.emoji} {c.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Player Hand */}
        <div className="space-y-2 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-xs font-black text-white">
            <span>{participants[0].avatar} Bài của bạn ({gameState.hands[0].length} lá)</span>
            {turn === 0 && alive[0] && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 animate-pulse">
                LƯỢT BẠN: Dùng thẻ hoặc bấm RÚT BÀI để qua lượt!
              </span>
            )}
          </div>

          <div className="flex items-center justify-center flex-wrap gap-2.5">
            {gameState.hands[0].map((card) => {
              const isAction = ['SKIP', 'ATTACK', 'SEE_FUTURE', 'SHUFFLE'].includes(card.type);
              return (
                <button
                  key={card.id}
                  onClick={() => turn === 0 && alive[0] && isAction && playCard(0, card)}
                  disabled={turn !== 0 || !alive[0] || !isAction}
                  className={`w-24 sm:w-28 p-2.5 rounded-2xl bg-gradient-to-br ${card.color} border-2 border-white/40 text-white shadow-xl flex flex-col items-center text-center gap-1 transition ${
                    turn === 0 && isAction ? 'hover:-translate-y-2 cursor-pointer ring-2 ring-amber-300/60' : 'opacity-80 cursor-default'
                  }`}
                >
                  <span className="text-2xl">{card.emoji}</span>
                  <span className="text-xs font-black leading-tight">{card.name}</span>
                  <span className="text-[9px] text-white/80 leading-tight">{card.desc}</span>
                </button>
              );
            })}
          </div>
        </div>
          </div>
        </div>
      </div>

      {/* Winner */}
      {winner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 animate-pop">
            <div className="text-5xl animate-bounce">🏆</div>
            <h3 className="text-2xl font-black text-amber-400">{winner.avatar} {winner.name} SỐNG SÓT!</h3>
            <p className="text-xs text-slate-300">Chiến thắng vang dội trong Mèo Nổ!</p>
            <button onClick={handleReset} className="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black">
              Chơi ván mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
