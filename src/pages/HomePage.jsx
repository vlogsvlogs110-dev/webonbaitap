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
  Sparkles, 
  TrendingUp, 
  RotateCcw, 
  ArrowRight,
  Terminal,
  Cloud,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
  Swords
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

  const handleTriggerReset = onOpenResetModal || onResetProgress;
  const isMaNguonMo = activeSubject?.id === 'ma-nguon-mo';
  const isDataMining = activeSubject?.id === 'data-mining';
  const getSubjectEmoji = (id) => (id === 'data-mining' ? '⛏️' : id === 'ma-nguon-mo' ? '🐧' : '☁️');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-fade-in">
      
      {/* Top Header & Subject Switcher Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
        <div>
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Hệ thống ôn thi trắc nghiệm đại học
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {isDataMining
              ? '⛏️ Môn học: Data Mining (Khai phá dữ liệu)'
              : isMaNguonMo
              ? '🐧 Môn học: Mã nguồn mở'
              : '☁️ Môn học: Điện toán đám mây'}
          </h1>
        </div>

        {/* Segmented Subject Selector Buttons */}
        {subjects && subjects.length > 1 && (
          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-inner self-start sm:self-auto gap-1">
            {subjects.map((sub) => {
              const isSubActive = sub.id === activeSubject?.id;
              const isMnm = sub.id === 'ma-nguon-mo';
              const isDm = sub.id === 'data-mining';
              return (
                <button
                  key={sub.id}
                  onClick={() => onSelectSubject && onSelectSubject(sub.id)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isSubActive
                      ? isDm
                        ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                        : isMnm
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                        : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="text-base">{getSubjectEmoji(sub.id)}</span>
                  <span>{sub.shortName || sub.name}</span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-mono font-semibold ${
                    isSubActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}>
                    {sub.totalQuestions}c
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Hero Banner */}
      <div className={`relative overflow-hidden rounded-3xl text-white p-7 sm:p-10 shadow-xl border border-white/10 ${
        isDataMining
          ? 'bg-gradient-to-br from-amber-700 via-orange-700 to-slate-900 shadow-amber-950/20'
          : isMaNguonMo
          ? 'bg-gradient-to-br from-emerald-800 via-teal-700 to-slate-900 shadow-emerald-950/20'
          : 'bg-gradient-to-br from-indigo-800 via-violet-700 to-slate-900 shadow-indigo-950/20'
      }`}>
        <div className="relative z-10 max-w-3xl space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-md text-white border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {isDataMining
                ? 'Đề thi trắc nghiệm Data Mining chuẩn EduQuiz 286 câu có 121 câu hình ảnh'
                : isMaNguonMo 
                ? 'Đề thi trắc nghiệm Mã nguồn mở chuẩn 272 câu có 44 câu hình ảnh' 
                : 'Ngân hàng 228 câu hỏi trắc nghiệm Cloud Computing chuẩn 11 phần'}
            </span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {isDataMining ? 'ÔN THI DATA MINING' : isMaNguonMo ? 'ÔN THI MÃ NGUỒN MỞ' : 'ÔN THI CLOUD COMPUTING'}
          </h2>
          
          <p className="text-white/85 text-sm sm:text-base max-w-2xl leading-relaxed">
            {isDataMining
              ? 'Trọn bộ 286 câu hỏi Data Mining (Khai phá dữ liệu) chuẩn EduQuiz: Luật kết hợp Apriori & FP-Growth, Cây quyết định ID3/CLS/ILA, Chuẩn hóa & Phân cụm K-Means/Liên kết, Phân lớp Bayes kèm 121 câu hình ảnh minh họa.'
              : isMaNguonMo
              ? 'Trọn bộ 272 câu hỏi trích xuất từ đề thi chính thức: Khái niệm Copyleft, Giấy phép GPL/BSD, Hệ điều hành Linux, Quản trị XAMPP, phpMyAdmin, Moodle E-Learning kèm 44 câu hình ảnh trực quan chi tiết.'
              : 'Trọn bộ 228 câu hỏi trắc nghiệm điện toán đám mây ôn tập toàn diện 11 phần kiến thức chuẩn: IaaS/PaaS/SaaS, Virtualization, Public/Private Cloud, Security và DevOps.'}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('practice')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white font-bold text-sm sm:text-base hover:bg-slate-50 transition shadow-lg shadow-black/10 active:scale-95 ${
                isMaNguonMo ? 'text-emerald-800' : 'text-indigo-700'
              }`}
            >
              <BookOpen className={`w-5 h-5 ${isMaNguonMo ? 'text-emerald-700' : 'text-indigo-600'}`} />
              <span>Bắt đầu ôn thi</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => onNavigate('solo')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white font-black text-sm sm:text-base shadow-xl shadow-rose-500/25 active:scale-95 transition"
            >
              <Swords className="w-5 h-5 animate-pulse" />
              <span>⚔️ Solo Ôn Thi (60 câu)</span>
            </button>

            <button
              onClick={() => onNavigate('boardgames')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:brightness-110 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-emerald-500/25 active:scale-95 transition"
            >
              <span>🃏 Tiến Lên, Ma Sói &amp; Game</span>
            </button>

            <button
              onClick={() => onNavigate('exam-config')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition active:scale-95"
            >
              <GraduationCap className="w-5 h-5" />
              <span>Thi thử ngẫu nhiên</span>
            </button>

            <button
              onClick={() => onNavigate('search')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium text-sm backdrop-blur-md transition"
            >
              <Search className="w-4 h-4" />
              <span>Tra cứu câu hỏi</span>
            </button>
          </div>
        </div>

        {/* Ambient decorative lighting */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 -mb-20 w-72 h-72 rounded-full bg-teal-400/20 blur-3xl pointer-events-none" />
      </div>

      {/* Stats Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className={`w-5 h-5 ${isMaNguonMo ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'}`} />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Tiến độ học môn {activeSubject?.name}
            </h3>
          </div>
          {hasAnyData && (
            <button
              onClick={handleTriggerReset}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 flex items-center gap-1.5 transition shadow-sm active:scale-95"
              title="Làm lại từ đầu môn này (Xóa tiến độ ôn tập hoặc xóa sạch toàn bộ)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại từ đầu môn này</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          <StatsCard
            title="Tổng số câu"
            value={totalQuestions}
            subtitle={isMaNguonMo ? 'Đề thi 3 phần chuẩn' : 'Ngân hàng 11 phần'}
            color={isMaNguonMo ? 'emerald' : 'indigo'}
            icon={HelpCircle}
            onClick={() => onNavigate('practice')}
          />
          <StatsCard
            title="Đã làm"
            value={`${answered} / ${totalQuestions}`}
            subtitle={`${Math.round((answered / (totalQuestions || 1)) * 100)}% hoàn thành`}
            color="purple"
            icon={BookOpen}
            onClick={() => onNavigate('practice')}
          />
          <StatsCard
            title="Câu đúng"
            value={correct}
            subtitle="Đạt chuẩn"
            color="emerald"
            icon={CheckCircle}
            onClick={() => onNavigate('practice')}
          />
          <StatsCard
            title="Câu sai"
            value={wrongInStats}
            subtitle={wrongCount > 0 ? `${wrongCount} câu cần ôn` : 'Chưa có câu sai'}
            color="rose"
            icon={AlertCircle}
            onClick={() => onNavigate('wrong')}
          />
          <StatsCard
            title="Tỷ lệ chính xác"
            value={`${accuracy}%`}
            subtitle={answered > 0 ? `Điểm hệ 10: ${((correct / answered) * 10).toFixed(1)}/10` : 'Chưa có dữ liệu'}
            color="amber"
            icon={TrendingUp}
          />
        </div>
      </div>

      {/* Parts Breakdown for Active Subject */}
      {activeSubject?.parts && activeSubject.parts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className={`w-5 h-5 ${isMaNguonMo ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'}`} />
              <span>Cấu trúc đề thi: {activeSubject.name}</span>
            </h3>
            <button
              onClick={() => onNavigate('practice')}
              className={`text-xs font-bold hover:underline flex items-center gap-1 ${
                isMaNguonMo ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'
              }`}
            >
              <span>Vào học theo phần</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {activeSubject.parts.map((p, idx) => (
              <div
                key={p.id || idx}
                onClick={() => onNavigate('practice')}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                      isMaNguonMo
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}>
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {p.name}
                    </h4>
                  </div>
                  <span className="text-xs text-slate-400 font-mono ml-8 block mt-1">
                    {p.range}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feature Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          Chế độ học tập & Luyện thi
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          
          {/* Card: Solo Ôn Thi (HOT) */}
          <div 
            onClick={() => onNavigate('solo')}
            className="group p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-purple-500/10 dark:from-amber-950/30 dark:via-rose-950/30 dark:to-purple-950/30 border-2 border-rose-400/60 dark:border-rose-600/60 shadow-soft hover:shadow-soft-lg hover:border-rose-500 transition cursor-pointer flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md animate-pulse">
              HOT MỚI
            </div>

            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-pink-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-rose-500/25">
                <Swords className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-4 flex items-center gap-2">
                <span>Solo Ôn Thi 1vs1</span>
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Chọn 1 trong 2 đề (Mã nguồn mở hoặc Cloud), rút ngẫu nhiên 60 câu để các người chơi solo với nhau xem ai nhiều điểm hơn! Hỗ trợ 2 người cùng máy, chia lượt và solo vs AI.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-bold text-rose-600 dark:text-rose-400 group-hover:translate-x-1 transition-transform">
              <span>Vào đấu trường Solo ngay</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Ôn tập */}
          <div 
            onClick={() => onNavigate('practice')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-emerald-400 dark:hover:border-emerald-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-4">
                Chế độ Ôn tập
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Xem từng câu hỏi, kiểm tra đáp án ngay lập tức (Xanh nếu đúng, Đỏ nếu sai), xem ảnh minh họa chi tiết, giải thích và mẹo nhớ.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
              <span>Bắt đầu ôn tập ngay</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Thi thử trắc nghiệm */}
          <div 
            onClick={() => onNavigate('exam-config')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-violet-400 dark:hover:border-violet-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-4">
                Thi thử Trắc nghiệm
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Làm đề thi ngẫu nhiên (10, 20, 30, 50 câu hoặc toàn bộ {totalQuestions} câu), đồng hồ đếm ngược, không lộ đáp án trong lúc làm và chấm điểm tự động.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-violet-600 dark:text-violet-400 group-hover:translate-x-1 transition-transform">
              <span>Tạo đề thi mới</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Câu hỏi đã sai */}
          <div 
            onClick={() => onNavigate('wrong')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-rose-400 dark:hover:border-rose-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Xem câu đã sai
                </h4>
                {wrongCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300">
                    {wrongCount}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Tự động gom lại tất cả các câu bạn đã trả lời sai trong môn {activeSubject?.name} để bạn luyện lại cho đến khi thuộc lòng.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-rose-600 dark:text-rose-400 group-hover:translate-x-1 transition-transform">
              <span>Luyện lại câu sai</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Câu đã đánh dấu */}
          <div 
            onClick={() => onNavigate('bookmarks')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-amber-400 dark:hover:border-amber-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bookmark className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Câu đã đánh dấu
                </h4>
                {bookmarkCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300">
                    {bookmarkCount}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Xem lại danh sách các câu hỏi quan trọng hoặc câu có hình ảnh mà bạn đã đánh dấu bookmark trong quá trình học.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>Mở danh sách bookmark</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Tra cứu câu hỏi */}
          <div 
            onClick={() => onNavigate('search')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-teal-400 dark:hover:border-teal-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-4">
                Tra cứu & Lọc câu hỏi
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Tìm kiếm từ khóa tức thì (XAMPP, Moodle, GPL, phpMyAdmin, Copyleft, Cloud...) và lọc theo trạng thái câu hỏi.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform">
              <span>Tìm kiếm ngay</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {/* Card: Ngân hàng câu hỏi & Import */}
          <div 
            onClick={() => onNavigate('admin')}
            className="group p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:border-cyan-400 dark:hover:border-cyan-600 transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-4">
                Ngân hàng đề & Nhập liệu
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Quản lý ngân hàng câu hỏi môn {activeSubject?.name}, xuất file JSON hoặc nhập câu hỏi mới theo ý muốn.
              </p>
            </div>
            <div className="mt-5 flex items-center text-sm font-semibold text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
              <span>Quản lý câu hỏi</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
