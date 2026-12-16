import React, { useState } from 'react';
import { ArrowLeft, Coins, RotateCcw, Hand, PlusCircle } from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';

const SUITS = [
  { sym: '♠', color: 'text-slate-900' },
  { sym: '♣', color: 'text-emerald-700' },
  { sym: '♦', color: 'text-rose-600' },
  { sym: '♥', color: 'text-red-600' }
];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function createBlackjackDeck() {
  const deck = [];
  let id = 0;
  for (const r of RANKS) {
    for (const s of SUITS) {
      deck.push({ id: id++, rank: r, suit: s.sym, color: s.color });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function calcScore(hand) {
  let score = 0;
  let aces = 0;
  for (const c of hand) {
    if (c.rank === 'A') {
      aces++;
      score += 11;
    } else if (['J', 'Q', 'K'].includes(c.rank)) {
      score += 10;
    } else {
      score += Number(c.rank);
    }
  }
  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }
  return score;
}

export default function BlackjackGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';
  const initRound = () => {
    const d = createBlackjackDeck();
    const pHand = [d.pop(), d.pop()];
    const bHand = [d.pop(), d.pop()];
    return { deck: d, pHand, bHand };
  };

  const [state, setState] = useState(initRound);
  const [coins, setCoins] = useState(1000);
  const [bet] = useState(100);
  const [phase, setPhase] = useState('PLAYING');
  const [resultMsg, setResultMsg] = useState('Chọn RÚT BÀI để kéo thêm hoặc DỪNG (XÉT) để đọ điểm với Nhà Cái!');

  const pScore = calcScore(state.pHand);
  const bScore = calcScore(state.bHand);

  const handleHit = () => {
    if (phase !== 'PLAYING') return;
    const newDeck = [...state.deck];
    const card = newDeck.pop();
    const newPHand = [...state.pHand, card];
    const nextScore = calcScore(newPHand);

    sound.playClick();
    setState({ ...state, deck: newDeck, pHand: newPHand });

    if (nextScore > 21) {
      setPhase('DONE');
      setCoins(c => Math.max(0, c - bet));
      sound.playWrong();
      setResultMsg(`💥 QUẮC RỒI (${nextScore} điểm)! Bạn bị trừ -${bet} Xu!`);
    } else if (newPHand.length === 5 && nextScore <= 21) {
      setPhase('DONE');
      setCoins(c => c + bet * 2);
      sound.playStreak();
      setResultMsg(`🌟 NGŨ LINH (${nextScore} điểm)! Thắng gấp đôi +${bet * 2} Xu!`);
    }
  };

  const handleStand = () => {
    if (phase !== 'PLAYING') return;
    let newDeck = [...state.deck];
    let newBHand = [...state.bHand];
    let botScore = calcScore(newBHand);

    while (botScore < 16 && newBHand.length < 5) {
      newBHand.push(newDeck.pop());
      botScore = calcScore(newBHand);
    }

    setState({ ...state, deck: newDeck, bHand: newBHand });
    setPhase('DONE');

    if (pScore < 16) {
      setCoins(c => Math.max(0, c - bet));
      sound.playWrong();
      setResultMsg(`⚠️ Bạn chưa đủ tuổi (dưới 16 điểm) -> Thua -${bet} Xu!`);
      return;
    }

    if (botScore > 21 || pScore > botScore) {
      setCoins(c => c + bet);
      sound.playStreak();
      setResultMsg(`🏆 BẠN THẮNG (${pScore} vs ${botScore > 21 ? 'Quắc' : botScore})! +${bet} Xu!`);
    } else if (pScore === botScore) {
      sound.playClick();
      setResultMsg(`🤝 HÒA NHAU (${pScore} điểm)! Bảo toàn tiền cược.`);
    } else {
      setCoins(c => Math.max(0, c - bet));
      sound.playWrong();
      setResultMsg(`😢 NHÀ CÁI THẮNG (${botScore} vs ${pScore})! -${bet} Xu!`);
    }
  };

  const handleNewRound = () => {
    sound.playClick();
    setState(initRound());
    setPhase('PLAYING');
    setResultMsg('Ván mới bắt đầu! Hãy Rút bài hoặc Dừng lại.');
  };

  const renderCard = (c, hidden = false) => (
    <div
      key={c.id}
      className={`w-16 h-24 sm:w-20 sm:h-28 rounded-2xl border-2 shadow-[0_12px_24px_rgba(0,0,0,0.55)] flex flex-col justify-between p-2 transition-transform hover:-translate-y-1.5 ${
        hidden
          ? 'card-back-pattern border-amber-300/80 items-center justify-center'
          : 'bg-gradient-to-br from-white via-slate-50 to-slate-100 border-slate-300 animate-card-throw'
      }`}
    >
      {hidden ? (
        <div className="w-10 h-14 rounded border border-amber-300/40 flex items-center justify-center text-amber-200 font-black">★</div>
      ) : (
        <>
          <div className={`text-sm font-black leading-none ${c.color}`}>{c.rank}{c.suit}</div>
          <div className={`text-3xl text-center leading-none ${c.color}`}>{c.suit}</div>
          <div className={`text-sm font-black leading-none text-right rotate-180 ${c.color}`}>{c.rank}</div>
        </>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-3 space-y-4 animate-fade-in select-none">
      {/* Header */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/95 text-white border border-amber-500/40 shadow-xl">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base text-amber-300 flex items-center gap-2">
              <span>🂡 XÌ DÁCH 3D (BLACKJACK 21)</span>
            </h2>
            <p className="text-[11px] text-emerald-300 font-mono">Đủ 16–21 điểm • Ngũ linh • Đọ bài Nhà Cái</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center gap-1">
            <Coins className="w-3.5 h-3.5" />
            <span>{coins.toLocaleString('vi-VN')} Xu</span>
          </div>
          <button onClick={handleNewRound} className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ván mới</span>
          </button>
        </div>
      </div>

      {/* Bàn Xì Dách 3D */}
      <div className="tabletop-scene py-1">
        <div className="casino-wood-rim rounded-[40px] p-3 sm:p-5 tabletop-3d">
          <div className="casino-felt rounded-[32px] border-2 border-amber-400/40 p-5 sm:p-8 shadow-inner space-y-7 text-center relative">
            <div className="absolute inset-3 rounded-[24px] border border-dashed border-amber-400/25 pointer-events-none" />

            {/* Nhà cái */}
            <div className="space-y-2.5 relative z-10 flex flex-col items-center">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-950/70 border border-white/15 text-xs font-black text-amber-300">
                <ChibiAvatar variant="nam" size={32} />
                <span>NHÀ CÁI BOT {phase === 'DONE' ? `(${bScore} điểm)` : '(Bài úp)'}</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                {state.bHand.map((c, idx) => renderCard(c, phase === 'PLAYING' && idx === 1))}
              </div>
            </div>

            {/* Thông báo kết quả */}
            <div className="relative z-10 px-5 py-2.5 rounded-full bg-black/60 border border-amber-400/30 text-xs sm:text-sm font-black text-amber-300 max-w-lg mx-auto shadow-lg">
              {resultMsg}
            </div>

            {/* Bài của Bạn */}
            <div className="space-y-3 relative z-10 flex flex-col items-center">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-slate-950/70 border border-emerald-400/30 text-xs font-black text-emerald-300">
                <ChibiAvatar variant="player" size={32} isTurn={phase === 'PLAYING'} />
                <span>{playerName} ({pScore} điểm {pScore > 21 ? '💥 QUẮC' : ''})</span>
              </div>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                {state.pHand.map(c => renderCard(c, false))}
              </div>
            </div>

            {/* Nút hành động */}
            <div className="flex items-center justify-center gap-3 pt-1 relative z-10">
              {phase === 'PLAYING' ? (
                <>
                  <button
                    onClick={handleHit}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-sm shadow-xl flex items-center gap-2 hover:brightness-110 active:scale-95 transition"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>RÚT BÀI</span>
                  </button>
                  <button
                    onClick={handleStand}
                    className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-xl flex items-center gap-2 active:scale-95 transition"
                  >
                    <Hand className="w-4 h-4" />
                    <span>DỪNG (XÉT BÀI)</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleNewRound}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-sm shadow-xl hover:brightness-110 active:scale-95 transition"
                >
                  Chơi Ván Tiếp Theo ➔
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
