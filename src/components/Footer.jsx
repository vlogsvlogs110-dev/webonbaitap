import React from 'react';
import { Cloud, Heart, ShieldCheck, Zap } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-600 flex items-center justify-center text-white">
              <Cloud className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
              EduQuiz HUBT
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">
              • Data Mining, Mã nguồn mở & Cloud
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
            <button 
              onClick={() => { setCurrentPage('solo'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-rose-500 font-bold hover:text-rose-600 dark:hover:text-rose-400 transition"
            >
              ⚔️ Solo 1vs1 (60 câu)
            </button>
            <button 
              onClick={() => { setCurrentPage('practice'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Ôn tập câu hỏi
            </button>
            <button 
              onClick={() => { setCurrentPage('exam-config'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Thi thử trắc nghiệm
            </button>
            <button 
              onClick={() => { setCurrentPage('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Nhập / Xuất dữ liệu
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
            <span>Chạy offline & đám mây</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Sẵn sàng deploy Vercel / Netlify
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
