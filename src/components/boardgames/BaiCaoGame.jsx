import React, { useState } from 'react';
import { ArrowLeft, Coins, RotateCcw, Eye } from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';

const SUITS = [
  { sym: '♠', color: 'text-slate-900' },
  { sym: '♣', color: 'text-emerald-700' },
  { sym: '♦', color: 'text-rose-600' },
  { sym: '♥', color: 'text-red-600' }
];
const RANKS = [
  { label: 'A', val: 1, rank: 1 },
  { label: '2', val: 2, rank: 2 },
  { label: '3', val: 3, rank: 3 },
  { label: '4', val: 4, rank: 4 },
  { label: '5', val: 5, rank: 5 },
  { label: '6', val: 6, rank: 6 },
  { label: '7', val: 7, rank: 7 },
  { label: '8', val: 8, rank: 8 },
  { label: '9', val: 9, rank: 9 },
  { label: '10', val: 0, rank: 10 },
  { label: 'J', val: 0, rank: 11 },
  { label: 'Q', val: 0, rank: 12 },
  { label: 'K', val: 0, rank: 13 }
];

function evaluateHand(cards) {
  const sorted = [...cards].sort((a, b) => a.rank - b.rank);
  const isSap = sorted[0].rank === sorted[1].rank && sorted[1].rank === sorted[2].rank;
  const isBaTay = sorted.every(c => c.rank >= 11);
  const isLieng = sorted[1].rank === sorted[0].rank + 1 && sorted[2].rank === sorted[1].rank + 1;

  if (isSap) return { power: 300 + sorted[0].rank, label: `🔥 SÁP ${sorted[0].label}!` };
  if (isLieng) return { power: 200 + sorted[2].rank, label: `⚡ LIÊNG ${sorted[0].label}-${sorted[1].label}-${sorted[2].label}!` };
  if (isBaTay) return { power: 150, label: '👑 BA TÂY (CÀO RÙA)!' };

  const nut = cards.reduce((sum, c) => sum + c.val, 0) % 10;
  return { power: nut, label: nut === 0 ? '💀 BÙ (0 nút)' : `${nut} Nút` };
}

function dealBaiCao() {
  const deck = [];
  let id = 0;
  for (const r of RANKS) {
    for (const s of SUITS) {
      deck.push({ id: id++, label: r.label, val: r.val, rank: r.rank, suit: s.sym, color: s.color });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return [deck.slice(0, 3), deck.slice(3, 6), deck.slice(6, 9), deck.slice(9, 12)];
}

export default function BaiCaoGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';
  const [hands, setHands] = useState(dealBaiCao);
  const [revealed, setRevealed] = useState([false, false, false]);
  const [showBots, setShowBots] = useState(false);
  const [coins, setCoins] = useState(1000);
  const [resultMsg, setResultMsg] = useState('Chạm vào từng lá bài để Nặn Bài hoặc bấm Lật Tất Cả!');

  const participants = [
    { name: playerName, variant: 'player' },
    { name: 'Chú Bảy', variant: 'nam' },
    { name: 'Cô Tư', variant: 'lan' },
    { name: 'Anh Hai', variant: 'tuan' }
  ];

  const handleFlipCard = (idx) => {
    if (showBots || revealed[idx]) return;
    sound.playClick();
    const next = revealed.map((v, i) => i === idx ? true : v);
    setRevealed(next);
    if (next.every(Boolean)) finishRound();
  };

  const handleRevealAll = () => {
    if (showBots) return;
    setRevealed([true, true, true]);
    finishRound();
  };

  const finishRound = () => {
    setShowBots(true);
    const evals = hands.map(h => evaluateHand(h));
    const maxPower = Math.max(...evals.map(e => e.power));
    const playerPower = evals[0].power;

    if (playerPower === maxPower) {
      const winnersCount = evals.filter(e => e.power === maxPower).length;
      const prize = winnersCount > 1 ? 100 : 300;
      setCoins(c => c + prize);
      sound.playStreak();
      setResultMsg(winnersCount > 1 ? `🤝 HÒA (${evals[0].label})! +${prize} Xu` : `🏆 BẠN ĂN TRỌN SỚI (${evals[0].label})! +${prize} Xu!`);
    } else {
      setCoins(c => Math.max(0, c - 100));
      sound.playWrong();
      const winnerIdx = evals.findIndex(e => e.power === maxPower);
      setResultMsg(`😢 ${participants[winnerIdx].name} thắng với ${evals[winnerIdx].label}! Bạn mất -100 Xu.`);
    }
  };

  const handleNewGame = () => {
    sound.playClick();
    setHands(dealBaiCao());
    setRevealed([false, false, false]);
    setShowBots(false);
    setResultMsg('Ván mới! Chạm từng lá để nặn bài hoặc Lật Tất Cả.');
  };

  const renderCard = (c, isHidden, onClick) => (
    <button
      key={c.id}
      type="button"
      onClick={onClick}
      className={`w-14 h-20 sm:w-18 sm:h-26 rounded-xl border-2 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex flex-col justify-between p-1.5 transition-all duration-300 ${
        isHidden
          ? 'card-back-pattern border-amber-300/80 items-center justify-center hover:-translate-y-2 hover:scale-105 cursor-pointer'
          : 'bg-gradient-to-br from-white via-slate-50 to-slate-100 border-slate-300 animate-pop'
      }`}
    >
      {isHidden ? (
        <div className="w-8 h-12 rounded border border-amber-300/40 flex items-center justify-center text-amber-200 font-black text-xs">
          ★
        </div>
      ) : (
        <>
          <div className={`text-xs sm:text-sm font-black leading-none text-left ${c.color}`}>{c.label}{c.suit}</div>
          <div className={`text-2xl sm:text-3xl text-center leading-none ${c.color}`}>{c.suit}</div>
          <div className={`text-xs sm:text-sm font-black leading-none text-right rotate-180 ${c.color}`}>{c.label}</div>
        </>
      )}
    </button>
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
              <span>🃏 BÀI CÀO 3 LÁ 3D (BA CÂY)</span>
            </h2>
            <p className="text-[11px] text-emerald-300 font-mono">Nặn từng lá bài • 9 nút • Ba Tây • Liêng • Sáp</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center gap-1">
            <Coins className="w-3.5 h-3.5" />
            <span>{coins.toLocaleString('vi-VN')} Xu</span>
          </div>
          <button onClick={handleNewGame} className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Chia lại</span>
          </button>
        </div>
      </div>

      {/* Sới Bài Cào trên bàn gỗ & nỉ xanh 3D */}
      <div className="tabletop-scene py-1">
        <div className="casino-wood-rim rounded-[40px] p-3 sm:p-5 tabletop-3d">
          <div className="casino-felt rounded-[32px] border-2 border-amber-400/40 p-4 sm:p-6 shadow-inner space-y-6 text-center relative">
            <div className="absolute inset-3 rounded-[24px] border border-dashed border-amber-400/25 pointer-events-none" />

            {/* 3 đối thủ */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 relative z-10">
              {[1, 2, 3].map(idx => {
                const evalRes = showBots ? evaluateHand(hands[idx]) : null;
                return (
                  <div key={idx} className="p-3 rounded-2xl bg-slate-950/65 backdrop-blur-md border border-white/15 space-y-2 flex flex-col items-center shadow-xl">
                    <div className="flex items-center gap-2">
                      <ChibiAvatar variant={participants[idx].variant} size={34} />
                      <span className="text-xs font-black text-white">{participants[idx].name}</span>
                    </div>
                    <div className="flex -space-x-4">
                      {hands[idx].map(c => renderCard(c, !showBots))}
                    </div>
                    {evalRes && (
                      <span className="text-[11px] font-black text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-400/40">
                        {evalRes.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="relative z-10 px-5 py-2 rounded-full bg-black/60 border border-amber-400/30 text-xs sm:text-sm font-black text-amber-300 max-w-lg mx-auto shadow-lg">
              {resultMsg}
            </div>

            {/* Bài của bạn */}
            <div className="space-y-3 pt-2 border-t border-white/15 flex flex-col items-center relative z-10">
              <div className="text-xs font-black text-emerald-300 flex items-center gap-2">
                <ChibiAvatar variant="player" size={34} />
                <span>Bài của {participants[0].name}</span>
                {revealed.every(Boolean) && (
                  <span className="px-3 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black shadow">
                    {evaluateHand(hands[0]).label}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-center gap-3">
                {hands[0].map((c, idx) => renderCard(c, !revealed[idx], () => handleFlipCard(idx)))}
              </div>

              {!showBots ? (
                <button
                  onClick={handleRevealAll}
                  className="px-7 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs sm:text-sm shadow-2xl flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition"
                >
                  <Eye className="w-4 h-4" />
                  <span>LẬT TẤT CẢ &amp; SO BÀI</span>
                </button>
              ) : (
                <button
                  onClick={handleNewGame}
                  className="px-8 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-sm shadow-2xl transition active:scale-95"
                >
                  Chơi Ván Mới ➔
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
