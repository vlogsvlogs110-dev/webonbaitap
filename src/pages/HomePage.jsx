import React from 'react';
import {
  BookOpen,
  GraduationCap,
  AlertCircle,
  Bookmark,
  Search,
  Database,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  RotateCcw,
  ArrowRight,
  Terminal,
  Cloud,
  Cpu,
  Smartphone,
  Layers,
  Swords,
  ArrowUpRight
} from 'lucide-react';
import StatsCard from '../components/StatsCard';

export default function HomePage({
  totalQuestions,
  practiceStats,
  wrongCount,
  bookmarkCount,
  onNavigate,
  onOpenResetModal,
  onResetProgress,
  activeSubject,
  subjects = [],
  onSelectSubject
}) {
  const { answered, correct, accuracy } = practiceStats;
  const wrongInStats = answered - correct;
  const hasAnyData = answered > 0 || wrongCount > 0 || bookmarkCount > 0;
  const completionPct = Math.min(100, Math.round((answered / (totalQuestions || 1)) * 100));
  const score10 = answered > 0 ? ((correct / answered) * 10).toFixed(1) : '0.0';

  const handleTriggerReset = onOpenResetModal || onResetProgress;
  const isMaNguonMo = activeSubject?.id === 'ma-nguon-mo';
  const isDataMining = activeSubject?.id === 'data-mining';
  const isParallel = activeSubject?.id === 'giai-thuat-song-song';
  const isJavaMobile = activeSubject?.id === 'cong-nghe-java-di-dong';

  const accent = isJavaMobile
    ? {
        solid: 'bg-violet-600 hover:bg-violet-700 text-white border-violet-700',
        soft: 'bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/60',
        text: 'text-violet-600 dark:text-violet-400',
        ring: '#7c3aed',
        badge: 'bg-violet-600 text-white'
      }
    : isDataMining
    ? {
        solid: 'bg-amber-600 hover:bg-amber-700 text-white border-amber-700',
        soft: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60',
        text: 'text-amber-600 dark:text-amber-400',
        ring: '#d97706',
        badge: 'bg-amber-600 text-white'
      }
    : isParallel
    ? {
        solid: 'bg-cyan-600 hover:bg-cyan-700 text-white border-cyan-700',
        soft: 'bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800/60',
        text: 'text-cyan-600 dark:text-cyan-400',
        ring: '#0891b2',
        badge: 'bg-cyan-600 text-white'
      }
    : isMaNguonMo
    ? {
        solid: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700',
        soft: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
        text: 'text-emerald-600 dark:text-emerald-400',
        ring: '#059669',
        badge: 'bg-emerald-600 text-white'
      }
    : {
        solid: 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700',
        soft: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60',
        text: 'text-indigo-600 dark:text-indigo-400',
        ring: '#4f46e5',
        badge: 'bg-indigo-600 text-white'
      };

  const renderSubjectIcon = (id, className = 'w-4 h-4') => {
    if (id === 'cong-nghe-java-di-dong') return <Smartphone className={className} />;
    if (id === 'data-mining') return <Database className={className} />;
    if (id === 'giai-thuat-song-song') return <Cpu className={className} />;
    if (id === 'ma-nguon-mo') return <Terminal className={className} />;
    return <Cloud className={className} />;
  };

  // SVG Ring calculations
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPct / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-20 space-y-8 animate-fade-in">
      {/* Top Subject Switcher */}
      {subjects && subjects.length > 1 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="uppercase tracking-wider">Môn học</span>
            <span>/</span>
            <span className="text-slate-900 dark:text-slate-200 font-bold">{activeSubject?.name}</span>
          </div>
          <div
            className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 self-start sm:self-auto gap-1"
            role="group"
            aria-label="Chọn môn học"
          >
            {subjects.map((sub) => {
              const isSubActive = sub.id === activeSubject?.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  aria-pressed={isSubActive}
                  onClick={() => onSelectSubject && onSelectSubject(sub.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSubActive
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className={isSubActive ? accent.text : ''}>
                    {renderSubjectIcon(sub.id, 'w-3.5 h-3.5 shrink-0')}
                  </span>
                  <span>{sub.shortName || sub.name}</span>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {sub.totalQuestions}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Editorial Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Subject Overview & Primary Actions */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-9 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${accent.soft}`}>
              {renderSubjectIcon(activeSubject?.id, 'w-3.5 h-3.5 shrink-0')}
              <span>
                {isJavaMobile
                  ? '328 câu hỏi chuẩn • 4 phần kiến thức'
                  : isDataMining
                  ? '286 câu hỏi chuẩn • 121 câu hình ảnh'
                  : isParallel
                  ? '228 câu hỏi chuẩn • 70 câu hình ảnh'
                  : isMaNguonMo
                  ? '272 câu hỏi chuẩn • 44 câu hình ảnh'
                  : '228 câu hỏi chuẩn • 11 phần kiến thức'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              {isJavaMobile
                ? 'Ôn thi Java cho di động'
                : isDataMining
                ? 'Ôn thi Data Mining'
                : isParallel
                ? 'Ôn thi Giải thuật song song'
                : isMaNguonMo
                ? 'Ôn thi Mã nguồn mở'
                : 'Ôn thi Cloud Computing'}
            </h1>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              {isJavaMobile
                ? 'Ngân hàng 328 câu hỏi Lập trình ứng dụng Di động (Công nghệ Java cho di động): AndroidManifest, Activity/Fragment, Intent, Service, BroadcastReceiver, SQLite, Layout, Retrofit & Maps.'
                : isDataMining
                ? 'Hệ thống luyện thi Khai phá dữ liệu: Apriori & FP-Growth, Cây quyết định ID3/CLS/ILA, Chuẩn hóa & Phân cụm K-Means, Phân lớp Bayes kèm hình ảnh minh họa.'
                : isParallel
                ? 'Ngân hàng 228 câu hỏi Khái quát về giải thuật song song: Phân loại Flynn (SISD/SIMD/MISD/MIMD), Pipeline, P-RAM, Mạng liên kết, Speedup/Cost & Pthread/OpenMP/MPI.'
                : isMaNguonMo
                ? 'Bộ đề trắc nghiệm chính thức: Copyleft, Giấy phép GPL/BSD, Hệ điều hành Linux, Quản trị XAMPP, phpMyAdmin và Moodle E-Learning.'
                : 'Ngân hàng trắc nghiệm Điện toán đám mây toàn diện 11 phần: IaaS/PaaS/SaaS, Virtualization, Public/Private Cloud, Security và DevOps.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base border-b-2 transition active:translate-y-0.5 cursor-pointer shadow-sm ${accent.solid}`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{answered > 0 ? 'Tiếp tục ôn tập' : 'Bắt đầu ôn thi'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exam-config')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold text-sm sm:text-base transition active:scale-[0.99] cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>Thi thử bấm giờ</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('search')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Tra cứu nhanh</span>
            </button>
          </div>
        </div>

        {/* Right: Live Mastery Progress Card */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tiến độ hiện tại
            </span>
            {hasAnyData && (
              <button
                type="button"
                onClick={handleTriggerReset}
                className="text-xs font-semibold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 flex items-center gap-1 transition cursor-pointer"
                title="Làm lại từ đầu môn này"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-5">
            <div className="relative w-24 h-24 shrink-0">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-100 dark:text-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={accent.ring}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {completionPct}%
                </span>
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {answered} <span className="text-sm font-semibold text-slate-400">/ {totalQuestions} câu</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Điểm ước tính: <strong className="text-slate-800 dark:text-slate-200 tabular-nums">{score10}/10</strong>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chính xác: <strong className="text-emerald-600 dark:text-emerald-400 tabular-nums">{accuracy}%</strong>
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('wrong')}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1.5 transition cursor-pointer"
            >
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              <span className="tabular-nums">{wrongCount} câu cần ôn lại</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('bookmarks')}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-500" />
              <span className="tabular-nums">{bookmarkCount} đã lưu</span>
            </button>
          </div>
        </div>
      </section>

      {/* Unified Stats Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatsCard
          title="Tổng số câu"
          value={totalQuestions}
          subtitle={isJavaMobile ? '4 phần chuẩn' : isDataMining ? '4 phần • 121 ảnh' : isParallel ? '4 phần • 70 ảnh' : isMaNguonMo ? '3 phần chuẩn' : '11 phần chuẩn'}
          color={isJavaMobile ? 'violet' : isDataMining ? 'amber' : isParallel ? 'cyan' : isMaNguonMo ? 'emerald' : 'indigo'}
          icon={HelpCircle}
          onClick={() => onNavigate('practice')}
        />
        <StatsCard
          title="Đã hoàn thành"
          value={`${answered}/${totalQuestions}`}
          subtitle={`${completionPct}% ngân hàng`}
          color="purple"
          icon={BookOpen}
          onClick={() => onNavigate('practice')}
        />
        <StatsCard
          title="Trả lời đúng"
          value={correct}
          subtitle="Đạt yêu cầu"
          color="emerald"
          icon={CheckCircle}
          onClick={() => onNavigate('practice')}
        />
        <StatsCard
          title="Cần xem lại"
          value={wrongInStats}
          subtitle={wrongCount > 0 ? `${wrongCount} câu trong sổ sai` : 'Chưa có câu sai'}
          color="rose"
          icon={AlertCircle}
          onClick={() => onNavigate('wrong')}
        />
        <StatsCard
          title="Tỷ lệ đúng"
          value={`${accuracy}%`}
          subtitle={answered > 0 ? `Hệ 10: ${score10}/10` : 'Chưa có dữ liệu'}
          color="amber"
          icon={TrendingUp}
        />
      </section>

      {/* Feature Modes: Primary 3 + Secondary 4 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Chế độ học tập & Luyện thi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Solo 1vs1 (Highlighted Dark Duel Card) */}
          <button
            type="button"
            onClick={() => onNavigate('solo')}
            className="text-left group p-6 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 hover:border-rose-500/70 transition cursor-pointer flex flex-col justify-between shadow-sm active:scale-[0.99]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                  <Swords className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Đấu trường 60 câu
                </span>
              </div>
              <h3 className="text-lg font-bold mt-4">Solo Ôn Thi 1vs1</h3>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                Rút ngẫu nhiên 60 câu để đấu cùng bạn bè trên cùng máy, đấu online hoặc solo với AI.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-rose-400 group-hover:translate-x-1 transition-transform">
              <span>Vào đấu trường</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </div>
          </button>

          {/* Chế độ Ôn tập */}
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="text-left group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex flex-col justify-between shadow-sm active:scale-[0.99]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <BookOpen className={`w-5 h-5 ${accent.text}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4">
                Chế độ Ôn tập
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Kiểm tra đáp án tức thì, xem ảnh minh họa phóng to, giải thích chi tiết và mẹo nhớ nhanh.
              </p>
            </div>
            <div className={`mt-5 flex items-center text-sm font-semibold ${accent.text} group-hover:translate-x-1 transition-transform`}>
              <span>Bắt đầu ôn tập</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </button>

          {/* Thi thử Trắc nghiệm */}
          <button
            type="button"
            onClick={() => onNavigate('exam-config')}
            className="text-left group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex flex-col justify-between shadow-sm active:scale-[0.99]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <GraduationCap className={`w-5 h-5 ${accent.text}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4">
                Thi thử Trắc nghiệm
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Đề ngẫu nhiên (10–{totalQuestions} câu), đồng hồ đếm ngược, không lộ đáp án và chấm điểm tự động.
              </p>
            </div>
            <div className={`mt-5 flex items-center text-sm font-semibold ${accent.text} group-hover:translate-x-1 transition-transform`}>
              <span>Tạo đề thi mới</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </button>
        </div>

        {/* 4 Secondary Utility Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('wrong')}
            className="text-left group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex items-start gap-3.5 shadow-sm active:scale-[0.99]"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Câu đã sai</h3>
                {wrongCount > 0 && (
                  <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                    {wrongCount}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                Gom câu trả lời sai để ôn lại đến khi thuộc.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('bookmarks')}
            className="text-left group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex items-start gap-3.5 shadow-sm active:scale-[0.99]"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
              <Bookmark className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Đánh dấu</h3>
                {bookmarkCount > 0 && (
                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                    {bookmarkCount}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                Danh sách câu quan trọng hoặc câu có ảnh.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="text-left group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex items-start gap-3.5 shadow-sm active:scale-[0.99]"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
              <Search className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Tra cứu & Lọc</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                Tìm từ khóa tức thì theo phần hoặc trạng thái.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-left group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer flex items-start gap-3.5 shadow-sm active:scale-[0.99]"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
              <Database className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Ngân hàng đề</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                Quản lý câu hỏi, xuất JSON hoặc nhập đề mới.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Parts Breakdown */}
      {activeSubject?.parts && activeSubject.parts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className={`w-4 h-4 ${accent.text}`} />
              <span>Cấu trúc đề thi: {activeSubject.name}</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className={`text-xs font-bold hover:underline flex items-center gap-1 cursor-pointer ${accent.text}`}
            >
              <span>Vào học theo phần</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeSubject.parts.map((p, idx) => (
              <button
                key={p.id || idx}
                type="button"
                onClick={() => onNavigate('practice')}
                className="w-full text-left p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm cursor-pointer flex items-center justify-between gap-3 group active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {p.name}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono ml-8.5 block mt-0.5 tabular-nums pl-8">
                    {p.range}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 group-hover:translate-x-0.5 transition shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
