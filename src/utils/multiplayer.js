/**
 * GLOBAL REALTIME MULTIPLAYER CLIENT
 * Hỗ trợ kết nối đa mạng (Khác mạng Wi-Fi, 4G, 5G, mọi nơi trên Internet)
 * Sử dụng Cloud Realtime WSS Broker toàn cầu (HiveMQ / EMQX Secure WebSocket)
 * Kèm BroadcastChannel dự phòng cho cùng máy / nhiều tab.
 */

import { createResilientMqttClient } from './realtimeBroker.js';


export function getLocalActiveRooms() {
  try {
    const raw = localStorage.getItem('cloud_quiz_local_active_rooms');
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const now = Date.now();
    const clean = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (now - (v.lastSeen || 0) < 12000) {
        clean[k] = v;
      }
    }
    return clean;
  } catch (e) {
    return {};
  }
}

export function saveLocalActiveRoom(roomData) {
  try {
    const rooms = getLocalActiveRooms();
    rooms[roomData.roomCode] = { ...roomData, lastSeen: Date.now() };
    localStorage.setItem('cloud_quiz_local_active_rooms', JSON.stringify(rooms));
  } catch (e) {}
}

export function removeLocalActiveRoom(roomCode) {
  try {
    const rooms = getLocalActiveRooms();
    delete rooms[roomCode];
    localStorage.setItem('cloud_quiz_local_active_rooms', JSON.stringify(rooms));
  } catch (e) {}
}

class GlobalMultiplayerClient {
  constructor() {
    this.client = null;
    this.bc = null;
    this.lobbyBc = null;
    this.roomCode = null;
    this.player = null;
    this.isHost = false;
    this.listeners = new Map();
    this.connected = false;
    this.currentTopicPrefix = '';
    this.playersMap = new Map();
    this.roomData = null;
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).delete(callback);
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(cb => {
        try {
          cb(data);
        } catch (e) {
          console.error(`Lỗi listener ${event}:`, e);
        }
      });
    }
  }

  connect(roomCode, player, options = {}) {
    this.disconnect();

    this.roomCode = roomCode.trim().toUpperCase();
    this.player = player;
    this.isHost = !!options.isHost;
    this.currentTopicPrefix = `cloud_quiz_v2_rooms/${this.roomCode}`;
    this.playersMap = new Map();

    // 1. BroadcastChannel for instant local tab sync
    try {
      if (typeof window !== 'undefined' && window.BroadcastChannel) {
        this.bc = new BroadcastChannel(`cloud_quiz_bc_${this.roomCode}`);
        this.bc.onmessage = (evt) => {
          this.handleIncomingRawMessage(evt.data);
        };
      }
    } catch (e) {}

    // 2. Connect to Global Resilient Realtime Broker (Bypass NAT / 4G / khác mạng)
    try {
      this.client = createResilientMqttClient(`quiz_${player.id}`);

      this.client.on('connect', ({ broker, latency }) => {
        this.connected = true;
        this.emit('connected', { mode: 'cloud_mqtt', broker: broker.name, latency });

        if (this.isHost) {
          // Host registers itself
          this.playersMap.set(player.id, {
            ...player,
            score: 0,
            correctCount: 0,
            hasAnswered: false,
            currentAnswer: null,
            answers: {}
          });

          this.roomData = {
            code: this.roomCode,
            hostId: player.id,
            subjectId: options.subjectId || 'ma-nguon-mo',
            questions: options.questions || [],
            status: 'lobby',
            currentQuestionIndex: 0,
            showAnswer: false
          };

          // Host subscribes to client action messages from guests
          this.client.subscribe(`${this.currentTopicPrefix}/actions`, (err) => {
            if (!err) {
              this.broadcastHostState();
              this.broadcastLobbyAnnouncement();
            }
          });

          // Also subscribe to host topic to stay in sync
          this.client.subscribe(`${this.currentTopicPrefix}/host`);

          // Host subscribes to lobby room requests (when other players hit 'Refresh')
          this.client.subscribe('cloud_quiz_v2_lobby/requests');

          // Host creates local BroadcastChannel for zero-latency lobby discovery across tabs
          try {
            if (typeof window !== 'undefined' && window.BroadcastChannel) {
              this.lobbyBc = new BroadcastChannel('cloud_quiz_lobby_discovery');
              this.lobbyBc.onmessage = (evt) => {
                if (evt.data && evt.data.type === 'REQUEST_ROOMS') {
                  this.broadcastLobbyAnnouncement();
                }
              };
            }
          } catch (e) {}

          // Announce room to lobby immediately
          this.broadcastLobbyAnnouncement();

          // Periodic broadcast so newly joined guests on 4G get current state immediately & lobby heartbeat
          this.pingInterval = setInterval(() => {
            if (this.isHost && this.roomData) {
              if (this.roomData.status === 'lobby') {
                this.broadcastHostState();
              }
              this.broadcastLobbyAnnouncement();
            }
          }, 3000);

        } else {
          // Guest subscribes to Host broadcasts
          this.client.subscribe(`${this.currentTopicPrefix}/host`, (err) => {
            if (!err) {
              // Send JOIN action to Host
              this.publishAction({
                type: 'JOIN',
                player
              });
            }
          });

          // Guest re-sends join every 2s until room_update received
          this.joinRetryInterval = setInterval(() => {
            if (!this.roomData && this.client && this.client.connected) {
              this.publishAction({ type: 'JOIN', player });
            } else {
              clearInterval(this.joinRetryInterval);
            }
          }, 2000);
        }
      });

      this.client.on('message', (topic, message) => {
        try {
          if (topic === 'cloud_quiz_v2_lobby/requests') {
            const data = JSON.parse(message.toString());
            if (data.type === 'REQUEST_ROOMS' && this.isHost) {
              this.broadcastLobbyAnnouncement();
            }
            return;
          }
          const rawStr = message.toString();
          this.handleIncomingRawMessage(JSON.parse(rawStr));
        } catch (e) {}
      });

      this.client.on('error', (err) => {
        console.warn('Lỗi Cloud Broker, chuyển sang local/bc:', err);
      });

      this.client.on('offline', () => {
        this.connected = false;
        this.emit('disconnected', {});
      });

    } catch (e) {
      console.error('Không thể khởi tạo MQTT client:', e);
    }
  }

  // Publish message to Host or to all
  publishAction(actionData) {
    const payload = {
      ...actionData,
      roomCode: this.roomCode,
      senderId: this.player?.id
    };
    const json = JSON.stringify(payload);

    if (this.client && this.client.connected) {
      this.client.publish(`${this.currentTopicPrefix}/actions`, json);
    }
    if (this.bc) {
      this.bc.postMessage(payload);
    }
  }

  // Host broadcasts authoritative state to all players
  broadcastHostState(extra = {}) {
    if (!this.isHost || !this.roomData) return;

    const playersList = Array.from(this.playersMap.values()).map(p => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar || '⚡',
      isHost: p.id === this.roomData.hostId,
      isBot: !!p.isBot,
      score: p.score || 0,
      correctCount: p.correctCount || 0,
      answeredCount: p.answeredCount || 0,
      isFinished: !!p.isFinished,
      currentAnswer: this.roomData.showAnswer ? p.currentAnswer : (p.currentAnswer !== null ? 'LOCKED' : null),
      answers: p.answers || {}
    })).sort((a, b) => b.score - a.score);

    const payload = {
      type: 'ROOM_UPDATE',
      roomCode: this.roomCode,
      hostId: this.roomData.hostId,
      subjectId: this.roomData.subjectId,
      status: this.roomData.status,
      settings: this.roomData.settings || {},
      currentQuestionIndex: this.roomData.currentQuestionIndex,
      totalQuestions: this.roomData.questions?.length || 0,
      questions: this.roomData.questions,
      showAnswer: this.roomData.showAnswer,
      players: playersList,
      ...extra
    };

    const json = JSON.stringify(payload);
    if (this.client && this.client.connected) {
      this.client.publish(`${this.currentTopicPrefix}/host`, json);
    }
    if (this.bc) {
      this.bc.postMessage(payload);
    }

    // Host also triggers its own listener
    this.emit('room_update', payload);
  }

  handleIncomingRawMessage(data) {
    if (!data) return;

    // A. HOST RECEIVES CLIENT ACTION:
    if (this.isHost && this.roomData) {
      if (data.type === 'JOIN') {
        const guest = data.player;
        if (guest && guest.id) {
          if (!this.playersMap.has(guest.id)) {
            this.playersMap.set(guest.id, {
              ...guest,
              score: 0,
              correctCount: 0,
              hasAnswered: false,
              currentAnswer: null,
              answers: {}
            });
            this.broadcastHostState({ event: 'PLAYER_JOINED', newPlayer: guest });
          }
        }
      } else if (data.type === 'ANSWER') {
        const { playerId, questionIndex, answerIndex, speedBonus } = data;
        const p = this.playersMap.get(playerId);
        if (p) {
          p.currentAnswer = answerIndex;
          p.hasAnswered = true;
          p.answers[questionIndex] = answerIndex;

          const q = this.roomData.questions[questionIndex];
          if (q && answerIndex === q.correctAnswer) {
            p.correctCount++;
            p.score += 10;
            if (speedBonus) p.score += speedBonus;
          }

          this.broadcastHostState({ event: 'PLAYER_ANSWERED', playerId });
        }
      } else if (data.type === 'PROGRESS_UPDATE') {
        const { playerId, score, correctCount, answeredCount, isFinished } = data;
        const p = this.playersMap.get(playerId);
        if (p) {
          if (score !== undefined) p.score = score;
          if (correctCount !== undefined) p.correctCount = correctCount;
          if (answeredCount !== undefined) p.answeredCount = answeredCount;
          if (isFinished !== undefined) p.isFinished = isFinished;
          this.broadcastHostState({ event: 'PLAYER_PROGRESS', playerId });
        }
      } else if (data.type === 'LEAVE') {
        this.playersMap.delete(data.playerId);
        this.broadcastHostState({ event: 'PLAYER_LEFT' });
      }
    }

    // B. GUESTS (AND HOST) RECEIVE BROADCASTS FROM HOST:
    if (data.type === 'ROOM_UPDATE') {
      this.roomData = data;
      this.emit('room_update', data);

      if (data.event === 'GAME_STARTED') {
        this.emit('game_started', data);
      } else if (data.event === 'PLAY_AGAIN') {
        this.emit('play_again', data);
      } else if (data.event === 'SETTINGS_UPDATED') {
        this.emit('settings_updated', data);
      } else if (data.event === 'ANSWER_REVEALED') {
        this.emit('answer_revealed', data);
      } else if (data.event === 'QUESTION_CHANGED') {
        this.emit('question_changed', data);
      } else if (data.event === 'GAME_ENDED') {
        this.emit('game_ended', data);
      }
    }
  }

  // --- ACTIONS CALLED FROM UI ---

  // Host starts game
  startGame(questions, subjectId) {
    if (!this.isHost || !this.roomData) return;
    this.roomData.status = 'playing';
    this.roomData.currentQuestionIndex = 0;
    this.roomData.showAnswer = false;
    if (questions) this.roomData.questions = questions;
    if (subjectId) this.roomData.subjectId = subjectId;

    this.playersMap.forEach(p => {
      p.score = 0;
      p.correctCount = 0;
      p.currentAnswer = null;
      p.hasAnswered = false;
      p.answers = {};
    });

    this.broadcastHostState({ event: 'GAME_STARTED' });
  }

  // Update live progress in independent solo quiz mode
  updateProgress(score, correctCount, answeredCount, isFinished = false) {
    if (this.isHost) {
      const p = this.playersMap.get(this.player.id);
      if (p) {
        p.score = score;
        p.correctCount = correctCount;
        p.answeredCount = answeredCount;
        p.isFinished = isFinished;
        this.broadcastHostState({ event: 'PLAYER_PROGRESS', playerId: this.player.id });
      }
    } else {
      this.publishAction({
        type: 'PROGRESS_UPDATE',
        playerId: this.player.id,
        score,
        correctCount,
        answeredCount,
        isFinished
      });
    }
  }

  // Any player submits answer
  submitAnswer(questionIndex, answerIndex, speedBonus = 0) {
    if (this.isHost) {
      // Host records its own answer directly
      const p = this.playersMap.get(this.player.id);
      if (p) {
        p.currentAnswer = answerIndex;
        p.hasAnswered = true;
        p.answers[questionIndex] = answerIndex;
        const q = this.roomData.questions[questionIndex];
        if (q && answerIndex === q.correctAnswer) {
          p.correctCount++;
          p.score += 10;
          if (speedBonus) p.score += speedBonus;
        }
        this.broadcastHostState({ event: 'PLAYER_ANSWERED', playerId: this.player.id });
      }
    } else {
      // Guest sends answer to host
      this.publishAction({
        type: 'ANSWER',
        playerId: this.player.id,
        questionIndex,
        answerIndex,
        speedBonus
      });
    }
  }

  // Host adds a bot
  addBotToRoom(botPlayer) {
    if (!this.isHost || !this.roomData) return;
    this.playersMap.set(botPlayer.id, {
      ...botPlayer,
      score: 0,
      correctCount: 0,
      hasAnswered: false,
      currentAnswer: null,
      answers: {}
    });
    this.broadcastHostState({ event: 'BOT_ADDED' });
  }

  // Host reveals answers
  revealAnswer() {
    if (!this.isHost || !this.roomData) return;
    this.roomData.showAnswer = true;
    this.broadcastHostState({ event: 'ANSWER_REVEALED' });
  }

  // Host moves to next question
  nextQuestion(questionIndex) {
    if (!this.isHost || !this.roomData) return;
    this.roomData.currentQuestionIndex = questionIndex;
    this.roomData.showAnswer = false;
    this.playersMap.forEach(p => {
      p.currentAnswer = null;
      p.hasAnswered = false;
    });
    this.broadcastHostState({ event: 'QUESTION_CHANGED', questionIndex });
  }

  // Host resets game to play again in same room
  playAgain(newQuestions = null, newSubjectId = null, newSettings = null) {
    if (!this.isHost || !this.roomData) return;
    this.roomData.status = 'lobby';
    this.roomData.currentQuestionIndex = 0;
    this.roomData.showAnswer = false;
    if (newQuestions && newQuestions.length > 0) this.roomData.questions = newQuestions;
    if (newSubjectId) this.roomData.subjectId = newSubjectId;
    if (newSettings) this.roomData.settings = { ...this.roomData.settings, ...newSettings };

    this.playersMap.forEach(p => {
      p.score = 0;
      p.correctCount = 0;
      p.currentAnswer = null;
      p.hasAnswered = false;
      p.answers = {};
    });

    this.broadcastHostState({ event: 'PLAY_AGAIN' });
    this.broadcastLobbyAnnouncement();
  }

  // Host updates room settings (question count, duration, subject, speed bonus)
  updateRoomSettings(settings = {}) {
    if (!this.isHost || !this.roomData) return;
    this.roomData.settings = { ...(this.roomData.settings || {}), ...settings };
    if (settings.subjectId) this.roomData.subjectId = settings.subjectId;
    if (settings.questions && settings.questions.length > 0) this.roomData.questions = settings.questions;

    this.broadcastHostState({ event: 'SETTINGS_UPDATED', settings });
    this.broadcastLobbyAnnouncement();
  }

  // Host announces active room to global lobby
  broadcastLobbyAnnouncement() {
    if (!this.isHost || !this.roomCode || !this.roomData || !this.player) return;
    const announceData = {
      type: 'ROOM_ANNOUNCE',
      roomCode: this.roomCode,
      hostId: this.player.id,
      hostName: this.player.name,
      hostAvatar: this.player.avatar || '🦁',
      subjectId: this.roomData.subjectId || 'ma-nguon-mo',
      questionCount: this.roomData.settings?.questionCount || this.roomData.questions?.length || 60,
      secondsPerQuestion: this.roomData.settings?.secondsPerQuestion !== undefined ? this.roomData.settings.secondsPerQuestion : 30,
      playerCount: this.playersMap.size,
      maxPlayers: 10,
      status: this.roomData.status || 'waiting',
      speedBonus: !!this.roomData.settings?.speedBonus,
      timestamp: Date.now()
    };
    const jsonStr = JSON.stringify(announceData);
    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_lobby/rooms', jsonStr);
    }
    if (this.lobbyBc) {
      try { this.lobbyBc.postMessage(announceData); } catch (e) {}
    }
    saveLocalActiveRoom(announceData);
  }

  // Host informs lobby that room has closed
  broadcastLobbyRoomClosed() {
    if (!this.isHost || !this.roomCode) return;
    const closeData = {
      type: 'ROOM_CLOSED',
      roomCode: this.roomCode
    };
    const jsonStr = JSON.stringify(closeData);
    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_lobby/rooms', jsonStr);
    }
    if (this.lobbyBc) {
      try { this.lobbyBc.postMessage(closeData); } catch (e) {}
    }
    removeLocalActiveRoom(this.roomCode);
  }

  // Host ends game
  endGame() {
    if (!this.isHost || !this.roomData) return;
    this.roomData.status = 'ended';
    this.broadcastHostState({ event: 'GAME_ENDED' });
    this.broadcastLobbyAnnouncement();
  }

  disconnect() {
    if (this.pingInterval) clearInterval(this.pingInterval);
    if (this.joinRetryInterval) clearInterval(this.joinRetryInterval);

    if (this.isHost) {
      this.broadcastLobbyRoomClosed();
    }
    if (this.lobbyBc) {
      try { this.lobbyBc.close(); } catch (e) {}
      this.lobbyBc = null;
    }

    if (this.client) {
      try {
        if (!this.isHost && this.player) {
          this.publishAction({ type: 'LEAVE', playerId: this.player.id });
        }
        this.client.end(true);
      } catch (e) {}
      this.client = null;
    }
    if (this.bc) {
      try {
        this.bc.close();
      } catch (e) {}
      this.bc = null;
    }
    this.roomCode = null;
    this.connected = false;
    this.roomData = null;
  }
}

export const multiplayer = new GlobalMultiplayerClient();

/**
 * GLOBAL LOBBY DISCOVERY MANAGER
 * Giúp người chơi duyệt và nhìn thấy tất cả phòng thi đấu online đang mở
 * Kèm nút "Làm mới các phòng" thời gian thực.
 */
class LobbyDiscoveryManager {
  constructor() {
    this.client = null;
    this.bc = null;
    this.rooms = new Map();
    this.listeners = new Set();
    this.cleanupInterval = null;
    this.isListening = false;
  }

  start(onUpdate) {
    if (onUpdate) this.listeners.add(onUpdate);

    // 1. Tải trước các phòng đang hoạt động gần nhất từ bộ nhớ cục bộ
    const localRooms = getLocalActiveRooms();
    for (const [code, r] of Object.entries(localRooms)) {
      this.rooms.set(code, r);
    }
    this.notify();

    if (this.isListening) {
      this.refresh();
      return;
    }

    this.isListening = true;

    // 2. BroadcastChannel để nhận phòng lập tức giữa các tab
    try {
      if (typeof window !== 'undefined' && window.BroadcastChannel) {
        this.bc = new BroadcastChannel('cloud_quiz_lobby_discovery');
        this.bc.onmessage = (evt) => {
          this.handleLobbyMessage(evt.data);
        };
      }
    } catch (e) {}

    // 3. Client toàn cầu để nhận danh sách phòng đa mạng (4G, Wi-Fi khác mạng)
    try {
      this.client = createResilientMqttClient('lobby_disc');

      this.client.on('connect', ({ broker }) => {
        this.client.subscribe('cloud_quiz_v2_lobby/rooms', (err) => {
          if (!err) {
            this.refresh();
          }
        });
      });

      this.client.on('message', (topic, message) => {
        if (topic === 'cloud_quiz_v2_lobby/rooms') {
          try {
            const data = JSON.parse(message.toString());
            this.handleLobbyMessage(data);
          } catch (e) {}
        }
      });
    } catch (e) {}

    // Dọn dẹp phòng quá hạn (>10s không có heartbeat)
    if (this.cleanupInterval) clearInterval(this.cleanupInterval);
    this.cleanupInterval = setInterval(() => {
      this.pruneStaleRooms();
    }, 2500);

    // Gửi yêu cầu tìm phòng ngay lập tức
    this.refresh();
  }

  handleLobbyMessage(data) {
    if (!data) return;
    if (data.type === 'ROOM_ANNOUNCE' && data.roomCode) {
      this.rooms.set(data.roomCode, {
        code: data.roomCode,
        hostId: data.hostId,
        hostName: data.hostName || 'Chủ phòng',
        hostAvatar: data.hostAvatar || '👑',
        subjectId: data.subjectId || 'ma-nguon-mo',
        questionCount: data.questionCount || 60,
        secondsPerQuestion: data.secondsPerQuestion !== undefined ? data.secondsPerQuestion : 30,
        playerCount: data.playerCount || 1,
        maxPlayers: data.maxPlayers || 10,
        status: data.status || 'waiting',
        speedBonus: !!data.speedBonus,
        lastSeen: Date.now()
      });
      saveLocalActiveRoom(data);
      this.notify();
    } else if (data.type === 'ROOM_CLOSED' && data.roomCode) {
      if (this.rooms.has(data.roomCode)) {
        this.rooms.delete(data.roomCode);
        removeLocalActiveRoom(data.roomCode);
        this.notify();
      }
    }
  }

  refresh() {
    // Phát tín hiệu ping đến tất cả Chủ phòng online
    const pingMsg = { type: 'REQUEST_ROOMS', timestamp: Date.now() };
    const pingStr = JSON.stringify(pingMsg);

    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_lobby/requests', pingStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(pingMsg); } catch (e) {}
    }

    // Nạp lại các phòng hợp lệ từ localStorage
    const localRooms = getLocalActiveRooms();
    for (const [code, r] of Object.entries(localRooms)) {
      if (!this.rooms.has(code)) {
        this.rooms.set(code, r);
      }
    }

    this.pruneStaleRooms();
  }

  pruneStaleRooms() {
    const now = Date.now();
    let changed = false;
    for (const [code, r] of this.rooms.entries()) {
      if (now - (r.lastSeen || 0) > 10000) {
        this.rooms.delete(code);
        removeLocalActiveRoom(code);
        changed = true;
      }
    }
    if (changed) this.notify();
  }

  getActiveRooms() {
    return Array.from(this.rooms.values()).sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0));
  }

  notify() {
    const list = this.getActiveRooms();
    this.listeners.forEach(cb => {
      try { cb(list); } catch (e) {}
    });
  }

  stop(onUpdate) {
    if (onUpdate) this.listeners.delete(onUpdate);
    if (this.listeners.size === 0) {
      if (this.cleanupInterval) clearInterval(this.cleanupInterval);
      if (this.client) {
        try { this.client.end(true); } catch (e) {}
        this.client = null;
      }
      if (this.bc) {
        try { this.bc.close(); } catch (e) {}
        this.bc = null;
      }
      this.isListening = false;
    }
  }
}

export const lobbyDiscovery = new LobbyDiscoveryManager();
