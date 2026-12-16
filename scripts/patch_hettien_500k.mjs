import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

console.log('--- STARTING PATCH: HẾT TIỀN MỚI ĐƯỢC NHẬN 500.000 CHIP ---');

// ========================================================
// 1. worker/domain/engine.ts
// ========================================================
const enginePath = path.join(POKER_DIR, 'worker/domain/engine.ts');
let engineCode = fs.readFileSync(enginePath, 'utf8');

const oldRebuyPattern = `  const amount = chips ?? 50000;
  if (!Number.isInteger(amount) || amount < 1 || amount > 100_000_000) {
    return {
      ok: false,
      error: "Số chip phải từ 1 đến 100.000.000 xu ảo.",
    };
  }
  seat.stack = (seat.stack || 0) + amount;`;

const newRebuyCode = `  // HẾT TIỀN (0 chip) MỚI ĐƯỢC NHẬN 500.000 CHIP CỨU TRỢ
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
  seat.stack = amount;`;

if (engineCode.includes(oldRebuyPattern)) {
  engineCode = engineCode.replace(oldRebuyPattern, newRebuyCode);
  fs.writeFileSync(enginePath, engineCode, 'utf8');
  console.log('[1/4] Patched worker/domain/engine.ts: Stack must be 0 to rebuy 500.000 chips');
} else {
  console.warn('[1/4] oldRebuyPattern not matched in engine.ts');
}

// ========================================================
// 2. worker/room/RoomDurableObject.ts
// ========================================================
const rdoPath = path.join(POKER_DIR, 'worker/room/RoomDurableObject.ts');
let rdoCode = fs.readFileSync(rdoPath, 'utf8');

rdoCode = rdoCode.replace(
  'const amount = body.chips ?? 50000;',
  'const amount = body.chips ?? 500000;'
);
rdoCode = rdoCode.replace(
  'this.broadcast({ type: "rebuy", userId: body.targetUserId, message: "🐔 Bạn gà hết tiền rồi mới đi nhận xu à :)))" });',
  'this.broadcast({ type: "rebuy", userId: body.targetUserId, message: "🐔 Bạn gà hết tiền rồi mới đi nhận 500.000 xu à :)))" });'
);
fs.writeFileSync(rdoPath, rdoCode, 'utf8');
console.log('[2/4] Patched worker/room/RoomDurableObject.ts: Default rebuy amount 500.000');

// ========================================================
// 3. src/features/table/TablePage.tsx
// ========================================================
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

// Update claimMoreChips function
const oldClaimFn = `  async function claimMoreChips() {
    if (!roomId) return;
    try {
      await api.rebuy(roomId, { targetUserId: user.id, chips: 50000 });
      setActionMsg("🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+50.000 Chip)");
    } catch (e) {
      setActionMsg(e instanceof Error ? e.message : "Chưa thể nhận chip lúc này.");
    }
  }`;

const newClaimFn = `  async function claimMoreChips() {
    if (!roomId) return;
    if (mySeat && (mySeat.stack || 0) > 0) {
      setActionMsg(\`Bạn vẫn còn \${mySeat.stack.toLocaleString("vi-VN")} chip! Hết tiền (0 chip) mới được nhận cứu trợ 500.000 xu.\`);
      return;
    }
    try {
      await api.rebuy(roomId, { targetUserId: user.id, chips: 500000 });
      setActionMsg("🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+500.000 Chip)");
    } catch (e) {
      setActionMsg(e instanceof Error ? e.message : "Chưa thể nhận chip lúc này.");
    }
  }`;

if (tpCode.includes(oldClaimFn)) {
  tpCode = tpCode.replace(oldClaimFn, newClaimFn);
}

// Update Toolbar button
const oldToolbarBtn = `{isSeated ? (
              <button
                className="btn btn-claim-chips btn--compact"
                type="button"
                onClick={() => void claimMoreChips()}
                title="Nhấn để nhận ngay +50.000 xu ảo"
              >
                🎁 +50.000 Chip
              </button>
            ) : null}`;

const newToolbarBtn = `{isSeated ? (
              mySeat?.stack === 0 ? (
                <button
                  className="btn btn-claim-chips btn--compact btn-claim-urgent"
                  type="button"
                  onClick={() => void claimMoreChips()}
                  title="Bạn đã hết tiền (0 chip): Nhấn nhận ngay +500.000 chip cứu trợ"
                >
                  🎁 +500.000 Chip (Hết tiền)
                </button>
              ) : (
                <button
                  className="btn btn--compact btn-claim-disabled"
                  type="button"
                  onClick={() => setActionMsg(\`Bạn vẫn còn \${mySeat?.stack.toLocaleString("vi-VN")} chip. Hết tiền (0 chip) mới được nhận 500.000 xu cứu trợ!\`)}
                  title="Chưa hết tiền: Hết tiền (0 chip) mới được nhận 500.000 xu"
                >
                  💰 Còn {mySeat?.stack.toLocaleString("vi-VN")} chip
                </button>
              )
            ) : null}`;

if (tpCode.includes(oldToolbarBtn)) {
  tpCode = tpCode.replace(oldToolbarBtn, newToolbarBtn);
}

// Update Felt button: Only show when stack === 0
const oldFeltBtn = `{isSeated && (
                        <button
                          className="btn btn-claim-chips"
                          type="button"
                          onClick={() => void claimMoreChips()}
                        >
                          🎁 +50.000 CHIP
                        </button>
                      )}`;

const newFeltBtn = `{isSeated && mySeat?.stack === 0 && (
                        <button
                          className="btn btn-claim-chips btn-claim-urgent"
                          type="button"
                          onClick={() => void claimMoreChips()}
                        >
                          🎁 HẾT TIỀN: NHẬN NGAY 500.000 CHIP CỨU TRỢ
                        </button>
                      )}`;

if (tpCode.includes(oldFeltBtn)) {
  tpCode = tpCode.replace(oldFeltBtn, newFeltBtn);
}

// Also update any fallback doRebuy text
tpCode = tpCode.replaceAll('+50.000 Chip', '+500.000 Chip');
tpCode = tpCode.replaceAll('+50.000 CHIP', '+500.000 CHIP');

fs.writeFileSync(tpPath, tpCode, 'utf8');
console.log('[3/4] Patched src/features/table/TablePage.tsx: Claim buttons only active when stack === 0 for 500.000 chips');

// ========================================================
// 4. src/styles/global.css
// ========================================================
const cssPath = path.join(POKER_DIR, 'src/styles/global.css');
let cssCode = fs.readFileSync(cssPath, 'utf8');

const extraCss = `
.btn-claim-urgent {
  background: linear-gradient(135deg, #f59e0b, #ef4444) !important;
  color: #ffffff !important;
  font-weight: 900 !important;
  border: 1px solid #fecaca !important;
  box-shadow: 0 0 16px rgba(245, 158, 11, 0.6) !important;
  animation: pulseUrgent 1s infinite alternate !important;
}

.btn-claim-disabled {
  background: rgba(30, 41, 59, 0.6) !important;
  color: #94a3b8 !important;
  border: 1px solid rgba(100, 116, 139, 0.3) !important;
  cursor: pointer !important;
  font-size: 0.72rem !important;
  font-weight: 700 !important;
}

.btn-claim-disabled:hover {
  background: rgba(51, 65, 85, 0.8) !important;
  color: #f1f5f9 !important;
}
`;

if (!cssCode.includes('.btn-claim-disabled')) {
  cssCode += '\n' + extraCss;
  fs.writeFileSync(cssPath, cssCode, 'utf8');
  console.log('[4/4] Appended CSS styles for claim buttons in global.css');
}

console.log('--- POKER-FACE PATCH COMPLETE! ---');
