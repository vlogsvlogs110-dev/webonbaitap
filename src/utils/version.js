/**
 * VERSIONING & CHANGELOG MANAGEMENT
 * Quản lý thông báo cập nhật web thời gian thực cho người dùng
 */

export const APP_VERSION = '2.3.0';
export const RELEASE_DATE = '04/10/2026';

export const CHANGELOG = [
  {
    version: '2.3.0',
    title: 'Sảnh Phòng Đang Mở & Nút Làm Mới Realtime Như Game Online',
    date: '04/10/2026',
    isNew: true,
    highlights: [
      {
        icon: 'Radio',
        title: '🎮 Sảnh "Các Phòng Đã Tạo" Trực Tuyến',
        desc: 'Khi có người tạo phòng, phòng sẽ tự động xuất hiện ngay ở ô bên cạnh! Người chơi khác có thể bấm nút "VÀO PHÒNG" 1 chạm để tham gia ngay không cần nhập mã.'
      },
      {
        icon: 'RotateCcw',
        title: '🔄 Nút "Làm Mới" Danh Sách Phòng',
        desc: 'Nút làm mới danh sách phòng với hiệu ứng xoay sống động, phát tín hiệu ping tìm kiếm các phòng đang hoạt động tức thì qua Cloud Broker toàn cầu.'
      },
      {
        icon: 'Wifi',
        title: '🌐 Kết Nối Đa Mạng (4G, Wi-Fi Khác Nhau Đều Thấy Nhau)',
        desc: 'Tích hợp Cloud Realtime Broker toàn cầu qua cổng WSS:443. Dù bạn ở nhà, bạn bè ở trường hay dùng 4G đều kết nối tức thì và thấy nhau như game online!'
      },
      {
        icon: 'Key',
        title: '🔢 Mã Phòng Rút Ngắn 4 Chữ Số',
        desc: 'Mã phòng nay chỉ còn 4 chữ số ngắn gọn (ví dụ: 8829, 4125...), cực dễ nhớ để đọc cho bạn bè hoặc gõ trên điện thoại chỉ mất 1 giây.'
      },
      {
        icon: 'Sliders',
        title: '⚙️ Tùy Chỉnh Toàn Diện Thông Số Phòng',
        desc: 'Chủ phòng tự do chỉnh số câu hỏi thi (10, 20, 30, 40, 50, 60 câu), thời gian trả lời mỗi câu (15s, 30s, 45s, 60s, vô hạn) và bật/tắt điểm thưởng tốc độ.'
      },
      {
        icon: 'RotateCcw',
        title: '🔄 Chơi Lại Ván Mới Giữ Nguyên Phòng',
        desc: 'Thi xong, Chủ phòng bấm "Chơi lại ván mới" thì TẤT CẢ người chơi trong phòng tự động cùng quay về phòng cũ để chơi tiếp ván mới, không cần nhập lại mã!'
      }
    ]
  },
  {
    version: '2.1.0',
    title: 'Ra Mắt Đấu Trường Solo 1vs1 & Đấu Nhóm',
    date: '04/10/2026',
    isNew: false,
    highlights: [
      {
        icon: 'Swords',
        title: '⚔️ Đấu Trường Đối Kháng',
        desc: 'Chọn 1 trong 2 đề thi: Mã nguồn mở (272 câu có ảnh) hoặc Điện toán đám mây (228 câu) để thi đấu so tài điểm số.'
      }
    ]
  }
];

export function hasUnseenUpdate() {
  try {
    const seen = localStorage.getItem('quiz_last_seen_version');
    return seen !== APP_VERSION;
  } catch (e) {
    return false;
  }
}

export function markUpdateAsSeen() {
  try {
    localStorage.setItem('quiz_last_seen_version', APP_VERSION);
  } catch (e) {}
}
