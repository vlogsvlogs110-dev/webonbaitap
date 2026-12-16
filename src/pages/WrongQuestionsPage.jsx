import React, { useState } from 'react';
import { 
  AlertCircle, 
  Trash2, 
  Play, 
  CheckCircle2, 
  BookOpen, 
  ArrowRight,
  HelpCircle,
  RotateCcw
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import ConfirmationModal from '../components/ConfirmationModal';

export default function WrongQuestionsPage({
  questions = [],
  wrongQuestionsMap = {},
  bookmarks = [],
  onToggleBookmark,
  onClearWrongQuestions,
  onStartWrongPractice
}) {
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  // Lọc ra các câu hỏi có trong wrongQuestionsMap
  const wrongIds = Object.keys(wrongQuestionsMap).map(Number);
  const wrongQuestions = questions.filter(q => wrongIds.includes(q.id));

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  const handleConfirmClear = () => {
    setIsClearModalOpen(false);
    onClearWrongQuestions();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
      
      {/* Header bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Câu Hỏi Đã Làm Sai
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Bạn có <strong className="text-rose-600 dark:text-rose-400">{wrongQuestions.length}</strong> câu cần ôn lại
            </p>
          </div>
        </div>

        {wrongQuestions.length > 0 && (
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onStartWrongPractice}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-500/20 active:scale-95 transition"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Ôn lại câu sai</span>
            </button>

            <button
              onClick={() => setIsClearModalOpen(true)}
              className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-800 transition"
              title="Xóa toàn bộ lịch sử câu sai"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

      {/* List or Empty State */}
      {wrongQuestions.length > 0 ? (
        <div className="space-y-3">
          {wrongQuestions.map((q, idx) => {
            const isExpanded = expandedId === q.id;
            const wrongData = wrongQuestionsMap[q.id];

            return (
              <div 
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition"
              >
                <div 
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {q.question}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          Đáp án đúng: {letters[q.correctAnswer]}
                        </span>
                        {wrongData?.count > 1 && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 text-[10px] font-bold">
                            Đã sai {wrongData.count} lần
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium shrink-0">
                    {isExpanded ? 'Thu gọn' : 'Xem câu hỏi'}
                  </span>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-800/30">
                    <QuestionCard
                      question={q}
                      currentIndex={idx}
                      totalQuestions={wrongQuestions.length}
                      mode="review"
                      userExamAnswer={-1}
                      isBookmarked={bookmarks.includes(q.id)}
                      onToggleBookmark={onToggleBookmark}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Tuyệt vời! Không có câu hỏi nào bị sai
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Khi bạn trả lời sai một câu trong chế độ ôn tập hoặc thi thử, hệ thống sẽ tự động lưu vào đây để bạn dễ dàng luyện lại.
          </p>
        </div>
      )}

      {/* Clear Confirmation Modal */}
      <ConfirmationModal
        isOpen={isClearModalOpen}
        title="Xóa danh sách câu đã sai?"
        message="Hành động này sẽ xóa toàn bộ lịch sử các câu hỏi đã làm sai. Bạn có chắc chắn muốn xóa không?"
        confirmText="Xóa sạch"
        confirmColor="rose"
        onConfirm={handleConfirmClear}
        onCancel={() => setIsClearModalOpen(false)}
      />

    </div>
  );
}
