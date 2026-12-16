import React, { useState } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  Moon,
  Sun,
  Shield,
  Eye,
  Vote,
  MessageCircle,
  BookOpen,
  X,
  Skull,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { sound } from '../../utils/sound';
import { ChibiAvatar } from './ChibiCharacters';

const ROLES = {
  WEREWOLF: { id: 'WEREWOLF', name: 'Ma Sói', team: 'wolf', emoji: '🐺', color: 'from-rose-600 to-red-900', desc: 'Mỗi đêm cùng đồng bọn cắn 1 dân làng. Ban ngày giả danh người tốt!' },
  SEER: { id: 'SEER', name: 'Tiên Tri', team: 'village', emoji: '🔮', color: 'from-purple-600 to-indigo-900', desc: 'Mỗi đêm soi 1 người để biết chính xác là Ma Sói hay Phe Dân.' },
  GUARD: { id: 'GUARD', name: 'Bảo Vệ', team: 'village', emoji: '🛡️', color: 'from-sky-500 to-blue-800', desc: 'Mỗi đêm che chắn cho 1 người (không được bảo vệ 1 người 2 đêm liên tiếp).' },
  WITCH: { id: 'WITCH', name: 'Phù Thủy', team: 'village', emoji: '🧙‍♀️', color: 'from-emerald-600 to-teal-900', desc: 'Biết ai bị Sói cắn đêm nay! Có 1 Bình Cứu và 1 Bình Độc cực mạnh.' },
  HUNTER: { id: 'HUNTER', name: 'Thợ Săn', team: 'village', emoji: '🏹', color: 'from-amber-600 to-orange-900', desc: 'Khi bị chết (cắn hoặc treo cổ), được quyền bắn chết 1 kẻ khác theo cùng!' },
  JESTER: { id: 'JESTER', name: 'Thằng Ngố', team: 'jester', emoji: '🤡', color: 'from-pink-500 to-fuchsia-800', desc: 'Phe Thứ 3! Nếu lừa được cả làng treo cổ mình vào ban ngày -> Bạn THẮNG LUÔN!' },
  VILLAGER: { id: 'VILLAGER', name: 'Dân Làng', team: 'village', emoji: '🧑‍🌾', color: 'from-amber-500 to-yellow-700', desc: 'Phân tích phiếu bầu minh bạch để tìm ra Ma Sói!' }
};

const BOT_PROFILES = [
  { name: 'Anh Tèo', variant: 'nam', avatar: '🤠' },
  { name: 'Chị Tí', variant: 'lan', avatar: '👩' },
  { name: 'Bé Mít', variant: 'tuan', avatar: '👧' },
  { name: 'Ông Bưởi', variant: 'nam', avatar: '👴' },
  { name: 'Cô Na', variant: 'lan', avatar: '👩‍🎤' },
  { name: 'Chú Xoài', variant: 'tuan', avatar: '🧔' },
  { name: 'Bác Dừa', variant: 'nam', avatar: '🧓' },
  { name: 'Em Ổi', variant: 'lan', avatar: '🧑' }
];

function setupWerewolfGame(playerName, playerAvatar) {
  // 9 người chơi: 2 Ma Sói, 1 Tiên Tri, 1 Bảo Vệ, 1 Phù Thủy, 1 Thợ Săn, 1 Thằng Ngố, 2 Dân Làng
  const rolePool = [
    ROLES.WEREWOLF,
    ROLES.WEREWOLF,
    ROLES.SEER,
    ROLES.GUARD,
    ROLES.WITCH,
    ROLES.HUNTER,
    ROLES.JESTER,
    ROLES.VILLAGER,
    ROLES.VILLAGER
  ];
  for (let i = rolePool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rolePool[i], rolePool[j]] = [rolePool[j], rolePool[i]];
  }

  return [
    { id: 0, name: playerName, variant: 'player', avatar: playerAvatar, isBot: false, role: rolePool[0], alive: true },
    ...BOT_PROFILES.map((b, idx) => ({
      id: idx + 1,
      name: b.name,
      variant: b.variant,
      avatar: b.avatar,
      isBot: true,
      role: rolePool[idx + 1],
      alive: true
    }))
  ];
}

export default function WerewolfGame({ currentUser, onBack }) {
  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';
  const playerAvatar = currentUser?.avatar || '🦁';

  const [players, setPlayers] = useState(() => setupWerewolfGame(playerName, playerAvatar));
  const [phase, setPhase] = useState('REVEAL'); // 'REVEAL' | 'NIGHT' | 'WITCH_DECIDE' | 'DAY_DISCUSS' | 'DAY_VOTE' | 'HUNTER_SHOT' | 'GAME_OVER'
  const [dayCount, setDayCount] = useState(1);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [lastGuardedId, setLastGuardedId] = useState(null);
  const [seerNotes, setSeerNotes] = useState([]); // Sổ ghi chép Tiên Tri
  const [witchPotions, setWitchPotions] = useState({ heal: true, poison: true });
  const [pendingNightBite, setPendingNightBite] = useState(null); // Nạn nhân bị Sói cắn đêm nay (để Phù Thủy xem)
  const [pendingNightGuard, setPendingNightGuard] = useState(null);

  const [logs, setLogs] = useState(['🌙 Chào mừng tới Làng Vũ Đại (9 Người)! Lật bài xem thân phận bí mật của bạn.']);
  const [chatFeed, setChatFeed] = useState([]);
  const [voteBreakdown, setVoteBreakdown] = useState([]); // Minh bạch: [{ voter, target }]
  const [toastAlert, setToastAlert] = useState(null);
  const [showRoleGuide, setShowRoleGuide] = useState(false);
  const [winnerTeam, setWinnerTeam] = useState(null); // 'village' | 'wolf' | 'jester'

  const self = players[0];
  const isNight = phase === 'NIGHT' || phase === 'REVEAL' || phase === 'WITCH_DECIDE';

  const pushToast = (msg, type = 'info') => {
    setToastAlert({ msg, type });
    setTimeout(() => setToastAlert(null), 3500);
  };

  const addLog = (msg) => setLogs(prev => [msg, ...prev].slice(0, 12));

  const checkVictory = (currentPlayers) => {
    const aliveWolves = currentPlayers.filter(p => p.alive && p.role.team === 'wolf').length;
    const aliveNonWolves = currentPlayers.filter(p => p.alive && p.role.team !== 'wolf').length;

    if (aliveWolves === 0) {
      setWinnerTeam('village');
      setPhase('GAME_OVER');
      sound.playStreak();
      pushToast('☀️ PHE DÂN LÀNG CHIẾN THẮNG HOÀN TOÀN!', 'win');
      addLog('☀️ CHIẾN THẮNG! Toàn bộ Ma Sói đã bị tiêu diệt!');
      return true;
    }
    if (aliveWolves >= aliveNonWolves) {
      setWinnerTeam('wolf');
      setPhase('GAME_OVER');
      sound.playWrong();
      pushToast('🐺 MA SÓI ĐÃ THỐNG TRỊ NGÔI LÀNG!', 'danger');
      addLog('🐺 THẤT BẠI! Số lượng Ma Sói đã áp đảo Dân Làng!');
      return true;
    }
    return false;
  };

  // Bước 1 Ban Đêm: Xử lý Sói cắn + Bảo Vệ + Tiên Tri -> Nếu bạn là Phù Thủy còn sống thì chuyển qua pha WITCH_DECIDE
  const handleNightStepOne = (playerChoiceId = null) => {
    sound.playClick();
    const aliveList = players.filter(p => p.alive);
    const aliveNonWolves = aliveList.filter(p => p.role.team !== 'wolf');

    // 1. Ma Sói chọn nạn nhân
    let wolfVictimId = null;
    if (self.alive && self.role.id === 'WEREWOLF' && playerChoiceId !== null) {
      wolfVictimId = playerChoiceId;
    } else if (aliveNonWolves.length > 0) {
      wolfVictimId = aliveNonWolves[Math.floor(Math.random() * aliveNonWolves.length)].id;
    }

    // 2. Bảo Vệ chọn người che chắn (khác đêm trước)
    let guardedId = null;
    const guardPlayer = aliveList.find(p => p.role.id === 'GUARD');
    if (guardPlayer) {
      if (!guardPlayer.isBot && playerChoiceId !== null) {
        guardedId = playerChoiceId;
      } else {
        const validGuards = aliveList.filter(p => p.id !== lastGuardedId);
        guardedId = validGuards[Math.floor(Math.random() * validGuards.length)]?.id ?? null;
      }
      setLastGuardedId(guardedId);
    }

    // 3. Tiên Tri soi
    if (self.alive && self.role.id === 'SEER' && playerChoiceId !== null) {
      const target = players[playerChoiceId];
      const isWolf = target.role.team === 'wolf';
      setSeerNotes(prev => [{ day: dayCount, name: target.name, isWolf }, ...prev]);
      pushToast(`🔮 Kết quả soi ${target.name}: ${isWolf ? '🐺 LÀ MA SÓI!' : '🧑‍🌾 PHE DÂN LÀNG'}`, isWolf ? 'danger' : 'win');
    }

    // Nếu bạn là Phù Thủy còn sống -> Dừng lại cho Phù Thủy xem ai bị cắn & chọn Bình Cứu / Bình Độc!
    if (self.alive && self.role.id === 'WITCH' && (witchPotions.heal || witchPotions.poison)) {
      setPendingNightBite(wolfVictimId);
      setPendingNightGuard(guardedId);
      setSelectedTarget(null);
      setPhase('WITCH_DECIDE');
      return;
    }

    // Nếu không phải Phù Thủy -> Hoàn tất đêm luôn
    finalizeNight(wolfVictimId, guardedId, false, null);
  };

  // Bước 2 Ban Đêm (Hoàn tất Đêm & Sang Ngày)
  const finalizeNight = (wolfVictimId, guardedId, witchHealed = false, witchPoisonId = null) => {
    const aliveList = players.filter(p => p.alive);
    const deadIds = new Set();

    // Kiểm tra nạn nhân bị Sói cắn có được Bảo Vệ hoặc Phù Thủy cứu không
    if (wolfVictimId !== null && wolfVictimId !== guardedId && !witchHealed) {
      // Nếu có BOT Phù Thủy còn bình cứu -> 45% cứu
      const botWitch = aliveList.find(p => p.isBot && p.role.id === 'WITCH');
      if (botWitch && witchPotions.heal && Math.random() < 0.45) {
        setWitchPotions(prev => ({ ...prev, heal: false }));
        addLog('🧙‍♀️ Phù thủy đã bí mật dùng Bình Cứu Người đêm qua!');
      } else {
        deadIds.add(wolfVictimId);
      }
    }

    if (witchPoisonId !== null) {
      deadIds.add(witchPoisonId);
    }

    const updatedPlayers = players.map(p => deadIds.has(p.id) ? { ...p, alive: false } : p);
    setPlayers(updatedPlayers);
    setSelectedTarget(null);
    setPendingNightBite(null);

    if (deadIds.size === 0) {
      addLog(`☀️ Sáng ngày ${dayCount}: Đêm qua BÌNH YÊN, không ai bị chết!`);
      pushToast(`☀️ Sáng ngày ${dayCount}: Một đêm bình yên!`, 'win');
    } else {
      const names = Array.from(deadIds).map(id => updatedPlayers[id].name).join(', ');
      addLog(`☀️ Sáng ngày ${dayCount}: Kinh hoàng! ${names} đã tử vong trong đêm!`);
      pushToast(`💀 ${names} đã bị sát hại đêm qua!`, 'danger');
      sound.playWrong();

      // Kiểm tra Thợ Săn chết -> Kích hoạt bắn kéo theo nếu bạn là Thợ Săn
      if (deadIds.has(0) && players[0].role.id === 'HUNTER') {
        setPhase('HUNTER_SHOT');
        return;
      }
    }

    if (checkVictory(updatedPlayers)) return;
    startDayDiscuss(updatedPlayers);
  };

  const startDayDiscuss = (currentPlayers) => {
    const aliveBots = currentPlayers.filter(p => p.alive && p.isBot);
    const chats = [];
    aliveBots.slice(0, 5).forEach(bot => {
      const others = currentPlayers.filter(p => p.alive && p.id !== bot.id);
      const suspect = others[Math.floor(Math.random() * others.length)];
      const phrases = [
        `Đêm qua ${suspect?.name} có biểu hiện cực kỳ đáng nghi!`,
        `Tôi nghi ${suspect?.name} chính là Ma Sói ẩn mình, mọi người để ý kỹ nhé!`,
        `Tôi chắc chắn mình là Dân Làng, đừng treo cổ nhầm tôi!`,
        `Tiên tri ơi có manh mối gì chưa, lên tiếng dẫn dắt làng đi!`,
        `Cẩn thận kẻo có Thằng Ngố đang cố tình kích động để bị treo cổ đấy!`
      ];
      chats.push({
        sender: bot.name,
        variant: bot.variant,
        text: phrases[Math.floor(Math.random() * phrases.length)]
      });
    });
    setChatFeed(chats);
    setPhase('DAY_DISCUSS');
  };

  // Bỏ phiếu treo cổ công khai & MINH BẠCH AI VOTE AI
  const handleVoteExecution = (playerVoteId) => {
    sound.playClick();
    const voteCounts = {};
    const breakdown = [];
    const aliveList = players.filter(p => p.alive);

    if (self.alive) {
      if (playerVoteId !== null) {
        voteCounts[playerVoteId] = (voteCounts[playerVoteId] || 0) + 1;
        breakdown.push({ voter: self.name, target: players[playerVoteId].name });
      } else {
        breakdown.push({ voter: self.name, target: 'Phiếu trắng' });
      }
    }

    aliveList.filter(p => p.isBot).forEach(bot => {
      const candidates = aliveList.filter(c => c.id !== bot.id);
      if (candidates.length > 0 && Math.random() < 0.88) {
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        voteCounts[pick.id] = (voteCounts[pick.id] || 0) + 1;
        breakdown.push({ voter: bot.name, target: pick.name });
      } else {
        breakdown.push({ voter: bot.name, target: 'Phiếu trắng' });
      }
    });

    setVoteBreakdown(breakdown);

    let maxVotes = 0;
    let executedId = null;
    Object.entries(voteCounts).forEach(([idStr, count]) => {
      if (count > maxVotes) {
        maxVotes = count;
        executedId = Number(idStr);
      }
    });

    let updatedPlayers = players;
    if (executedId !== null && maxVotes > 0) {
      const victim = players[executedId];
      updatedPlayers = players.map(p => p.id === executedId ? { ...p, alive: false } : p);
      setPlayers(updatedPlayers);

      // Kiểm tra Thằng Ngố (Jester) bị treo cổ -> THẮNG NGAY!
      if (victim.role.id === 'JESTER') {
        setWinnerTeam('jester');
        setPhase('GAME_OVER');
        sound.playStreak();
        pushToast(`🤡 ${victim.name} LÀ THẰNG NGỐ! Bị treo cổ nên THẮNG LUÔN!`, 'win');
        addLog(`🤡 BẤT NGỜ! ${victim.name} là Thằng Ngố và đã lừa cả làng treo cổ mình -> THẮNG ĐỘC LẬP!`);
        return;
      }

      addLog(`⚖️ Làng treo cổ ${victim.name} (${maxVotes} phiếu). Thân phận: ${victim.role.emoji} ${victim.role.name}!`);
      pushToast(`⚖️ ${victim.name} bị treo cổ (${victim.role.emoji} ${victim.role.name})`, 'danger');
      sound.playWrong();

      // Nếu Thợ Săn bị treo cổ -> Bắn kéo theo
      if (executedId === 0 && victim.role.id === 'HUNTER') {
        setSelectedTarget(null);
        setPhase('HUNTER_SHOT');
        return;
      }
    } else {
      addLog(`⚖️ Không ai đủ phiếu treo cổ. Màn đêm lại buông xuống...`);
      pushToast('⚖️ Hôm nay không ai bị treo cổ!', 'info');
    }

    setSelectedTarget(null);
    if (checkVictory(updatedPlayers)) return;
    setDayCount(d => d + 1);
    setPhase('NIGHT');
  };

  // Thợ Săn bắn trả 1 người
  const handleHunterShoot = () => {
    if (selectedTarget === null) return;
    const victim = players[selectedTarget];
    const updated = players.map(p => p.id === selectedTarget ? { ...p, alive: false } : p);
    setPlayers(updated);
    setSelectedTarget(null);
    sound.playStreak();
    addLog(`🏹 THỢ SĂN KÉO THEO! Bạn đã bắn hạ ${victim.name} (${victim.role.emoji} ${victim.role.name})!`);
    if (checkVictory(updated)) return;
    setDayCount(d => d + 1);
    setPhase('NIGHT');
  };

  const handleRestart = () => {
    sound.playStreak();
    setPlayers(setupWerewolfGame(playerName, playerAvatar));
    setPhase('REVEAL');
    setDayCount(1);
    setSelectedTarget(null);
    setLastGuardedId(null);
    setSeerNotes([]);
    setWitchPotions({ heal: true, poison: true });
    setPendingNightBite(null);
    setVoteBreakdown([]);
    setChatFeed([]);
    setWinnerTeam(null);
    setLogs(['🌙 Ván Ma Sói 9 người mới đã được chia bài!']);
  };

  const canActAtNight = self.alive && ['WEREWOLF', 'SEER', 'GUARD'].includes(self.role.id);

  return (
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 py-3 space-y-4 animate-fade-in select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-slate-900/95 text-white border border-purple-500/40 shadow-xl">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-black text-sm sm:text-base flex items-center gap-2">
              <span>🐺 MA SÓI MỞ RỘNG (9 NGƯỜI)</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                isNight ? 'bg-indigo-600 text-white' : 'bg-amber-400 text-slate-950'
              }`}>
                {isNight ? `🌙 Đêm ${dayCount}` : `☀️ Ngày ${dayCount}`}
              </span>
            </h2>
            <p className="text-[11px] text-purple-300 font-mono">Sói • Tiên Tri • Bảo Vệ • Phù Thủy • Thợ Săn • Thằng Ngố • Minh Bạch Phiếu</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRoleGuide(true)}
            className="px-3 py-1.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Từ điển Vai Trò</span>
          </button>
          <button onClick={handleRestart} className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ván mới</span>
          </button>
        </div>
      </div>

      {/* TOAST THÔNG BÁO NỔI CHI TIẾT */}
      {toastAlert && (
        <div className={`p-3 rounded-2xl border-2 text-center font-black text-xs sm:text-sm shadow-xl animate-pop ${
          toastAlert.type === 'danger' ? 'bg-rose-950/90 border-rose-500 text-rose-200' :
          toastAlert.type === 'win' ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200' :
          'bg-indigo-950/90 border-indigo-400 text-indigo-200'
        }`}>
          {toastAlert.msg}
        </div>
      )}

      {/* SÂN KHẤU LÀNG VŨ ĐẠI (NGÀY / ĐÊM) */}
      <div className={`rounded-3xl border-4 p-4 sm:p-6 shadow-2xl transition-all duration-700 space-y-5 relative overflow-hidden ${
        isNight
          ? 'bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 border-indigo-500/50 text-white'
          : 'bg-gradient-to-br from-sky-900 via-slate-900 to-amber-950 border-amber-400/60 text-white'
      }`}>
        
        {/* Thẻ Thân Phận + Sổ Tiên Tri */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className={`lg:col-span-2 p-4 rounded-2xl bg-gradient-to-r ${self.role.color} border border-white/25 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-black/35 flex items-center justify-center text-4xl shrink-0 shadow-inner">
                {self.role.emoji}
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-white/80">
                  Vai trò của bạn {self.alive ? '(Còn sống)' : '(💀 ĐÃ CHẾT)'}:
                </div>
                <div className="text-xl font-black text-white">{self.role.name}</div>
                <p className="text-xs text-white/90">{self.role.desc}</p>
              </div>
            </div>

            {phase === 'REVEAL' && (
              <button
                onClick={() => { sound.playClick(); setPhase('NIGHT'); }}
                className="px-5 py-3 rounded-2xl bg-white text-slate-950 font-black text-xs sm:text-sm shadow-xl hover:scale-105 transition shrink-0"
              >
                🌙 Bắt đầu Đêm 1 ➔
              </button>
            )}
          </div>

          {/* Sổ Ghi Chép (Tiên Tri / Trạng thái Bình Phù Thủy) */}
          <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-center space-y-1.5 text-xs">
            <div className="font-black text-amber-300 uppercase text-[10px] tracking-wider">📌 Ghi chú đặc biệt:</div>
            {self.role.id === 'SEER' && (
              seerNotes.length > 0 ? seerNotes.slice(0, 3).map((n, i) => (
                <div key={i} className={n.isWolf ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
                  Đêm {n.day}: {n.name} ➔ {n.isWolf ? '🐺 MA SÓI' : '🧑‍🌾 Phe Dân'}
                </div>
              )) : <div className="text-slate-400">Chưa soi ai.</div>
            )}
            {self.role.id === 'WITCH' && (
              <div className="flex gap-2">
                <span className={`px-2 py-1 rounded-lg font-bold ${witchPotions.heal ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500 line-through'}`}>
                  🧪 Bình Cứu ({witchPotions.heal ? '1' : '0'})
                </span>
                <span className={`px-2 py-1 rounded-lg font-bold ${witchPotions.poison ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-500 line-through'}`}>
                  ☠️ Bình Độc ({witchPotions.poison ? '1' : '0'})
                </span>
              </div>
            )}
            {self.role.id === 'GUARD' && (
              <div className="text-sky-300">
                Đêm trước bảo vệ: <strong>{lastGuardedId !== null ? players[lastGuardedId]?.name : 'Chưa có'}</strong>
              </div>
            )}
            {!['SEER', 'WITCH', 'GUARD'].includes(self.role.id) && (
              <div className="text-slate-300">
                Còn sống: <strong>{players.filter(p => p.alive).length}/9</strong> người trong làng.
              </div>
            )}
          </div>
        </div>

        {/* Lưới 9 Dân Làng với Avatar Chibi */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {players.map((p) => {
            const isSelected = selectedTarget === p.id;
            const showRole = p.id === 0 || phase === 'GAME_OVER';
            const cannotGuardRepeat = phase === 'NIGHT' && self.role.id === 'GUARD' && p.id === lastGuardedId;

            return (
              <button
                key={p.id}
                disabled={
                  !p.alive ||
                  cannotGuardRepeat ||
                  (phase !== 'NIGHT' && phase !== 'DAY_VOTE' && phase !== 'WITCH_DECIDE' && phase !== 'HUNTER_SHOT') ||
                  (phase === 'NIGHT' && !canActAtNight) ||
                  (phase === 'DAY_VOTE' && !self.alive)
                }
                onClick={() => {
                  sound.playClick();
                  setSelectedTarget(p.id);
                }}
                className={`p-2.5 rounded-2xl border-2 flex flex-col items-center text-center gap-1.5 transition-all relative ${
                  !p.alive
                    ? 'bg-black/50 border-slate-800 opacity-45 grayscale'
                    : isSelected
                    ? 'bg-amber-500/25 border-amber-400 ring-4 ring-amber-400/50 scale-105 shadow-xl'
                    : 'bg-slate-900/80 border-slate-700 hover:border-indigo-400'
                }`}
              >
                {p.alive ? (
                  <ChibiAvatar variant={p.variant} size={46} isTurn={isSelected} />
                ) : (
                  <div className="w-11 h-11 rounded-2xl bg-slate-800 flex items-center justify-center text-2xl">🪦</div>
                )}

                <div className="text-[11px] font-black text-white truncate w-full">
                  {p.name} {p.id === 0 && '(Bạn)'}
                </div>

                {showRole ? (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/15 font-bold">
                    {p.role.emoji} {p.role.name}
                  </span>
                ) : (
                  <span className="text-[9px] text-slate-400 font-mono">
                    {p.alive ? (cannotGuardRepeat ? 'Đã BV đêm qua' : 'Còn sống') : 'Đã chết'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Khu vực Điều Khiển & Minh Bạch Phiếu Bầu & Nhật Ký */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Cột 1: Bảng Hành Động */}
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10 flex flex-col justify-center items-center text-center space-y-3">
            {phase === 'NIGHT' && (
              <>
                <div className="text-sm font-black text-indigo-300 flex items-center gap-1.5">
                  <Moon className="w-4 h-4" />
                  <span>ĐÊM {dayCount}: HÀNH ĐỘNG BÍ MẬT</span>
                </div>
                {canActAtNight ? (
                  <>
                    <p className="text-xs text-slate-300">
                      {self.role.id === 'WEREWOLF' && 'Chọn 1 dân làng ở trên để CẮN đêm nay:'}
                      {self.role.id === 'SEER' && 'Chọn 1 người ở trên để SOI thân phận:'}
                      {self.role.id === 'GUARD' && 'Chọn 1 người ở trên để BẢO VỆ (trừ người đêm qua):'}
                    </p>
                    <button
                      onClick={() => handleNightStepOne(selectedTarget)}
                      disabled={selectedTarget === null}
                      className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-xs shadow-xl disabled:opacity-40"
                    >
                      {selectedTarget !== null ? `Xác nhận chọn ${players[selectedTarget]?.name}` : 'Hãy chọn 1 người ở trên'}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleNightStepOne(null)}
                    className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm shadow-xl"
                  >
                    😴 Nhắm mắt chờ Trời Sáng ➔
                  </button>
                )}
              </>
            )}

            {phase === 'WITCH_DECIDE' && (
              <div className="space-y-3">
                <div className="text-sm font-black text-emerald-300">🧙‍♀️ LƯỢT CỦA PHÙ THỦY</div>
                <p className="text-xs text-rose-300 font-bold">
                  Đêm nay Ma Sói vừa cắn: <span className="text-white underline">{players[pendingNightBite]?.name}</span>!
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {witchPotions.heal && (
                    <button
                      onClick={() => {
                        setWitchPotions(p => ({ ...p, heal: false }));
                        finalizeNight(pendingNightBite, pendingNightGuard, true, null);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
                    >
                      🧪 Dùng Bình Cứu {players[pendingNightBite]?.name}
                    </button>
                  )}
                  {witchPotions.poison && selectedTarget !== null && (
                    <button
                      onClick={() => {
                        setWitchPotions(p => ({ ...p, poison: false }));
                        finalizeNight(pendingNightBite, pendingNightGuard, false, selectedTarget);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-600 text-white font-black text-xs"
                    >
                      ☠️ Đầu độc {players[selectedTarget]?.name}
                    </button>
                  )}
                  <button
                    onClick={() => finalizeNight(pendingNightBite, pendingNightGuard, false, null)}
                    className="px-3.5 py-2 rounded-xl bg-slate-700 text-white font-bold text-xs"
                  >
                    Không dùng bình ➔
                  </button>
                </div>
              </div>
            )}

            {phase === 'HUNTER_SHOT' && (
              <div className="space-y-3">
                <div className="text-sm font-black text-amber-400">🏹 KỸ NĂNG THỢ SĂN!</div>
                <p className="text-xs text-slate-200">Bạn vừa hy sinh! Hãy chọn 1 người ở trên để bắn kéo theo:</p>
                <button
                  onClick={handleHunterShoot}
                  disabled={selectedTarget === null}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs disabled:opacity-40"
                >
                  {selectedTarget !== null ? `💥 Bắn ${players[selectedTarget]?.name}` : 'Chọn mục tiêu bắn'}
                </button>
              </div>
            )}

            {phase === 'DAY_DISCUSS' && (
              <>
                <div className="text-sm font-black text-amber-300 flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4" />
                  <span>THẢO LUẬN LÀNG</span>
                </div>
                <div className="w-full space-y-1.5 text-left max-h-40 overflow-y-auto">
                  {chatFeed.map((c, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-white/5 text-xs flex items-start gap-2">
                      <ChibiAvatar variant={c.variant} size={24} />
                      <div>
                        <strong className="text-amber-300">{c.sender}: </strong>
                        <span className="text-slate-200">{c.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => { sound.playClick(); setPhase('DAY_VOTE'); }}
                  className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-xl"
                >
                  ⚖️ Bỏ Phiếu Treo Cổ ➔
                </button>
              </>
            )}

            {phase === 'DAY_VOTE' && (
              <>
                <div className="text-sm font-black text-rose-400 flex items-center gap-1.5">
                  <Vote className="w-4 h-4" />
                  <span>BỎ PHIẾU TREO CỔ</span>
                </div>
                <p className="text-xs text-slate-300">
                  {self.alive ? 'Chọn 1 kẻ tình nghi ở trên để bỏ phiếu:' : 'Bạn đã chết, bấm xem kết quả phiếu:'}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleVoteExecution(selectedTarget)}
                    disabled={self.alive && selectedTarget === null}
                    className="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-black text-xs disabled:opacity-40"
                  >
                    {selectedTarget !== null ? `Vote ${players[selectedTarget]?.name}` : 'Xem kết quả'}
                  </button>
                  {self.alive && (
                    <button onClick={() => handleVoteExecution(null)} className="px-4 py-2.5 rounded-xl bg-slate-700 text-white font-bold text-xs">
                      Phiếu trắng
                    </button>
                  )}
                </div>
              </>
            )}

            {phase === 'GAME_OVER' && (
              <div className="space-y-3">
                <div className="text-3xl">{winnerTeam === 'village' ? '🎉' : winnerTeam === 'jester' ? '🤡' : '🐺'}</div>
                <div className="text-base font-black text-amber-300">
                  {winnerTeam === 'village' ? 'PHE DÂN LÀNG THẮNG!' : winnerTeam === 'jester' ? 'THẰNG NGỐ THẮNG ĐỘC LẬP!' : 'PHE MA SÓI THỐNG TRỊ!'}
                </div>
                <button onClick={handleRestart} className="px-6 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs">
                  Chơi ván mới
                </button>
              </div>
            )}
          </div>

          {/* Cột 2: MINH BẠCH AI BỎ PHIẾU CHO AI */}
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-2 max-h-60 overflow-y-auto">
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-300">📊 Công Khai Phiếu Bầu (Minh Bạch):</div>
            {voteBreakdown.length > 0 ? (
              <div className="grid grid-cols-1 gap-1">
                {voteBreakdown.map((v, i) => (
                  <div key={i} className="text-xs flex items-center justify-between px-2.5 py-1 rounded-lg bg-white/5">
                    <span className="font-bold text-slate-200">{v.voter}</span>
                    <span className="text-amber-400 font-mono">➔ {v.target}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">Chưa có phiên bỏ phiếu nào diễn ra.</p>
            )}
          </div>

          {/* Cột 3: Biên bản sự kiện */}
          <div className="p-4 rounded-2xl bg-black/45 border border-white/10 space-y-1.5 max-h-60 overflow-y-auto">
            <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">📜 Biên bản Làng Vũ Đại:</div>
            {logs.map((l, i) => (
              <div key={i} className={`text-xs leading-relaxed ${i === 0 ? 'text-amber-300 font-bold' : 'text-slate-400'}`}>
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Từ Điển Vai Trò */}
      {showRoleGuide && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowRoleGuide(false)}>
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700 p-6 space-y-4 max-h-[80vh] overflow-y-auto animate-pop" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between text-white">
              <h3 className="font-black text-lg">📖 Từ Điển Vai Trò Ma Sói (9 Người)</h3>
              <button onClick={() => setShowRoleGuide(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2.5">
              {Object.values(ROLES).map(r => (
                <div key={r.id} className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-3">
                  <span className="text-2xl">{r.emoji}</span>
                  <div>
                    <div className="text-xs font-black text-amber-300">{r.name}</div>
                    <div className="text-xs text-slate-300">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
