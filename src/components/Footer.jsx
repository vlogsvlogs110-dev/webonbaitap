import React from 'react';
import { Cloud, Swords, Zap } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 py-6 pb-20 sm:pb-6 transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 lg:pr-48">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <div className="w-7 h-7 rounded-lg bg-amber-600 flex items-center justify-center text-white shrink-0">
              <Cloud className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
              EduQuiz HUBT
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
              • Data Mining, Mã nguồn mở & Cloud
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            <button 
              type="button"
              onClick={() => { setCurrentPage('solo'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-rose-600 dark:text-rose-400 font-bold hover:text-rose-700 dark:hover:text-rose-300 transition cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5 shrink-0" />
              <span>Solo 1vs1 (60 câu)</span>
            </button>
            <button 
              type="button"
              onClick={() => { setCurrentPage('practice'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="whitespace-nowrap hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Ôn tập câu hỏi
            </button>
            <button 
              type="button"
              onClick={() => { setCurrentPage('exam-config'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="whitespace-nowrap hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Thi thử trắc nghiệm
            </button>
            <button 
              type="button"
              onClick={() => { setCurrentPage('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="whitespace-nowrap hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
            >
              Nhập / Xuất dữ liệu
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 shrink-0 whitespace-nowrap">
            <span>Chạy offline & đám mây</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              Cloudflare Pages
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
