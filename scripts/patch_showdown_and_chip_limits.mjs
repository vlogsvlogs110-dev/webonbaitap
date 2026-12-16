import fs from 'fs';
import path from 'path';

const POKER_ROOT = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

console.log('=== BẮT ĐẦU PATCH SHOWDOWN CHẬM & GIỚI HẠN CHIP POKER ===');

// 1. PATCH src/features/table/WinCelebration.tsx
const winCelebrationPath = path.join(POKER_ROOT, 'src/features/table/WinCelebration.tsx');
const newWinCelebrationCode = `/* eslint-disable react-refresh/only-export-components */
import { useEffect, useMemo, useState } from "react";
import { PlayingCard } from "./PlayingCard";

export interface WinCelebrationWinner {
  playerId: string;
  amount: number;
  potIndex: number;
  hand?: {
    category: string;
    label: string;
    bestFive: string[];
    strength: number[];
  };
}

export interface WinCelebrationProps {
  winners: WinCelebrationWinner[];
  displayNameFor: (playerId: string) => string;
  /** Bumps when a new hand starts so the overlay dismisses. */
  handNumber: number;
  onDismiss?: () => void;
  /** Auto-hide duration in ms (default 9500ms). */
  durationMs?: number;
  countdown?: number | null;
  onDealNow?: () => void;
}

export interface PotSummary {
  potIndex: number;
  label: string | null;
  bestFive: string[] | null;
  names: string[];
  amount: number;
}

export function summarizePots(
  winners: WinCelebrationWinner[],
  displayNameFor: (playerId: string) => string,
): PotSummary[] {
  const byPot = new Map<number, PotSummary>();
  for (const w of winners) {
    let row = byPot.get(w.potIndex);
    if (!row) {
      row = {
        potIndex: w.potIndex,
        label: w.hand?.label ?? null,
        bestFive: w.hand?.bestFive ?? null,
        names: [],
        amount: 0,
      };
      byPot.set(w.potIndex, row);
    }
    const name = displayNameFor(w.playerId);
    if (!row.names.includes(name)) {
      row.names.push(name);
    }
    row.amount += w.amount;
    if (!row.label && w.hand?.label) {
      row.label = w.hand.label;
      row.bestFive = w.hand.bestFive;
    }
  }
  return [...byPot.values()].sort((a, b) => a.potIndex - b.potIndex);
}

/** Codes from contested winning best-five hands (for board / hole highlighting). */
export function winningBestFiveCodes(winners: WinCelebrationWinner[]): Set<string> {
  const codes = new Set<string>();
  for (const w of winners) {
    for (const c of w.hand?.bestFive ?? []) codes.add(c);
  }
  return codes;
}

function BestFiveCards({ cards, label }: { cards: string[]; label: string }) {
  return (
    <div className="win-celebration__cards" aria-label={label}>
      {cards.map((c, i) => (
        <span key={\`\${c}-\${i}\`} className="win-celebration__card">
          <PlayingCard code={c} size="board" className="win-celebration__face" />
        </span>
      ))}
    </div>
  );
}

export function WinCelebration({
  winners,
  displayNameFor,
  handNumber,
  onDismiss,
  durationMs = 9500,
  countdown,
  onDealNow,
}: WinCelebrationProps) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  const pots = useMemo(
    () => summarizePots(winners, displayNameFor),
    [winners, displayNameFor],
  );

  const contested = pots.filter((p) => p.bestFive && p.bestFive.length > 0);
  const primary = pots[0];
  const multiPot = pots.length > 1;

  const totalAmount = useMemo(() => {
    return winners.reduce((sum, w) => sum + w.amount, 0);
  }, [winners]);

  const winnerNames = useMemo(() => {
    const names = new Set<string>();
    for (const w of winners) {
      names.add(displayNameFor(w.playerId));
    }
    return Array.from(names).join(" & ");
  }, [winners, displayNameFor]);

  const handRankLabel = primary?.label ?? "Đối thủ đã bỏ bài (Fold)";

  useEffect(() => {
    setVisible(true);
    setExiting(false);
    const fadeId = window.setTimeout(
      () => setExiting(true),
      Math.max(0, durationMs - 500),
    );
    const hideId = window.setTimeout(() => {
      setVisible(false);
      onDismiss?.();
    }, durationMs);
    return () => {
      window.clearTimeout(fadeId);
      window.clearTimeout(hideId);
    };
  }, [handNumber, winners, durationMs, onDismiss]);

  if (!visible || winners.length === 0) return null;

  return (
    <div
      className={\`win-celebration\${exiting ? " win-celebration--exit" : ""}\`}
      role="status"
      aria-live="polite"
      aria-label={\`\${winnerNames} chiến thắng \${totalAmount} chip\`}
    >
      <div className="win-celebration__panel">
        <p className="win-celebration__eyebrow">
          {contested.length > 0 ? "🏆 SHOWDOWN · KẾT QUẢ VÁN BÀI" : "🏆 CHIẾN THẮNG · ĐỐI THỦ BỎ BÀI"}
        </p>

        {/* Tên người chiến thắng to rõ ràng */}
        <h2 className="win-celebration__rank">
          👑 {winnerNames} CHIẾN THẮNG!
        </h2>

        {/* Số chip thắng rực rỡ */}
        <div className="win-celebration__amount">
          +{totalAmount.toLocaleString("vi-VN")} CHIP
        </div>

        {/* Tên bộ bài chiến thắng */}
        <div className="win-celebration__hand-label">
          {contested.length > 0 ? \`🃏 \${handRankLabel}\` : "⚡ Ăn trọn Pot (Tất cả đối thủ đã Fold)"}
        </div>

        {/* 5 lá bài kết hợp chiến thắng hiện lần lượt như Poker thật */}
        {!multiPot && primary?.bestFive && primary.bestFive.length > 0 ? (
          <div className="win-celebration__cards-wrapper">
            <span className="win-celebration__cards-hint">Bộ 5 lá bài mạnh nhất:</span>
            <BestFiveCards cards={primary.bestFive} label="Winning five cards" />
          </div>
        ) : null}

        {multiPot
          ? pots.map((p) => {
              const potName = p.potIndex === 0 ? "Pot chính" : \`Pot phụ \${p.potIndex}\`;
              return (
                <div key={p.potIndex} className="win-celebration__pot">
                  <p className="win-celebration__side">
                    <strong>{potName}</strong> ({p.amount.toLocaleString("vi-VN")} chip):{" "}
                    <strong>{p.names.join(" & ")}</strong> ({p.label ?? "Ăn pot"})
                  </p>
                  {p.bestFive && p.bestFive.length > 0 ? (
                    <BestFiveCards
                      cards={p.bestFive}
                      label={\`\${potName} winning five cards\`}
                    />
                  ) : null}
                </div>
              );
            })
          : null}

        {/* Đếm ngược kết thúc ván từ từ để người chơi nắm rõ */}
        <div className="win-celebration__countdown-bar">
          <span className="win-celebration__countdown-text">
            ⏳ Ván mới sẽ tự động chia sau{" "}
            <strong>{countdown !== null && countdown !== undefined ? countdown : 10}s</strong>...
          </span>
          <div className="win-celebration__timer-fill">
            <div
              className="win-celebration__timer-progress"
              style={{
                width: \`\${Math.max(5, Math.min(100, (((countdown ?? 10) / 10) * 100)))}%\`,
              }}
            />
          </div>
          {onDealNow ? (
            <button
              className="btn-deal-now"
              type="button"
              onClick={onDealNow}
              title="Bắt đầu ván mới ngay"
            >
              ⚡ Bắt đầu ngay
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Player ids that should pulse as winners for this result. */
export function winningPlayerIds(winners: WinCelebrationWinner[]): Set<string> {
  return new Set(winners.map((w) => w.playerId));
}
`;
fs.writeFileSync(winCelebrationPath, newWinCelebrationCode, 'utf8');
console.log('✅ Đã cập nhật WinCelebration.tsx với hiển thị người thắng to rõ, +chip, và bộ 5 lá bài!');

// 2. PATCH src/styles/global.css
const globalCssPath = path.join(POKER_ROOT, 'src/styles/global.css');
let globalCss = fs.readFileSync(globalCssPath, 'utf8');

// Replace win-celebration styles
const celebrationCssSearch = /\.win-celebration\s*\{[\s\S]*?\.win-celebration__pot\s*\.win-celebration__side\s*\{\s*margin:\s*0;\s*\}/;
const celebrationCssReplacement = `.win-celebration {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: grid;
  place-items: center;
  pointer-events: auto;
  animation: win-overlay-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.win-celebration--exit {
  animation: win-overlay-out 400ms ease-in both;
}

.win-celebration__panel {
  text-align: center;
  padding: 1.4rem 1.8rem 1.4rem;
  max-width: min(94%, 580px);
  border-radius: 20px;
  background: radial-gradient(circle at 50% 15%, #18412e 0%, #071610 85%, #030a07 100%);
  border: 2px solid #f4bc56;
  box-shadow: 0 0 50px rgba(244, 188, 86, 0.35), 0 20px 60px rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(12px);
}

.win-celebration__eyebrow {
  margin: 0 0 0.3rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #f4bc56;
  font-family: var(--font-ui);
}

.win-celebration__rank {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.6rem, 4.2vw, 2.3rem);
  letter-spacing: -0.01em;
  color: #ffffff;
  text-shadow: 0 0 20px rgba(244, 188, 86, 0.8), 0 2px 8px #000;
  line-height: 1.15;
  animation: win-rank-reveal 520ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
}

.win-celebration__amount {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: clamp(1.5rem, 3.8vw, 2.2rem);
  color: #4ade80;
  text-shadow: 0 0 25px rgba(74, 222, 128, 0.6);
  margin: 0.3rem 0;
}

.win-celebration__hand-label {
  font-family: var(--font-ui);
  font-size: 1.1rem;
  font-weight: 600;
  color: #fef08a;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
  margin-bottom: 0.6rem;
}

.win-celebration__cards-wrapper {
  margin-top: 0.5rem;
}

.win-celebration__cards-hint {
  font-size: 0.8rem;
  color: #94a3b8;
  font-family: var(--font-ui);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  display: block;
  margin-bottom: 0.4rem;
}

.win-celebration__cards {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.2rem;
  flex-wrap: wrap;
}

.win-celebration__card {
  display: inline-block;
  animation: win-card-pop 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Hiển thị từ từ từng lá bài như Poker thật */
.win-celebration__card:nth-child(1) { animation-delay: 150ms; }
.win-celebration__card:nth-child(2) { animation-delay: 350ms; }
.win-celebration__card:nth-child(3) { animation-delay: 550ms; }
.win-celebration__card:nth-child(4) { animation-delay: 750ms; }
.win-celebration__card:nth-child(5) { animation-delay: 950ms; }

.win-celebration__face.playing-card {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.7);
  border: 1px solid rgba(244, 188, 86, 0.4);
}

.win-celebration__pot {
  margin-top: 0.65rem;
}

.win-celebration__pot + .win-celebration__pot {
  margin-top: 0.85rem;
  padding-top: 0.55rem;
  border-top: 1px solid #f4bc5622;
}

.win-celebration__side {
  margin: 0.55rem 0 0;
  font-size: 0.85rem;
  color: var(--mist);
  font-family: var(--font-ui);
}

.win-celebration__pot .win-celebration__side {
  margin: 0;
}

.win-celebration__countdown-bar {
  margin-top: 1.1rem;
  padding-top: 0.8rem;
  border-top: 1px solid rgba(244, 188, 86, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
}

.win-celebration__countdown-text {
  font-size: 0.9rem;
  color: #cbd5e1;
  font-family: var(--font-ui);
}

.win-celebration__countdown-text strong {
  color: #f4bc56;
}

.win-celebration__timer-fill {
  width: 100%;
  max-width: 320px;
  height: 6px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  overflow: hidden;
}

.win-celebration__timer-progress {
  height: 100%;
  background: linear-gradient(90deg, #f4bc56, #22c55e);
  border-radius: 999px;
  transition: width 1s linear;
}

.btn-deal-now {
  margin-top: 0.25rem;
  padding: 0.35rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 999px;
  background: #f4bc56;
  color: #0c1a14;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-deal-now:hover {
  background: #fcd34d;
  transform: scale(1.05);
}`;

if (celebrationCssSearch.test(globalCss)) {
  globalCss = globalCss.replace(celebrationCssSearch, celebrationCssReplacement);
  fs.writeFileSync(globalCssPath, globalCss, 'utf8');
  console.log('✅ Đã cập nhật CSS hiển thị bảng thắng cuộc trong global.css!');
} else {
  // Append to global.css
  globalCss += '\n\n' + celebrationCssReplacement + '\n';
  fs.writeFileSync(globalCssPath, globalCss, 'utf8');
  console.log('✅ Đã thêm mới CSS bảng thắng cuộc vào cuối global.css!');
}

// 3. PATCH src/features/table/TablePage.tsx
const tablePagePath = path.join(POKER_ROOT, 'src/features/table/TablePage.tsx');
let tablePageCode = fs.readFileSync(tablePagePath, 'utf8');

// A. Increase autoDealCountdown from 4 to 10 seconds
tablePageCode = tablePageCode.replace(
  /setAutoDealCountdown\(4\);/,
  'setAutoDealCountdown(10);'
);

// B. Replace button text 500.000 -> 500
tablePageCode = tablePageCode.replace(
  '🎁 HẾT TIỀN: NHẬN NGAY 500.000 CHIP CỨU TRỢ',
  '🎁 HẾT TIỀN: NHẬN +500 XU CỨU TRỢ'
);

// C. Pass countdown and onDealNow to WinCelebration
tablePageCode = tablePageCode.replace(
  /<WinCelebration\s+winners=\{celebrationWinners\}\s+displayNameFor=\{displayNameFor\}\s+handNumber=\{view\?\.handNumber \?\? 0\}\s*\/>/,
  `<WinCelebration
                    winners={celebrationWinners}
                    displayNameFor={displayNameFor}
                    handNumber={view?.handNumber ?? 0}
                    durationMs={9500}
                    countdown={autoDealCountdown}
                    onDealNow={isHost ? () => {
                      send({ type: "start_hand" });
                      setAutoDealCountdown(null);
                    } : undefined}
                  />`
);

// D. Add cooldown protection on claimMoreChips in TablePage.tsx
const claimMoreChipsPattern = /async function claimMoreChips\(\) \{[\s\S]*?setActionMsg\(e instanceof Error \? e\.message : "Chưa thể nhận chip lúc này\."\);\s*\}\s*\}/;
const newClaimMoreChips = `async function claimMoreChips() {
    if (!roomId) return;
    if (mySeat && (mySeat.stack || 0) > 0) {
      setActionMsg(\`Bạn vẫn còn \${mySeat.stack.toLocaleString("vi-VN")} chip! Hết sạch tiền (0 chip) mới được nhận cứu trợ 500 xu.\`);
      return;
    }
    try {
      await api.rebuy(roomId, { targetUserId: user.id, chips: 500 });
      setActionMsg("🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+500 Chip cứu trợ)");
    } catch (e) {
      setActionMsg(e instanceof Error ? e.message : "Chưa thể nhận chip lúc này.");
    }
  }`;

if (claimMoreChipsPattern.test(tablePageCode)) {
  tablePageCode = tablePageCode.replace(claimMoreChipsPattern, newClaimMoreChips);
}

fs.writeFileSync(tablePagePath, tablePageCode, 'utf8');
console.log('✅ Đã cập nhật TablePage.tsx với delay 10s và nút nhận 500 xu cứu trợ!');

// 4. PATCH worker/domain/config.ts (Giới hạn MAX_STACK xuống 5.000 xu ảo)
const configPath = path.join(POKER_ROOT, 'worker/domain/config.ts');
let configCode = fs.readFileSync(configPath, 'utf8');
configCode = configCode.replace(
  /export const MAX_STACK = 100_000_000;/,
  'export const MAX_STACK = 5_000;'
);
fs.writeFileSync(configPath, configCode, 'utf8');
console.log('✅ Đã cập nhật worker/domain/config.ts (MAX_STACK = 5.000 chip)!');

// 5. PATCH worker/domain/engine.ts (Chặn triệt để nhận chip khi còn tiền, fix cứng 500 chip)
const enginePath = path.join(POKER_ROOT, 'worker/domain/engine.ts');
let engineCode = fs.readFileSync(enginePath, 'utf8');

// Fix rebuyPlayer:
const rebuyPlayerSearch = /export function rebuyPlayer\([\s\S]*?return \{ ok: true \};\s*\}/;
const rebuyPlayerReplacement = `export function rebuyPlayer(
  state: GameState,
  playerId: string,
  _chips?: number,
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
  // CỐ ĐỊNH CHÍNH XÁC 500 CHIP CỨU TRỢ, KHÔNG CHO PHÉP NHẬN BẤT KỲ CON SỐ NÀO KHÁC
  seat.stack = 500;
  if (seat.status === "sitting_out") {
    seat.status = state.street === "waiting" ? "seated" : "waiting_next_hand";
  }
  state.sequence += 1;
  return { ok: true };
}`;

if (rebuyPlayerSearch.test(engineCode)) {
  engineCode = engineCode.replace(rebuyPlayerSearch, rebuyPlayerReplacement);
}

// Fix seatPlayer: đảm bảo bắt đầu tối đa 1.000 chip
engineCode = engineCode.replace(
  /seat\.stack = state\.config\.startingStack \|\| 1000;/,
  'seat.stack = Math.min(state.config.startingStack || 1000, 1000);'
);

fs.writeFileSync(enginePath, engineCode, 'utf8');
console.log('✅ Đã cập nhật worker/domain/engine.ts (rebuyPlayer cứng 500 chip, seatPlayer tối đa 1.000)!');

// 6. PATCH worker/routes/rooms.ts
const roomsRoutePath = path.join(POKER_ROOT, 'worker/routes/rooms.ts');
let roomsRouteCode = fs.readFileSync(roomsRoutePath, 'utf8');

// Replace rebuy endpoint call to pass strictly chips: 500
roomsRouteCode = roomsRouteCode.replace(
  /chips:\s*parsed\.data\.chips,/,
  'chips: 500,'
);

// Cap startingStack schema to max 5000
roomsRouteCode = roomsRouteCode.replace(
  /startingStack:\s*z\.number\(\)\.int\(\)\.min\(10\)\.max\(100_000_000\),/g,
  'startingStack: z.number().int().min(10).max(5000),'
);

roomsRouteCode = roomsRouteCode.replace(
  /startingStack:\s*z\.number\(\)\.int\(\)\.min\(10\)\.max\(100_000_000\)\.optional\(\),/g,
  'startingStack: z.number().int().min(10).max(5000).optional(),'
);

fs.writeFileSync(roomsRoutePath, roomsRouteCode, 'utf8');
console.log('✅ Đã cập nhật worker/routes/rooms.ts (chặn spam chip từ client, ép cứng 500 chip)!');

// 7. PATCH worker/room/RoomDurableObject.ts
const doPath = path.join(POKER_ROOT, 'worker/room/RoomDurableObject.ts');
let doCode = fs.readFileSync(doPath, 'utf8');

// Add lastRebuyMap field if not present
if (!doCode.includes('private lastRebuyMap = new Map<string, number>();')) {
  doCode = doCode.replace(
    /private autoFoldTurnTimeouts = new Map<number, number>\(\);/,
    `private autoFoldTurnTimeouts = new Map<number, number>();\n  private lastRebuyMap = new Map<string, number>();`
  );
}

// In /rebuy handler: Enforce stack === 0, 30s cooldown, amount = 500
const doRebuySearch = /if \(url\.pathname === "\/rebuy" && request\.method === "POST"\) \{[\s\S]*?return Response\.json\(\{ ok: true \}\);\s*\}/;
const doRebuyReplacement = `if (url.pathname === "/rebuy" && request.method === "POST") {
      if (!this.game) return Response.json({ ok: false, error: "Bàn chưa sẵn sàng." });
      const body = (await request.json()) as {
        requesterId: string;
        targetUserId: string;
        chips?: number;
      };
      const isHost = body.requesterId === this.hostUserId;
      const isSelf = body.requesterId === body.targetUserId;
      if (!isHost && !isSelf) {
        return Response.json({
          ok: false,
          error: "Chỉ chủ phòng hoặc chính người chơi mới có thể nhận cứu trợ.",
        });
      }
      const seat = this.game.seats.find((s) => s.playerId === body.targetUserId);
      if (!seat) {
        return Response.json({ ok: false, error: "Người chơi chưa ngồi vào bàn." });
      }

      // 1. Chỉ khi hết sạch tiền (0 chip) mới được nhận cứu trợ
      if ((seat.stack || 0) > 0) {
        return Response.json({
          ok: false,
          error: \`Bạn vẫn còn \${seat.stack.toLocaleString("vi-VN")} chip! Hết tiền (0 chip) mới được nhận cứu trợ 500 xu.\`,
        });
      }

      // 2. Chống spam: Giới hạn mỗi người chơi chỉ nhận 1 lần mỗi 30 giây
      const now = Date.now();
      const lastRebuy = this.lastRebuyMap.get(body.targetUserId) || 0;
      if (now - lastRebuy < 30_000) {
        const remaining = Math.ceil((30_000 - (now - lastRebuy)) / 1000);
        return Response.json({
          ok: false,
          error: \`Bạn nhận cứu trợ quá nhanh! Vui lòng đợi \${remaining}s nữa để nhận tiếp.\`,
        });
      }

      // 3. Khóa cứng đúng 500 chip cứu trợ
      const amount = 500;
      const result = rebuyPlayer(this.game, body.targetUserId, amount);
      if (!result.ok) return Response.json(result);

      this.lastRebuyMap.set(body.targetUserId, now);
      recordBuyIn(this.ledger, body.targetUserId, seat?.displayName ?? "Player", amount);
      this.persist();
      this.broadcast({
        type: "rebuy",
        userId: body.targetUserId,
        message: "🐔 Bạn gà hết tiền rồi mới đi nhận 500 xu à :))) (+500 chip)",
      });
      writeAnalytics(this.env, "rebuy", this.roomId ?? "unknown", [amount]);
      for (const ws of this.ctx.getWebSockets()) this.sendProjection(ws);
      return Response.json({ ok: true });
    }`;

if (doRebuySearch.test(doCode)) {
  doCode = doCode.replace(doRebuySearch, doRebuyReplacement);
}

// In start_hand or periodic check: sanitize & clamp any bloated stack > 3000 down to 1000
if (!doCode.includes('// SANITIZE BLOATED STACKS')) {
  doCode = doCode.replace(
    /const events = startHand\(this\.game, Date\.now\(\)\);/,
    `// SANITIZE BLOATED STACKS: nếu có người chơi nào nhận chip quá nhiều (>3.000) thì đưa về 1.000 để đảm bảo công bằng
      for (const s of this.game.seats) {
        if ((s.stack || 0) > 3000) {
          s.stack = 1000;
        }
      }
      const events = startHand(this.game, Date.now());`
  );
}

fs.writeFileSync(doPath, doCode, 'utf8');
console.log('✅ Đã cập nhật RoomDurableObject.ts (giới hạn 30s, đúng 500 chip, thu hồi chip dư thừa)!');

console.log('=== HOÀN TẤT PATCH THÀNH CÔNG ===');
