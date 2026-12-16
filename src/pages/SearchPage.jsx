import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  X, 
  Bookmark, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';
import QuestionCard from '../components/QuestionCard';

export default function SearchPage({
  questions = [],
  practiceAnswers = {},
  wrongQuestionsMap = {},
  bookmarks = [],
  onToggleBookmark,
  onJumpToPractice
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'unanswered' | 'answered' | 'wrong' | 'bookmarked'
  const [expandedId, setExpandedId] = useState(null);

  // Gợi ý từ khóa hot
  const hotKeywords = ['vMotion', 'Storage', 'Azure', 'Google App Engine', 'PaaS', 'IaaS', 'VMware', 'Hyper-V'];

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      // Tìm kiếm theo từ khóa (trong nội dung câu hỏi hoặc đáp án hoặc mã số)
      const term = searchTerm.toLowerCase().trim();
      let matchesSearch = true;
      if (term) {
        const inQuestion = q.question.toLowerCase().includes(term);
        const inOptions = q.options.some(opt => opt.toLowerCase().includes(term));
        const inId = q.id.toString() === term || `câu ${q.id}`.includes(term);
        matchesSearch = inQuestion || inOptions || inId;
      }

      // Lọc theo trạng thái
      const isAnswered = !!practiceAnswers[q.id];
      const isWrong = !!wrongQuestionsMap[q.id];
      const isBookmarked = bookmarks.includes(q.id);

      if (filterType === 'unanswered') return matchesSearch && !isAnswered;
      if (filterType === 'answered') return matchesSearch && isAnswered;
      if (filterType === 'wrong') return matchesSearch && isWrong;
      if (filterType === 'bookmarked') return matchesSearch && isBookmarked;

      return matchesSearch;
    });
  }, [questions, searchTerm, filterType, practiceAnswers, wrongQuestionsMap, bookmarks]);

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
      
      {/* Header and Search input */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft space-y-5">
        
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Tra Cứu & Lọc Câu Hỏi
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Tìm kiếm từ khóa trong đề thi và lọc theo trạng thái làm bài trong thời gian thực.
          </p>
        </div>

        {/* Input Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Nhập từ khóa (VD: vMotion, Azure, GAE, PaaS, VMware, Storage)..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Hot Keywords */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs text-slate-400 font-medium mr-1">Gợi ý:</span>
          {hotKeywords.map((kw) => (
            <button
              key={kw}
              onClick={() => setSearchTerm(kw)}
              className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 transition"
            >
              {kw}
            </button>
          ))}
        </div>

        {/* Filter Pills */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              filterType === 'all'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tất cả ({questions.length})
          </button>

          <button
            onClick={() => setFilterType('unanswered')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              filterType === 'unanswered'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Chưa làm
          </button>

          <button
            onClick={() => setFilterType('answered')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              filterType === 'answered'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            Đã làm ({Object.keys(practiceAnswers).length})
          </button>

          <button
            onClick={() => setFilterType('wrong')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition text-rose-600 dark:text-rose-400 ${
              filterType === 'wrong'
                ? 'bg-rose-600 text-white shadow-sm !text-white'
                : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            Đã sai ({Object.keys(wrongQuestionsMap).length})
          </button>

          <button
            onClick={() => setFilterType('bookmarked')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition text-amber-600 dark:text-amber-400 ${
              filterType === 'bookmarked'
                ? 'bg-amber-500 text-white shadow-sm !text-white'
                : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            Đã đánh dấu ({bookmarks.length})
          </button>
        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1 font-medium">
        <span>Tìm thấy {filteredQuestions.length} câu hỏi phù hợp</span>
        {searchTerm && <span>Từ khóa: "{searchTerm}"</span>}
      </div>

      {/* Results List */}
      {filteredQuestions.length > 0 ? (
        <div className="space-y-3">
          {filteredQuestions.map((q, idx) => {
            const isExpanded = expandedId === q.id;
            const isBookmarked = bookmarks.includes(q.id);
            const ansData = practiceAnswers[q.id];

            return (
              <div 
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition"
              >
                <div 
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0">
                      #{q.id}
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {q.question}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs mt-1">
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          Đáp án đúng: {letters[q.correctAnswer]}
                        </span>
                        
                        {ansData && (
                          <span className={ansData.isCorrect ? 'text-emerald-600 font-medium' : 'text-rose-600 font-medium'}>
                            {ansData.isCorrect ? '✓ Đã đúng' : '✕ Đã sai'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(q.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-amber-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      title={isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu'}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToPractice(q.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      title="Ôn câu này ngay"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>

                    {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </div>
                </div>

                {/* Expanded full question view */}
                {isExpanded && (
                  <div className="border-t border-slate-100 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-800/30">
                    <QuestionCard
                      question={q}
                      currentIndex={idx}
                      totalQuestions={filteredQuestions.length}
                      mode="review"
                      userExamAnswer={q.correctAnswer}
                      isBookmarked={isBookmarked}
                      onToggleBookmark={onToggleBookmark}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Không tìm thấy câu hỏi nào
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Thử tìm kiếm với từ khóa khác hoặc xóa bộ lọc để xem danh sách toàn bộ câu hỏi.
          </p>
        </div>
      )}

    </div>
  );
}
