import React, { useState } from 'react';
import { ArrowLeft, Dices, RotateCcw, Trophy, Coins } from 'lucide-react';
import { sound } from '../../utils/sound';

const CAMELS = [
  { id: 'red', name: 'Lạc Đà Đỏ', color: 'bg-rose-500 border-rose-300', text: 'text-rose-400', emoji: '🐪' },
  { id: 'blue', name: 'Lạc Đà Xanh', color: 'bg-blue-500 border-blue-300', text: 'text-blue-400', emoji: '🐪' },
  { id: 'yellow', name: 'Lạc Đà Vàng', color: 'bg-amber-400 border-amber-200', text: 'text-amber-300', emoji: '🐪' },
  { id: 'green', name: 'Lạc Đà Lục', color: 'bg-emerald-500 border-emerald-300', text: 'text-emerald-400', emoji: '🐪' },
  { id: 'purple', name: 'Lạc Đà Tím', color: 'bg-purple-500 border-purple-300', text: 'text-purple-400', emoji: '🐪' }
];

const TRACK_LENGTH = 15;

export default function CamelUpGame({ currentUser, onBack }) {
  // Vị trí của từng lạc đà: mảng 16 ô, mỗi ô là một stack [camelId_dưới, ..., camelId_trên]
  const createInitialTrack = () => {
    const track = Array.from({ length: TRACK_LENGTH + 1 }, () => []);
    // Đặt ngẫu nhiên các lạc đà ở ô 1..3
    CAMELS.forEach(c => {
      const pos = Math.floor(Math.random() * 3) + 1;
      track[pos].push(c.id);
    });
    return track;
  };

  const [track, setTrack] = useState(createInitialTrack);
  const [coins, setCoins] = useState(500);
  const [selectedBet, setSelectedBet] = useState(null); // camelId
  const [rolledInLeg, setRolledInLeg] = useState([]); // các lạc đà đã chạy trong chặng
  const [lastRoll, setLastRoll] = useState(null);
  const [winner, setWinner] = useState(null);
  const [log, setLog] = useState('🐪 Đặt cược chú lạc đà sẽ dẫn đầu, rồi bấm Lắc Kim Tự Tháp!');

  // Tìm vị trí và thứ hạng hiện tại của lạc đà (trên cùng của ô cao nhất là đứng đầu)
  const getLeaderboard = (currentTrack = track) => {
    const order = [];
    for (let pos = TRACK_LENGTH; pos >= 0; pos--) {
      const stack = currentTrack[pos];
      if (stack.length > 0) {
        for (let s = stack.length - 1; s >= 0; s--) {
          order.push({ id: stack[s], pos });
        }
      }
    }
    return order;
  };

  const handleRollPyramid = () => {
    if (winner) return;
    if (!selectedBet) {
      alert('Hãy chọn đặt cược 1 chú lạc đà ở bên dưới trước khi lắc xúc xắc nhé!');
      return;
    }

    // Chọn ngẫu nhiên 1 lạc đà chưa chạy trong chặng này
    let available = CAMELS.filter(c => !rolledInLeg.includes(c.id));
    if (available.length === 0) {
      available = CAMELS;
    }
    const chosen = available[Math.floor(Math.random() * available.length)];
    const steps = Math.floor(Math.random() * 3) + 1; // 1, 2 hoặc 3 bước

    // Tìm vị trí hiện tại của chosen
    let fromPos = 0;
    let stackIndex = 0;
    for (let i = 0; i <= TRACK_LENGTH; i++) {
      const idx = track[i].indexOf(chosen.id);
      if (idx !== -1) {
        fromPos = i;
        stackIndex = idx;
        break;
      }
    }

    // Nhấc chosen và TẤT CẢ lạc đà đang cõng trên lưng nó!
    const newTrack = track.map(arr => [...arr]);
    const movingGroup = newTrack[fromPos].splice(stackIndex);
    const toPos = Math.min(TRACK_LENGTH, fromPos + steps);
    newTrack[toPos].push(...movingGroup);

    setTrack(newTrack);
    setLastRoll({ camel: chosen, steps, carried: movingGroup.length - 1 });
    sound.playClick();

    let msg = `🎲 ${chosen.name} tiến ${steps} ô` + (movingGroup.length > 1 ? ` (cõng theo ${movingGroup.length - 1} con trên lưng!)` : '!');

    // Kiểm tra về đích
    if (toPos >= TRACK_LENGTH) {
      const board = getLeaderboard(newTrack);
      const winCamel = CAMELS.find(c => c.id === board[0].id);
      setWinner(winCamel);
      if (winCamel.id === selectedBet) {
        setCoins(c => c + 500);
        sound.playStreak();
        msg = `🏆 ${winCamel.name} VỀ ĐÍCH ĐẦU TIÊN! BẠN THẮNG CƯỢC +500 XU!`;
      } else {
        setCoins(c => Math.max(0, c - 100));
        sound.playWrong();
        msg = `🏁 ${winCamel.name} về đích đầu tiên! Tiếc quá, bạn cược hụt rồi (-100 Xu).`;
      }
      setLog(msg);
      return;
    }

    const nextRolled = [...rolledInLeg, chosen.id];
    if (nextRolled.length >= 5) {
      // Hết 1 chặng
      const board = getLeaderboard(newTrack);
      const legLeader = CAMELS.find(c => c.id === board[0].id);
      if (legLeader.id === selectedBet) {
        setCoins(c => c + 150);
        sound.playStreak();
        msg += ` 🌟 Hết chặng: ${legLeader.name} dẫn đầu (+150 Xu)!`;
      } else {
        msg += ` 🌟 Hết chặng: ${legLeader.name} đang dẫn đầu!`;
      }
      setRolledInLeg([]);
    } else {
      setRolledInLeg(nextRolled);
    }

    setLog(msg);
  };

  const handleReset = () => {
    sound.playStreak();
    setTrack(createInitialTrack());
    setRolledInLeg([]);
    setLastRoll(null);
    setWinner(null);
    setLog('🐪 Chặng đua mới bắt đầu! Hãy chọn lạc đà bạn đặt niềm tin.');
  };

  const leaderboard = getLeaderboard();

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
              <span>🐪 ĐUA LẠC ĐÀ (CAMEL UP)</span>
            </h2>
            <p className="text-[11px] text-amber-300 font-mono">Đặt cược lạc đà • Nhảy cõng lưng nhau • Lắc kim tự tháp</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black flex items-center gap-1">
            <Coins className="w-3.5 h-3.5" />
            <span>{coins} Xu</span>
          </div>
          <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đua lại</span>
          </button>
        </div>
      </div>

      {/* Đường đua sa mạc */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-950 via-orange-950 to-slate-950 border-4 border-amber-500/40 p-4 sm:p-6 shadow-2xl space-y-6">
        <div className="text-center px-4 py-2 rounded-2xl bg-black/50 border border-amber-400/20 text-xs sm:text-sm font-bold text-amber-200">
          {log}
        </div>

        {/* 16 Ô Đường Đua */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {track.map((stack, idx) => (
            <div
              key={idx}
              className={`min-h-[84px] rounded-2xl border p-1.5 flex flex-col justify-between items-center relative ${
                idx === TRACK_LENGTH
                  ? 'bg-gradient-to-br from-amber-500/30 to-emerald-500/30 border-amber-400 ring-2 ring-amber-400/50'
                  : 'bg-slate-900/70 border-amber-700/40'
              }`}
            >
              <span className="text-[10px] font-mono font-bold text-amber-400/80">
                {idx === 0 ? 'START' : idx === TRACK_LENGTH ? '🏁 ĐÍCH' : `Ô ${idx}`}
              </span>

              {/* Xếp chồng các chú lạc đà theo chiều dọc */}
              <div className="flex flex-col-reverse items-center gap-0.5 my-auto">
                {stack.map((camelId) => {
                  const c = CAMELS.find(item => item.id === camelId);
                  return (
                    <div
                      key={camelId}
                      className={`px-2 py-0.5 rounded-lg ${c.color} text-white text-xs font-black shadow-md border flex items-center gap-1 animate-pop`}
                    >
                      <span>{c.emoji}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Khu vực Đặt cược & Lắc Kim Tự Tháp */}
        <div className="space-y-4 pt-2 border-t border-white/10">
          <div className="text-xs font-black text-white text-center uppercase tracking-wider">
            1. Chọn chú lạc đà bạn đặt cược dẫn đầu:
          </div>

          <div className="grid grid-cols-5 gap-2">
            {CAMELS.map(c => {
              const isSelected = selectedBet === c.id;
              const rank = leaderboard.findIndex(item => item.id === c.id) + 1;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedBet(c.id);
                  }}
                  className={`p-2 sm:p-3 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all ${
                    isSelected
                      ? `${c.color} text-white scale-105 shadow-xl ring-4 ring-white/50`
                      : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="text-[10px] sm:text-xs font-black truncate w-full text-center">{c.name.replace('Lạc Đà ', '')}</span>
                  <span className="text-[9px] font-mono opacity-80">Hạng #{rank}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={handleRollPyramid}
              disabled={!!winner}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:brightness-110 text-slate-950 font-black text-sm sm:text-base shadow-2xl shadow-amber-500/30 flex items-center gap-2 transition active:scale-95 disabled:opacity-50"
            >
              <Dices className="w-5 h-5" />
              <span>2. LẮC KIM TỰ THÁP XÚC XẮC!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
