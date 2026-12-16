import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';
const appTsxPath = path.join(POKER_DIR, 'src/App.tsx');

let content = fs.readFileSync(appTsxPath, 'utf8');

// Add state
const targetState = '  const [themesEnabled, setThemesEnabled] = useState(true);';
const newState = `  const [themesEnabled, setThemesEnabled] = useState(true);
  const [showLegalPopup, setShowLegalPopup] = useState(() => !localStorage.getItem("pf_legal_acknowledged"));`;

if (!content.includes('showLegalPopup')) {
  content = content.replace(targetState, newState);
}

// Add popup JSX right before </div>\n  );
const popupJsx = `
      {showLegalPopup && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            className="panel"
            style={{
              maxWidth: 520,
              width: "100%",
              backgroundColor: "#08130f",
              border: "2px solid #10b981",
              borderRadius: "1.5rem",
              padding: "2rem 1.5rem",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 40px rgba(16, 185, 129, 0.2)",
              color: "#f8fafc",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>⚖️</div>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#34d399", margin: "0 0 0.5rem" }}>
              THÔNG BÁO VỀ TRÁCH NHIỆM PHÁP LÝ
            </h2>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8", margin: "0 0 1rem" }}>
              Vui lòng đọc kỹ thông cáo trách nhiệm trước khi tiếp tục
            </p>

            <div
              style={{
                textAlign: "left",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                color: "#cbd5e1",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                padding: "1rem 1.25rem",
                borderRadius: "1rem",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: "1.25rem",
              }}
            >
              <div style={{ marginBottom: "0.75rem" }}>
                🏛️ <strong style={{ color: "#f1f5f9" }}>Trách nhiệm pháp lý:</strong>{" "}
                <span>Mọi vấn đề pháp lý và hạ tầng kỹ thuật do hãng / nhà phát triển chịu trách nhiệm theo quy định của phần mềm.</span>
              </div>
              <div style={{ marginBottom: "0.75rem" }}>
                🪙 <strong style={{ color: "#f1f5f9" }}>100% Xu ảo giải trí:</strong>{" "}
                <span>Toàn bộ điểm số, tiền cược và chip trong trò chơi hoàn toàn là điểm ảo giải trí miễn phí (Play-money). Tuyệt đối <strong>KHÔNG</strong> có giá trị quy đổi thành tiền mặt, thẻ cào hay tài sản thật dưới bất kỳ hình thức nào.</span>
              </div>
              <div>
                🎓 <strong style={{ color: "#f1f5f9" }}>Mục đích sử dụng:</strong>{" "}
                <span>Nền tảng vận hành phi thương mại, phục vụ nghiên cứu công nghệ mạng và giao lưu giải trí lành mạnh giữa bạn bè.</span>
              </div>
            </div>

            <button
              className="btn btn-primary"
              type="button"
              style={{
                width: "100%",
                padding: "0.85rem",
                fontSize: "1rem",
                fontWeight: 800,
                borderRadius: "1rem",
                backgroundColor: "#10b981",
                color: "#022c22",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 10px 15px -3px rgba(16, 185, 129, 0.3)",
              }}
              onClick={() => {
                localStorage.setItem("pf_legal_acknowledged", "true");
                setShowLegalPopup(false);
              }}
            >
              Tôi đã hiểu và Đồng ý ➔
            </button>
          </div>
        </div>
      )}
`;

const footerTarget = '      </footer>\n    </div>\n  );';
const footerReplacement = `      </footer>\n${popupJsx}    </div>\n  );`;

if (!content.includes('showLegalPopup &&')) {
  content = content.replace(footerTarget, footerReplacement);
}

fs.writeFileSync(appTsxPath, content, 'utf8');
console.log('[SUCCESS] Added legal popup to poker-face-main/src/App.tsx');
