import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. Fix sound.ts
const soundTsPath = path.join(POKER_DIR, 'src/utils/sound.ts');
let soundCode = fs.readFileSync(soundTsPath, 'utf8');
soundCode = soundCode.replaceAll('const now = this.ctx.currentTime;', 'const ctx = this.ctx;\n      if (!ctx) return;\n      const now = ctx.currentTime;');
soundCode = soundCode.replaceAll('const osc = this.ctx.createOscillator();', 'const osc = ctx.createOscillator();');
soundCode = soundCode.replaceAll('const gain = this.ctx.createGain();', 'const gain = ctx.createGain();');
soundCode = soundCode.replaceAll('gain.connect(this.ctx.destination);', 'gain.connect(ctx.destination);');
soundCode = soundCode.replaceAll('gainNode.connect(this.ctx.destination);', 'gainNode.connect(ctx.destination);');
fs.writeFileSync(soundTsPath, soundCode, 'utf8');
console.log('Fixed sound.ts');

// 2. Fix ActionDock.tsx (turnLeft null/undefined checks)
const dockPath = path.join(POKER_DIR, 'src/features/table/ActionDock.tsx');
let dockCode = fs.readFileSync(dockPath, 'utf8');
dockCode = dockCode.replaceAll('{turnLeft !== null ? (', '{turnLeft != null ? (');
dockCode = dockCode.replaceAll('turnLeft <= 5', 'turnLeft != null && turnLeft <= 5');
dockCode = dockCode.replaceAll('turnLeft !== null ?', 'turnLeft != null ?');
fs.writeFileSync(dockPath, dockCode, 'utf8');
console.log('Fixed ActionDock.tsx');

// 3. Fix TablePage.tsx (move autoCall and winner effects after declaration of legal, actionsLocked, sendGameAction, winnerNames)
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

// Extract the autoCall addition that was placed too early
const earlyHookStart = '  const [soundOn, setSoundOn] = useState(() => sound.isEnabled());';
const earlyHookEnd = 'prevWinnerRef.current = winnerNames;\n      sound.playWinPot();\n    }\n  }, [winnerNames]);';

const sIdx = tpCode.indexOf(earlyHookStart);
const eIdx = tpCode.indexOf(earlyHookEnd);

if (sIdx !== -1 && eIdx !== -1) {
  const extractedBlock = tpCode.substring(sIdx, eIdx + earlyHookEnd.length);
  // Remove from early position
  tpCode = tpCode.substring(0, sIdx) + tpCode.substring(eIdx + earlyHookEnd.length);

  // Place it right after winnerIdSet definition
  const targetAnchor = 'const winnerIdSet = useMemo(';
  const targetEnd = '}, [view?.lastHandResult]);';
  const targetPos = tpCode.indexOf(targetEnd, tpCode.indexOf(targetAnchor));

  if (targetPos !== -1) {
    const insertPos = targetPos + targetEnd.length;
    tpCode = tpCode.substring(0, insertPos) + '\n\n' + extractedBlock + '\n' + tpCode.substring(insertPos);
    console.log('Moved hooks to correct position in TablePage.tsx');
  } else {
    console.warn('Could not find winnerIdSet end in TablePage.tsx');
  }
}

fs.writeFileSync(tpPath, tpCode, 'utf8');
console.log('Fixed TablePage.tsx');
