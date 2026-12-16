import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Clock, 
  RotateCcw, 
  Home, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  ArrowRight,
  Bookmark,
  Award,
  BarChart3
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';
import RickRollModal from '../components/RickRollModal';
import { calculateGrade, calculatePartBreakdown } from '../utils/grading';

export default function ExamResultPage({
  result,
  onRetakeExam,
  onGoHome,
  bookmarks = [],
  onToggleBookmark,
  activeSubject
}) {
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);
  const [filterType, setFilterType] = useState('all'); // 'all' | 'correct' | 'wrong' | 'unanswered'
  const [isRickRollOpen, setIsRickRollOpen] = useState(true);

  const {
    total = 0,
    correct = 0,
    wrong = 0,
    unanswered = 0,
    score = 0,
    timeSpentSeconds = 0,
    examQuestions = [],
    answers = {}
  } = result || {};

  const grade = calculateGrade(correct, total);
  const partBreakdown = calculatePartBreakdown(examQuestions, answers);

  // Hiệu ứng pháo hoa chúc mừng nếu đạt điểm cao (>= 75% hoặc điểm 10 >= 7.5)
  useEffect(() => {
    if (score >= 75 || grade.score10Number >= 7.5) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [score, grade.score10Number]);

  // Format thời gian làm bài
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  const filteredQuestions = examQuestions.filter((q) => {
    const userAnswer = answers[q.id];
    const isAnsCorrect = userAnswer === q.correctAnswer;
    const isUnans = userAnswer === undefined || userAnswer === null;

    if (filterType === 'correct') return isAnsCorrect;
    if (filterType === 'wrong') return !isAnsCorrect && !isUnans;
    if (filterType === 'unanswered') return isUnans;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-pop">
      
      {/* Result Hero Banner */}
      <div className="text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft-lg p-6 sm:p-10 space-y-6">
        
        <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-lg animate-pop ${
          grade.isPassed 
            ? 'bg-emerald-500 text-white shadow-emerald-500/25' 
            : 'bg-rose-500 text-white shadow-rose-500/25'
        }`}>
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase ${
              grade.isPassed
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-rose-600 text-white shadow-sm'
            }`}>
              {grade.isPassed ? '✓ ĐẠT YÊU CẦU (PASS)' : '✕ CHƯA ĐẠT (FAIL)'}
            </span>

            <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              Hạng {grade.letterGrade} • {grade.rank}
            </span>
          </div>

          <div className="flex items-baseline justify-center gap-3">
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white">
              {grade.score10}
              <span className="text-2xl sm:text-3xl text-slate-400 font-bold"> / 10</span>
            </h1>
            <span className="text-xl sm:text-2xl font-bold text-slate-500 dark:text-slate-400">
              ({score}%)
            </span>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            {grade.evaluation}
          </p>
        </div>

        {/* Detailed Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
          
          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Số câu đúng</span>
            <div className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-300 mt-0.5 tabular-nums">
              {correct} / {total}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Đúng</span>
            <div className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-5 h-5" />
              <span>{correct}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sai</span>
            <div className="text-xl sm:text-2xl font-bold text-rose-600 dark:text-rose-400 mt-0.5 flex items-center justify-center gap-1">
              <XCircle className="w-5 h-5" />
              <span>{wrong}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Thời gian</span>
            <div className="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400 mt-0.5 flex items-center justify-center gap-1">
              <Clock className="w-5 h-5" />
              <span>{formatTime(timeSpentSeconds)}</span>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setIsRickRollOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 active:scale-95 transition"
            title="Xem lại hiệu ứng Rick Roll và điểm số"
          >
            <span className="text-base">🕺</span>
            <span>Xem lại Rick Roll</span>
          </button>

          <button
            onClick={onRetakeExam}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 active:scale-95 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại đề này</span>
          </button>

          <button
            onClick={onGoHome}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm active:scale-95 transition"
          >
            <Home className="w-4 h-4" />
            <span>Về trang chủ</span>
          </button>
        </div>

      </div>

      {/* Breakdown By Part (Chương/Phần) */}
      {partBreakdown.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Phân tích điểm số theo từng Phần kiến thức ({partBreakdown.length} phần)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {partBreakdown.map((part, pIdx) => (
              <div 
                key={pIdx}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2"
              >
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">
                    {part.name}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {part.correct}/{part.total} ({part.score10}/10)
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${part.badgeColor}`}>
                      {part.rating}
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${part.progressColor}`}
                    style={{ width: `${part.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Breakdown Header & Filter */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Chi tiết từng câu hỏi ({filteredQuestions.length})
          </h2>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-lg transition ${filterType === 'all' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500'}`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterType('wrong')}
              className={`px-3 py-1 rounded-lg transition ${filterType === 'wrong' ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-sm' : 'text-slate-500'}`}
            >
              Sai ({wrong})
            </button>
            <button
              onClick={() => setFilterType('correct')}
              className={`px-3 py-1 rounded-lg transition ${filterType === 'correct' ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'text-slate-500'}`}
            >
              Đúng ({correct})
            </button>
          </div>
        </div>

        {/* Detailed Question List */}
        <div className="space-y-3">
          {filteredQuestions.map((q, idx) => {
            const userAnswer = answers[q.id];
            const isCorrectAnswer = userAnswer === q.correctAnswer;
            const isUnanswered = userAnswer === undefined || userAnswer === null;
            const isExpanded = expandedQuestionId === q.id;

            return (
              <div 
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition"
              >
                {/* Collapsed header row */}
                <div 
                  onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                      isCorrectAnswer
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
                        : isUnanswered
                          ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                    }`}>
                      {idx + 1}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {q.question}
                      </p>
                      <div className="flex items-center gap-3 text-xs mt-1">
                        <span className={isCorrectAnswer ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-600 dark:text-rose-400 font-semibold'}>
                          {isCorrectAnswer ? '✓ Đúng' : isUnanswered ? '○ Chưa trả lời' : '✕ Sai'}
                        </span>
                        
                        {!isCorrectAnswer && !isUnanswered && (
                          <span className="text-slate-500 dark:text-slate-400">
                            Bạn chọn: <strong className="text-rose-600">{letters[userAnswer]}</strong> | Đáp án đúng: <strong className="text-emerald-600">{letters[q.correctAnswer]}</strong>
                          </span>
                        )}

                        {isCorrectAnswer && (
                          <span className="text-slate-500 dark:text-slate-400">
                            Đáp án: <strong className="text-emerald-600">{letters[q.correctAnswer]}</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hidden sm:inline">
                      {isExpanded ? 'Thu gọn' : 'Xem chi tiết'}
                    </span>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </div>
                </div>

                {/* Expanded full question view */}
                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-800/30">
                    <QuestionCard
                      question={q}
                      currentIndex={idx}
                      totalQuestions={filteredQuestions.length}
                      mode="review"
                      userExamAnswer={userAnswer}
                      isBookmarked={bookmarks.includes(q.id)}
                      onToggleBookmark={onToggleBookmark}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Rick Roll Score Celebration Modal */}
      <RickRollModal
        isOpen={isRickRollOpen}
        onClose={() => setIsRickRollOpen(false)}
        stats={{
          total,
          correct,
          wrong,
          unanswered,
          score
        }}
        subjectName={result?.subjectName || activeSubject?.name || 'Bài thi trắc nghiệm'}
        onViewDetails={() => setIsRickRollOpen(false)}
        onRetake={onRetakeExam}
      />

    </div>
  );
}
