/**
 * GLOBAL SOCIAL & REALTIME PRESENCE MANAGER
 * - Xem danh sách người chơi online thời gian thực (Đa mạng Wi-Fi / 4G / Toàn quốc)
 * - Mời nhau vào phòng thi đấu như game online (In-game Popups & 1-Click Join)
 * - Chat toàn server (Global Chat) & Chat trong phòng thi đấu (Room Chat)
 * - Tối ưu 4G / Mobile: Tự động phục hồi khi tab vào nền, kích hoạt quét tức thời (PRESENCE_QUERY & PRESENCE_LEAVE)
 */

import { createResilientMqttClient, realtimeBrokerStatus } from './realtimeBroker.js';
import { sound } from './sound.js';

class SocialPresenceManager {
  constructor() {
    this.client = null;
    this.bc = null;
    this.currentUser = null;
    this.currentStatus = 'online'; // 'online' | 'in-room' | 'playing'
    this.currentRoomCode = null;
    this.currentSubjectId = null;

    this.onlineUsers = new Map();
    this.listeners = new Map();
    this.heartbeatTimer = null;
    this.pruneTimer = null;
    this.isConnected = false;

    // Chat history in memory
    this.globalChatMessages = [];
    this.roomChatMessages = [];
    this.activeRoomChatCode = null;

    // Window event listener cleanup refs
    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);
    this.handleWindowFocus = this.handleWindowFocus.bind(this);
    this.handleWindowOnline = this.handleWindowOnline.bind(this);
    this.handleBeforeUnload = this.handleBeforeUnload.bind(this);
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
          console.error(`Lỗi listener social ${event}:`, e);
        }
      });
    }
  }

  init(user) {
    this.currentUser = user;
    if (!this.client) {
      this.connect();
    } else {
      this.sendHeartbeat();
      this.requestPresenceScan();
    }
  }

  setUser(user) {
    this.currentUser = user;
    this.sendHeartbeat();
    this.requestPresenceScan();
  }

  setStatus(status, roomCode = null, subjectId = null) {
    this.currentStatus = status;
    this.currentRoomCode = roomCode;
    this.currentSubjectId = subjectId;

    if (roomCode && roomCode !== this.activeRoomChatCode) {
      this.subscribeRoomChat(roomCode);
    } else if (!roomCode && this.activeRoomChatCode) {
      this.unsubscribeRoomChat();
    }

    this.sendHeartbeat();
  }

  setLiveScreen(screenData) {
    if (!screenData) return;
    this.currentLiveScreen = {
      ...screenData,
      timestamp: Date.now()
    };
    this.emit('live_screen_changed', {
      userId: this.currentUser?.id,
      liveScreen: this.currentLiveScreen
    });
  }

  connect() {
    if (this.client) return;

    // 1. BroadcastChannel for zero-latency sync between tabs/windows on the same machine
    try {
      if (typeof window !== 'undefined' && window.BroadcastChannel) {
        this.bc = new BroadcastChannel('cloud_quiz_social_presence');
        this.bc.onmessage = (evt) => {
          this.handleIncomingRawMessage(evt.data);
        };
      }
    } catch (e) {}

    // 2. Global Resilient MQTT Secure WebSocket for Cross-Network Realtime (4G / khác mạng)
    const myId = this.currentUser?.id || `anon_${Math.random().toString(16).slice(2, 8)}`;
    
    try {
      this.client = createResilientMqttClient(`social_${myId}`);

      this.client.on('connect', ({ broker, latency }) => {
        this.isConnected = true;
        this.emit('connection_changed', { connected: true, broker, latency });

        // Subscribe to Presence Heartbeats & Leavings
        this.client.subscribe('cloud_quiz_v2_presence/heartbeat');
        this.client.subscribe('cloud_quiz_v2_presence/query');
        this.client.subscribe('cloud_quiz_v2_presence/leave');

        // Subscribe to My Personal In-Game Invites Box
        if (this.currentUser?.id) {
          this.client.subscribe(`cloud_quiz_v2_user/${this.currentUser.id}/invites`);
          this.client.subscribe(`cloud_quiz_v2_user/${this.currentUser.id}/invites_response`);
        }

        // Subscribe to Global Server Chat
        this.client.subscribe('cloud_quiz_v2_chat/global');

        // If currently in a room, subscribe to room chat
        if (this.currentRoomCode) {
          this.subscribeRoomChat(this.currentRoomCode);
        }

        // Send initial presence heartbeat and ask who is online
        this.sendHeartbeat();
        this.requestPresenceScan();
      });

      this.client.on('message', (topic, message) => {
        try {
          const data = JSON.parse(message.toString());
          this.handleIncomingRawMessage(data, topic);
        } catch (e) {}
      });

      this.client.on('error', (err) => {
        this.emit('connection_changed', { connected: false, error: err?.message });
      });

      this.client.on('close', () => {
        this.isConnected = false;
        this.emit('connection_changed', { connected: false });
      });
    } catch (e) {
      console.error('Không thể tạo client realtime social:', e);
    }

    // Attach Mobile background / focus recovery listeners
    if (typeof window !== 'undefined') {
      window.addEventListener('visibilitychange', this.handleVisibilityChange);
      window.addEventListener('focus', this.handleWindowFocus);
      window.addEventListener('online', this.handleWindowOnline);
      window.addEventListener('beforeunload', this.handleBeforeUnload);
    }

    // Heartbeat every 4.0 seconds
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = setInterval(() => {
      this.sendHeartbeat();
    }, 4000);

    // Prune stale online users (>10 seconds without heartbeat)
    if (this.pruneTimer) clearInterval(this.pruneTimer);
    this.pruneTimer = setInterval(() => {
      this.pruneStaleUsers();
    }, 2500);
  }

  handleVisibilityChange() {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      // Khi tab bật lại từ chạy ngầm (đặc biệt trên điện thoại 4G), gửi nhịp tim và quét ngay
      this.sendHeartbeat();
      this.requestPresenceScan();
    }
  }

  handleWindowFocus() {
    this.sendHeartbeat();
    this.requestPresenceScan();
  }

  handleWindowOnline() {
    this.sendHeartbeat();
    this.requestPresenceScan();
  }

  handleBeforeUnload() {
    this.sendLeave();
  }

  sendHeartbeat() {
    if (!this.currentUser) return;

    const payload = {
      type: 'PRESENCE_HEARTBEAT',
      user: {
        id: this.currentUser.id,
        name: this.currentUser.displayName || this.currentUser.username || 'Khách',
        avatar: this.currentUser.avatar || '🦁',
        isGuest: !!this.currentUser.isGuest
      },
      status: this.currentStatus, // 'online' | 'in-room' | 'playing'
      roomCode: this.currentRoomCode,
      subjectId: this.currentSubjectId,
      timestamp: Date.now()
    };

    const jsonStr = JSON.stringify(payload);

    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_presence/heartbeat', jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(payload); } catch (e) {}
    }

    // Keep self updated in local map
    this.onlineUsers.set(this.currentUser.id, {
      ...payload.user,
      status: payload.status,
      roomCode: payload.roomCode,
      subjectId: payload.subjectId,
      lastSeen: Date.now(),
      isSelf: true
    });
    this.emitOnlineUsers();
  }

  /**
   * Phát yêu cầu dò tìm toàn bộ người chơi đang online (Handshake 2 chiều lập tức)
   */
  requestPresenceScan() {
    const payload = {
      type: 'PRESENCE_QUERY',
      fromUserId: this.currentUser?.id,
      timestamp: Date.now()
    };
    const jsonStr = JSON.stringify(payload);

    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_presence/query', jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(payload); } catch (e) {}
    }
  }

  /**
   * Báo hiệu rời khỏi máy chủ ngay lập tức (không cần chờ timeout 10s)
   */
  sendLeave() {
    if (!this.currentUser?.id) return;
    const payload = {
      type: 'PRESENCE_LEAVE',
      userId: this.currentUser.id,
      timestamp: Date.now()
    };
    const jsonStr = JSON.stringify(payload);

    if (this.client && this.client.connected) {
      this.client.publish('cloud_quiz_v2_presence/leave', jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(payload); } catch (e) {}
    }
  }

  pruneStaleUsers() {
    const now = Date.now();
    let changed = false;

    for (const [id, user] of this.onlineUsers.entries()) {
      if (id === this.currentUser?.id) continue;
      if (now - (user.lastSeen || 0) > 10000) {
        this.onlineUsers.delete(id);
        changed = true;
      }
    }

    if (changed) {
      this.emitOnlineUsers();
    }
  }

  emitOnlineUsers() {
    const list = Array.from(this.onlineUsers.values()).sort((a, b) => {
      if (a.isSelf) return -1;
      if (b.isSelf) return 1;
      return (b.lastSeen || 0) - (a.lastSeen || 0);
    });
    this.emit('online_players', list);
  }

  getOnlineUsers() {
    return Array.from(this.onlineUsers.values());
  }

  subscribeRoomChat(roomCode) {
    this.activeRoomChatCode = roomCode;
    if (this.client && this.client.connected) {
      this.client.subscribe(`cloud_quiz_v2_chat/room_${roomCode}`);
    }
  }

  unsubscribeRoomChat() {
    if (this.activeRoomChatCode && this.client && this.client.connected) {
      this.client.unsubscribe(`cloud_quiz_v2_chat/room_${this.activeRoomChatCode}`);
    }
    this.activeRoomChatCode = null;
    this.roomChatMessages = [];
    this.emit('room_chat_messages', []);
  }

  // --- SEND IN-GAME INVITE ---
  sendInvite(targetUserId, { roomCode, subjectId, questionCount, totalMinutes }) {
    if (!this.currentUser) return;

    const invitePayload = {
      type: 'GAME_INVITE',
      inviteId: 'inv_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      fromUser: {
        id: this.currentUser.id,
        name: this.currentUser.displayName || 'Bạn bè',
        avatar: this.currentUser.avatar || '👑',
        isGuest: !!this.currentUser.isGuest
      },
      targetUserId,
      roomCode,
      subjectId: subjectId || 'ma-nguon-mo',
      questionCount: questionCount || 60,
      totalMinutes: totalMinutes !== undefined ? totalMinutes : 30,
      timestamp: Date.now()
    };

    const jsonStr = JSON.stringify(invitePayload);

    if (this.client && this.client.connected) {
      this.client.publish(`cloud_quiz_v2_user/${targetUserId}/invites`, jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(invitePayload); } catch (e) {}
    }

    return invitePayload;
  }

  // --- RESPOND TO INVITE (ACCEPT / DECLINE) ---
  respondInvite(invite, accepted) {
    if (!this.currentUser || !invite?.fromUser?.id) return;

    const responsePayload = {
      type: 'GAME_INVITE_RESPONSE',
      inviteId: invite.inviteId,
      accepted,
      roomCode: invite.roomCode,
      responder: {
        id: this.currentUser.id,
        name: this.currentUser.displayName || 'Người chơi',
        avatar: this.currentUser.avatar || '🦁'
      },
      timestamp: Date.now()
    };

    const jsonStr = JSON.stringify(responsePayload);

    if (this.client && this.client.connected) {
      this.client.publish(`cloud_quiz_v2_user/${invite.fromUser.id}/invites_response`, jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(responsePayload); } catch (e) {}
    }
  }

  // --- SEND CHAT MESSAGE ---
  sendChatMessage(text, channel = 'global', roomCode = null) {
    if (!text || !text.trim() || !this.currentUser) return;

    const msgPayload = {
      type: 'CHAT_MESSAGE',
      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      channel, // 'global' | 'room'
      roomCode: roomCode || this.currentRoomCode,
      text: text.trim(),
      sender: {
        id: this.currentUser.id,
        name: this.currentUser.displayName || 'Người chơi',
        avatar: this.currentUser.avatar || '🦁',
        isGuest: !!this.currentUser.isGuest
      },
      timestamp: Date.now()
    };

    const jsonStr = JSON.stringify(msgPayload);
    const targetTopic = channel === 'room' && msgPayload.roomCode
      ? `cloud_quiz_v2_chat/room_${msgPayload.roomCode}`
      : 'cloud_quiz_v2_chat/global';

    if (this.client && this.client.connected) {
      this.client.publish(targetTopic, jsonStr);
    }
    if (this.bc) {
      try { this.bc.postMessage(msgPayload); } catch (e) {}
    }

    // Local echo for zero latency
    this.addChatMessage(msgPayload);
  }

  addChatMessage(msg) {
    if (msg.channel === 'room') {
      this.roomChatMessages.push(msg);
      if (this.roomChatMessages.length > 100) this.roomChatMessages.shift();
      this.emit('room_chat_messages', [...this.roomChatMessages]);
    } else {
      this.globalChatMessages.push(msg);
      if (this.globalChatMessages.length > 150) this.globalChatMessages.shift();
      this.emit('global_chat_messages', [...this.globalChatMessages]);
    }
    this.emit('new_chat_message', msg);
  }

  handleIncomingRawMessage(data) {
    if (!data || !data.type) return;

    // 1. Presence Heartbeat
    if (data.type === 'PRESENCE_HEARTBEAT' && data.user) {
      const isSelf = data.user.id === this.currentUser?.id;
      this.onlineUsers.set(data.user.id, {
        ...data.user,
        status: data.status,
        roomCode: data.roomCode,
        subjectId: data.subjectId,
        lastSeen: Date.now(),
        isSelf
      });
      this.emitOnlineUsers();
    }

    // 2. Presence Query (Người khác đang hỏi ai đang online -> Đáp lại ngay lập tức)
    else if (data.type === 'PRESENCE_QUERY') {
      if (data.fromUserId !== this.currentUser?.id && this.currentUser) {
        this.sendHeartbeat();
      }
    }

    // 3. Presence Leave (Người chơi chủ động thoát / tắt tab)
    else if (data.type === 'PRESENCE_LEAVE' && data.userId) {
      if (data.userId !== this.currentUser?.id) {
        if (this.onlineUsers.has(data.userId)) {
          this.onlineUsers.delete(data.userId);
          this.emitOnlineUsers();
        }
      }
    }

    // 4. Received an In-Game Invite
    else if (data.type === 'GAME_INVITE' && data.targetUserId === this.currentUser?.id) {
      if (data.fromUser?.id === this.currentUser?.id) return;
      sound.playInvite();
      this.emit('invite_received', data);
    }

    // 5. Received response from an invite I sent
    else if (data.type === 'GAME_INVITE_RESPONSE') {
      this.emit('invite_response', data);
    }

    // 6. Chat Message
    else if (data.type === 'CHAT_MESSAGE') {
      const isAlreadyAdded = (data.channel === 'room' ? this.roomChatMessages : this.globalChatMessages)
        .some(m => m.id === data.id);

      if (!isAlreadyAdded) {
        if (data.sender?.id !== this.currentUser?.id) {
          sound.playMessage();
        }
        this.addChatMessage(data);
      }
    }
  }

  destroy() {
    this.sendLeave();
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    if (this.pruneTimer) clearInterval(this.pruneTimer);
    if (this.client) {
      try { this.client.end(true); } catch (e) {}
      this.client = null;
    }
    if (this.bc) {
      try { this.bc.close(); } catch (e) {}
      this.bc = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('visibilitychange', this.handleVisibilityChange);
      window.removeEventListener('focus', this.handleWindowFocus);
      window.removeEventListener('online', this.handleWindowOnline);
      window.removeEventListener('beforeunload', this.handleBeforeUnload);
    }
  }
}

export const socialManager = new SocialPresenceManager();
