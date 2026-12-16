import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Eye, 
  Radio, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Award, 
  Layers, 
  HelpCircle,
  Activity,
  Tv,
  Send,
  MessageSquare,
  Gift,
  Heart,
  Flame,
  Smile,
  Crown,
  ShieldCheck
} from 'lucide-react';
import { socialManager, checkIsAdmin } from '../utils/social';
import UserAvatar from './UserAvatar';

export default function LiveSpectatorModal({
  targetUser,
  onClose
}) {
  const [liveData, setLiveData] = useState(() => targetUser?.liveScreen || null);
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [chatMessages, setChatMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [mobileTab, setMobileTab] = useState('screen'); // 'screen' | 'chat'
  const [isGiftShopOpen, setIsGiftShopOpen] = useState(false);
  const chatBottomRef = useRef(null);

  // Danh mục Quà Tặng Live Stream (Tặng hoa, tim, pháo hoa...)
  const LIVE_GIFTS = [
    { type: 'flower', name: 'Bó Hoa Tươi', emoji: '💐', desc: 'Bay hoa hồng rực rỡ', color: 'from-pink-500 to-rose-600', text: 'Tặng bạn một bó hoa tươi thắm! 💐' },
    { type: 'heart', name: 'Mưa Tim', emoji: '❤️', desc: 'Thả tim ngập tràn', color: 'from-rose-500 to-red-600', text: 'Thả 999 trái tim yêu thương! ❤️' },
    { type: 'firework', name: 'Pháo Hoa', emoji: '🎆', desc: 'Nổ pháo hoa rực sáng', color: 'from-amber-500 to-purple-600', text: 'Bắn pháo hoa ăn mừng rực rỡ! 🎆' },
    { type: 'crown', name: 'Vương Miện', emoji: '👑', desc: 'Trao ngôi vị Thủ Khoa', color: 'from-amber-400 to-yellow-600', text: 'Trao vương miện Thủ Khoa xuất sắc! 👑' },
    { type: 'boba', name: 'Trà Sữa', emoji: '🧋', desc: 'Tiếp sức ngọt ngào', color: 'from-amber-600 to-orange-700', text: 'Mời bạn ly trà sữa full topping! 🧋' },
    { type: 'rocket', name: 'Tên Lửa', emoji: '🚀', desc: 'Phóng vút về đích', color: 'from-indigo-500 to-cyan-500', text: 'Phóng tên lửa Super Chat tăng tốc! 🚀' },
    { type: 'diamond', name: 'Kim Cương', emoji: '💎', desc: 'Kim cương VIP lấp lánh', color: 'from-cyan-400 to-blue-600', text: 'Tặng kim cương VIP triệu đô! 💎' }
  ];

  // Danh sách các phản ứng nhanh
  const quickReactions = [
    { text: '🔥 Cố lên bạn ơi!', label: '🔥 Cố lên!' },
    { text: '👏 Quá đỉnh!', label: '👏 Quá đỉnh!' },
    { text: '🎯 Chọn A kìa!', label: '🎯 Chọn A' },
    { text: '🎯 Chọn B kìa!', label: '🎯 Chọn B' },
    { text: '🎯 Chọn C kìa!', label: '🎯 Chọn C' },
    { text: '🎯 Chọn D kìa!', label: '🎯 Chọn D' },
    { text: '😂 Khoanh bừa à!', label: '😂 Khoanh bừa' },
    { text: '🧠 Bộ não 200 IQ', label: '🧠 200 IQ' }
  ];

  useEffect(() => {
    if (!targetUser) return;

    // Helper: kiểm tra xem event có phải từ user đang xem không
    const isTarget = (id, name) => {
      if (!id && !name) return false;
      if (id && targetUser.id && String(id) === String(targetUser.id)) return true;
      if (name && targetUser.name && String(name).trim() === String(targetUser.name).trim()) return true;
      if (targetUser.username && (String(id) === String(targetUser.username) || String(name) === String(targetUser.username))) return true;
      if (targetUser.displayName && (String(name) === String(targetUser.displayName))) return true;
      return false;
    };

    // 1. Lắng nghe cập nhật màn hình thời gian thực (Real-time Live Screen Event)
    const unsubScreen = socialManager.on('live_screen_changed', (data) => {
      if (data && isTarget(data.userId, data.userName)) {
        if (data.liveScreen) {
          setLiveData({ ...data.liveScreen, _ts: Date.now() });
          setLastUpdated(Date.now());
        }
      }
    });

    // 2. Lắng nghe cập nhật danh sách người online (Presence Online Players)
    const unsubOnline = socialManager.on('online_players', (users) => {
      const found = users.find(u => isTarget(u.id, u.name));
      if (found && found.liveScreen) {
        setLiveData({ ...found.liveScreen, _ts: Date.now() });
        setLastUpdated(Date.now());
      }
    });

    // 3. Lắng nghe bình luận & quà tặng bay qua màn hình (Danmaku Live Chat)
    const unsubDanmaku = socialManager.on('live_danmaku', (msg) => {
      if (!msg) return;
      const belongsToStream = isTarget(msg.targetUserId, msg.targetUserName) || 
                             (msg.sender && isTarget(msg.sender.id, msg.sender.name));
      if (belongsToStream) {
        setChatMessages(prev => {
          if (prev.some(m => m.id === msg.id)) return prev;
          return [...prev.slice(-60), msg];
        });
      }
    });

    // 4. Vòng lặp hồi phục dự phòng (Active Polling Healing 800ms)
    const pollInterval = setInterval(() => {
      const onlineList = socialManager.getOnlineUsers();
      const found = onlineList.find(u => isTarget(u.id, u.name));
      if (found?.liveScreen) {
        setLiveData(prev => {
          if (!prev || prev.qIndex !== found.liveScreen.qIndex || prev.selectedOption !== found.liveScreen.selectedOption || (found.liveScreen.timestamp && found.liveScreen.timestamp !== prev.timestamp)) {
            return { ...found.liveScreen, _ts: Date.now() };
          }
          return prev;
        });
      }

      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const raw = localStorage.getItem('cloud_quiz_live_screen_' + targetUser.id) || 
                      localStorage.getItem('cloud_quiz_live_screen_latest');
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && isTarget(parsed.userId, parsed.userName) && parsed.liveScreen) {
              setLiveData(prev => {
                if (!prev || prev.qIndex !== parsed.liveScreen.qIndex || prev.selectedOption !== parsed.liveScreen.selectedOption || (parsed.timestamp && parsed.timestamp > (prev.timestamp || 0))) {
                  return { ...parsed.liveScreen, _ts: Date.now() };
                }
                return prev;
              });
            }
          }
        }
      } catch (e) {}
    }, 800);

    return () => {
      unsubScreen();
      unsubOnline();
      unsubDanmaku();
      clearInterval(pollInterval);
    };
  }, [targetUser]);

  // Tự động cuộn xuống cuối khi có tin nhắn mới
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Gửi bình luận chữ thường
  const handleSendComment = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !targetUser) return;
    
    const text = inputText.trim();
    setInputText('');
    socialManager.sendLiveDanmaku(targetUser.id, text);
  };

  // Gửi quà tặng ảo diệu (Tặng hoa, tim, pháo hoa, vương miện...)
  const handleSendGift = (gift) => {
    if (!targetUser) return;
    socialManager.sendLiveDanmaku(targetUser.id, gift.text, null, {
      isGift: true,
      giftType: gift.type,
      giftName: gift.name,
      giftEmoji: gift.emoji
    });
    setIsGiftShopOpen(false);
  };

  const handleQuickReaction = (reactionText) => {
    if (!targetUser) return;
    socialManager.sendLiveDanmaku(targetUser.id, reactionText);
  };

  if (!targetUser) return null;

  const isTargetAdmin = checkIsAdmin(targetUser);
  const isCurrentAdmin = checkIsAdmin(socialManager.currentUser);

  // Người dùng thường tuyệt đối không thể xem màn hình của Admin
  if (isTargetAdmin && !isCurrentAdmin) {
    return null;
  }

  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const modeLabels = {
    practice: 'Ôn tập câu hỏi',
    exam: 'Thi thử tính giờ',
    solo: 'Đấu trường Online',
    search: 'Tra cứu câu hỏi',
    admin_dashboard: '👑 Bảng Quản Trị Hệ Thống',
    home: 'Sảnh Chờ Trực Tuyến'
  };

  const hasQuizQuestion = liveData && (liveData.questionText || (Array.isArray(liveData.options) && liveData.options.length > 0));

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Stream Header (YouTube / Twitch Live Stream Style) */}
        <div className={`px-4 sm:px-6 py-3 text-white flex items-center justify-between border-b shrink-0 ${
          isTargetAdmin 
            ? 'bg-gradient-to-r from-amber-950 via-slate-950 to-purple-950 border-amber-500/40' 
            : 'bg-slate-950 border-slate-800'
        }`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative">
              <UserAvatar avatar={targetUser.avatar || (isTargetAdmin ? '👑' : '🦁')} size="xl" className={`w-10 h-10 ${isTargetAdmin ? 'ring-2 ring-amber-400 shadow-lg' : ''}`} />
              <span className="w-3 h-3 rounded-full bg-rose-500 absolute -bottom-0.5 -right-0.5 border-2 border-slate-950 animate-ping" />
              <span className="w-3 h-3 rounded-full bg-rose-500 absolute -bottom-0.5 -right-0.5 border-2 border-slate-950" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`font-black text-sm truncate ${isTargetAdmin ? 'text-amber-300' : 'text-white'}`}>
                  {targetUser.name}
                </span>
                {isTargetAdmin && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-rose-600 text-[10px] font-black uppercase text-white shadow-md animate-pulse">
                    <Crown className="w-2.5 h-2.5 fill-white" />
                    ADMIN TỐI CAO
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-600/90 text-[10px] font-black tracking-wider uppercase text-white shadow-sm">
                  <Radio className="w-2.5 h-2.5 animate-pulse" />
                  LIVE STREAM
                </span>
              </div>
              <p className="text-[11px] text-slate-300 truncate flex items-center gap-1.5">
                <Tv className="w-3 h-3 text-indigo-400 shrink-0" />
                <span>{isTargetAdmin ? 'Đang phát sóng trực tiếp từ màn hình Quản Trị Viên' : 'Đang xem màn hình thiết bị'}</span>
                {liveData?.subjectName && (
                  <span className="text-amber-300 font-semibold truncate">• {liveData.subjectName}</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile Tab Switcher */}
            <div className="flex lg:hidden bg-slate-900 rounded-xl p-0.5 border border-slate-800 text-xs">
              <button
                onClick={() => setMobileTab('screen')}
                className={`px-2.5 py-1 rounded-lg font-bold transition ${mobileTab === 'screen' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                Màn hình
              </button>
              <button
                onClick={() => setMobileTab('chat')}
                className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center gap-1 ${mobileTab === 'chat' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}
              >
                <Gift className="w-3 h-3" />
                <span>Chat & Tặng hoa ({chatMessages.length})</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              title="Đóng xem trực tiếp"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Status HUD Bar */}
        <div className={`px-4 sm:px-6 py-2 border-b flex items-center justify-between gap-2 text-xs flex-wrap shrink-0 ${
          isTargetAdmin 
            ? 'bg-gradient-to-r from-amber-950/70 via-purple-950/40 to-slate-900 border-amber-500/30' 
            : 'bg-indigo-950/40 border-indigo-900/30'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-slate-300 dark:text-slate-300">
              Chế độ: <strong className={isTargetAdmin ? "text-amber-300 font-black" : "text-indigo-400"}>
                {modeLabels[liveData?.mode] || (isTargetAdmin ? '👑 Bảng Quản Trị Hệ Thống' : 'Sảnh Chờ Trực Tuyến')}
              </strong>
            </span>
            {liveData?.qIndex !== undefined && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 text-[11px]">
                Câu {liveData.qIndex + 1} / {liveData.totalQuestions || '?'}
              </span>
            )}
            {liveData?.statusText && (
              <span className="text-[11px] text-amber-200/90 font-medium truncate max-w-xs">
                {liveData.statusText}
              </span>
            )}
          </div>

          {liveData?.score !== undefined && (
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>Điểm: {liveData.score}%</span>
              {liveData.correctCount !== undefined && (
                <span className="text-[11px] text-slate-400 font-normal">
                  ({liveData.correctCount} câu đúng)
                </span>
              )}
            </div>
          )}
        </div>

        {/* 2-Column Main Content (Left: Screen Stream | Right: YouTube Live Chat & Gifts) */}
        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
          
          {/* LEFT: Stream Content Area (Mô phỏng màn hình thiết bị người chơi) */}
          <div className={`flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 ${mobileTab === 'chat' ? 'hidden lg:block' : 'block'}`}>
            {!liveData ? (
              isTargetAdmin ? (
                <div className="py-12 text-center space-y-4 animate-fade-in p-6 rounded-3xl bg-gradient-to-b from-amber-950/40 to-slate-900/80 border border-amber-500/40 shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-3xl mx-auto shadow-lg shadow-amber-500/20 animate-bounce">
                    👑
                  </div>
                  <div className="space-y-1.5 max-w-md mx-auto">
                    <h4 className="font-black text-amber-300 text-lg">
                      Đang xem Trực Tiếp Quản Trị Viên: {targetUser.name}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Quản trị viên đang trực tuyến trên hệ thống! Khi Admin làm đề ôn tập, thi thử, hoặc vào đấu trường, các thao tác sẽ hiển thị trực tiếp tại đây.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>Tín hiệu kết nối 4G / Wi-Fi Sẵn sàng</span>
                  </div>
                </div>
              ) : (
                <div className="py-16 text-center space-y-3">
                  <Activity className="w-12 h-12 text-indigo-400 mx-auto animate-pulse" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base">
                    Đang kết nối tín hiệu màn hình của {targetUser.name}...
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Khi người chơi click chọn đáp án hoặc lướt câu hỏi, màn hình của bạn sẽ tự động hiển thị từng thao tác của họ trong thời gian thực!
                  </p>
                </div>
              )
            ) : !hasQuizQuestion ? (
              /* Khi Admin hoặc người chơi ở Sảnh Chờ / Bảng Quản Trị / Tra Cứu */
              <div className="space-y-4 animate-fade-in">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-950/50 via-slate-900 to-indigo-950/50 border border-amber-500/50 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      <span>{liveData.pageTitle || (isTargetAdmin ? 'Bảng Điều Khiển Quản Trị Viên' : 'Sảnh Chờ Trực Tuyến')}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/40 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Trực tiếp thời gian thực</span>
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                    <div className="text-sm font-bold text-white flex items-center gap-2">
                      <span className="text-lg">{isTargetAdmin ? '👑' : '🎮'}</span>
                      <span>{liveData.statusText || `${targetUser.name} đang trực tuyến`}</span>
                    </div>
                    {liveData.subjectName && (
                      <div className="text-xs text-indigo-300 flex items-center gap-1.5 pt-1 border-t border-slate-800">
                        <span>📚 Môn học:</span>
                        <strong className="text-white font-bold">{liveData.subjectName}</strong>
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                    ✨ <strong>Mẹo giao lưu:</strong> Bạn có thể dùng thanh quà tặng bên dưới hoặc khung Live Chat bên phải để gửi bình luận bay ngang màn hình của {targetUser.name}!
                  </div>
                </div>

                {/* 1-Touch Gifts & Cheering Bar */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-indigo-500/10 border border-rose-300/40 dark:border-rose-800/40 space-y-2 mt-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-rose-500 dark:text-rose-400 uppercase tracking-wide flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-rose-500 animate-bounce" />
                      <span>Tặng quà bay qua màn hình {targetUser.name}:</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-semibold">1-Click bay quà</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    {LIVE_GIFTS.map((g) => (
                      <button
                        key={g.type}
                        onClick={() => handleSendGift(g)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:scale-105 active:scale-95 text-xs font-bold shadow-sm border border-slate-200 dark:border-slate-700 transition shrink-0"
                        title={g.desc}
                      >
                        <span className="text-lg">{g.emoji}</span>
                        <span className="text-slate-700 dark:text-slate-200 font-bold">{g.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in" key={liveData.qIndex}>
                {/* Question Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                      Câu hỏi số {liveData.qIndex !== undefined ? liveData.qIndex + 1 : 1}
                    </span>
                    {liveData.selectedOption !== null && liveData.selectedOption !== undefined && (
                      <span className={`inline-flex items-center gap-1 font-bold ${
                        liveData.isCorrect === true 
                          ? 'text-emerald-500' 
                          : liveData.isCorrect === false 
                            ? 'text-rose-500' 
                            : 'text-indigo-500'
                      }`}>
                        {liveData.isCorrect === true ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đã chọn ĐÚNG
                          </>
                        ) : liveData.isCorrect === false ? (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Đã chọn SAI
                          </>
                        ) : (
                          'Đã khoanh đáp án'
                        )}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug whitespace-pre-wrap font-sans">
                    {liveData.questionText || liveData.questionSnippet || 'Đang chờ tải câu hỏi...'}
                  </h3>
                </div>

                {/* Options List */}
                {Array.isArray(liveData.options) && liveData.options.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Lựa chọn đáp án trên màn hình của họ:
                    </div>

                    {liveData.options.map((optText, idx) => {
                      const isSelected = liveData.selectedOption === idx;
                      const letter = letters[idx] || (idx + 1);

                      let cardClass = "bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                      let badgeClass = "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300";

                      if (isSelected) {
                        if (liveData.isCorrect === true) {
                          cardClass = "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/20";
                          badgeClass = "bg-emerald-500 text-white";
                        } else if (liveData.isCorrect === false) {
                          cardClass = "bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-100 ring-2 ring-rose-500/20";
                          badgeClass = "bg-rose-500 text-white";
                        } else {
                          cardClass = "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-900 dark:text-indigo-100 ring-2 ring-indigo-500/20";
                          badgeClass = "bg-indigo-600 text-white";
                        }
                      }

                      return (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${cardClass}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`w-7 h-7 rounded-lg font-bold flex items-center justify-center text-xs shrink-0 shadow-sm ${badgeClass}`}>
                              {letter}
                            </span>
                            <span className="text-xs sm:text-sm font-medium whitespace-pre-wrap">
                              {optText}
                            </span>
                          </div>

                          {isSelected && (
                            <div className="shrink-0 flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-400 text-[10px] font-bold">
                              <Eye className="w-3 h-3" />
                              <span>Đang chọn</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 1-Touch Gifts & Cheering Bar (Bấm ngay dưới câu hỏi để bắn hoa & tim qua màn hình của họ) */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-500/10 via-amber-500/10 to-indigo-500/10 border border-rose-300/40 dark:border-rose-800/40 space-y-2 mt-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-rose-500 dark:text-rose-400 uppercase tracking-wide flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-rose-500 animate-bounce" />
                      <span>Tặng quà bay qua màn hình {targetUser.name}:</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-semibold">1-Click bay quà</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    {LIVE_GIFTS.map((g) => (
                      <button
                        key={g.type}
                        onClick={() => handleSendGift(g)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:scale-105 active:scale-95 text-xs font-bold shadow-sm border border-slate-200 dark:border-slate-700 transition shrink-0"
                        title={g.desc}
                      >
                        <span className="text-lg">{g.emoji}</span>
                        <span className="text-slate-700 dark:text-slate-200 font-bold">{g.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: YouTube Live Chat & Gift Shop (Khung Chat & Tặng Hoa Ảo Diệu) */}
          <div className={`w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/80 dark:bg-slate-950/60 shrink-0 ${mobileTab === 'screen' ? 'hidden lg:flex' : 'flex'}`}>
            
            {/* Live Chat Title Header */}
            <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-rose-500" />
                <span className="font-black text-xs text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                  Live Chat Trực Tiếp
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 font-bold border border-cyan-500/30">
                <Sparkles className="w-2.5 h-2.5" />
                Chữ bay ngang màn hình
              </span>
            </div>

            {/* Chat Messages Feed (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 custom-scrollbar min-h-[220px] lg:min-h-0">
              {chatMessages.length === 0 ? (
                <div className="py-12 text-center space-y-2 text-slate-400 dark:text-slate-500">
                  <Sparkles className="w-8 h-8 mx-auto text-cyan-400/60 animate-pulse" />
                  <p className="text-xs font-semibold">Chưa có bình luận nào</p>
                  <p className="text-[11px] max-w-[220px] mx-auto text-slate-400">
                    Bấm <strong>Tặng Hoa 💐</strong> hoặc gửi bình luận! Lời nhắn của bạn sẽ <strong>bay ngang màn hình</strong> của họ như YouTube Live!
                  </p>
                </div>
              ) : (
                chatMessages.map((msg) => (
                  <div key={msg.id} className="flex items-start gap-2 text-xs animate-pop">
                    <UserAvatar avatar={msg.sender?.avatar || '🦁'} size="sm" className="w-5 h-5 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-bold text-amber-500 dark:text-amber-400 text-[11px] truncate">
                          {msg.sender?.name || 'Khách'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>
                      
                      {msg.isGift ? (
                        // Card quà tặng Super Chat kiểu YouTube Live
                        <div className="mt-1 p-2 rounded-xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/40 text-amber-900 dark:text-amber-200 font-bold shadow-sm flex items-center gap-2">
                          <span className="text-2xl shrink-0 animate-bounce">{msg.giftEmoji || '💐'}</span>
                          <div className="min-w-0">
                            <span className="text-[10px] font-black uppercase text-amber-500 tracking-wider block">
                              ĐÃ TẶNG: {msg.giftName || 'QUÀ TẶNG'}
                            </span>
                            <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                              {msg.text}
                            </span>
                          </div>
                        </div>
                      ) : (
                        // Tin nhắn thường
                        <p className="text-slate-800 dark:text-slate-200 font-medium break-words mt-0.5 bg-white dark:bg-slate-900/90 px-2.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
                          {msg.text}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Quick Gifts Bar (NÚT TẶNG HOA, TIM, PHÁO HOA, VƯƠNG MIỆN CỰC VIP) */}
            <div className="p-2 border-t border-slate-200 dark:border-slate-800 bg-gradient-to-r from-rose-50/60 via-amber-50/60 to-purple-50/60 dark:from-slate-900/90 dark:to-slate-900/90">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[10px] font-black text-rose-500 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" />
                  <span>Tặng quà Live Stream (Phóng chữ & hoa):</span>
                </span>
                <span className="text-[10px] text-slate-400">1-Click</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                {LIVE_GIFTS.map((g) => (
                  <button
                    key={g.type}
                    onClick={() => handleSendGift(g)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:scale-105 active:scale-95 text-xs font-bold shadow-sm border border-slate-200 dark:border-slate-700 transition shrink-0"
                    title={g.desc}
                  >
                    <span className="text-base">{g.emoji}</span>
                    <span className="text-[11px] text-slate-700 dark:text-slate-200">{g.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Reactions Bar (Bấm nhanh các emoji cổ vũ) */}
            <div className="p-2 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 custom-scrollbar">
                {quickReactions.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickReaction(r.text)}
                    className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold whitespace-nowrap transition active:scale-95 border border-slate-200/60 dark:border-slate-700 shrink-0"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input Form */}
            <form onSubmit={handleSendComment} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Gửi chữ bay qua màn hình ${targetUser.name}...`}
                  maxLength={100}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-600 hover:to-indigo-700 text-white font-bold transition disabled:opacity-40 disabled:cursor-not-allowed shadow-md shrink-0 active:scale-95"
                  title="Gửi bình luận bay qua màn hình"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

          </div>

        </div>

        {/* Footer info */}
        <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Đang phát trực tiếp thời gian thực • Live Chat & Tặng Quà Danmaku BẬT</span>
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition text-xs"
          >
            Đóng màn hình
          </button>
        </div>
      </div>
    </div>
  );
}
