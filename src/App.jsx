import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PracticePage from './pages/PracticePage';
import ExamConfigPage from './pages/ExamConfigPage';
import ExamPage from './pages/ExamPage';
import ExamResultPage from './pages/ExamResultPage';
import WrongQuestionsPage from './pages/WrongQuestionsPage';
import BookmarksPage from './pages/BookmarksPage';
import HistoryPage from './pages/HistoryPage';
import SearchPage from './pages/SearchPage';
import AdminPage from './pages/AdminPage';
import SoloBattlePage from './pages/SoloBattlePage';
import BoardGamesPage from './pages/BoardGamesPage';
import ResetModal from './components/ResetModal';
import UpdateNotificationModal from './components/UpdateNotificationModal';
import AuthModal from './components/AuthModal';
import GameInviteModal from './components/GameInviteModal';
import SocialHubDrawer from './components/SocialHubDrawer';
import { getCurrentUser, onAuthChange } from './utils/auth';
import { hasUnseenUpdate } from './utils/version';
import { socialManager } from './utils/social';
import { CheckCircle2 } from 'lucide-react';

import { SUBJECTS, getSubjectById } from './data/subjects';

import {
  getActiveSubjectId,
  saveActiveSubjectId,
  getStoredQuestions,
  saveStoredQuestions,
  resetStoredQuestions,
  getBookmarks,
  toggleBookmark as storageToggleBookmark,
  getWrongQuestions,
  clearAllWrongQuestions,
  getPracticeAnswers,
  savePracticeAnswer,
  resetPracticeAnswers,
  resetAllAppData,
  getExamHistory,
  saveExamResult,
  clearExamHistory,
  getSettings,
  saveSettings,
  getStoredTheme,
  saveStoredTheme
} from './utils/storage';

export default function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState('home');

  // Active Subject State
  const [activeSubjectId, setActiveSubjectId] = useState(getActiveSubjectId);
  const activeSubject = getSubjectById(activeSubjectId);

  // Application Data States (scoped to activeSubjectId)
  const [questions, setQuestions] = useState(() => getStoredQuestions(activeSubjectId) || []);
  const [practiceAnswers, setPracticeAnswers] = useState(() => getPracticeAnswers(activeSubjectId) || {});
  const [wrongQuestionsMap, setWrongQuestionsMap] = useState(() => getWrongQuestions(activeSubjectId) || {});
  const [bookmarks, setBookmarks] = useState(() => getBookmarks(activeSubjectId) || []);
  const [examHistory, setExamHistory] = useState(() => getExamHistory(activeSubjectId) || []);

  // Settings State
  const [settings, setSettingsState] = useState(() => getSettings() || { sound: true, autoNext: false });
  const [darkMode, setDarkMode] = useState(() => getStoredTheme() === 'dark');

  // Active Exam state
  const [activeExamConfig, setActiveExamConfig] = useState(null);
  const [activeExamResult, setActiveExamResult] = useState(null);

  // Reset confirmation modal & notifications
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);

  // User Auth State
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const unsubAuth = onAuthChange((user) => {
      setCurrentUser(user);
    });
    return unsubAuth;
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Sync Dark Mode with document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      saveStoredTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      saveStoredTheme('light');
    }
  }, [darkMode]);

  // Update notification modal
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [hasUnseenVersion, setHasUnseenVersion] = useState(false);

  useEffect(() => {
    if (hasUnseenUpdate()) {
      setIsUpdateModalOpen(true);
      setHasUnseenVersion(true);
    }
  }, []);

  const [initialRoomCode, setInitialRoomCode] = useState(null);
  const [currentOnlineRoomCode, setCurrentOnlineRoomCode] = useState(null);
  const [activeInvite, setActiveInvite] = useState(null);

  // Initialize Real-time Social Presence & Invite Listener
  useEffect(() => {
    if (currentUser) {
      socialManager.init(currentUser);
    }
    const unsubInvite = socialManager.on('invite_received', (invite) => {
      setActiveInvite(invite);
    });
    const unsubInviteResp = socialManager.on('invite_response', (resp) => {
      if (resp.accepted) {
        showToast(`${resp.responder?.name || 'Bạn bè'} đã đồng ý lời mời vào phòng #${resp.roomCode}! 🎉`);
      } else {
        showToast(`${resp.responder?.name || 'Bạn bè'} đã từ chối lời mời vào phòng #${resp.roomCode}.`);
      }
    });

    return () => {
      unsubInvite();
      unsubInviteResp();
    };
  }, [currentUser]);

  const handleAcceptInvite = (invite) => {
    socialManager.respondInvite(invite, true);
    setActiveInvite(null);
    setInitialRoomCode(invite.roomCode);
    setCurrentPage('solo');
    showToast(`Đã nhận lời mời! Đang vào phòng #${invite.roomCode}... ⚔️`);
  };

  const handleDeclineInvite = (invite) => {
    socialManager.respondInvite(invite, false);
    setActiveInvite(null);
  };

  // Check URL on mount for ?solo=... challenge, ?room=... online room, or #solo navigation
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const soloCode = searchParams.get('solo');
      const roomCode = searchParams.get('room');
      if (roomCode) {
        setInitialRoomCode(roomCode);
        setCurrentPage('solo');
      } else if (soloCode || window.location.hash.includes('solo')) {
        setCurrentPage('solo');
      }
    } catch (e) {}
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const toggleSound = () => {
    const updated = { ...settings, sound: !settings.sound };
    setSettingsState(updated);
    saveSettings(updated);
  };

  // --- SWITCH SUBJECT ---
  const handleSelectSubject = (newSubjectId) => {
    if (newSubjectId === activeSubjectId) return;
    saveActiveSubjectId(newSubjectId);
    setActiveSubjectId(newSubjectId);

    // Load data for the new subject
    setQuestions(getStoredQuestions(newSubjectId));
    setPracticeAnswers(getPracticeAnswers(newSubjectId));
    setWrongQuestionsMap(getWrongQuestions(newSubjectId));
    setBookmarks(getBookmarks(newSubjectId));
    setExamHistory(getExamHistory(newSubjectId));

    // Reset current active exam
    setActiveExamConfig(null);
    setActiveExamResult(null);

    const targetSub = getSubjectById(newSubjectId);
    showToast(`Đã chuyển sang môn: ${targetSub.name} (${targetSub.totalQuestions} câu)`);
  };

  // --- ACTIONS ---
  const handleToggleBookmark = (id) => {
    const updated = storageToggleBookmark(id, activeSubjectId);
    setBookmarks(updated);
  };

  const handleAnswerPracticeQuestion = (id, selectedOption, isCorrect) => {
    const updatedAnswers = savePracticeAnswer(id, selectedOption, isCorrect, activeSubjectId);
    setPracticeAnswers({ ...updatedAnswers });
    setWrongQuestionsMap(getWrongQuestions(activeSubjectId));
  };

  // Làm lại Ôn tập: Xóa đáp án ôn tập & câu sai của môn hiện tại, giữ bookmark và lịch sử thi, về câu 1
  const handleResetPractice = () => {
    resetPracticeAnswers(true, activeSubjectId);
    setPracticeAnswers({});
    setWrongQuestionsMap({});
    setResetSignal(prev => prev + 1);
    setIsResetModalOpen(false);
    showToast(`Đã làm lại phần Ôn tập môn ${activeSubject.name} và quay về Câu 1!`);
  };

  // Xóa sạch toàn bộ mọi thứ của môn hiện tại làm lại từ đầu từ con số 0
  const handleResetAllData = () => {
    resetAllAppData(activeSubjectId);
    setPracticeAnswers({});
    setWrongQuestionsMap({});
    setBookmarks([]);
    setExamHistory([]);
    setResetSignal(prev => prev + 1);
    setIsResetModalOpen(false);
    showToast(`Đã xóa sạch toàn bộ dữ liệu môn ${activeSubject.name} & bắt đầu lại từ đầu!`);
  };

  const handleClearWrong = () => {
    clearAllWrongQuestions(activeSubjectId);
    setWrongQuestionsMap({});
  };

  const handleClearHistory = () => {
    clearExamHistory(activeSubjectId);
    setExamHistory([]);
  };

  // Bắt đầu kỳ thi
  const handleStartExam = ({ count, minutes, isUnlimited }) => {
    // Xáo trộn ngẫu nhiên và lấy ra số câu yêu cầu
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    setActiveExamConfig({
      questions: selected,
      durationMinutes: minutes,
      isUnlimited
    });
    setCurrentPage('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Nộp bài thi
  const handleSubmitExam = ({ answers, timeSpentSeconds, examQuestions, autoSubmitted }) => {
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    examQuestions.forEach((q) => {
      const userChoice = answers[q.id];
      if (userChoice === undefined || userChoice === null) {
        unansweredCount++;
      } else if (userChoice === q.correctAnswer) {
        correctCount++;
      } else {
        wrongCount++;
        // Lưu câu sai vào storage
        handleAnswerPracticeQuestion(q.id, userChoice, false);
      }
    });

    const total = examQuestions.length;
    const score = Math.round((correctCount / (total || 1)) * 100);

    const resultData = {
      subjectId: activeSubjectId,
      subjectName: activeSubject.name,
      total,
      correct: correctCount,
      wrong: wrongCount,
      unanswered: unansweredCount,
      score,
      timeSpentSeconds,
      examQuestions,
      answers,
      autoSubmitted
    };

    // Lưu vào lịch sử
    const savedEntry = saveExamResult(resultData, activeSubjectId);
    setExamHistory(getExamHistory(activeSubjectId));
    setActiveExamResult(resultData);
    setCurrentPage('exam-result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Làm lại bài thi vừa xong
  const handleRetakeExam = () => {
    if (activeExamResult) {
      handleStartExam({
        count: activeExamResult.total,
        minutes: Math.max(5, Math.round(activeExamResult.total * 0.75)),
        isUnlimited: false
      });
    }
  };

  // Quản lý câu hỏi (Admin)
  const handleUpdateQuestions = (updated) => {
    setQuestions(updated);
    saveStoredQuestions(updated, activeSubjectId);
  };

  const handleResetToDefault = () => {
    const original = resetStoredQuestions(activeSubjectId);
    setQuestions(original);
  };

  // Tính thống kê học tập
  const safePracticeAnswers = practiceAnswers || {};
  const safeWrongQuestionsMap = wrongQuestionsMap || {};
  const safeBookmarks = bookmarks || [];
  const safeQuestions = questions || [];

  const answeredCount = Object.keys(safePracticeAnswers).length;
  let correctPracticeCount = 0;
  Object.values(safePracticeAnswers).forEach(ans => {
    if (ans && ans.isCorrect) correctPracticeCount++;
  });
  const practiceAccuracy = answeredCount > 0 ? Math.round((correctPracticeCount / answeredCount) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        soundEnabled={settings?.sound ?? true}
        toggleSound={toggleSound}
        wrongCount={Object.keys(safeWrongQuestionsMap).length}
        bookmarkCount={safeBookmarks.length}
        onOpenResetModal={() => setIsResetModalOpen(true)}
        activeSubject={activeSubject}
        subjects={SUBJECTS}
        onSelectSubject={handleSelectSubject}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenUpdateModal={() => {
          setIsUpdateModalOpen(true);
          setHasUnseenVersion(false);
        }}
        hasUnseenUpdate={hasUnseenVersion}
      />

      {/* Main Page Content */}
      <main className="flex-1 pb-16">
        {currentPage === 'home' && (
          <HomePage
            totalQuestions={questions.length}
            practiceStats={{
              answered: answeredCount,
              correct: correctPracticeCount,
              accuracy: practiceAccuracy
            }}
            wrongCount={Object.keys(wrongQuestionsMap).length}
            bookmarkCount={bookmarks.length}
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenResetModal={() => setIsResetModalOpen(true)}
            onResetProgress={() => setIsResetModalOpen(true)}
            activeSubject={activeSubject}
            subjects={SUBJECTS}
            onSelectSubject={handleSelectSubject}
          />
        )}

        {currentPage === 'practice' && (
          <PracticePage
            questions={questions}
            practiceAnswers={practiceAnswers}
            bookmarks={bookmarks}
            wrongQuestionsMap={wrongQuestionsMap}
            onAnswerQuestion={handleAnswerPracticeQuestion}
            onToggleBookmark={handleToggleBookmark}
            onOpenResetModal={() => setIsResetModalOpen(true)}
            resetSignal={resetSignal}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'exam-config' && (
          <ExamConfigPage
            totalAvailableQuestions={questions.length}
            onStartExam={handleStartExam}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'exam' && activeExamConfig && (
          <ExamPage
            examQuestions={activeExamConfig.questions}
            examDurationMinutes={activeExamConfig.durationMinutes}
            isUnlimited={activeExamConfig.isUnlimited}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onSubmitExam={handleSubmitExam}
            onExitExam={() => setCurrentPage('home')}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'exam-result' && activeExamResult && (
          <ExamResultPage
            result={activeExamResult}
            onRetakeExam={handleRetakeExam}
            onGoHome={() => setCurrentPage('home')}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'wrong' && (
          <WrongQuestionsPage
            questions={questions}
            wrongQuestionsMap={wrongQuestionsMap}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onClearWrongQuestions={handleClearWrong}
            onStartWrongPractice={() => {
              setCurrentPage('practice');
            }}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'bookmarks' && (
          <BookmarksPage
            questions={questions}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onStartBookmarkPractice={() => {
              setCurrentPage('practice');
            }}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            examHistory={examHistory}
            onClearHistory={handleClearHistory}
            onReviewResult={(item) => {
              setActiveExamResult(item);
              setCurrentPage('exam-result');
            }}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'search' && (
          <SearchPage
            questions={questions}
            practiceAnswers={practiceAnswers}
            wrongQuestionsMap={wrongQuestionsMap}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onJumpToPractice={(questionId) => {
              setCurrentPage('practice');
            }}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'admin' && (
          <AdminPage
            questions={questions}
            onUpdateQuestions={handleUpdateQuestions}
            onResetToDefault={handleResetToDefault}
            activeSubject={activeSubject}
          />
        )}

        {currentPage === 'solo' && (
          <SoloBattlePage
            onGoHome={() => {
              setCurrentPage('home');
              setCurrentOnlineRoomCode(null);
              socialManager.setStatus('online', null, activeSubject?.id);
            }}
            initialRoomCode={initialRoomCode}
            activeSubject={activeSubject}
            currentUser={currentUser}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onRoomStateChange={(code, status) => {
              setCurrentOnlineRoomCode(code);
              socialManager.setStatus(status === 'playing' ? 'playing' : (code ? 'in-room' : 'online'), code, activeSubject?.id);
            }}
          />
        )}

        {currentPage === 'boardgames' && (
          <BoardGamesPage
            currentUser={currentUser}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onGoHome={() => setCurrentPage('home')}
            onNavigatePractice={() => setCurrentPage('practice')}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Auth Modal (Đăng nhập / Đăng ký / 1-Click Khách) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Xin chào ${user.displayName}!`);
        }}
      />

      {/* Reset Modal (Làm lại Ôn tập hoặc Xóa sạch toàn bộ từ đầu) */}
      <ResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onResetPractice={handleResetPractice}
        onResetAll={handleResetAllData}
        stats={{
          answered: answeredCount,
          wrongCount: Object.keys(wrongQuestionsMap).length,
          bookmarkCount: bookmarks.length,
          examHistoryCount: examHistory.length
        }}
      />

      {/* Update Notification Modal (Tự động hiện khi có phiên bản mới hoặc mở từ chuông) */}
      <UpdateNotificationModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setHasUnseenVersion(false);
        }}
        onNavigateToSolo={() => {
          setIsUpdateModalOpen(false);
          setHasUnseenVersion(false);
          setCurrentPage('solo');
        }}
      />

      {/* Real-time In-Game Match Invite Modal */}
      <GameInviteModal
        invite={activeInvite}
        onAccept={handleAcceptInvite}
        onDecline={handleDeclineInvite}
      />

      {/* Global Realtime Social Hub Drawer & Online Players Launcher */}
      <SocialHubDrawer
        currentUser={currentUser}
        currentRoomCode={currentOnlineRoomCode}
        activeSubject={activeSubject}
        onInvitePlayerToRoom={(targetUser) => {
          showToast(`Đã gửi lời mời thi đấu tới ${targetUser.name}! ⚔️`);
        }}
        onJoinRoomFromInvite={(code) => {
          setInitialRoomCode(code);
          setCurrentPage('solo');
          showToast(`Đang vào phòng #${code}...`);
        }}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onCreateRoomAndInvite={(targetUser) => {
          setInitialRoomCode(null);
          setCurrentPage('solo');
          showToast(`Hãy tạo phòng và bấm Mời ${targetUser.name}!`);
        }}
      />

      {/* Floating Success Toast (Positioned above floating dock) */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xl border border-slate-700 dark:border-slate-200 text-xs sm:text-sm font-semibold animate-pop">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
