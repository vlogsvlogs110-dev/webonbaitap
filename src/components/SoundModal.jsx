import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Play, 
  Check, 
  X, 
  Music, 
  Gamepad2, 
  Wind, 
  Trophy 
} from 'lucide-react';
import { sound } from '../utils/sound';
import { getSettings, saveSettings } from '../utils/storage';

export default function SoundModal({ isOpen, onClose, soundEnabled, toggleSound }) {
  const currentSettings = getSettings();
  const [selectedTheme, setSelectedTheme] = useState(currentSettings.soundTheme || 'duolingo');

  const themes = [
    {
      id: 'duolingo',
      name: 'Duolingo Sparkle',
      desc: 'Chuỗi chuông pha lê lấp lánh cực bắt tai, kích thích hưng phấn học tập (Khuyên dùng)',
      icon: Sparkles,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800'
    },
    {
      id: 'gameshow',
      name: 'Game Show / Kahoot',
      desc: 'Âm hưởng gameshow sôi động, hào hứng như đang thi đấu trực tiếp',
      icon: Trophy,
      color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800'
    },
    {
      id: 'arcade',
      name: 'Retro 8-Bit Arcade',
      desc: 'Tiếng nhận xu Super Mario 8-bit hoài niệm kinh điển',
      icon: Gamepad2,
      color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800'
    },
    {
      id: 'zen',
      name: 'Zen Crystal',
      desc: 'Chuông gió tĩnh lặng, thanh khiết, thư thái đầu óc khi ôn thi đêm muộn',
      icon: Wind,
      color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-800'
    }
  ];

  const handleSelectTheme = (themeId) => {
    setSelectedTheme(themeId);
    const updated = { ...currentSettings, soundTheme: themeId };
    saveSettings(updated);
    // Play preview
    sound.playCorrect(themeId);
  };

  const handleTestCorrect = () => {
    sound.playCorrect(selectedTheme);
  };

  const handleTestWrong = () => {
    sound.playWrong(selectedTheme);
  };

  const handleTestFanfare = () => {
    sound.playFanfare();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-5 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Cài đặt Âm thanh
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tùy chỉnh hiệu ứng âm thanh sống động khi làm bài
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Master Sound Switch */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
          <div className="flex items-center gap-3">
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-400" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                Hiệu ứng âm thanh
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {soundEnabled ? 'Đang bật âm thanh khi làm bài' : 'Đang tắt toàn bộ âm thanh'}
              </div>
            </div>
          </div>

          <button
            onClick={toggleSound}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              soundEnabled
                ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {soundEnabled ? 'ĐANG BẬT' : 'ĐÃ TẮT'}
          </button>
        </div>

        {/* Sound Theme Selection */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Chọn Phong Cách Âm Thanh ({themes.length} kiểu)
          </label>

          <div className="space-y-2">
            {themes.map((th) => {
              const Icon = th.icon;
              const isSelected = selectedTheme === th.id;

              return (
                <button
                  key={th.id}
                  onClick={() => handleSelectTheme(th.id)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${th.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {th.name}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/80 px-2 py-0.5 rounded-full">
                          <Check className="w-3 h-3" />
                          Đang chọn
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {th.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Test Buttons Row */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Thử nghe trực tiếp:
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={handleTestCorrect}
              className="px-2.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition flex items-center justify-center gap-1.5"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Tiếng Đúng</span>
            </button>

            <button
              onClick={handleTestWrong}
              className="px-2.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-semibold hover:bg-rose-100 transition flex items-center justify-center gap-1.5"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Tiếng Sai</span>
            </button>

            <button
              onClick={handleTestFanfare}
              className="px-2.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-semibold hover:bg-amber-100 transition flex items-center justify-center gap-1.5"
            >
              <Trophy className="w-3 h-3" />
              <span>Chiến thắng</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-1">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 transition"
          >
            Hoàn tất & Đóng
          </button>
        </div>

      </div>

    </div>
  );
}
