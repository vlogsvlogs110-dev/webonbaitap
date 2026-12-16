import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Gem, Trophy, Sparkles, Check } from 'lucide-react';
import { sound } from '../../utils/sound';

const GEMS = [
  { id: 'white', name: 'Kim Cương', emoji: '💎', bg: 'bg-slate-100 text-slate-900 border-slate-300' },
  { id: 'blue', name: 'Sapphire', emoji: '🔵', bg: 'bg-blue-600 text-white border-blue-300' },
  { id: 'green', name: 'Lục Bảo', emoji: '🟢', bg: 'bg-emerald-600 text-white border-emerald-300' },
  { id: 'red', name: 'Ruby', emoji: '🔴', bg: 'bg-rose-600 text-white border-rose-300' },
  { id: 'black', name: 'Mã Não', emoji: '⚫', bg: 'bg-slate-800 text-white border-slate-500' }
];

// Tạo 12 thẻ mỏ ngọc (Level 1, 2, 3)
function generateCards() {
  const templates = [
    // Cấp 1 (0-1 điểm)
    { level: 1, points: 0, bonus: 'white', cost: { blue: 2, green: 1 } },
    { level: 1, points: 0, bonus: 'blue', cost: { white: 1, red: 2 } },
    { level: 1, points: 1, bonus: 'green', cost: { black: 3, red: 1 } },
    { level: 1, points: 1, bonus: 'red', cost: { blue: 2, green: 2 } },
    // Cấp 2 (1-3 điểm)
    { level: 2, points: 2, bonus: 'black', cost: { white: 3, blue: 2, green: 1 } },
    { level: 2, points: 2, bonus: 'white', cost: { red: 3, black: 2 } },
    { level: 2, points: 3, bonus: 'blue', cost: { blue: 4, green: 2 } },
    { level: 2, points: 2, bonus: 'green', cost: { white: 2, red: 2, black: 2 } },
    // Cấp 3 (3-5 điểm)
    { level: 3, points: 4, bonus: 'red', cost: { white: 3, blue: 3, green: 2 } },
    { level: 3, points: 5, bonus: 'black', cost: { red: 4, green: 3, blue: 1 } },
    { level: 3, points: 4, bonus: 'white', cost: { black: 4, red: 3 } },
    { level: 3, points: 5, bonus: 'green', cost: { white: 4, blue: 3, black: 2 } }
  ];
  return templates.map((t, idx) => ({ ...t, id: idx + 1 }));
}

const emptyWallet = () => ({ white: 0, blue: 0, green: 0, red: 0, black: 0 });

export default function SplendorGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';

  const [bank, setBank] = useState({ white: 5, blue: 5, green: 5, red: 5, black: 5 });
  const [boardCards, setBoardCards] = useState(generateCards);
  const [players, setPlayers] = useState([
    { id: 0, name: playerName, avatar: currentUser?.avatar || '🦁', isBot: false, gems: emptyWallet(), bonuses: emptyWallet(), points: 0 },
    { id: 1, name: 'Thương Nhân Marco', avatar: '🎩', isBot: true, gems: emptyWallet(), bonuses: emptyWallet(), points: 0 }
  ]);
  const [turn, setTurn] = useState(0);
  const [pickedGems, setPickedGems] = useState([]); // Danh sách gem đang chọn lấy trong lượt
  const [log, setLog] = useState('💎 Lấy 3 viên ngọc khác màu (hoặc 2 viên cùng màu) để mua Thẻ Mỏ đạt 15 điểm!');
  const [winner, setWinner] = useState(null);

  // Kiểm tra đủ điều kiện mua thẻ (ngọc + bonus chiết khấu)
  const canAfford = (player, card) => {
    for (const [gemId, needed] of Object.entries(card.cost)) {
      const totalHave = (player.gems[gemId] || 0) + (player.bonuses[gemId] || 0);
      if (totalHave < needed) return false;
    }
    return true;
  };

  // BOT AI tự động chơi
  useEffect(() => {
    if (winner || turn === 0) return;
    const timer = setTimeout(() => {
      const bot = players[1];
      // 1. Ưu tiên mua thẻ nhiều điểm nhất nếu đủ ngọc
      const affordable = boardCards.filter(c => canAfford(bot, c)).sort((a, b) => b.points - a.points);
      if (affordable.length > 0) {
        executeBuyCard(1, affordable[0]);
      } else {
        // 2. Lấy 3 viên ngọc khác màu từ ngân hàng
        const available = GEMS.filter(g => bank[g.id] > 0).slice(0, 3).map(g => g.id);
        if (available.length > 0) {
          executeTakeGems(1, available);
        } else {
          setTurn(0);
        }
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [turn, winner, players, boardCards, bank]);

  const executeTakeGems = (pIdx, gemList) => {
    const newBank = { ...bank };
    const newPlayers = players.map((p, idx) => {
      if (idx !== pIdx) return p;
      const nextGems = { ...p.gems };
      gemList.forEach(gId => {
        if (newBank[gId] > 0) {
          newBank[gId]--;
          nextGems[gId]++;
        }
      });
      return { ...p, gems: nextGems };
    });

    setBank(newBank);
    setPlayers(newPlayers);
    setPickedGems([]);
    sound.playClick();
    setLog(`${players[pIdx].name} đã lấy ${gemList.length} viên ngọc.`);
    setTurn(pIdx === 0 ? 1 : 0);
  };

  const executeBuyCard = (pIdx, card) => {
    const player = players[pIdx];
    const newBank = { ...bank };
    const nextGems = { ...player.gems };

    for (const [gemId, needed] of Object.entries(card.cost)) {
      const discount = player.bonuses[gemId] || 0;
      const toPay = Math.max(0, needed - discount);
      nextGems[gemId] -= toPay;
      newBank[gemId] += toPay;
    }

    const nextBonuses = { ...player.bonuses, [card.bonus]: (player.bonuses[card.bonus] || 0) + 1 };
    const nextPoints = player.points + card.points;

    const newPlayers = players.map((p, idx) =>
      idx === pIdx ? { ...p, gems: nextGems, bonuses: nextBonuses, points: nextPoints } : p
    );

    setBank(newBank);
    setPlayers(newPlayers);
    setBoardCards(prev => prev.filter(c => c.id !== card.id));
    setPickedGems([]);
    sound.playStreak();

    setLog(`✨ ${player.name} đã mua Thẻ Mỏ Cấp ${card.level} (+${card.points} điểm uy tín)!`);

    if (nextPoints >= 15) {
      setWinner(newPlayers[pIdx]);
    } else {
      setTurn(pIdx === 0 ? 1 : 0);
    }
  };

  const handleToggleGem = (gemId) => {
    if (turn !== 0 || winner || bank[gemId] <= 0) return;
    sound.playClick();

    // Cho phép chọn tối đa 3 viên khác màu, hoặc 2 viên cùng màu (nếu bank >= 4)
    if (pickedGems.includes(gemId)) {
      if (pickedGems.length === 1 && bank[gemId] >= 4) {
        setPickedGems([gemId, gemId]);
      } else {
        setPickedGems(pickedGems.filter(g => g !== gemId));
      }
    } else {
      // Nếu đã chọn 2 viên cùng màu thì không thêm màu khác
      if (pickedGems.length === 2 && pickedGems[0] === pickedGems[1]) return;
      if (pickedGems.length >= 3) return;
      setPickedGems([...pickedGems, gemId]);
    }
  };

  const handleReset = () => {
    sound.playStreak();
    setBank({ white: 5, blue: 5, green: 5, red: 5, black: 5 });
    setBoardCards(generateCards());
    setPlayers([
      { id: 0, name: playerName, avatar: currentUser?.avatar || '🦁', isBot: false, gems: emptyWallet(), bonuses: emptyWallet(), points: 0 },
      { id: 1, name: 'Thương Nhân Marco', avatar: '🎩', isBot: true, gems: emptyWallet(), bonuses: emptyWallet(), points: 0 }
    ]);
    setTurn(0);
    setPickedGems([]);
    setWinner(null);
    setLog('💎 Bàn Buôn Ngọc mới đã sẵn sàng!');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-4 space-y-4 animate-fade-in select-none">
      {/* Header */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/90 text-white border border-slate-700 shadow-xl">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base flex items-center gap-2">
              <span>💎 BUÔN NGỌC (SPLENDOR)</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500 text-slate-950 font-black">Mục tiêu 15đ</span>
            </h2>
            <p className="text-[11px] text-cyan-300 font-mono">Thu thập đá quý • Mua mỏ chiết khấu • Chạm 15 điểm Uy tín</p>
          </div>
        </div>
        <button onClick={handleReset} className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-black flex items-center gap-1">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Chơi lại</span>
        </button>
      </div>

      {/* Player Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {players.map((p, idx) => (
          <div key={p.id} className={`p-3.5 rounded-2xl border-2 transition-all space-y-2 ${
            turn === idx ? 'bg-teal-950/80 border-teal-400 ring-2 ring-teal-400/40 shadow-lg' : 'bg-slate-900/80 border-slate-700'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{p.avatar}</span>
                <span className="font-black text-sm text-white">{p.name}</span>
                {turn === idx && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black animate-pulse">Lượt đi</span>}
              </div>
              <div className="px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 font-black text-sm">
                🏆 {p.points} / 15đ
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {GEMS.map(g => (
                <div key={g.id} className="px-2 py-1 rounded-xl bg-black/40 border border-white/10 text-[11px] font-mono text-white flex items-center gap-1">
                  <span>{g.emoji}</span>
                  <span>{p.gems[g.id]}</span>
                  {p.bonuses[g.id] > 0 && <span className="text-emerald-400 font-bold">(+{p.bonuses[g.id]})</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bàn Ngọc & Thẻ Mỏ */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 border-4 border-teal-500/40 p-4 sm:p-6 shadow-2xl space-y-5">
        <div className="text-center px-4 py-2 rounded-2xl bg-black/50 border border-white/10 text-xs font-bold text-amber-300">
          {log}
        </div>

        {/* Ngân hàng Ngọc */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-2xl bg-black/30 border border-white/10">
          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            <span className="text-xs font-black text-slate-300 uppercase">Kho Ngọc:</span>
            {GEMS.map(g => {
              const countSelected = pickedGems.filter(id => id === g.id).length;
              return (
                <button
                  key={g.id}
                  onClick={() => handleToggleGem(g.id)}
                  disabled={turn !== 0 || bank[g.id] <= 0}
                  className={`px-3 py-2 rounded-2xl border-2 font-black text-xs flex items-center gap-1.5 transition hover:scale-105 active:scale-95 disabled:opacity-40 ${g.bg} ${
                    countSelected > 0 ? 'ring-4 ring-amber-400 scale-105' : ''
                  }`}
                >
                  <span>{g.emoji}</span>
                  <span>Còn {bank[g.id]}</span>
                  {countSelected > 0 && <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[10px]">+{countSelected}</span>}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => executeTakeGems(0, pickedGems)}
            disabled={turn !== 0 || pickedGems.length === 0}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-lg disabled:opacity-40 transition active:scale-95 shrink-0"
          >
            <Check className="w-4 h-4 inline mr-1" />
            Lấy {pickedGems.length} Ngọc
          </button>
        </div>

        {/* Lưới Thẻ Mỏ Ngọc */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {boardCards.map(card => {
            const affordable = turn === 0 && canAfford(players[0], card);
            const bonusGem = GEMS.find(g => g.id === card.bonus);
            return (
              <div
                key={card.id}
                className={`p-3 rounded-2xl border-2 flex flex-col justify-between gap-3 transition-all ${
                  affordable
                    ? 'bg-slate-800/95 border-emerald-400 ring-2 ring-emerald-400/30 shadow-xl'
                    : 'bg-slate-900/80 border-slate-700 opacity-85'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black text-amber-300">
                    {card.points > 0 ? `★ ${card.points}đ` : '0đ'}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white font-bold">
                    Cấp {card.level} • {bonusGem?.emoji}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {Object.entries(card.cost).map(([gId, amt]) => {
                    const gObj = GEMS.find(g => g.id === gId);
                    return (
                      <span key={gId} className="px-2 py-0.5 rounded-lg bg-black/50 text-xs font-mono text-white">
                        {gObj?.emoji} {amt}
                      </span>
                    );
                  })}
                </div>

                <button
                  onClick={() => executeBuyCard(0, card)}
                  disabled={!affordable}
                  className={`w-full py-2 rounded-xl font-black text-xs transition ${
                    affordable
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md active:scale-95'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {affordable ? 'Mua Thẻ Mỏ' : 'Chưa đủ ngọc'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {winner && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-emerald-400 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 animate-pop">
            <div className="text-5xl animate-bounce">👑</div>
            <h3 className="text-2xl font-black text-emerald-400">{winner.avatar} {winner.name} CHIẾN THẮNG!</h3>
            <p className="text-xs text-slate-300">Đã đạt {winner.points} điểm Uy tín trong Buôn Ngọc (Splendor)!</p>
            <button onClick={handleReset} className="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black">
              Chơi ván mới
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
