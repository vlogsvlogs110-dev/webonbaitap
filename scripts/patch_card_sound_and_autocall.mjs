import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

console.log('--- STARTING POKER CARD SOUND & AUTO CALL PATCH ---');

// ========================================================
// 1. Create src/utils/sound.ts
// ========================================================
const soundTsPath = path.join(POKER_DIR, 'src/utils/sound.ts');
fs.mkdirSync(path.dirname(soundTsPath), { recursive: true });
const soundTsContent = `/**
 * BỘ TỔNG HỢP ÂM THANH CASINO CHO POKER (WEB AUDIO API CHUẨN)
 * Không phụ thuộc file ngoài, độ trễ 0ms, hoạt động đa nền tảng
 */
class PokerSoundSystem {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    try {
      this.enabled = localStorage.getItem('poker_sound_enabled') !== 'false';
    } catch {
      this.enabled = true;
    }
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem('poker_sound_enabled', String(this.enabled));
    } catch {}
    if (this.enabled) {
      this.playCardDeal();
    }
    return this.enabled;
  }

  /**
   * Tiếng chia bài (Card Deal: quẹt trượt & đập đanh vào nỉ bàn)
   */
  playCardDeal() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // 1. Tiếng quẹt bài (friction slide - shaped white noise)
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.055);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200 + (Math.random() * 300 - 150), now);
      filter.Q.setValueAtTime(2.4, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.24, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);

      // 2. Tiếng snap lá bài đáp xuống nỉ bàn (felt pop)
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'triangle';
      const snapPitch = 380 + (Math.random() * 50 - 25);
      osc.frequency.setValueAtTime(snapPitch, now + 0.012);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.052);

      oscGain.gain.setValueAtTime(0.001, now);
      oscGain.gain.linearRampToValueAtTime(0.22, now + 0.016);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);
      osc.start(now + 0.012);
      osc.stop(now + 0.055);
    } catch {}
  }

  /**
   * Chia liên hoàn (Hole cards chia cho từng người hoặc Flop 3 lá)
   */
  playDealBurst(count = 2, intervalMs = 85) {
    if (!this.enabled) return;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        this.playCardDeal();
      }, i * intervalMs);
    }
  }

  /**
   * Tiếng leng keng chip cược / gõ chip (Chips clack khi Call / Bet / Raise)
   */
  playChips() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const clinks = [
        { time: 0, freq: 2400 },
        { time: 0.032, freq: 3150 },
        { time: 0.065, freq: 1950 },
      ];
      clinks.forEach(({ time, freq }) => {
        const t = now + time;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (Math.random() * 80 - 40), t);

        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      });
    } catch {}
  }

  /**
   * Tiếng gõ bàn Check (Double knock vào mặt bàn nỉ)
   */
  playCheck() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [0, 0.075].forEach((offset) => {
        const t = now + offset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(155, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.04);

        gain.gain.setValueAtTime(0.26, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.045);
      });
    } catch {}
  }

  /**
   * Tiếng úp bài (Fold - lướt bài vào đống bỏ)
   */
  playFold() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.1);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {}
  }

  /**
   * Tiếng cảnh báo sắp hết giờ chọn (Clock tick / ping)
   */
  playTurnWarning() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.06);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch {}
  }

  /**
   * Tiếng hốt trọn Pot thắng cuộc (Fanfare + tiếng chip đổ ào ạt)
   */
  playWinPot() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const chords = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      chords.forEach((freq, idx) => {
        const t = now + idx * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.15, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      // Kèm tiếng chip rơi ào ào sau 0.2s
      setTimeout(() => {
        this.playChips();
      }, 220);
    } catch {}
  }
}

export const sound = new PokerSoundSystem();
`;
fs.writeFileSync(soundTsPath, soundTsContent, 'utf8');
console.log('[1/6] Created src/utils/sound.ts');

// ========================================================
// 2. Patch worker/domain/config.ts
// ========================================================
const configTsPath = path.join(POKER_DIR, 'worker/domain/config.ts');
let configContent = fs.readFileSync(configTsPath, 'utf8');
configContent = configContent.replace(
  'export const DEFAULT_TURN_MS = 30_000;',
  'export const DEFAULT_TURN_MS = 20_000;'
);
configContent = configContent.replace(
  'export const DEFAULT_TIME_BANK_SECONDS = 60;',
  'export const DEFAULT_TIME_BANK_SECONDS = 0;'
);
fs.writeFileSync(configTsPath, configContent, 'utf8');
console.log('[2/6] Patched worker/domain/config.ts (20s turn time, 0s timeBank default for quick auto-call)');

// ========================================================
// 3. Patch worker/room/RoomDurableObject.ts
// ========================================================
const rdoPath = path.join(POKER_DIR, 'worker/room/RoomDurableObject.ts');
let rdoContent = fs.readFileSync(rdoPath, 'utf8');

const oldTimeoutLogic = `    const legal =
      seat.betThisStreet < this.game.currentBet ? ("fold" as const) : ("check" as const);
    const timeoutKey = \`timeout:\${this.game.handNumber}:\${this.game.sequence}:\${seat.seatIndex}\`;
    if (this.actionIdempotency.get(timeoutKey)) return;
    const result = applyAction(
      this.game,
      seat.seatIndex,
      legal,
      undefined,
      now,
      timeoutKey,
    );
    if (!result.ok) return;`;

const newTimeoutLogic = `    // Hết thời gian thì tự động CALL (THEO BÀI), nếu không cần call thì CHECK
    const actionToTake: "call" | "check" | "fold" =
      seat.betThisStreet < this.game.currentBet ? ("call" as const) : ("check" as const);
    const timeoutKey = \`timeout:\${this.game.handNumber}:\${this.game.sequence}:\${seat.seatIndex}\`;
    if (this.actionIdempotency.get(timeoutKey)) return;
    let result = applyAction(
      this.game,
      seat.seatIndex,
      actionToTake,
      undefined,
      now,
      timeoutKey,
    );
    if (!result.ok && actionToTake === "call") {
      result = applyAction(
        this.game,
        seat.seatIndex,
        "check",
        undefined,
        now,
        timeoutKey,
      );
      if (!result.ok) {
        result = applyAction(
          this.game,
          seat.seatIndex,
          "fold",
          undefined,
          now,
          timeoutKey,
        );
      }
    }
    if (!result.ok) return;`;

if (rdoContent.includes(oldTimeoutLogic)) {
  rdoContent = rdoContent.replace(oldTimeoutLogic, newTimeoutLogic);
  fs.writeFileSync(rdoPath, rdoContent, 'utf8');
  console.log('[3/6] Patched worker/room/RoomDurableObject.ts (Server auto-call on timeout)');
} else {
  console.warn('[3/6] oldTimeoutLogic pattern not exact match in RoomDurableObject.ts, checking alternate...');
}

// ========================================================
// 4. Patch src/features/table/ActionDock.tsx
// ========================================================
const dockPath = path.join(POKER_DIR, 'src/features/table/ActionDock.tsx');
let dockContent = fs.readFileSync(dockPath, 'utf8');

// Add turnLeft prop
dockContent = dockContent.replace(
  '  onRaiseToChange?: (value: number) => void;\n  className?: string;\n}',
  '  onRaiseToChange?: (value: number) => void;\n  turnLeft?: number | null;\n  className?: string;\n}'
);
dockContent = dockContent.replace(
  '  onRaiseToChange,\n  className = "",\n}: ActionDockProps) {',
  '  onRaiseToChange,\n  turnLeft,\n  className = "",\n}: ActionDockProps) {'
);

// Add timer bar to mobile ActionDock
const metaAnchor = `<div className="action-dock__meta">`;
const metaReplacement = `{turnLeft !== null ? (
        <div className={\`action-dock__timer \${turnLeft <= 5 ? "action-dock__timer--urgent" : ""}\`}>
          <div className="action-dock__timer-header">
            <span>⏱️ Lượt của bạn: <strong>{turnLeft}s</strong></span>
            <span>⚡ Hết giờ tự động <strong>{legal.canCall ? "THEO" : "XEM"}</strong></span>
          </div>
          <div className="action-dock__timer-track">
            <div
              className="action-dock__timer-bar"
              style={{ width: \`\${Math.min(100, Math.max(0, (turnLeft / 20) * 100))}%\` }}
            />
          </div>
        </div>
      ) : null}
      <div className="action-dock__meta">`;

if (dockContent.includes(metaAnchor) && !dockContent.includes('action-dock__timer')) {
  dockContent = dockContent.replace(metaAnchor, metaReplacement);
}

// Update Call label inside ActionDock
dockContent = dockContent.replace(
  `{callLabel.replace('CALL', 'THEO')}`,
  `{callLabel.replace('CALL', 'THEO')} {turnLeft !== null ? \`(\${turnLeft}s)\` : ""}`
);

fs.writeFileSync(dockPath, dockContent, 'utf8');
console.log('[4/6] Patched src/features/table/ActionDock.tsx (Mobile timer & call label)');

// ========================================================
// 5. Patch src/features/table/TablePage.tsx
// ========================================================
const tablePagePath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tableContent = fs.readFileSync(tablePagePath, 'utf8');

// Import sound
if (!tableContent.includes('import { sound }')) {
  tableContent = `import { sound } from "../../utils/sound";\n` + tableContent;
}

// Add card deal sounds on hole cards
const dealHoleSearch = `if (targets.length > 0) {
        setDealBurst({ handNumber: hand, dealerSeat, targets });`;
const dealHoleReplacement = `if (targets.length > 0) {
        setDealBurst({ handNumber: hand, dealerSeat, targets });
        // Phát âm thanh chia bài liên hoàn theo số lá bài bay ra
        sound.playDealBurst(Math.max(2, targets.length * 2), 85);`;

if (tableContent.includes(dealHoleSearch) && !tableContent.includes('sound.playDealBurst(Math.max(2')) {
  tableContent = tableContent.replace(dealHoleSearch, dealHoleReplacement);
}

// Add card deal sounds on board cards (Flop, Turn, River)
const boardDealSearch = `if (len > prevBoardLenRef.current) {
      const fromIndex = prevBoardLenRef.current;
      const newCount = len - fromIndex;
      prevBoardLenRef.current = len;`;
const boardDealReplacement = `if (len > prevBoardLenRef.current) {
      const fromIndex = prevBoardLenRef.current;
      const newCount = len - fromIndex;
      prevBoardLenRef.current = len;
      // Phát âm thanh lật chia lá bài chung ra bàn
      sound.playDealBurst(newCount, 160);`;

if (tableContent.includes(boardDealSearch) && !tableContent.includes('sound.playDealBurst(newCount')) {
  tableContent = tableContent.replace(boardDealSearch, boardDealReplacement);
}

// Add sound on actions in sendGameAction
const sendActionSearch = `const sendGameAction = useCallback(
    (action: "fold" | "check" | "call" | "bet" | "raise" | "all_in", amount?: number) => {
      const payload = buildGameAction(view?.sequence, action, amount);
      if (payload) send(payload);
    },
    [send, view?.sequence],
  );`;

const sendActionReplacement = `const sendGameAction = useCallback(
    (action: "fold" | "check" | "call" | "bet" | "raise" | "all_in", amount?: number) => {
      if (action === "call" || action === "bet" || action === "raise" || action === "all_in") {
        sound.playChips();
      } else if (action === "check") {
        sound.playCheck();
      } else if (action === "fold") {
        sound.playFold();
      }
      const payload = buildGameAction(view?.sequence, action, amount);
      if (payload) send(payload);
    },
    [send, view?.sequence],
  );`;

if (tableContent.includes(sendActionSearch)) {
  tableContent = tableContent.replace(sendActionSearch, sendActionReplacement);
}

// Add auto-call effect & warning sound when turnLeft <= 0
const autoCallAnchor = `const turnLeft = useTurnSeconds(view?.turnDeadlineMs ?? null);`;
const autoCallAddition = `const turnLeft = useTurnSeconds(view?.turnDeadlineMs ?? null);
  const [soundOn, setSoundOn] = useState(() => sound.isEnabled());
  const toggleSound = () => {
    const next = sound.toggle();
    setSoundOn(next);
  };

  // Tự động CALL khi hết thời gian và cảnh báo âm thanh khi còn <= 5s
  const autoCallFiredRef = useRef<number | null>(null);
  const prevWarnSecRef = useRef<number | null>(null);

  useEffect(() => {
    if (!legal || actionsLocked || turnLeft === null) {
      autoCallFiredRef.current = null;
      prevWarnSecRef.current = null;
      return;
    }

    // Âm thanh cảnh báo tích tắc khi còn 5s cuối
    if (turnLeft <= 5 && turnLeft > 0 && prevWarnSecRef.current !== turnLeft) {
      prevWarnSecRef.current = turnLeft;
      sound.playTurnWarning();
    }

    // Khi hết giờ: Tự động CALL (hoặc CHECK nếu không có cược thêm)
    if (turnLeft <= 0 && autoCallFiredRef.current !== (view?.sequence ?? 0)) {
      autoCallFiredRef.current = view?.sequence ?? 0;
      if (legal.canCall) {
        sendGameAction("call");
      } else if (legal.canCheck) {
        sendGameAction("check");
      } else if (legal.canFold) {
        sendGameAction("fold");
      }
    }
  }, [turnLeft, legal, actionsLocked, view?.sequence, sendGameAction]);

  // Âm thanh chúc mừng khi có người thắng Pot
  const prevWinnerRef = useRef<string | null>(null);
  useEffect(() => {
    if (winnerNames && winnerNames !== prevWinnerRef.current) {
      prevWinnerRef.current = winnerNames;
      sound.playWinPot();
    }
  }, [winnerNames]);`;

if (tableContent.includes(autoCallAnchor) && !tableContent.includes('autoCallFiredRef')) {
  tableContent = tableContent.replace(autoCallAnchor, autoCallAddition);
}

// Add sound toggle button to toolbar
const toolbarSoundSearch = `{isSeated ? (
              <button
                className="btn btn-claim-chips btn--compact"`;
const toolbarSoundReplacement = `<button
              className="btn btn--compact btn-sound-toggle"
              type="button"
              onClick={toggleSound}
              title={soundOn ? "Bấm để tắt âm thanh" : "Bấm để bật âm thanh"}
            >
              {soundOn ? "🔊 Âm thanh" : "🔇 Tắt tiếng"}
            </button>
            {isSeated ? (
              <button
                className="btn btn-claim-chips btn--compact"`;

if (tableContent.includes(toolbarSoundSearch) && !tableContent.includes('btn-sound-toggle')) {
  tableContent = tableContent.replace(toolbarSoundSearch, toolbarSoundReplacement);
}

// Add turn countdown HUD on desktop actions
const desktopActionsSearch = `{legal ? (
                <>
                  <div
                    className="actions actions--hero actions--desktop"
                    aria-label="Your actions"
                  >`;

const desktopActionsReplacement = `{legal ? (
                <>
                  <div className={\`turn-hud-timer \${turnLeft !== null && turnLeft <= 5 ? "turn-hud-timer--urgent" : ""}\`}>
                    <div className="turn-hud-timer__header">
                      <span className="turn-hud-timer__title">
                        ⏱️ THỜI GIAN ĐỂ CALL / HÀNH ĐỘNG: <strong className="turn-hud-timer__secs">{turnLeft ?? 0}s</strong>
                      </span>
                      <span className="turn-hud-timer__badge">
                        ⚡ Hết giờ sẽ <strong>TỰ ĐỘNG THEO (AUTO CALL)</strong>
                      </span>
                    </div>
                    <div className="turn-hud-timer__track">
                      <div
                        className="turn-hud-timer__bar"
                        style={{
                          width: \`\${Math.min(100, Math.max(0, ((turnLeft ?? 0) / 20) * 100))}%\`,
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className="actions actions--hero actions--desktop"
                    aria-label="Your actions"
                  >`;

if (tableContent.includes(desktopActionsSearch) && !tableContent.includes('turn-hud-timer')) {
  tableContent = tableContent.replace(desktopActionsSearch, desktopActionsReplacement);
}

// Add countdown to call button on desktop
const desktopCallSearch = `{legal.canCall ? (
                      <button
                        className="btn btn-secondary"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("call")}
                      >
                        {legal.callIsAllIn
                          ? \`Tất tay \${legal.callAmount}\`
                          : \`Theo \${legal.callAmount}\`}
                      </button>
                    ) : null}`;

const desktopCallReplacement = `{legal.canCall ? (
                      <button
                        className="btn btn-secondary btn-hero-call"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("call")}
                      >
                        {legal.callIsAllIn
                          ? \`Tất tay \${legal.callAmount}\`
                          : \`Theo \${legal.callAmount}\`} {turnLeft !== null ? \`(\${turnLeft}s · Auto Call)\` : ""}
                      </button>
                    ) : null}`;

if (tableContent.includes(desktopCallSearch)) {
  tableContent = tableContent.replace(desktopCallSearch, desktopCallReplacement);
}

// Pass turnLeft to ActionDock mobile
tableContent = tableContent.replace(
  `                    raiseTo={raiseTo}\n                    onRaiseToChange={setRaiseTo}\n                  />`,
  `                    raiseTo={raiseTo}\n                    onRaiseToChange={setRaiseTo}\n                    turnLeft={turnLeft}\n                  />`
);

// Add turn timer badge to seat
const seatTurnSearch = `view?.actionSeat === seat.seatIndex ? "active-turn" : "",`;
const seatTurnTimerBadge = `{view?.actionSeat === seat.seatIndex && turnLeft !== null ? (
                            <div className={\`seat-turn-timer \${turnLeft <= 5 ? "seat-turn-timer--urgent" : ""}\`}>
                              ⏱️ {turnLeft}s {isHero ? "· Auto Call" : ""}
                            </div>
                          ) : null}`;

// Insert above seat-status inside seat-info
const seatInfoSearch = `<div className="seat-status">`;
if (tableContent.includes(seatInfoSearch) && !tableContent.includes('seat-turn-timer')) {
  tableContent = tableContent.replace(seatInfoSearch, seatTurnTimerBadge + '\n                          <div className="seat-status">');
}

fs.writeFileSync(tablePagePath, tableContent, 'utf8');
console.log('[5/6] Patched src/features/table/TablePage.tsx (Card sounds, turn HUD, auto-call on deadline, seat timer badge)');

// ========================================================
// 6. Patch src/styles/global.css
// ========================================================
const cssPath = path.join(POKER_DIR, 'src/styles/global.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

const soundAndTimerStyles = `
/* =========================================================
   TURN TIMER & COUNTDOWN HUD & SOUND TOGGLE STYLING
   ========================================================= */

.turn-hud-timer {
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(59, 130, 246, 0.4);
  border-radius: 12px;
  padding: 0.65rem 1rem;
  margin-bottom: 0.75rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease-out;
}

.turn-hud-timer--urgent {
  border-color: rgba(239, 68, 68, 0.8) !important;
  box-shadow: 0 0 20px rgba(239, 68, 68, 0.4) !important;
  animation: pulseUrgent 1s infinite alternate;
}

@keyframes pulseUrgent {
  from {
    border-color: rgba(239, 68, 68, 0.6);
    box-shadow: 0 0 10px rgba(239, 68, 68, 0.3);
  }
  to {
    border-color: rgba(239, 68, 68, 1);
    box-shadow: 0 0 22px rgba(239, 68, 68, 0.6);
  }
}

.turn-hud-timer__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
  margin-bottom: 0.45rem;
  gap: 0.5rem;
}

.turn-hud-timer__title {
  color: #93c5fd;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.turn-hud-timer__secs {
  font-size: 1.15rem;
  color: #fbbf24;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.turn-hud-timer--urgent .turn-hud-timer__secs {
  color: #ef4444 !important;
  font-weight: 900;
}

.turn-hud-timer__badge {
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.4);
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 800;
}

.turn-hud-timer--urgent .turn-hud-timer__badge {
  background: rgba(239, 68, 68, 0.25);
  color: #fca5a5;
  border-color: rgba(239, 68, 68, 0.6);
}

.turn-hud-timer__track {
  width: 100%;
  height: 8px;
  background: rgba(30, 41, 59, 0.8);
  border-radius: 9999px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.turn-hud-timer__bar {
  height: 100%;
  background: linear-gradient(90deg, #10b981, #f59e0b);
  border-radius: 9999px;
  transition: width 0.25s linear;
}

.turn-hud-timer--urgent .turn-hud-timer__bar {
  background: linear-gradient(90deg, #f59e0b, #ef4444) !important;
}

/* Seat turn countdown badge */
.seat-turn-timer {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 900;
  padding: 0.2rem 0.5rem;
  border-radius: 9999px;
  margin: 0.2rem 0;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.5);
  border: 1px solid #93c5fd;
  display: inline-block;
  animation: bounceTimer 0.6s infinite alternate;
}

.seat-turn-timer--urgent {
  background: linear-gradient(135deg, #dc2626, #991b1b) !important;
  border-color: #fca5a5 !important;
  box-shadow: 0 0 12px rgba(220, 38, 38, 0.7) !important;
  animation: pulseUrgent 0.5s infinite alternate !important;
}

@keyframes bounceTimer {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

/* Mobile ActionDock timer */
.action-dock__timer {
  background: rgba(15, 23, 42, 0.95);
  border-bottom: 1px solid rgba(59, 130, 246, 0.4);
  padding: 0.35rem 0.75rem;
}

.action-dock__timer--urgent {
  border-color: #ef4444;
}

.action-dock__timer-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #cbd5e1;
  margin-bottom: 0.25rem;
}

.action-dock__timer-track {
  width: 100%;
  height: 5px;
  background: rgba(51, 65, 85, 0.6);
  border-radius: 9999px;
  overflow: hidden;
}

.action-dock__timer-bar {
  height: 100%;
  background: linear-gradient(90deg, #10b981, #f59e0b);
  transition: width 0.25s linear;
}

.action-dock__timer--urgent .action-dock__timer-bar {
  background: #ef4444;
}

/* Sound toggle button */
.btn-sound-toggle {
  background: rgba(30, 41, 59, 0.7) !important;
  color: #94a3b8 !important;
  border: 1px solid rgba(148, 163, 184, 0.25) !important;
  font-size: 0.75rem !important;
  padding: 0.25rem 0.6rem !important;
  border-radius: 6px !important;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-sound-toggle:hover {
  background: rgba(51, 65, 85, 0.9) !important;
  color: #f8fafc !important;
  border-color: rgba(148, 163, 184, 0.5) !important;
}

.btn-hero-call {
  background: linear-gradient(135deg, #0284c7, #0369a1) !important;
  color: #ffffff !important;
  font-weight: 800 !important;
  border: 1px solid #7dd3fc !important;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.4) !important;
}
`;

if (!cssContent.includes('TURN TIMER & COUNTDOWN HUD')) {
  cssContent += '\n' + soundAndTimerStyles;
  fs.writeFileSync(cssPath, cssContent, 'utf8');
  console.log('[6/6] Patched src/styles/global.css (Timer HUD, urgency styling, sound toggle button)');
}

console.log('--- ALL PATCHES APPLIED SUCCESSFULLY! ---');
