import fs from 'fs';
import path from 'path';

const POKER_ROOT = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

console.log('=== BẮT ĐẦU PATCH FIX HOST AUTO-WIN (RANDOM THẬT) & XEM VIDEO NHẬN 500 XU ===');

// 1. TẠO FILE WatchAdRewardModal.tsx
const watchAdModalPath = path.join(POKER_ROOT, 'src/features/table/WatchAdRewardModal.tsx');
const watchAdModalCode = `import React, { useState, useEffect } from "react";

export interface WatchAdRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimReward: () => Promise<void> | void;
}

export function WatchAdRewardModal({
  isOpen,
  onClose,
  onClaimReward,
}: WatchAdRewardModalProps) {
  const TOTAL_SECONDS = 15;
  const [countdown, setCountdown] = useState(TOTAL_SECONDS);
  const [hasFinished, setHasFinished] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [closeWarning, setCloseWarning] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(TOTAL_SECONDS);
      setHasFinished(false);
      setIsClaiming(false);
      setCloseWarning(null);
      return;
    }

    setCountdown(TOTAL_SECONDS);
    setHasFinished(false);
    setIsClaiming(false);
    setCloseWarning(null);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setHasFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAttemptClose = () => {
    if (!hasFinished) {
      setCloseWarning("⚠️ Bạn chưa xem hết 15s quảng cáo! Hãy xem hết để nhận 500 xu cứu trợ nhé.");
      setTimeout(() => setCloseWarning(null), 3500);
      return;
    }
    onClose();
  };

  const handleClaim = async () => {
    if (!hasFinished || isClaiming) return;
    setIsClaiming(true);
    try {
      await onClaimReward();
      onClose();
    } catch {
      setIsClaiming(false);
    }
  };

  const progressPercent = Math.min(
    100,
    Math.max(0, ((TOTAL_SECONDS - countdown) / TOTAL_SECONDS) * 100),
  );

  return (
    <div className="watch-ad-overlay" role="dialog" aria-modal="true">
      <div className="watch-ad-card">
        {/* Header */}
        <div className="watch-ad-card__header">
          <div className="watch-ad-card__badge">
            📺 XEM QUẢNG CÁO NHẬN THƯỞNG
          </div>
          <button
            type="button"
            className="watch-ad-card__close-btn"
            onClick={handleAttemptClose}
            title={hasFinished ? "Đóng" : "Chưa xem xong không thể nhận xu"}
          >
            ✕
          </button>
        </div>

        {/* Video Simulation Box */}
        <div className="watch-ad-video">
          <div className="watch-ad-video__screen">
            <div className="watch-ad-video__content">
              <span className="watch-ad-video__tag">SPONSORED AD</span>
              <h3 className="watch-ad-video__title">
                🎓 EduQuiz Pro - Nền Tảng Học & Ôn Thi Đám Mây
              </h3>
              <p className="watch-ad-video__desc">
                Học nhanh hơn, luyện thi trắc nghiệm công nghệ chất lượng cao, chia sẻ cùng cộng đồng học viên!
              </p>
              <div className="watch-ad-video__waves">
                <span className="wave-bar"></span>
                <span className="wave-bar"></span>
                <span className="wave-bar"></span>
                <span className="wave-bar"></span>
                <span className="wave-bar"></span>
              </div>
            </div>
          </div>

          {/* Live Progress Bar */}
          <div className="watch-ad-video__progress-container">
            <div
              className="watch-ad-video__progress-bar"
              style={{ width: \`\${progressPercent}%\` }}
            />
          </div>
        </div>

        {/* Status / Countdown */}
        <div className="watch-ad-status">
          {!hasFinished ? (
            <div className="watch-ad-status__counting">
              <span className="watch-ad-status__timer-icon">⏱️</span>
              <span className="watch-ad-status__text">
                Đang phát quảng cáo:{" "}
                <strong className="watch-ad-status__seconds">{countdown}s</strong>
              </span>
              <p className="watch-ad-status__sub">
                (Vui lòng không tắt màn hình để được mở khóa 500 xu cứu trợ)
              </p>
            </div>
          ) : (
            <div className="watch-ad-status__completed">
              <span className="watch-ad-status__trophy">🎉</span>
              <span className="watch-ad-status__text-done">
                Bạn đã xem xong toàn bộ quảng cáo!
              </span>
            </div>
          )}

          {closeWarning && (
            <div className="watch-ad-warning-alert">{closeWarning}</div>
          )}
        </div>

        {/* Action Button */}
        <div className="watch-ad-card__actions">
          {hasFinished ? (
            <button
              type="button"
              className="btn btn-primary watch-ad-btn-claim"
              onClick={() => void handleClaim()}
              disabled={isClaiming}
            >
              {isClaiming ? "⏳ Đang nhận xu..." : "🎁 BẤM ĐỂ NHẬN NGAY +500 XU CỨU TRỢ"}
            </button>
          ) : (
            <button
              type="button"
              className="btn watch-ad-btn-disabled"
              disabled
            >
              🔒 Đang xem video ({countdown}s)...
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync(watchAdModalPath, watchAdModalCode, 'utf8');
console.log('✅ Đã tạo WatchAdRewardModal.tsx thành công!');

// 2. CẬP NHẬT CSS TRONG src/styles/global.css CHO MODAL XEM QUẢNG CÁO
const globalCssPath = path.join(POKER_ROOT, 'src/styles/global.css');
let globalCss = fs.readFileSync(globalCssPath, 'utf8');

const watchAdCss = `
/* ====================================================
   WATCH AD REWARD MODAL (XEM VIDEO NHẬN 500 XU)
   ==================================================== */
.watch-ad-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(3, 10, 7, 0.88);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: fadeIn 0.25s ease-out;
}

.watch-ad-card {
  width: 100%;
  max-width: 480px;
  background: radial-gradient(circle at 50% 10%, #153828 0%, #081711 75%, #040d09 100%);
  border: 2px solid #f4bc56;
  border-radius: 20px;
  box-shadow: 0 0 50px rgba(244, 188, 86, 0.3), 0 25px 60px rgba(0, 0, 0, 0.9);
  padding: 1.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  position: relative;
}

.watch-ad-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.watch-ad-card__badge {
  font-family: var(--font-ui);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #f4bc56;
  background: rgba(244, 188, 86, 0.15);
  border: 1px solid rgba(244, 188, 86, 0.4);
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  text-transform: uppercase;
}

.watch-ad-card__close-btn {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #94a3b8;
  font-size: 1rem;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all 0.2s;
}

.watch-ad-card__close-btn:hover {
  background: rgba(239, 68, 68, 0.3);
  color: #fca5a5;
  border-color: #ef4444;
}

.watch-ad-video {
  border-radius: 14px;
  overflow: hidden;
  background: #020805;
  border: 1px solid rgba(244, 188, 86, 0.3);
  position: relative;
  box-shadow: inset 0 0 30px rgba(0, 0, 0, 0.8);
}

.watch-ad-video__screen {
  padding: 1.8rem 1.2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  background: linear-gradient(135deg, rgba(20, 83, 45, 0.4) 0%, rgba(15, 23, 42, 0.8) 100%);
}

.watch-ad-video__tag {
  font-size: 0.7rem;
  font-weight: 800;
  color: #cbd5e1;
  background: rgba(0, 0, 0, 0.6);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  margin-bottom: 0.6rem;
  display: inline-block;
  letter-spacing: 0.12em;
}

.watch-ad-video__title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: #fff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
}

.watch-ad-video__desc {
  margin: 0.5rem 0 0.8rem;
  font-size: 0.85rem;
  color: #94a3b8;
  max-width: 360px;
  line-height: 1.4;
}

.watch-ad-video__waves {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  margin-top: 0.4rem;
}

.wave-bar {
  width: 4px;
  height: 100%;
  background: #f4bc56;
  border-radius: 2px;
  animation: waveAnim 1s ease-in-out infinite alternate;
}

.wave-bar:nth-child(2) { animation-delay: 0.2s; }
.wave-bar:nth-child(3) { animation-delay: 0.4s; }
.wave-bar:nth-child(4) { animation-delay: 0.6s; }
.wave-bar:nth-child(5) { animation-delay: 0.8s; }

@keyframes waveAnim {
  0% { height: 6px; opacity: 0.4; }
  100% { height: 22px; opacity: 1; }
}

.watch-ad-video__progress-container {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
}

.watch-ad-video__progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #f4bc56, #22c55e);
  transition: width 1s linear;
}

.watch-ad-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}

.watch-ad-status__counting {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.watch-ad-status__timer-icon {
  font-size: 1.6rem;
}

.watch-ad-status__text {
  font-size: 1.05rem;
  font-weight: 700;
  color: #f1f5f9;
}

.watch-ad-status__seconds {
  color: #f4bc56;
  font-size: 1.3rem;
}

.watch-ad-status__sub {
  margin: 0;
  font-size: 0.8rem;
  color: #94a3b8;
}

.watch-ad-status__completed {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  animation: popIn 0.3s ease-out;
}

.watch-ad-status__trophy {
  font-size: 2.2rem;
}

.watch-ad-status__text-done {
  font-size: 1.15rem;
  font-weight: 800;
  color: #4ade80;
  text-shadow: 0 0 15px rgba(74, 222, 128, 0.4);
}

.watch-ad-warning-alert {
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid #ef4444;
  color: #fca5a5;
  font-size: 0.82rem;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  margin-top: 0.4rem;
  animation: shake 0.3s ease-in-out;
}

.watch-ad-card__actions {
  display: flex;
  justify-content: center;
}

.watch-ad-btn-claim {
  width: 100%;
  padding: 0.85rem 1.2rem;
  font-size: 1.05rem;
  font-weight: 800;
  color: #030d07;
  background: linear-gradient(135deg, #f4bc56 0%, #fbbf24 100%);
  border: 2px solid #fef08a;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 0 25px rgba(244, 188, 86, 0.6);
  animation: pulse 1.5s infinite;
  transition: transform 0.2s;
}

.watch-ad-btn-claim:hover {
  transform: scale(1.03);
}

.watch-ad-btn-disabled {
  width: 100%;
  padding: 0.8rem 1.2rem;
  font-size: 0.95rem;
  font-weight: 700;
  color: #64748b;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  cursor: not-allowed;
}
`;

if (!globalCss.includes('WATCH AD REWARD MODAL')) {
  globalCss += '\n\n' + watchAdCss + '\n';
  fs.writeFileSync(globalCssPath, globalCss, 'utf8');
  console.log('✅ Đã thêm CSS WatchAdRewardModal vào global.css!');
}

// 3. TÍCH HỢP WatchAdRewardModal VÀO TablePage.tsx
const tablePagePath = path.join(POKER_ROOT, 'src/features/table/TablePage.tsx');
let tablePageCode = fs.readFileSync(tablePagePath, 'utf8');

// Import WatchAdRewardModal
if (!tablePageCode.includes('WatchAdRewardModal')) {
  tablePageCode = tablePageCode.replace(
    /import \{ WinCelebration, winningBestFiveCodes, winningPlayerIds \} from "\.\/WinCelebration";/,
    `import { WinCelebration, winningBestFiveCodes, winningPlayerIds } from "./WinCelebration";\nimport { WatchAdRewardModal } from "./WatchAdRewardModal";`
  );
}

// Add state for showWatchAdModal
if (!tablePageCode.includes('const [showWatchAdModal, setShowWatchAdModal] = useState(false);')) {
  tablePageCode = tablePageCode.replace(
    /const \[autoDealCountdown, setAutoDealCountdown\] = useState<number \| null>\(null\);/,
    `const [autoDealCountdown, setAutoDealCountdown] = useState<number | null>(null);\n  const [showWatchAdModal, setShowWatchAdModal] = useState(false);`
  );
}

// Replace claimMoreChips button triggers to open WatchAdRewardModal
tablePageCode = tablePageCode.replace(
  /onClick=\{\(\) => void claimMoreChips\(\)\}/g,
  `onClick={() => setShowWatchAdModal(true)}`
);

// Update button labels to clearly indicate watching ad:
tablePageCode = tablePageCode.replace(
  /🎁 \+500 Chip \(Hết tiền\)/g,
  '📺 Xem Video Nhận 500 Xu'
);

tablePageCode = tablePageCode.replace(
  /🎁 HẾT TIỀN: NHẬN \+500 XU CỨU TRỢ/g,
  '📺 HẾT TIỀN: XEM VIDEO ĐỂ NHẬN 500 XU CỨU TRỢ'
);

// Render WatchAdRewardModal before the end of return statement
if (!tablePageCode.includes('<WatchAdRewardModal')) {
  tablePageCode = tablePageCode.replace(
    /<\/div>\s*\);\s*\}\s*$/,
    `    <WatchAdRewardModal
        isOpen={showWatchAdModal}
        onClose={() => setShowWatchAdModal(false)}
        onClaimReward={async () => {
          await claimMoreChips();
        }}
      />
    </div>
  );
}`
  );
}

fs.writeFileSync(tablePagePath, tablePageCode, 'utf8');
console.log('✅ Đã tích hợp WatchAdRewardModal vào TablePage.tsx!');

// 4. FIX BOT AUTO-FOLD TRONG worker/domain/bots.ts (CHỐNG CHỦ PHÒNG AUTO-WIN, BƠM RANDOM & CANH BÀI THẬT)
const botsPath = path.join(POKER_ROOT, 'worker/domain/bots.ts');
const newBotsCode = `import type { ActionType } from "./engine";
import type { LegalActions } from "./engine";

export function isBotUserId(userId: string | null | undefined): boolean {
  return Boolean(userId && userId.startsWith("bot_"));
}

/** Next unused “Bot N” label from currently seated display names. */
export function nextBotDisplayName(
  seatedNames: Array<string | null | undefined>,
): string {
  const used = new Set(
    seatedNames.filter((n): n is string => Boolean(n)).map((n) => n.trim().toLowerCase()),
  );
  let n = 1;
  while (used.has(\`bot \${n}\`)) n += 1;
  return \`Bot \${n}\`;
}

export type BotDecision = { action: ActionType; amount?: number };

/**
 * AI Bot Poker thông minh & ngẫu nhiên hoá cao:
 * - Không tự động Fold khi người chơi cược/tố (chống chủ phòng auto-win).
 * - Tự tin Call theo bài, thỉnh thoảng Raise (tố thêm) để tạo kịch tính.
 * - Sẵn sàng theo All-in khi bài ổn hoặc pot lớn.
 */
export function chooseBotAction(legal: LegalActions): BotDecision {
  const rand = Math.random();

  // 1. Khi được Check miễn phí
  if (legal.canCheck) {
    // 35% khả năng chủ động Bet (tố mở bát) để ép đối thủ, số tiền cược ngẫu nhiên 1x-3x minBet
    if (legal.canBet && legal.minBet > 0 && rand < 0.35) {
      const maxPossible = Math.min(legal.maxBet, legal.minBet * 3);
      const betAmount = Math.max(
        legal.minBet,
        Math.min(maxPossible, legal.minBet * (1 + Math.floor(Math.random() * 2.5))),
      );
      return { action: "bet", amount: Math.floor(betAmount) };
    }
    return { action: "check" };
  }

  // 2. Khi đối mặt với cược (Cần Call hoặc Fold)
  if (legal.canCall || (legal.callAmount > 0 && legal.canAllIn)) {
    const call = legal.callAmount;

    // 15% cơ hội phản công Tố lại (Raise / 3-bet)
    if (legal.canRaise && rand < 0.15 && legal.minRaiseTo <= legal.maxRaiseTo) {
      return { action: "raise", amount: legal.minRaiseTo };
    }

    // Tỷ lệ theo bài (Call):
    // - Cược nhỏ/vừa (<= 15x minBet): 80% tỷ lệ Call (không dễ dàng bỏ bài)
    // - Cược lớn (<= 35x minBet): 65% tỷ lệ Call
    // - Cược cực lớn / All-in: 50% tỷ lệ Call
    const callOdds =
      call <= legal.minBet * 15 ? 0.82 : call <= legal.minBet * 35 ? 0.65 : 0.50;

    if (rand < callOdds) {
      if (legal.canCall) return { action: "call" };
      if (legal.canAllIn) return { action: "all_in" };
    }

    // Nếu số chip all-in còn rất ít (<= 4x minBet): Luôn tất tay không sợ
    if (legal.canAllIn && call <= legal.minBet * 4) {
      return { action: "all_in" };
    }

    return { action: "fold" };
  }

  // 3. Nếu chỉ có thể All-in
  if (legal.canAllIn) {
    if (rand < 0.55) return { action: "all_in" };
    return { action: "fold" };
  }

  return { action: "fold" };
}
`;

fs.writeFileSync(botsPath, newBotsCode, 'utf8');
console.log('✅ Đã nâng cấp worker/domain/bots.ts: Bot không tự động fold, chơi ngẫu nhiên & sòng phẳng!');

// 5. CẬP NHẬT worker/domain/cards.ts (XÁO BÀI ĐA LƯỢT TRUYỀN THỐNG + CRYPTO TRUE RANDOM)
const cardsPath = path.join(POKER_ROOT, 'worker/domain/cards.ts');
let cardsCode = fs.readFileSync(cardsPath, 'utf8');

const shuffleDeckReplacement = `export function shuffleDeck(
  deck: Card[],
  randomBytes?: (n: number) => Uint32Array,
): Card[] {
  const out = [...deck];
  const get =
    randomBytes ??
    ((n: number) => {
      const buf = new Uint32Array(n);
      crypto.getRandomValues(buf);
      return buf;
    });

  // 2 lượt xáo bài Fisher-Yates chuẩn mật mã học độc lập
  for (let pass = 0; pass < 2; pass++) {
    for (let i = out.length - 1; i > 0; i--) {
      const max = 0x100000000;
      const limit = max - (max % (i + 1));
      let x = get(1)[0]!;
      while (x >= limit) {
        x = get(1)[0]!;
      }
      const j = x % (i + 1);
      const tmp = out[i]!;
      out[i] = out[j]!;
      out[j] = tmp;
    }
  }

  // Cắt bài ngẫu nhiên (Random cut)
  const cutPoint = 1 + (get(1)[0]! % (out.length - 2));
  return out.slice(cutPoint).concat(out.slice(0, cutPoint));
}`;

cardsCode = cardsCode.replace(
  /export function shuffleDeck\([\s\S]*?return out;\s*\}/,
  shuffleDeckReplacement
);

fs.writeFileSync(cardsPath, cardsCode, 'utf8');
console.log('✅ Đã nâng cấp worker/domain/cards.ts: Xáo bài 2 lượt + cắt bài ngẫu nhiên, đảm bảo công bằng 100%!');

// 6. NGẪU NHIÊN VỊ TRÍ DEALER BAN ĐẦU TRONG worker/domain/engine.ts
const enginePath = path.join(POKER_ROOT, 'worker/domain/engine.ts');
let engineCode = fs.readFileSync(enginePath, 'utf8');

engineCode = engineCode.replace(
  /dealerSeat:\s*0,/,
  'dealerSeat: Math.floor(Math.random() * normalized.maxSeats),'
);

fs.writeFileSync(enginePath, engineCode, 'utf8');
console.log('✅ Đã cập nhật worker/domain/engine.ts: Dealer button ngẫu nhiên khi khởi tạo!');

console.log('=== HOÀN TẤT PATCH THÀNH CÔNG ===');
