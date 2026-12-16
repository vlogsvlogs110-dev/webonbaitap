import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './index.css';

// Global rescue handler in case anything crashes before React mounts
window.addEventListener('error', (event) => {
  console.error('Global window error:', event);
  const root = document.getElementById('root');
  if (root && (!root.innerHTML || root.innerHTML.trim() === '')) {
    root.innerHTML = `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:#090d16;color:#fff;font-family:sans-serif;text-align:center;">
        <div style="max-width:480px;background:#131c2e;border:1px solid #ef4444;border-radius:24px;padding:32px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
          <div style="font-size:40px;margin-bottom:12px;">⚠️</div>
          <h2 style="font-size:20px;font-weight:bold;margin:0 0 8px;">Đã xảy ra lỗi khởi động</h2>
          <p style="font-size:13px;color:#94a3b8;margin:0 0 20px;">Dữ liệu bộ nhớ tạm có thể bị xung đột với phiên bản mới.</p>
          <div style="font-size:11px;font-family:monospace;background:#060911;color:#f87171;padding:10px;border-radius:10px;margin-bottom:20px;text-align:left;word-break:break-all;">
            ${event.message || 'Lỗi không xác định'}
          </div>
          <button onclick="localStorage.clear();sessionStorage.clear();window.location.reload();" style="width:100%;padding:14px;background:#10b981;color:#fff;border:none;border-radius:14px;font-weight:bold;cursor:pointer;font-size:14px;">
            Khôi phục dữ liệu gốc & Tải lại trang
          </button>
        </div>
      </div>
    `;
  }
});

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
