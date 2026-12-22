import { INITIAL_QUESTIONS as CLOUD_QUESTIONS } from './questions.js';
import { MA_NGUON_MO_QUESTIONS } from './ma_nguon_mo_questions.js';
import { DATA_MINING_QUESTIONS } from './data_mining_questions.js';
import { GIAI_THUAT_SONG_SONG_QUESTIONS } from './giai_thuat_song_song_questions.js';
import { JAVA_MOBILE_QUESTIONS } from './java_mobile_questions.js';

export const SUBJECTS = [
  {
    id: 'cong-nghe-java-di-dong',
    name: 'Công nghệ Java cho di động',
    shortName: 'Java Di Động',
    badge: '328 câu chuẩn',
    description: 'Ngân hàng 328 câu hỏi trắc nghiệm Công nghệ Java cho di động (Lập trình ứng dụng Di động HUBT) gồm 4 phần từ cơ bản đến nâng cao.',
    totalQuestions: JAVA_MOBILE_QUESTIONS.length,
    initialQuestions: JAVA_MOBILE_QUESTIONS,
    storagePrefix: 'java_mobile_quiz',
    iconName: 'Smartphone',
    themeColor: 'violet',
    parts: [
      { id: 1, name: 'Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản', range: 'Câu 1 - 80' },
      { id: 2, name: 'Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader', range: 'Câu 81 - 160' },
      { id: 3, name: 'Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối', range: 'Câu 161 - 240' },
      { id: 4, name: 'Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media', range: 'Câu 241 - 328' }
    ]
  },
  {
    id: 'giai-thuat-song-song',
    name: 'Khái quát về giải thuật song song',
    shortName: 'Giải thuật song song',
    badge: '228 câu có ảnh',
    description: 'Ngân hàng 228 câu hỏi trắc nghiệm Khái quát về giải thuật song song chuẩn EduQuiz HUBT (gồm 4 phần, 70 câu có sơ đồ minh họa Flynn, Pipeline, P-RAM, Mạng liên kết, Lập trình Pthread/OpenMP/MPI).',
    totalQuestions: GIAI_THUAT_SONG_SONG_QUESTIONS.length,
    initialQuestions: GIAI_THUAT_SONG_SONG_QUESTIONS,
    storagePrefix: 'giai_thuat_song_song_quiz',
    iconName: 'Cpu',
    themeColor: 'cyan',
    parts: [
      { id: 1, name: 'Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)', range: 'Câu 1 - 60' },
      { id: 2, name: 'Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)', range: 'Câu 61 - 125' },
      { id: 3, name: 'Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng', range: 'Câu 126 - 185' },
      { id: 4, name: 'Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán', range: 'Câu 186 - 228' }
    ]
  },
  {
    id: 'data-mining',
    name: 'Data Mining (Khai phá dữ liệu)',
    shortName: 'Data Mining',
    badge: '286 câu có ảnh',
    description: 'Ngân hàng 286 câu hỏi trắc nghiệm Data Mining chuẩn EduQuiz (gồm 4 phần, 121 câu có hình ảnh minh họa Apriori, FP-Tree, Cây quyết định, Ma trận phân cụm, Đồ thị).',
    totalQuestions: DATA_MINING_QUESTIONS.length,
    initialQuestions: DATA_MINING_QUESTIONS,
    storagePrefix: 'data_mining_quiz',
    iconName: 'Database',
    themeColor: 'amber',
    parts: [
      { id: 1, name: 'Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth', range: 'Câu 1 - 90' },
      { id: 2, name: 'Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm', range: 'Câu 91 - 180' },
      { id: 3, name: 'Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes', range: 'Câu 181 - 240' },
      { id: 4, name: 'Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp', range: 'Câu 241 - 286' }
    ]
  },
  {
    id: 'ma-nguon-mo',
    name: 'Mã nguồn mở',
    shortName: 'Mã nguồn mở',
    badge: '272 câu có ảnh',
    description: 'Ngân hàng 272 câu hỏi trắc nghiệm Mã nguồn mở trích xuất trực tiếp từ đề thi chuẩn (gồm 3 phần, 44 câu có hình ảnh minh họa XAMPP, phpMyAdmin, Moodle).',
    totalQuestions: MA_NGUON_MO_QUESTIONS.length,
    initialQuestions: MA_NGUON_MO_QUESTIONS,
    storagePrefix: 'ma_nguon_mo_quiz',
    iconName: 'Terminal',
    themeColor: 'emerald',
    parts: [
      { id: 1, name: 'Phần 1: Tổng quan và Khái niệm Mã nguồn mở', range: 'Câu 1 - 45' },
      { id: 2, name: 'Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở', range: 'Câu 46 - 90' },
      { id: 3, name: 'Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle', range: 'Câu 91 - 272' }
    ]
  },
  {
    id: 'cloud',
    name: 'Điện toán đám mây',
    shortName: 'Cloud Computing',
    badge: '228 câu chuẩn',
    description: 'Ngân hàng 228 câu hỏi ôn thi trắc nghiệm Điện toán đám mây chuẩn 11 phần kiến thức đại học.',
    totalQuestions: CLOUD_QUESTIONS.length,
    initialQuestions: CLOUD_QUESTIONS,
    storagePrefix: 'cloud_quiz',
    iconName: 'Cloud',
    themeColor: 'indigo',
    parts: [
      { id: 1, name: 'Phần 1: Tổng quan, Khái niệm & Lịch sử', range: 'Câu 1 - 20' },
      { id: 2, name: 'Phần 2: Đặc trưng cốt lõi & Lợi ích', range: 'Câu 21 - 40' },
      { id: 3, name: 'Phần 3: Mô hình dịch vụ (IaaS, PaaS, SaaS)', range: 'Câu 41 - 65' },
      { id: 4, name: 'Phần 4: Mô hình triển khai (Public, Private, Hybrid)', range: 'Câu 66 - 85' },
      { id: 5, name: 'Phần 5: Ảo hóa & Hạ tầng phần cứng', range: 'Câu 86 - 110' },
      { id: 6, name: 'Phần 6: Lưu trữ dữ liệu đám mây', range: 'Câu 111 - 130' },
      { id: 7, name: 'Phần 7: Bảo mật, An toàn thông tin & Pháp lý', range: 'Câu 131 - 155' },
      { id: 8, name: 'Phần 8: Quản lý tài nguyên, Tự động hóa & DevOps', range: 'Câu 156 - 175' },
      { id: 9, name: 'Phần 9: Các nhà cung cấp dịch vụ (AWS, Azure, GCP)', range: 'Câu 176 - 195' },
      { id: 10, name: 'Phần 10: Tình huống thực tế & Kinh tế đám mây', range: 'Câu 196 - 210' },
      { id: 11, name: 'Phần 11: Kiến thức nâng cao & Phần bổ sung', range: 'Câu 211 - 228' }
    ]
  }
];

export const DEFAULT_SUBJECT_ID = 'cong-nghe-java-di-dong';

export function getSubjectById(id) {
  return SUBJECTS.find(s => s.id === id) || SUBJECTS[0];
}
