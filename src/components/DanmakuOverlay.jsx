import React, { useState, useEffect, useRef } from 'react';
import { socialManager } from '../utils/social.js';
import { sound } from '../utils/sound.js';
import { Sparkles, Gift } from 'lucide-react';

const DANMAKU_LANES = [12, 18, 25, 32, 40, 48, 56, 64];

const GIFT_PARTICLE_EMOJIS = {
  flower: ['💐', '🌸', '🌹', '🌺', '🌷', '✨'],
  heart: ['❤️', '💖', '💕', '💗', '💓', '🥰'],
  firework: ['🎆', '🎇', '✨', '💥', '🌟', '🎉'],
  crown: ['👑', '🌟', '✨', '🏆', '🪙', '💎'],
  boba: ['🧋', '🥤', '🧊', '✨', '🧋', '🍡'],
  rocket: ['🚀', '💨', '🔥', '⭐', '✨', '🛸'],
  diamond: ['💎', '✨', '💍', '🌟', '💎', '💠']
};

export default function DanmakuOverlay({ currentUser }) {
  const [bullets, setBullets] = useState([]);
  const [activeGiftBanner, setActiveGiftBanner] = useState(null);
  const [giftParticles, setGiftParticles] = useState([]);
  const laneIndexRef = useRef(0);

  useEffect(() => {
    const unsub = socialManager.on('live_danmaku', (msg) => {
      if (!msg || !msg.text) return;

      // Kiểm tra xem tin nhắn có gửi cho người dùng này không
      const isTarget = !msg.targetUserId || 
        (currentUser?.id && String(msg.targetUserId) === String(currentUser.id)) ||
        (currentUser?.username && String(msg.targetUserId) === String(currentUser.username)) ||
        (currentUser?.displayName && String(msg.targetUserName) === String(currentUser.displayName));

      if (!isTarget) return;

      // XỬ LÝ NẾU LÀ QUÀ TẶNG (TẶNG HOA, THẢ TIM, PHÁO HOA, VƯƠNG MIỆN...)
      if (msg.isGift) {
        sound.playGiftSound(msg.giftType || 'flower');

        // 1. Hiển thị Banner VIP tặng quà ở đầu màn hình
        const giftBanner = {
          id: 'gb_' + Date.now(),
          sender: msg.sender || { name: 'Người xem', avatar: '👀' },
          giftEmoji: msg.giftEmoji || '💐',
          giftName: msg.giftName || 'Bó Hoa Tươi',
          text: msg.text
        };
        setActiveGiftBanner(giftBanner);
        setTimeout(() => setActiveGiftBanner(null), 5000);

        // 2. Kích hoạt cơn mưa hiệu ứng bay lên trời (Particle Shower)
        const emojiPool = GIFT_PARTICLE_EMOJIS[msg.giftType] || GIFT_PARTICLE_EMOJIS.flower;
        const newParticles = [];
        for (let i = 0; i < 22; i++) {
          newParticles.push({
            id: 'p_' + Date.now() + '_' + i,
            emoji: emojiPool[i % emojiPool.length],
            left: 5 + Math.random() * 88, // % chiều ngang màn hình
            delay: Math.random() * 0.8,
            duration: 3.2 + Math.random() * 1.5,
            size: 24 + Math.random() * 26
          });
        }
        setGiftParticles(prev => [...prev, ...newParticles]);
        setTimeout(() => {
          setGiftParticles(prev => prev.filter(p => !newParticles.some(np => np.id === p.id)));
        }, 5000);
      } else {
        // Âm thanh bình luận thường
        sound.playDanmaku();
      }

      // XỬ LÝ CHỮ BAY DANMAKU (Áp dụng cho cả bình luận và quà tặng bay ngang)
      const lane = DANMAKU_LANES[laneIndexRef.current % DANMAKU_LANES.length];
      laneIndexRef.current += 1;

      const bulletId = 'b_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);

      const newBullet = {
        id: bulletId,
        text: msg.text,
        sender: msg.sender || { name: 'Người xem', avatar: '👀' },
        top: lane,
        isGift: !!msg.isGift,
        giftEmoji: msg.giftEmoji,
        createdAt: Date.now()
      };

      setBullets(prev => [...prev.slice(-20), newBullet]);

      setTimeout(() => {
        setBullets(prev => prev.filter(b => b.id !== bulletId));
      }, 8500);
    });

    return () => {
      unsub();
    };
  }, [currentUser]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden select-none">
      
      {/* 1. VIP Gift Announcement Banner (Thông báo tặng quà phong cách YouTube Live / TikTok) */}
      {activeGiftBanner && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 flex items-center gap-3 px-5 py-3 rounded-3xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white shadow-2xl shadow-rose-500/40 border-2 border-white/40 animate-pop">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shadow-inner shrink-0">
            {activeGiftBanner.giftEmoji}
          </div>
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-1.5 text-xs text-amber-200 font-extrabold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 animate-bounce" />
              <span>{activeGiftBanner.sender.name} ĐÃ TẶNG QUÀ!</span>
            </div>
            <p className="text-sm sm:text-base font-black text-white drop-shadow-md truncate">
              {activeGiftBanner.giftEmoji} {activeGiftBanner.giftName}: "{activeGiftBanner.text}"
            </p>
          </div>
          <Sparkles className="w-5 h-5 text-amber-200 animate-spin" style={{ animationDuration: '3s' }} />
        </div>
      )}

      {/* 2. Cơn mưa quà tặng bay bổng (Floating Flower & Hearts Shower) */}
      {giftParticles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-gift-float"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}px`
          }}
        >
          {p.emoji}
        </div>
      ))}

      {/* 3. Danmaku Bullet Comments (Chữ bay ngang qua màn hình từ phải sang trái) */}
      {bullets.map((b) => (
        <div
          key={b.id}
          className="absolute right-0 animate-danmaku will-change-transform flex items-center"
          style={{ top: `${b.top}%` }}
        >
          <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full backdrop-blur-md border shadow-2xl font-bold transition-all ${
            b.isGift
              ? 'bg-gradient-to-r from-rose-950/90 to-amber-950/90 border-amber-400/60 shadow-amber-500/30 text-amber-100 ring-2 ring-amber-400/30'
              : 'bg-slate-950/85 border-white/25 shadow-cyan-500/20 text-white'
          }`}>
            {/* Avatar người gửi */}
            <span className="text-xl sm:text-2xl shrink-0 -my-1 drop-shadow-sm">
              {b.sender.avatar || '👀'}
            </span>

            {/* Tên người xem */}
            <span className={`text-[11px] sm:text-xs font-black uppercase tracking-wider shrink-0 max-w-[120px] truncate ${
              b.isGift ? 'text-amber-300' : 'text-cyan-300'
            }`}>
              {b.sender.name}:
            </span>

            {/* Nội dung bình luận / Quà tặng */}
            <span className="text-sm sm:text-base font-black text-white drop-shadow-md whitespace-nowrap flex items-center gap-1.5">
              {b.giftEmoji && <span className="text-lg">{b.giftEmoji}</span>}
              <span>{b.text}</span>
            </span>

            {/* Icon lấp lánh */}
            <Sparkles className={`w-3.5 h-3.5 shrink-0 animate-spin ${b.isGift ? 'text-amber-300' : 'text-cyan-400'}`} style={{ animationDuration: '4s' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
