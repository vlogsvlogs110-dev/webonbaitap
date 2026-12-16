import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  MessageSquare, 
  Send, 
  Swords, 
  Smile, 
  X, 
  ChevronDown, 
  Maximize2, 
  Minimize2, 
  Radio, 
  Zap, 
  Crown, 
  Check, 
  Search,
  LogIn,
  Flame,
  Globe,
  Lock,
  Wifi,
  RotateCw,
  HelpCircle,
  Copy,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { socialManager } from '../utils/social.js';
import { realtimeBrokerStatus } from '../utils/realtimeBroker.js';
import { sound } from '../utils/sound.js';

const QUICK_EMOJIS = ['🔥', '⚡', '🐧', '☁️', '🏆', '👑', '🎯', '🦁', '💯', '🚀', '😂', '👏'];

const QUICK_PHRASES = [
  '⚔️ Ai solo với tôi không?',
  '🔥 Phòng đang mở, vào chiến đê!',
  '🐧 Vào gánh tôi môn này với!',
  '🚀 Sẵn sàng chiến thôi anh em!',
  '👑 Đề thi căng đét!',
  '👏 Hay quá bạn ơi!'
];

export default function SocialHubDrawer({
  currentUser,
  currentRoomCode = null,
  activeSubject = null,
  onInvitePlayerToRoom = null,
  onJoinRoomFromInvite = null,
  onOpenAuthModal = null,
  onCreateRoomAndInvite = null
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('online'); // 'online' | 'chat'
  const [chatChannel, setChatChannel] = useState('global'); // 'global' | 'room'

  const [onlineUsers, setOnlineUsers] = useState(() => socialManager.getOnlineUsers());
  const [globalMessages, setGlobalMessages] = useState([]);
  const [roomMessages, setRoomMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [invitedUserIds, setInvitedUserIds] = useState(new Set());
  const [hasUnreadChat, setHasUnreadChat] = useState(false);

  // Cross-network realtime broker status
  const [brokerInfo, setBrokerInfo] = useState(() => realtimeBrokerStatus.current);
  const [isScanning, setIsScanning] = useState(false);
  const [showNetworkGuide, setShowNetworkGuide] = useState(false);
  const [copiedShareCmd, setCopiedShareCmd] = useState(false);

  const messagesEndRef = useRef(null);

  // Subscribe to realtime broker connection status
  useEffect(() => {
    const unsubBroker = realtimeBrokerStatus.subscribe(setBrokerInfo);
    return () => unsubBroker();
  }, []);

  // Subscribe to social presence events
  useEffect(() => {
    if (currentUser) {
      socialManager.init(currentUser);
    }

    const unsubOnline = socialManager.on('online_players', (users) => {
      setOnlineUsers(users);
    });

    const unsubGlobalChat = socialManager.on('global_chat_messages', (msgs) => {
      setGlobalMessages(msgs);
    });

    const unsubRoomChat = socialManager.on('room_chat_messages', (msgs) => {
      setRoomMessages(msgs);
    });

    const unsubNewMsg = socialManager.on('new_chat_message', (msg) => {
      if (!isOpen) {
        setHasUnreadChat(true);
      }
    });

    const handleOpenHub = (e) => {
      setIsOpen(true);
      if (e.detail?.tab) {
        setActiveTab(e.detail.tab);
      }
      if (e.detail?.channel) {
        setChatChannel(e.detail.channel);
      }
    };
    window.addEventListener('open_social_hub', handleOpenHub);

    return () => {
      unsubOnline();
      unsubGlobalChat();
      unsubRoomChat();
      unsubNewMsg();
      window.removeEventListener('open_social_hub', handleOpenHub);
    };
  }, [currentUser, isOpen]);

  // Sync current room code to social manager
  useEffect(() => {
    if (currentRoomCode) {
      socialManager.setStatus('in-room', currentRoomCode, activeSubject?.id);
    } else {
      socialManager.setStatus('online', null, activeSubject?.id);
    }
  }, [currentRoomCode, activeSubject]);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (activeTab === 'chat' && isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [globalMessages, roomMessages, activeTab, isOpen, chatChannel]);

  const handleScanOnline = () => {
    setIsScanning(true);
    sound.playClick();
    socialManager.sendHeartbeat();
    socialManager.requestPresenceScan();

    setTimeout(() => {
      setIsScanning(false);
    }, 900);
  };

  const handleCopyShareCmd = () => {
    navigator.clipboard.writeText('npm run share');
    setCopiedShareCmd(true);
    sound.playStreak();
    setTimeout(() => setCopiedShareCmd(false), 2500);
  };

  const handleSendMessage = (textToSend = inputText) => {
    const text = (textToSend || '').trim();
    if (!text) return;

    sound.playClick();
    socialManager.sendChatMessage(text, chatChannel, currentRoomCode);
    setInputText('');
  };

  const handleInviteUser = (targetUser) => {
    sound.playClick();
    setInvitedUserIds(prev => new Set(prev).add(targetUser.id));

    if (currentRoomCode) {
      // Invite directly to current room
      socialManager.sendInvite(targetUser.id, {
        roomCode: currentRoomCode,
        subjectId: activeSubject?.id || 'ma-nguon-mo',
        questionCount: 60,
        totalMinutes: 30
      });
      if (onInvitePlayerToRoom) onInvitePlayerToRoom(targetUser);
    } else {
      // If not in a room, prompt to create room and invite
      if (onCreateRoomAndInvite) {
        onCreateRoomAndInvite(targetUser);
      } else {
        alert(`Bạn chưa vào phòng đấu. Hãy vào mục "Solo 1vs1" tạo phòng rồi bấm Mời ${targetUser.name}!`);
      }
    }

    setTimeout(() => {
      setInvitedUserIds(prev => {
        const next = new Set(prev);
        next.delete(targetUser.id);
        return next;
      });
    }, 8000);
  };

  // Filter online users list
  const filteredUsers = onlineUsers.filter(u => {
    if (!searchQuery.trim()) return true;
    return (u.name || '').toLowerCase().includes(searchQuery.toLowerCase().trim());
  });

  const activeMessages = chatChannel === 'room' ? roomMessages : globalMessages;
  const onlineCount = onlineUsers.length || 1;
  const isConnected = brokerInfo.state === 'connected';

  return (
    <>
      {/* FLOATING LAUNCHER PILL (ALWAYS VISIBLE AT BOTTOM-RIGHT) */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 animate-pop">
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setHasUnreadChat(false);
              sound.playClick();
              // Scan on open
              socialManager.requestPresenceScan();
            }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900/95 dark:bg-slate-800/95 hover:bg-slate-800 text-white shadow-2xl border border-slate-700/80 backdrop-blur-xl transition hover:scale-105 active:scale-95 group"
          >
            <div className="relative">
              <span className={`w-3 h-3 rounded-full block animate-ping absolute inset-0 opacity-75 ${isConnected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              <span className={`w-3 h-3 rounded-full block relative ${isConnected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold font-mono">
              <span className="text-emerald-400">{onlineCount} Online</span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1 text-slate-200">
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                <span>Chat & Mời</span>
              </span>
            </div>

            {hasUnreadChat && (
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse ml-0.5" />
            )}
          </button>
        </div>
      )}

      {/* EXPANDED GAMING SOCIAL DOCK / DRAWER */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-40 w-[94vw] sm:w-[420px] max-w-[430px] h-[580px] max-h-[88vh] rounded-3xl bg-slate-900/98 text-white border border-slate-700/80 shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-pop">
          
          {/* Top Window Header */}
          <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 flex items-center justify-center">
                <Radio className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-xs sm:text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span>CỘNG ĐỒNG QUIZ ONLINE</span>
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                  <span className={`w-2 h-2 rounded-full inline-block ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                  <span>{onlineCount} người hoạt động</span>
                  <span>•</span>
                  <span className="text-emerald-400">Đa mạng 4G/Wi-Fi</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowNetworkGuide(true)}
                className="p-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 transition flex items-center gap-1 text-[10px] font-bold"
                title="Hướng dẫn chơi khi bạn bè dùng 4G hoặc khác mạng Wi-Fi"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden sm:inline">Khác mạng?</span>
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  sound.playClick();
                }}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-400 hover:text-white transition"
                title="Thu nhỏ"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Realtime Broker Banner */}
          <div className="px-3 py-1.5 bg-slate-950/90 border-b border-slate-800/80 flex items-center justify-between text-[10px]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
              <span className="font-medium">
                Máy chủ: <strong className="text-white">{brokerInfo.activeBroker?.name || 'EMQX Asia'}</strong>
              </span>
              {brokerInfo.latency && (
                <span className="text-emerald-400 font-mono">({brokerInfo.latency}ms)</span>
              )}
            </div>
            <button
              onClick={handleScanOnline}
              disabled={isScanning}
              className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 transition disabled:opacity-50"
              title="Quét lại danh sách người chơi online ngay lập tức"
            >
              <RotateCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Đang quét...' : 'Quét ngay'}</span>
            </button>
          </div>

          {/* Navigation Tabs (Online List / Chat) */}
          <div className="grid grid-cols-2 p-1.5 bg-slate-950/40 border-b border-slate-800/80 text-xs font-bold">
            <button
              onClick={() => {
                setActiveTab('online');
                sound.playClick();
              }}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                activeTab === 'online'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Người chơi ({onlineCount})</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('chat');
                setHasUnreadChat(false);
                sound.playClick();
              }}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 relative ${
                activeTab === 'chat'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Chat Trực Tiếp</span>
              {hasUnreadChat && (
                <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-4 animate-ping" />
              )}
            </button>
          </div>

          {/* TAB 1: ONLINE PLAYERS LIST */}
          {activeTab === 'online' && (
            <div className="flex-1 flex flex-col min-h-0">
              
              {/* Search Box & Quick Scan */}
              <div className="p-2.5 border-b border-slate-800/60 flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm người chơi..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleScanOnline}
                  disabled={isScanning}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 text-xs font-bold transition flex items-center gap-1.5 shrink-0"
                  title="Gửi tín hiệu quét người chơi trên toàn hệ thống"
                >
                  <RotateCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Quét</span>
                </button>
              </div>

              {/* Users List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {filteredUsers.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-500 space-y-2">
                    <Wifi className="w-8 h-8 text-slate-600 mx-auto animate-pulse" />
                    <p>Không tìm thấy người chơi nào</p>
                    <button
                      onClick={handleScanOnline}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs inline-flex items-center gap-1 shadow-sm"
                    >
                      <RotateCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
                      <span>Quét lại toàn mạng</span>
                    </button>
                  </div>
                ) : (
                  filteredUsers.map((user) => {
                    const isSelf = user.id === currentUser?.id;
                    const isInvited = invitedUserIds.has(user.id);
                    const isInRoom = !!user.roomCode;
                    const isPlaying = user.status === 'playing';

                    return (
                      <div
                        key={user.id}
                        className={`p-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                          isSelf 
                            ? 'bg-indigo-950/40 border-indigo-500/40' 
                            : 'bg-slate-800/60 border-slate-700/60 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-2xl shrink-0">{user.avatar || '🦁'}</span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 truncate">
                              <span className="font-bold text-xs text-white truncate">
                                {user.name}
                              </span>
                              {isSelf && (
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/30 text-indigo-300 font-bold shrink-0">
                                  Bạn
                                </span>
                              )}
                              <span className={`text-[9px] px-1 py-0.2 rounded-full font-bold uppercase shrink-0 ${
                                user.isGuest 
                                  ? 'bg-amber-400/20 text-amber-300' 
                                  : 'bg-emerald-400/20 text-emerald-300'
                              }`}>
                                {user.isGuest ? 'Khách' : 'VIP'}
                              </span>
                            </div>

                            {/* Status */}
                            <div className="flex items-center gap-1 text-[10px] mt-0.5">
                              {isPlaying ? (
                                <span className="text-rose-400 font-medium flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                                  <span>Đang trong trận đấu</span>
                                </span>
                              ) : isInRoom ? (
                                <span className="text-amber-400 font-medium flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                  <span>Phòng #{user.roomCode}</span>
                                </span>
                              ) : (
                                <span className="text-emerald-400 font-medium flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  <span>Đang rảnh (Sẵn sàng)</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        {!isSelf && (
                          <div className="flex items-center gap-1 shrink-0">
                            {isInRoom && user.roomCode !== currentRoomCode ? (
                              <button
                                type="button"
                                onClick={() => {
                                  if (onJoinRoomFromInvite) onJoinRoomFromInvite(user.roomCode);
                                }}
                                className="px-2.5 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[11px] font-bold transition flex items-center gap-1"
                                title="Vào cùng phòng với bạn này"
                              >
                                <span>Vào #{user.roomCode}</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={isInvited || isPlaying}
                                onClick={() => handleInviteUser(user)}
                                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1 ${
                                  isInvited 
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm disabled:opacity-50'
                                }`}
                              >
                                <Swords className="w-3 h-3" />
                                <span>{isInvited ? 'Đã mời ✓' : 'Mời đấu'}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 2: LIVE CHAT STREAM */}
          {activeTab === 'chat' && (
            <div className="flex-1 flex flex-col min-h-0">
              
              {/* Channel Switcher */}
              <div className="flex items-center gap-1 p-2 bg-slate-950/30 border-b border-slate-800 text-[11px] font-bold">
                <button
                  onClick={() => setChatChannel('global')}
                  className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1 ${
                    chatChannel === 'global'
                      ? 'bg-white/10 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3 h-3 text-cyan-400" />
                  <span>Toàn Server 🌐</span>
                </button>

                <button
                  disabled={!currentRoomCode}
                  onClick={() => setChatChannel('room')}
                  className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1 ${
                    chatChannel === 'room'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : currentRoomCode 
                        ? 'text-slate-400 hover:text-white' 
                        : 'text-slate-600 cursor-not-allowed'
                  }`}
                  title={!currentRoomCode ? 'Bạn chưa vào phòng nào' : 'Chat trong phòng thi đấu'}
                >
                  <Swords className="w-3 h-3 text-amber-400" />
                  <span>Phòng #{currentRoomCode || 'Chưa vào'}</span>
                </button>
              </div>

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                {activeMessages.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-500 space-y-1">
                    <p>Chưa có tin nhắn nào trong kênh này.</p>
                    <p className="text-[11px]">Hãy gửi lời chào hoặc rủ bạn bè vào solo nhé!</p>
                  </div>
                ) : (
                  activeMessages.map((msg) => {
                    const isSelf = msg.sender?.id === currentUser?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex items-start gap-2 ${isSelf ? 'flex-row-reverse' : ''}`}
                      >
                        <span className="text-xl shrink-0">{msg.sender?.avatar || '🦁'}</span>
                        <div
                          className={`max-w-[75%] rounded-2xl px-3 py-2 text-xs ${
                            isSelf
                              ? 'bg-indigo-600 text-white rounded-tr-none'
                              : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
                          }`}
                        >
                          {!isSelf && (
                            <div className="font-bold text-[10px] text-indigo-300 mb-0.5 truncate">
                              {msg.sender?.name}
                            </div>
                          )}
                          <p className="break-words leading-relaxed">{msg.text}</p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Phrases Bar */}
              <div className="p-2 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {QUICK_PHRASES.map((phrase, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(phrase)}
                    className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-semibold whitespace-nowrap transition border border-slate-700/60"
                  >
                    {phrase}
                  </button>
                ))}
              </div>

              {/* Quick Emojis Row */}
              <div className="px-2.5 py-1 border-t border-slate-800/40 flex items-center justify-between text-base">
                {QUICK_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleSendMessage(emoji)}
                    className="hover:scale-125 transition-transform p-1"
                    title={`Gửi emoji ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Nhắn tin ${chatChannel === 'room' ? 'trong phòng...' : 'toàn server...'}`}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 transition shadow-md shrink-0"
                  title="Gửi tin nhắn"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          )}

        </div>
      )}

      {/* CROSS-NETWORK GUIDE MODAL (4G / KHÁC MẠNG WI-FI) */}
      {showNetworkGuide && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-6 text-white space-y-4 animate-pop">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-base">Chơi Khác Mạng (4G / Wi-Fi)</h3>
              </div>
              <button
                onClick={() => setShowNetworkGuide(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-emerald-300 mb-0.5">Máy chủ Cloud Realtime EMQX Asia</h5>
                  <p className="text-slate-300 text-[11px]">
                    Hệ thống đã tự động kết nối máy chủ Cloud Realtime. Người chơi dùng <strong>4G, 5G hoặc Wi-Fi khác mạng</strong> đều nhìn thấy nhau và nhận lời mời ngay lập tức!
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-white flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  <span>Cách gửi link cho bạn bè trên điện thoại:</span>
                </h5>
                <p className="text-slate-400">
                  Nếu bạn đang chạy web trên máy tính cá nhân (<code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">localhost:3000</code>), điện thoại bạn bè sẽ không truy cập được IP nội bộ. Hãy tạo link công khai bằng lệnh sau:
                </p>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-amber-400">npm run share</span>
                  <button
                    onClick={handleCopyShareCmd}
                    className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold transition flex items-center gap-1"
                  >
                    {copiedShareCmd ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedShareCmd ? 'Đã sao chép!' : 'Chép lệnh'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Gõ lệnh trên vào Terminal để lấy đường link công khai dạng <span className="text-cyan-300 font-mono">https://...loca.lt</span> rồi gửi cho bạn bè để cùng chơi trên 4G!
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowNetworkGuide(false)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-md"
              >
                Đã hiểu, sẵn sàng chiến!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
