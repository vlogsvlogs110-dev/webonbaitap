import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, Clock, AlertTriangle, LogOut } from 'lucide-react';
import { isUserBanned, logout } from '../utils/auth';

export default function BannedGuardModal({ currentUser, onBannedResolved }) {
  const [banStatus, setBanStatus] = useState(() => {
    if (!currentUser) return null;
    return isUserBanned(currentUser.id, currentUser.username);
  });
  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    const b = isUserBanned(currentUser?.id, currentUser?.username);
    return b && b.remainingSeconds ? b.remainingSeconds : 0;
  });

  // Chỉ kích hoạt onBannedResolved khi tài khoản thực sự từng bị cấm và vừa được gỡ
  const wasBannedRef = useRef(Boolean(banStatus?.isBanned));

  useEffect(() => {
    const checkBan = () => {
      if (!currentUser) {
        setBanStatus(null);
        return;
      }
      const b = isUserBanned(currentUser.id, currentUser.username);
      if (b && b.isBanned) {
        wasBannedRef.current = true;
        setBanStatus(b);
        if (b.remainingSeconds) {
          setRemainingSeconds(b.remainingSeconds);
        }
      } else {
        setBanStatus(null);
        if (wasBannedRef.current) {
          wasBannedRef.current = false;
          if (onBannedResolved) onBannedResolved();
        }
      }
    };

    checkBan();
    const interval = setInterval(checkBan, 1000);

    const handleBanEvent = () => checkBan();
    window.addEventListener('user_ban_status_change', handleBanEvent);

    return () => {
      clearInterval(interval);
      window.removeEventListener('user_ban_status_change', handleBanEvent);
    };
  }, [currentUser]);

  if (!banStatus) return null;

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const timeFormatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-rose-500/40 shadow-2xl p-6 sm:p-7 text-center space-y-5 animate-pop">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center border border-rose-500/20 shadow-inner">
          <ShieldAlert className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30">
            Tài Khoản Đang Bị Cấm
          </span>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Bạn Đang Bị Admin Khóa 10 Phút
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Lý do: <strong className="text-rose-600 dark:text-rose-400">{banStatus.reason || 'Vi phạm nội quy / Spam'}</strong>
          </p>
        </div>

        {/* Countdown Box */}
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 space-y-1">
          <div className="text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center justify-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Thời gian tự động mở khóa còn:</span>
          </div>
          <div className="text-3xl font-black font-mono text-rose-600 dark:text-rose-400 tracking-wider">
            {timeFormatted}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Khi hết 10 phút, hệ thống sẽ tự động gỡ cấm. Quản trị viên (Admin) cũng có thể gỡ ban sớm bất cứ lúc nào!
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => {
              logout();
              window.location.reload();
            }}
            className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất tài khoản</span>
          </button>
        </div>
      </div>
    </div>
  );
}
