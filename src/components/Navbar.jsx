import React, { useState, useRef, useEffect } from 'react';
import { 
  Cloud, 
  Terminal,
  BookOpen, 
  GraduationCap, 
  AlertCircle, 
  Bookmark, 
  History, 
  Search, 
  Database, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Menu, 
  X,
  RotateCcw,
  ChevronDown,
  Check,
  MoreHorizontal,
  Swords,
  Bell,
  User,
  LogIn,
  LogOut,
  Zap,
  ShieldCheck,
  Gamepad2,
  Cpu,
  Smartphone
} from 'lucide-react';
import SoundModal from './SoundModal';
import { createGuestUser, logout } from '../utils/auth';

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  darkMode, 
  toggleDarkMode, 
  soundEnabled, 
  toggleSound,
  wrongCount = 0,
  bookmarkCount = 0,
  onOpenResetModal,
  activeSubject,
  subjects = [],
  onSelectSubject,
  onOpenUpdateModal,
  hasUnseenUpdate = false,
  currentUser = null,
  onOpenAuthModal
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSoundModalOpen, setIsSoundModalOpen] = useState(false);
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const subjectDropdownRef = useRef(null);
  const moreMenuRef = useRef(null);
  const userMenuRef = useRef(null);

  const isMaNguonMo = activeSubject?.id === 'ma-nguon-mo';
  const isDataMining = activeSubject?.id === 'data-mining';
  const isParallel = activeSubject?.id === 'giai-thuat-song-song';
  const isJavaMobile = activeSubject?.id === 'cong-nghe-java-di-dong';
  const renderSubjectIcon = (id, className = 'w-4 h-4') => {
    if (id === 'cong-nghe-java-di-dong') return <Smartphone className={className} />;
    if (id === 'data-mining') return <Database className={className} />;
    if (id === 'giai-thuat-song-song') return <Cpu className={className} />;
    if (id === 'ma-nguon-mo') return <Terminal className={className} />;
    return <Cloud className={className} />;
  };

  // Close dropdowns when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event) {
      if (subjectDropdownRef.current && !subjectDropdownRef.current.contains(event.target)) {
        setIsSubjectDropdownOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
        setIsMoreMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsSubjectDropdownOpen(false);
        setIsMoreMenuOpen(false);
        setIsUserMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Primary navigation items (always visible on desktop)
  const primaryNavItems = [
    { id: 'home', label: 'Trang chủ', icon: isMaNguonMo ? Terminal : Cloud },
    { 
      id: 'solo', 
      label: 'Solo 1vs1', 
      icon: Swords, 
      badge: 'HOT', 
      badgeColor: 'bg-rose-500' 
    },
    { 
      id: 'boardgames', 
      label: 'Board Game', 
      icon: Gamepad2, 
      badge: 'MỚI', 
      badgeColor: 'bg-emerald-500' 
    },
    { id: 'practice', label: 'Ôn tập', icon: BookOpen },
    { id: 'exam-config', label: 'Thi thử', icon: GraduationCap },
    { 
      id: 'wrong', 
      label: 'Câu sai', 
      icon: AlertCircle, 
      badge: wrongCount > 0 ? wrongCount : null,
      badgeColor: 'bg-rose-500' 
    },
    { 
      id: 'bookmarks', 
      label: 'Đánh dấu', 
      icon: Bookmark, 
      badge: bookmarkCount > 0 ? bookmarkCount : null,
      badgeColor: 'bg-amber-500' 
    },
    { id: 'search', label: 'Tra cứu', icon: Search },
  ];

  // Secondary navigation items (in "Thêm" dropdown on desktop, full list on mobile)
  const secondaryNavItems = [
    { id: 'history', label: 'Lịch sử thi', icon: History },
    { id: 'admin', label: 'Ngân hàng đề', icon: Database },
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className="sticky top-0 z-40 w-full bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80"
      style={{ transform: 'translateZ(0)' }}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* Left section: Logo & Subject Dropdown */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 group text-left focus:outline-none shrink-0"
            >
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform ${
                isJavaMobile
                  ? 'bg-violet-600 shadow-violet-600/20'
                  : isDataMining
                  ? 'bg-amber-600 shadow-amber-600/20'
                  : isParallel
                  ? 'bg-cyan-600 shadow-cyan-600/20'
                  : isMaNguonMo
                  ? 'bg-emerald-600 shadow-emerald-600/20'
                  : 'bg-blue-600 shadow-blue-600/20'
              }`}>
                {renderSubjectIcon(activeSubject?.id, 'w-5 h-5')}
              </div>
              <div className="hidden xs:block">
                <div className={`text-xs sm:text-sm font-extrabold tracking-tight leading-none ${
                  isJavaMobile
                    ? 'text-violet-600 dark:text-violet-400'
                    : isDataMining
                    ? 'text-amber-600 dark:text-amber-400'
                    : isParallel
                    ? 'text-cyan-600 dark:text-cyan-400'
                    : isMaNguonMo
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-indigo-600 dark:text-indigo-400'
                }`}>
                  {isJavaMobile ? 'JAVA DI ĐỘNG' : isDataMining ? 'DATA MINING' : isParallel ? 'GIẢI THUẬT SONG SONG' : isMaNguonMo ? 'MÃ NGUỒN MỞ' : 'CLOUD QUIZ'}
                </div>
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 tracking-wider">
                  {isJavaMobile ? '328 CÂU CHUẨN' : isDataMining ? '286 CÂU CÓ ẢNH' : isParallel ? '228 CÂU CÓ ẢNH' : isMaNguonMo ? '272 CÂU CÓ ẢNH' : '228 CÂU CHUẨN'}
                </span>
              </div>
            </button>

            {/* Subject Selector Dropdown (Compact, Never Overlaps!) */}
            {subjects && subjects.length > 1 && (
              <div className="relative shrink-0" ref={subjectDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsSubjectDropdownOpen(!isSubjectDropdownOpen)}
                  aria-expanded={isSubjectDropdownOpen}
                  aria-haspopup="menu"
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-sm cursor-pointer ${
                    isJavaMobile
                      ? 'bg-violet-50 dark:bg-violet-950/60 border-violet-300 dark:border-violet-800 text-violet-800 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/60'
                      : isDataMining
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60'
                      : isParallel
                      ? 'bg-cyan-50 dark:bg-cyan-950/60 border-cyan-300 dark:border-cyan-800 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/60'
                      : isMaNguonMo
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                      : 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
                  }`}
                  title="Nhấn để đổi môn học"
                >
                  <span className="shrink-0">{renderSubjectIcon(activeSubject?.id, 'w-3.5 h-3.5')}</span>
                  <span className="max-w-[100px] sm:max-w-none truncate">{activeSubject?.shortName}</span>
                  <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-white/60 dark:bg-black/30 opacity-90">
                    {activeSubject?.totalQuestions}c
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${isSubjectDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isSubjectDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-1.5 z-50 animate-pop">
                    <div className="px-2.5 py-1.5 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      Chọn môn học ôn thi:
                    </div>
                    {subjects.map((sub) => {
                      const isSubActive = sub.id === activeSubject?.id;
                      const isMnm = sub.id === 'ma-nguon-mo';
                      const isDm = sub.id === 'data-mining';
                      const isPar = sub.id === 'giai-thuat-song-song';
                      const isJm = sub.id === 'cong-nghe-java-di-dong';
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            if (onSelectSubject) onSelectSubject(sub.id);
                            setIsSubjectDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs font-semibold transition ${
                            isSubActive
                              ? isJm
                                ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                                : isDm
                                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                                : isPar
                                ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300'
                                : isMnm 
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' 
                                : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="shrink-0 text-slate-600 dark:text-slate-300">{renderSubjectIcon(sub.id, 'w-4 h-4')}</span>
                            <div>
                              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <span>{sub.name}</span>
                                {isJm && (
                                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300 font-bold">
                                    Mới
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 font-normal">
                                {sub.badge}
                              </div>
                            </div>
                          </div>
                          {isSubActive && (
                            <Check className={`w-4 h-4 shrink-0 ${isMnm ? 'text-emerald-600' : 'text-indigo-600'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 min-w-0">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center gap-1 2xl:gap-1.5 px-2 2xl:px-2.5 py-1.5 rounded-xl text-xs 2xl:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? isJavaMobile
                        ? 'text-violet-800 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/70 shadow-sm border border-violet-200/70 dark:border-violet-800/60'
                        : isDataMining
                        ? 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 shadow-sm border border-amber-200/70 dark:border-amber-800/60'
                        : isParallel
                        ? 'text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/70 shadow-sm border border-cyan-200/70 dark:border-cyan-800/60'
                        : isMaNguonMo
                        ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 shadow-sm border border-emerald-200/60 dark:border-emerald-800/60'
                        : 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 shadow-sm border border-indigo-200/60 dark:border-indigo-800/60'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] text-white font-bold px-1.5 py-0.2 rounded-full ${item.badgeColor} ml-0.5 tabular-nums shrink-0`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* "Thêm" Dropdown for History & Admin on Desktop */}
            <div className="relative shrink-0" ref={moreMenuRef}>
              <button
                type="button"
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs 2xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  ['history', 'admin'].includes(currentPage)
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
                title="Các tính năng khác"
              >
                <span>Khác</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMoreMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-1.5 z-50 animate-pop">
                  {secondaryNavItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-slate-400" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right section: Quick Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* User Account Chip */}
            <div className="relative shrink-0" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-1.5 py-1 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 transition shadow-sm text-xs font-bold"
                title="Tài khoản người dùng"
              >
                <span className="text-base">{currentUser?.avatar || '🦁'}</span>
                <span className="hidden md:inline max-w-[72px] truncate text-slate-800 dark:text-slate-200">
                  {currentUser?.displayName || 'Khách'}
                </span>
                <span className={`hidden 2xl:inline-block text-[9px] px-1.5 py-0.2 rounded-full font-black uppercase ${
                  currentUser?.isGuest 
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300' 
                    : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                }`}>
                  {currentUser?.isGuest ? 'Khách' : 'VIP'}
                </span>
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-pop space-y-2">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{currentUser?.avatar || '🦁'}</span>
                      <div className="min-w-0 flex-1">
                        <div className="font-black text-sm text-slate-900 dark:text-white truncate">
                          {currentUser?.displayName || 'Khách'}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          @{currentUser?.username || 'guest'} • {currentUser?.isGuest ? 'Tài khoản khách' : 'Thành viên'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        if (onOpenAuthModal) onOpenAuthModal();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      <LogIn className="w-4 h-4 text-indigo-500" />
                      <span>{currentUser?.isGuest ? 'Đăng nhập / Đăng ký' : 'Đổi tài khoản khác'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        createGuestUser();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/60 transition"
                    >
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span>Tạo tài khoản khách mới</span>
                    </button>

                    {!currentUser?.isGuest && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Đăng xuất</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Update Notification Bell */}
            <button
              onClick={onOpenUpdateModal}
              title="Thông báo cập nhật mới"
              className="relative p-1.5 text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Thông báo cập nhật"
            >
              <Bell className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {hasUnseenUpdate && (
                <span className="absolute top-1 right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
              )}
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => setIsSoundModalOpen(true)}
              title={soundEnabled ? 'Cài đặt âm thanh (Đang bật)' : 'Cài đặt âm thanh (Đang tắt)'}
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Cài đặt Âm thanh"
            >
              {soundEnabled ? (
                <Volume2 className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${isMaNguonMo ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'}`} />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-slate-400" />
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              title={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-amber-400" /> : <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-slate-600" />}
            </button>

            {/* Quick Reset Button */}
            <button
              onClick={onOpenResetModal}
              title="Làm lại từ đầu môn này"
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              aria-label="Làm lại từ đầu"
            >
              <RotateCcw className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-pop">
          
          {/* Mobile User Profile Section */}
          <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-2xl">{currentUser?.avatar || '🦁'}</span>
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                  {currentUser?.displayName || 'Khách'}
                </div>
                <div className="text-[10px] text-slate-500 truncate">
                  {currentUser?.isGuest ? 'Tài khoản khách' : `@${currentUser?.username}`}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAuthModal) onOpenAuthModal();
                }}
                className="px-2.5 py-1 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
              >
                {currentUser?.isGuest ? 'Đăng nhập' : 'Tài khoản'}
              </button>
              <button
                type="button"
                onClick={() => {
                  createGuestUser();
                  setMobileMenuOpen(false);
                }}
                className="px-2 py-1 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                title="Tạo khách mới"
              >
                Khách
              </button>
            </div>
          </div>

          {/* Mobile Subject Switcher */}
          {subjects && subjects.length > 1 && (
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
                Chọn môn học ôn thi:
              </div>
              <div className="grid grid-cols-2 gap-2">
                {subjects.map((sub) => {
                  const isSubActive = sub.id === activeSubject?.id;
                  const isMnm = sub.id === 'ma-nguon-mo';
                  const isDm = sub.id === 'data-mining';
                  const isPar = sub.id === 'giai-thuat-song-song';
                  const isJm = sub.id === 'cong-nghe-java-di-dong';
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        if (onSelectSubject) onSelectSubject(sub.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-all border ${
                        isSubActive
                          ? isJm
                            ? 'bg-violet-600 border-violet-500 text-white shadow-md'
                            : isDm
                            ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                            : isPar
                            ? 'bg-cyan-600 border-cyan-500 text-white shadow-md'
                            : isMnm
                            ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                            : 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                          : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="shrink-0">{renderSubjectIcon(sub.id, 'w-3.5 h-3.5')}</span>
                        <span className="truncate">{sub.shortName}</span>
                      </div>
                      <span className="text-[10px] opacity-80 font-mono ml-1">({sub.totalQuestions})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Mobile Nav Links */}
          <div className="space-y-1">
            {[...primaryNavItems, ...secondaryNavItems].map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? isMaNguonMo
                        ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 font-bold border border-emerald-200/60 dark:border-emerald-800/60'
                        : 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 font-bold border border-indigo-200/60 dark:border-indigo-800/60'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isMaNguonMo ? 'text-emerald-500' : 'text-indigo-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-xs text-white font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Update Notification & Quick Reset in Mobile Drawer */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenUpdateModal) onOpenUpdateModal();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/60 transition"
            >
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <span>Xem cập nhật mới (v2.2.0)</span>
              </div>
              {hasUnseenUpdate && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-white animate-pulse">
                  MỚI
                </span>
              )}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenResetModal) onOpenResetModal();
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Làm lại từ đầu môn này</span>
            </button>
          </div>
        </div>
      )}

      {/* Sound Settings Modal */}
      <SoundModal
        isOpen={isSoundModalOpen}
        onClose={() => setIsSoundModalOpen(false)}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
      />
    </header>
  );
}
