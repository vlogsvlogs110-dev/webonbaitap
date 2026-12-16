import React from 'react';
import { X, Bookmark, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

export default function QuestionNavigationDrawer({
  isOpen,
  onClose,
  totalQuestions,
  currentIndex,
  onSelectIndex,
  questions,
  answers = {}, // practice answers or exam answers
  bookmarks = [],
  mode = 'practice' // 'practice' | 'exam'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm transition-opacity">
      
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Drawer content */}
      <div className="relative w-full max-w-sm sm:max-w-md h-full bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col z-10 animate-pop">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Danh sách câu hỏi
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Nhấn vào số câu để chuyển đến câu đó
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legend */}
        <div className="p-4 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
          {mode === 'practice' ? (
            <>
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <span className="w-3 h-3 rounded-md bg-emerald-500" />
                <span>Đã đúng</span>
              </div>
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400">
                <span className="w-3 h-3 rounded-md bg-rose-500" />
                <span>Đã làm sai</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
                <span className="w-3 h-3 rounded-md bg-indigo-600" />
                <span>Đã chọn đáp án</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="w-3 h-3 rounded-md bg-slate-200 dark:bg-slate-700" />
                <span>Chưa làm</span>
              </div>
            </>
          )}
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <span className="w-3 h-3 rounded-md bg-amber-400" />
            <span>Có đánh dấu</span>
          </div>
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <span className="w-3 h-3 rounded-md border-2 border-indigo-600 dark:border-indigo-400" />
            <span>Đang xem</span>
          </div>
        </div>

        {/* Question Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isBookmarked = bookmarks.includes(q.id);
              const answerData = answers[q.id];

              let bgStyle = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";
              let ringStyle = "";

              if (isCurrent) {
                ringStyle = "ring-2 ring-indigo-600 dark:ring-indigo-400 ring-offset-2 dark:ring-offset-slate-900 font-bold";
              }

              if (mode === 'practice') {
                if (answerData) {
                  if (answerData.isCorrect) {
                    bgStyle = "bg-emerald-500 text-white font-semibold";
                  } else {
                    bgStyle = "bg-rose-500 text-white font-semibold";
                  }
                }
              } else if (mode === 'exam') {
                if (answerData !== undefined && answerData !== null) {
                  bgStyle = "bg-indigo-600 text-white font-semibold";
                }
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    onSelectIndex(idx);
                    onClose();
                  }}
                  className={`relative h-11 rounded-xl flex items-center justify-center text-sm transition active:scale-95 shadow-sm ${bgStyle} ${ringStyle}`}
                >
                  <span>{idx + 1}</span>
                  {isBookmarked && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white dark:border-slate-900 shadow-sm" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
