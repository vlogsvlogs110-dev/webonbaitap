import React, { useState, useEffect, useRef } from 'react';
import { X, Swords, Users, Bot, Copy, Check, Play, Wifi, Loader2, UserPlus } from 'lucide-react';
import { createResilientMqttClient } from '../../utils/realtimeBroker';
import { socialManager } from '../../utils/social';
import { sound } from '../../utils/sound';

const BOT_POOL = [
  { name: 'Nam Bịp (BOT)', avatar: '🕶️', isBot: true },
  { name: 'Lan Sát Phạt (BOT)', avatar: '💃', isBot: true },
  { name: 'Tuấn Gà Mờ (BOT)', avatar: '🐣', isBot: true }
];

export default function MatchmakingModal({ isOpen, game, currentUser, onClose, onStartMatch }) {
  const [tab, setTab] = useState('quick'); // 'quick' | 'room'
  const [isSearching, setIsSearching] = useState(false);
  const [searchSeconds, setSearchSeconds] = useState(0);
  const [roomCode, setRoomCode] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [joinInput, setJoinInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [onlineFriends, setOnlineFriends] = useState(() => socialManager.getOnlineUsers().filter(u => !u.isSelf));

  const playerName = currentUser?.displayName || currentUser?.username || 'Bạn';
  const playerAvatar = currentUser?.avatar || '🦁';
  const myId = currentUser?.id || `guest_${Math.random().toString(36).slice(2, 7)}`;

  const [lobbyPlayers, setLobbyPlayers] = useState([
    { id: myId, name: playerName, avatar: playerAvatar, isBot: false, isHost: true }
  ]);

  const clientRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const unsub = socialManager.on('online_players', (list) => {
      setOnlineFriends(list.filter(u => !u.isSelf));
    });
    return () => unsub();
  }, [isOpen]);

  // Timer đếm giây khi đang tìm trận
  useEffect(() => {
    if (!isSearching) {
      setSearchSeconds(0);
      return;
    }
    const iv = setInterval(() => setSearchSeconds(s => s + 1), 1000);
    return () => clearInterval(iv);
  }, [isSearching]);

  // Kết nối MQTT Matchmaking
  useEffect(() => {
    if (!isOpen || !game) return;
    const client = createResilientMqttClient(`bg_lobby_${myId}`);
    clientRef.current = client;

    const queueTopic = `cloud_quiz_v2_bg_queue/${game.id}`;
    const roomTopic = `cloud_quiz_v2_bg_room/${roomCode}`;

    client.on('connect', () => {
      client.subscribe(queueTopic);
      client.subscribe(roomTopic);
    });

    client.on('message', (topic, message) => {
      try {
        const data = JSON.parse(message.toString());
        if (topic === queueTopic && isSearching && data.user?.id !== myId) {
          // Tìm thấy người chơi cùng tìm trận!
          sound.playStreak();
          setIsSearching(false);
          setLobbyPlayers(prev => {
            if (prev.some(p => p.id === data.user.id)) return prev;
            return [...prev, { ...data.user, isBot: false }];
          });
        } else if (topic === roomTopic && data.type === 'JOIN_ROOM' && data.user?.id !== myId) {
          sound.playStreak();
          setLobbyPlayers(prev => {
            if (prev.some(p => p.id === data.user.id)) return prev;
            return [...prev, { ...data.user, isBot: false }];
          });
        }
      } catch (e) {}
    });

    return () => {
      try { client.end(true); } catch (e) {}
      clientRef.current = null;
    };
  }, [isOpen, game, roomCode, isSearching]);

  if (!isOpen || !game) return null;

  const handleToggleSearch = () => {
    sound.playClick();
    if (!isSearching) {
      setIsSearching(true);
      if (clientRef.current) {
        clientRef.current.publish(`cloud_quiz_v2_bg_queue/${game.id}`, JSON.stringify({
          type: 'FIND_MATCH',
          user: { id: myId, name: playerName, avatar: playerAvatar },
          roomCode
        }));
      }
    } else {
      setIsSearching(false);
    }
  };

  const handleAddBot = () => {
    if (lobbyPlayers.length >= 4) return;
    sound.playClick();
    const bot = BOT_POOL[(lobbyPlayers.length - 1) % BOT_POOL.length];
    setLobbyPlayers(prev => [...prev, { ...bot, id: `bot_${Date.now()}_${prev.length}` }]);
  };

  const handleInviteFriend = (friend) => {
    sound.playClick();
    socialManager.sendInvite(friend.id, {
      roomCode,
      subjectId: game.id,
      questionCount: 0,
      totalMinutes: 0
    });
    alert(`Đã gửi lời mời chơi ${game.name} tới ${friend.name} (Mã phòng #${roomCode})!`);
  };

  const handleJoinByCode = () => {
    const code = joinInput.trim();
    if (!code) return;
    sound.playClick();
    setRoomCode(code);
    setTab('room');
    if (clientRef.current) {
      clientRef.current.subscribe(`cloud_quiz_v2_bg_room/${code}`);
      clientRef.current.publish(`cloud_quiz_v2_bg_room/${code}`, JSON.stringify({
        type: 'JOIN_ROOM',
        user: { id: myId, name: playerName, avatar: playerAvatar }
      }));
    }
  };

  const handleStartNow = () => {
    sound.playStreak();
    let finalPlayers = [...lobbyPlayers];
    // Tự động lấp BOT nếu mới có 1 người để vào bàn chơi ngay
    while (finalPlayers.length < 3) {
      const bot = BOT_POOL[(finalPlayers.length - 1) % BOT_POOL.length];
      finalPlayers.push({ ...bot, id: `bot_auto_${finalPlayers.length}` });
    }
    onStartMatch(finalPlayers);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border-2 border-indigo-500/50 text-white shadow-2xl overflow-hidden animate-pop" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className={`p-5 bg-gradient-to-r ${game.bgGradient} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{game.iconEmoji}</span>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">GHÉP TRẬN ONLINE: {game.name}</h3>
              <p className="text-xs text-white/85 flex items-center gap-1">
                <Wifi className="w-3 h-3" /> Kết nối đa mạng Wi-Fi / 4G &amp; Hỗ trợ ghép BOT
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-black/30 hover:bg-black/50 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 p-2 bg-slate-950 border-b border-slate-800 gap-2 text-xs font-black">
          <button
            onClick={() => setTab('quick')}
            className={`py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
              tab === 'quick' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Ghép Trận Nhanh</span>
          </button>
          <button
            onClick={() => setTab('room')}
            className={`py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
              tab === 'room' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Tạo Phòng / Mời Bạn</span>
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          {tab === 'quick' ? (
            <div className="text-center space-y-4">
              <button
                onClick={handleToggleSearch}
                className={`w-full py-4 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-2 transition active:scale-95 ${
                  isSearching
                    ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                    : 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:brightness-110'
                }`}
              >
                {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : <Swords className="w-5 h-5" />}
                <span>{isSearching ? `Đang tìm đối thủ... (${searchSeconds}s) — Bấm để hủy` : '⚡ TÌM TRẬN NGẪU NHIÊN TOÀN SERVER'}</span>
              </button>
              <p className="text-[11px] text-slate-400">
                Hệ thống sẽ tự động ghép bạn với người chơi khác đang mở {game.name}, hoặc bạn có thể thêm BOT vào bàn bên dưới để chiến ngay!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Mã phòng của bạn */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Mã phòng của bạn</div>
                  <div className="text-xl font-black font-mono text-emerald-400">#{roomCode}</div>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(roomCode);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Đã chép' : 'Chép mã'}</span>
                </button>
              </div>

              {/* Nhập mã phòng bạn bè */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinInput}
                  onChange={e => setJoinInput(e.target.value)}
                  placeholder="Nhập mã phòng bạn bè (vd: 4821)..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button onClick={handleJoinByCode} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-black">
                  Vào phòng
                </button>
              </div>

              {/* Danh sách bạn đang Online để mời */}
              {onlineFriends.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-400">Bạn bè đang Online ({onlineFriends.length}):</div>
                  <div className="space-y-1 max-h-28 overflow-y-auto">
                    {onlineFriends.map(f => (
                      <div key={f.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-800/70 text-xs">
                        <span>{f.avatar || '🦁'} <strong>{f.name}</strong></span>
                        <button
                          onClick={() => handleInviteFriend(f)}
                          className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-[11px] font-bold flex items-center gap-1"
                        >
                          <UserPlus className="w-3 h-3" /> Mời
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Danh sách người chơi trong phòng chờ */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-300">Trong sảnh chờ ({lobbyPlayers.length}/4):</span>
              {lobbyPlayers.length < 4 && (
                <button
                  onClick={handleAddBot}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-bold flex items-center gap-1 text-amber-300"
                >
                  <Bot className="w-3.5 h-3.5" /> + Thêm BOT
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {lobbyPlayers.map(p => (
                <div key={p.id} className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center gap-2 text-xs font-bold">
                  <span className="text-xl">{p.avatar}</span>
                  <span className="truncate">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white">
            Hủy
          </button>
          <button
            onClick={handleStartNow}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm shadow-lg flex items-center gap-1.5 hover:brightness-110 active:scale-95"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>VÀO BÀN CHƠI NGAY!</span>
          </button>
        </div>
      </div>
    </div>
  );
}
