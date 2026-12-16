import React from 'react';
import { 
  RotateCcw, 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  X, 
  ArrowRight
} from 'lucide-react';

export default function ResetModal({
  isOpen,
  onClose,
  onResetPractice,
  onResetAll,
  stats = { answered: 0, wrongCount: 0, bookmarkCount: 0, examHistoryCount: 0 }
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop">
      <div 
        className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 overflow-hidden space-y-6 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200 dark:border-indigo-800 shrink-0">
              <RotateCcw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Làm lại từ đầu / Đặt lại dữ liệu
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Chọn chế độ làm lại để ôn tập kiến thức hiệu quả nhất
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options Container */}
        <div className="space-y-4">
          
          {/* Option 1: Chỉ làm lại Ôn tập (Khuyên dùng) */}
          <div className="p-5 rounded-2xl border-2 border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/40 dark:bg-indigo-950/20 hover:border-indigo-400 dark:hover:border-indigo-600 transition space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 shrink-0">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    1. Làm lại phần Ôn tập
                  </h3>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    (Khuyên dùng để luyện lại toàn bộ câu hỏi)
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300 shrink-0">
                Phổ biến nhất
              </span>
            </div>

            <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5 pl-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Xóa sạch <strong>{stats.answered}</strong> câu đã chọn trong phần Ôn tập</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Làm mới danh sách <strong>{stats.wrongCount}</strong> câu đã làm sai</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Đưa bạn về ngay <strong>Câu 1</strong> để làm lại từ đầu</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="w-4 text-center font-bold">🔒</span>
                <span>Giữ nguyên <strong>{stats.bookmarkCount}</strong> câu đánh dấu & <strong>{stats.examHistoryCount}</strong> bài thi đã làm</span>
              </li>
            </ul>

            <button
              onClick={() => {
                onResetPractice();
                onClose();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 active:scale-[0.99] transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chỉ làm lại phần Ôn tập</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Option 2: Xóa sạch toàn bộ mọi thứ làm lại từ đầu */}
          <div className="p-5 rounded-2xl border-2 border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 hover:border-rose-400 dark:hover:border-rose-700 transition space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-md shadow-rose-500/20 shrink-0">
                  <Trash2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-rose-900 dark:text-rose-200">
                    2. XÓA HẾT MỌI THỨ & BẮT ĐẦU LẠI TỪ CON SỐ 0
                  </h3>
                  <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                    (Khôi phục ứng dụng hoàn toàn trắng mới như lúc đầu)
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300 shrink-0">
                Xóa 100%
              </span>
            </div>

            <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5 pl-1">
              <li className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Xóa toàn bộ <strong>{stats.answered}</strong> câu tiến độ ôn tập</span>
              </li>
              <li className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Xóa toàn bộ <strong>{stats.wrongCount}</strong> câu đã sai</span>
              </li>
              <li className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Xóa toàn bộ <strong>{stats.bookmarkCount}</strong> câu đã đánh dấu bookmark</span>
              </li>
              <li className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Xóa toàn bộ <strong>{stats.examHistoryCount}</strong> kết quả lịch sử thi</span>
              </li>
            </ul>

            <button
              onClick={() => {
                onResetAll();
                onClose();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-[0.99] transition flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa sạch toàn bộ & Làm lại từ đầu</span>
            </button>
          </div>

        </div>

        {/* Footer / Cancel */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <span>Hành động xóa không thể khôi phục lại.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
          >
            Đóng / Giữ nguyên
          </button>
        </div>

      </div>
    </div>
  );
}
