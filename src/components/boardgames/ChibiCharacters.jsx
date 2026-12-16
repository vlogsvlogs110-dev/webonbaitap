import React from 'react';

/**
 * BỘ NHÂN VẬT CHIBI HOẠT HÌNH SẮC NÉT (SVG VECTOR)
 * Dùng cho Tiến Lên, UNÔ, Ma Sói, Bài Cào, Xì Dách... thay cho emoji đơn điệu
 */
export function ChibiAvatar({ variant = 'player', size = 48, isSpeaking = false, isTurn = false }) {
  const configs = {
    player: { bg: 'from-emerald-400 to-teal-600', hair: '#1e293b', shirt: '#10b981', hat: '#fbbf24', label: '👑' },
    nam: { bg: 'from-amber-400 to-orange-600', hair: '#451a03', shirt: '#f59e0b', hat: '#1e293b', label: '🕶️' },
    lan: { bg: 'from-rose-400 to-pink-600', hair: '#be123c', shirt: '#f43f5e', hat: '#fbcfe8', label: '🎀' },
    tuan: { bg: 'from-sky-400 to-indigo-600', hair: '#92400e', shirt: '#3b82f6', hat: '#38bdf8', label: '🧢' }
  };
  const cfg = configs[variant] || configs.player;

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-2xl bg-gradient-to-br ${cfg.bg} p-1 shadow-lg border-2 shrink-0 transition-transform duration-300 ${
        isTurn ? 'border-amber-300 ring-4 ring-amber-400/50 scale-110' : 'border-white/40'
      } ${isSpeaking ? 'animate-bounce' : ''}`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow">
        {/* Thân áo */}
        <path d="M16 62 C16 46, 48 46, 48 62 Z" fill={cfg.shirt} stroke="#fff" strokeWidth="2" />
        {/* Cổ áo trắng */}
        <polygon points="26,48 32,55 38,48" fill="#ffffff" />
        {/* Tóc sau */}
        <circle cx="32" cy="27" r="18" fill={cfg.hair} />
        {/* Khuôn mặt Chibi */}
        <circle cx="32" cy="30" r="15" fill="#fde68a" stroke="#f59e0b" strokeWidth="1" />
        {/* Tóc mái */}
        <path d="M17 26 Q25 14 32 22 Q39 14 47 26 Q42 16 32 16 Q22 16 17 26 Z" fill={cfg.hair} />
        {/* Đôi mắt long lanh */}
        <circle cx="26" cy="31" r="2.8" fill="#0f172a" />
        <circle cx="38" cy="31" r="2.8" fill="#0f172a" />
        <circle cx="25" cy="30" r="1" fill="#ffffff" />
        <circle cx="37" cy="30" r="1" fill="#ffffff" />
        {/* Má hồng */}
        <ellipse cx="22" cy="35" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7" />
        <ellipse cx="42" cy="35" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7" />
        {/* Miệng cười */}
        <path d="M29 36 Q32 39.5 35 36" fill="none" stroke="#9f1239" strokeWidth="1.8" strokeLinecap="round" />
        {/* Mũ / Vương miện */}
        <path d="M21 15 L25 7 L32 12 L39 7 L43 15 Z" fill={cfg.hat} stroke="#fff" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
