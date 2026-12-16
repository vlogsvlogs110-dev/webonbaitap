import React, { useEffect, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Sparkles, 
  X, 
  Music, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  XCircle, 
  Award, 
  ArrowRight,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import { playRickRollAudio } from '../utils/rickroll';
import { calculateGrade } from '../utils/grading';

export default function RickRollModal({
  isOpen,
  onClose,
  stats = {
    total: 0,
    correct: 0,
    wrong: 0,
    unanswered: 0,
    score: 0
  },
  subjectName = 'Trắc nghiệm',
  onViewDetails,
  onRetake
}) {
  const [isPlayingSynth, setIsPlayingSynth] = useState(false);
  const [activeTab, setActiveTab] = useState('local'); // 'local' | 'youtube' | 'gif'
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);
  const stopAudioRef = useRef(null);

  const { total = 0, correct = 0, wrong = 0, unanswered = 0, score = 0 } = stats;
  const grade = calculateGrade(correct, total);

  // Trigger confetti on open
  useEffect(() => {
    if (isOpen) {
      try {
        // Double burst confetti
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 }
        });
        setTimeout(() => {
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 60,
            origin: { x: 0.1, y: 0.7 }
          });
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 60,
            origin: { x: 0.9, y: 0.7 }
          });
        }, 350);
      } catch (e) {}
    }
  }, [isOpen]);

  // Autoplay video on modal open
  useEffect(() => {
    if (isOpen && activeTab === 'local' && videoRef.current) {
      const v = videoRef.current;
      v.currentTime = 0;
      v.muted = false;
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsMuted(false))
          .catch((err) => {
            console.log('Unmuted autoplay prevented, playing muted:', err);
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
  }, [isOpen, activeTab]);

  const handleUnmute = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
      setIsMuted(false);
    }
  };

  const toggleSynth = () => {
    if (isPlayingSynth) {
      if (stopAudioRef.current) stopAudioRef.current();
      setIsPlayingSynth(false);
    } else {
      stopAudioRef.current = playRickRollAudio();
      setIsPlayingSynth(true);
    }
  };

  // Khóa cuộn trang nền khi mở modal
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
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 transition-opacity"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border-2 border-amber-400/80 dark:border-amber-500/60 overflow-hidden flex flex-col max-h-[92vh] animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Fun Header Bar */}
        <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-pop">🕺</span>
            <div>
              <div className="text-xs font-black tracking-wider uppercase bg-black/30 px-2 py-0.5 rounded-full inline-block">
                🎉 EASTER EGG: BẠN ĐÃ BỊ RICK ROLL!
              </div>
              <h3 className="text-sm sm:text-base font-extrabold leading-tight">
                Chúc mừng bạn đã hoàn thành bài thi!
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleSynth}
              className="p-1.5 rounded-xl bg-black/20 hover:bg-black/40 text-white transition flex items-center gap-1 text-xs font-bold"
              title={isPlayingSynth ? 'Tắt nhạc 8-bit' : 'Bật lại nhạc Rick Roll 8-bit'}
            >
              {isPlayingSynth ? <Volume2 className="w-4 h-4 text-amber-200" /> : <VolumeX className="w-4 h-4 text-white/60" />}
              <span className="hidden sm:inline">{isPlayingSynth ? 'Nhạc: BẬT' : 'Nhạc: TẮT'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-black/20 hover:bg-black/40 text-white transition"
              title="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div 
          className="p-4 sm:p-6 overflow-y-auto space-y-5 custom-scrollbar overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch', willChange: 'scroll-position', transform: 'translateZ(0)' }}
        >

          {/* HIỆN ĐIỂM SỐ CHÍNH (THE USER'S REQUEST) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-amber-50/50 dark:from-slate-800/80 dark:to-slate-800/40 border border-amber-200/80 dark:border-slate-700 space-y-4">
            
            <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-amber-500 shrink-0" />
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    KẾT QUẢ ĐIỂM THI: {subjectName}
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Đã hoàn thành toàn bộ {total} câu hỏi
                  </span>
                </div>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase ${
                grade.isPassed ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
              }`}>
                {grade.label}
              </span>
            </div>

            {/* Score Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Điểm hệ 10</span>
                <span className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">
                  {grade.score10}
                </span>
                <span className="text-[10px] text-slate-400 block">Thang điểm 10</span>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Tỷ lệ đúng</span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  {score}%
                </span>
                <span className="text-[10px] text-slate-400 block">Chuẩn yêu cầu</span>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Số câu đúng</span>
                <span className="text-2xl sm:text-3xl font-black text-blue-700 dark:text-blue-300 tabular-nums">
                  {correct}
                </span>
                <span className="text-[10px] text-slate-400 block">/ {total} câu</span>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Số câu sai</span>
                <span className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400">
                  {wrong}
                </span>
                <span className="text-[10px] text-slate-400 block">Cần ôn lại</span>
              </div>
            </div>

            <p className="text-xs text-center text-slate-600 dark:text-slate-300 italic">
              "{grade.feedback}"
            </p>
          </div>

          {/* RICK ASTLEY VIDEO & MEME CONTAINER */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black shadow-lg">
            
            <div className="bg-slate-900 px-3 py-1.5 flex items-center justify-between text-xs text-slate-300 border-b border-slate-800">
              <span className="font-bold flex items-center gap-1.5 text-amber-400">
                <Music className="w-3.5 h-3.5 animate-spin" />
                <span>Rick Astley - Never Gonna Give You Up (1987)</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('local')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition flex items-center gap-1 ${activeTab === 'local' ? 'bg-amber-500 text-slate-900 shadow font-extrabold' : 'text-slate-400 hover:text-white'}`}
                >
                  <span>🎬 Video MP4</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('youtube')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${activeTab === 'youtube' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  YouTube MV
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('gif')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${activeTab === 'gif' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  GIF Meme
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full flex items-center justify-center bg-black overflow-hidden">
              {activeTab === 'local' && (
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

              {activeTab === 'youtube' && (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&mute=0&rel=0"
                  title="Rick Astley - Never Gonna Give You Up"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}

              {activeTab === 'gif' && (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    src="https://media.giphy.com/media/Ju7l5y9osyymQ/giphy.gif" 
                    alt="Rick Astley Dancing" 
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={toggleSynth}
                    className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-black/90 text-amber-300 font-bold text-xs flex items-center gap-1.5 border border-amber-400/40"
                  >
                    {isPlayingSynth ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                    <span>{isPlayingSynth ? 'Tắt nhạc 8-bit' : 'Bật nhạc 8-bit'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="bg-slate-950 p-2.5 text-center text-xs text-amber-300/90 font-mono">
              🎵 "Never gonna give you up, Never gonna let you down, Never gonna run around and desert you!" 🎵
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2.5">
          <div className="flex items-center gap-2">
            {onRetake && (
              <button
                onClick={() => {
                  onClose();
                  onRetake();
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition shadow-sm active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại đề</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onViewDetails && (
              <button
                onClick={() => {
                  onClose();
                  onViewDetails();
                }}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-md shadow-indigo-600/20 active:scale-95"
              >
                <span>Xem lời giải & Bảng điểm</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition"
            >
              Đóng lại
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
