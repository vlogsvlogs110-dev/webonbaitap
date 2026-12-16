import React, { useState } from 'react';
import { 
  GraduationCap, 
  Clock, 
  Shuffle, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export default function ExamConfigPage({
  totalAvailableQuestions,
  onStartExam
}) {
  const [selectedCount, setSelectedCount] = useState(20);
  const [timeMode, setTimeMode] = useState('auto'); // 'auto' | 'custom' | 'unlimited'
  const [customMinutes, setCustomMinutes] = useState(20);

  // Danh sách các mức câu hỏi đề xuất
  const presetCounts = [
    { count: 10, label: '10 câu', desc: 'Thử sức nhanh ~ 8 phút' },
    { count: 20, label: '20 câu', desc: 'Đề tiêu chuẩn ~ 15 phút' },
    { count: 30, label: '30 câu', desc: 'Rèn luyện mở rộng ~ 25 phút' },
    { count: 50, label: '50 câu', desc: 'Đề tổng hợp nâng cao' },
    { count: totalAvailableQuestions, label: `Toàn bộ (${totalAvailableQuestions} câu)`, desc: 'Thử thách toàn diện ngân hàng đề' },
  ].filter((item, idx, arr) => {
    // Đảm bảo không hiển thị option lớn hơn tổng số câu có sẵn
    if (idx === arr.length - 1) return true;
    return item.count <= totalAvailableQuestions;
  });

  // Tính số phút dự kiến
  const getExamDurationMinutes = () => {
    if (timeMode === 'unlimited') return 0;
    if (timeMode === 'custom') return customMinutes;
    // Auto: 45 giây mỗi câu, làm tròn
    return Math.max(5, Math.round((selectedCount * 0.75)));
  };

  const handleStart = () => {
    const finalMinutes = getExamDurationMinutes();
    onStartExam({
      count: Math.min(selectedCount, totalAvailableQuestions),
      minutes: finalMinutes,
      isUnlimited: timeMode === 'unlimited'
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-pop">
      
      {/* Title & Introduction */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/25">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Thi Thử Trắc Nghiệm Online
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Hệ thống sẽ lấy ngẫu nhiên câu hỏi từ ngân hàng đề thi. Đáp án sẽ được ẩn trong suốt thời gian làm bài để phản ánh chính xác năng lực của bạn.
        </p>
      </div>

      {/* Configuration Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft-lg p-6 sm:p-8 space-y-8">
        
        {/* Step 1: Chọn số lượng câu hỏi */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
              1
            </span>
            <label className="text-base font-bold text-slate-900 dark:text-white">
              Chọn số lượng câu hỏi thi
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {presetCounts.map((preset) => {
              const isSelected = selectedCount === preset.count;
              return (
                <button
                  key={preset.count}
                  type="button"
                  onClick={() => setSelectedCount(preset.count)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {preset.label}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {preset.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Thời gian làm bài */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
              2
            </span>
            <label className="text-base font-bold text-slate-900 dark:text-white">
              Thời gian đếm ngược
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setTimeMode('auto')}
              className={`p-4 rounded-2xl border text-left transition ${
                timeMode === 'auto'
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Tiêu chuẩn ({Math.round(selectedCount * 0.75)} phút)</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Tự động tính ~45 giây / câu
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTimeMode('custom')}
              className={`p-4 rounded-2xl border text-left transition ${
                timeMode === 'custom'
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Tùy chỉnh phút</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Tự nhập thời lượng thi
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTimeMode('unlimited')}
              className={`p-4 rounded-2xl border text-left transition ${
                timeMode === 'unlimited'
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Không giới hạn</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Làm tự do, không đếm ngược
              </p>
            </button>
          </div>

          {timeMode === 'custom' && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center gap-4 animate-pop">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Nhập số phút làm bài:
              </span>
              <input
                type="number"
                min="1"
                max="180"
                value={customMinutes}
                onChange={(e) => setCustomMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-24 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-center focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span className="text-xs text-slate-500">phút</span>
            </div>
          )}
        </div>

        {/* Quy chế thi ngắn */}
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-300 text-xs sm:text-sm space-y-1.5">
          <div className="flex items-center gap-2 font-bold">
            <ShieldAlert className="w-4 h-4" />
            <span>Lưu ý khi làm bài thi:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
            <li>Không hiển thị đáp án đúng trong quá trình thi.</li>
            <li>Hết giờ hệ thống sẽ tự động thu bài và chấm điểm.</li>
            <li>Bạn có thể xem lại và thay đổi đáp án bất kỳ lúc nào trước khi nộp bài.</li>
          </ul>
        </div>

        {/* Submit button */}
        <button
          onClick={handleStart}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-base sm:text-lg shadow-xl shadow-indigo-500/20 active:scale-[0.99] transition flex items-center justify-center gap-2"
        >
          <Shuffle className="w-5 h-5" />
          <span>Bắt đầu làm bài thi ({selectedCount} câu)</span>
          <ArrowRight className="w-5 h-5 ml-1" />
        </button>

      </div>

    </div>
  );
}
