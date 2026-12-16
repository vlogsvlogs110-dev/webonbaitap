import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

console.log('--- STARTING COMPLETE POKER UPGRADE: 1K STACK, 500 RELIEF, BEAUTIFUL BUTTON LAYOUT ---');

// ========================================================
// 1. worker/domain/engine.ts
// ========================================================
const enginePath = path.join(POKER_DIR, 'worker/domain/engine.ts');
let engineCode = fs.readFileSync(enginePath, 'utf8');

// Default rebuy: 500 chips, must have 0 stack
const oldRebuyBlock = `export function rebuyPlayer(
  state: GameState,
  playerId: string,
  chips?: number,
): { ok: true } | { ok: false; error: string } {
  const seat = state.seats.find((s) => s.playerId === playerId);
  if (!seat) return { ok: false, error: "Người chơi chưa ngồi vào ghế." };
  if (
    state.street !== "waiting" &&
    seat.status !== "sitting_out" &&
    seat.status !== "waiting_next_hand" &&
    seat.status !== "seated"
  ) {
    return { ok: false, error: "Vui lòng đợi ván bài kết thúc để nhận thêm chip." };
  }
  // HẾT TIỀN (0 chip) MỚI ĐƯỢC NHẬN 500.000 CHIP CỨU TRỢ
  if ((seat.stack || 0) > 0) {
    return {
      ok: false,
      error: \`Bạn vẫn còn \${seat.stack.toLocaleString("vi-VN")} chip! Hết tiền (0 chip) mới được nhận cứu trợ 500.000 xu.\`,
    };
  }
  const amount = chips ?? 500_000;
  if (!Number.isInteger(amount) || amount < 1 || amount > 100_000_000) {
    return {
      ok: false,
      error: "Số chip phải từ 1 đến 100.000.000 xu ảo.",
    };
  }
  seat.stack = amount;
  if (seat.status === "sitting_out") {
    seat.status = state.street === "waiting" ? "seated" : "waiting_next_hand";
  }
  state.sequence += 1;
  return { ok: true };
}`;

const newRebuyBlock = `export function rebuyPlayer(
  state: GameState,
  playerId: string,
  chips?: number,
): { ok: true } | { ok: false; error: string } {
  const seat = state.seats.find((s) => s.playerId === playerId);
  if (!seat) return { ok: false, error: "Người chơi chưa ngồi vào ghế." };
  if (
    state.street !== "waiting" &&
    seat.status !== "sitting_out" &&
    seat.status !== "waiting_next_hand" &&
    seat.status !== "seated"
  ) {
    return { ok: false, error: "Vui lòng đợi ván bài kết thúc để nhận thêm chip." };
  }
  // HẾT TIỀN (0 chip) MỚI ĐƯỢC NHẬN CỨU TRỢ 500 XU
  if ((seat.stack || 0) > 0) {
    return {
      ok: false,
      error: \`Bạn vẫn còn \${seat.stack.toLocaleString("vi-VN")} chip! Hết tiền (0 chip) mới được nhận cứu trợ 500 xu.\`,
    };
  }
  const amount = chips ?? 500;
  if (!Number.isInteger(amount) || amount < 1 || amount > 100_000_000) {
    return {
      ok: false,
      error: "Số chip phải từ 1 đến 100.000.000 xu ảo.",
    };
  }
  seat.stack = amount;
  if (seat.status === "sitting_out") {
    seat.status = state.street === "waiting" ? "seated" : "waiting_next_hand";
  }
  state.sequence += 1;
  return { ok: true };
}`;

if (engineCode.includes(oldRebuyBlock)) {
  engineCode = engineCode.replace(oldRebuyBlock, newRebuyBlock);
} else {
  // Replace fallback pattern if any
  engineCode = engineCode.replace(
    /const amount = chips \?\? \d+;[\s\S]*?seat\.stack = amount;/,
    `const amount = chips ?? 500;\n  seat.stack = amount;`
  );
  engineCode = engineCode.replaceAll('500.000 xu', '500 xu');
  engineCode = engineCode.replaceAll('500.000 chip', '500 chip');
}

// Ensure seatPlayer defaults startingStack to 1000 if not set
engineCode = engineCode.replace(
  'seat.stack = state.config.startingStack;',
  'seat.stack = state.config.startingStack || 1000;'
);

fs.writeFileSync(enginePath, engineCode, 'utf8');
console.log('[1/7] Patched worker/domain/engine.ts: rebuy = 500 chips when stack === 0, startingStack = 1000');

// ========================================================
// 2. worker/room/RoomDurableObject.ts
// ========================================================
const rdoPath = path.join(POKER_DIR, 'worker/room/RoomDurableObject.ts');
let rdoCode = fs.readFileSync(rdoPath, 'utf8');

rdoCode = rdoCode.replace(
  /const amount = body\.chips \?\? \d+;/,
  'const amount = body.chips ?? 500;'
);
rdoCode = rdoCode.replace(
  /message: "🐔 Bạn gà hết tiền rồi mới đi nhận.*?xu à :\)\)\)"/,
  'message: "🐔 Bạn gà hết tiền rồi mới đi nhận 500 xu à :)))"'
);

fs.writeFileSync(rdoPath, rdoCode, 'utf8');
console.log('[2/7] Patched worker/room/RoomDurableObject.ts: rebuy amount 500');

// ========================================================
// 3. src/features/lobby/HomePage.tsx
// ========================================================
const hpPath = path.join(POKER_DIR, 'src/features/lobby/HomePage.tsx');
let hpCode = fs.readFileSync(hpPath, 'utf8');

hpCode = hpCode.replace(
  'const [smallBlind, setSmallBlind] = useState(250);',
  'const [smallBlind, setSmallBlind] = useState(10);'
);
hpCode = hpCode.replace(
  'const [startingStack, setStartingStack] = useState(50000);',
  'const [startingStack, setStartingStack] = useState(1000);'
);
hpCode = hpCode.replace(
  '<label htmlFor="stack">Số chip khởi đầu (Ví dụ: 50.000 xu ảo)</label>',
  '<label htmlFor="stack">Số chip khởi đầu (Mặc định: 1.000 xu ảo · 1k chip)</label>'
);
fs.writeFileSync(hpPath, hpCode, 'utf8');
console.log('[3/7] Patched src/features/lobby/HomePage.tsx: default 1k chip (SB 10 / BB 20)');

// ========================================================
// 4. worker/routes/rooms.ts
// ========================================================
const roomsPath = path.join(POKER_DIR, 'worker/routes/rooms.ts');
let roomsCode = fs.readFileSync(roomsPath, 'utf8');

roomsCode = roomsCode.replace(
  'smallBlind: z.number().int().positive(),',
  'smallBlind: z.number().int().positive().default(10),'
);
roomsCode = roomsCode.replace(
  'startingStack: z.number().int().min(10).max(100_000_000),',
  'startingStack: z.number().int().min(10).max(100_000_000).default(1000),'
);

fs.writeFileSync(roomsPath, roomsCode, 'utf8');
console.log('[4/7] Patched worker/routes/rooms.ts: default room schema smallBlind=10, startingStack=1000');

// ========================================================
// 5. src/features/table/ActionDock.tsx (Mobile UI upgrade)
// ========================================================
const dockPath = path.join(POKER_DIR, 'src/features/table/ActionDock.tsx');
let dockCode = fs.readFileSync(dockPath, 'utf8');

// Replace button classes in ActionDock for high-end styling
dockCode = dockCode.replace(
  'className="btn btn-danger action-dock__btn"',
  'className="btn btn-action btn-action--fold action-dock__btn"'
);
dockCode = dockCode.replace(
  'className="btn btn-secondary action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("check")}',
  'className="btn btn-action btn-action--check action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("check")}'
);
dockCode = dockCode.replace(
  'className="btn btn-secondary action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("call")}',
  'className="btn btn-action btn-action--call action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("call")}'
);
dockCode = dockCode.replace(
  'className="btn btn-primary action-dock__btn"\n            type="button"\n            disabled={disabled || !withinRaiseRange(raiseTo, minTo, maxTo)}\n            onClick={() => sendAction(legal.canBet ? "bet" : "raise", raiseTo)}',
  'className="btn btn-action btn-action--raise action-dock__btn"\n            type="button"\n            disabled={disabled || !withinRaiseRange(raiseTo, minTo, maxTo)}\n            onClick={() => sendAction(legal.canBet ? "bet" : "raise", raiseTo)}'
);
dockCode = dockCode.replace(
  'className="btn btn-secondary action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("all_in")}',
  'className="btn btn-action btn-action--allin action-dock__btn"\n            type="button"\n            disabled={disabled}\n            onClick={() => sendAction("all_in")}'
);

fs.writeFileSync(dockPath, dockCode, 'utf8');
console.log('[5/7] Patched src/features/table/ActionDock.tsx');

// ========================================================
// 6. src/features/table/TablePage.tsx (Desktop & Toolbar Layout)
// ========================================================
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

// Update claimMoreChips for 500 chips
tpCode = tpCode.replaceAll('chips: 500000', 'chips: 500');
tpCode = tpCode.replaceAll('chips: 50000', 'chips: 500');
tpCode = tpCode.replaceAll('+500.000 Chip', '+500 Chip');
tpCode = tpCode.replaceAll('+500.000 CHIP', '+500 CHIP');
tpCode = tpCode.replaceAll('+50.000 Chip', '+500 Chip');
tpCode = tpCode.replaceAll('+50.000 CHIP', '+500 CHIP');
tpCode = tpCode.replaceAll('500.000 chip', '500 chip');
tpCode = tpCode.replaceAll('500.000 xu', '500 xu');

// Redesign Desktop Actions with Bet Presets, Bet Slider & Harmonious Button Row
const desktopActionsSearch = `{legal ? (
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
                  >
                    {legal.canFold ? (
                      <button
                        className="btn btn-danger"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("fold")}
                      >
                        Fold
                      </button>
                    ) : null}
                    {legal.canCheck ? (
                      <button
                        className="btn btn-secondary"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("check")}
                      >
                        Check
                      </button>
                    ) : null}
                    {legal.canCall ? (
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
                    ) : null}
                    {legal.canBet || legal.canRaise ? (
                      <>
                        <label className="sr-only" htmlFor="raiseTo">
                          Raise to
                        </label>
                        <input
                          id="raiseTo"
                          type="number"
                          min={legal.canBet ? legal.minBet : legal.minRaiseTo}
                          max={legal.canBet ? legal.maxBet : legal.maxRaiseTo}
                          value={raiseTo}
                          disabled={actionsLocked}
                          onChange={(e) => setRaiseTo(Number(e.target.value))}
                        />
                        <button
                          className="btn btn-primary"
                          type="button"
                          disabled={actionsLocked}
                          onClick={() =>
                            sendGameAction(legal.canBet ? "bet" : "raise", raiseTo)
                          }
                        >
                          {legal.canBet ? "Cược" : "Tố đến"} {raiseTo}
                        </button>
                      </>
                    ) : null}
                    {legal.canAllIn ? (
                      <button
                        className="btn btn-secondary"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("all_in")}
                      >
                        All-in
                      </button>
                    ) : null}
                  </div>`;

const desktopActionsReplacement = `{legal ? (
                <div className="poker-action-console actions--desktop">
                  <div className={\`turn-hud-timer \${turnLeft != null && turnLeft <= 5 ? "turn-hud-timer--urgent" : ""}\`}>
                    <div className="turn-hud-timer__header">
                      <span className="turn-hud-timer__title">
                        ⏱️ THỜI GIAN ĐỂ CALL / HÀNH ĐỘNG: <strong className="turn-hud-timer__secs">{turnLeft ?? 0}s</strong>
                      </span>
                      <span className="turn-hud-timer__badge">
                        ⚡ Hết giờ tự động <strong>{legal.canCall ? "THEO BÀI (CALL)" : "XEM BÀI (CHECK)"}</strong>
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

                  {(legal.canBet || legal.canRaise) ? (
                    <div className="action-sizing-console">
                      <div className="action-presets-row">
                        <button
                          type="button"
                          className="btn-preset-pill"
                          disabled={actionsLocked}
                          onClick={() => setRaiseTo(legal.canBet ? legal.minBet : legal.minRaiseTo)}
                        >
                          Min ({(legal.canBet ? legal.minBet : legal.minRaiseTo).toLocaleString("vi-VN")})
                        </button>
                        <button
                          type="button"
                          className="btn-preset-pill"
                          disabled={actionsLocked}
                          onClick={() => {
                            const minVal = legal.canBet ? legal.minBet : legal.minRaiseTo;
                            const maxVal = legal.canBet ? legal.maxBet : legal.maxRaiseTo;
                            const potVal = view?.pot ?? 0;
                            const half = legal.canBet
                              ? Math.floor(potVal * 0.5)
                              : (view?.currentBet ?? 0) + legal.callAmount + Math.floor(potVal * 0.5);
                            setRaiseTo(Math.min(maxVal, Math.max(minVal, half)));
                          }}
                        >
                          1/2 Pot
                        </button>
                        <button
                          type="button"
                          className="btn-preset-pill"
                          disabled={actionsLocked}
                          onClick={() => {
                            const minVal = legal.canBet ? legal.minBet : legal.minRaiseTo;
                            const maxVal = legal.canBet ? legal.maxBet : legal.maxRaiseTo;
                            const potVal = view?.pot ?? 0;
                            const full = legal.canBet
                              ? potVal
                              : (view?.currentBet ?? 0) + legal.callAmount + potVal;
                            setRaiseTo(Math.min(maxVal, Math.max(minVal, full)));
                          }}
                        >
                          Cả Pot
                        </button>
                        <button
                          type="button"
                          className="btn-preset-pill btn-preset-pill--allin"
                          disabled={actionsLocked}
                          onClick={() => setRaiseTo(legal.canBet ? legal.maxBet : legal.maxRaiseTo)}
                        >
                          Tất tay ({(legal.canBet ? legal.maxBet : legal.maxRaiseTo).toLocaleString("vi-VN")})
                        </button>
                      </div>

                      <div className="action-slider-row">
                        <input
                          type="range"
                          className="action-range-slider"
                          min={legal.canBet ? legal.minBet : legal.minRaiseTo}
                          max={legal.canBet ? legal.maxBet : legal.maxRaiseTo}
                          value={raiseTo}
                          disabled={actionsLocked}
                          onChange={(e) => setRaiseTo(Number(e.target.value))}
                        />
                        <div className="action-number-wrap">
                          <input
                            id="raiseTo"
                            type="number"
                            className="action-number-input"
                            min={legal.canBet ? legal.minBet : legal.minRaiseTo}
                            max={legal.canBet ? legal.maxBet : legal.maxRaiseTo}
                            value={raiseTo}
                            disabled={actionsLocked}
                            onChange={(e) => setRaiseTo(Number(e.target.value))}
                          />
                          <span className="action-number-unit">chip</span>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <div className="actions-primary-grid" aria-label="Your actions">
                    {legal.canFold ? (
                      <button
                        className="btn-action-hero btn-action-hero--fold"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("fold")}
                      >
                        <span className="action-icon">✕</span>
                        <span className="action-title">ÚP BÀI</span>
                        <span className="action-sub">Fold</span>
                      </button>
                    ) : null}

                    {legal.canCheck ? (
                      <button
                        className="btn-action-hero btn-action-hero--check"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("check")}
                      >
                        <span className="action-icon">👁️</span>
                        <span className="action-title">XEM BÀI</span>
                        <span className="action-sub">Check (0 chip)</span>
                      </button>
                    ) : null}

                    {legal.canCall ? (
                      <button
                        className="btn-action-hero btn-action-hero--call"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("call")}
                      >
                        <span className="action-icon">⚡</span>
                        <span className="action-title">THEO BÀI</span>
                        <span className="action-sub">
                          {legal.callIsAllIn
                            ? \`Tất tay: \${legal.callAmount.toLocaleString("vi-VN")}\`
                            : \`\${legal.callAmount.toLocaleString("vi-VN")} chip\`}
                          {turnLeft != null ? \` · \${turnLeft}s\` : ""}
                        </span>
                      </button>
                    ) : null}

                    {(legal.canBet || legal.canRaise) ? (
                      <button
                        className="btn-action-hero btn-action-hero--raise"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() =>
                          sendGameAction(legal.canBet ? "bet" : "raise", raiseTo)
                        }
                      >
                        <span className="action-icon">🪙</span>
                        <span className="action-title">{legal.canBet ? "CƯỢC" : "TỐ ĐẾN"}</span>
                        <span className="action-sub">{raiseTo.toLocaleString("vi-VN")} chip</span>
                      </button>
                    ) : null}

                    {legal.canAllIn ? (
                      <button
                        className="btn-action-hero btn-action-hero--allin"
                        type="button"
                        disabled={actionsLocked}
                        onClick={() => sendGameAction("all_in")}
                      >
                        <span className="action-icon">🔥</span>
                        <span className="action-title">TẤT TAY</span>
                        <span className="action-sub">All-in</span>
                      </button>
                    ) : null}
                  </div>
                </div>`;

if (tpCode.includes(desktopActionsSearch)) {
  tpCode = tpCode.replace(desktopActionsSearch, desktopActionsReplacement);
  console.log('[TablePage.tsx] Successfully upgraded Desktop Action Console!');
} else {
  console.warn('[TablePage.tsx] desktopActionsSearch pattern did not match exactly, applying regex replace...');
  const rx = /\{legal \? \([\s\S]*?<div\s+className="actions actions--hero actions--desktop"[\s\S]*?<\/div>/;
  if (rx.test(tpCode)) {
    tpCode = tpCode.replace(rx, desktopActionsReplacement);
    console.log('[TablePage.tsx] Regex replaced Desktop Action Console!');
  }
}

fs.writeFileSync(tpPath, tpCode, 'utf8');
console.log('[6/7] Patched src/features/table/TablePage.tsx');

// ========================================================
// 7. src/styles/global.css (Rich Aesthetics & Button Redesign)
// ========================================================
const cssPath = path.join(POKER_DIR, 'src/styles/global.css');
let cssCode = fs.readFileSync(cssPath, 'utf8');

const modernConsoleStyles = `
/* =========================================================
   POKER VIP ACTION CONSOLE & BEAUTIFUL BUTTON REDISTRIBUTION
   ========================================================= */

.poker-action-console {
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 1rem 1.25rem;
  margin-top: 1rem;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  animation: slideUpFade 0.25s ease-out;
}

@keyframes slideUpFade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Sizing Console: Presets + Slider */
.action-sizing-console {
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 0.65rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.action-presets-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.btn-preset-pill {
  background: rgba(51, 65, 85, 0.8);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 9999px;
  padding: 0.3rem 0.85rem;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-preset-pill:hover:not(:disabled) {
  background: #3b82f6;
  color: #ffffff;
  border-color: #60a5fa;
  transform: translateY(-1px);
}

.btn-preset-pill--allin {
  background: rgba(220, 38, 38, 0.3) !important;
  color: #fca5a5 !important;
  border-color: rgba(239, 68, 68, 0.5) !important;
}

.btn-preset-pill--allin:hover:not(:disabled) {
  background: #dc2626 !important;
  color: #ffffff !important;
}

.action-slider-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.action-range-slider {
  flex: 1;
  height: 6px;
  accent-color: #f59e0b;
  cursor: pointer;
  border-radius: 9999px;
}

.action-number-wrap {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  padding: 0.25rem 0.6rem;
}

.action-number-input {
  width: 90px;
  background: transparent;
  border: none;
  color: #fbbf24;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 800;
  font-size: 0.95rem;
  text-align: right;
  outline: none;
}

.action-number-unit {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 700;
}

/* Primary Action Buttons Grid */
.actions-primary-grid {
  display: flex;
  justify-content: center;
  align-items: stretch;
  gap: 0.65rem;
  flex-wrap: wrap;
}

.btn-action-hero {
  flex: 1 1 120px;
  min-width: 110px;
  max-width: 170px;
  min-height: 60px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  border: 1.5px solid transparent;
  text-align: center;
}

.btn-action-hero:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.02);
}

.btn-action-hero:active:not(:disabled) {
  transform: translateY(1px) scale(0.98);
}

.btn-action-hero:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  filter: grayscale(0.5);
}

.btn-action-hero .action-icon {
  font-size: 1.15rem;
  line-height: 1;
}

.btn-action-hero .action-title {
  font-size: 0.88rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 1.1;
}

.btn-action-hero .action-sub {
  font-size: 0.7rem;
  font-weight: 700;
  opacity: 0.9;
  line-height: 1.1;
}

/* Fold Button */
.btn-action-hero--fold {
  background: linear-gradient(135deg, #7f1d1d, #991b1b);
  color: #fecaca;
  border-color: #ef4444;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.35);
}
.btn-action-hero--fold:hover:not(:disabled) {
  background: linear-gradient(135deg, #991b1b, #b91c1c);
  box-shadow: 0 6px 18px rgba(220, 38, 38, 0.55);
}

/* Check Button */
.btn-action-hero--check {
  background: linear-gradient(135deg, #1e293b, #334155);
  color: #e2e8f0;
  border-color: #64748b;
  box-shadow: 0 4px 14px rgba(100, 116, 139, 0.3);
}
.btn-action-hero--check:hover:not(:disabled) {
  background: linear-gradient(135deg, #334155, #475569);
  color: #ffffff;
  border-color: #94a3b8;
}

/* Call Button (Heroic Emerald Glow) */
.btn-action-hero--call {
  background: linear-gradient(135deg, #065f46, #059669);
  color: #ffffff;
  border-color: #34d399;
  box-shadow: 0 4px 16px rgba(16, 185, 129, 0.45);
}
.btn-action-hero--call:hover:not(:disabled) {
  background: linear-gradient(135deg, #059669, #10b981);
  box-shadow: 0 6px 22px rgba(16, 185, 129, 0.7);
}

/* Raise / Bet Button (Gold metallic) */
.btn-action-hero--raise {
  background: linear-gradient(135deg, #b45309, #d97706);
  color: #ffffff;
  border-color: #fde68a;
  box-shadow: 0 4px 16px rgba(245, 158, 11, 0.45);
}
.btn-action-hero--raise:hover:not(:disabled) {
  background: linear-gradient(135deg, #d97706, #f59e0b);
  box-shadow: 0 6px 22px rgba(245, 158, 11, 0.7);
}

/* All-in Button (Flame Orange-Red) */
.btn-action-hero--allin {
  background: linear-gradient(135deg, #991b1b, #ea580c);
  color: #ffffff;
  border-color: #fed7aa;
  box-shadow: 0 4px 16px rgba(234, 88, 12, 0.45);
}
.btn-action-hero--allin:hover:not(:disabled) {
  background: linear-gradient(135deg, #b91c1c, #f97316);
  box-shadow: 0 6px 24px rgba(234, 88, 12, 0.75);
}

/* Toolbar Buttons Consistency */
.table-toolbar__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.table-toolbar__actions .btn {
  border-radius: 9999px !important;
  font-weight: 700 !important;
  font-size: 0.78rem !important;
  padding: 0.35rem 0.85rem !important;
  letter-spacing: 0.01em;
}
`;

if (!cssCode.includes('POKER VIP ACTION CONSOLE')) {
  cssCode += '\n' + modernConsoleStyles;
  fs.writeFileSync(cssPath, cssCode, 'utf8');
  console.log('[7/7] Appended modern VIP action console styles to global.css');
}

console.log('--- COMPLETE POKER UPGRADE SCRIPT FINISHED! ---');
