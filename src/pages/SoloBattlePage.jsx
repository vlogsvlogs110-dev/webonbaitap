import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { 
  Swords, 
  Trophy, 
  Crown, 
  Users, 
  User, 
  Bot, 
  Zap, 
  Flame, 
  Play, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2, 
  XCircle, 
  Clock, 
  Share2, 
  Copy, 
  Check, 
  Sparkles, 
  ShieldAlert, 
  Terminal, 
  Cloud, 
  Eye, 
  EyeOff, 
  Award, 
  ZoomIn, 
  HelpCircle,
  History,
  Trash2,
  ExternalLink,
  Wifi,
  Radio,
  Plus,
  Send,
  UserPlus,
  Sliders,
  Key,
  RotateCw,
  Grid,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  LogOut,
  MessageSquare,
  Globe,
  Smartphone
} from 'lucide-react';

import { SUBJECTS, getSubjectById } from '../data/subjects.js';
import { sound } from '../utils/sound';
import { 
  getStoredQuestions, 
  saveSoloBattleResult, 
  getSoloBattleHistory, 
  clearSoloBattleHistory,
  encodeChallenge,
  decodeChallenge
} from '../utils/storage.js';
import { multiplayer, lobbyDiscovery } from '../utils/multiplayer.js';
import { realtimeBrokerStatus } from '../utils/realtimeBroker.js';
import { createGuestUser } from '../utils/auth.js';

export default function SoloBattlePage({ 
  onGoHome, 
  initialChallengeData = null,
  initialRoomCode = null,
  activeSubject,
  currentUser = null,
  onOpenAuthModal = null,
  onRoomStateChange = null
}) {
  // --- SETUP STATE ---
  const [selectedSubjectId, setSelectedSubjectId] = useState(() => {
    if (initialChallengeData?.subjectId) return initialChallengeData.subjectId;
    return activeSubject?.id || 'ma-nguon-mo';
  });

  // Battle Modes: 
  // 'online-room' (Phòng đấu online 2 - 10+ người)
  // 'live' (Đấu nhanh 2 người cùng máy)
  // 'turn' (Đấu lần lượt 2 người)
  // 'party' (Party 3 - 6 người trên cùng 1 máy)
  // 'bot' (Solo vs AI Bot)
  const [battleMode, setBattleMode] = useState(() => {
    if (initialRoomCode) return 'online-room';
    return 'online-room'; // Default to online room
  });

  // --- ONLINE ROOM STATE (2 - 10+ PLAYERS) ---
  const [roomSubTab, setRoomSubTab] = useState(() => initialRoomCode ? 'join' : 'create'); // 'create' | 'join'
  const [onlineRoomCode, setOnlineRoomCode] = useState(() => initialRoomCode || '');
  const [myPlayerName, setMyPlayerName] = useState(() => {
    if (currentUser?.displayName) return currentUser.displayName;
    try {
      return localStorage.getItem('quiz_player_name') || `Người chơi ${Math.floor(Math.random() * 900 + 100)}`;
    } catch (e) {
      return `Người chơi ${Math.floor(Math.random() * 900 + 100)}`;
    }
  });
  const [myAvatar, setMyAvatar] = useState(() => currentUser?.avatar || '🦁');
  const [isRoomHost, setIsRoomHost] = useState(false);
  const [roomPlayers, setRoomPlayers] = useState([]);
  const [roomStatus, setRoomStatus] = useState('setup'); // 'setup' | 'waiting' | 'playing' | 'revealed' | 'ended'
  const [onlineQuestions, setOnlineQuestions] = useState([]);
  const [onlineQIndex, setOnlineQIndex] = useState(0);
  const [myOnlineAnswer, setMyOnlineAnswer] = useState(null);
  const [onlineShowAnswer, setOnlineShowAnswer] = useState(false);
  const [roomConnectMode, setRoomConnectMode] = useState('');
  const [copiedRoomCode, setCopiedRoomCode] = useState(false);
  const [copiedRoomLink, setCopiedRoomLink] = useState(false);
  
  // Custom Room Settings:
  // Số câu hỏi: 10, 20, 30, 40, 50, 60, 80, 100, 150, Toàn bộ (272/228) + tùy chọn
  const [roomQuestionCount, setRoomQuestionCount] = useState(60);
  const [customQuestionCountInput, setCustomQuestionCountInput] = useState('');
  // Thời gian tổng cả bài thi (phút): 10, 15, 20, 30, 45, 60, 90, 0 = Vô hạn
  const [roomTotalMinutes, setRoomTotalMinutes] = useState(30);
  // Chế độ phát đề: 'anti-cheat' (Đề ngẫu nhiên riêng từng người) | 'same-pool' (Đề chung xáo trộn thứ tự)
  const [roomExamMode, setRoomExamMode] = useState('anti-cheat');
  const [roomSpeedBonus, setRoomSpeedBonus] = useState(true);
  
  const [activeRooms, setActiveRooms] = useState([]);
  const [isRefreshingRooms, setIsRefreshingRooms] = useState(false);

  // --- INDEPENDENT EXAM STATE FOR ONLINE MATCH (Ôn thi Solo cùng nhau) ---
  const [myExamQuestions, setMyExamQuestions] = useState([]);
  const [myExamAnswers, setMyExamAnswers] = useState({}); // { [idx]: { selectedOption, isCorrect, points } }
  const [myExamCurrentIndex, setMyExamCurrentIndex] = useState(0);
  const [myExamScore, setMyExamScore] = useState(0);
  const [myExamCorrectCount, setMyExamCorrectCount] = useState(0);
  const [myExamRemainingSeconds, setMyExamRemainingSeconds] = useState(30 * 60);
  const [myExamFinished, setMyExamFinished] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showQuestionPalette, setShowQuestionPalette] = useState(false);

  // Sync user profile when currentUser changes
  useEffect(() => {
    if (currentUser) {
      if (currentUser.displayName) setMyPlayerName(currentUser.displayName);
      if (currentUser.avatar) setMyAvatar(currentUser.avatar);
    }
  }, [currentUser]);

  // --- 2-PLAYER LIVE & TURN STATE ---
  const [botDifficulty, setBotDifficulty] = useState('medium'); // 'easy' | 'medium' | 'hard'
  const [player1Name, setPlayer1Name] = useState('Người chơi 1');
  const [player2Name, setPlayer2Name] = useState('Người chơi 2');
  const [liveSecondsPerQuestion, setLiveSecondsPerQuestion] = useState(30);

  // --- LOCAL PARTY STATE (3 - 6 PLAYERS ON 1 DEVICE) ---
  const [partyPlayerCount, setPartyPlayerCount] = useState(3);
  const [partyPlayers, setPartyPlayers] = useState([
    { id: 1, name: 'Bạn 1', score: 0, correct: 0, answers: {} },
    { id: 2, name: 'Bạn 2', score: 0, correct: 0, answers: {} },
    { id: 3, name: 'Bạn 3', score: 0, correct: 0, answers: {} },
  ]);
  const [activePartyPlayerIndex, setActivePartyPlayerIndex] = useState(0);

  // --- GENERAL GAMEPLAY STATE ---
  // Stages: 'lobby' | 'live-game' | 'turn-p1' | 'turn-intermission' | 'turn-p2' | 'party-game' | 'online-game' | 'result'
  const [gameStage, setGameStage] = useState('lobby');

  // Battle Questions: Exactly 60 random questions
  const [battleQuestions, setBattleQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Live Duel State (Current question choices for 2 players)
  const [p1LiveChoice, setP1LiveChoice] = useState(null);
  const [p2LiveChoice, setP2LiveChoice] = useState(null);
  const [p1ChoiceLocked, setP1ChoiceLocked] = useState(false);
  const [p2ChoiceLocked, setP2ChoiceLocked] = useState(false);
  const [isQuestionRevealed, setIsQuestionRevealed] = useState(false);
  const [questionTimer, setQuestionTimer] = useState(30);
  const [p1FirstAnswered, setP1FirstAnswered] = useState(null);

  // Cumulative Scores in Live Duel
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [p1CorrectCount, setP1CorrectCount] = useState(0);
  const [p2CorrectCount, setP2CorrectCount] = useState(0);
  const [liveHistoryAnswers, setLiveHistoryAnswers] = useState([]);

  // Turn-based State (Pass & Play)
  const [turnP1Answers, setTurnP1Answers] = useState({});
  const [turnP2Answers, setTurnP2Answers] = useState({});
  const [turnP1TimeSpent, setTurnP1TimeSpent] = useState(0);
  const [turnP2TimeSpent, setTurnP2TimeSpent] = useState(0);
  const [turnTimerRunning, setTurnTimerRunning] = useState(false);

  // Challenge link data & copied toast
  const [copiedLink, setCopiedLink] = useState(false);
  const [historyList, setHistoryList] = useState(() => getSoloBattleHistory());
  const [zoomedImage, setZoomedImage] = useState(null);
  const [opponentChallengeRecord, setOpponentChallengeRecord] = useState(null);

  // Guide accordion toggle
  const [showHowToConnect, setShowHowToConnect] = useState(false);
  const [brokerInfo, setBrokerInfo] = useState(() => realtimeBrokerStatus.current);
  const [show4GShareModal, setShow4GShareModal] = useState(false);
  const [copiedShareCmd, setCopiedShareCmd] = useState(false);

  useEffect(() => {
    const unsub = realtimeBrokerStatus.subscribe(setBrokerInfo);
    return () => unsub();
  }, []);

  const timerRef = useRef(null);
  const turnTimerRef = useRef(null);

  // Avatars list for selection
  const AVATARS = ['🦁', '🐯', '🦊', '🐻', '🐼', '🚀', '⚡', '👑', '🎯', '🐧', '☁️', '🔥', '🦄', '🦅'];

  // Save player name to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('quiz_player_name', myPlayerName);
    } catch (e) {}
  }, [myPlayerName]);

  // Handle URL parameter room code
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const urlRoom = searchParams.get('room');
      if (urlRoom) {
        setOnlineRoomCode(urlRoom.toUpperCase());
        setBattleMode('online-room');
        setRoomSubTab('join');
      }
    } catch (e) {}
  }, []);

  // Update party players list when party count changes
  useEffect(() => {
    setPartyPlayers(prev => {
      const updated = [];
      for (let i = 0; i < partyPlayerCount; i++) {
        updated.push(prev[i] || { id: i + 1, name: `Người chơi ${i + 1}`, score: 0, correct: 0, answers: {} });
      }
      return updated;
    });
  }, [partyPlayerCount]);

  // --- REALTIME LOBBY DISCOVERY (DISCOVER CREATED ROOMS) ---
  useEffect(() => {
    if (battleMode === 'online-room' && roomStatus === 'setup') {
      lobbyDiscovery.start((rooms) => {
        setActiveRooms(rooms);
      });
      return () => {
        lobbyDiscovery.stop();
      };
    }
  }, [battleMode, roomStatus]);

  // --- MULTIPLAYER EVENT LISTENERS ---
  useEffect(() => {
    const syncSettings = (settings) => {
      if (!settings) return;
      if (settings.subjectId) setSelectedSubjectId(settings.subjectId);
      if (settings.questionCount !== undefined) setRoomQuestionCount(settings.questionCount);
      if (settings.totalMinutes !== undefined) setRoomTotalMinutes(settings.totalMinutes);
      if (settings.examMode) setRoomExamMode(settings.examMode);
      if (settings.speedBonus !== undefined) setRoomSpeedBonus(settings.speedBonus);
      if (settings.secondsPerQuestion !== undefined) setLiveSecondsPerQuestion(settings.secondsPerQuestion);
    };

    const unsubRoomUpdate = multiplayer.on('room_update', (data) => {
      if (data.players) setRoomPlayers(data.players);
      if (data.questions && data.questions.length > 0) setOnlineQuestions(data.questions);
      if (data.subjectId) setSelectedSubjectId(data.subjectId);
      if (data.settings) syncSettings(data.settings);
      if (data.currentQuestionIndex !== undefined) setOnlineQIndex(data.currentQuestionIndex);
      if (data.showAnswer !== undefined) setOnlineShowAnswer(data.showAnswer);

      if (data.status === 'playing' && gameStage !== 'online-game') {
        sound.playFanfare();
        startMyIndependentExam(data.questions, data.settings);
        setGameStage('online-game');
      } else if (data.status === 'ended') {
        sound.playFanfare();
        setGameStage('result');
      }
    });

    const unsubGameStarted = multiplayer.on('game_started', () => {
      sound.playFanfare();
      startMyIndependentExam(onlineQuestions, {
        questionCount: roomQuestionCount,
        totalMinutes: roomTotalMinutes,
        examMode: roomExamMode,
        speedBonus: roomSpeedBonus,
        subjectId: selectedSubjectId
      });
      setGameStage('online-game');
      if (onRoomStateChange) {
        onRoomStateChange(onlineRoomCode, 'playing');
      }
    });

    const unsubQuestionChanged = multiplayer.on('question_changed', (data) => {
      sound.playClick();
      setOnlineQIndex(data.questionIndex);
      setMyOnlineAnswer(null);
      setOnlineShowAnswer(false);
      setQuestionTimer(liveSecondsPerQuestion);
    });

    const unsubAnswerRevealed = multiplayer.on('answer_revealed', () => {
      setOnlineShowAnswer(true);
      sound.playStreak();
    });

    const unsubGameEnded = multiplayer.on('game_ended', () => {
      sound.playFanfare();
      confetti({ particleCount: 150, spread: 90 });
      setGameStage('result');
    });

    const unsubPlayAgain = multiplayer.on('play_again', () => {
      sound.playFanfare();
      setGameStage('lobby');
      setRoomStatus('waiting');
      setOnlineQIndex(0);
      setMyOnlineAnswer(null);
      setOnlineShowAnswer(false);
      setMyExamAnswers({});
      setMyExamFinished(false);
      setShowConfirmSubmit(false);
    });

    const unsubSettingsUpdated = multiplayer.on('settings_updated', (data) => {
      sound.playClick();
      if (data.settings) syncSettings(data.settings);
    });

    return () => {
      unsubRoomUpdate();
      unsubGameStarted();
      unsubQuestionChanged();
      unsubAnswerRevealed();
      unsubGameEnded();
      unsubPlayAgain();
      unsubSettingsUpdated();
    };
  }, [gameStage, liveSecondsPerQuestion, roomQuestionCount, roomTotalMinutes, roomExamMode, roomSpeedBonus, selectedSubjectId, onlineQuestions]);

  // --- ONLINE BOTS PROGRESS SIMULATION (RUN BY HOST) ---
  useEffect(() => {
    if (gameStage === 'online-game' && isRoomHost) {
      const bots = roomPlayers.filter(p => p.isBot && !p.isFinished);
      if (bots.length === 0) return;

      const botInterval = setInterval(() => {
        const targetQCount = roomQuestionCount || 60;
        let hasChanges = false;

        bots.forEach((bot) => {
          if (multiplayer.playersMap.has(bot.id)) {
            const existing = multiplayer.playersMap.get(bot.id);
            const currentAnswered = existing.answeredCount || 0;
            if (currentAnswered < targetQCount && !existing.isFinished) {
              const willBeCorrect = Math.random() < 0.82;
              const points = willBeCorrect ? (10 + (roomSpeedBonus ? 2 : 0)) : 0;
              const newScore = (existing.score || 0) + points;
              const newCorrect = (existing.correctCount || 0) + (willBeCorrect ? 1 : 0);
              const newAnswered = currentAnswered + 1;
              const isDone = newAnswered >= targetQCount;

              multiplayer.playersMap.set(bot.id, {
                ...existing,
                score: newScore,
                correctCount: newCorrect,
                answeredCount: newAnswered,
                isFinished: isDone
              });
              hasChanges = true;
            }
          }
        });

        if (hasChanges) {
          multiplayer.broadcastHostState();
        }
      }, 3200);

      return () => clearInterval(botInterval);
    }
  }, [gameStage, isRoomHost, roomPlayers, roomQuestionCount, roomSpeedBonus]);

  // --- COUNTDOWN TIMER FOR ONLINE INDEPENDENT EXAM (TOTAL MATCH TIME) ---
  useEffect(() => {
    if (gameStage === 'online-game' && !myExamFinished && myExamRemainingSeconds > 0) {
      const examTimer = setInterval(() => {
        setMyExamRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(examTimer);
            handleFinishMyExam(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(examTimer);
    }
  }, [gameStage, myExamFinished, myExamRemainingSeconds]);

  // --- LIVE KEYBOARD SHORTCUTS ---
  useEffect(() => {
    if (gameStage !== 'live-game' || isQuestionRevealed) return;

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      // P1: Q, W, E, R
      if (!p1ChoiceLocked) {
        if (key === 'q') handleSelectOptionP1(0);
        else if (key === 'w') handleSelectOptionP1(1);
        else if (key === 'e') handleSelectOptionP1(2);
        else if (key === 'r') handleSelectOptionP1(3);
      }
      // P2: U, I, O, P or 1, 2, 3, 4
      if (battleMode !== 'bot' && !p2ChoiceLocked) {
        if (key === 'u' || key === '1') handleSelectOptionP2(0);
        else if (key === 'i' || key === '2') handleSelectOptionP2(1);
        else if (key === 'o' || key === '3') handleSelectOptionP2(2);
        else if (key === 'p' || key === '4') handleSelectOptionP2(3);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStage, isQuestionRevealed, p1ChoiceLocked, p2ChoiceLocked, battleMode]);

  // --- COUNTDOWN TIMER FOR LIVE & ONLINE ---
  useEffect(() => {
    const isLiveActive = (gameStage === 'live-game' && !isQuestionRevealed) || (gameStage === 'online-game' && !onlineShowAnswer);
    if (isLiveActive && liveSecondsPerQuestion > 0) {
      setQuestionTimer(liveSecondsPerQuestion);
      timerRef.current = setInterval(() => {
        setQuestionTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            if (gameStage === 'live-game') {
              handleRevealLiveQuestion();
            } else if (gameStage === 'online-game' && isRoomHost) {
              multiplayer.revealAnswer();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timerRef.current);
    }
  }, [gameStage, currentQuestionIndex, onlineQIndex, isQuestionRevealed, onlineShowAnswer, liveSecondsPerQuestion, isRoomHost]);

  // --- BOT SIMULATION ---
  useEffect(() => {
    if (gameStage === 'live-game' && battleMode === 'bot' && !p2ChoiceLocked && !isQuestionRevealed) {
      const currentQ = battleQuestions[currentQuestionIndex];
      if (!currentQ) return;

      const delay = Math.floor(Math.random() * 2500) + 1600;
      const botTimer = setTimeout(() => {
        const accuracyRate = botDifficulty === 'hard' ? 0.92 : botDifficulty === 'medium' ? 0.80 : 0.65;
        const willBeCorrect = Math.random() < accuracyRate;

        let botChoice = currentQ.correctAnswer;
        if (!willBeCorrect) {
          const wrongIndices = currentQ.options.map((_, i) => i).filter(i => i !== currentQ.correctAnswer);
          botChoice = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
        }

        handleSelectOptionP2(botChoice);
      }, delay);

      return () => clearTimeout(botTimer);
    }
  }, [gameStage, currentQuestionIndex, battleMode, p2ChoiceLocked, isQuestionRevealed, botDifficulty]);

  // --- SAMPLING QUESTIONS ---
  const sampleQuestions = (subId, count = roomQuestionCount) => {
    const allQuestions = getStoredQuestions(subId);
    if (!allQuestions || allQuestions.length === 0) return [];
    const targetCount = count === 'all' ? allQuestions.length : (Number(count) || 60);
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(targetCount, shuffled.length));
  };
  const sample60Questions = (subId) => sampleQuestions(subId, 60);

  // Helper to compile current room settings
  const getCurrentRoomSettings = (overrides = {}) => ({
    questionCount: roomQuestionCount,
    totalMinutes: roomTotalMinutes,
    examMode: roomExamMode,
    speedBonus: roomSpeedBonus,
    subjectId: selectedSubjectId,
    secondsPerQuestion: liveSecondsPerQuestion,
    ...overrides
  });

  // --- ONLINE ROOM: CREATE ROOM (HOST) ---
  const handleCreateOnlineRoom = () => {
    sound.playClick();
    // 4-digit short code (e.g. 8829)
    const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    setOnlineRoomCode(generatedCode);
    setIsRoomHost(true);

    const questionsSample = sampleQuestions(selectedSubjectId, roomQuestionCount);
    setOnlineQuestions(questionsSample);
    setBattleQuestions(questionsSample);

    const myId = 'host-' + Date.now();
    const playerInfo = {
      id: myId,
      name: myPlayerName || 'Chủ phòng',
      avatar: myAvatar,
      isHost: true,
      score: 0,
      correctCount: 0,
      answeredCount: 0,
      isFinished: false
    };

    multiplayer.connect(generatedCode, playerInfo, {
      isHost: true,
      subjectId: selectedSubjectId,
      questions: questionsSample,
      settings: getCurrentRoomSettings()
    });

    setRoomPlayers([playerInfo]);
    setRoomStatus('waiting');
    if (onRoomStateChange) {
      onRoomStateChange(generatedCode, 'in-room');
    }
  };

  // --- HOST CUSTOMIZES ROOM SETTINGS ---
  const handleHostChangeCount = (count) => {
    sound.playClick();
    const finalCount = count === 'all' ? (getStoredQuestions(selectedSubjectId)?.length || 60) : (Number(count) || 60);
    setRoomQuestionCount(finalCount);
    const newQs = sampleQuestions(selectedSubjectId, finalCount);
    setOnlineQuestions(newQs);
    multiplayer.updateRoomSettings(getCurrentRoomSettings({
      questions: newQs,
      questionCount: finalCount
    }));
  };

  const handleHostChangeTotalMinutes = (mins) => {
    sound.playClick();
    setRoomTotalMinutes(mins);
    multiplayer.updateRoomSettings(getCurrentRoomSettings({
      totalMinutes: mins
    }));
  };

  const handleHostChangeExamMode = (mode) => {
    sound.playClick();
    setRoomExamMode(mode);
    multiplayer.updateRoomSettings(getCurrentRoomSettings({
      examMode: mode
    }));
  };

  const handleHostChangeSubject = (subId) => {
    sound.playClick();
    setSelectedSubjectId(subId);
    const newQs = sampleQuestions(subId, roomQuestionCount);
    setOnlineQuestions(newQs);
    multiplayer.updateRoomSettings(getCurrentRoomSettings({
      subjectId: subId,
      questions: newQs
    }));
  };

  const handleHostToggleSpeedBonus = () => {
    sound.playClick();
    const updated = !roomSpeedBonus;
    setRoomSpeedBonus(updated);
    multiplayer.updateRoomSettings(getCurrentRoomSettings({
      speedBonus: updated
    }));
  };

  const handleHostPlayAgainSameRoom = () => {
    sound.playClick();
    const newQs = sampleQuestions(selectedSubjectId, roomQuestionCount);
    setOnlineQuestions(newQs);
    multiplayer.playAgain(newQs, selectedSubjectId, getCurrentRoomSettings({ questions: newQs }));
    setGameStage('lobby');
    setRoomStatus('waiting');
    setOnlineQIndex(0);
    setMyOnlineAnswer(null);
    setOnlineShowAnswer(false);
    setMyExamAnswers({});
    setMyExamFinished(false);
    setShowConfirmSubmit(false);
    setShowQuestionPalette(false);
  };

  // --- START INDEPENDENT EXAM FOR ONLINE PLAYERS ---
  const startMyIndependentExam = (roomQuestions, settings = {}) => {
    const qCount = settings.questionCount !== undefined ? settings.questionCount : (roomQuestionCount || 60);
    const mode = settings.examMode || roomExamMode || 'anti-cheat';
    const subId = settings.subjectId || selectedSubjectId;

    let myQs = [];
    if (mode === 'anti-cheat') {
      // Mỗi bạn nhận 1 bộ câu hỏi ngẫu nhiên riêng từ kho đề môn học (chống nhìn trộm)
      myQs = sampleQuestions(subId, qCount);
    } else {
      // Đề chung, xáo trộn thứ tự
      const base = (roomQuestions && roomQuestions.length > 0) ? roomQuestions : sampleQuestions(subId, qCount);
      myQs = [...base].sort(() => 0.5 - Math.random());
    }

    setMyExamQuestions(myQs);
    setMyExamAnswers({});
    setMyExamCurrentIndex(0);
    setMyExamScore(0);
    setMyExamCorrectCount(0);
    setMyExamFinished(false);
    setShowConfirmSubmit(false);
    setShowQuestionPalette(false);

    const totalMins = settings.totalMinutes !== undefined ? settings.totalMinutes : roomTotalMinutes;
    const totalSecs = totalMins > 0 ? totalMins * 60 : 0;
    setMyExamRemainingSeconds(totalSecs);
  };

  // --- INDEPENDENT ANSWER CHOICE (HIỂN THỊ ĐÁP ÁN NGAY NHƯ ÔN THI) ---
  const handleAnswerOnlineQuestion = (optionIndex) => {
    if (myExamFinished) return;
    if (myExamAnswers[myExamCurrentIndex] !== undefined) return;

    const currentQ = myExamQuestions[myExamCurrentIndex];
    if (!currentQ) return;

    sound.playClick();
    const isCorrect = optionIndex === currentQ.correctAnswer;
    let points = isCorrect ? 10 : 0;
    if (isCorrect && roomSpeedBonus) {
      points += 2; // Thưởng tốc độ trả lời đúng
    }

    if (isCorrect) sound.playCorrect();
    else sound.playWrong();

    const newAnswers = {
      ...myExamAnswers,
      [myExamCurrentIndex]: {
        selectedOption: optionIndex,
        isCorrect,
        points
      }
    };
    setMyExamAnswers(newAnswers);

    const newScore = myExamScore + points;
    const newCorrect = myExamCorrectCount + (isCorrect ? 1 : 0);
    setMyExamScore(newScore);
    setMyExamCorrectCount(newCorrect);

    const answeredTotal = Object.keys(newAnswers).length;
    const isDone = answeredTotal >= myExamQuestions.length;

    multiplayer.updateProgress(newScore, newCorrect, answeredTotal, isDone);
  };

  // --- SUBMIT / FINISH EXAM ---
  const handleFinishMyExam = (auto = false) => {
    sound.playFanfare();
    confetti({ particleCount: 150, spread: 80 });
    setMyExamFinished(true);
    setShowConfirmSubmit(false);

    const answeredTotal = Object.keys(myExamAnswers).length;
    multiplayer.updateProgress(myExamScore, myExamCorrectCount, answeredTotal, true);

    setTimeout(() => {
      setGameStage('result');
    }, 1000);
  };

  // --- ONLINE ROOM: JOIN ROOM (GUEST) ---
  const handleJoinOnlineRoom = () => {
    sound.playClick();
    const code = onlineRoomCode.trim().toUpperCase();
    if (!code) {
      alert('Vui lòng nhập mã phòng!');
      return;
    }

    setIsRoomHost(false);
    const myId = 'player-' + Date.now();
    const playerInfo = {
      id: myId,
      name: myPlayerName || 'Người chơi',
      avatar: myAvatar,
      isHost: false
    };

    multiplayer.connect(code, playerInfo, { isHost: false });
    setRoomStatus('waiting');
    if (onRoomStateChange) {
      onRoomStateChange(code, 'in-room');
    }
  };

  // --- ONLINE ROOM: QUICK JOIN FROM LOBBY LIST ---
  const handleQuickJoinRoom = (code) => {
    sound.playClick();
    setOnlineRoomCode(code);
    setIsRoomHost(false);

    const myId = 'player-' + Date.now();
    const playerInfo = {
      id: myId,
      name: myPlayerName || `Người chơi ${Math.floor(Math.random() * 900 + 100)}`,
      avatar: myAvatar,
      isHost: false
    };

    multiplayer.connect(code, playerInfo, { isHost: false });
    setRoomPlayers([playerInfo]);
    setRoomStatus('waiting');
    if (onRoomStateChange) {
      onRoomStateChange(code, 'in-room');
    }
  };

  // --- REFRESH ROOMS LIST ---
  const handleRefreshRooms = () => {
    sound.playClick();
    setIsRefreshingRooms(true);
    lobbyDiscovery.refresh();
    setTimeout(() => {
      setIsRefreshingRooms(false);
    }, 600);
  };

  // --- ONLINE ROOM: ADD BOT TO ROOM ---
  const handleAddBotToRoom = () => {
    sound.playClick();
    const botId = 'bot-' + Date.now();
    const botNames = ['Bot Siêu Đẳng 🤖', 'Bot Thủ Khoa 🎓', 'Bot Bách Khoa ⚡', 'Bot Siêu Trí Tuệ 🧠'];
    const randomName = botNames[Math.floor(Math.random() * botNames.length)];

    const botPlayer = {
      id: botId,
      name: randomName,
      avatar: '🤖',
      isHost: false,
      score: 0,
      correctCount: 0,
      isBot: true
    };

    multiplayer.addBotToRoom(botPlayer);
  };

  // --- ONLINE ROOM: HOST STARTS GAME ---
  const handleHostStartOnlineGame = () => {
    sound.playFanfare();
    const settings = getCurrentRoomSettings();
    multiplayer.startGame(onlineQuestions, selectedSubjectId);
    startMyIndependentExam(onlineQuestions, settings);
    setGameStage('online-game');
    if (onRoomStateChange) {
      onRoomStateChange(onlineRoomCode, 'playing');
    }
  };

  // --- ONLINE ROOM: PLAYER ANSWERS ---
  const handleSelectOnlineOption = (optionIndex) => {
    if (myOnlineAnswer !== null || onlineShowAnswer) return;
    sound.playClick();
    setMyOnlineAnswer(optionIndex);

    const speedBonus = questionTimer > 15 ? 3 : questionTimer > 5 ? 2 : 1;
    multiplayer.submitAnswer(onlineQIndex, optionIndex, speedBonus);

    // If host, check if all answered
    setTimeout(() => {
      if (isRoomHost) {
        // can auto-reveal if everyone answered
      }
    }, 500);
  };

  // --- ONLINE ROOM: HOST NEXT QUESTION ---
  const handleHostNextOnlineQuestion = () => {
    sound.playClick();
    if (onlineQIndex + 1 < onlineQuestions.length) {
      multiplayer.nextQuestion(onlineQIndex + 1);
    } else {
      multiplayer.endGame();
    }
  };

  // --- START LOCAL 2-PLAYER OR PARTY GAME ---
  const handleStartBattle = () => {
    sound.playClick();

    const questions60 = sample60Questions(selectedSubjectId);
    if (!questions60 || questions60.length === 0) {
      alert('Không tìm thấy câu hỏi.');
      return;
    }

    setBattleQuestions(questions60);
    setCurrentQuestionIndex(0);

    setP1Score(0);
    setP2Score(0);
    setP1CorrectCount(0);
    setP2CorrectCount(0);
    setLiveHistoryAnswers([]);
    setTurnP1Answers({});
    setTurnP2Answers({});

    if (battleMode === 'live' || battleMode === 'bot') {
      setP1LiveChoice(null);
      setP2LiveChoice(null);
      setP1ChoiceLocked(false);
      setP2ChoiceLocked(false);
      setIsQuestionRevealed(false);
      setP1FirstAnswered(null);
      setGameStage('live-game');
    } else if (battleMode === 'party') {
      setPartyPlayers(partyPlayers.map(p => ({ ...p, score: 0, correct: 0, answers: {} })));
      setActivePartyPlayerIndex(0);
      setGameStage('party-game');
    } else {
      setTurnTimerRunning(true);
      setGameStage('turn-p1');
    }
  };

  // --- LIVE 2-PLAYER: PLAYER 1 CHOOSES ---
  const handleSelectOptionP1 = (optIdx) => {
    if (p1ChoiceLocked || isQuestionRevealed) return;
    sound.playClick();
    setP1LiveChoice(optIdx);
    setP1ChoiceLocked(true);

    if (p1FirstAnswered === null && !p2ChoiceLocked) {
      setP1FirstAnswered(true);
    }

    if (p2ChoiceLocked || (battleMode === 'bot' && p2LiveChoice !== null)) {
      setTimeout(() => handleRevealLiveQuestion(optIdx, p2LiveChoice), 300);
    }
  };

  // --- LIVE 2-PLAYER: PLAYER 2 CHOOSES ---
  const handleSelectOptionP2 = (optIdx) => {
    if (p2ChoiceLocked || isQuestionRevealed) return;
    sound.playClick();
    setP2LiveChoice(optIdx);
    setP2ChoiceLocked(true);

    if (p1FirstAnswered === null && !p1ChoiceLocked) {
      setP1FirstAnswered(false);
    }

    if (p1ChoiceLocked) {
      setTimeout(() => handleRevealLiveQuestion(p1LiveChoice, optIdx), 300);
    }
  };

  // --- LIVE 2-PLAYER: REVEAL ANSWER ---
  const handleRevealLiveQuestion = (opt1 = p1LiveChoice, opt2 = p2LiveChoice) => {
    if (isQuestionRevealed) return;
    clearInterval(timerRef.current);
    setIsQuestionRevealed(true);

    const currentQ = battleQuestions[currentQuestionIndex];
    if (!currentQ) return;

    const isP1Correct = opt1 === currentQ.correctAnswer;
    const isP2Correct = opt2 === currentQ.correctAnswer;

    let p1Points = 0;
    let p2Points = 0;

    if (isP1Correct) {
      p1Points += 10;
      if (p1FirstAnswered === true) p1Points += 2;
      setP1CorrectCount(prev => prev + 1);
    }

    if (isP2Correct) {
      p2Points += 10;
      if (p1FirstAnswered === false) p2Points += 2;
      setP2CorrectCount(prev => prev + 1);
    }

    setP1Score(prev => prev + p1Points);
    setP2Score(prev => prev + p2Points);

    if (isP1Correct || isP2Correct) sound.playCorrect();
    else sound.playWrong();

    setLiveHistoryAnswers(prev => [
      ...prev,
      {
        question: currentQ,
        questionIndex: currentQuestionIndex,
        p1Choice: opt1,
        p2Choice: opt2,
        isP1Correct,
        isP2Correct,
        p1Points,
        p2Points,
        correctAnswer: currentQ.correctAnswer
      }
    ]);
  };

  // --- LIVE 2-PLAYER: NEXT QUESTION ---
  const handleNextLiveQuestion = () => {
    sound.playClick();
    if (currentQuestionIndex + 1 < battleQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setP1LiveChoice(null);
      setP2LiveChoice(null);
      setP1ChoiceLocked(false);
      setP2ChoiceLocked(false);
      setIsQuestionRevealed(false);
      setP1FirstAnswered(null);
    } else {
      finishBattle();
    }
  };

  // --- PARTY MODE (3 - 6 PLAYERS ON 1 DEVICE): SELECT OPTION ---
  const handleSelectPartyOption = (optIdx) => {
    sound.playClick();
    const currentQ = battleQuestions[currentQuestionIndex];
    const isCorrect = optIdx === currentQ.correctAnswer;

    setPartyPlayers(prev => {
      const copy = [...prev];
      const p = { ...copy[activePartyPlayerIndex] };
      p.answers[currentQuestionIndex] = optIdx;
      if (isCorrect) {
        p.score += 10;
        p.correct += 1;
      }
      copy[activePartyPlayerIndex] = p;
      return copy;
    });

    if (isCorrect) sound.playCorrect();
    else sound.playWrong();

    // Next player or next question
    if (activePartyPlayerIndex + 1 < partyPlayers.length) {
      setActivePartyPlayerIndex(prev => prev + 1);
    } else {
      // All party players finished this question!
      setActivePartyPlayerIndex(0);
      if (currentQuestionIndex + 1 < battleQuestions.length) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        finishPartyBattle();
      }
    }
  };

  const finishPartyBattle = () => {
    sound.playFanfare();
    confetti({ particleCount: 150, spread: 90 });
    setGameStage('result');
  };

  // --- FINISH BATTLE ---
  const finishBattle = (finalP1 = p1Score, finalP2 = p2Score) => {
    sound.playFanfare();
    confetti({ particleCount: 150, spread: 90 });
    setGameStage('result');

    const battleRecord = {
      subjectId: selectedSubjectId,
      subjectName: getSubjectById(selectedSubjectId).name,
      mode: battleMode,
      totalQuestions: battleQuestions.length,
      p1Name: player1Name,
      p2Name: battleMode === 'bot' ? `Bot AI (${botDifficulty})` : player2Name,
      p1Score: finalP1,
      p2Score: finalP2,
      winner: finalP1 > finalP2 ? 'p1' : finalP2 > finalP1 ? 'p2' : 'tie',
      date: new Date().toISOString()
    };

    saveSoloBattleResult(battleRecord);
    setHistoryList(getSoloBattleHistory());
  };

  // --- COPY ROOM CODE / LINK ---
  const handleCopyRoomCode = () => {
    navigator.clipboard.writeText(onlineRoomCode);
    setCopiedRoomCode(true);
    sound.playStreak();
    setTimeout(() => setCopiedRoomCode(false), 2500);
  };

  const handleCopyRoomLink = () => {
    const isLocal = typeof window !== 'undefined' && 
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.startsWith('192.168.'));

    const link = `${window.location.origin}${window.location.pathname}?room=${onlineRoomCode}`;
    navigator.clipboard.writeText(link);
    setCopiedRoomLink(true);
    sound.playStreak();
    setTimeout(() => setCopiedRoomLink(false), 2500);

    if (isLocal) {
      setShow4GShareModal(true);
    }
  };

  const selectedSub = getSubjectById(selectedSubjectId);
  const isMaNguonMo = selectedSubjectId === 'ma-nguon-mo';
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  // -------------------------------------------------------------
  // RENDER: LOBBY / CONFIGURATION SCREEN
  // -------------------------------------------------------------
  if (gameStage === 'lobby') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
        
        {/* Header Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-purple-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
            <Flame className="w-4 h-4 text-amber-500 animate-bounce" />
            <span>ĐẤU TRƯỜNG TRẮC NGHIỆM ĐỐI KHÁNG 1VS1 & NHIỀU NGƯỜI CHƠI</span>
            <Sparkles className="w-4 h-4 text-rose-500" />
          </div>
          
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            ⚔️ Solo Ôn Thi & Đấu Phòng Nhóm
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Chọn 1 trong 2 đề môn thi chuẩn • Rút ngẫu nhiên đúng <strong>60 câu hỏi</strong> • Kết nối solo 2 người hoặc tạo phòng nhiều người thi đấu cùng lúc!
          </p>

          {/* User Account / 1-Click Guest Bar */}
          <div className="max-w-xl mx-auto p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{currentUser?.avatar || '🦁'}</span>
              <div className="text-left">
                <div className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>{currentUser?.displayName || 'Khách'}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                    currentUser?.isGuest ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                  }`}>
                    {currentUser?.isGuest ? 'Khách' : 'VIP'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {currentUser?.isGuest ? 'Tài khoản khách tạm thời' : `@${currentUser?.username}`}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  createGuestUser();
                  sound.playClick();
                }}
                className="flex-1 sm:flex-none px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-bold transition flex items-center justify-center gap-1.5"
                title="Bấm để tạo ngay tài khoản khách mới không cần mật khẩu"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Tạo Khách 1 Giây ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenAuthModal) onOpenAuthModal();
                }}
                className="flex-1 sm:flex-none px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                <span>{currentUser?.isGuest ? 'Đăng nhập / Đăng ký' : 'Đổi tài khoản'}</span>
              </button>
            </div>
          </div>

          {/* Quick Help: "Hai người kết nối với nhau như thế nào?" */}
          <div className="pt-2">
            <button
              onClick={() => setShowHowToConnect(!showHowToConnect)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-bold border border-indigo-200 dark:border-indigo-800 transition shadow-sm"
            >
              <HelpCircle className="w-4 h-4" />
              <span>👉 Hai người hoặc nhiều người kết nối với nhau như thế nào?</span>
            </button>
          </div>
        </div>

        {/* Accordion: Visual Connection Guide */}
        {showHowToConnect && (
          <div className="p-6 rounded-3xl bg-indigo-50/70 dark:bg-indigo-950/40 border-2 border-indigo-300 dark:border-indigo-800 space-y-4 animate-pop">
            <h3 className="text-base font-black text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
              <Radio className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Hướng Dẫn Kết Nối Thi Đấu 2 Người & Nhiều Người:</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 space-y-2">
                <div className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Wifi className="w-4 h-4" />
                  <span>Cách 1: Phòng Online (2 - 10+ máy)</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  1 bạn bấm <strong>"Tạo Phòng Đấu"</strong> rồi gửi <strong>Mã Phòng</strong> (hoặc link) cho bạn bè qua Zalo/Messenger. Các bạn khác mở link hoặc nhập mã là cùng vào phòng đấu ngay!
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 space-y-2">
                <div className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" />
                  <span>Cách 2: Đấu Nhanh (Cùng 1 máy)</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  2 bạn ngồi trước cùng 1 laptop: Player 1 dùng phím <code>Q, W, E, R</code>, Player 2 dùng phím <code>U, I, O, P</code> hoặc phím số <code>1, 2, 3, 4</code> để tranh tài bấm nhanh.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 space-y-2">
                <div className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  <span>Cách 3: Party Nhóm (3 - 6 người)</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Cả nhóm bạn học nhóm chung 1 thiết bị: Chọn chế độ Party, nhập tên 3 - 6 bạn, hệ thống sẽ luân phiên chấm điểm và xếp hạng từ Top 1 đến Top cuối!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: CHỌN 1 TRONG 2 ĐỀ MÔN THI (CORE REQUIREMENT) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-amber-500 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-amber-500/30">
                1
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Chọn bộ đề môn thi
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              (Hệ thống sẽ lấy ngẫu nhiên 60 câu trong đề bạn chọn)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {SUBJECTS.map((sub) => {
              const isSelected = selectedSubjectId === sub.id;
              const isMnm = sub.id === 'ma-nguon-mo';
              const isDm = sub.id === 'data-mining';

              return (
                <div
                  key={sub.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedSubjectId(sub.id);
                  }}
                  className={`relative p-5 sm:p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? isDm
                        ? 'border-amber-500 bg-amber-50/60 dark:bg-amber-950/40 shadow-xl shadow-amber-500/10 ring-4 ring-amber-500/20'
                        : isMnm
                        ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 shadow-xl shadow-emerald-500/10 ring-4 ring-emerald-500/20'
                        : 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 shadow-xl shadow-indigo-500/10 ring-4 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-soft'
                  }`}
                >
                  {isSelected && (
                    <div className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-white shadow-md ${
                      isDm ? 'bg-amber-600' : isMnm ? 'bg-emerald-600' : 'bg-indigo-600'
                    }`}>
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
                        isDm ? 'bg-gradient-to-tr from-amber-600 to-orange-500' : isMnm ? 'bg-gradient-to-tr from-emerald-600 to-teal-500' : 'bg-gradient-to-tr from-indigo-600 to-violet-500'
                      }`}>
                        {isDm ? <span className="text-xl">⛏️</span> : isMnm ? <Terminal className="w-6 h-6" /> : <Cloud className="w-6 h-6" />}
                      </div>
                      <div>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          isDm
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : isMnm
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                        }`}>
                          {sub.badge}
                        </span>
                        <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                          {sub.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3.5 leading-relaxed">
                      {sub.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400 font-mono">
                      Ngân hàng: {sub.totalQuestions} câu gốc
                    </span>
                    <span className={`font-bold flex items-center gap-1 ${
                      isMnm ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'
                    }`}>
                      <span>Trận đấu: Bốc 60 câu</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: CHỌN HÌNH THỨC SOLO & NHIỀU NGƯỜI */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-purple-500 text-white font-bold text-sm flex items-center justify-center shadow-md shadow-purple-500/30">
              2
            </span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Chọn chế độ Solo & Đấu Nhóm
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Mode 1: ONLINE ROOM (2 - 10+ NGƯỜI) */}
            <div
              onClick={() => {
                sound.playClick();
                setBattleMode('online-room');
              }}
              className={`p-5 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                battleMode === 'online-room'
                  ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-xl shadow-indigo-600/10 ring-4 ring-indigo-600/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                  <Wifi className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>🌐 Phòng Đấu Online</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  2 đến 10+ người chơi trên nhiều điện thoại/máy tính khác nhau! 1 bạn tạo phòng, bạn bè nhập mã phòng để thi đấu trực tiếp.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center justify-between">
                <span>Nhiều người chơi</span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-[10px]">CỰC HOT 🔥</span>
              </div>
            </div>

            {/* Mode 2: Live Duel (2 người cùng 1 máy) */}
            <div
              onClick={() => {
                sound.playClick();
                setBattleMode('live');
              }}
              className={`p-5 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                battleMode === 'live'
                  ? 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/40 shadow-xl shadow-rose-500/10 ring-4 ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  ⚡ Đấu Nhanh (1 Máy)
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  2 bạn ngồi cùng 1 máy tính. Tranh tài bấm phím (QWER vs UIOP). Ai bấm nhanh và đúng hơn sẽ ghi điểm rượt đuổi!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center justify-between">
                <span>2 người chơi</span>
                <span>Trực tiếp</span>
              </div>
            </div>

            {/* Mode 3: Party Nhóm (3 - 6 người trên 1 máy) */}
            <div
              onClick={() => {
                sound.playClick();
                setBattleMode('party');
              }}
              className={`p-5 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                battleMode === 'party'
                  ? 'border-amber-500 bg-amber-50/60 dark:bg-amber-950/40 shadow-xl shadow-amber-500/10 ring-4 ring-amber-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  👥 Party Nhóm (1 Máy)
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Nhóm từ 3 đến 6 bạn ngồi học nhóm chung 1 laptop. Luân phiên trả lời 60 câu và tổng kết bục vinh quang 1, 2, 3!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center justify-between">
                <span>3 - 6 người</span>
                <span>Học nhóm</span>
              </div>
            </div>

            {/* Mode 4: Solo vs AI Bot */}
            <div
              onClick={() => {
                sound.playClick();
                setBattleMode('bot');
              }}
              className={`p-5 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                battleMode === 'bot'
                  ? 'border-cyan-500 bg-cyan-50/60 dark:bg-cyan-950/40 shadow-xl shadow-cyan-500/10 ring-4 ring-cyan-500/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-cyan-100 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-3">
                  <Bot className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  🤖 Solo với Bot AI
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Luyện tập 1 mình khi chưa có bạn bè. Bot AI sẽ tự động phân tích và trả lời theo thời gian thực để so kè điểm số cùng bạn.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-bold text-cyan-600 dark:text-cyan-400 flex items-center justify-between">
                <span>1 người chơi</span>
                <span>3 cấp độ AI</span>
              </div>
            </div>

          </div>
        </div>

        {/* Step 3: GIAO DIỆN THIẾT LẬP THEO CHẾ ĐỘ ĐÃ CHỌN */}

        {/* === PHÂN ĐOẠN CHO ONLINE ROOM (2 - 10+ NGƯỜI) === */}
        {battleMode === 'online-room' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-500/30 shadow-soft space-y-6">
            
            {roomStatus === 'setup' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* CỘT TRÁI: THIẾT LẬP & TẠO / NHẬP MÃ PHÒNG (lg:col-span-5) */}
                <div className="lg:col-span-5 space-y-5 p-5 sm:p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 shadow-sm">
                  {/* Sub-tabs: Tạo Phòng vs Vào Phòng */}
                  <div className="flex border-b border-slate-200 dark:border-slate-700/80">
                    <button
                      onClick={() => setRoomSubTab('create')}
                      className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition flex items-center gap-1.5 ${
                        roomSubTab === 'create'
                          ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                          : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tạo Phòng Mới</span>
                    </button>
                    <button
                      onClick={() => setRoomSubTab('join')}
                      className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition flex items-center gap-1.5 ${
                        roomSubTab === 'join'
                          ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                          : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span>Nhập Mã Phòng</span>
                    </button>
                  </div>

                  {/* Profile info: Name & Avatar */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                        Tên người chơi của bạn:
                      </label>
                      <input 
                        type="text"
                        value={myPlayerName}
                        onChange={(e) => setMyPlayerName(e.target.value)}
                        placeholder="Nhập tên của bạn..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                        Chọn Avatar đại diện:
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {AVATARS.map((av) => (
                          <button
                            key={av}
                            onClick={() => setMyAvatar(av)}
                            className={`w-8 h-8 rounded-xl text-base flex items-center justify-center transition ${
                              myAvatar === av 
                                ? 'bg-indigo-600 text-white scale-110 shadow-md ring-2 ring-indigo-500/40' 
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* SubTab Create Room */}
                  {roomSubTab === 'create' ? (
                    <div className="space-y-3 pt-1">
                      <div className="p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed">
                        ℹ️ Hệ thống sẽ cấp <strong>Mã Phòng 4 số</strong>. Phòng của bạn sẽ tự động hiển thị ở bảng <strong>"Các Phòng Đã Tạo"</strong> bên cạnh để mọi người cùng vào thi đấu!
                      </div>

                      <button
                        onClick={handleCreateOnlineRoom}
                        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black text-sm sm:text-base shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition"
                      >
                        <Plus className="w-5 h-5" />
                        <span>TẠO PHÒNG ĐẤU NHÓM NGAY</span>
                      </button>
                    </div>
                  ) : (
                    /* SubTab Join Room */
                    <div className="space-y-3 pt-1">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">
                          Nhập Mã Phòng 4 Số (Ví dụ: 8829):
                        </label>
                        <input 
                          type="text"
                          value={onlineRoomCode}
                          onChange={(e) => setOnlineRoomCode(e.target.value.trim().toUpperCase())}
                          maxLength={8}
                          placeholder="Ví dụ: 8829..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-base font-mono font-bold tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <button
                        onClick={handleJoinOnlineRoom}
                        className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm sm:text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition"
                      >
                        <Users className="w-5 h-5" />
                        <span>THAM GIA VÀO PHÒNG ĐẤU</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* CỘT PHẢI: CÁC PHÒNG ĐÃ TẠO (GAME LOBBY BROWSER) (lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-5 sm:p-6 rounded-3xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    
                    {/* Header with Title and Live Refresh Button */}
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-700/80">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-sm">
                          <Radio className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-black text-sm sm:text-base text-slate-900 dark:text-white uppercase tracking-wider">
                              CÁC PHÒNG ĐÃ TẠO
                            </h4>
                            <span className="px-2 py-0.5 rounded-full text-xs font-black bg-indigo-600 text-white font-mono shadow-sm">
                              {activeRooms.length}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Sảnh chờ online • Bấm "Vào Phòng" để chơi ngay
                          </p>
                        </div>
                      </div>

                      {/* Nút Làm Mới Các Phòng */}
                      <button
                        onClick={handleRefreshRooms}
                        disabled={isRefreshingRooms}
                        title="Làm mới danh sách phòng online"
                        className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-sm hover:shadow transition flex items-center gap-1.5 active:scale-95 disabled:opacity-70"
                      >
                        <RotateCw className={`w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 ${isRefreshingRooms ? 'animate-spin' : ''}`} />
                        <span>{isRefreshingRooms ? 'Đang tải...' : 'Làm mới'}</span>
                      </button>
                    </div>

                    {/* Room List or Empty State */}
                    {activeRooms.length === 0 ? (
                      <div className="py-8 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700/80 text-center space-y-3 bg-white/50 dark:bg-slate-900/40">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 mx-auto flex items-center justify-center">
                          <Wifi className="w-6 h-6 animate-pulse" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                            Chưa có phòng nào đang mở
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                            Hãy bấm <strong>"TẠO PHÒNG ĐẤU NHÓM"</strong> ở cột bên cạnh để mở phòng, hoặc bấm nút <strong>"Làm mới"</strong> để dò tìm phòng bạn bè!
                          </p>
                        </div>
                        <button
                          onClick={handleRefreshRooms}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition shadow-sm"
                        >
                          <RotateCw className={`w-3.5 h-3.5 ${isRefreshingRooms ? 'animate-spin' : ''}`} />
                          <span>Dò tìm phòng ngay</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                        {activeRooms.map((room) => {
                          const isFull = room.playerCount >= (room.maxPlayers || 10);
                          const isPlaying = room.status === 'playing';
                          const subObj = getSubjectById(room.subjectId);

                          return (
                            <div
                              key={room.code}
                              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 hover:border-indigo-500/80 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-pop"
                            >
                              <div className="space-y-1.5 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono font-black text-xs tracking-wider">
                                    #{room.code}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                                    isPlaying 
                                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                                      : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                  }`}>
                                    {isPlaying ? '🟡 Đang thi đấu' : '🟢 Đang chờ đấu'}
                                  </span>
                                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                    <Users className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{room.playerCount}/{room.maxPlayers || 10}</span>
                                  </span>
                                </div>

                                <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                                  <span className="text-base">{room.hostAvatar || '👑'}</span>
                                  <span className="truncate">Chủ phòng: {room.hostName}</span>
                                </div>

                                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                                  <span className="font-medium text-slate-700 dark:text-slate-300">
                                    {subObj?.name || (room.subjectId === 'ma-nguon-mo' ? 'Mã Nguồn Mở' : 'Điện Toán Đám Mây')}
                                  </span>
                                  <span>•</span>
                                  <span>{room.questionCount} câu</span>
                                  <span>•</span>
                                  <span>{room.secondsPerQuestion === 0 ? 'Vô hạn' : `${room.secondsPerQuestion}s/câu`}</span>
                                  {room.speedBonus && (
                                    <span className="text-amber-600 dark:text-amber-400 font-bold text-[10px]">
                                      ⚡ Thưởng tốc độ
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="shrink-0 flex sm:flex-col items-center justify-end gap-2">
                                <button
                                  onClick={() => handleQuickJoinRoom(room.code)}
                                  disabled={isFull}
                                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 hover:scale-105 active:scale-95 transition flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:hover:scale-100"
                                >
                                  <Zap className="w-4 h-4 fill-current" />
                                  <span>{isFull ? 'Phòng đầy' : 'VÀO PHÒNG'}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* Room Waiting Lobby (When Room is Created/Joined) */}
            {roomStatus === 'waiting' && (
              <div className="space-y-6">
                
                {/* Room Info Header */}
                <div className="p-5 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>Phòng Đấu Đang Mở • Đề: {selectedSub.name} ({onlineQuestions.length || roomQuestionCount} câu)</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black font-mono tracking-widest text-amber-400">
                      {onlineRoomCode}
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        <span>Cloud Realtime: {brokerInfo.activeBroker?.name || 'EMQX Asia'}</span>
                        {brokerInfo.latency && <span className="font-mono text-[10px]">({brokerInfo.latency}ms)</span>}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShow4GShareModal(true)}
                        className="text-[11px] text-cyan-300 hover:text-white underline font-semibold flex items-center gap-1"
                      >
                        <Globe className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Chơi khác mạng (4G)?</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleCopyRoomCode}
                      className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      {copiedRoomCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedRoomCode ? 'Đã chép mã!' : 'Chép mã 4 số'}</span>
                    </button>

                    <button
                      onClick={handleCopyRoomLink}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-md"
                    >
                      {copiedRoomLink ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
                      <span>{copiedRoomLink ? 'Đã chép link phòng!' : 'Gửi link cho bạn bè'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent('open_social_hub', { detail: { tab: 'chat', channel: 'room' } }));
                      }}
                      className="px-3.5 py-2 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition"
                      title="Mở khung chat trong phòng"
                    >
                      <MessageSquare className="w-4 h-4 text-cyan-300" />
                      <span>Chat phòng</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        multiplayer.disconnect();
                        setRoomStatus('setup');
                        if (onRoomStateChange) onRoomStateChange(null, 'online');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-1.5 transition"
                      title="Rời khỏi phòng đấu"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Rời phòng</span>
                    </button>
                  </div>
                </div>

                {/* Players List in Lobby */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-500" />
                      <span>Danh sách người trong phòng ({roomPlayers.length} người):</span>
                    </h4>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          window.dispatchEvent(new CustomEvent('open_social_hub', { detail: { tab: 'online' } }));
                        }}
                        className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-300 dark:border-emerald-800 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition shadow-sm active:scale-95"
                        title="Xem danh sách người đang online để mời thi đấu"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>Mời người online ⚔️</span>
                      </button>

                      {isRoomHost && (
                        <button
                          onClick={handleAddBotToRoom}
                          className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 ml-1"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Thêm Bot AI</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {roomPlayers.map((p, idx) => (
                      <div 
                        key={p.id || idx}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-3 shadow-sm animate-pop"
                      >
                        <span className="text-2xl">{p.avatar || '⚡'}</span>
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-slate-900 dark:text-white truncate flex items-center gap-1">
                            <span>{p.name}</span>
                            {p.isHost && <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                          </div>
                          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>{p.isHost ? 'Chủ phòng 👑' : 'Sẵn sàng'}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Room Settings Controls (Host adjusts / Guests see live sync) */}
                {/* Room Settings Controls (Host adjusts / Guests see live sync) */}
                <div className="p-4 sm:p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-indigo-500" />
                      <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                        Cài Đặt Thông Số Phòng {isRoomHost ? '(Chủ phòng chỉnh)' : '(Đồng bộ từ Chủ phòng)'}
                      </h5>
                    </div>
                    {isRoomHost ? (
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        <span>Bạn là Chủ Phòng</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-700 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <RotateCw className="w-3 h-3 animate-spin" />
                        <span>Đang đồng bộ từ Host</span>
                      </span>
                    )}
                  </div>

                  {/* 1. Số câu hỏi thi đấu (Hỗ trợ > 60 câu và Tùy chỉnh) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <span>📝 Số câu hỏi thi đấu:</span>
                        <strong className="text-indigo-600 dark:text-indigo-400 font-mono text-sm">{roomQuestionCount} câu</strong>
                        {roomQuestionCount > 60 && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold">
                            Nhiều hơn 60 câu 🔥
                          </span>
                        )}
                      </span>
                      {!isRoomHost && <span className="text-slate-400 text-[11px]">(Chủ phòng thiết lập)</span>}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {[10, 20, 30, 40, 50, 60, 80, 100, 150].map((num) => (
                        <button
                          key={num}
                          type="button"
                          disabled={!isRoomHost}
                          onClick={() => handleHostChangeCount(num)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                            roomQuestionCount === num
                              ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-500/40'
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400 disabled:opacity-60'
                          }`}
                        >
                          <span>{num} câu</span>
                          {num === 60 && <span className="text-[9px] opacity-75">★</span>}
                        </button>
                      ))}

                      {/* Nút Chọn Toàn Bộ Câu Trong Môn */}
                      <button
                        type="button"
                        disabled={!isRoomHost}
                        onClick={() => handleHostChangeCount('all')}
                        className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                          roomQuestionCount >= (getStoredQuestions(selectedSubjectId)?.length || 200)
                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md ring-2 ring-purple-500/40'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-purple-700 dark:text-purple-300 hover:border-purple-400 disabled:opacity-60'
                        }`}
                      >
                        <span>Toàn bộ ({getStoredQuestions(selectedSubjectId)?.length || 272}c)</span>
                      </button>
                    </div>

                    {/* Ô nhập số câu tùy ý */}
                    {isRoomHost && (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="number"
                          min={5}
                          max={getStoredQuestions(selectedSubjectId)?.length || 300}
                          placeholder="Hoặc gõ số câu tùy ý (VD: 75, 90)..."
                          value={customQuestionCountInput}
                          onChange={(e) => setCustomQuestionCountInput(e.target.value)}
                          className="flex-1 max-w-xs px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const val = parseInt(customQuestionCountInput, 10);
                            if (val && val >= 5) {
                              handleHostChangeCount(val);
                              setCustomQuestionCountInput('');
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition"
                        >
                          Áp dụng
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 2. Thời gian tổng cả bài thi (Thay vì từng câu!) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <span>⏱️ Thời gian tổng cả bài thi:</span>
                        <strong className="text-indigo-600 dark:text-indigo-400 font-mono text-sm">
                          {roomTotalMinutes === 0 ? 'Vô hạn (Không giới hạn)' : `${roomTotalMinutes} phút`}
                        </strong>
                      </span>
                      {!isRoomHost && <span className="text-slate-400 text-[11px]">(Chủ phòng thiết lập)</span>}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { mins: 10, label: '10 phút' },
                        { mins: 15, label: '15 phút' },
                        { mins: 20, label: '20 phút' },
                        { mins: 30, label: '30 phút (Chuẩn)' },
                        { mins: 45, label: '45 phút' },
                        { mins: 60, label: '60 phút' },
                        { mins: 90, label: '90 phút' },
                        { mins: 0, label: 'Vô hạn (0m)' },
                      ].map((item) => (
                        <button
                          key={item.mins}
                          type="button"
                          disabled={!isRoomHost}
                          onClick={() => handleHostChangeTotalMinutes(item.mins)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                            roomTotalMinutes === item.mins
                              ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-500/40'
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400 disabled:opacity-60'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Chế độ phát đề & Chống nhìn bài (Khác nhau giữa các thành viên) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Chế độ phát đề thi & Chống nhìn bài:</span>
                      </span>
                      {!isRoomHost && <span className="text-slate-400 text-[11px]">(Chủ phòng thiết lập)</span>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        disabled={!isRoomHost}
                        onClick={() => handleHostChangeExamMode('anti-cheat')}
                        className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                          roomExamMode === 'anti-cheat'
                            ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/60 ring-2 ring-emerald-500/40'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 disabled:opacity-60'
                        }`}
                      >
                        <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${roomExamMode === 'anti-cheat' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                        <div className="min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>Đề ngẫu nhiên riêng từng bạn</span>
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                              Khuyên Dùng
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                            Mỗi thành viên nhận 1 bộ câu hỏi khác nhau rút ngẫu nhiên từ kho đề. Ngồi cạnh nhau không thể nhìn bài!
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={!isRoomHost}
                        onClick={() => handleHostChangeExamMode('same-pool')}
                        className={`p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ${
                          roomExamMode === 'same-pool'
                            ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/60 ring-2 ring-indigo-500/40'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 disabled:opacity-60'
                        }`}
                      >
                        <Sparkles className={`w-5 h-5 shrink-0 mt-0.5 ${roomExamMode === 'same-pool' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                        <div className="min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                            Đề chung xáo trộn thứ tự
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                            Cả phòng làm cùng 1 bộ câu hỏi, nhưng xáo trộn ngẫu nhiên thứ tự câu và đáp án.
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* 4. Môn thi đấu & Điểm thưởng tốc độ */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Subject */}
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        📚 Môn thi đấu:
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {SUBJECTS.map((sub) => {
                          const isSelected = selectedSubjectId === sub.id;
                          return (
                            <button
                              key={sub.id}
                              disabled={!isRoomHost}
                              onClick={() => handleHostChangeSubject(sub.id)}
                              className={`p-2.5 rounded-xl border text-left text-xs font-bold transition flex items-center gap-1.5 ${
                                isSelected
                                  ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500'
                                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-indigo-300 disabled:opacity-60'
                              }`}
                            >
                              <span>{sub.id === 'data-mining' ? '⛏️' : sub.id === 'ma-nguon-mo' ? '🐧' : '☁️'}</span>
                              <span className="truncate">{sub.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Speed Bonus Toggle */}
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        ⚡ Thưởng tốc độ (Speed Bonus):
                      </span>
                      <button
                        type="button"
                        disabled={!isRoomHost}
                        onClick={handleHostToggleSpeedBonus}
                        className={`w-full p-2.5 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between ${
                          roomSpeedBonus
                            ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 ring-1 ring-amber-500'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 disabled:opacity-60'
                        }`}
                      >
                        <span className="truncate">Trả lời đúng cộng điểm tốc độ</span>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase shrink-0 ${
                          roomSpeedBonus ? 'bg-amber-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}>
                          {roomSpeedBonus ? 'Bật (+2đ)' : 'Tắt'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Launch Button for Host / Waiting text for guests */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  {isRoomHost ? (
                    <button
                      onClick={handleHostStartOnlineGame}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 text-white font-black text-base sm:text-lg shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3 animate-pulse"
                    >
                      <Play className="w-6 h-6 fill-current" />
                      <span>BẮT ĐẦU TRẬN ĐẤU CHO CẢ PHÒNG ({roomQuestionCount} CÂU)</span>
                    </button>
                  ) : (
                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-center space-y-1">
                      <div className="font-bold text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
                        <Clock className="w-4 h-4 animate-spin text-amber-600" />
                        <span>Đang đợi Chủ Phòng bấm bắt đầu trận đấu...</span>
                      </div>
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        Môn thi: <strong>{selectedSub.name}</strong> • Số câu: <strong>{roomQuestionCount} câu</strong> • Thời gian: <strong>{roomTotalMinutes === 0 ? 'Vô hạn' : `${roomTotalMinutes} phút`}</strong> • Chế độ: <strong>{roomExamMode === 'anti-cheat' ? 'Đề ngẫu nhiên riêng từng bạn 🛡️' : 'Đề chung xáo thứ tự 📑'}</strong>
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* === PHÂN ĐOẠN CHO PARTY 3 - 6 NGƯỜI (1 MÁY) === */}
        {battleMode === 'party' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Thiết lập Party Nhóm ({partyPlayerCount} người):
                </h3>
                <p className="text-xs text-slate-500">Cả nhóm dùng chung 1 máy tính/laptop để thi đấu 60 câu</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Số bạn chơi:</span>
                {[3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setPartyPlayerCount(num)}
                    className={`w-8 h-8 rounded-xl font-bold text-xs transition ${
                      partyPlayerCount === num 
                        ? 'bg-amber-500 text-white shadow-md' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {partyPlayers.map((p, idx) => (
                <div key={p.id} className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">
                    Người chơi #{idx + 1}:
                  </label>
                  <input 
                    type="text"
                    value={p.name}
                    onChange={(e) => {
                      const updated = [...partyPlayers];
                      updated[idx].name = e.target.value;
                      setPartyPlayers(updated);
                    }}
                    placeholder={`Tên bạn ${idx + 1}...`}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-bold text-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleStartBattle}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white font-black text-base shadow-xl shadow-rose-500/20 flex items-center justify-center gap-2"
            >
              <Swords className="w-5 h-5" />
              <span>BẮT ĐẦU PARTY {partyPlayerCount} NGƯỜI (60 CÂU NGẪU NHIÊN)</span>
            </button>
          </div>
        )}

        {/* === PHÂN ĐOẠN CHO LIVE 2 NGƯỜI & BOT === */}
        {(battleMode === 'live' || battleMode === 'turn' || battleMode === 'bot') && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Tên Người chơi 1</span>
                </label>
                <input 
                  type="text"
                  value={player1Name}
                  onChange={(e) => setPlayer1Name(e.target.value)}
                  placeholder="Nhập tên người chơi 1..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  {battleMode === 'bot' ? (
                    <>
                      <Bot className="w-3.5 h-3.5 text-cyan-500" />
                      <span>Cấp độ Bot AI</span>
                    </>
                  ) : (
                    <>
                      <User className="w-3.5 h-3.5 text-rose-500" />
                      <span>Tên Người chơi 2</span>
                    </>
                  )}
                </label>

                {battleMode === 'bot' ? (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'easy', label: 'Tập sự (65%)' },
                      { id: 'medium', label: 'Khá giỏi (80%)' },
                      { id: 'hard', label: 'Thủ khoa (92%)' }
                    ].map((lvl) => (
                      <button
                        key={lvl.id}
                        onClick={() => setBotDifficulty(lvl.id)}
                        className={`px-2.5 py-2.5 rounded-xl text-xs font-bold transition ${
                          botDifficulty === lvl.id
                            ? 'bg-cyan-600 text-white shadow-md'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input 
                    type="text"
                    value={player2Name}
                    onChange={(e) => setPlayer2Name(e.target.value)}
                    placeholder="Nhập tên người chơi 2..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                )}
              </div>

            </div>

            <button
              onClick={handleStartBattle}
              className={`w-full py-4 rounded-2xl font-black text-base sm:text-lg text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                isMaNguonMo
                  ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 shadow-emerald-600/30'
                  : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-700 hover:from-indigo-500 shadow-indigo-600/30'
              }`}
            >
              <Swords className="w-6 h-6 animate-pulse" />
              <span>BẮT ĐẦU TRẬN ĐẤU SOLO (60 CÂU NGẪU NHIÊN)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Recent Solo Battle History */}
        {historyList && historyList.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <History className="w-4 h-4 text-amber-500" />
                <span>Lịch sử các trận Solo gần nhất</span>
              </h3>
              <button
                onClick={() => {
                  clearSoloBattleHistory();
                  setHistoryList([]);
                }}
                className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa lịch sử</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {historyList.slice(0, 6).map((item, idx) => (
                <div 
                  key={item.id || idx}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2 shadow-sm"
                >
                  <div className="flex items-center justify-between text-slate-500 font-mono">
                    <span>{item.subjectName}</span>
                    <span>{item.date ? new Date(item.date).toLocaleDateString('vi-VN') : ''}</span>
                  </div>

                  <div className="flex items-center justify-between font-bold text-sm">
                    <span>{item.p1Name} ({item.p1Score}đ)</span>
                    <span className="text-slate-400 font-mono text-xs">VS</span>
                    <span>{item.p2Name} ({item.p2Score}đ)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CROSS-NETWORK 4G SHARING MODAL */}
        {show4GShareModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-6 text-white space-y-4 animate-pop">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <Globe className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-base">Chia Sẻ Phòng Cho Bạn Bè 4G</h3>
                </div>
                <button
                  onClick={() => setShow4GShareModal(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-emerald-300 mb-0.5">Realtime Đa Mạng Hoạt Động 100%</h5>
                    <p className="text-slate-300 text-[11px]">
                      Mọi hành động thi đấu, nộp bài, điểm số được đồng bộ qua máy chủ Cloud Realtime EMQX Asia siêu tốc, không bị chặn bởi mạng 4G/5G.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-bold text-white flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-cyan-400" />
                    <span>Lưu ý khi mở web từ máy tính nội bộ:</span>
                  </h5>
                  <p className="text-slate-400">
                    Bạn vừa chép link dạng <code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">localhost</code> hoặc <code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">192.168.x.x</code>. Điện thoại dùng 4G bên ngoài sẽ không truy cập được IP này.
                  </p>
                  <p className="text-slate-400">
                    Để tạo đường link công khai cho bạn bè trên điện thoại vào được web, bạn hãy mở Terminal tại thư mục dự án và chạy:
                  </p>

                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-amber-400">npm run share</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText('npm run share');
                        setCopiedShareCmd(true);
                        sound.playStreak();
                        setTimeout(() => setCopiedShareCmd(false), 2500);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold transition flex items-center gap-1"
                    >
                      {copiedShareCmd ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedShareCmd ? 'Đã chép!' : 'Chép lệnh'}</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Terminal sẽ cung cấp link công khai dạng <span className="text-cyan-300 font-mono">https://xyz.loca.lt</span>. Bạn chỉ cần gửi link kèm mã phòng <strong className="text-amber-300 font-mono">#{onlineRoomCode}</strong> là bạn bè có thể vào chiến ngay!
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setShow4GShareModal(false)}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-md"
                >
                  Đã hiểu, quay lại phòng chờ
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: ONLINE MULTIPLAYER GAMEPLAY (2 - 10+ PLAYERS REALTIME)
  // -------------------------------------------------------------
  // -------------------------------------------------------------
  // RENDER: ONLINE MULTIPLAYER GAMEPLAY (2 - 10+ PLAYERS REALTIME)
  // ĐUA RANK SOLO CÙNG NHAU: LÀM BÀI ĐỘC LẬP, HIỆN ĐÁP ÁN NGAY, ĐẾM NGƯỢC TỔNG THỜI GIAN
  // -------------------------------------------------------------
  if (gameStage === 'online-game') {
    const totalExamQ = myExamQuestions.length || roomQuestionCount || 60;
    const currentQ = myExamQuestions[myExamCurrentIndex];

    if (!currentQ && myExamQuestions.length > 0) {
      return (
        <div className="max-w-xl mx-auto py-16 text-center space-y-4">
          <Clock className="w-10 h-10 animate-spin text-indigo-600 mx-auto" />
          <p className="font-bold text-sm text-slate-700 dark:text-slate-300">Đang chuẩn bị đề thi độc lập...</p>
        </div>
      );
    }

    const myAnswerInfo = myExamAnswers[myExamCurrentIndex];
    const hasAnsweredCurrent = myAnswerInfo !== undefined;
    const answeredTotalCount = Object.keys(myExamAnswers).length;

    // Time formatting
    const minutesLeft = Math.floor(myExamRemainingSeconds / 60);
    const secondsLeft = myExamRemainingSeconds % 60;
    const timeDisplay = `${minutesLeft.toString().padStart(2, '0')}:${secondsLeft.toString().padStart(2, '0')}`;

    // Leaderboard sorted by score
    const sortedPlayers = [...roomPlayers].sort((a, b) => (b.score || 0) - (a.score || 0));

    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-5 animate-fade-in">
        
        {/* Top Header: Online Room Banner, Total Exam Countdown Timer, and Score */}
        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            
            {/* Room info */}
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs sm:text-sm font-black text-amber-400 font-mono tracking-wider">
                PHÒNG: #{onlineRoomCode}
              </span>
              <span className="text-xs text-slate-400">
                • {selectedSub.name} ({totalExamQ} câu)
              </span>
              {roomExamMode === 'anti-cheat' && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Đề riêng chống nhìn bài</span>
                </span>
              )}
            </div>

            {/* Total Exam Countdown Timer */}
            <div className="flex items-center gap-3">
              {roomTotalMinutes > 0 ? (
                <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-2xl font-mono text-sm sm:text-base font-black border ${
                  myExamRemainingSeconds <= 120 
                    ? 'bg-rose-950/80 border-rose-500 text-rose-300 animate-pulse' 
                    : 'bg-white/10 border-white/15 text-amber-300'
                }`}>
                  <Clock className={`w-4 h-4 ${myExamRemainingSeconds <= 120 ? 'animate-spin text-rose-400' : 'text-amber-400'}`} />
                  <span>{timeDisplay}</span>
                  <span className="text-[10px] opacity-70 font-sans font-normal hidden sm:inline">(tổng bài thi)</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Vô hạn thời gian</span>
                </div>
              )}

              {/* My Score Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-indigo-600/40 border border-indigo-400 text-white font-bold text-xs sm:text-sm">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{myExamScore}đ</span>
                <span className="text-[11px] text-indigo-200">({myExamCorrectCount}c đúng)</span>
              </div>
            </div>

          </div>

          {/* SẢNH ĐUA XẾP HẠNG THỜI GIAN THỰC (REAL-TIME LIVE LEADERBOARD & PROGRESS RACE) */}
          <div className="space-y-2 pt-1 border-t border-slate-800/80">
            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span className="font-bold flex items-center gap-1.5 text-slate-300">
                <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Bảng Đua Rank Trực Tiếp ({sortedPlayers.length} người chơi):</span>
              </span>
              <span className="text-[11px] text-slate-500">Cập nhật điểm & tiến độ từng giây</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {sortedPlayers.map((p, idx) => {
                const isMe = p.name === myPlayerName;
                const pAnswered = p.answeredCount || 0;
                const pProgressPercent = Math.min(100, Math.round((pAnswered / (totalExamQ || 1)) * 100));
                const rankLabels = ['🥇', '🥈', '🥉'];
                const rankIcon = rankLabels[idx] || `#${idx + 1}`;

                return (
                  <div 
                    key={p.id || idx}
                    className={`p-2.5 rounded-2xl border transition-all space-y-1.5 ${
                      isMe 
                        ? 'bg-indigo-600/30 border-indigo-400 text-white ring-2 ring-indigo-400/40 font-bold shadow-md' 
                        : 'bg-slate-800/70 border-slate-700/80 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-sm">{rankIcon}</span>
                        <span className="text-base">{p.avatar || '⚡'}</span>
                        <span className="truncate font-bold">
                          {p.name} {isMe ? '(Bạn)' : ''}
                        </span>
                        {p.isHost && <Crown className="w-3 h-3 text-amber-400 shrink-0" />}
                      </div>

                      <div className="flex items-center gap-1 shrink-0 font-mono font-black text-amber-300">
                        <span>{p.score || 0}đ</span>
                      </div>
                    </div>

                    {/* Progress Bar & Status */}
                    <div className="space-y-1">
                      <div className="w-full h-1.5 rounded-full bg-slate-700 overflow-hidden flex">
                        <div 
                          className={`h-full transition-all duration-500 ${
                            isMe ? 'bg-gradient-to-r from-emerald-400 to-teal-300' : 'bg-gradient-to-r from-indigo-400 to-cyan-400'
                          }`}
                          style={{ width: `${pProgressPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>Đúng: {p.correctCount || 0}c</span>
                        <span>{p.isFinished ? '🏁 Đã nộp' : `${pAnswered}/${totalExamQ}c (${pProgressPercent}%)`}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Question Box */}
        {currentQ ? (
          <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-lg space-y-6">
            
            {/* Question meta header */}
            <div className="flex items-center justify-between text-xs text-slate-500 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold font-mono">
                  Câu {myExamCurrentIndex + 1} / {totalExamQ}
                </span>
                <span className="font-mono text-slate-400">Mã #{currentQ.id}</span>
              </div>

              {currentQ.part && (
                <span className="text-slate-400 font-medium truncate max-w-xs">{currentQ.part}</span>
              )}
            </div>

            {/* Question Content */}
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
              {currentQ.question}
            </h3>

            {/* Question Image if present */}
            {currentQ.image && (
              <div className="my-3 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-2 sm:p-4 flex flex-col items-center">
                <img 
                  src={currentQ.image} 
                  alt="Hình minh họa câu hỏi" 
                  className="max-h-72 w-auto object-contain rounded-xl cursor-zoom-in"
                  onClick={() => setZoomedImage(currentQ.image)}
                />
                <span className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                  <ZoomIn className="w-3 h-3" /> Bấm vào ảnh để phóng to
                </span>
              </div>
            )}

            {/* 4 Options Grid (Bấm vào hiện ngay đáp án đúng/sai như Ôn thi!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQ.options.map((opt, optIdx) => {
                const letter = letters[optIdx];
                const isSelectedByMe = myAnswerInfo?.selectedOption === optIdx;
                const isCorrectAnswer = optIdx === currentQ.correctAnswer;

                let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/60";

                if (hasAnsweredCurrent) {
                  if (isCorrectAnswer) {
                    btnStyle = "bg-emerald-600 text-white border-emerald-500 font-bold ring-2 ring-emerald-500/50 shadow-md";
                  } else if (isSelectedByMe && !myAnswerInfo.isCorrect) {
                    btnStyle = "bg-rose-600 text-white border-rose-500 font-bold ring-2 ring-rose-500/50 shadow-md";
                  } else {
                    btnStyle = "opacity-45 bg-slate-100 dark:bg-slate-800/50 text-slate-400 border-transparent";
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasAnsweredCurrent || myExamFinished}
                    onClick={() => handleAnswerOnlineQuestion(optIdx)}
                    className={`p-4 rounded-2xl border text-left text-sm transition-all flex items-start gap-3 disabled:cursor-default ${btnStyle}`}
                  >
                    <span className={`w-7 h-7 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                      hasAnsweredCurrent && isCorrectAnswer 
                        ? 'bg-white/20 text-white' 
                        : hasAnsweredCurrent && isSelectedByMe
                          ? 'bg-white/20 text-white'
                          : 'bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                    }`}>
                      {hasAnsweredCurrent && isCorrectAnswer ? '✓' : (hasAnsweredCurrent && isSelectedByMe ? '✕' : letter)}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback & Explanation Card (Hiện ngay sau khi chọn đáp án) */}
            {hasAnsweredCurrent && (
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 animate-pop ${
                myAnswerInfo.isCorrect 
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200' 
                  : 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-200'
              }`}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    {myAnswerInfo.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                    <span className="font-extrabold text-sm sm:text-base">
                      {myAnswerInfo.isCorrect 
                        ? `Chính xác! (+${myAnswerInfo.points} điểm)` 
                        : `Chưa chính xác! (Đáp án chuẩn: ${letters[currentQ.correctAnswer]})`}
                    </span>
                  </div>

                  <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 shadow-sm">
                    Đáp án đúng: <strong>{letters[currentQ.correctAnswer]}. {currentQ.options[currentQ.correctAnswer]}</strong>
                  </span>
                </div>

                {currentQ.explanation && (
                  <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60">
                    💡 <strong>Giải thích:</strong> {currentQ.explanation}
                  </div>
                )}
              </div>
            )}

            {/* Navigation and Submission Action Controls */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between flex-wrap gap-3">
              
              {/* Previous Question Button */}
              <button
                type="button"
                disabled={myExamCurrentIndex === 0}
                onClick={() => {
                  sound.playClick();
                  setMyExamCurrentIndex(prev => Math.max(0, prev - 1));
                  window.scrollTo({ top: 100, behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold transition flex items-center gap-1.5 disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              {/* Question Map Palette Toggle */}
              <button
                type="button"
                onClick={() => setShowQuestionPalette(!showQuestionPalette)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold transition flex items-center gap-2"
              >
                <Grid className="w-4 h-4 text-indigo-500" />
                <span>Bảng câu hỏi ({answeredTotalCount}/{totalExamQ})</span>
              </button>

              <div className="flex items-center gap-2">
                {/* Next Question Button */}
                {myExamCurrentIndex + 1 < totalExamQ ? (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setMyExamCurrentIndex(prev => Math.min(totalExamQ - 1, prev + 1));
                      window.scrollTo({ top: 100, behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition flex items-center gap-1.5 shadow-md"
                  >
                    <span>Câu tiếp theo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfirmSubmit(true)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black transition flex items-center gap-1.5 shadow-md animate-pulse"
                  >
                    <span>Nộp bài chung cuộc</span>
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}

                {/* Submit Early Button */}
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(true)}
                  className="px-3.5 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold transition flex items-center gap-1"
                  title="Nộp bài và hoàn thành thi đấu"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Nộp bài sớm</span>
                </button>
              </div>

            </div>

            {/* Collapsible Question Palette Drawer */}
            {showQuestionPalette && (
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3 animate-pop">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                    Bản Đồ Câu Hỏi (Nhấn để chuyển nhanh):
                  </span>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Đúng
                    </span>
                    <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span> Sai
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"></span> Chưa làm
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-15 gap-1.5 max-h-56 overflow-y-auto pr-1">
                  {myExamQuestions.map((q, qIdx) => {
                    const ans = myExamAnswers[qIdx];
                    const isCurrent = qIdx === myExamCurrentIndex;

                    let pillClass = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300";
                    if (ans !== undefined) {
                      if (ans.isCorrect) pillClass = "bg-emerald-600 text-white border-emerald-500 font-bold";
                      else pillClass = "bg-rose-600 text-white border-rose-500 font-bold";
                    }

                    return (
                      <button
                        key={q.id || qIdx}
                        type="button"
                        onClick={() => {
                          setMyExamCurrentIndex(qIdx);
                          setShowQuestionPalette(false);
                          window.scrollTo({ top: 100, behavior: 'smooth' });
                        }}
                        className={`h-8 rounded-lg text-xs font-mono font-bold border transition flex items-center justify-center ${pillClass} ${
                          isCurrent ? 'ring-2 ring-indigo-500 scale-105 z-10' : 'hover:scale-105'
                        }`}
                      >
                        {qIdx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        ) : null}

        {/* Modal Confirm Submit */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 animate-pop">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>

              <div className="text-center space-y-1.5">
                <h4 className="text-lg font-black text-slate-900 dark:text-white">
                  Xác nhận nộp bài thi?
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Bạn đã làm <strong>{answeredTotalCount}</strong> / <strong>{totalExamQ}</strong> câu hỏi.
                  {answeredTotalCount < totalExamQ && (
                    <span className="block text-rose-500 font-semibold mt-1">
                      ⚠️ Còn {totalExamQ - answeredTotalCount} câu bạn chưa chọn đáp án!
                    </span>
                  )}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono text-center text-slate-700 dark:text-slate-300">
                Điểm số tạm tính: <strong>{myExamScore} điểm</strong> ({myExamCorrectCount} câu đúng)
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Làm tiếp
                </button>
                <button
                  type="button"
                  onClick={() => handleFinishMyExam(false)}
                  className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-lg shadow-emerald-600/30 transition"
                >
                  Nộp bài ngay 🏁
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: PARTY MODE GAMEPLAY (3 - 6 PLAYERS ON 1 DEVICE)
  // -------------------------------------------------------------
  if (gameStage === 'party-game') {
    const currentQ = battleQuestions[currentQuestionIndex];
    if (!currentQ) return null;
    const currentP = partyPlayers[activePartyPlayerIndex];
    const totalQ = battleQuestions.length;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fade-in">
        <div className="p-5 rounded-3xl bg-amber-500 text-white shadow-xl flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-xl font-black">
              #{activePartyPlayerIndex + 1}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                Lượt trả lời của:
              </span>
              <h2 className="text-xl font-black text-white">{currentP.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md">
              Câu {currentQuestionIndex + 1} / {totalQ}
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md">
              Điểm: {currentP.score}đ
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-lg space-y-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
            {currentQ.question}
          </h3>

          <div className="space-y-3">
            {currentQ.options.map((opt, optIdx) => (
              <button
                key={optIdx}
                onClick={() => handleSelectPartyOption(optIdx)}
                className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-amber-400 text-left text-sm transition-all flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                  {letters[optIdx]}
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: LIVE DUEL 2 PLAYERS (SAME DEVICE)
  // -------------------------------------------------------------
  if (gameStage === 'live-game') {
    const currentQ = battleQuestions[currentQuestionIndex];
    if (!currentQ) return null;

    const totalQuestions = battleQuestions.length;
    const totalCurrentPoints = (p1Score + p2Score) || 1;
    const p1SharePercent = Math.max(10, Math.min(90, Math.round((p1Score / totalCurrentPoints) * 100)));

    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-5 animate-fade-in">
        
        {/* Scoreboard */}
        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 text-white shadow-2xl border border-slate-800 space-y-4">
          <div className="grid grid-cols-3 items-center">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center font-black text-lg shadow-lg">
                P1
              </div>
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-black text-emerald-400 truncate block">
                  {player1Name}
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-black text-white font-mono">{p1Score}</span>
                  <span className="text-[11px] text-slate-400">đ ({p1CorrectCount}c)</span>
                </div>
              </div>
            </div>

            <div className="text-center space-y-1">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15">
                <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Câu {currentQuestionIndex + 1} / {totalQuestions}</span>
              </div>
              
              {liveSecondsPerQuestion > 0 && (
                <div className="flex items-center justify-center gap-1.5 font-mono text-sm sm:text-base font-bold">
                  <Clock className={`w-4 h-4 ${questionTimer <= 5 ? 'text-rose-400 animate-spin' : 'text-amber-400'}`} />
                  <span className={questionTimer <= 5 ? 'text-rose-400 font-black' : 'text-white'}>
                    {questionTimer}s
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 text-right">
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-black text-rose-400 truncate block">
                  {battleMode === 'bot' ? `Bot AI (${botDifficulty})` : player2Name}
                </span>
                <div className="flex items-baseline justify-end gap-1.5">
                  <span className="text-[11px] text-slate-400">({p2CorrectCount}c)</span>
                  <span className="text-2xl sm:text-3xl font-black text-white font-mono">{p2Score}</span>
                  <span className="text-[11px] text-slate-400">đ</span>
                </div>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center font-black text-lg shadow-lg">
                {battleMode === 'bot' ? 'AI' : 'P2'}
              </div>
            </div>

          </div>

          <div className="space-y-1">
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex border border-slate-700/60 shadow-inner">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" style={{ width: `${p1SharePercent}%` }} />
              <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-500" style={{ width: `${100 - p1SharePercent}%` }} />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
              <span>{p1Score > 0 ? `${Math.round((p1Score / totalCurrentPoints) * 100)}%` : '50%'}</span>
              <span className="text-xs text-slate-500">Giằng co điểm số</span>
              <span>{p2Score > 0 ? `${Math.round((p2Score / totalCurrentPoints) * 100)}%` : '50%'}</span>
            </div>
          </div>
        </div>

        {/* Question Content Box */}
        <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft-lg space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono">Bộ đề: {selectedSub.name} • Câu #{currentQ.id}</span>
            {currentQ.part && <span className="hidden sm:inline font-medium text-slate-400 truncate">{currentQ.part}</span>}
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
            {currentQ.question}
          </h3>

          {currentQ.image && (
            <div className="my-3 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-2 sm:p-4 flex flex-col items-center">
              <img src={currentQ.image} alt="Hình minh họa" className="max-h-72 w-auto object-contain rounded-xl cursor-zoom-in" onClick={() => setZoomedImage(currentQ.image)} />
            </div>
          )}

          {isQuestionRevealed && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 animate-pop">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-emerald-600 text-white">
                  Đáp án chuẩn: {letters[currentQ.correctAnswer]}. {currentQ.options[currentQ.correctAnswer]}
                </span>
                <button
                  onClick={handleNextLiveQuestion}
                  className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-bold shadow-md hover:scale-105 transition flex items-center gap-1.5"
                >
                  <span>{currentQuestionIndex + 1 < totalQuestions ? 'Câu tiếp theo' : 'Xem kết quả chung cuộc'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {currentQ.explanation && (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  💡 <strong>Giải thích:</strong> {currentQ.explanation}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Dual Answer Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* P1 Controls */}
          <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50/50 dark:bg-emerald-950/20 border-2 border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-400">
                {player1Name} (Phím Q, W, E, R)
              </span>
              {p1ChoiceLocked && !isQuestionRevealed && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã chọn 🔒</span>
                </span>
              )}
            </div>

            <div className="space-y-2">
              {currentQ.options.map((opt, optIdx) => {
                const letter = letters[optIdx];
                const keyHint = ['Q', 'W', 'E', 'R'][optIdx];
                const isSelected = p1LiveChoice === optIdx;
                const isCorrectAns = optIdx === currentQ.correctAnswer;

                let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-400";
                if (isQuestionRevealed) {
                  if (isCorrectAns) btnStyle = "bg-emerald-500 text-white border-emerald-500 ring-2 ring-emerald-500/40 font-bold";
                  else if (isSelected) btnStyle = "bg-rose-500 text-white border-rose-500";
                  else btnStyle = "opacity-50 bg-slate-100 dark:bg-slate-800 text-slate-400";
                } else if (isSelected) btnStyle = "bg-emerald-600 text-white border-emerald-600 font-bold";

                return (
                  <button
                    key={optIdx}
                    disabled={p1ChoiceLocked || isQuestionRevealed}
                    onClick={() => handleSelectOptionP1(optIdx)}
                    className={`w-full p-3 rounded-2xl border text-left text-xs sm:text-sm transition flex items-start gap-2.5 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 font-bold text-xs flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {keyHint && <span className="text-[10px] font-mono opacity-60">[{keyHint}]</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* P2 Controls */}
          <div className="p-4 sm:p-5 rounded-3xl bg-rose-50/50 dark:bg-rose-950/20 border-2 border-rose-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-rose-700 dark:text-rose-400">
                {battleMode === 'bot' ? `Bot AI (${botDifficulty})` : `${player2Name} (Phím U, I, O, P / 1, 2, 3, 4)`}
              </span>
              {p2ChoiceLocked && !isQuestionRevealed && (
                <span className="text-xs font-bold text-rose-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã chọn 🔒</span>
                </span>
              )}
            </div>

            <div className="space-y-2">
              {currentQ.options.map((opt, optIdx) => {
                const letter = letters[optIdx];
                const keyHint = ['U', 'I', 'O', 'P'][optIdx];
                const isSelected = p2LiveChoice === optIdx;
                const isCorrectAns = optIdx === currentQ.correctAnswer;

                let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-rose-400";
                if (isQuestionRevealed) {
                  if (isCorrectAns) btnStyle = "bg-emerald-500 text-white border-emerald-500 ring-2 ring-emerald-500/40 font-bold";
                  else if (isSelected) btnStyle = "bg-rose-500 text-white border-rose-500";
                  else btnStyle = "opacity-50 bg-slate-100 dark:bg-slate-800 text-slate-400";
                } else if (isSelected) btnStyle = "bg-rose-600 text-white border-rose-600 font-bold";

                return (
                  <button
                    key={optIdx}
                    disabled={p2ChoiceLocked || isQuestionRevealed || battleMode === 'bot'}
                    onClick={() => handleSelectOptionP2(optIdx)}
                    className={`w-full p-3 rounded-2xl border text-left text-xs sm:text-sm transition flex items-start gap-2.5 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-rose-100 text-rose-800 dark:bg-rose-950 font-bold text-xs flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {keyHint && battleMode !== 'bot' && <span className="text-[10px] font-mono opacity-60">[{keyHint}]</span>}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: FINAL SHOWDOWN RESULTS (PODIUM FOR MULTIPLAYER)
  // -------------------------------------------------------------
  if (gameStage === 'result') {
    const isOnline = battleMode === 'online-room';
    const isParty = battleMode === 'party';

    let sortedFinalPlayers = [];
    if (isOnline) {
      sortedFinalPlayers = [...roomPlayers].sort((a, b) => b.score - a.score);
    } else if (isParty) {
      sortedFinalPlayers = [...partyPlayers].sort((a, b) => b.score - a.score);
    } else {
      sortedFinalPlayers = [
        { name: player1Name, score: p1Score, correct: p1CorrectCount },
        { name: battleMode === 'bot' ? 'Bot AI' : player2Name, score: p2Score, correct: p2CorrectCount }
      ].sort((a, b) => b.score - a.score);
    }

    const winner = sortedFinalPlayers[0];

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
        
        {/* Victory Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-amber-600 via-rose-600 to-indigo-800 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto shadow-2xl">
              <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300 animate-bounce" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white/20 uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              <span>VINH DANH NGƯỜI CHIẾN THẮNG</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              🏆 {winner?.name?.toUpperCase()} ĐẠT TOP 1!
            </h1>

            <p className="text-white/85 text-xs sm:text-sm max-w-lg mx-auto">
              Trận đấu 60 câu hỏi môn <strong>{selectedSub.name}</strong> đã hoàn thành xuất sắc!
            </p>
          </div>
        </div>

        {/* Podium for top 3 */}
        {sortedFinalPlayers.length >= 2 && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft space-y-4">
            <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Bảng Xếp Hạng Chung Cuộc:</span>
            </h3>

            <div className="space-y-2">
              {sortedFinalPlayers.map((p, idx) => {
                const rankIcons = ['🥇', '🥈', '🥉'];
                const rankText = rankIcons[idx] || `#${idx + 1}`;

                return (
                  <div 
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-center justify-between transition ${
                      idx === 0 
                        ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30 font-bold' 
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{rankText}</span>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{p.name}</span>
                          {idx === 0 && <Crown className="w-4 h-4 text-amber-500" />}
                        </div>
                        <span className="text-xs text-slate-500">
                          {p.correctCount !== undefined 
                            ? `Đúng ${p.correctCount}/${onlineQuestions.length || roomQuestionCount || 60} câu` 
                            : (p.correct !== undefined ? `Đúng ${p.correct}/${totalQuestions || 60} câu` : '')}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-black font-mono text-indigo-600 dark:text-indigo-400">
                        {p.score} điểm
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col items-center gap-3 pt-2">
          {isOnline && (
            isRoomHost ? (
              <div className="w-full max-w-lg space-y-2 text-center">
                <button
                  onClick={handleHostPlayAgainSameRoom}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 text-white font-black text-sm sm:text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3 animate-pulse hover:scale-[1.02] transition"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>🔄 CẢ PHÒNG CHƠI VÁN MỚI (Giữ nguyên Phòng #{onlineRoomCode})</span>
                </button>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Chủ phòng bấm nút này sẽ tự động xáo trộn {roomQuestionCount} câu hỏi mới và đưa <strong>TẤT CẢ người chơi</strong> trong phòng cùng quay về sảnh chuẩn bị ván tiếp theo!
                </p>
              </div>
            ) : (
              <div className="w-full max-w-lg p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-center space-y-1.5 animate-pulse">
                <div className="font-bold text-sm text-indigo-900 dark:text-indigo-200 flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
                  <span>Đang đợi Chủ phòng bấm Chơi lại ván mới...</span>
                </div>
                <p className="text-xs text-indigo-700 dark:text-indigo-300">
                  Cả phòng sẽ <strong>TỰ ĐỘNG cùng quay về phòng #{onlineRoomCode}</strong> để tiếp tục thi đấu ván tiếp theo, bạn không cần nhập lại mã hay làm gì cả!
                </p>
              </div>
            )
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            {isOnline ? (
              <button
                onClick={() => {
                  multiplayer.disconnect();
                  setGameStage('lobby');
                  setRoomStatus('setup');
                  if (onRoomStateChange) onRoomStateChange(null, 'online');
                }}
                className="px-5 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-2"
              >
                <span>🚪 Rời phòng về Sảnh</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setGameStage('lobby');
                  setRoomStatus('setup');
                }}
                className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tạo trận đấu mới (Rút {roomQuestionCount} câu khác)</span>
              </button>
            )}

            <button
              onClick={onGoHome}
              className="px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Về Trang Chủ
            </button>
          </div>
        </div>

      </div>
    );
  }

  return null;
}
