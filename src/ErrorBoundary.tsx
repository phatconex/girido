// Lưới an toàn: một lỗi khi vẽ giao diện không được làm cả trang trắng xóa. Hiện lời báo và nút tải lại; dữ liệu đã lưu không bị ảnh hưởng.
import { Component, type ErrorInfo, type ReactNode } from 'react';

export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('Girido gặp lỗi khi vẽ giao diện:', error, info.componentStack); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="gd-auth gg">
        <div className="gg-card gd-auth__card" role="alert">
          <p className="gg-title">Girido vừa vấp một lỗi</p>
          <p className="gg-muted">Màn hình này chưa hiện được. Việc và ghi chú bạn đã lưu vẫn còn nguyên. Tải lại trang là dùng tiếp được.</p>
          <p className="mk-error">{this.state.error.message}</p>
          <button className="gg-btn gg-btn--lg" id="error-reload" type="button" onClick={() => window.location.reload()}>Tải lại trang</button>
        </div>
      </main>
    );
  }
}
