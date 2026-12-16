import React, { useState, useEffect } from 'react';
import { Music, Play, Pause, Volume2, VolumeX, Settings, X, ChevronUp, ChevronDown } from 'lucide-react';
import { bgMusic } from '../utils/bgMusic';
import { getAudioConfig } from '../utils/storage';

export default function FloatingMusicPlayer({ currentPage, onOpenSoundSettings }) {
  const [isPlaying, setIsPlaying] = useState(bgMusic.isPlaying);
  const [isAutoPaused, setIsAutoPaused] = useState(bgMusic.isAutoPaused);
  const [config, setConfig] = useState(() => getAudioConfig());
  const [isMinimized, setIsMinimized] = useState(false);
  const isQuiz = bgMusic.isQuizPage(currentPage);

  useEffect(() => {
    const unsub = bgMusic.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setIsAutoPaused(state.isAutoPaused);
      setConfig(state.config);
    });
    return unsub;
  }, []);

  // Nếu đang trong bài thi hoặc làm bài, hiển thị dạng thông báo nhỏ tự tắt
  if (isQuiz) {
    return (
      <div className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 dark:bg-slate-800/90 text-white backdrop-blur-md border border-slate-700/60 shadow-lg text-[11px] animate-fade-in opacity-80 hover:opacity-100 transition-opacity">
        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
        <Music className="w-3.5 h-3.5 text-amber-400" />
        <span>Nhạc nền tự động tắt để tập trung làm bài</span>
      </div>
    );
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={() => setIsMinimized(false)}
          className={`p-2.5 rounded-full shadow-xl backdrop-blur-md border transition-all flex items-center gap-2 ${
            isPlaying
              ? 'bg-amber-500 text-white border-amber-400 shadow-amber-500/20'
              : 'bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
          }`}
          title="Mở thanh điều khiển nhạc"
        >
          <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
          <span className="text-xs font-bold pr-1">{isPlaying ? 'Nhạc Xổ: Bật' : 'Nhạc Xổ: Tắt'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-[320px] w-full animate-pop">
      <div className="p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
              isPlaying ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
            }`}>
              <Music className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-800 dark:text-white truncate">
                {config.bgMusicTitle || 'Nhạc Xổ Số Kiến Thiết'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`}></span>
                <span>{isPlaying ? 'Đang phát nhạc web' : 'Đang tạm dừng'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => bgMusic.toggle()}
              className={`p-1.5 rounded-xl transition ${
                isPlaying 
                  ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
              title={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc nền'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            {onOpenSoundSettings && (
              <button
                onClick={onOpenSoundSettings}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Cài đặt âm thanh chi tiết"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={() => setIsMinimized(true)}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Thu nhỏ"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Volume quick bar */}
        <div className="flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400">
          <Volume2 className="w-3 h-3 text-slate-400 shrink-0" />
          <input 
            type="range"
            min="0.05"
            max="1"
            step="0.05"
            value={config.bgMusicVolume ?? 0.35}
            onChange={(e) => bgMusic.setVolume(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <span className="font-mono shrink-0 w-7 text-right">
            {Math.round((config.bgMusicVolume ?? 0.35) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
