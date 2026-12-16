import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

const winnerEffect = `  // Âm thanh chúc mừng khi có người thắng Pot
  const prevWinnerRef = useRef<string | null>(null);
  useEffect(() => {
    if (winnerNames && winnerNames !== prevWinnerRef.current) {
      prevWinnerRef.current = winnerNames;
      sound.playWinPot();
    }
  }, [winnerNames]);`;

// Remove winnerEffect from early position
tpCode = tpCode.replace(winnerEffect, '');

// Place it right after winnerNames definition
const winnerNamesEnd = '  }, [view]);';
// Find the occurrence right after "const winnerNames = useMemo"
const wnIdx = tpCode.indexOf('const winnerNames = useMemo');
const wnEndIdx = tpCode.indexOf(winnerNamesEnd, wnIdx);

if (wnIdx !== -1 && wnEndIdx !== -1) {
  const insertPos = wnEndIdx + winnerNamesEnd.length;
  tpCode = tpCode.substring(0, insertPos) + '\n\n' + winnerEffect + '\n' + tpCode.substring(insertPos);
  fs.writeFileSync(tpPath, tpCode, 'utf8');
  console.log('Successfully moved winnerNames effect after its declaration');
} else {
  console.warn('Could not find winnerNames end');
}
