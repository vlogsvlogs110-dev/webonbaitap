import { getAudioConfig, saveAudioConfig } from './storage';

/**
 * QUẢN LÝ NHẠC NỀN WEBSITE (BACKGROUND MUSIC)
 * - Tự động phát nhạc nền (Mặc định: Nhạc xổ số kiến thiết /nhac/nhac-xo-so.mp3)
 * - Cho phép người dùng và Admin bật / tắt, chỉnh âm lượng mọi lúc.
 * - Tự động tắt / tạm dừng khi người dùng vào phòng Thi, Ôn tập hoặc Đấu trường Solo Battle.
 * - Tự động tiếp tục phát khi quay lại Trang chủ, Lịch sử, Tra cứu, Admin.
 */
class BackgroundMusicManager {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.isAutoPaused = false; // Tạm dừng tự động do đang làm bài
    this.listeners = new Set();
    this.hasUnlockedAutoplay = false;
    this.currentPage = 'home';

    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  init() {
    if (this.audio) return;
    const config = getAudioConfig();

    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.volume = typeof config.bgMusicVolume === 'number' ? config.bgMusicVolume : 0.35;
    this.audio.src = config.bgMusicUrl || '/nhac/nhac-xo-so.mp3';

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('error', (e) => {
      console.warn('Lỗi tải file nhạc nền:', config.bgMusicUrl, e);
      this.isPlaying = false;
      this.notify();
    });

    // Mở khóa tự động phát khi người dùng tương tác lần đầu tiên trên trang
    const unlockAutoplay = () => {
      if (this.hasUnlockedAutoplay) return;
      this.hasUnlockedAutoplay = true;

      const currentConf = getAudioConfig();
      if (currentConf.bgMusicEnabled && !this.isQuizPage(this.currentPage)) {
        this.play().catch(() => {});
      }

      ['click', 'touchstart', 'keydown'].forEach(evt => {
        window.removeEventListener(evt, unlockAutoplay);
      });
    };

    ['click', 'touchstart', 'keydown'].forEach(evt => {
      window.addEventListener(evt, unlockAutoplay, { once: true, passive: true });
    });
  }

  isQuizPage(page) {
    // Các trang làm bài, ôn thi, thi đấu cần sự tập trung cao độ -> Tự tắt nhạc nền
    const quizPages = ['practice', 'exam', 'solo', 'solo-battle', 'wrong', 'bookmarks'];
    return quizPages.includes(page);
  }

  notify() {
    this.listeners.forEach(cb => {
      try {
        cb({
          isPlaying: this.isPlaying,
          isAutoPaused: this.isAutoPaused,
          volume: this.audio ? this.audio.volume : 0.35,
          config: getAudioConfig()
        });
      } catch (e) {}
    });
  }

  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  async play(manualOverride = false) {
    if (!manualOverride && this.isQuizPage(this.currentPage)) {
      this.pause(true);
      return;
    }
    if (!this.audio) this.init();
    if (!this.audio) return;

    try {
      await this.audio.play();
      this.isPlaying = true;
      this.isAutoPaused = false;
      this.notify();
    } catch (err) {
      // Browser autoplay policy blocked
      this.isPlaying = false;
      this.notify();
    }
  }

  pause(isAuto = false) {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
    this.isAutoPaused = isAuto;
    this.notify();
  }

  toggle(forcePlay = false) {
    const config = getAudioConfig();
    if (forcePlay || !this.isPlaying) {
      saveAudioConfig({ ...config, bgMusicEnabled: true });
      this.play(true);
    } else {
      this.pause(false);
      saveAudioConfig({ ...config, bgMusicEnabled: false });
    }
  }

  setVolume(vol) {
    const clamped = Math.max(0, Math.min(1, vol));
    if (this.audio) {
      this.audio.volume = clamped;
    }
    const config = getAudioConfig();
    saveAudioConfig({ ...config, bgMusicVolume: clamped });
    this.notify();
  }

  updateUrl(url, title = null) {
    const config = getAudioConfig();
    const updated = {
      ...config,
      bgMusicUrl: url,
      ...(title ? { bgMusicTitle: title } : {})
    };
    saveAudioConfig(updated);

    if (this.audio) {
      const wasPlaying = this.isPlaying;
      this.audio.src = url;
      if (wasPlaying && !this.isQuizPage(this.currentPage)) {
        this.play().catch(() => {});
      }
    }
    this.notify();
  }

  onPageChange(newPage) {
    this.currentPage = newPage;
    const config = getAudioConfig();

    if (this.isQuizPage(newPage)) {
      // Khi vào phòng làm bài / ôn thi / thi đấu -> TỰ TẮT ĐI
      this.pause(true); // Ghi nhận là auto-paused
    } else {
      // Khi quay lại các trang khác (Home, Search, History, Admin, Result)
      if (config.bgMusicEnabled) {
        this.play().catch(() => {});
      }
    }
  }
}

export const bgMusic = new BackgroundMusicManager();
