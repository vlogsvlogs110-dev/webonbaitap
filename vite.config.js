import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { WebSocketServer } from 'ws';

function quizMultiplayerServer() {
  return {
    name: 'quiz-multiplayer-server',
    configureServer(server) {
      const wss = new WebSocketServer({ noServer: true });
      // roomCode -> { code, hostId, subjectId, questions, status, currentQuestionIndex, players: Map }
      const rooms = new Map();

      server.httpServer?.on('upgrade', (req, socket, head) => {
        try {
          const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
          if (url.pathname === '/ws-room') {
            wss.handleUpgrade(req, socket, head, (ws) => {
              wss.emit('connection', ws, req);
            });
          }
        } catch (e) {
          // ignore invalid upgrade
        }
      });

      wss.on('connection', (ws) => {
        let currentRoom = null;
        let currentPlayerId = null;

        ws.on('message', (raw) => {
          try {
            const msg = JSON.parse(raw.toString());
            const { type, roomCode, player } = msg;

            if (type === 'CREATE_OR_JOIN') {
              currentRoom = roomCode;
              currentPlayerId = player.id;
              if (!rooms.has(roomCode)) {
                rooms.set(roomCode, {
                  code: roomCode,
                  hostId: player.id,
                  subjectId: msg.subjectId || 'ma-nguon-mo',
                  questions: msg.questions || [],
                  status: 'lobby',
                  currentQuestionIndex: 0,
                  showAnswer: false,
                  players: new Map()
                });
              }
              const room = rooms.get(roomCode);
              room.players.set(player.id, {
                ...player,
                ws,
                score: 0,
                correctCount: 0,
                isHost: room.hostId === player.id,
                currentAnswer: null,
                answeredAt: null,
                answers: {}
              });

              broadcastRoom(room);
            } else if (type === 'START_GAME') {
              const room = rooms.get(currentRoom);
              if (room && room.hostId === currentPlayerId) {
                room.status = 'playing';
                room.currentQuestionIndex = 0;
                room.showAnswer = false;
                if (msg.questions && msg.questions.length > 0) {
                  room.questions = msg.questions;
                }
                if (msg.subjectId) {
                  room.subjectId = msg.subjectId;
                }
                room.players.forEach(p => {
                  p.score = 0;
                  p.correctCount = 0;
                  p.currentAnswer = null;
                  p.answers = {};
                });
                broadcastRoom(room, { event: 'GAME_STARTED' });
              }
            } else if (type === 'SUBMIT_ANSWER') {
              const room = rooms.get(currentRoom);
              if (room) {
                const p = room.players.get(currentPlayerId);
                if (p) {
                  p.currentAnswer = msg.answerIndex;
                  p.answeredAt = Date.now();
                  p.answers[msg.questionIndex] = msg.answerIndex;

                  const q = room.questions[msg.questionIndex];
                  if (q && msg.answerIndex === q.correctAnswer) {
                    p.correctCount++;
                    p.score += 10;
                    if (msg.speedBonus) p.score += msg.speedBonus;
                  }

                  const allDone = Array.from(room.players.values()).every(pl => pl.currentAnswer !== null);
                  broadcastRoom(room, { event: 'PLAYER_ANSWERED', playerId: currentPlayerId, allDone });
                }
              }
            } else if (type === 'REVEAL_ANSWER') {
              const room = rooms.get(currentRoom);
              if (room && room.hostId === currentPlayerId) {
                room.showAnswer = true;
                broadcastRoom(room, { event: 'ANSWER_REVEALED' });
              }
            } else if (type === 'NEXT_QUESTION') {
              const room = rooms.get(currentRoom);
              if (room && room.hostId === currentPlayerId) {
                room.currentQuestionIndex = msg.questionIndex;
                room.showAnswer = false;
                room.players.forEach(p => {
                  p.currentAnswer = null;
                  p.answeredAt = null;
                });
                broadcastRoom(room, { event: 'QUESTION_CHANGED', questionIndex: msg.questionIndex });
              }
            } else if (type === 'END_GAME') {
              const room = rooms.get(currentRoom);
              if (room) {
                room.status = 'ended';
                broadcastRoom(room, { event: 'GAME_ENDED' });
              }
            }
          } catch (e) {
            console.error('Lỗi websocket message:', e);
          }
        });

        ws.on('close', () => {
          if (currentRoom && rooms.has(currentRoom)) {
            const room = rooms.get(currentRoom);
            room.players.delete(currentPlayerId);
            if (room.players.size === 0) {
              rooms.delete(currentRoom);
            } else {
              if (room.hostId === currentPlayerId) {
                const firstPlayer = room.players.values().next().value;
                if (firstPlayer) {
                  room.hostId = firstPlayer.id;
                  firstPlayer.isHost = true;
                }
              }
              broadcastRoom(room);
            }
          }
        });

        function broadcastRoom(room, extra = {}) {
          const playersList = Array.from(room.players.values()).map(p => ({
            id: p.id,
            name: p.name,
            avatar: p.avatar || '⚡',
            isHost: p.isHost,
            score: p.score,
            correctCount: p.correctCount,
            hasAnswered: p.currentAnswer !== null,
            currentAnswer: room.showAnswer ? p.currentAnswer : (p.currentAnswer !== null ? 'LOCKED' : null),
            answers: p.answers
          })).sort((a, b) => b.score - a.score);

          const payload = JSON.stringify({
            type: 'ROOM_UPDATE',
            roomCode: room.code,
            hostId: room.hostId,
            subjectId: room.subjectId,
            status: room.status,
            currentQuestionIndex: room.currentQuestionIndex,
            totalQuestions: room.questions.length,
            questions: room.questions,
            showAnswer: room.showAnswer,
            players: playersList,
            ...extra
          });

          room.players.forEach(p => {
            if (p.ws && p.ws.readyState === 1) {
              p.ws.send(payload);
            }
          });
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), quizMultiplayerServer()],
  server: {
    port: 3000,
    host: true, // Exposes to local network so phones & other laptops can join!
    open: false
  }
});
