import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. Fix TablePage.tsx fragment
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

tpCode = tpCode.replace(
  '{legal ? (\n                <div className="poker-action-console actions--desktop">',
  '{legal ? (\n                <>\n                  <div className="poker-action-console actions--desktop">'
);

fs.writeFileSync(tpPath, tpCode, 'utf8');
console.log('Fixed TablePage.tsx JSX fragment');

// 2. Fix rooms.ts
const roomsPath = path.join(POKER_DIR, 'worker/routes/rooms.ts');
let roomsCode = fs.readFileSync(roomsPath, 'utf8');

roomsCode = roomsCode.replace(
  'smallBlind: z.number().int().positive().default(10),',
  'smallBlind: z.number().int().positive(),'
);
roomsCode = roomsCode.replace(
  'startingStack: z.number().int().min(10).max(100_000_000).default(1000),',
  'startingStack: z.number().int().min(10).max(100_000_000),'
);

fs.writeFileSync(roomsPath, roomsCode, 'utf8');
console.log('Fixed rooms.ts schema types');
