import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  UserPlus, 
  LogIn, 
  Sparkles, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Zap,
  Smile
} from 'lucide-react';
import { login, register, createGuestUser } from '../utils/auth';
import { sound } from '../utils/sound';

const AVATARS = ['🦁', '🐯', '🦊', '🐻', '🐼', '🚀', '⚡', '👑', '🎯', '🐧', '☁️', '🔥', '🦄', '🦅'];

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  if (!isOpen) return null;

  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🦁');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleLogin = (e) => {
    e?.preventDefault();
    setError(null);
    sound.playClick();

    const res = login(username, password);
    if (res.success) {
      sound.playFanfare();
      setSuccess('Đăng nhập thành công! Đang chuyển hướng...');
      setTimeout(() => {
        if (onAuthSuccess) onAuthSuccess(res.user);
        onClose();
      }, 500);
    } else {
      sound.playWrong();
      setError(res.error);
    }
  };

  const handleRegister = (e) => {
    e?.preventDefault();
    setError(null);
    sound.playClick();

    const res = register(username, password, displayName || username, selectedAvatar);
    if (res.success) {
      sound.playFanfare();
      setSuccess('Tạo tài khoản thành công! Chúc bạn thi đấu vui vẻ.');
      setTimeout(() => {
        if (onAuthSuccess) onAuthSuccess(res.user);
        onClose();
      }, 500);
    } else {
      sound.playWrong();
      setError(res.error);
    }
  };

  const handleCreateGuest = () => {
    setError(null);
    sound.playClick();
    const res = createGuestUser(displayName || null, selectedAvatar);
    if (res.success) {
      sound.playStreak();
      setSuccess(`Đã tạo tài khoản khách: ${res.user.displayName}! Bạn có thể chơi ngay.`);
      setTimeout(() => {
        if (onAuthSuccess) onAuthSuccess(res.user);
        onClose();
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-pop"
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg text-2xl">
              {selectedAvatar}
            </div>
            <div>
              <h2 className="text-xl font-black">
                {tab === 'login' ? 'Đăng Nhập Tài Khoản' : 'Đăng Ký Tài Khoản Mới'}
              </h2>
              <p className="text-xs text-indigo-100">
                Lưu điểm thi, lịch sử solo và thứ hạng vinh danh
              </p>
            </div>
          </div>
        </div>

        {/* Tabs Switcher */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-1">
          <button
            onClick={() => {
              setTab('login');
              setError(null);
              sound.playClick();
            }}
            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition flex items-center justify-center gap-2 ${
              tab === 'login'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Đăng Nhập</span>
          </button>

          <button
            onClick={() => {
              setTab('register');
              setError(null);
              sound.playClick();
            }}
            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition flex items-center justify-center gap-2 ${
              tab === 'register'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Đăng Ký</span>
          </button>
        </div>

        {/* Body Form */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs font-semibold flex items-start gap-2.5 animate-pop">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-semibold flex items-center gap-2.5 animate-pop">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="space-y-3.5">
            {/* Username */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Tên đăng nhập:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ví dụ: nguyenvanan"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Display Name (Only in Register) */}
            {tab === 'register' && (
              <div className="space-y-1 animate-pop">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Tên hiển thị khi thi đấu:
                </label>
                <div className="relative">
                  <Smile className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Mật khẩu:
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Avatar Picker (Only in Register) */}
            {tab === 'register' && (
              <div className="space-y-1.5 animate-pop">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Chọn biểu tượng Avatar:
                </label>
                <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setSelectedAvatar(av)}
                      className={`w-8 h-8 rounded-lg text-base flex items-center justify-center transition ${
                        selectedAvatar === av 
                          ? 'bg-indigo-600 text-white scale-110 shadow-md ring-2 ring-indigo-500/40' 
                          : 'bg-white dark:bg-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
            >
              {tab === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              <span>{tab === 'login' ? 'ĐĂNG NHẬP NGAY' : 'TẠO TÀI KHOẢN'}</span>
            </button>
          </form>

          {/* Quick Guest Creation Section (Ai gặp lỗi hoặc muốn chơi nhanh) */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>Hoặc không cần tài khoản:</span>
            </div>

            <button
              type="button"
              onClick={handleCreateGuest}
              className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-95"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>⚡ TẠO TÀI KHOẢN KHÁCH (CHƠI NGAY 1 GIÂY)</span>
            </button>

            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-snug">
              Không cần nhớ mật khẩu! Bấm tạo tài khoản khách để vào phòng thi đấu solo ngay lập tức.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
