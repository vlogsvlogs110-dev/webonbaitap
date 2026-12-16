import React, { useState, useEffect } from 'react';
import { 
  Bookmark, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Info,
  HelpCircle,
  Lightbulb,
  Sparkles,
  AlertCircle,
  RotateCcw,
  Award,
  ZoomIn,
  Image as ImageIcon,
  X
} from 'lucide-react';

export default function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  mode = 'practice', // 'practice' | 'exam' | 'review'
  selectedOption = null,
  isCorrect = null,
  onSelectOption,
  onResetOption,
  onPrev,
  onNext,
  onFinish,
  isBookmarked = false,
  onToggleBookmark,
  hasPrev = true,
  hasNext = true,
  userExamAnswer = null // for review mode
}) {
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  useEffect(() => {
    if (!isImageZoomed) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsImageZoomed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageZoomed]);

  if (!question) return null;

  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const isPracticeAnswered = mode === 'practice' && selectedOption !== null;
  const isReviewMode = mode === 'review';

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-soft-lg overflow-hidden transition-all duration-300">
      
      {/* Header bar */}
      <div className="px-5 sm:px-8 py-4 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 min-w-0 flex-wrap sm:flex-nowrap">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 shrink-0 tabular-nums">
            Câu {currentIndex + 1} / {totalQuestions}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-400/30 shrink-0">
            <span>Đề gốc: #{question.originalNumber || question.originalNum || question.id}</span>
          </span>
          {question.part && (
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium truncate hidden md:inline">
              • {question.part}
            </span>
          )}
        </div>

        {/* Bookmark & status */}
        <div className="flex items-center gap-2">
          {mode === 'practice' && isPracticeAnswered && (
            <div className="flex items-center gap-1.5">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold animate-pop ${
                isCorrect
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
              }`}>
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Chính xác!
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    Chưa chính xác (chọn lại)
                  </>
                )}
              </span>

              {onResetOption && (
                <button
                  onClick={onResetOption}
                  className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs flex items-center gap-1 transition"
                  title="Làm lại câu này từ đầu"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="text-[11px] hidden sm:inline">Làm lại</span>
                </button>
              )}
            </div>
          )}

          {onToggleBookmark && (
            <button
              onClick={() => onToggleBookmark(question.id)}
              className={`p-2 rounded-xl transition flex items-center gap-1.5 text-xs font-medium ${
                isBookmarked
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400'
                  : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={isBookmarked ? 'Bỏ đánh dấu câu này' : 'Đánh dấu câu này để xem lại'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">
                {isBookmarked ? 'Đã đánh dấu' : 'Đánh dấu'}
              </span>
            </button>
          )}
        </div>

      </div>

      {/* Question Body */}
      <div className="p-5 sm:p-8 space-y-6">
        
        <div className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
          {question.question}
        </div>

        {/* Question Illustration Image (if available) */}
        {question.image && (
          <div className="my-4 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-950/70 p-3 sm:p-4 flex flex-col items-center">
            <button
              type="button"
              className="relative group cursor-zoom-in max-w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-2 sm:p-3 shadow-sm"
              onClick={() => setIsImageZoomed(true)}
              aria-label="Phóng to hình ảnh minh họa câu hỏi"
              title="Click để phóng to ảnh xem rõ chi tiết"
            >
              <img 
                src={question.image} 
                alt="Hình ảnh minh họa câu hỏi"
                className="max-h-80 sm:max-h-96 w-auto max-w-full object-contain rounded-xl transition-transform duration-200 group-hover:scale-[1.01]"
              />
              <div className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                <span>Xem ảnh lớn</span>
              </div>
            </button>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 text-center flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              Click vào ảnh để phóng to toàn màn hình
            </p>
          </div>
        )}

        {/* Notice to select another answer if chosen wrong */}
        {mode === 'practice' && isPracticeAnswered && !isCorrect && (
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs sm:text-sm text-amber-900 dark:text-amber-200 animate-pop">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Đáp án vừa chọn chưa đúng. <strong>Hãy click chọn lại đáp án khác</strong> hoặc đọc mẹo nhớ bên dưới!</span>
            </div>
          </div>
        )}

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {question.options.map((optionText, optIndex) => {
            const letter = letters[optIndex] || `Op${optIndex + 1}`;
            const isTargetCorrect = optIndex === question.correctAnswer;
            
            // Determine styling based on mode
            let cardStyle = "border-slate-200 dark:border-slate-800 border-b-slate-300 dark:border-b-slate-700 bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:border-indigo-400 dark:hover:border-indigo-600 text-slate-800 dark:text-slate-100";
            let badgeStyle = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 font-mono";
            let iconElement = null;

            if (mode === 'practice') {
              if (isPracticeAnswered) {
                if (optIndex === selectedOption) {
                  if (isCorrect) {
                    cardStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/20";
                    badgeStyle = "bg-emerald-500 text-white border-emerald-500";
                    iconElement = <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
                  } else {
                    cardStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 ring-2 ring-rose-500/20";
                    badgeStyle = "bg-rose-500 text-white border-rose-500";
                    iconElement = <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />;
                  }
                } else if (isTargetCorrect) {
                  // Reveal correct answer with green dashed border if user chose wrong
                  cardStyle = "border-emerald-500/80 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border-dashed hover:border-emerald-500 hover:bg-emerald-100/50 cursor-pointer";
                  badgeStyle = "bg-emerald-600 text-white border-emerald-600";
                  iconElement = <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
                } else {
                  cardStyle = "opacity-75 border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 hover:opacity-100 hover:border-indigo-300 dark:hover:border-indigo-700 cursor-pointer";
                }
              }
            } else if (mode === 'exam') {
              const isSelected = selectedOption === optIndex;
              if (isSelected) {
                cardStyle = "border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-100 ring-2 ring-indigo-500/20";
                badgeStyle = "bg-indigo-600 text-white border-indigo-600";
              }
            } else if (mode === 'review') {
              const userChoice = userExamAnswer;
              if (optIndex === userChoice && userChoice === question.correctAnswer) {
                // Correctly chosen
                cardStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100";
                badgeStyle = "bg-emerald-500 text-white border-emerald-500";
                iconElement = <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
              } else if (optIndex === userChoice && userChoice !== question.correctAnswer) {
                // Wrong choice
                cardStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100";
                badgeStyle = "bg-rose-500 text-white border-rose-500";
                iconElement = <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />;
              } else if (isTargetCorrect) {
                // Actual correct answer
                cardStyle = "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border-dashed";
                badgeStyle = "bg-emerald-600 text-white border-emerald-600";
                iconElement = <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
              } else {
                cardStyle = "opacity-60 border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20";
              }
            }

            // In practice mode: disable only when user already chose the CORRECT answer!
            // If they chose wrong, allow them to click any other option to fix their choice!
            const isClickDisabled = 
              mode === 'review' || 
              (mode === 'practice' && isPracticeAnswered && isCorrect);

            return (
              <button
                key={optIndex}
                type="button"
                disabled={isClickDisabled}
                onClick={() => onSelectOption && onSelectOption(optIndex)}
                className={`w-full text-left p-4 sm:p-4.5 rounded-2xl border border-b-2 transition-all duration-150 flex items-start gap-3.5 group ${cardStyle} ${
                  !isClickDisabled ? 'cursor-pointer active:translate-y-0.5' : ''
                }`}
              >
                <span className={`w-8 h-8 rounded-lg font-bold flex items-center justify-center text-sm border shrink-0 transition-colors ${badgeStyle}`}>
                  {letter}
                </span>
                
                <span className="flex-1 text-sm sm:text-base font-normal pt-0.5 leading-relaxed">
                  {optionText}
                </span>

                {iconElement}
              </button>
            );
          })}
        </div>

        {/* Explanation & Memory Tip Section */}
        {((mode === 'practice' && isPracticeAnswered) || mode === 'review') && (question.tip || question.explanation) && (
          <div className="space-y-3 pt-2 animate-pop">
            
            {/* Mẹo nhớ siêu nhanh (Tip) */}
            {question.tip && (
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 border-l-4 border-l-amber-500">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider mb-1.5">
                  <Lightbulb className="w-4 h-4" />
                  <span>Mẹo nhớ nhanh</span>
                </div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                  {question.tip}
                </p>
              </div>
            )}

            {/* Lý do đúng & Phân tích chi tiết */}
            {question.explanation && (
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 border-l-4 border-l-emerald-500">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Giải thích đáp án</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            )}

          </div>
        )}

      </div>

      {/* Navigation Footer */}
      {(onPrev || onNext) && (
        <div className="px-5 sm:px-8 py-4 bg-slate-50/80 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
              hasPrev
                ? 'text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm active:scale-95'
                : 'text-slate-300 dark:text-slate-600 bg-transparent cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Câu trước</span>
          </button>

          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            {currentIndex + 1} / {totalQuestions}
          </span>

          {!hasNext && onFinish ? (
            <button
              onClick={onFinish}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-500/20 active:scale-95"
            >
              <Award className="w-4 h-4" />
              <span>Hoàn thành & Xem điểm</span>
            </button>
          ) : (
            <button
              onClick={onNext}
              disabled={!hasNext}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                hasNext
                  ? 'text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 active:scale-95'
                  : 'text-slate-300 dark:text-slate-600 bg-slate-200 dark:bg-slate-800 cursor-not-allowed'
              }`}
            >
              <span>Câu tiếp theo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

        </div>
      )}

      {/* Image Lightbox Modal */}
      {isImageZoomed && question.image && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label={`Hình ảnh câu ${question.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-pop"
          onClick={() => setIsImageZoomed(false)}
        >
          <div 
            className="relative max-w-5xl w-full max-h-[90vh] bg-slate-900 rounded-3xl p-4 shadow-2xl border border-slate-700 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-200">
              <span className="text-sm font-bold flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-emerald-400" />
                <span>Hình ảnh câu #{question.id} ({question.part})</span>
              </span>
              <button
                onClick={() => setIsImageZoomed(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
                title="Đóng xem ảnh"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 overflow-auto flex items-center justify-center max-h-[80vh]">
              <img 
                src={question.image} 
                alt="Minh họa phóng to" 
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-lg border border-slate-800"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
