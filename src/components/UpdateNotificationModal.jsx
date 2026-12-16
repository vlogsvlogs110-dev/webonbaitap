import React from 'react';
import { 
  Bell, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Wifi, 
  Key, 
  RotateCcw, 
  Sliders, 
  Trophy, 
  Swords, 
  ArrowRight,
  Flame
} from 'lucide-react';
import { APP_VERSION, RELEASE_DATE, CHANGELOG, markUpdateAsSeen } from '../utils/version';

export default function UpdateNotificationModal({ isOpen, onClose, onNavigateToSolo }) {
  if (!isOpen) return null;

  const currentUpdate = CHANGELOG[0];

  const handleClose = () => {
    markUpdateAsSeen();
    onClose();
  };

  const handleGoToSolo = () => {
    markUpdateAsSeen();
    onClose();
    if (onNavigateToSolo) onNavigateToSolo();
  };

  const iconMap = {
    Wifi,
    Key,
    RotateCcw,
    Sliders,
    Trophy,
    Swords
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-pop flex flex-col max-h-[90vh]"
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition"
            aria-label="Đóng thông báo"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-amber-300 animate-spin" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-white/25">
                <Flame className="w-3 h-3 text-amber-300" />
                <span>BẢN CẬP NHẬT MỚI: V{APP_VERSION}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black mt-1">
                {currentUpdate.title}
              </h2>
              <span className="text-xs text-white/80">Phát hành ngày {RELEASE_DATE}</span>
            </div>
          </div>
        </div>

        {/* Modal Body: Highlights list */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Nội dung chi tiết các tính năng mới được cập nhật:
          </div>

          <div className="space-y-3">
            {currentUpdate.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <div 
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-start gap-3.5 transition hover:border-indigo-400"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Đã hiểu, đóng thông báo
          </button>

          <button
            onClick={handleGoToSolo}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white text-xs sm:text-sm font-black shadow-lg shadow-indigo-600/25 hover:opacity-95 transition flex items-center gap-2"
          >
            <span>Vào Đấu Trường Trải Nghiệm Ngay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
