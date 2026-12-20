import { SUBJECTS, DEFAULT_SUBJECT_ID, getSubjectById } from '../data/subjects.js';

const ACTIVE_SUBJECT_KEY = 'app_quiz_active_subject_id';

const GLOBAL_KEYS = {
  THEME: 'cloud_quiz_theme_v1',
  SETTINGS: 'cloud_quiz_settings_v1'
};

// --- QUẢN LÝ MÔN THI HIỆN TẠI ---
export function getActiveSubjectId() {
  try {
    const saved = localStorage.getItem(ACTIVE_SUBJECT_KEY);
    if (saved && SUBJECTS.some(s => s.id === saved)) {
      return saved;
    }
    return DEFAULT_SUBJECT_ID;
  } catch (e) {
    return DEFAULT_SUBJECT_ID;
  }
}

export function saveActiveSubjectId(id) {
  try {
    localStorage.setItem(ACTIVE_SUBJECT_KEY, id);
  } catch (e) {
    console.error('Lỗi lưu môn thi:', e);
  }
}

function getKeysForSubject(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const sub = getSubjectById(sid);
  const prefix = sub.storagePrefix || 'quiz';
  return {
    prefix,
    QUESTIONS: sid === 'cloud' ? 'cloud_quiz_questions_v5' : `${prefix}_questions_v3`,
    QUESTIONS_SIG: `${prefix}_questions_sig_v1`,
    BOOKMARKS: `${prefix}_bookmarks_v1`,
    WRONG_QUESTIONS: `${prefix}_wrong_questions_v1`,
    PRACTICE_ANSWERS: `${prefix}_practice_answers_v1`,
    EXAM_HISTORY: `${prefix}_exam_history_v1`,
    SHUFFLED: `${prefix}_shuffled`
  };
}

function computeQuestionsSignature(questions) {
  if (!Array.isArray(questions)) return '0';
  let hash = questions.length;
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    hash = ((hash * 31) + (q.id || 0) + ((q.correctAnswer ?? 0) * 7) + (q.explanation?.length || 0)) | 0;
  }
  return String(hash);
}

// --- QUẢN LÝ CÂU HỎI ---
export function getStoredQuestions(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const sub = getSubjectById(sid) || SUBJECTS[0];
  const keys = getKeysForSubject(sid);
  const currentSig = computeQuestionsSignature(sub.initialQuestions);

  try {
    const savedSig = localStorage.getItem(keys.QUESTIONS_SIG);
    const raw = localStorage.getItem(keys.QUESTIONS);
    if (!raw || savedSig !== currentSig) {
      localStorage.setItem(keys.QUESTIONS_SIG, currentSig);
      saveStoredQuestions(sub.initialQuestions, sid);
      return sub.initialQuestions;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === sub.initialQuestions.length) {
      return parsed;
    }
    localStorage.setItem(keys.QUESTIONS_SIG, currentSig);
    saveStoredQuestions(sub.initialQuestions, sid);
    return sub.initialQuestions;
  } catch (e) {
    console.error('Lỗi khi đọc câu hỏi từ LocalStorage:', e);
    return sub.initialQuestions || [];
  }
}

export function saveStoredQuestions(questions, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    localStorage.setItem(keys.QUESTIONS, JSON.stringify(questions));
  } catch (e) {
    console.error('Lỗi khi lưu câu hỏi vào LocalStorage:', e);
  }
}

export function resetStoredQuestions(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const sub = getSubjectById(sid) || SUBJECTS[0];
  const keys = getKeysForSubject(sid);
  try {
    localStorage.removeItem(keys.QUESTIONS);
    return sub.initialQuestions;
  } catch (e) {
    console.error(e);
    return sub.initialQuestions || [];
  }
}

// --- BOOKMARKS ---
export function getBookmarks(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    const raw = localStorage.getItem(keys.BOOKMARKS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function toggleBookmark(questionId, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  const current = getBookmarks(sid);
  const index = current.indexOf(questionId);
  let updated;
  if (index >= 0) {
    updated = current.filter(id => id !== questionId);
  } else {
    updated = [...current, questionId];
  }
  try {
    localStorage.setItem(keys.BOOKMARKS, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
  return updated;
}

// --- CÂU HỎI ĐÃ SAI ---
export function getWrongQuestions(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    const raw = localStorage.getItem(keys.WRONG_QUESTIONS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function recordWrongAnswer(questionId, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  const wrongMap = getWrongQuestions(sid);
  const current = wrongMap[questionId] || { count: 0 };
  wrongMap[questionId] = {
    count: current.count + 1,
    lastAttempt: new Date().toISOString()
  };
  try {
    localStorage.setItem(keys.WRONG_QUESTIONS, JSON.stringify(wrongMap));
  } catch (e) {
    console.error(e);
  }
  return wrongMap;
}

export function removeWrongAnswer(questionId, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  const wrongMap = getWrongQuestions(sid);
  if (wrongMap[questionId]) {
    delete wrongMap[questionId];
    try {
      localStorage.setItem(keys.WRONG_QUESTIONS, JSON.stringify(wrongMap));
    } catch (e) {
      console.error(e);
    }
  }
  return wrongMap;
}

export function clearAllWrongQuestions(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    localStorage.removeItem(keys.WRONG_QUESTIONS);
  } catch (e) {}
}

// --- TIẾN ĐỘ ÔN TẬP ---
export function getPracticeAnswers(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    const raw = localStorage.getItem(keys.PRACTICE_ANSWERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function savePracticeAnswer(questionId, selectedOption, isCorrect, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  const answers = getPracticeAnswers(sid);
  if (selectedOption === null || selectedOption === undefined) {
    delete answers[questionId];
    try {
      localStorage.setItem(keys.PRACTICE_ANSWERS, JSON.stringify(answers));
    } catch (e) {}
    removeWrongAnswer(questionId, sid);
    return answers;
  }

  answers[questionId] = {
    selected: selectedOption,
    isCorrect,
    timestamp: new Date().toISOString()
  };
  try {
    localStorage.setItem(keys.PRACTICE_ANSWERS, JSON.stringify(answers));
  } catch (e) {}

  // Cập nhật câu sai
  if (!isCorrect) {
    recordWrongAnswer(questionId, sid);
  } else {
    removeWrongAnswer(questionId, sid);
  }

  return answers;
}

export function resetPracticeAnswers(clearWrong = true, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    localStorage.removeItem(keys.PRACTICE_ANSWERS);
    if (clearWrong) {
      localStorage.removeItem(keys.WRONG_QUESTIONS);
    }
  } catch (e) {
    console.error(e);
  }
}

// Xóa sạch dữ liệu của môn học hiện tại (làm lại từ đầu từ con số 0)
export function resetAllAppData(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    localStorage.removeItem(keys.PRACTICE_ANSWERS);
    localStorage.removeItem(keys.WRONG_QUESTIONS);
    localStorage.removeItem(keys.BOOKMARKS);
    localStorage.removeItem(keys.EXAM_HISTORY);
    localStorage.removeItem(keys.SHUFFLED);
  } catch (e) {
    console.error('Lỗi khi xóa toàn bộ dữ liệu:', e);
  }
}

// --- LỊCH SỬ THI ---
export function getExamHistory(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    const raw = localStorage.getItem(keys.EXAM_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function saveExamResult(result, subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  const history = getExamHistory(sid);
  const newEntry = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    ...result
  };
  history.unshift(newEntry);
  // Giới hạn lưu tối đa 50 lần thi gần nhất
  const trimmed = history.slice(0, 50);
  try {
    localStorage.setItem(keys.EXAM_HISTORY, JSON.stringify(trimmed));
  } catch (e) {}
  return newEntry;
}

export function clearExamHistory(subjectId) {
  const sid = subjectId || getActiveSubjectId();
  const keys = getKeysForSubject(sid);
  try {
    localStorage.removeItem(keys.EXAM_HISTORY);
  } catch (e) {}
}

// --- CÀI ĐẶT & GIAO DIỆN (DÙNG CHUNG) ---
export function getSettings() {
  try {
    const raw = localStorage.getItem(GLOBAL_KEYS.SETTINGS);
    if (!raw) return { sound: true, autoNext: false };
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === 'object') ? { sound: true, autoNext: false, ...parsed } : { sound: true, autoNext: false };
  } catch (e) {
    return { sound: true, autoNext: false };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(GLOBAL_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {}
}

export function getStoredTheme() {
  try {
    const val = localStorage.getItem(GLOBAL_KEYS.THEME);
    if (val === 'dark' || val === 'light') return val;
    return (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

export function saveStoredTheme(theme) {
  try {
    localStorage.setItem(GLOBAL_KEYS.THEME, theme);
  } catch (e) {}
}

// --- ĐẤU TRƯỜNG SOLO 1VS1 (LỊCH SỬ & CHIA SẺ THÁCH ĐẤU) ---
const SOLO_HISTORY_KEY = 'cloud_quiz_solo_history_v1';

export function getSoloBattleHistory() {
  try {
    const raw = localStorage.getItem(SOLO_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function saveSoloBattleResult(battleResult) {
  try {
    const history = getSoloBattleHistory();
    const entry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...battleResult
    };
    history.unshift(entry);
    const trimmed = history.slice(0, 40);
    localStorage.setItem(SOLO_HISTORY_KEY, JSON.stringify(trimmed));
    return entry;
  } catch (e) {
    console.error('Lỗi khi lưu kết quả solo:', e);
    return null;
  }
}

export function clearSoloBattleHistory() {
  try {
    localStorage.removeItem(SOLO_HISTORY_KEY);
  } catch (e) {}
}

export function encodeChallenge(data) {
  try {
    const json = JSON.stringify(data);
    return btoa(encodeURIComponent(json));
  } catch (e) {
    return '';
  }
}

export function decodeChallenge(code) {
  try {
    const json = decodeURIComponent(atob(code));
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}
