import React from 'react';
import { AlertTriangle, RefreshCw, Trash2, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetCache = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
    window.location.href = window.location.pathname;
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 text-white font-sans">
          <div className="max-w-lg w-full bg-slate-900 border border-rose-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl text-center">
            
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-black text-white">
                Đã xảy ra lỗi hiển thị giao diện
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Ứng dụng gặp sự cố do dữ liệu bộ nhớ đệm cũ hoặc xung đột phiên bản. Hãy chọn một trong các cách khắc phục dưới đây:
              </p>
            </div>

            {/* Error Message Box */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-left overflow-x-auto text-xs text-rose-300 font-mono">
              <strong>Lỗi:</strong> {this.state.error?.toString() || 'Không rõ lỗi'}
            </div>

            {/* Recovery Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={this.handleResetCache}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Khôi phục dữ liệu mặc định & Vào lại (Khuyên dùng)</span>
              </button>

              <button
                onClick={this.handleReload}
                className="w-full py-3 px-5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 transition flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Tải lại trang ngay lập tức</span>
              </button>
            </div>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
