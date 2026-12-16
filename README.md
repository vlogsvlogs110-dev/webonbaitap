# ☁️ ÔN THI CLOUD COMPUTING - TRẮC NGHIỆM ONLINE

> **Hệ thống website ôn tập và luyện thi trắc nghiệm Cloud Computing trực tuyến toàn diện.**
> Có thể deploy trực tiếp lên Internet (Vercel, Netlify, Cloudflare Pages) với tên miền miễn phí, hoạt động 100% trên điện thoại, máy tính bảng và máy tính để bàn.
> **KHÔNG** cần localhost, **KHÔNG** cần XAMPP, **KHÔNG** yêu cầu cài đặt SQL Server.

---

## 🌟 TÍNH NĂNG NỔI BẬT

1. **Ngân hàng câu hỏi trọn vẹn**:
   - Tích hợp sẵn 42 câu hỏi Cloud Computing chuẩn từ đề cương với đầy đủ đáp án chính xác và phần giải thích chi tiết.
   - Hỗ trợ câu hỏi về: *vMotion, Storage vMotion, VMware vSphere, Hyper-V, Google App Engine (GAE), Google Compute Engine (GCE), Cloud SQL, Windows Azure, Azure Storage, SmartCloud Enterprise, mô hình IaaS / PaaS / SaaS / Hybrid Cloud...*

2. **Chế độ Ôn tập Thông minh**:
   - Giao diện dạng thẻ câu hỏi hiện đại, rõ ràng, tối ưu trải nghiệm đọc tiếng Việt.
   - Hiển thị phản hồi tức thì khi chọn: **Màu xanh + "Chính xác!"** hoặc **Màu đỏ + "Chưa chính xác"**.
   - Tự động hiển thị đáp án đúng và lời giải thích khi người dùng trả lời sai để học ngay tại chỗ.
   - Ngăn chặn lộ đáp án trước khi người dùng đưa ra lựa chọn.
   - Hiệu ứng âm thanh sinh động (Web Audio API không cần tải file ngoài).

3. **Chế độ Thi thử Bấm giờ**:
   - Tùy chọn linh hoạt: **10 câu**, **20 câu**, **30 câu**, **50 câu**, hoặc **Toàn bộ câu hỏi**.
   - Câu hỏi được xáo trộn ngẫu nhiên (*Randomized shuffle*).
   - Đồng hồ đếm ngược với cảnh báo khi sắp hết giờ; tự động thu bài khi hết thời gian.
   - Hoàn toàn bảo mật đáp án trong suốt quá trình làm bài.
   - Bảng câu hỏi Drawer cho phép nhảy nhanh đến bất kỳ câu hỏi nào.

4. **Trang Chấm điểm & Xem kết quả Chi tiết**:
   - Điểm số phần trăm, tỷ lệ đúng/sai/chưa làm, thời gian hoàn thành.
   - Hiệu ứng pháo hoa chúc mừng (*Confetti*) khi đạt điểm cao.
   - Bảng phân tích chi tiết từng câu: Đáp án bạn đã chọn vs. Đáp án đúng chuẩn.

5. **Tự động lưu Câu sai (Mistake Bank)**:
   - Tự động gom những câu bạn từng trả lời sai vào mục "Câu hỏi đã sai".
   - Chế độ "Ôn lại câu sai" giúp người học luyện tập đến khi nắm vững.
   - Tự động loại bỏ khỏi danh sách sai khi bạn làm đúng lại câu đó.

6. **Đánh dấu câu hỏi (Bookmarks)**:
   - Biểu tượng bookmark trên từng câu hỏi để lưu các câu quan trọng hoặc mẹo hay quên.
   - Quản lý danh sách câu đã lưu và luyện tập riêng.

7. **Tra cứu & Lọc câu hỏi Realtime**:
   - Tìm kiếm tức thì theo từ khóa (*vMotion*, *Azure*, *Google*, *PaaS*...).
   - Bộ lọc tiện lợi: *Tất cả*, *Chưa làm*, *Đã làm*, *Đã sai*, *Đã đánh dấu*.

8. **Lịch sử Làm bài Thi**:
   - Lưu trữ tự động kết quả thi, ngày giờ, số câu, điểm số và thời gian làm bài.
   - Hỗ trợ bấm "Xem lại" để mở lại toàn bộ đề thi đã làm trong quá khứ.

9. **Trang Quản trị Ngân hàng Đề (Admin)**:
   - Hỗ trợ tải lên file `.txt` hoặc dán trực tiếp văn bản ngân hàng câu hỏi.
   - Tự động phân tích cú pháp (`Câu xxx:`, `A.`, `B.`, `*C.`, `D.`) và phát hiện đáp án có dấu `*`.
   - Xem trước trực quan trước khi lưu.
   - Hỗ trợ Xuất dữ liệu ra file `JSON` hoặc file `TXT`.
   - Thêm / Sửa / Xóa câu hỏi thủ công thông qua biểu mẫu trực quan.

10. **Thiết kế & Công nghệ Hiện đại**:
    - **React 18 + Vite + Tailwind CSS** siêu mượt và nhẹ.
    - **Dark Mode / Light Mode** tự động ghi nhớ tùy chọn.
    - **Mobile First**: Nút bấm to, dễ chạm, không tràn viền, giao diện thích ứng mọi kích thước màn hình.
    - **PWA Ready**: Hỗ trợ "Thêm vào màn hình chính" (Add to Home Screen) trên điện thoại iPhone & Android.

---

## 🚀 HƯỚNG DẪN DEPLOY LÊN INTERNET (HOÀN TOÀN MIỄN PHÍ)

Website được xây dựng theo kiến trúc SPA tĩnh (Single Page Application), toàn bộ dữ liệu và tiến độ học tập được lưu trữ an toàn trong `LocalStorage` của trình duyệt. Bạn có thể deploy lên bất kỳ nền tảng nào chỉ trong 2 phút!

### Cách 1: Deploy lên VERCEL (Khuyên dùng nhất ⭐)

#### Bước 1: Đưa mã nguồn lên GitHub
1. Mở terminal tại thư mục dự án:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - On Thi Cloud Computing"
   ```
2. Tạo một repository mới trên GitHub (ví dụ: `cloud-computing-quiz`).
3. Đẩy code lên GitHub:
   ```bash
   git remote add origin https://github.com/TÊN_GITHUB_CỦA_BẠN/cloud-computing-quiz.git
   git branch -M main
   git push -u origin main
   ```

#### Bước 2: Deploy trên Vercel
1. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
2. Nhấn nút **"Add New..."** -> chọn **"Project"**.
3. Chọn kho lưu trữ `cloud-computing-quiz` mà bạn vừa tải lên.
4. Cấu hình tự động của Vercel (giữ nguyên mặc định):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Nhấn **"Deploy"**.
6. Sau khoảng 30 giây, bạn sẽ nhận được đường link website chính thức dạng:
   👉 **`https://ten-du-an.vercel.app`**
   *Bạn có thể gửi link này cho bạn bè, mở trên điện thoại, máy tính để ôn thi mọi lúc mọi nơi!*

---

### Cách 2: Deploy kéo-thả lên NETLIFY (Không cần GitHub)

1. Chạy lệnh build trên máy tính của bạn:
   ```bash
   npm run build
   ```
   Lệnh này sẽ tạo ra một thư mục tên là `dist/`.
2. Truy cập [app.netlify.com/drop](https://app.netlify.com/drop).
3. Kéo và thả thư mục `dist/` vào khung của trang web Netlify.
4. Netlify sẽ ngay lập tức tạo đường link trực tuyến cho bạn dạng:
   👉 **`https://ten-web.netlify.app`**

---

## 💻 HƯỚNG DẪN CHẠY VÀ PHÁT TRIỂN TẠI MÁY (LOCAL)

Nếu muốn chạy thử nghiệm trên máy tính của bạn:

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Khởi chạy máy chủ phát triển (Dev server)
npm run dev

# 3. Mở trình duyệt tại:
http://localhost:3000

# 4. Đóng gói bản hoàn chỉnh để deploy
npm run build
```

---

## 📝 ĐỊNH DẠNG FILE NGÂN HÀNG CÂU HỎI (.TXT)

Hệ thống có bộ phân tích thông minh cho phép bạn nạp thêm câu hỏi bất kỳ lúc nào tại mục **"Ngân hàng đề"** (`Admin`). File `.txt` của bạn chỉ cần tuân theo định dạng sau:

```text
Câu 188: Storage vMotion trong vSphere để làm gì?
A. Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi.
B. Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime.
*C. Di chuyển động các máy ảo sang các phân vùng storage khác mà không có downtime.
D. Di chuyển nhanh chóng các máy ảo sang một hệ thống khác khi tắt máy.

Câu 189: Đâu không phải là lợi ích khi triển khai đám mây lai?
A. Tăng khả năng mở rộng mà không cần nâng cấp cơ sở hạ tầng.
*B. Tăng tính an ninh, bảo mật tuyệt đối cho đám mây riêng.
C. Hỗ trợ khả năng kiểm soát dữ liệu đa dạng, tăng tốc độ truy cập giữa hệ thống và các ứng dụng.
D. Hỗ trợ xử lý cao điểm - nhiều thời điểm khi khả năng xử lý của đám mây nội bộ không thể đáp ứng được nhu cầu trong doanh nghiệp.
```

- **Quy tắc**: Đặt dấu `*` ngay trước chữ cái của đáp án đúng (ví dụ: `*C.`, `*B.`, `*A.`, `*D.`).
- Hệ thống sẽ tự động nhận diện và gán `correctAnswer` (0=A, 1=B, 2=C, 3=D).

---

## 📁 CẤU TRÚC DỰ ÁN

```text
cloud-quiz-app/
├── public/
│   ├── favicon.svg             # Icon website
│   └── manifest.json           # Cấu hình PWA (cài vào điện thoại)
├── src/
│   ├── components/
│   │   ├── ConfirmationModal.jsx       # Hộp thoại xác nhận nộp bài/xóa dữ liệu
│   │   ├── Footer.jsx                  # Chân trang hiện đại
│   │   ├── Navbar.jsx                  # Thanh điều hướng đa nhiệm & Dark mode
│   │   ├── QuestionCard.jsx            # Thẻ hiển thị câu hỏi & đáp án
│   │   ├── QuestionNavigationDrawer.jsx # Bảng số câu hỏi nhảy nhanh
│   │   └── StatsCard.jsx               # Thẻ thống kê số liệu
│   ├── data/
│   │   └── questions.js        # Ngân hàng 42 câu hỏi Cloud Computing chuẩn
│   ├── pages/
│   │   ├── AdminPage.jsx       # Trang quản trị, Import TXT & Export JSON
│   │   ├── BookmarksPage.jsx   # Trang câu hỏi đã đánh dấu
│   │   ├── ExamConfigPage.jsx  # Trang cấu hình đề thi (số câu, thời gian)
│   │   ├── ExamPage.jsx        # Giao diện làm bài thi bấm giờ
│   │   ├── ExamResultPage.jsx  # Giao diện xem điểm & giải thích
│   │   ├── HistoryPage.jsx     # Lịch sử các lần thi trước
│   │   ├── HomePage.jsx        # Trang chủ & bảng điều khiển tiến độ
│   │   ├── PracticePage.jsx    # Chế độ ôn tập từng câu
│   │   ├── SearchPage.jsx      # Tra cứu từ khóa & lọc câu hỏi
│   │   └── WrongQuestionsPage.jsx # Trang ôn tập riêng các câu sai
│   ├── utils/
│   │   ├── parser.js           # Bộ bóc tách và phân tích file TXT
│   │   ├── sound.js            # Hiệu ứng âm thanh bằng Web Audio API
│   │   └── storage.js          # Quản lý lưu trữ LocalStorage
│   ├── App.jsx                 # Điều phối state và định tuyến chính
│   ├── index.css               # Phong cách Tailwind CSS & hiệu ứng
│   └── main.jsx                # Điểm khởi chạy React
├── index.html                  # Thẻ SEO, Title, Meta Open Graph
├── package.json                # Danh sách thư viện và scripts
├── tailwind.config.js          # Cấu hình bảng màu & kiểu dáng giao diện
├── vite.config.js              # Cấu hình bộ biên dịch Vite
└── README.md                   # Hướng dẫn chi tiết
```

---

## 💡 CÁCH SỬ DỤNG TRÊN ĐIỆN THOẠI NHƯ MỘT ỨNG DỤNG (PWA)

1. Mở đường link website trên trình duyệt Safari (iOS) hoặc Chrome (Android).
2. **Trên iPhone**: Bấm nút **Chia sẻ** (biểu tượng hình vuông có mũi tên lên) -> Chọn **"Thêm vào Màn hình chính"** (*Add to Home Screen*).
3. **Trên Android**: Bấm vào biểu tượng 3 chấm ở góc trên bên phải -> Chọn **"Thêm vào Màn hình chính"** hoặc **"Cài đặt ứng dụng"**.
4. Website sẽ xuất hiện như một ứng dụng độc lập trên điện thoại với icon đám mây, mở toàn màn hình không bị thanh địa chỉ làm phiền!
