import React, { useEffect, useState } from 'react';
import { Swords, X, Check, Clock, Crown, ShieldAlert } from 'lucide-react';
import { getSubjectById } from '../data/subjects.js';

export default function GameInviteModal({ invite, onAccept, onDecline }) {
  const [secondsRemaining, setSecondsRemaining] = useState(15);

  useEffect(() => {
    if (!invite) return;

    setSecondsRemaining(15);
    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onDecline(invite);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [invite]);

  if (!invite) return null;

  const subject = getSubjectById(invite.subjectId);
  const percentLeft = Math.round((secondsRemaining / 15) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md p-6 rounded-3xl bg-slate-900 border-2 border-indigo-500/80 shadow-2xl text-white space-y-5 animate-pop relative overflow-hidden">
        
        {/* Glow gradient background */}
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-indigo-600/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-emerald-600/30 blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-black tracking-wider uppercase">
            <Swords className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>LỜI MỜI THI ĐẤU TRỰC TIẾP</span>
          </div>

          <button
            onClick={() => onDecline(invite)}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
            title="Đóng lời mời"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Inviter Info Card */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg ring-2 ring-white/20">
              {invite.fromUser?.avatar || '👑'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-black text-base text-white truncate">
                  {invite.fromUser?.name || 'Bạn bè'}
                </span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                  invite.fromUser?.isGuest 
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' 
                    : 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                }`}>
                  {invite.fromUser?.isGuest ? 'Khách' : 'VIP'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Đang mời bạn vào thi đấu solo tranh tài!
              </p>
            </div>
          </div>

          {/* Room Details */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Phòng thi đấu:</span>
              <span className="font-mono font-black text-amber-400 tracking-wider">
                #{invite.roomCode}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Bộ đề ôn thi:</span>
              <span className="font-bold text-white">
                {subject?.name || 'Mã Nguồn Mở'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Quy mô trận đấu:</span>
              <span className="font-semibold text-slate-200">
                {invite.questionCount || 60} câu • {invite.totalMinutes === 0 ? 'Vô hạn giờ' : `${invite.totalMinutes} phút`}
              </span>
            </div>
          </div>
        </div>

        {/* Countdown Bar */}
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Tự động đóng sau:</span>
            </span>
            <span className="font-bold text-amber-300">{secondsRemaining}s</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all duration-1000 ease-linear"
              style={{ width: `${percentLeft}%` }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 relative z-10 pt-1">
          <button
            type="button"
            onClick={() => onDecline(invite)}
            className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 active:scale-95"
          >
            <X className="w-4 h-4" />
            <span>Từ chối</span>
          </button>

          <button
            type="button"
            onClick={() => onAccept(invite)}
            className="py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 text-white font-black text-xs sm:text-sm shadow-xl shadow-emerald-600/40 transition flex items-center justify-center gap-1.5 animate-pulse active:scale-95"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>VÀO PHÒNG NGAY</span>
          </button>
        </div>

      </div>
    </div>
  );
}
