import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';
const tpPath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tpCode = fs.readFileSync(tpPath, 'utf8');

const targetAnchor = '    [view],\n  );';

const insertion = `
  const [soundOn, setSoundOn] = useState(() => sound.isEnabled());
  const toggleSound = () => {
    const next = sound.toggle();
    setSoundOn(next);
  };

  // Tự động CALL khi hết thời gian và cảnh báo âm thanh khi còn <= 5s
  const autoCallFiredRef = useRef<number | null>(null);
  const prevWarnSecRef = useRef<number | null>(null);

  useEffect(() => {
    if (!legal || actionsLocked || turnLeft == null) {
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
  }, [winnerNames]);
`;

if (tpCode.includes(targetAnchor) && !tpCode.includes('autoCallFiredRef')) {
  tpCode = tpCode.replace(targetAnchor, targetAnchor + '\n' + insertion);
  fs.writeFileSync(tpPath, tpCode, 'utf8');
  console.log('Successfully inserted hooks after displayNameFor in TablePage.tsx');
} else {
  console.log('Anchor not found or hooks already present');
}
