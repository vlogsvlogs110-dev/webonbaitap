import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, 
  Send, 
  Layers, 
  AlertTriangle, 
  ChevronLeft, 
  ChevronRight, 
  Bookmark,
  CheckCircle2
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import QuestionNavigationDrawer from '../components/QuestionNavigationDrawer';
import ConfirmationModal from '../components/ConfirmationModal';
import { sound } from '../utils/sound';

export default function ExamPage({
  examQuestions = [],
  examDurationMinutes = 15,
  isUnlimited = false,
  bookmarks = [],
  onToggleBookmark,
  onSubmitExam,
  onExitExam
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // examAnswers: { [questionId]: selectedOptionIndex }
  const [examAnswers, setExamAnswers] = useState({});
  const [remainingSeconds, setRemainingSeconds] = useState(examDurationMinutes * 60);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const timerRef = useRef(null);
  const totalQuestions = examQuestions.length;

  // Tính số câu đã làm
  const answeredCount = Object.keys(examAnswers).length;
  const unansweredCount = totalQuestions - answeredCount;

  // Đếm ngược thời gian
  useEffect(() => {
    if (isUnlimited) return;

    timerRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isUnlimited]);

  // Format time mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optIndex) => {
    const currentQ = examQuestions[currentIndex];
    if (!currentQ) return;
    sound.playClick();
    setExamAnswers(prev => ({
      ...prev,
      [currentQ.id]: optIndex
    }));
  };

  const handleAutoSubmit = () => {
    sound.playFanfare();
    const timeSpentSeconds = (examDurationMinutes * 60) - remainingSeconds;
    onSubmitExam({
      answers: examAnswers,
      timeSpentSeconds,
      examQuestions,
      autoSubmitted: true
    });
  };

  const handleManualSubmit = () => {
    setIsSubmitModalOpen(false);
    sound.playFanfare();
    const timeSpentSeconds = isUnlimited ? 0 : (examDurationMinutes * 60) - remainingSeconds;
    onSubmitExam({
      answers: examAnswers,
      timeSpentSeconds,
      examQuestions,
      autoSubmitted: false
    });
  };

  const currentQ = examQuestions[currentIndex];
  const isTimeRunningLow = !isUnlimited && remainingSeconds < 120; // Dưới 2 phút

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      
      {/* Sticky Top Exam Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md flex items-center justify-between gap-4 transition-colors">
        
        {/* Countdown Timer */}
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl flex items-center gap-2 font-mono font-bold text-sm sm:text-base ${
            isUnlimited
              ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              : isTimeRunningLow
                ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400 animate-pulse'
                : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
          }`}>
            <Clock className="w-5 h-5 shrink-0" />
            <span>{isUnlimited ? 'Tự do' : formatTime(remainingSeconds)}</span>
          </div>

          <div className="hidden sm:block text-xs text-slate-500 dark:text-slate-400">
            {answeredCount} / {totalQuestions} câu đã chọn
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            <Layers className="w-4 h-4 text-indigo-500" />
            <span className="hidden sm:inline">Danh sách câu</span>
          </button>

          <button
            onClick={() => setIsSubmitModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 active:scale-95 transition"
          >
            <Send className="w-4 h-4" />
            <span>Nộp bài thi</span>
          </button>
        </div>

      </div>

      {/* Progress Line */}
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
          style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question Card in Exam Mode */}
      {currentQ && (
        <QuestionCard
          question={currentQ}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          mode="exam"
          selectedOption={examAnswers[currentQ.id]}
          onSelectOption={handleSelectOption}
          onPrev={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
          onNext={() => currentIndex < totalQuestions - 1 && setCurrentIndex(currentIndex + 1)}
          onFinish={() => setIsSubmitModalOpen(true)}
          hasPrev={currentIndex > 0}
          hasNext={currentIndex < totalQuestions - 1}
          isBookmarked={bookmarks.includes(currentQ.id)}
          onToggleBookmark={onToggleBookmark}
        />
      )}

      {/* Quick Jump drawer */}
      <QuestionNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        totalQuestions={totalQuestions}
        currentIndex={currentIndex}
        onSelectIndex={(newIdx) => setCurrentIndex(newIdx)}
        questions={examQuestions}
        answers={examAnswers}
        bookmarks={bookmarks}
        mode="exam"
      />

      {/* Submit Confirmation Modal */}
      <ConfirmationModal
        isOpen={isSubmitModalOpen}
        title="Xác nhận nộp bài thi?"
        message={
          unansweredCount > 0
            ? `Bạn vẫn còn ${unansweredCount} câu chưa chọn đáp án (đã làm ${answeredCount}/${totalQuestions} câu). Bạn có chắc chắn muốn nộp bài ngay bây giờ?`
            : `Bạn đã hoàn thành đủ ${totalQuestions}/${totalQuestions} câu hỏi. Bạn có muốn nộp bài và xem kết quả chấm điểm ngay không?`
        }
        confirmText="Nộp bài ngay"
        cancelText="Tiếp tục làm"
        confirmColor="indigo"
        onConfirm={handleManualSubmit}
        onCancel={() => setIsSubmitModalOpen(false)}
      />

    </div>
  );
}
