import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Sparkles,
  ArrowLeft,
  Coins,
  Gift,
  ShieldAlert,
  Play
} from 'lucide-react';

const DEFAULT_POKER_URL = 'https://poker-faces.vlogsvlogs110.workers.dev';

export default function PokerClubPage({
  currentUser,
  onOpenAuthModal,
  onGoHome,
  onNavigatePractice
}) {
  const [pokerUrl, setPokerUrl] = useState(() => {
    return localStorage.getItem('my_custom_poker_url') || DEFAULT_POKER_URL;
  });
  const [inputUrl, setInputUrl] = useState(pokerUrl);
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Hệ thống Xu ảo (Coin) - mặc định tặng 1.000 Xu (1k chip) cho người mới
  const [coins, setCoins] = useState(() => {
    try {
      const stored = localStorage.getItem('quiz_poker_coins');
      if (stored !== null) return Number(stored);
      localStorage.setItem('quiz_poker_coins', '1000');
      return 1000;
    } catch {
      return 1000;
    }
  });

  const [claimFeedback, setClaimFeedback] = useState(false);
  const [showLegalPopup, setShowLegalPopup] = useState(() => !localStorage.getItem('quiz_poker_legal_ack'));

  // Lấy dữ liệu tài khoản EduQuiz của người dùng
  const userName = currentUser?.displayName || currentUser?.username || 'Khách';
  const userAvatar = currentUser?.avatar || '🦁';
  const userRole = currentUser?.isAdmin
    ? 'Quản Trị Viên'
    : currentUser?.isGuest
    ? 'Khách'
    : 'Học Viên EduQuiz';

  // URL truyền sẵn tên và avatar vào Poker client
  const fullGameUrl = React.useMemo(() => {
    try {
      const u = new URL(pokerUrl);
      u.searchParams.set('name', userName);
      u.searchParams.set('avatar', userAvatar);
      return u.toString();
    } catch {
      return `${pokerUrl}?name=${encodeURIComponent(userName)}&avatar=${encodeURIComponent(userAvatar)}`;
    }
  }, [pokerUrl, userName, userAvatar]);

  // Tự động mở tab web Poker khi vào trang này
  useEffect(() => {
    try {
      window.open(fullGameUrl, '_blank');
    } catch (e) {
      console.warn('Could not auto-open poker window:', e);
    }
  }, [fullGameUrl]);

  // Boss Key: Phím tắt Esc quay về học tập
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (onNavigatePractice) {
          onNavigatePractice();
        } else if (onGoHome) {
          onGoHome();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigatePractice, onGoHome]);

  // Hết tiền (0 Xu) mới được nhận cứu trợ 500 Xu
  const handleClaimCoins = () => {
    if (coins > 0) {
      alert(`Bạn vẫn còn ${coins.toLocaleString('vi-VN')} Xu! Hết tiền (0 Xu) mới được nhận cứu trợ 500 Xu nhé!`);
      return;
    }
    const newTotal = 500;
    setCoins(newTotal);
    try {
      localStorage.setItem('quiz_poker_coins', String(newTotal));
    } catch {}
    setClaimFeedback(true);
    setTimeout(() => setClaimFeedback(false), 3000);
  };

  const handleOpenWebDirectly = () => {
    window.open(fullGameUrl, '_blank');
  };

  const handleSaveUrl = (newUrl) => {
    const clean = (newUrl || inputUrl).trim();
    if (!clean) return;
    setPokerUrl(clean);
    localStorage.setItem('my_custom_poker_url', clean);
    setIsEditingUrl(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-8 space-y-6 animate-fade-in">
      {/* ====================================================
          HERO CARD: CỔNG NHẢY RA WEB POKER RIÊNG BIỆT (KHÔNG NHÚNG IFRAME)
          ==================================================== */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-10 shadow-2xl border-2 border-emerald-500/40 relative overflow-hidden text-center space-y-6">
        {/* Ambient Casino Lighting */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Badges */}
        <div className="flex items-center justify-center gap-2 flex-wrap relative z-10">
          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500 text-slate-950 shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            WEB POKER CLOUDFLARE RIÊNG BIỆT
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
            🃏 100% TIẾNG VIỆT
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-400/20 text-purple-300 border border-purple-400/40">
            {userAvatar} {userName} ({userRole})
          </span>
        </div>

        {/* Title */}
        <div className="space-y-3 relative z-10">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3 flex-wrap">
            <span>BÀN POKER TEXAS HOLD'EM</span>
            <span className="text-amber-400">♠️♥️♦️♣️</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Hệ thống Poker hoạt động hoàn toàn trên tab website độc lập để mang lại trải nghiệm toàn màn hình mượt mà nhất, không bị bó hẹp trong khung nhỏ của EduQuiz!
          </p>
        </div>

        {/* Cụm Ví Xu & Nhận 50.000 Xu */}
        <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4 flex-wrap pt-2">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-800/90 border border-amber-400/40 text-amber-300 shadow-lg">
            <Coins className="w-5 h-5 text-amber-400 animate-pulse" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-slate-400">Số dư Xu ảo</div>
              <div className="text-base sm:text-lg font-black font-mono text-amber-300">
                {coins.toLocaleString('vi-VN')} Xu
              </div>
            </div>
          </div>

          <button
            onClick={handleClaimCoins}
            className={`px-5 py-3 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2 transition active:scale-95 group ${
              coins > 0
                ? 'bg-slate-800/80 text-slate-300 border border-slate-700/60 hover:bg-slate-700/80'
                : 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-amber-500/25 animate-pulse'
            }`}
            title={coins > 0 ? `Còn ${coins.toLocaleString('vi-VN')} Xu. Hết tiền mới được nhận cứu trợ 500 Xu!` : 'Đã hết tiền: Bấm nhận ngay +500 Xu cứu trợ!'}
          >
            <Gift className="w-5 h-5 text-current group-hover:rotate-12 transition-transform" />
            <span>{coins > 0 ? `💰 Còn ${coins.toLocaleString('vi-VN')} Xu (Hết mới nhận)` : '🎁 Nhận 500 Xu Cứu Trợ'}</span>
          </button>
        </div>

        {claimFeedback && (
          <div className="py-3 px-5 rounded-2xl bg-amber-500/25 border-2 border-amber-400 text-amber-200 text-sm sm:text-base font-black animate-bounce max-w-lg mx-auto shadow-xl">
            🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+500 Xu vào ví!)
          </div>
        )}

        {/* NÚT KHỔNG LỒ: NHẢY RA WEB POKER TOÀN TRANG (TAB MỚI) */}
        <div className="relative z-10 pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleOpenWebDirectly}
            className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-lg sm:text-2xl shadow-2xl shadow-emerald-500/40 flex items-center justify-center gap-3 transition active:scale-95 group hover:shadow-emerald-500/60"
          >
            <Play className="w-7 h-7 fill-slate-950 group-hover:scale-110 transition-transform" />
            <span>🚀 BẤM VÀO ĐÂY ĐỂ MỞ WEB POKER (TAB MỚI)</span>
            <ExternalLink className="w-6 h-6 opacity-80 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Cảnh báo tiền ảo & trách nhiệm pháp lý */}
        <div className="relative z-10 pt-3 border-t border-white/10 max-w-2xl mx-auto space-y-1.5 text-xs text-amber-300/90">
          <div className="flex items-center justify-center gap-2 font-black text-rose-400 sm:text-sm">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            <span>MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT VÀ GIA TỘC HỌ VŨ CHỊU TRÁCH NHIỆM</span>
          </div>
          <div>
            <strong>Lưu ý:</strong> Xu và Chip trong game là 100% TIỀN ẢO GIẢI TRÍ, không có giá trị nạp rút hay quy đổi tiền thật.
          </div>
        </div>
      </div>

      {/* Cấu hình URL & Trở về */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 px-2 gap-3">
        <button
          onClick={onGoHome}
          className="hover:text-white flex items-center gap-1.5 transition font-semibold px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay về Trang chủ EduQuiz</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowLegalPopup(true)}
            className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2 flex items-center gap-1 transition"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Xem Tuyên bố Pháp lý</span>
          </button>
          <span>Server: <code className="text-emerald-400 font-mono">{pokerUrl}</code></span>
        </div>
      </div>

      {/* POPUP PHÁP LÝ */}
      {showLegalPopup && (
        <div className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border-2 border-emerald-500/80 p-6 sm:p-8 text-center shadow-2xl shadow-emerald-950/80 space-y-5 animate-pop relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 to-emerald-500 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                ⚖️
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight">
                THÔNG BÁO VỀ TRÁCH NHIỆM PHÁP LÝ
              </h2>
              <p className="text-xs text-slate-400">
                Quy định & điều khoản miễn trừ trách nhiệm trước khi tham gia
              </p>
            </div>

            <div className="relative z-10 text-left text-xs sm:text-sm text-slate-300 space-y-3 bg-slate-950/70 p-4 sm:p-5 rounded-2xl border border-white/10 leading-relaxed max-h-[60vh] overflow-y-auto">
              {/* KHUNG THÔNG BÁO PHÁP LÝ ĐẶC BIỆT - GHI TO RÕ RÀNG */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-900/80 via-red-950 to-rose-900/80 border-2 border-rose-500 shadow-xl shadow-rose-950/80 text-center space-y-1">
                <div className="text-xs font-black uppercase tracking-wider text-rose-400">
                  ⚠️ TUYÊN BỐ TRÁCH NHIỆM PHÁP LÝ ĐẶC BIỆT ⚠️
                </div>
                <div className="text-base sm:text-xl font-black text-amber-300 tracking-wide uppercase leading-snug drop-shadow-md">
                  MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT VÀ GIA TỘC HỌ VŨ CHỊU TRÁCH NHIỆM
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-base shrink-0">🏛️</span>
                <div>
                  <strong className="text-amber-300 block text-sm sm:text-base">Trách nhiệm pháp lý:</strong>
                  <span className="text-white font-black text-sm sm:text-base">Mọi vấn đề pháp lý phát sinh do bạn Hằng LT và gia tộc họ Vũ hoàn toàn chịu trách nhiệm theo cam kết.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-base shrink-0">🪙</span>
                <div>
                  <strong className="text-white block">100% Xu ảo giải trí (Play-money):</strong>
                  <span>Toàn bộ điểm số, tiền cược và chip trong trò chơi hoàn toàn là điểm ảo giải trí miễn phí. Tuyệt đối <strong>KHÔNG</strong> có giá trị quy đổi thành tiền mặt, thẻ cào hay bất kỳ tài sản thật nào ngoài đời thực dưới mọi hình thức.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-base shrink-0">🎓</span>
                <div>
                  <strong className="text-white block">Mục đích sử dụng:</strong>
                  <span>Nền tảng vận hành phi lợi nhuận, phi thương mại, phục vụ nghiên cứu công nghệ mạng và giao lưu giải trí lành mạnh giữa các bạn học.</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-1">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.setItem('quiz_poker_legal_ack', 'true');
                  } catch {}
                  setShowLegalPopup(false);
                }}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-emerald-500/30 transition active:scale-95"
              >
                Tôi đã hiểu và Đồng ý ➔
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
