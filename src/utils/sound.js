import { getSettings } from './storage';

/**
 * BỘ TỔNG HỢP ÂM THANH CAO CẤP DỰA TRÊN WEB AUDIO API
 * Thiết kế chuẩn đa âm sắc (chime, harmonics, percussive envelopes)
 * Âm thanh đúng: Chuỗi hòa âm pha lê rực rỡ (Duolingo / Game show style), cực bắt tai & kích thích dopamine!
 * Âm thanh sai: Tiếng gõ trầm ấm nhẹ nhàng (Wood/Thud), không gây chói tai hay khó chịu.
 * Hỗ trợ 4 phong cách âm thanh: Duolingo, Game Show, Retro 8-Bit, Zen Crystal.
 */

class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  isEnabled() {
    try {
      const settings = getSettings();
      return !!settings.sound;
    } catch (e) {
      return true;
    }
  }

  getTheme() {
    try {
      const settings = getSettings();
      return settings.soundTheme || 'duolingo';
    } catch (e) {
      return 'duolingo';
    }
  }

  /**
   * Âm thanh khi click chọn phương án / nút bấm (Click Pop)
   */
  playClick() {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.025);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {}
  }

  /**
   * ÂM THANH CHÍNH XÁC (SIÊU BẮT TAI, ĐÃ TAI)
   */
  playCorrect(customTheme = null) {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const theme = customTheme || this.getTheme();
      const now = this.ctx.currentTime;

      // --- THEME 1: RETRO 8-BIT (Mario Coin Style) ---
      if (theme === 'arcade') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(987.77, now); // B5
        osc.frequency.setValueAtTime(1318.51, now + 0.08); // E6
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.38);
        return;
      }

      // --- THEME 2: ZEN CRYSTAL (Êm dịu, chuông gió thủy tinh) ---
      if (theme === 'zen') {
        const frequencies = [880, 1760, 2640];
        frequencies.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(idx === 0 ? 0.12 : 0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.9);
        });
        return;
      }

      // --- THEME 3: GAME SHOW (Ai Là Triệu Phú / Kahoot) ---
      if (theme === 'gameshow') {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 E5 G5 C6
        notes.forEach((freq, idx) => {
          const t = now + (idx * 0.05);
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.14, t + 0.005);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + 0.5);
        });
        return;
      }

      // --- THEME 4 (MẶC ĐỊNH): DUOLINGO MODERN SPARKLE CHIME ---
      // Chuỗi hợp âm 4 nốt Major lấp lánh: G5 -> B5 -> D6 -> G6 + hòa âm kim cương G7
      const notes = [
        { freq: 783.99, time: 0, dur: 0.28, gain: 0.12 },     // G5
        { freq: 987.77, time: 0.065, dur: 0.32, gain: 0.15 }, // B5
        { freq: 1174.66, time: 0.13, dur: 0.38, gain: 0.18 }, // D6
        { freq: 1567.98, time: 0.19, dur: 0.55, gain: 0.22 }, // G6
        // Hạt lấp lánh (Shimmer Sparkle)
        { freq: 3135.96, time: 0.21, dur: 0.42, gain: 0.06 }  // G7
      ];

      notes.forEach(({ freq, time, dur, gain: noteGain }) => {
        const noteStart = now + time;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        // Sóng tam giác cho âm thanh chuông trong trẻo, ấm áp
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, noteStart);

        // Phong bì âm thanh gõ chuông (Percussive bell attack + decay)
        gainNode.gain.setValueAtTime(0.0001, noteStart);
        gainNode.gain.linearRampToValueAtTime(noteGain, noteStart + 0.008);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, noteStart + dur);

        // Bộ lọc Lowpass để âm thanh mịn màng, không bị chát tai
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(5000, noteStart);

        osc.connect(gainNode);
        gainNode.connect(filter);
        filter.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + dur + 0.05);
      });

    } catch (e) {}
  }

  /**
   * ÂM THANH TRẢ LỜI SAI (ÊM ÁI, GÕ GỖ DỄ CHỊU)
   */
  playWrong(customTheme = null) {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const theme = customTheme || this.getTheme();
      const now = this.ctx.currentTime;

      // Retro 8-bit wrong
      if (theme === 'arcade') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.25);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
        return;
      }

      // Modern soft double-thud ("Uh-oh", gõ nhẹ nhàng 2 nhịp):
      // Nốt 1: Db3 (138.59 Hz) -> Nốt 2: A2 (110 Hz)
      const notes = [
        { freq: 138.59, time: 0, dur: 0.16, gain: 0.14 },
        { freq: 110.00, time: 0.12, dur: 0.26, gain: 0.16 }
      ];

      notes.forEach(({ freq, time, dur, gain: noteGain }) => {
        const noteStart = now + time;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sine';
        // Hiệu ứng hơi trượt cao độ xuống tạo cảm giác "tiếc nuối nhẹ", dễ thương
        osc.frequency.setValueAtTime(freq, noteStart);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.88, noteStart + dur);

        gainNode.gain.setValueAtTime(0.0001, noteStart);
        gainNode.gain.linearRampToValueAtTime(noteGain, noteStart + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, noteStart + dur);

        // Lowpass 320Hz để loại bỏ tiếng rít, tạo âm trầm ấm như tiếng gỗ
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, noteStart);

        osc.connect(gainNode);
        gainNode.connect(filter);
        filter.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + dur + 0.05);
      });

    } catch (e) {}
  }

  /**
   * Âm thanh chuỗi đúng liên tiếp (Streak Chime)
   */
  playStreak() {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C E G C E
      notes.forEach((freq, idx) => {
        const t = now + (idx * 0.05);
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    } catch (e) {}
  }

  /**
   * ÂM THANH KẾT THÚC BÀI THI / CHIẾN THẮNG (Majestic Fanfare)
   */
  playFanfare() {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const chords = [
        { notes: [523.25, 659.25, 783.99], time: 0, dur: 0.18 },           // C major
        { notes: [587.33, 739.99, 880.00], time: 0.18, dur: 0.18 },         // D major
        { notes: [659.25, 830.61, 987.77], time: 0.36, dur: 0.28 },         // E major
        { notes: [1046.50, 1318.51, 1567.98, 2093.00], time: 0.64, dur: 0.85 } // High C Quad
      ];

      chords.forEach(step => {
        step.notes.forEach(freq => {
          const t = now + step.time;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + step.dur);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + step.dur + 0.05);
        });
      });
    } catch (e) {}
  }

  /**
   * Âm thanh nhận Lời mời đấu / Thông báo Game (Game Invite Chime)
   */
  playInvite() {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const notes = [
        { freq: 783.99, time: 0, dur: 0.15 },    // G5
        { freq: 1046.50, time: 0.12, dur: 0.25 }, // C6
        { freq: 1318.51, time: 0.24, dur: 0.45 }  // E6
      ];

      notes.forEach(({ freq, time, dur }) => {
        const t = now + time;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.05);
      });
    } catch (e) {}
  }

  /**
   * Âm thanh tin nhắn Chat mới (Chat Pop)
   */
  playMessage() {
    if (!this.isEnabled()) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.04);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (e) {}
  }
}

export const sound = new SoundEffects();
