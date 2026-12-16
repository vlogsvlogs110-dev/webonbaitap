import React, { useState } from 'react';
import { ArrowLeft, Coins, Dices, Sparkles } from 'lucide-react';
import { sound } from '../../utils/sound';

const FACES = [
  { id: 'nai', name: 'Nai', emoji: '🦌', bg: 'from-amber-700 via-amber-800 to-orange-950', border: 'border-amber-400/50' },
  { id: 'bau', name: 'Bầu', emoji: '🍐', bg: 'from-emerald-600 via-emerald-700 to-teal-950', border: 'border-emerald-400/50' },
  { id: 'ga', name: 'Gà', emoji: '🐓', bg: 'from-rose-600 via-red-700 to-rose-950', border: 'border-rose-400/50' },
  { id: 'ca', name: 'Cá', emoji: '🐟', bg: 'from-sky-500 via-blue-700 to-indigo-950', border: 'border-sky-400/50' },
  { id: 'cua', name: 'Cua', emoji: '🦀', bg: 'from-orange-500 via-red-600 to-red-950', border: 'border-orange-400/50' },
  { id: 'tom', name: 'Tôm', emoji: '🦐', bg: 'from-pink-500 via-rose-600 to-purple-950', border: 'border-pink-400/50' }
];

export default function BauCuaGame({ currentUser, onBack }) {
  const [coins, setCoins] = useState(1000);
  const [bets, setBets] = useState({});
  const [dice, setDice] = useState([FACES[1], FACES[4], FACES[5]]);
  const [isShaking, setIsShaking] = useState(false);
  const [bowlClosed, setBowlClosed] = useState(false); // Hiệu ứng úp bát / mở bát
  const [resultMsg, setResultMsg] = useState('Đặt Xu vào chiếu linh vật rồi bấm XÓC BÁT!');

  const totalBet = Object.values(bets).reduce((a, b) => a + b, 0);

  const handleAddBet = (faceId) => {
    if (isShaking) return;
    const step = 100;
    if (coins < step) {
      alert('Bạn không đủ Xu! Bấm +1.000 Xu Free nếu hết tiền nhé.');
      return;
    }
    sound.playClick();
    setCoins(c => c - step);
    setBets(prev => ({ ...prev, [faceId]: (prev[faceId] || 0) + step }));
  };

  const handleClearBets = () => {
    if (isShaking) return;
    sound.playClick();
    setCoins(c => c + totalBet);
    setBets({});
  };

  const handleRoll = () => {
    if (isShaking) return;
    if (totalBet === 0) {
      alert('Hãy đặt cược ít nhất 100 Xu vào linh vật trước khi Xóc nhé!');
      return;
    }

    setBowlClosed(true);
    setIsShaking(true);
    sound.playClick();
    setResultMsg('🥁 Đang úp bát xóc mạnh... Chờ mở bát!');

    setTimeout(() => {
      const r1 = FACES[Math.floor(Math.random() * 6)];
      const r2 = FACES[Math.floor(Math.random() * 6)];
      const r3 = FACES[Math.floor(Math.random() * 6)];
      const rolled = [r1, r2, r3];
      setDice(rolled);
      setIsShaking(false);
      setBowlClosed(false); // Nhấc bát lên lộ kết quả!

      let winTotal = 0;
      Object.entries(bets).forEach(([faceId, amount]) => {
        const matches = rolled.filter(f => f.id === faceId).length;
        if (matches > 0) winTotal += amount + amount * matches;
      });

      if (winTotal > 0) {
        setCoins(c => c + winTotal);
        sound.playStreak();
        setResultMsg(`🎉 MỞ BÁT: ${r1.emoji} ${r2.emoji} ${r3.emoji} — Trúng lớn +${winTotal.toLocaleString('vi-VN')} Xu!`);
      } else {
        sound.playWrong();
        setResultMsg(`😢 MỞ BÁT: ${r1.emoji} ${r2.emoji} ${r3.emoji} — Trượt rồi, thử lại nhé!`);
      }

      setBets({});
    }, 1100);
  };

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
              <span>🦀 BẦU CUA TÔM CÁ 3D</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-600 text-white font-black">Lễ Hội Tết</span>
            </h2>
            <p className="text-[11px] text-amber-200/80 font-mono">Đặt chip 100 Xu • Úp bát sứ xóc thật • Trúng x2 / x3 / x4</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-black flex items-center gap-1.5 shadow-inner">
            <Coins className="w-4 h-4" />
            <span>{coins.toLocaleString('vi-VN')} Xu</span>
          </div>
          {coins === 0 && totalBet === 0 && (
            <button onClick={() => { sound.playStreak(); setCoins(1000); }} className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black animate-bounce">
              +1.000 Xu Free
            </button>
          )}
        </div>
      </div>

      {/* Sới Bầu Cua trên bàn gỗ 3D */}
      <div className="tabletop-scene py-1">
        <div className="casino-wood-rim rounded-[40px] p-3 sm:p-5 tabletop-3d">
          <div className="rounded-[32px] bg-gradient-to-br from-red-950 via-rose-950 to-amber-950 border-2 border-amber-400/50 p-4 sm:p-6 shadow-inner space-y-6 text-center relative overflow-hidden">
            {/* Viền vàng trang trí Tết */}
            <div className="absolute inset-3 rounded-[24px] border border-dashed border-amber-400/30 pointer-events-none" />

            {/* ĐĨA SỨ & BÁT SỨ ÚP MỞ */}
            <div className="relative flex flex-col items-center justify-center pt-2 space-y-3 z-10">
              <div className="relative w-64 h-28 flex items-center justify-center">
                {/* Đĩa sứ trắng viền vàng */}
                <div className="w-60 h-24 rounded-full bg-gradient-to-b from-white via-slate-100 to-slate-300 border-4 border-amber-400 shadow-[0_14px_30px_rgba(0,0,0,0.7),inset_0_-4px_8px_rgba(0,0,0,0.2)] flex items-center justify-center gap-3 px-4">
                  {dice.map((d, i) => (
                    <div key={i} className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-300 shadow-lg flex items-center justify-center text-3xl animate-pop">
                      {d.emoji}
                    </div>
                  ))}
                </div>

                {/* Chiếc Bát Sứ úp lên khi đang xóc */}
                <div
                  className={`absolute inset-x-4 top-0 h-24 rounded-t-full rounded-b-3xl bg-gradient-to-br from-amber-100 via-white to-amber-200 border-4 border-indigo-900 shadow-2xl flex flex-col items-center justify-center transition-all duration-500 ${
                    bowlClosed
                      ? 'translate-y-0 opacity-100 scale-100'
                      : '-translate-y-16 opacity-0 scale-90 pointer-events-none'
                  } ${isShaking ? 'animate-table-shake' : ''}`}
                >
                  <div className="w-12 h-3 rounded-full bg-indigo-900/80 mb-1" />
                  <span className="text-xs font-black text-indigo-950 tracking-widest uppercase">🐉 BÁT SỨ 🐉</span>
                </div>
              </div>

              <div className="px-5 py-2 rounded-full bg-black/60 border border-amber-400/30 text-xs sm:text-sm font-black text-amber-300 shadow-lg">
                {resultMsg}
              </div>
            </div>

            {/* 6 Ô CHIẾU LINH VẬT */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 relative z-10">
              {FACES.map(f => {
                const betAmt = bets[f.id] || 0;
                return (
                  <button
                    key={f.id}
                    onClick={() => handleAddBet(f.id)}
                    disabled={isShaking}
                    className={`p-4 rounded-3xl bg-gradient-to-br ${f.bg} border-2 transition-all flex flex-col items-center justify-center gap-1.5 shadow-xl relative overflow-hidden ${
                      betAmt > 0 ? 'border-amber-300 ring-4 ring-amber-400/50 scale-105' : `${f.border} hover:scale-105`
                    }`}
                  >
                    <span className="text-4xl sm:text-5xl drop-shadow-[0_6px_8px_rgba(0,0,0,0.5)]">{f.emoji}</span>
                    <span className="text-sm sm:text-base font-black text-white uppercase tracking-wider">{f.name}</span>

                    {betAmt > 0 ? (
                      <div className="px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 font-black text-xs shadow-lg flex items-center gap-1 animate-pop">
                        <span>🪙</span>
                        <span>{betAmt} Xu</span>
                      </div>
                    ) : (
                      <span className="text-[10px] text-amber-200/70 font-bold">+100 Xu</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Thanh điều khiển */}
            <div className="flex items-center justify-center gap-3 pt-1 relative z-10">
              <button
                onClick={handleClearBets}
                disabled={isShaking || totalBet === 0}
                className="px-5 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-white/15 text-slate-200 font-bold text-xs sm:text-sm disabled:opacity-40 transition"
              >
                Hoàn tiền cược
              </button>

              <button
                onClick={handleRoll}
                disabled={isShaking || totalBet === 0}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 hover:brightness-110 text-slate-950 font-black text-sm sm:text-base shadow-2xl shadow-amber-500/30 flex items-center gap-2 transition active:scale-95 disabled:opacity-50"
              >
                <Dices className="w-5 h-5" />
                <span>{isShaking ? 'ĐANG XÓC BÁT...' : `ÚP BÁT & XÓC NGAY! (${totalBet} Xu)`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
