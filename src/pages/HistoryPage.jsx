import React, { useState } from 'react';
import { 
  History, 
  Trash2, 
  Clock, 
  Trophy, 
  Calendar, 
  ArrowRight,
  HelpCircle,
  Eye,
  CheckCircle2,
  XCircle,
  Award
} from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';
import { calculateGrade } from '../utils/grading';

export default function HistoryPage({
  examHistory = [],
  onClearHistory,
  onReviewResult
}) {
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  // Format ngày theo chuẩn VN
  const formatDate = (isoString) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Gần đây';
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
      
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <History className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Lịch Sử Làm Bài Thi
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Đã ghi nhận <strong className="text-indigo-600 dark:text-indigo-400">{examHistory.length}</strong> lượt thi
            </p>
          </div>
        </div>

        {examHistory.length > 0 && (
          <button
            onClick={() => setIsClearModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-900/40 transition"
          >
            <Trash2 className="w-4 h-4" />
            <span>Xóa lịch sử</span>
          </button>
        )}

      </div>

      {/* History List or Empty State */}
      {examHistory.length > 0 ? (
        <div className="space-y-3">
          {examHistory.map((item, idx) => {
            const grade = calculateGrade(item.correct, item.total);

            return (
              <div
                key={item.id || idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {/* Score badge */}
                  <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center shrink-0 border ${
                    grade.isPassed
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                  }`}>
                    <span className="text-xl font-black leading-none">{grade.score10}</span>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">/ 10 ĐIỂM</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(item.date)}</span>
                      <span>•</span>
                      <span>{item.score}%</span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Đề {item.total} câu • Đúng {item.correct}/{item.total} câu
                      </h3>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        grade.isPassed 
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200' 
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                      }`}>
                        {grade.isPassed ? 'ĐẠT' : 'CHƯA ĐẠT'} • Điểm {grade.letterGrade} ({grade.rank})
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đúng {item.correct}
                      </span>
                      <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400 font-medium">
                        <XCircle className="w-3.5 h-3.5" />
                        Sai {item.wrong}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDuration(item.timeSpentSeconds)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => onReviewResult(item)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-700 dark:text-slate-200 text-xs font-bold transition active:scale-95"
                >
                  <Eye className="w-4 h-4" />
                  <span>Xem lại kết quả</span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
            <History className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Chưa có lịch sử làm bài thi
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Hãy bắt đầu thử sức bằng một bài thi trắc nghiệm ngẫu nhiên để ghi nhận kết quả và theo dõi tiến bộ của bạn!
          </p>
        </div>
      )}

      {/* Clear Confirmation Modal */}
      <ConfirmationModal
        isOpen={isClearModalOpen}
        title="Xóa toàn bộ lịch sử làm bài?"
        message="Hành động này sẽ xóa vĩnh viễn tất cả các kết quả thi đã lưu trước đây. Bạn có chắc chắn không?"
        confirmText="Xóa lịch sử"
        confirmColor="rose"
        onConfirm={() => {
          setIsClearModalOpen(false);
          onClearHistory();
        }}
        onCancel={() => setIsClearModalOpen(false)}
      />

    </div>
  );
}
