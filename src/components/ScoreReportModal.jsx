import React, { useEffect, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  X, 
  Award, 
  BarChart3, 
  AlertCircle,
  ArrowRight,
  BookOpen,
  Music,
  Volume2,
  VolumeX,
  Sparkles
} from 'lucide-react';
import { calculateGrade, calculatePartBreakdown } from '../utils/grading';
import { playRickRollAudio } from '../utils/rickroll';

export default function ScoreReportModal({
  isOpen,
  onClose,
  questions = [],
  answers = {},
  onRetake,
  onPracticeWrong
}) {
  const [videoTab, setVideoTab] = useState('local'); // 'local' | 'youtube' | 'gif'
  const [isMuted, setIsMuted] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const videoRef = useRef(null);
  const stopAudioRef = useRef(null);

  // Tính số câu đúng, sai, chưa làm
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  questions.forEach((q) => {
    const rawAnswer = answers[q.id];
    if (rawAnswer === undefined || rawAnswer === null) {
      unansweredCount++;
    } else {
      let isCorrect = false;
      let userChoice = null;

      if (typeof rawAnswer === 'object') {
        userChoice = rawAnswer.selected;
        isCorrect = rawAnswer.isCorrect !== undefined ? Boolean(rawAnswer.isCorrect) : userChoice === q.correctAnswer;
      } else {
        userChoice = rawAnswer;
        isCorrect = userChoice === q.correctAnswer;
      }

      if (userChoice === undefined || userChoice === null) {
        unansweredCount++;
      } else if (isCorrect) {
        correctCount++;
      } else {
        wrongCount++;
      }
    }
  });

  const total = questions.length;
  const grade = calculateGrade(correctCount, total);
  const partBreakdown = calculatePartBreakdown(questions, answers);

  // Hiệu ứng pháo hoa khi mở bảng điểm
  useEffect(() => {
    if (isOpen) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  }, [isOpen]);

  // Tự động phát video MP4 Rick Roll khi mở bảng điểm
  useEffect(() => {
    if (isOpen && videoTab === 'local' && videoRef.current) {
      const v = videoRef.current;
      v.currentTime = 0;
      v.muted = false;
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsMuted(false);
          })
          .catch((err) => {
            // Trình duyệt chặn tự động phát âm thanh -> chuyển sang muted và hiện nút bật tiếng
            console.log('Autoplay unmuted blocked, falling back to muted:', err);
            v.muted = true;
            v.play();
            setIsMuted(true);
          });
      }
    }

    return () => {
      if (stopAudioRef.current) {
        stopAudioRef.current();
      }
    };
  }, [isOpen, videoTab]);

  const handleUnmute = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
      setIsMuted(false);
    }
  };

  const toggleSynthAudio = () => {
    if (isPlayingAudio) {
      if (stopAudioRef.current) stopAudioRef.current();
      setIsPlayingAudio(false);
    } else {
      stopAudioRef.current = playRickRollAudio();
      setIsPlayingAudio(true);
    }
  };

  // Khóa cuộn trang nền khi mở modal để thanh cuộn modal siêu mượt, không bị kẹt/giật
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 transition-opacity">
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border-2 border-amber-400/80 dark:border-amber-500/60 p-5 sm:p-7 space-y-5 max-h-[92vh] overflow-y-auto custom-scrollbar overscroll-contain animate-pop"
        style={{ WebkitOverflowScrolling: 'touch', willChange: 'scroll-position', transform: 'translateZ(0)' }}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/30 shrink-0 text-xl animate-bounce">
              🕺
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  BẢNG CHẤM ĐIỂM BÀI LÀM
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500 text-white shadow-sm animate-pulse">
                  RICK ROLL!
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tổng kết kết quả, xếp loại học lực & thưởng thức Rick Roll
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

        {/* Score Banner Hero */}
        <div className={`p-5 rounded-3xl text-center space-y-3 relative overflow-hidden border ${
          grade.isPassed
            ? 'bg-gradient-to-br from-emerald-50 via-emerald-100/50 to-teal-50 dark:from-emerald-950/40 dark:via-emerald-900/20 dark:to-teal-950/30 border-emerald-200 dark:border-emerald-800/60'
            : 'bg-gradient-to-br from-rose-50 via-rose-100/50 to-amber-50 dark:from-rose-950/40 dark:via-rose-900/20 dark:to-amber-950/30 border-rose-200 dark:border-rose-800/60'
        }`}>
          
          <div className="flex items-center justify-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase ${
              grade.isPassed
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-rose-600 text-white shadow-sm'
            }`}>
              {grade.isPassed ? '✓ ĐẠT YÊU CẦU (PASS)' : '✕ CHƯA ĐẠT (FAIL)'}
            </span>

            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              Hạng {grade.letterGrade} • {grade.rank}
            </span>
          </div>

          {/* Big Score Numbers */}
          <div className="flex items-baseline justify-center gap-3 pt-1">
            <div className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white">
              {grade.score10}
              <span className="text-xl sm:text-2xl text-slate-400 font-bold"> / 10</span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-slate-500 dark:text-slate-400">
              ({grade.score100}%)
            </div>
          </div>

          {/* Teacher's Evaluation */}
          <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 max-w-lg mx-auto">
            {grade.evaluation}
          </p>

        </div>

        {/* VIDEO RICK ROLL TRỰC TIẾP TRONG BẢNG ĐIỂM (THE REQUESTED LOCAL RICK ROLL VIDEO) */}
        <div className="rounded-3xl overflow-hidden border-2 border-amber-400 dark:border-amber-500 shadow-xl bg-black">
          
          {/* Video Control Bar */}
          <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 px-3.5 sm:px-4 py-2 text-white flex items-center justify-between text-xs font-bold gap-2">
            <div className="flex items-center gap-2 truncate">
              <span className="text-base sm:text-lg animate-bounce shrink-0">🕺</span>
              <span className="truncate">RICK ASTLEY - NEVER GONNA GIVE YOU UP</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center bg-black/40 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={() => setVideoTab('local')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition flex items-center gap-1 ${videoTab === 'local' ? 'bg-amber-500 text-slate-900 shadow font-extrabold' : 'text-slate-300 hover:text-white'}`}
                >
                  <span>🎬 Video MP4</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVideoTab('youtube')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${videoTab === 'youtube' ? 'bg-rose-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
                >
                  YouTube
                </button>
                <button
                  type="button"
                  onClick={() => setVideoTab('gif')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${videoTab === 'gif' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
                >
                  GIF
                </button>
              </div>
            </div>
          </div>

          {/* Video Container */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {videoTab === 'local' && (
              <>
                <video
                  ref={videoRef}
                  src="/rickroll.mp4"
                  autoPlay
                  loop
                  playsInline
                  controls
                  className="w-full h-full object-contain"
                  onVolumeChange={(e) => setIsMuted(e.target.muted)}
                />
                {isMuted && (
                  <button
                    type="button"
                    onClick={handleUnmute}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-900 font-black text-xs shadow-lg flex items-center gap-1.5 animate-pulse transition active:scale-95 z-20 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-slate-950" />
                    <span>BẬT TIẾNG 🔊</span>
                  </button>
                )}
              </>
            )}

            {videoTab === 'youtube' && (
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&mute=0&rel=0"
                title="Rick Astley - Never Gonna Give You Up"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}

            {videoTab === 'gif' && (
              <div className="relative w-full h-full flex items-center justify-center">
                <img 
                  src="https://media.giphy.com/media/Ju7l5y9osyymQ/giphy.gif" 
                  alt="Rick Astley Dancing" 
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={toggleSynthAudio}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-black/90 text-amber-300 font-bold text-xs flex items-center gap-1.5 border border-amber-400/40"
                >
                  {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{isPlayingAudio ? 'Tắt nhạc 8-bit' : 'Bật nhạc 8-bit'}</span>
                </button>
              </div>
            )}
          </div>

          <div className="bg-slate-950 p-2 text-center text-xs text-amber-300/90 font-mono flex items-center justify-center gap-2">
            <span>🎵</span>
            <span className="truncate">"Never gonna give you up, Never gonna let you down..."</span>
            <span>🎵</span>
          </div>
        </div>

        {/* Detailed Stats Cards */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/50">
            <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Câu đúng</span>
            </div>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
              {correctCount}
            </div>
            <span className="text-[11px] text-slate-400">trên {total} câu</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/50">
            <div className="flex items-center justify-center gap-1.5 text-xs text-rose-700 dark:text-rose-300 font-semibold">
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>Câu sai</span>
            </div>
            <div className="text-2xl font-black text-rose-700 dark:text-rose-300 mt-0.5">
              {wrongCount}
            </div>
            <span className="text-[11px] text-slate-400">cần ôn lại</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 font-semibold">
              <HelpCircle className="w-4 h-4 text-slate-500" />
              <span>Chưa làm</span>
            </div>
            <div className="text-2xl font-black text-slate-700 dark:text-slate-300 mt-0.5">
              {unansweredCount}
            </div>
            <span className="text-[11px] text-slate-400">bỏ trống</span>
          </div>
        </div>

        {/* Breakdown By Part (Chương/Phần) */}
        {partBreakdown.length > 0 && (
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Phân tích điểm số theo từng Phần ({partBreakdown.length} phần)
              </h3>
            </div>

            <div className="space-y-2.5">
              {partBreakdown.map((part, pIdx) => (
                <div 
                  key={pIdx}
                  className="p-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[260px] sm:max-w-md">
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

                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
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

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {wrongCount > 0 && onPracticeWrong && (
              <button
                onClick={() => {
                  onClose();
                  onPracticeWrong();
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-rose-500/20 active:scale-95 transition flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                <span>Luyện lại {wrongCount} câu sai</span>
              </button>
            )}

            {onRetake && (
              <button
                onClick={() => {
                  onClose();
                  onRetake();
                }}
                className="px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 border border-indigo-200 dark:border-indigo-800 font-bold text-xs sm:text-sm transition flex items-center gap-1.5 active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm lại từ đầu</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs sm:text-sm hover:opacity-90 transition active:scale-95"
          >
            Đóng bảng điểm
          </button>
        </div>

      </div>
    </div>
  );
}
