import React, { useState } from 'react';
import { 
  Bookmark, 
  Trash2, 
  Play, 
  CheckCircle2, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';

export default function BookmarksPage({
  questions = [],
  bookmarks = [],
  onToggleBookmark,
  onStartBookmarkPractice
}) {
  const [expandedId, setExpandedId] = useState(null);

  const bookmarkedQuestions = questions.filter(q => bookmarks.includes(q.id));
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
      
      {/* Header bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Bookmark className="w-7 h-7 fill-current" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Câu Hỏi Đã Đánh Dấu
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Bạn đang lưu <strong className="text-amber-600 dark:text-amber-400">{bookmarkedQuestions.length}</strong> câu hỏi quan trọng
            </p>
          </div>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            onClick={onStartBookmarkPractice}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 active:scale-95 transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Ôn câu đã lưu</span>
          </button>
        )}

      </div>

      {/* List or Empty State */}
      {bookmarkedQuestions.length > 0 ? (
        <div className="space-y-3">
          {bookmarkedQuestions.map((q, idx) => {
            const isExpanded = expandedId === q.id;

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
                    <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {q.question}
                      </p>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1 inline-block">
                        Đáp án đúng: {letters[q.correctAnswer]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(q.id);
                      }}
                      className="p-1.5 text-amber-500 hover:text-rose-500 rounded-lg hover:bg-amber-50 dark:hover:bg-slate-800 transition"
                      title="Bỏ đánh dấu câu này"
                    >
                      <Bookmark className="w-5 h-5 fill-current" />
                    </button>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                      {isExpanded ? 'Thu gọn' : 'Xem'}
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-800/30">
                    <QuestionCard
                      question={q}
                      currentIndex={idx}
                      totalQuestions={bookmarkedQuestions.length}
                      mode="review"
                      userExamAnswer={-1}
                      isBookmarked={true}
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
          <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Chưa có câu hỏi nào được đánh dấu
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Khi ôn tập hoặc làm bài thi, hãy bấm vào biểu tượng bookmark để lưu lại những câu cần ghi nhớ hoặc câu hay quên.
          </p>
        </div>
      )}

    </div>
  );
}
