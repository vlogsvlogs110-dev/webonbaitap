import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  X, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  Search, 
  Image as ImageIcon, 
  Bold, 
  Italic, 
  Underline as UnderlineIcon, 
  Strikethrough,
  Highlighter,
  Type,
  Heading1, 
  Heading2, 
  List, 
  ListOrdered, 
  Quote, 
  Code, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Layers, 
  Tag, 
  Upload, 
  Eye, 
  HelpCircle,
  FileText,
  Share2,
  RemoveFormatting
} from 'lucide-react';
import { 
  getKnowledgeArticles, 
  saveKnowledgeArticle, 
  deleteKnowledgeArticle,
  DEFAULT_KNOWLEDGE_ARTICLES 
} from '../utils/storage';
import { sound } from '../utils/sound';

export default function KnowledgeSidebar({
  activeSubject,
  currentUser
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [articles, setArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Editor Form State
  const [formTitle, setFormTitle] = useState('');
  const [formSubjectId, setFormSubjectId] = useState(() => activeSubject?.id || 'all');
  const [formTags, setFormTags] = useState('');
  const [editorTab, setEditorTab] = useState('write'); // 'write' | 'preview'
  const [toastMsg, setToastMsg] = useState(null);

  const fileInputRef = useRef(null);
  const editorRef = useRef(null);

  // Load articles
  const loadArticles = () => {
    const list = getKnowledgeArticles();
    setArticles(list);
    if (!selectedArticle && list.length > 0) {
      setSelectedArticle(list[0]);
    }
  };

  useEffect(() => {
    loadArticles();
  }, [activeSubject]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Mở soạn bài mới: Khởi tạo giao diện Word trực quan (KHÔNG lộ code HTML)
  const handleOpenNew = () => {
    sound.playClick();
    setSelectedArticle(null);
    setFormTitle('');
    setFormSubjectId(activeSubject?.id || 'all');
    setFormTags('');
    setIsEditing(true);
    setEditorTab('write');

    const defaultVisualHtml = `<h2>Kiến thức trọng tâm:</h2><p>Bấm vào đây để gõ nội dung tóm tắt kiến thức như Microsoft Word...</p><ul><li>Ý quan trọng số 1</li><li>Ý quan trọng số 2</li></ul><p></p>`;

    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.innerHTML = defaultVisualHtml;
        editorRef.current.focus();
      }
    }, 60);
  };

  // Mở chỉnh sửa bài cũ: Nạp nội dung trực quan vào Word editor
  const handleOpenEdit = (article) => {
    sound.playClick();
    setSelectedArticle(article);
    setFormTitle(article.title);
    setFormSubjectId(article.subjectId || 'all');
    setFormTags((article.tags || []).join(', '));
    setIsEditing(true);
    setEditorTab('write');

    const contentHtml = article.content || '<p></p>';
    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.innerHTML = contentHtml;
        editorRef.current.focus();
      }
    }, 60);
  };

  // Thực thi định dạng văn bản trực tiếp như Word (WYSIWYG - Không lộ code HTML)
  const execAction = (command, value = null) => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
    document.execCommand(command, false, value);
  };

  // Chèn phần tử (ảnh / HTML) vào vị trí con trỏ đang đứng
  const insertNodeAtCursor = (node) => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (editorRef.current && editorRef.current.contains(range.commonAncestorContainer)) {
        range.deleteContents();
        range.insertNode(node);
        range.setStartAfter(node);
        range.setEndAfter(node);
        sel.removeAllRanges();
        sel.addRange(range);
        return;
      }
    }
    if (editorRef.current) {
      editorRef.current.appendChild(node);
    }
  };

  // Đăng ảnh từ máy tính (Tự động nạp vào trang Word như ảnh thật)
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP)!');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Kích thước ảnh quá lớn! Vui lòng chọn ảnh dưới 5MB để tải nhanh.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const base64Data = loadEvent.target.result;
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'my-3 text-center';
      imgWrapper.contentEditable = 'false';

      const img = document.createElement('img');
      img.src = base64Data;
      img.className = 'max-w-full h-auto rounded-2xl mx-auto shadow-md border border-slate-200 dark:border-slate-700 block';
      img.alt = file.name;
      imgWrapper.appendChild(img);

      const caption = document.createElement('p');
      caption.className = 'text-xs text-slate-400 mt-1 italic';
      caption.innerText = `Hình ảnh: ${file.name}`;
      imgWrapper.appendChild(caption);

      insertNodeAtCursor(imgWrapper);
      sound.playClick();
      showToast('Đã chèn ảnh vào tài liệu thành công!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Xử lý dán ảnh trực tiếp từ Clipboard (Ctrl + V ảnh chụp màn hình)
  const handlePaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          const reader = new FileReader();
          reader.onload = (loadEvent) => {
            const base64Data = loadEvent.target.result;
            const imgWrapper = document.createElement('div');
            imgWrapper.className = 'my-3 text-center';
            imgWrapper.contentEditable = 'false';

            const img = document.createElement('img');
            img.src = base64Data;
            img.className = 'max-w-full h-auto rounded-2xl mx-auto shadow-md border border-slate-200 dark:border-slate-700 block';
            img.alt = 'Ảnh dán';
            imgWrapper.appendChild(img);

            insertNodeAtCursor(imgWrapper);
            showToast('Đã dán ảnh vào tài liệu! 🖼️');
          };
          reader.readAsDataURL(file);
          return;
        }
      }
    }
  };

  // Lưu bài viết
  const handleSave = () => {
    if (!formTitle.trim()) {
      alert('Vui lòng nhập tiêu đề cho bài học / kiến thức!');
      return;
    }

    const currentHtml = editorRef.current ? editorRef.current.innerHTML : '';
    if (!currentHtml.trim() || currentHtml === '<p></p>' || currentHtml === '<br>') {
      alert('Vui lòng nhập nội dung cho bài viết!');
      return;
    }

    const tagList = formTags.split(',').map(t => t.trim()).filter(Boolean);
    const authorName = currentUser?.displayName || currentUser?.username || 'Cộng đồng';
    const authorAvatar = currentUser?.avatar || '🦁';

    const articleData = {
      id: selectedArticle?.id,
      title: formTitle.trim(),
      subjectId: formSubjectId,
      content: currentHtml,
      tags: tagList,
      author: selectedArticle?.author || authorName,
      avatar: selectedArticle?.avatar || authorAvatar
    };

    const updated = saveKnowledgeArticle(articleData);
    setArticles(updated);
    const saved = updated.find(a => a.title === formTitle.trim()) || updated[0];
    setSelectedArticle(saved);
    setIsEditing(false);
    sound.playStreak();
    showToast('Đã lưu bài học kiến thức thành công! 📚');
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Bạn có chắc muốn xóa bài kiến thức "${title}" không?`)) {
      const updated = deleteKnowledgeArticle(id);
      setArticles(updated);
      setSelectedArticle(updated.length > 0 ? updated[0] : null);
      setIsEditing(false);
      showToast('Đã xóa bài kiến thức.');
    }
  };

  const filteredArticles = articles.filter(a => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !searchQuery || 
      a.title.toLowerCase().includes(q) || 
      (a.tags && a.tags.some(t => t.toLowerCase().includes(q))) ||
      (a.content && a.content.toLowerCase().includes(q));
    
    return matchSearch;
  });

  return (
    <>
      {/* NÚT THU VÀO CẤT ĐI (FLOATING DOCK TRIGGER Ở MÉP PHẢI MÀN HÌNH) */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            sound.playClick();
          }}
          className="fixed right-0 top-[55%] -translate-y-1/2 z-30 bg-gradient-to-b from-indigo-600 to-purple-600 text-white shadow-2xl rounded-l-2xl py-3 px-2 sm:px-2.5 flex flex-col items-center gap-1.5 hover:translate-x-[-4px] active:scale-95 transition-all group border-l border-t border-b border-indigo-400/40"
          title="Mở Sổ tay Kiến thức tổng hợp (kiểu Word - có thể thu vào cất đi)"
        >
          <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold [writing-mode:vertical-rl] tracking-wider uppercase py-1">
            Sổ Tay Kiến Thức
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
        </button>
      )}

      {/* SIDEBAR NẰM NGAY BÊN CẠNH (SLIDE-IN DRAWER CÓ THỂ THU VÀO CẤT ĐI) */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[580px] md:w-[680px] lg:w-[740px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col transition-all duration-300 animate-slide-left">
          
          {/* Top Header */}
          <div className="px-5 py-3.5 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="p-2 rounded-xl bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-black text-sm sm:text-base text-white truncate flex items-center gap-1.5">
                  <span>Sổ Tay Kiến Thức Ôn Thi</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    Word Editor
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400 truncate">
                  Tổng hợp lý thuyết & mẹo thi • Mọi người có thể đóng góp & tải ảnh lên
                </p>
              </div>
            </div>

            {/* Nút Thu Vào / Cất Đi */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  setIsOpen(false);
                  sound.playClick();
                }}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition text-xs font-bold flex items-center gap-1 border border-slate-700"
                title="Thu vào cất đi để không che khuất màn hình"
              >
                <span>Thu vào</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Action & Search Bar */}
          <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiến thức, định nghĩa, mẹo..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={handleOpenNew}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition flex items-center gap-1.5 shrink-0 shadow-sm shadow-indigo-500/20 active:scale-95"
              title="Thêm bài học kiến thức mới"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm kiến thức</span>
            </button>
          </div>

          {/* Main Layout: 2 Columns */}
          <div className="flex-1 flex min-h-0 divide-x divide-slate-200 dark:divide-slate-800">
            
            {/* Left Column: Articles Index List */}
            <div className="w-44 sm:w-56 shrink-0 bg-slate-50/70 dark:bg-slate-950/40 overflow-y-auto p-2.5 space-y-1.5">
              <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Chủ đề ({filteredArticles.length})</span>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400 space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                  <p>Chưa có bài viết phù hợp</p>
                </div>
              ) : (
                filteredArticles.map(art => {
                  const isSelected = selectedArticle?.id === art.id;
                  return (
                    <div
                      key={art.id}
                      onClick={() => {
                        setSelectedArticle(art);
                        setIsEditing(false);
                      }}
                      className={`p-2.5 rounded-xl cursor-pointer transition text-left space-y-1 border ${
                        isSelected 
                          ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-600/50 shadow-sm' 
                          : 'bg-white dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <h4 className={`text-xs font-bold line-clamp-2 leading-snug ${
                        isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-200'
                      }`}>
                        {art.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="truncate">{art.author || 'Cộng đồng'}</span>
                        {art.tags && art.tags.length > 0 && (
                          <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-medium">
                            {art.tags[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Column: Viewer or Word-like Editor */}
            <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-slate-900 overflow-y-auto">
              {isEditing ? (
                /* --- WORD-LIKE WYSIWYG EDITOR (KHÔNG LỘ CODE HTML) --- */
                <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-3">
                  
                  {/* Editor Top Bar */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                        <Edit3 className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {selectedArticle ? 'Chỉnh sửa tài liệu' : 'Soạn thảo kiến thức mới (Kiểu Word)'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-3 py-1.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition"
                      >
                        Hủy
                      </button>

                      <button
                        type="button"
                        onClick={handleSave}
                        className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-md shadow-indigo-500/20 active:scale-95"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Lưu lại</span>
                      </button>
                    </div>
                  </div>

                  {/* Title & Tags Input */}
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="Tiêu đề bài học / chuyên đề kiến thức (ví dụ: Tổng hợp kiến thức Docker & K8s)..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={formTags}
                        onChange={(e) => setFormTags(e.target.value)}
                        placeholder="Tags phân loại (cách nhau bởi dấu phẩy, ví dụ: Docker, Lệnh CLI, Mẹo thi)..."
                        className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Word-like Visual Formatting Toolbar (Thao tác trực tiếp không lộ code) */}
                  <div className="flex items-center flex-wrap gap-1 p-2 rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 shadow-sm sticky top-0 z-10 backdrop-blur-md">
                    
                    <button
                      type="button"
                      onClick={() => execAction('bold')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="In đậm (Bold)"
                    >
                      <Bold className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('italic')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="In nghiêng (Italic)"
                    >
                      <Italic className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('underline')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Gạch chân (Underline)"
                    >
                      <UnderlineIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('strikeThrough')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Gạch ngang chữ (Strikethrough)"
                    >
                      <Strikethrough className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('hiliteColor', '#fef08a')}
                      className="p-1.5 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-950/60 text-amber-600 dark:text-amber-400 transition"
                      title="Bút dạ quang (Tô vàng kiến thức trọng tâm)"
                    >
                      <Highlighter className="w-4 h-4" />
                    </button>

                    <div className="w-[1px] h-5 bg-slate-300 dark:bg-slate-600 mx-1" />

                    <button
                      type="button"
                      onClick={() => execAction('formatBlock', '<h1>')}
                      className="px-2 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 font-bold text-xs transition"
                      title="Tiêu đề mục lớn (H1)"
                    >
                      H1
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('formatBlock', '<h2>')}
                      className="px-2 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 font-bold text-xs transition"
                      title="Tiêu đề mục vừa (H2)"
                    >
                      H2
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('formatBlock', '<p>')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Đoạn văn bản thường (Normal text)"
                    >
                      <Type className="w-4 h-4" />
                    </button>

                    <div className="w-[1px] h-5 bg-slate-300 dark:bg-slate-600 mx-1" />

                    <button
                      type="button"
                      onClick={() => execAction('insertUnorderedList')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Danh sách dấu chấm tròn (Bullet List)"
                    >
                      <List className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('insertOrderedList')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Danh sách đánh số thứ tự (1, 2, 3...)"
                    >
                      <ListOrdered className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('formatBlock', '<blockquote>')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 transition"
                      title="Khối trích dẫn / Lưu ý quan trọng"
                    >
                      <Quote className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => execAction('removeFormat')}
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 hover:text-rose-600 transition"
                      title="Xóa định dạng"
                    >
                      <RemoveFormatting className="w-4 h-4" />
                    </button>

                    <div className="w-[1px] h-5 bg-slate-300 dark:bg-slate-600 mx-1" />

                    {/* ĐĂNG ẢNH LÊN KIỂU WORD */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-xl bg-indigo-600/10 hover:bg-indigo-600 text-indigo-600 hover:text-white dark:bg-indigo-900/40 dark:text-indigo-300 text-xs font-bold transition flex items-center gap-1.5 border border-indigo-500/20"
                      title="Tải ảnh từ máy tính chèn vào tài liệu"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Đăng ảnh lên</span>
                    </button>

                    <div className="ml-auto hidden sm:flex items-center gap-1 text-[11px] text-slate-400">
                      <span>Mẹo dán ảnh: <strong>Ctrl + V</strong></span>
                    </div>
                  </div>

                  {/* WYSIWYG Editable Document Page (Giao diện trang tài liệu như Word thật - KHÔNG CODE) */}
                  <div className="flex-1 flex flex-col min-h-[360px]">
                    <div
                      ref={editorRef}
                      contentEditable
                      suppressContentEditableWarning
                      onPaste={handlePaste}
                      className="w-full flex-1 min-h-[380px] p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 overflow-y-auto prose dark:prose-invert max-w-none shadow-inner"
                      style={{ outline: 'none' }}
                    />
                    <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
                      <span>💡 Bạn gõ và định dạng trực tiếp như Word. Bấm <strong>In đậm (B)</strong>, <strong>Tiêu đề (H1, H2)</strong> hoặc <strong>Đăng ảnh lên</strong>.</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Tự động định dạng ✓</span>
                    </p>
                  </div>

                </div>
              ) : selectedArticle ? (
                /* --- ARTICLE VIEWER --- */
                <div className="p-5 sm:p-6 space-y-5">
                  
                  {/* Article Header */}
                  <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{selectedArticle.avatar || '👑'}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {selectedArticle.author || 'Tài liệu môn học'}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {new Date(selectedArticle.createdAt || Date.now()).toLocaleDateString('vi-VN')}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(selectedArticle)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-bold transition flex items-center gap-1 border border-slate-200 dark:border-slate-700"
                          title="Sửa bài này"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Chỉnh sửa</span>
                        </button>
                        <button
                          onClick={() => handleDelete(selectedArticle.id, selectedArticle.title)}
                          className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
                          title="Xóa bài này"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                      {selectedArticle.title}
                    </h2>

                    {selectedArticle.tags && selectedArticle.tags.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {selectedArticle.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Article HTML Content */}
                  <div 
                    className="prose dark:prose-invert max-w-none text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-3"
                    dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                  />

                </div>
              ) : (
                <div className="py-20 text-center space-y-3 p-6">
                  <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                    Chọn một bài học từ danh sách hoặc bấm "Thêm kiến thức" để bắt đầu!
                  </h4>
                </div>
              )}
            </div>

          </div>

          {/* Toast feedback */}
          {toastMsg && (
            <div className="absolute bottom-5 left-5 right-5 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 p-3 rounded-2xl shadow-2xl text-xs font-bold text-center border border-slate-700 animate-pop">
              {toastMsg}
            </div>
          )}

        </div>
      )}
    </>
  );
}
