import React, { useState } from 'react';
import { 
  Database, 
  Upload, 
  Download, 
  Plus, 
  Edit3, 
  Trash2, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw,
  Eye,
  Save,
  X,
  FileCode
} from 'lucide-react';
import { parseQuestionsText, exportQuestionsToText, downloadFile } from '../utils/parser';
import ConfirmationModal from '../components/ConfirmationModal';

export default function AdminPage({
  questions = [],
  onUpdateQuestions,
  onResetToDefault
}) {
  const [activeTab, setActiveTab] = useState('import'); // 'import' | 'manual' | 'list'
  const [rawText, setRawText] = useState('');
  const [parseResult, setParseResult] = useState(null);
  const [importMode, setImportMode] = useState('append'); // 'append' | 'replace'
  const [notification, setNotification] = useState(null);

  // Manual Question Edit/Create state
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [questionToDelete, setQuestionToDelete] = useState(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  // Form state
  const [formId, setFormId] = useState('');
  const [formQuestion, setFormQuestion] = useState('');
  const [formOptions, setFormOptions] = useState(['', '', '', '']);
  const [formCorrectAnswer, setFormCorrectAnswer] = useState(0);
  const [formExplanation, setFormExplanation] = useState('');

  const letters = ['A', 'B', 'C', 'D'];

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Xử lý upload file .txt
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setRawText(content);
        const parsed = parseQuestionsText(content);
        setParseResult(parsed);
      }
    };
    reader.readAsText(file, 'UTF-8');
  };

  // Phân tích text khi người dùng nhấn nút hoặc paste
  const handleParseText = () => {
    const parsed = parseQuestionsText(rawText);
    setParseResult(parsed);
  };

  // Thực hiện import
  const handleApplyImport = () => {
    if (!parseResult || !parseResult.success || parseResult.questions.length === 0) {
      showNotification('Không có câu hỏi hợp lệ để import', 'error');
      return;
    }

    let updatedList;
    if (importMode === 'replace') {
      updatedList = parseResult.questions;
    } else {
      // Gộp: Cập nhật nếu trùng ID, thêm mới nếu chưa có
      const existingMap = new Map(questions.map(q => [q.id, q]));
      parseResult.questions.forEach(q => {
        existingMap.set(q.id, q);
      });
      updatedList = Array.from(existingMap.values()).sort((a, b) => a.id - b.id);
    }

    onUpdateQuestions(updatedList);
    showNotification(`Đã import thành công ${parseResult.questions.length} câu hỏi!`, 'success');
    setRawText('');
    setParseResult(null);
    setActiveTab('list');
  };

  // Xuất file JSON
  const handleExportJSON = () => {
    const jsonStr = JSON.stringify(questions, null, 2);
    downloadFile(jsonStr, `ngan-hang-cau-hoi-cloud-${new Date().toISOString().slice(0, 10)}.json`, 'application/json');
    showNotification('Đã tải xuống file JSON thành công!', 'success');
  };

  // Xuất file TXT
  const handleExportTXT = () => {
    const txtStr = exportQuestionsToText(questions);
    downloadFile(txtStr, `ngan-hang-cau-hoi-cloud-${new Date().toISOString().slice(0, 10)}.txt`, 'text/plain;charset=utf-8');
    showNotification('Đã tải xuống file TXT thành công!', 'success');
  };

  // Mở modal thêm câu mới
  const handleOpenAddModal = () => {
    const maxId = questions.reduce((max, q) => Math.max(max, q.id), 0);
    setFormId((maxId + 1).toString());
    setFormQuestion('');
    setFormOptions(['', '', '', '']);
    setFormCorrectAnswer(0);
    setFormExplanation('');
    setEditingQuestion(null);
    setIsEditModalOpen(true);
  };

  // Mở modal sửa câu
  const handleOpenEditModal = (q) => {
    setFormId(q.id.toString());
    setFormQuestion(q.question);
    setFormOptions([...q.options]);
    setFormCorrectAnswer(q.correctAnswer);
    setFormExplanation(q.explanation || '');
    setEditingQuestion(q);
    setIsEditModalOpen(true);
  };

  // Lưu câu hỏi (Thêm/Sửa)
  const handleSaveQuestion = (e) => {
    e.preventDefault();
    const idNum = parseInt(formId, 10);
    if (isNaN(idNum)) {
      showNotification('Mã câu hỏi (ID) phải là số nguyên', 'error');
      return;
    }
    if (!formQuestion.trim()) {
      showNotification('Vui lòng nhập nội dung câu hỏi', 'error');
      return;
    }
    if (formOptions.some(opt => !opt.trim())) {
      showNotification('Vui lòng điền đầy đủ cả 4 phương án đáp án', 'error');
      return;
    }

    const questionObj = {
      id: idNum,
      question: formQuestion.trim(),
      options: formOptions.map(o => o.trim()),
      correctAnswer: formCorrectAnswer,
      explanation: formExplanation.trim()
    };

    let updatedList;
    if (editingQuestion) {
      updatedList = questions.map(q => q.id === editingQuestion.id ? questionObj : q);
      showNotification(`Đã cập nhật câu hỏi #${idNum}`, 'success');
    } else {
      // Kiểm tra trùng ID
      if (questions.some(q => q.id === idNum)) {
        showNotification(`Mã câu hỏi #${idNum} đã tồn tại! Vui lòng chọn số khác.`, 'error');
        return;
      }
      updatedList = [...questions, questionObj].sort((a, b) => a.id - b.id);
      showNotification(`Đã thêm mới câu hỏi #${idNum}`, 'success');
    }

    onUpdateQuestions(updatedList);
    setIsEditModalOpen(false);
  };

  // Xóa câu hỏi
  const handleConfirmDelete = () => {
    if (!questionToDelete) return;
    const updatedList = questions.filter(q => q.id !== questionToDelete.id);
    onUpdateQuestions(updatedList);
    showNotification(`Đã xóa câu hỏi #${questionToDelete.id}`, 'success');
    setIsDeleteModalOpen(false);
    setQuestionToDelete(null);
  };

  // Reset về mặc định
  const handleConfirmReset = () => {
    onResetToDefault();
    setIsResetModalOpen(false);
    showNotification('Đã khôi phục ngân hàng câu hỏi gốc (42 câu) thành công!', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pop">
      
      {/* Header & Stats Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Database className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Quản Trị Ngân Hàng Câu Hỏi
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Đang có <strong className="text-indigo-600 dark:text-indigo-400">{questions.length}</strong> câu hỏi trong hệ thống
            </p>
          </div>
        </div>

        {/* Global Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
            title="Tải ngân hàng câu hỏi dạng file JSON"
          >
            <FileCode className="w-4 h-4 text-emerald-500" />
            <span>Xuất JSON</span>
          </button>

          <button
            onClick={handleExportTXT}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
            title="Tải ngân hàng câu hỏi dạng file TXT gốc"
          >
            <Download className="w-4 h-4 text-indigo-500" />
            <span>Xuất TXT</span>
          </button>

          <button
            onClick={() => setIsResetModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/40 transition"
            title="Khôi phục lại dữ liệu 42 câu ban đầu"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại gốc</span>
          </button>
        </div>

      </div>

      {/* Notifications */}
      {notification && (
        <div className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-semibold animate-pop ${
          notification.type === 'error'
            ? 'bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900'
            : 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <CheckCircle2 className="w-5 h-5 shrink-0" />}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('import')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition ${
            activeTab === 'import'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Nhập từ File .TXT / Văn bản</span>
        </button>

        <button
          onClick={() => setActiveTab('list')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition ${
            activeTab === 'list'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Danh sách câu hỏi ({questions.length})</span>
        </button>

        <button
          onClick={handleOpenAddModal}
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900 hover:bg-indigo-100 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm câu mới</span>
        </button>
      </div>

      {/* TAB 1: IMPORT FROM TXT */}
      {activeTab === 'import' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-soft space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Phân tích tự động file ngân hàng câu hỏi
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Định dạng: <code>Câu xxx: [Nội dung]</code> và <code>*C. [Đáp án đúng có dấu *]</code>
                </p>
              </div>

              {/* Upload file button */}
              <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm cursor-pointer transition shadow-md shadow-indigo-500/20">
                <Upload className="w-4 h-4" />
                <span>Tải lên file .TXT</span>
                <input 
                  type="file" 
                  accept=".txt" 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>
            </div>

            {/* Raw Text Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Hoặc dán nội dung văn bản ngân hàng câu hỏi vào đây:
              </label>
              <textarea
                rows={10}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder={`Câu 188: Storage vMotion trong vSphere để làm gì?
A. Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi.
B. Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime.
*C. Di chuyển động các máy ảo sang các phân vùng storage khác mà không có downtime.
D. Di chuyển nhanh chóng các máy ảo sang một hệ thống khác khi tắt máy.`}
                className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 text-slate-900 dark:text-white font-mono text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={handleParseText}
                disabled={!rawText.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-bold text-sm hover:bg-indigo-100 transition disabled:opacity-50"
              >
                <Eye className="w-4 h-4" />
                <span>Xem trước kết quả phân tích</span>
              </button>

              {parseResult && parseResult.success && (
                <div className="flex items-center gap-3">
                  <select
                    value={importMode}
                    onChange={(e) => setImportMode(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <option value="append">Gộp thêm vào ngân hàng hiện tại</option>
                    <option value="replace">Thay thế toàn bộ ngân hàng</option>
                  </select>

                  <button
                    onClick={handleApplyImport}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-500/20 transition active:scale-95"
                  >
                    <Save className="w-4 h-4" />
                    <span>Lưu & Import ({parseResult.questions.length} câu)</span>
                  </button>
                </div>
              )}
            </div>

            {/* Preview Section */}
            {parseResult && (
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-pop">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span>Xem trước: Tìm thấy {parseResult.questions.length} câu hỏi hợp lệ</span>
                  </h4>
                  {parseResult.errors.length > 0 && (
                    <span className="text-xs text-rose-500 font-semibold">
                      {parseResult.errors.length} cảnh báo phân tích
                    </span>
                  )}
                </div>

                {parseResult.errors.length > 0 && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-xs space-y-1">
                    {parseResult.errors.slice(0, 5).map((err, i) => (
                      <p key={i}>• {err}</p>
                    ))}
                  </div>
                )}

                <div className="max-h-96 overflow-y-auto space-y-2.5 pr-1">
                  {parseResult.questions.map((q, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                        <span>Câu #{q.id}: {q.question}</span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">
                          Đ/A: {letters[q.correctAnswer]}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-slate-600 dark:text-slate-300">
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx} className={oIdx === q.correctAnswer ? 'text-emerald-600 font-bold' : ''}>
                            {letters[oIdx]}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* TAB 2: QUESTIONS LIST MANAGEMENT */}
      {activeTab === 'list' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Danh Sách Câu Hỏi Trong Ngân Hàng ({questions.length})
            </h3>
            <button
              onClick={handleOpenAddModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm câu mới</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[600px] overflow-y-auto">
            {questions.map((q, idx) => (
              <div key={q.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-start justify-between gap-4 transition">
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold font-mono">
                      #{q.id}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {q.question}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 pl-1">
                    Đáp án đúng: <strong className="text-emerald-600 dark:text-emerald-400">{letters[q.correctAnswer]}. {q.options[q.correctAnswer]}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleOpenEditModal(q)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition"
                    title="Chỉnh sửa câu này"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setQuestionToDelete(q);
                      setIsDeleteModalOpen(true);
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition"
                    title="Xóa câu này"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDIT / CREATE QUESTION MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-pop">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 my-8">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingQuestion ? `Chỉnh Sửa Câu Hỏi #${editingQuestion.id}` : 'Thêm Câu Hỏi Mới'}
              </h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuestion} className="space-y-4">
              
              <div className="flex gap-4">
                <div className="w-32">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Mã số (ID)
                  </label>
                  <input
                    type="number"
                    value={formId}
                    onChange={(e) => setFormId(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nội dung câu hỏi
                  </label>
                  <input
                    type="text"
                    value={formQuestion}
                    onChange={(e) => setFormQuestion(e.target.value)}
                    required
                    placeholder="Nhập nội dung câu hỏi..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* 4 Options */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Các phương án trả lời (chọn nút tròn để đánh dấu ĐÁP ÁN ĐÚNG):
                </label>
                {formOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="correctOption"
                      checked={formCorrectAnswer === idx}
                      onChange={() => setFormCorrectAnswer(idx)}
                      className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      title="Chọn phương án này làm đáp án đúng"
                    />
                    <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center justify-center shrink-0">
                      {letters[idx]}
                    </span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const copy = [...formOptions];
                        copy[idx] = e.target.value;
                        setFormOptions(copy);
                      }}
                      required
                      placeholder={`Nội dung phương án ${letters[idx]}...`}
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                ))}
              </div>

              {/* Explanation */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Giải thích chi tiết (tùy chọn)
                </label>
                <textarea
                  rows={3}
                  value={formExplanation}
                  onChange={(e) => setFormExplanation(e.target.value)}
                  placeholder="Ghi chú kiến thức hoặc lý do tại sao đáp án này đúng..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Form buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20"
                >
                  Lưu câu hỏi
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Xóa câu hỏi này?"
        message={`Bạn có chắc muốn xóa câu hỏi #${questionToDelete?.id} "${questionToDelete?.question}" khỏi hệ thống không?`}
        confirmText="Xóa câu hỏi"
        confirmColor="rose"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setQuestionToDelete(null);
        }}
      />

      {/* RESET TO DEFAULT MODAL */}
      <ConfirmationModal
        isOpen={isResetModalOpen}
        title="Khôi phục lại dữ liệu gốc?"
        message="Hệ thống sẽ đặt lại toàn bộ ngân hàng câu hỏi về danh sách 42 câu Cloud Computing chuẩn ban đầu. Mọi câu hỏi thêm mới sẽ bị xóa bỏ."
        confirmText="Khôi phục gốc"
        confirmColor="amber"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      />

    </div>
  );
}
