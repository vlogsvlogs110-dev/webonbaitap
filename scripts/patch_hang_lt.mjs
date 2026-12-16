import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. Update src/App.tsx
const appPath = path.join(POKER_DIR, 'src/App.tsx');
let appContent = fs.readFileSync(appPath, 'utf8');

const oldAppSearch = `<div style={{ marginBottom: "0.75rem" }}>
                🏛️ <strong style={{ color: "#f1f5f9" }}>Trách nhiệm pháp lý:</strong>{" "}
                <span>Mọi vấn đề pháp lý và hạ tầng kỹ thuật do hãng / nhà phát triển chịu trách nhiệm theo quy định của phần mềm.</span>
              </div>`;

const newAppReplacement = `<div
                style={{
                  backgroundColor: "rgba(225, 29, 72, 0.3)",
                  border: "2px solid #f43f5e",
                  borderRadius: "0.75rem",
                  padding: "0.75rem 1rem",
                  marginBottom: "1rem",
                  textAlign: "center",
                  boxShadow: "0 4px 15px rgba(244, 63, 94, 0.3)"
                }}
              >
                <div style={{ fontSize: "0.75rem", fontWeight: 900, color: "#fda4af", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  ⚠️ THÔNG CÁO ĐẶC BIỆT ⚠️
                </div>
                <div style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fef08a", marginTop: "0.25rem", textTransform: "uppercase", lineHeight: 1.3 }}>
                  MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT CHỊU TRÁCH NHIỆM
                </div>
              </div>

              <div style={{ marginBottom: "0.75rem" }}>
                🏛️ <strong style={{ color: "#fef08a" }}>Trách nhiệm pháp lý:</strong>{" "}
                <span style={{ fontWeight: 800, color: "#ffffff" }}>Mọi vấn đề pháp lý phát sinh do bạn Hằng LT hoàn toàn chịu trách nhiệm theo cam kết.</span>
              </div>`;

if (appContent.includes(oldAppSearch)) {
  appContent = appContent.replace(oldAppSearch, newAppReplacement);
  fs.writeFileSync(appPath, appContent, 'utf8');
  console.log('[App.tsx] Updated Hang LT legal banner');
} else {
  console.warn('[App.tsx] oldAppSearch not found');
}

// 2. Update src/features/lobby/HomePage.tsx
const homePath = path.join(POKER_DIR, 'src/features/lobby/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

const homeLeadSearch = `<p className="home-lead">\n            {copy.support} {copy.chips}\n          </p>`;
const homeLeadReplacement = `<p className="home-lead">
            {copy.support} {copy.chips}
          </p>
          <div
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, rgba(225, 29, 72, 0.3), rgba(159, 18, 57, 0.5))",
              border: "2px solid #f43f5e",
              borderRadius: "0.85rem",
              padding: "0.6rem 1.25rem",
              margin: "0.75rem 0",
              fontWeight: 900,
              color: "#fef08a",
              fontSize: "1.05rem",
              letterSpacing: "0.03em",
              boxShadow: "0 6px 20px rgba(244, 63, 94, 0.35)",
              textAlign: "center"
            }}
          >
            ⚠️ MỌI PHÁP LÝ DO BẠN HẰNG LT CHỊU TRÁCH NHIỆM
          </div>`;

if (homeContent.includes(homeLeadSearch) && !homeContent.includes('HẰNG LT')) {
  homeContent = homeContent.replace(homeLeadSearch, homeLeadReplacement);
  fs.writeFileSync(homePath, homeContent, 'utf8');
  console.log('[HomePage.tsx] Added Hang LT banner');
} else {
  console.warn('[HomePage.tsx] homeLeadSearch not found or already patched');
}

// 3. Update src/features/table/TablePage.tsx
const tablePath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tableContent = fs.readFileSync(tablePath, 'utf8');

const chipSearch = `<span className="table-status-chip">100% Xu ảo giải trí</span>`;
const chipReplacement = `<span className="table-status-chip">100% Xu ảo giải trí</span>
              <span className="table-status-chip" style={{ color: "#fef08a", borderColor: "rgba(244, 63, 94, 0.5)", background: "rgba(225, 29, 72, 0.2)", fontWeight: 800 }}>
                ⚠️ Mọi pháp lý do bạn Hằng LT chịu trách nhiệm
              </span>`;

if (tableContent.includes(chipSearch) && !tableContent.includes('Hằng LT')) {
  tableContent = tableContent.replace(chipSearch, chipReplacement);
  fs.writeFileSync(tablePath, tableContent, 'utf8');
  console.log('[TablePage.tsx] Added Hang LT status chip');
} else {
  console.warn('[TablePage.tsx] chipSearch not found or already patched');
}
