import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

function patchFile(relPath, fn) {
  const full = path.join(POKER_DIR, relPath);
  if (!fs.existsSync(full)) {
    console.error(`File not found: ${full}`);
    return false;
  }
  const original = fs.readFileSync(full, 'utf8');
  const patched = fn(original);
  if (original !== patched) {
    fs.writeFileSync(full, patched, 'utf8');
    console.log(`[PATCHED] ${relPath}`);
    return true;
  } else {
    console.log(`[NO CHANGE] ${relPath}`);
    return false;
  }
}

// ========================================================
// 1. worker/domain/engine.ts
// ========================================================
patchFile('worker/domain/engine.ts', (content) => {
  // Update rebuyPlayer to allow top-up anytime when between hands or seated, not just stack === 0
  const oldRebuyPattern = /\/\*\* Play-money stack reset for a busted[\s\S]*?export function rebuyPlayer\([\s\S]*?return \{ ok: true \};\n\}/;
  
  const newRebuyCode = `/** Play-money stack top-up / rebuy for seated player. */
export function rebuyPlayer(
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
  const amount = chips ?? 50000;
  if (!Number.isInteger(amount) || amount < 1 || amount > 100_000_000) {
    return {
      ok: false,
      error: "Số chip phải từ 1 đến 100.000.000 xu ảo.",
    };
  }
  seat.stack = (seat.stack || 0) + amount;
  if (seat.status === "sitting_out") {
    seat.status = state.street === "waiting" ? "seated" : "waiting_next_hand";
  }
  state.sequence += 1;
  return { ok: true };
}`;

  let res = content;
  if (oldRebuyPattern.test(res)) {
    res = res.replace(oldRebuyPattern, newRebuyCode);
  } else {
    console.warn('Could not match old rebuy pattern in engine.ts');
  }

  return res;
});

// ========================================================
// 2. worker/room/RoomDurableObject.ts
// ========================================================
patchFile('worker/room/RoomDurableObject.ts', (content) => {
  let res = content;

  // Update start_hand to allow seated players to deal after hand 1
  const oldStartHand = `    if (data.type === "start_hand") {
      if (att.userId !== this.hostUserId) {
        ws.send(JSON.stringify({ type: "error", error: "Only the host can deal." }));
        return;
      }`;

  const newStartHand = `    if (data.type === "start_hand") {
      const isHost = att.userId === this.hostUserId;
      const isSeated = this.game?.seats.some((s) => s.playerId === att.userId);
      if (!isHost && (!isSeated || (this.game?.handNumber ?? 0) === 0)) {
        ws.send(JSON.stringify({ type: "error", error: "Chỉ chủ phòng mới có thể bắt đầu ván đầu tiên." }));
        return;
      }`;

  if (res.includes(oldStartHand)) {
    res = res.replace(oldStartHand, newStartHand);
  } else {
    console.warn('oldStartHand not found in RoomDurableObject.ts');
  }

  // Update rebuy default chips to 50000
  res = res.replace(
    'const amount = body.chips ?? this.game.config.startingStack;',
    'const amount = body.chips ?? 50000;'
  );

  return res;
});

// ========================================================
// 3. worker/routes/rooms.ts
// ========================================================
patchFile('worker/routes/rooms.ts', (content) => {
  let res = content;

  // Allow self-seating into open seats
  res = res.replace(
    `    // Host-only: spectators / kicked / left must not self-seat for chips.
    if (room.host_user_id !== auth.user.id) {
      return errorJson(403, "Only the host can seat a player.");
    }`,
    `    // Cho phép chủ phòng xếp ghế hoặc người chơi tự chọn ghế trống
    if (room.host_user_id !== auth.user.id && parsed.data.targetUserId !== auth.user.id) {
      return errorJson(403, "Chỉ chủ phòng hoặc chính người chơi mới có thể chọn ghế.");
    }`
  );

  res = res.replace(
    `    if (
      target.status !== "spectator" &&
      target.status !== "seated" &&
      target.status !== "away"
    ) {`,
    `    if (
      target.status !== "spectator" &&
      target.status !== "seated" &&
      target.status !== "away" &&
      target.status !== "member"
    ) {`
  );

  return res;
});

// ========================================================
// 4. src/features/table/PlayingCard.tsx
// ========================================================
patchFile('src/features/table/PlayingCard.tsx', (content) => {
  let res = content;

  // High contrast casino colors: vibrant red & deep black
  res = res.replace(
    `const SUIT_COLOR: Record<Suit, string> = {
  h: "#c41e3a",
  d: "#c41e3a",
  c: "#1a1204",
  s: "#1a1204",
};`,
    `const SUIT_COLOR: Record<Suit, string> = {
  h: "#dc2626",
  d: "#dc2626",
  c: "#0f172a",
  s: "#0f172a",
};`
  );

  // Corner index font styling: bold, crisp, poker style
  res = res.replace(
    `fontFamily="Georgia, 'Times New Roman', serif"`,
    `fontFamily="system-ui, -apple-system, sans-serif"`
  );

  // Sharp crisp card rect: pure white background and clear border
  res = res.replace(
    `fill="#fffef8"\n        stroke="#d9d2c3"`,
    `fill="#ffffff"\n        stroke="#cbd5e1"\n        strokeWidth="1.2"`
  );

  return res;
});

// ========================================================
// 5. src/features/table/ActionDock.tsx
// ========================================================
patchFile('src/features/table/ActionDock.tsx', (content) => {
  let res = content;

  res = res.replace('>FOLD<', '>ÚP BÀI (FOLD)<');
  res = res.replace('>CHECK<', '>XEM BÀI (CHECK)<');
  res = res.replace('{callLabel}', `{callLabel.replace('CALL', 'THEO')}`);
  res = res.replace('{legal.canBet ? "BET" : "RAISE"} {raiseTo}', '{legal.canBet ? "CƯỢC" : "TỐ"} {raiseTo.toLocaleString("vi-VN")}');
  res = res.replace('>ALL-IN<', '>TẤT TAY (ALL-IN)<');

  return res;
});

console.log('Backend & components patch applied successfully.');
