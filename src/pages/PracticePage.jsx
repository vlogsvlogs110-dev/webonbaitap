import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ListFilter, 
  RotateCcw, 
  CheckCircle, 
  AlertCircle, 
  Bookmark, 
  Layers, 
  HelpCircle,
  Sparkles,
  Zap,
  Shuffle,
  Dices,
  X,
  Award
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import QuestionNavigationDrawer from '../components/QuestionNavigationDrawer';
import ScoreReportModal from '../components/ScoreReportModal';
import RickRollModal from '../components/RickRollModal';
import { sound } from '../utils/sound';

export default function PracticePage({
  questions = [],
  practiceAnswers = {},
  bookmarks = [],
  wrongQuestionsMap = {},
  onAnswerQuestion,
  onToggleBookmark,
  onOpenResetModal,
  resetSignal = 0,
  activeSubject
}) {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'unanswered' | 'wrong' | 'bookmarked'
  const [selectedPart, setSelectedPart] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScoreReportOpen, setIsScoreReportOpen] = useState(false);
  const [isRickRollOpen, setIsRickRollOpen] = useState(false);

  // Khi có tín hiệu làm lại từ đầu: đưa về câu 1 và cuộn lên đầu
  useEffect(() => {
    if (resetSignal > 0) {
      cancelAutoNext();
      setCurrentIndex(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [resetSignal]);

  // Tính năng 1: Tự động chuyển câu khi đã chọn đúng
  const [autoNext, setAutoNext] = useState(() => {
    const saved = localStorage.getItem('cloud_quiz_autonext');
    return saved !== null ? saved === 'true' : true; // Mặc định bật
  });
  const [isAutoNexting, setIsAutoNexting] = useState(false);
  const autoNextTimerRef = useRef(null);

  // Tính năng 2: Đảo thứ tự câu hỏi (Shuffle)
  const [isShuffled, setIsShuffled] = useState(() => {
    return localStorage.getItem('cloud_quiz_shuffled') === 'true';
  });
  const [shuffleCounter, setShuffleCounter] = useState(0);

  // Danh sách câu hỏi sau khi áp dụng đảo thứ tự
  // Giữ nguyên 100% nội dung câu hỏi, chỉ xáo trộn thứ tự xuất hiện trong danh sách
  const displayQuestions = useMemo(() => {
    if (!isShuffled) return questions;
    const copy = [...questions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [questions, isShuffled, shuffleCounter]);

  const availableParts = useMemo(() => {
    const seen = new Set();
    questions.forEach((q) => {
      if (q.part) seen.add(q.part);
    });
    return Array.from(seen);
  }, [questions]);

  // Lọc câu hỏi theo chế độ & phần kiến thức được chọn
  const filteredQuestions = displayQuestions.filter((q) => {
    if (selectedPart !== 'all' && q.part !== selectedPart) return false;
    const isAnswered = !!practiceAnswers[q.id];
    const isWrong = !!wrongQuestionsMap[q.id];
    const isBookmarked = bookmarks.includes(q.id);

    if (filterMode === 'unanswered') return !isAnswered;
    if (filterMode === 'wrong') return isWrong;
    if (filterMode === 'bookmarked') return isBookmarked;
    return true;
  });

  // Hủy bộ đếm chuyển câu khi chuyển câu hoặc component unmount
  const cancelAutoNext = () => {
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    setIsAutoNexting(false);
  };

  useEffect(() => {
    cancelAutoNext();
  }, [currentIndex]);

  // Đảm bảo currentIndex không vượt quá phạm vi khi filter thay đổi
  useEffect(() => {
    if (currentIndex >= filteredQuestions.length && filteredQuestions.length > 0) {
      setCurrentIndex(0);
    }
  }, [filterMode, selectedPart, filteredQuestions.length]);

  const currentQuestion = filteredQuestions[currentIndex] || null;
  const currentAnswer = currentQuestion ? practiceAnswers[currentQuestion.id] : null;

  const toggleAutoNext = () => {
    const newVal = !autoNext;
    setAutoNext(newVal);
    localStorage.setItem('cloud_quiz_autonext', newVal.toString());
    if (!newVal) cancelAutoNext();
  };

  const toggleShuffle = () => {
    const newVal = !isShuffled;
    setIsShuffled(newVal);
    localStorage.setItem('cloud_quiz_shuffled', newVal.toString());
    setCurrentIndex(0);
    cancelAutoNext();
  };

  const handleReshuffle = () => {
    setShuffleCounter(prev => prev + 1);
    setCurrentIndex(0);
    cancelAutoNext();
  };

  const handleSelectOption = (optIndex) => {
    if (!currentQuestion) return;
    const isCorrect = optIndex === currentQuestion.correctAnswer;
    
    // Phát âm thanh
    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }

    onAnswerQuestion(currentQuestion.id, optIndex, isCorrect);
    cancelAutoNext();

    // Kiểm tra xem đã làm xong toàn bộ câu hỏi chưa
    const currentAnsweredCount = Object.keys(practiceAnswers).length;
    const willBeFinished = !practiceAnswers[currentQuestion.id] && (currentAnsweredCount + 1 >= questions.length);
    if (willBeFinished) {
      setTimeout(() => {
        setIsRickRollOpen(true);
      }, 700);
    }

    // Nếu chọn ĐÚNG và BẬT TỰ ĐỘNG CHUYỂN CÂU: tự động sang câu tiếp sau 1.2 giây
    // Nếu chọn SAI: DỪNG LẠI để người dùng đọc mẹo nhớ và được phép click sửa chọn đáp án khác!
    if (isCorrect && autoNext && currentIndex < filteredQuestions.length - 1) {
      setIsAutoNexting(true);
      autoNextTimerRef.current = setTimeout(() => {
        setIsAutoNexting(false);
        handleNext();
      }, 1200);
    }
  };

  const handlePrev = () => {
    cancelAutoNext();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    cancelAutoNext();
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleResetCurrentAnswer = () => {
    if (!currentQuestion) return;
    cancelAutoNext();
    onAnswerQuestion(currentQuestion.id, null, null);
  };

  // Tính thống kê học tập cho Rick Roll & Score Modal
  let practiceCorrect = 0;
  let practiceWrong = 0;
  questions.forEach((q) => {
    const ans = practiceAnswers[q.id];
    if (ans) {
      if (ans.isCorrect) practiceCorrect++;
      else practiceWrong++;
    }
  });
  const answeredTotal = Object.keys(practiceAnswers).length;
  const practiceScore = Math.round((practiceCorrect / (questions.length || 1)) * 100);

  // Tính phần trăm tiến độ
  const totalCount = filteredQuestions.length;
  const progressPercent = totalCount > 0 ? Math.round(((currentIndex + 1) / totalCount) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      
      {/* Top Controls: Clean Unified Toolbar */}
      <div className="space-y-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm">
        
        {/* Row 1: Filter Pills */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Tất cả ({questions.length})
            </button>

            <button
              type="button"
              onClick={() => setFilterMode('unanswered')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                filterMode === 'unanswered'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Chưa làm
            </button>

            <button
              type="button"
              onClick={() => setFilterMode('wrong')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1 cursor-pointer ${
                filterMode === 'wrong'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Đã sai ({Object.keys(wrongQuestionsMap).length})</span>
            </button>

            <button
              type="button"
              onClick={() => setFilterMode('bookmarked')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1 cursor-pointer ${
                filterMode === 'bookmarked'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-50 hover:text-amber-700 dark:hover:bg-amber-950/40 dark:hover:text-amber-400'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Đã lưu ({bookmarks.length})</span>
            </button>

            {availableParts.length > 0 && (
              <select
                value={selectedPart}
                onChange={(e) => {
                  setSelectedPart(e.target.value);
                  setCurrentIndex(0);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-[200px] sm:max-w-[260px] truncate cursor-pointer"
                title="Lọc theo phần kiến thức"
              >
                <option value="all">Tất cả các phần ({questions.length})</option>
                {availableParts.map((partName) => (
                  <option key={partName} value={partName}>
                    {partName}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Action buttons: Chấm điểm & Danh sách */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRickRollOpen(true)}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              title="Xem bảng điểm & xem Rick Roll"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline tabular-nums">Thống kê ({answeredTotal}/{questions.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setIsScoreReportOpen(true)}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer tabular-nums"
              title="Xem bảng điểm chi tiết, xếp loại học lực và phân tích từng phần kiến thức"
            >
              <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Chấm điểm ({Object.keys(practiceAnswers).length}/{questions.length})</span>
            </button>

            {/* Drawer button */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-sm cursor-pointer tabular-nums"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Danh sách ({filteredQuestions.length})</span>
            </button>
          </div>
        </div>

        {/* Row 2: Action Toggles (Auto-Next & Shuffle) */}
        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap text-xs">
          
          <div className="flex items-center gap-2 flex-wrap">
            
            {/* Toggle Tự động chuyển câu */}
            <button
              type="button"
              onClick={toggleAutoNext}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium border transition cursor-pointer ${
                autoNext
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
              }`}
              title="Tự động chuyển sang câu tiếp sau khi chọn đúng 1.2s"
            >
              <Zap className={`w-3.5 h-3.5 ${autoNext ? 'text-emerald-600 dark:text-emerald-400 fill-current' : ''}`} />
              <span>Tự chuyển câu: <strong>{autoNext ? 'BẬT' : 'TẮT'}</strong></span>
            </button>

            {/* Toggle Đảo câu hỏi */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleShuffle}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium border transition cursor-pointer ${
                  isShuffled
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                }`}
                title="Xáo trộn thứ tự các câu hỏi trong ngân hàng đề"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Đảo câu: <strong>{isShuffled ? 'BẬT' : `GỐC (1-${questions.length})`}</strong></span>
              </button>

              {isShuffled && (
                <button
                  type="button"
                  onClick={handleReshuffle}
                  className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 font-semibold flex items-center gap-1 transition cursor-pointer"
                  title="Xáo trộn lại một lần nữa"
                >
                  <Dices className="w-3.5 h-3.5" />
                  <span>Xáo lại</span>
                </button>
              )}
            </div>

          </div>

          {/* Nút Làm lại từ đầu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResetModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold border text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 transition cursor-pointer"
              title="Làm lại từ đầu (Xóa tiến độ ôn tập hoặc xóa sạch toàn bộ)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại từ đầu</span>
            </button>

            <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px] hidden md:inline">
              {isShuffled ? 'Đảo ngẫu nhiên' : 'Tuần tự chuẩn'}
            </span>
          </div>

        </div>

      </div>

      {/* Auto-Next Progress Banner */}
      {isAutoNexting && (
        <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white shadow-md text-xs sm:text-sm font-semibold animate-pop">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>Chính xác! Đang tự động chuyển sang câu tiếp theo...</span>
          </div>
          <button
            type="button"
            onClick={cancelAutoNext}
            className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Dừng</span>
          </button>
        </div>
      )}

      {/* Progress Bar */}
      {filteredQuestions.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium px-0.5 tabular-nums">
            <span>Tiến độ: Câu {currentIndex + 1} / {filteredQuestions.length}</span>
            <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Question Card */}
      {currentQuestion ? (
        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={filteredQuestions.length}
          mode="practice"
          selectedOption={currentAnswer ? currentAnswer.selected : null}
          isCorrect={currentAnswer ? currentAnswer.isCorrect : null}
          onSelectOption={handleSelectOption}
          onResetOption={handleResetCurrentAnswer}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={currentIndex > 0}
          hasNext={currentIndex < filteredQuestions.length - 1}
          onFinish={() => setIsScoreReportOpen(true)}
          isBookmarked={bookmarks.includes(currentQuestion.id)}
          onToggleBookmark={onToggleBookmark}
        />
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Không có câu hỏi nào trong mục này
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {filterMode === 'wrong' && 'Tuyệt vời! Bạn không có câu hỏi nào bị sai.'}
            {filterMode === 'bookmarked' && 'Bạn chưa đánh dấu câu hỏi nào. Hãy nhấn biểu tượng bookmark khi gặp câu khó.'}
            {filterMode === 'unanswered' && 'Chúc mừng! Bạn đã hoàn thành tất cả các câu hỏi.'}
          </p>
          <button
            onClick={() => setFilterMode('all')}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition"
          >
            Quay lại toàn bộ câu hỏi
          </button>
        </div>
      )}

      {/* Question Navigation Drawer Modal */}
      <QuestionNavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        totalQuestions={filteredQuestions.length}
        currentIndex={currentIndex}
        onSelectIndex={(newIdx) => {
          cancelAutoNext();
          setCurrentIndex(newIdx);
        }}
        questions={filteredQuestions}
        answers={practiceAnswers}
        bookmarks={bookmarks}
        mode="practice"
      />

      {/* Score Report Modal */}
      <ScoreReportModal
        isOpen={isScoreReportOpen}
        onClose={() => setIsScoreReportOpen(false)}
        questions={questions}
        answers={practiceAnswers}
        title="Bảng Điểm Ôn Tập (Chấm Điểm Trực Tiếp)"
        onPracticeWrong={() => {
          setFilterMode('wrong');
          setCurrentIndex(0);
        }}
        onRetake={onOpenResetModal}
      />

      {/* Rick Roll Score Celebration Modal */}
      <RickRollModal
        isOpen={isRickRollOpen}
        onClose={() => setIsRickRollOpen(false)}
        stats={{
          total: questions.length,
          correct: practiceCorrect,
          wrong: practiceWrong,
          unanswered: questions.length - (practiceCorrect + practiceWrong),
          score: practiceScore
        }}
        subjectName={activeSubject?.name || 'Môn học'}
        onViewDetails={() => {
          setIsRickRollOpen(false);
          setIsScoreReportOpen(true);
        }}
        onRetake={onOpenResetModal}
      />

    </div>
  );
}
