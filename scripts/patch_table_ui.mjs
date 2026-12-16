import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. Patch TablePage.tsx
const tablePagePath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tableContent = fs.readFileSync(tablePagePath, 'utf8');

// Add autoDealCountdown state & effect and claimMoreChips / takeSeat functions
const hooksAnchor = 'const bustedSelf = Boolean(mySeat && mySeat.stack === 0);';
const hooksAddition = `const bustedSelf = Boolean(mySeat && mySeat.stack === 0);

  const [autoDealCountdown, setAutoDealCountdown] = useState<number | null>(null);

  useEffect(() => {
    // Tự động chia bài ván tiếp theo sau khi kết thúc ván trước (handNumber > 0)
    if (waitingToDeal && (view?.handNumber ?? 0) > 0 && seatedReady >= 2 && !view?.paused) {
      setAutoDealCountdown(4);
      const timer = setInterval(() => {
        setAutoDealCountdown((prev) => {
          if (prev === null) return null;
          if (prev <= 1) {
            clearInterval(timer);
            send({ type: "start_hand" });
            return null;
          }
          return prev - 1;
        });
      }, 1000);
      return () => {
        clearInterval(timer);
      };
    } else {
      setAutoDealCountdown(null);
    }
  }, [waitingToDeal, view?.handNumber, seatedReady, view?.paused]);

  async function claimMoreChips() {
    if (!roomId) return;
    try {
      await api.rebuy(roomId, { targetUserId: user.id, chips: 50000 });
      setActionMsg("🎉 Đã nhận thêm +50.000 Chip!");
    } catch (e) {
      setActionMsg(e instanceof Error ? e.message : "Chưa thể nhận chip lúc này.");
    }
  }

  async function takeSeat(seatIndex: number) {
    if (!roomId) return;
    try {
      await api.seatPlayer(roomId, { targetUserId: user.id, seatIndex });
      setActionMsg("Đã vào chỗ ngồi thành công!");
    } catch (e) {
      setActionMsg(e instanceof Error ? e.message : "Không thể ngồi vào ghế này.");
    }
  }`;

if (tableContent.includes(hooksAnchor) && !tableContent.includes('autoDealCountdown')) {
  tableContent = tableContent.replace(hooksAnchor, hooksAddition);
  console.log('[TablePage.tsx] Added auto-deal & chip hooks');
}

// Add chip claim button to toolbar actions
const toolbarAnchor = `<div className="table-toolbar__actions">`;
const toolbarAddition = `<div className="table-toolbar__actions">
            {isSeated ? (
              <button
                className="btn btn-claim-chips btn--compact"
                type="button"
                onClick={() => void claimMoreChips()}
                title="Nhấn để nhận ngay +50.000 xu ảo"
              >
                🎁 +50.000 Chip
              </button>
            ) : null}`;

if (tableContent.includes(toolbarAnchor) && !tableContent.includes('btn-claim-chips btn--compact')) {
  tableContent = tableContent.replace(toolbarAnchor, toolbarAddition);
  console.log('[TablePage.tsx] Added claim chips to toolbar');
}

// Enhance between-hand felt with center Deal / Ready button & countdown
const betweenHandSearch = `<div className="between-hand between-hand--felt panel" role="status">
                    <strong>
                      {view?.handNumber
                        ? \`Ván #\${view.handNumber} hoàn tất\`
                        : "Chờ chủ phòng chia bài"}
                    </strong>
                    <p className="muted">
                      {seatedReady < 2
                        ? "Cần ít nhất 2 người chơi có chip ngồi vào bàn để bắt đầu."
                        : isHost
                          ? "Mọi người đã sẵn sàng — bấm Chia bài để bắt đầu."
                          : askedToStart
                            ? "Đã giục chủ phòng chia bài. Vui lòng chờ một chút."
                            : "Đang chờ chủ phòng bắt đầu chia bài..."}
                    </p>
                    {bustedSelf ? (
                      <button
                        className="btn btn-primary btn--compact"
                        type="button"
                        onClick={() => void doRebuy()}
                      >
                        Rebuy stack
                      </button>
                    ) : null}
                  </div>`;

const betweenHandReplacement = `<div className="between-hand between-hand--felt panel" role="status">
                    <strong style={{ fontSize: "1.1rem" }}>
                      {view?.handNumber
                        ? \`Ván #\${view.handNumber} hoàn tất\`
                        : "Bàn Poker - Sẵn sàng"}
                    </strong>
                    <p className="muted" style={{ margin: "0.25rem 0 0.5rem" }}>
                      {seatedReady < 2
                        ? "Cần ít nhất 2 người chơi có chip ngồi vào bàn để bắt đầu."
                        : (view?.handNumber ?? 0) > 0
                          ? autoDealCountdown !== null
                            ? \`⏳ Tự động chia bài ván tiếp theo sau \${autoDealCountdown}s...\`
                            : "Chuẩn bị chia bài ván mới..."
                          : isHost
                            ? "Mọi người đã sẵn sàng — bấm Bắt đầu để chia bài."
                            : askedToStart
                              ? "Đã sẵn sàng. Đang chờ chủ phòng bắt đầu..."
                              : "Đang chờ bắt đầu ván bài..."}
                    </p>

                    <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap", marginTop: "0.5rem" }}>
                      {(view?.handNumber ?? 0) === 0 ? (
                        isHost ? (
                          <button
                            className="btn btn-deal-center"
                            type="button"
                            disabled={seatedReady < 2 || Boolean(view?.paused)}
                            onClick={() => {
                              setStartRequests({ count: 0, latestDisplayName: null, requesters: [] });
                              send({ type: "start_hand" });
                            }}
                          >
                            🃏 BẮT ĐẦU VÁN BÀI
                          </button>
                        ) : (
                          <button
                            className="btn btn-deal-center"
                            type="button"
                            disabled={askedToStart || Boolean(view?.paused)}
                            onClick={askHostToStart}
                          >
                            {askedToStart ? "✅ ĐÃ SẴN SÀNG" : "✅ TÔI ĐÃ SẴN SÀNG"}
                          </button>
                        )
                      ) : (
                        <button
                          className="btn btn-deal-center"
                          type="button"
                          disabled={seatedReady < 2 || Boolean(view?.paused)}
                          onClick={() => {
                            setAutoDealCountdown(null);
                            send({ type: "start_hand" });
                          }}
                        >
                          ⚡ CHIA BÀI NGAY {autoDealCountdown !== null ? \`(\${autoDealCountdown}s)\` : ""}
                        </button>
                      )}

                      {isSeated && (
                        <button
                          className="btn btn-claim-chips"
                          type="button"
                          onClick={() => void claimMoreChips()}
                        >
                          🎁 +50.000 CHIP
                        </button>
                      )}
                    </div>
                  </div>`;

if (tableContent.includes(betweenHandSearch)) {
  tableContent = tableContent.replace(betweenHandSearch, betweenHandReplacement);
  console.log('[TablePage.tsx] Enhanced between-hand felt with center deal button');
} else {
  console.warn('[TablePage.tsx] Could not match betweenHandSearch');
}

// Folded class on seat:
tableContent = tableContent.replace(
  `!seat.playerId ? "seat--open" : "",`,
  `!seat.playerId ? "seat--open" : "",\n                          seat.status === "folded" ? "seat--folded" : "",`
);

// Folded badge, waiting next hand badge, and bet-this-street on seat:
const seatStatusAnchor = `<div className="seat-status muted">
                            {seat.playerId
                              ? seat.status.replaceAll("_", " ")
                              : "Open seat"}
                          </div>`;

const seatStatusReplacement = `<div className="seat-status">
                            {seat.status === "folded" ? (
                              <span className="badge-status badge-folded">⛔ ĐÃ ÚP BÀI</span>
                            ) : seat.status === "waiting_next_hand" ? (
                              <span className="badge-status badge-waiting">👀 ĐANG XEM (VÀO VÁN KẾ)</span>
                            ) : seat.status === "all_in" ? (
                              <span className="badge-status badge-allin">🔥 TẤT TAY</span>
                            ) : seat.status === "sitting_out" ? (
                              <span className="badge-status badge-away">💤 TẠM VẮNG</span>
                            ) : seat.playerId ? (
                              <span className="badge-status badge-active">{seat.status.replaceAll("_", " ")}</span>
                            ) : (
                              <span className="badge-status badge-open">Ghế trống</span>
                            )}
                          </div>`;

if (tableContent.includes(seatStatusAnchor)) {
  tableContent = tableContent.replace(seatStatusAnchor, seatStatusReplacement);
  console.log('[TablePage.tsx] Added fold and status badges');
}

// Stack display and street bet badge:
const stackAnchor = `{seat.playerId ? (
                            <div className="stack">
                              {seat.stack}
                              {seat.betThisStreet > 0 ? \` · \${seat.betThisStreet}\` : ""}
                              {typeof seat.timeBankMs === "number" && seat.timeBankMs > 0
                                ? \` · bank \${Math.ceil(seat.timeBankMs / 1000)}s\`
                                : ""}
                            </div>
                          ) : null}`;

const stackReplacement = `{seat.playerId ? (
                            <>
                              <div className="stack">
                                💰 {seat.stack.toLocaleString("vi-VN")} chip
                                {typeof seat.timeBankMs === "number" && seat.timeBankMs > 0
                                  ? \` · \${Math.ceil(seat.timeBankMs / 1000)}s\`
                                  : ""}
                              </div>
                              {seat.betThisStreet > 0 ? (
                                <div className="seat-street-bet">
                                  <span className="bet-chip-icon">🪙</span>
                                  <span className="bet-chip-text">
                                    {seat.status === "all_in" ? "Tất tay: " : seat.betThisStreet === (view?.currentBet ?? 0) ? "Theo: " : "Cược: "}
                                    {seat.betThisStreet.toLocaleString("vi-VN")}
                                  </span>
                                </div>
                              ) : null}
                            </>
                          ) : null}
                          {!seat.playerId && !isSeated ? (
                            <div className="seat-open-actions" style={{ marginTop: "0.25rem" }}>
                              <button
                                className="btn btn-primary btn--compact btn-sit"
                                type="button"
                                onClick={() => void takeSeat(seat.seatIndex)}
                              >
                                🪑 Ngồi vào đây
                              </button>
                            </div>
                          ) : null}`;

if (tableContent.includes(stackAnchor)) {
  tableContent = tableContent.replace(stackAnchor, stackReplacement);
  console.log('[TablePage.tsx] Added stack and bet badge, and seat-here button');
}

fs.writeFileSync(tablePagePath, tableContent, 'utf8');

// ========================================================
// 2. Patch global.css
// ========================================================
const cssPath = path.join(POKER_DIR, 'src/styles/global.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

const additionalStyles = `
/* =========================================================
   POKER STYLE UPGRADE: FOLD, BETS, CHIPS, CARDS & CENTER DEAL
   ========================================================= */

.seat--folded {
  opacity: 0.42 !important;
  filter: grayscale(0.75) !important;
  border-color: rgba(239, 68, 68, 0.4) !important;
}

.seat--folded .seat-holes {
  opacity: 0.4 !important;
  filter: grayscale(0.9) !important;
}

.badge-status {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 800;
  padding: 0.15rem 0.45rem;
  border-radius: 9999px;
  letter-spacing: 0.02em;
}

.badge-folded {
  background: #991b1b !important;
  color: #fff !important;
  box-shadow: 0 2px 6px rgba(153, 27, 27, 0.5);
  animation: none !important;
}

.badge-waiting {
  background: #0284c7 !important;
  color: #fff !important;
}

.badge-allin {
  background: #dc2626 !important;
  color: #fff !important;
  animation: pulse 1.2s infinite;
}

.badge-away {
  background: #475569 !important;
  color: #cbd5e1 !important;
}

.badge-active {
  background: rgba(16, 185, 129, 0.15);
  color: #34d399;
}

.badge-open {
  background: rgba(255, 255, 255, 0.1);
  color: #94a3b8;
}

.seat-street-bet {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #0f172a;
  font-weight: 900;
  font-size: 0.75rem;
  padding: 0.18rem 0.55rem;
  border-radius: 9999px;
  box-shadow: 0 4px 10px rgba(245, 158, 11, 0.4);
  margin-top: 0.25rem;
  border: 1px solid #fef3c7;
}

.btn-claim-chips {
  background: linear-gradient(135deg, #f59e0b, #eab308) !important;
  color: #0f172a !important;
  font-weight: 800 !important;
  border: 1px solid #fef08a !important;
  box-shadow: 0 4px 12px rgba(234, 179, 8, 0.4) !important;
  cursor: pointer;
  transition: all 0.2s ease !important;
}

.btn-claim-chips:hover {
  transform: translateY(-1px) scale(1.03);
  box-shadow: 0 6px 18px rgba(234, 179, 8, 0.6) !important;
}

.btn-deal-center {
  background: linear-gradient(135deg, #10b981, #059669) !important;
  color: #ffffff !important;
  font-weight: 900 !important;
  font-size: 0.95rem !important;
  padding: 0.55rem 1.25rem !important;
  border-radius: 9999px !important;
  border: 2px solid #6ee7b7 !important;
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.5) !important;
  cursor: pointer;
  transition: all 0.2s ease !important;
}

.btn-deal-center:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.7) !important;
}

.btn-deal-center:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-sit {
  background: #10b981 !important;
  color: #fff !important;
  font-weight: 700 !important;
  font-size: 0.72rem !important;
  padding: 0.2rem 0.5rem !important;
  border-radius: 6px !important;
}

/* Card back casino pattern: Royal red with white rim */
.playing-card--back {
  background: radial-gradient(circle at 50% 50%, #dc2626 25%, #991b1b 90%) !important;
  border: 2px solid #ffffff !important;
  box-shadow: 0 6px 14px rgba(0,0,0,0.5), inset 0 0 0 2px #b91c1c !important;
}

.playing-card--back::after {
  content: "♠" !important;
  position: absolute;
  inset: 3px !important;
  border-radius: 4px;
  border: 1px dashed rgba(255, 255, 255, 0.5) !important;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.45) !important;
}
`;

if (!cssContent.includes('POKER STYLE UPGRADE')) {
  cssContent += '\n' + additionalStyles;
  fs.writeFileSync(cssPath, cssContent, 'utf8');
  console.log('[global.css] Appended poker style upgrade');
}
