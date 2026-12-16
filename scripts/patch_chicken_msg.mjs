import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. TablePage.tsx
const tablePath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tableContent = fs.readFileSync(tablePath, 'utf8');

tableContent = tableContent.replace(
  'setActionMsg("🎉 Đã nhận thêm +50.000 Chip!");',
  'setActionMsg("🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+50.000 Chip)");'
);

tableContent = tableContent.replace(
  'setActionMsg(res.message ?? "Stack reset.");',
  'setActionMsg(res.message ?? "🐔 Bạn gà hết tiền rồi mới đi nhận xu à :))) (+50.000 Chip)");'
);

// Also when rebuy socket message arrives
const oldWsMatch = 'case "rebuy":';
if (tableContent.includes(oldWsMatch)) {
  console.log('Found case "rebuy" in TablePage.tsx');
}

fs.writeFileSync(tablePath, tableContent, 'utf8');
console.log('[TablePage.tsx] Updated chicken claim message');

// 2. RoomDurableObject.ts
const doPath = path.join(POKER_DIR, 'worker/room/RoomDurableObject.ts');
let doContent = fs.readFileSync(doPath, 'utf8');

doContent = doContent.replace(
  'this.broadcast({ type: "rebuy", userId: body.targetUserId });',
  'this.broadcast({ type: "rebuy", userId: body.targetUserId, message: "🐔 Bạn gà hết tiền rồi mới đi nhận xu à :)))" });'
);

fs.writeFileSync(doPath, doContent, 'utf8');
console.log('[RoomDurableObject.ts] Updated rebuy broadcast message');
