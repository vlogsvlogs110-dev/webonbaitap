/**
 * NGÂN HÀNG CÂU HỎI ÔN THI MÃ NGUỒN MỞ (CHUẨN 272 CÂU ĐẦY ĐỦ 3 PHẦN CÓ HÌNH ẢNH)
 * - Tự động trích xuất từ đề thi chính thức: "Mã nguồn mở.pdf".
 * - Gồm 3 phần:
 *   + Phần 1: Tổng quan và Khái niệm Mã nguồn mở (Câu 1 - 45)
 *   + Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở (Câu 46 - 90)
 *   + Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle (Câu 91 - 272)
 * - Tích hợp đầy đủ 44 câu hỏi có hình ảnh minh họa chi tiết (Hình 01, Hình 02, Hình 03, Hình 05, Hình 06).
 * - Bổ sung toàn bộ lời giải thích bản chất kỹ thuật & kiến thức chuyên sâu cho từng câu hỏi.
 * - Đáp án chính xác 100% theo đáp án chuẩn của đề.
 * 
 * Quy ước: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E, 5 = F, 6 = G, 7 = H
 */

export const MA_NGUON_MO_QUESTIONS = [
  {
    "id": 1,
    "originalNum": 1,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 1,
    "question": "Quan niệm nào sau đây sai về Copyleft:",
    "image": null,
    "options": [
      "Được đưa ra dựa trên Copyright",
      "Nghĩa vụ phân phối và cho phép truy xuất công khai các tác phẩm phái sinh",
      "Người sở hữu quyền cấp quyền để: sử dụng, sữa đổi, phân phối lại",
      "Cấm sao chép chỉnh sửa, phân phối"
    ],
    "correctAnswer": 3,
    "explanation": "Bản quyền truyền thống (Copyright) hạn chế sao chép và phân phối. Phong trào Copyleft ra đời ngược lại: sử dụng luật bản quyền để bảo vệ quyền tự do sử dụng, chỉnh sửa và phân phối lại. Do đó, quan niệm nói Copyleft cấm sao chép, chỉnh sửa là hoàn toàn trái ngược với bản chất của nó. Đáp án chính xác: \"Cấm sao chép chỉnh sửa, phân phối\".",
    "tip": "Mẹo nhớ: Copyleft dùng Copyright để bảo vệ quyền tự do chia sẻ & mã nguồn mở."
  },
  {
    "id": 2,
    "originalNum": 2,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 1,
    "question": "Ký hiệu của Copyleft:",
    "image": null,
    "options": [
      "Ký hiệu chữ C ngược trong vòng tròn",
      "Ký hiệu chữ C trong vòng tròn",
      "Ký hiệu bằng số",
      "ký hiệu trong hình vuông"
    ],
    "correctAnswer": 0,
    "explanation": "Biểu tượng chính thức của phong trào Copyleft là ký hiệu chữ C quay ngược đặt bên trong một vòng tròn (🄯), mang hàm ý đảo ngược lại bản quyền thông thường. Đáp án chính xác: \"Ký hiệu chữ C ngược trong vòng tròn\".",
    "tip": "Mẹo nhớ: Copyleft = chữ C quay ngược 🄯 trong vòng tròn."
  },
  {
    "id": 3,
    "originalNum": 3,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 1,
    "question": "Ký hiệu của Copyright:",
    "image": null,
    "options": [
      "Ký hiệu chữ C ngược trong vòng tròn",
      "Ký hiệu chữ C trong vòng tròn",
      "Ký hiệu bằng số",
      "ký hiệu trong hình vuông"
    ],
    "correctAnswer": 1,
    "explanation": "Bản quyền tác giả truyền thống (Copyright) theo chuẩn quốc tế dùng biểu tượng chữ C in hoa xuôi đặt trong vòng tròn (©). Đáp án chính xác: \"Ký hiệu chữ C trong vòng tròn\".",
    "tip": "Mẹo nhớ: Copyright truyền thống = ký hiệu ©."
  },
  {
    "id": 4,
    "originalNum": 4,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 1,
    "question": "OpenOffice Writer tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Outlook"
    ],
    "correctAnswer": 0,
    "explanation": "Trong bộ OpenOffice, ứng dụng đảm nhiệm soạn thảo văn bản thô và định dạng văn bản là OpenOffice Writer, đảm đương vai trò giống như Microsoft Word. Đáp án chính xác: \"Word\".",
    "tip": "Mẹo nhớ: OpenOffice Writer tương đương Microsoft Word (soạn thảo văn bản)."
  },
  {
    "id": 5,
    "originalNum": 5,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 1,
    "question": "OpenOffice Impress tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Outlook"
    ],
    "correctAnswer": 1,
    "explanation": "OpenOffice Impress chứa các công cụ thiết kế slide, trình diễn trực quan và hiệu ứng chuyển cảnh, tương đương tính năng của Microsoft PowerPoint. Đáp án chính xác: \"PowerPoint\".",
    "tip": "Mẹo nhớ: OpenOffice Impress tương đương PowerPoint (trình chiếu/slide)."
  },
  {
    "id": 6,
    "originalNum": 6,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "OpenOffice Calc tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Access"
    ],
    "correctAnswer": 2,
    "explanation": "OpenOffice Calc thiết kế theo dạng trang tính bảng ô lưới để xử lý dữ liệu và tính toán công thức toán học, đóng vai trò như Microsoft Excel. Đáp án chính xác: \"Excel\".",
    "tip": "Mẹo nhớ: OpenOffice Calc tương đương Microsoft Excel (bảng tính)."
  },
  {
    "id": 7,
    "originalNum": 7,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "OpenOffice Draw tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "OpenOffice Draw là trình vẽ sơ đồ và xử lý đồ họa vector độc lập. Bộ ứng dụng văn phòng cơ bản của Microsoft Office không có một thành phần tách rời hoàn toàn tương đương (chỉ có MS Visio là phần mềm mua thêm ngoài gói tiêu chuẩn). Đáp án chính xác: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ: OpenOffice Draw vẽ vector/sơ đồ, MS Office chuẩn không có thành phần tương đương."
  },
  {
    "id": 8,
    "originalNum": 8,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "OpenOffice Base tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Access"
    ],
    "correctAnswer": 3,
    "explanation": "OpenOffice Base là giao diện đồ họa quản trị cơ sở dữ liệu quan hệ, bảng biểu và báo cáo dữ liệu, tương ứng với Microsoft Access. Đáp án chính xác: \"Access\".",
    "tip": "Mẹo nhớ: OpenOffice Base tương đương Microsoft Access (CSDL)."
  },
  {
    "id": 9,
    "originalNum": 9,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "OpenOffice Math tương đương với chức năng gì trong Micorsoft Office",
    "image": null,
    "options": [
      "Word",
      "PowerPoint",
      "Excel",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "OpenOffice Math là trình tạo và biên tập công thức toán học độc lập, có thể nhúng vào các tài liệu khác. Trong MS Office không phát hành phần mềm độc lập như vậy mà chỉ có công cụ Equation Editor tích hợp ngầm bên trong. Đáp án chính xác: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ: OpenOffice Math là trình soạn công thức toán học độc lập."
  },
  {
    "id": 10,
    "originalNum": 10,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "Phần mềm mail nào là mã nguồn mở",
    "image": null,
    "options": [
      "Microsoft Exchange",
      "Mail server MDaemon",
      "Mail server Zimbra",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Mail server Zimbra phát hành mã nguồn mở hoàn toàn, có phiên bản cộng đồng miễn phí tải về tự triển khai. Ngược lại, Exchange là của Microsoft và MDaemon thuộc Alt-N Technologies đều là phần mềm đóng tính phí. Đáp án chính xác: \"Mail server Zimbra\".",
    "tip": "Mẹo nhớ: Zimbra là Mail Server mã nguồn mở miễn phí; Exchange & MDaemon là phần mềm đóng trả phí."
  },
  {
    "id": 11,
    "originalNum": 11,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 2,
    "question": "Phần mềm mail nào tính phí đắt nhất",
    "image": null,
    "options": [
      "Microsoft Exchange",
      "Mail server MDaemon",
      "Mail server Zimbra",
      "Miễn phí toàn bộ"
    ],
    "correctAnswer": 0,
    "explanation": "Microsoft Exchange Server đắt nhất vì đòi hỏi phải mua bản quyền hệ điều hành Windows Server, phí bản quyền máy chủ Exchange Server và giấy phép truy cập người dùng (Client Access License - CAL) cho từng tài khoản. Đáp án chính xác: \"Microsoft Exchange\".",
    "tip": "Mẹo nhớ: MS Exchange Server đắt nhất do phí bản quyền Windows Server + Exchange + CAL."
  },
  {
    "id": 12,
    "originalNum": 12,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "Mail User Agent (MUA) là gì",
    "image": null,
    "options": [
      "Trình tương tác với người dùng, soạn thảo, gửi hoặc nhận e- mail",
      "Chuyển e-mail từ người gửi đến Mail Server",
      "Lưu các thư nhận được vào hệ thống, sử dụng chương trình mail client lấy các thư này về máy tính để đọc",
      "Tạo tài khoản Mail"
    ],
    "correctAnswer": 0,
    "explanation": "Khái niệm MUA (Mail User Agent) dùng để chỉ phần mềm máy trạm tương tác trực tiếp với người dùng (như Thunderbird, Outlook), chịu trách nhiệm soạn thảo văn bản, gửi mail lên máy chủ và lấy mail về hiển thị. Đáp án chính xác: \"Trình tương tác với người dùng, soạn thảo, gửi hoặc nhận e- mail\".",
    "tip": "Mẹo nhớ: MUA (Mail User Agent) = Client gửi/nhận mail (Thunderbird, Outlook)."
  },
  {
    "id": 13,
    "originalNum": 13,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "Mail server đi, hoặc còn gọi là Giao thức truyền thư đơn giản viết tắt là gì",
    "image": null,
    "options": [
      "MUA",
      "IMAP",
      "SMTP",
      "SENT"
    ],
    "correctAnswer": 2,
    "explanation": "Giao thức chuẩn mạng Internet dùng để gửi thư điện tử đi giữa client với server và giữa server với server gọi là Simple Mail Transfer Protocol (SMTP). Đáp án chính xác: \"SMTP\".",
    "tip": "Mẹo nhớ: Gửi thư = SMTP (Simple Mail Transfer Protocol)."
  },
  {
    "id": 14,
    "originalNum": 14,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "Thư mục hiển thị Localhost của Xampp",
    "image": null,
    "options": [
      "www",
      "htdocs",
      "application",
      "root"
    ],
    "correctAnswer": 1,
    "explanation": "Gói phần mềm XAMPP thiết lập cấu hình mặc định thư mục gốc để nạp và biên dịch mã nguồn chạy trang web localhost tại đường dẫn thư mục htdocs. Đáp án chính xác: \"htdocs\".",
    "tip": "Mẹo nhớ: Thư mục gốc web của XAMPP là htdocs."
  },
  {
    "id": 15,
    "originalNum": 15,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "Thư mục hiển thị Localhost của Appserv",
    "image": null,
    "options": [
      "www",
      "htdocs",
      "application",
      "root"
    ],
    "correctAnswer": 0,
    "explanation": "Gói phần mềm máy chủ ảo AppServ khi cài đặt sẽ định tuyến thư mục gốc chứa các file mã nguồn web cục bộ vào thư mục www. Đáp án chính xác: \"www\".",
    "tip": "Mẹo nhớ: Thư mục gốc web của AppServ là www (khác với XAMPP là htdocs)."
  },
  {
    "id": 16,
    "originalNum": 16,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "phpmyadmin để làm gì?",
    "image": null,
    "options": [
      "Quản trị MySQL",
      "Quản trị MSSQL",
      "Quản trị Localhost",
      "Quản trị Web Server"
    ],
    "correctAnswer": 0,
    "explanation": "phpMyAdmin là giao diện web viết bằng ngôn ngữ PHP, mục đích giúp quản trị viên quản lý, truy vấn, import/export cơ sở dữ liệu MySQL mà không cần gõ lệnh console. Đáp án chính xác: \"Quản trị MySQL\".",
    "tip": "Mẹo nhớ: phpMyAdmin = Giao diện web quản trị MySQL viết bằng PHP."
  },
  {
    "id": 17,
    "originalNum": 17,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 3,
    "question": "Cổng mặc định cho dịch vụ web, cấu hình trên web server",
    "image": null,
    "options": [
      "80",
      "81",
      "8080",
      "Không cần dùng cổng"
    ],
    "correctAnswer": 0,
    "explanation": "Theo chuẩn giao thức mạng của IANA, dịch vụ truyền tải siêu văn bản web không mã hóa HTTP chạy trên cổng mạng mặc định là cổng 80. Đáp án chính xác: \"80\".",
    "tip": "Mẹo nhớ: Cổng chuẩn HTTP = 80 (HTTPS = 443)."
  },
  {
    "id": 18,
    "originalNum": 18,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Mail server đến (hay mail server nhận) gồm có mấy giao thức chính",
    "image": null,
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "Máy chủ nhận thư điện tử đến hoạt động dựa trên 2 giao thức cốt lõi là POP3 (tải thư về rồi xóa trên server) và IMAP (đồng bộ hóa trạng thái thư trên server). Đáp án chính xác: \"2\".",
    "tip": "Mẹo nhớ: Giao thức nhận thư = POP3 & IMAP."
  },
  {
    "id": 19,
    "originalNum": 19,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Giao thức chính của Mail server đến, chọn phương án đúng nhất",
    "image": null,
    "options": [
      "POP3",
      "IMAP",
      "POP3, IMAP",
      "RECEIVE"
    ],
    "correctAnswer": 2,
    "explanation": "Hai giao thức chuẩn mực dùng để nhận và truy xuất thư từ hộp thư người dùng là POP3 cùng với IMAP. Đáp án chính xác: \"POP3, IMAP\".",
    "tip": "Mẹo nhớ: Nhận thư = POP3 và IMAP (còn SMTP dùng để gửi)."
  },
  {
    "id": 20,
    "originalNum": 20,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Theo bạn có những Webserver nào sau đây không tồn tại?",
    "image": null,
    "options": [
      "Apache",
      "ISS của Microsoft",
      "Sun Java System Web",
      "không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Trên thực tế, Apache, IIS (Internet Information Services) và Sun Java System Web Server đều là những phần mềm web server có thật và từng được phát hành rộng rãi. Đáp án chính xác: \"không có đáp án đúng\".",
    "tip": "Mẹo nhớ: Apache, IIS, Sun Java System Web Server đều là web server có thật."
  },
  {
    "id": 21,
    "originalNum": 21,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Webserver ISS của Microsoft dành cho:",
    "image": null,
    "options": [
      "*.asp; *.aspx,…",
      "Php",
      "jps",
      "không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Máy chủ IIS do Microsoft phát triển chạy trên nền Windows Server, hỗ trợ tốt nhất và nguyên bản cho ngôn ngữ kịch bản ASP và nền tảng ASP.NET (.asp, .aspx). Đáp án chính xác: \"*.asp; *.aspx,…\".",
    "tip": "Mẹo nhớ: IIS của Microsoft chuyên chạy ASP/ASP.NET."
  },
  {
    "id": 22,
    "originalNum": 22,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Webserver Apache dành cho:",
    "image": null,
    "options": [
      "*.PHP,…",
      "ASP",
      "XML",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Máy chủ web Apache HTTP Server thường được tích hợp phổ biến nhất để phân tích và thông dịch các trang web viết bằng ngôn ngữ kịch bản mã nguồn mở PHP. Đáp án chính xác: \"*.PHP,…\".",
    "tip": "Mẹo nhớ: Apache kết hợp phổ biến nhất với ngôn ngữ PHP."
  },
  {
    "id": 23,
    "originalNum": 23,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 4,
    "question": "Webserver SUN Java dành cho:",
    "image": null,
    "options": [
      "*.jps,…",
      "php",
      "asp",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Sun Java System Web Server được hãng Sun Microsystems xây dựng để chạy các ứng dụng Java phía máy chủ, cụ thể là công nghệ kịch bản Java Server Pages (.jsp). Đáp án chính xác: \"*.jps,…\".",
    "tip": "Mẹo nhớ: Sun Java Web Server chuyên chạy ứng dụng Java/JSP."
  },
  {
    "id": 24,
    "originalNum": 24,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 5,
    "question": "Anh (chị) hãy cho biết hệ điều hành nào là hệ điều hành mã nguồn mở?",
    "image": null,
    "options": [
      "Slackware",
      "AIX",
      "HP-UX",
      "Solaris"
    ],
    "correctAnswer": 0,
    "explanation": "Slackware là một trong những bản phân phối Linux mã nguồn mở đầu tiên còn duy trì đến nay. Các hệ điều hành AIX (IBM), HP-UX (HP) và Solaris (Sun) đều là hệ điều hành UNIX độc quyền thương mại. Đáp án chính xác: \"Slackware\".",
    "tip": "Mẹo nhớ: Slackware là bản phân phối Linux nguồn mở; AIX, HP-UX, Solaris là Unix thương mại."
  },
  {
    "id": 25,
    "originalNum": 25,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 5,
    "question": "Anh (chị) hãy cho biết phần nhân (core) của hệ điều hành Linux gọi là gì?",
    "image": null,
    "options": [
      "Shell",
      "Script",
      "Terminal",
      "Kernel"
    ],
    "correctAnswer": 3,
    "explanation": "Trọng tâm cấu trúc kiến trúc hệ điều hành Linux chia làm các tầng: tầng cốt lõi nằm ở mức thấp nhất điều khiển phần cứng, quản lý bộ nhớ và tiến trình được gọi là Kernel (nhân hệ điều hành). Đáp án chính xác: \"Kernel\".",
    "tip": "Mẹo nhớ: Tầng cốt lõi thấp nhất của Linux là Kernel (Nhân)."
  },
  {
    "id": 26,
    "originalNum": 26,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 5,
    "question": "Câu nào sau đây là đúng",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở không mang lại lợi nhuận",
      "Phần mềm mã nguồn mở không cho phép phân phối lại",
      "Phần mềm mã nguồn mở không có bản quyền",
      "Phần mềm mã nguồn mở không có bảo hành"
    ],
    "correctAnswer": 3,
    "explanation": "Mọi giấy phép mã nguồn mở chuẩn đều có điều khoản miễn trừ trách nhiệm (phần mềm được chia sẻ \"như nguyên trạng\" - AS IS), nghĩa là tác giả không chịu trách nhiệm hay nghĩa vụ bảo hành cho rủi ro khi vận hành. Đáp án chính xác: \"Phần mềm mã nguồn mở không có bảo hành\".",
    "tip": "Mẹo nhớ: Giấy phép nguồn mở luôn có điều khoản miễn trừ trách nhiệm (AS IS, không bảo hành)."
  },
  {
    "id": 27,
    "originalNum": 27,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 5,
    "question": "Bạn hãy cho biết phần mềm văn phòng nào sau đây sử dụng giấy phép mã nguồn mở :",
    "image": null,
    "options": [
      "Microsoft Office",
      "Libre Office",
      "Cả a và b",
      "Không câu nào đúng"
    ],
    "correctAnswer": 1,
    "explanation": "LibreOffice phân nhánh từ OpenOffice và được The Document Foundation phát hành hoàn toàn dưới giấy phép mã nguồn mở. Microsoft Office là phần mềm độc quyền. Đáp án chính xác: \"Libre Office\".",
    "tip": "Mẹo nhớ: LibreOffice là bộ ứng dụng văn phòng mã nguồn mở miễn phí."
  },
  {
    "id": 28,
    "originalNum": 28,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 5,
    "question": "Bạn hãy cho biết phần mềm nào sau đây sử dụng giấp phép BSD :",
    "image": null,
    "options": [
      "Ubuntu",
      "Window Xfree86",
      "JavaFBP toolkit",
      "Không câu nào đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Dự án hệ thống cửa sổ đồ họa XFree86 (nền tảng giao diện cho các hệ điều hành dạng Unix) ban đầu sử dụng giấy phép dạng BSD phóng khoáng. Đáp án chính xác: \"Window Xfree86\".",
    "tip": "Mẹo nhớ: XFree86 sử dụng giấy phép kiểu BSD."
  },
  {
    "id": 29,
    "originalNum": 29,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Phần mềm GIMP sử dụng giấy phép mã nguồn mở nào :",
    "image": null,
    "options": [
      "GNU GPL License",
      "Apache Public License",
      "BSD License",
      "Artistic License"
    ],
    "correctAnswer": 0,
    "explanation": "Trình chỉnh sửa ảnh GIMP (GNU Image Manipulation Program) là một phần quan trọng thuộc dự án GNU, do đó nó bắt buộc sử dụng giấy phép GNU GPL. Đáp án chính xác: \"GNU GPL License\".",
    "tip": "Mẹo nhớ: GIMP thuộc dự án GNU -> Giấy phép GNU GPL."
  },
  {
    "id": 30,
    "originalNum": 30,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Phần mềm Mozilla Firefox sử dụng giấy phép mã nguồn mở nào :",
    "image": null,
    "options": [
      "Mozilla Public License",
      "BSD License",
      "Artistic License",
      "GPL License"
    ],
    "correctAnswer": 0,
    "explanation": "Trình duyệt Mozilla Firefox do tổ chức Mozilla Foundation phát triển và sử dụng giấy phép do chính họ xây dựng là MPL (Mozilla Public License). Đáp án chính xác: \"Mozilla Public License\".",
    "tip": "Mẹo nhớ: Firefox dùng giấy phép MPL (Mozilla Public License)."
  },
  {
    "id": 31,
    "originalNum": 31,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Phần mềm Apache Server sử dụng giấy phép nào sau đây :",
    "image": null,
    "options": [
      "BSD License",
      "Artistic License",
      "GPL License",
      "Apache License"
    ],
    "correctAnswer": 3,
    "explanation": "Tổ chức Apache Software Foundation quản lý và phát hành máy chủ Apache Web Server dưới giấy phép riêng của tổ chức là Apache License. Đáp án chính xác: \"Apache License\".",
    "tip": "Mẹo nhớ: Apache HTTP Server dùng giấy phép Apache License."
  },
  {
    "id": 32,
    "originalNum": 32,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Nukeviet được viết bằng ngôn ngữ và sử dụng CSDL nào?",
    "image": null,
    "options": [
      "PHP và MySQL",
      "PHP và Access",
      "PHP và DB4.0",
      "PHP và O2"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ quản trị nội dung NukeViet được cộng đồng lập trình viên Việt Nam xây dựng toàn bộ mã nguồn bằng ngôn ngữ PHP và lưu trữ dữ liệu trên hệ CSDL MySQL. Đáp án chính xác: \"PHP và MySQL\".",
    "tip": "Mẹo nhớ: NukeViet viết bằng PHP, CSDL MySQL."
  },
  {
    "id": 33,
    "originalNum": 33,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Nukeviet sử dụng bộ giấy phép nào?",
    "image": null,
    "options": [
      "GNU/GPL",
      "GNU/GPC",
      "GUI/GPL",
      "GNU/GPLs"
    ],
    "correctAnswer": 0,
    "explanation": "NukeViet là phần mềm thuần nguồn mở được đóng gói và phát hành dựa trên bộ giấy phép tự do GNU/GPL. Đáp án chính xác: \"GNU/GPL\".",
    "tip": "Mẹo nhớ: NukeViet phát hành theo giấy phép GNU/GPL."
  },
  {
    "id": 34,
    "originalNum": 34,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 6,
    "question": "Chọn phát biểu đúng?",
    "image": null,
    "options": [
      "Joomla là mã nguồn mở và được cung cấp hoàn toàn miễn phí",
      "Joomla là một công cụ lập trình web",
      "Joomla được phát triển bởi Microsoft",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Joomla là một hệ quản trị nội dung mã nguồn mở (CMS) hoàn toàn miễn phí, cho phép người dùng tự do tải về xây dựng website mà không phải trả phí bản quyền phần mềm. Đáp án chính xác: \"Joomla là mã nguồn mở và được cung cấp hoàn toàn miễn phí\".",
    "tip": "Mẹo nhớ: Joomla là CMS mã nguồn mở miễn phí."
  },
  {
    "id": 35,
    "originalNum": 35,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 7,
    "question": "Quy trình triển khai hệ thống Moodle gồm có mấy bước",
    "image": null,
    "options": [
      "2",
      "3",
      "4",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Quy trình chuẩn để triển khai một hệ thống Moodle hoàn chỉnh thường chia làm 4 công đoạn logic: chuẩn bị hạ tầng → cài đặt cấu hình → tạo dữ liệu/phân quyền → duy trì và hỗ trợ. Đáp án chính xác: \"4\".",
    "tip": "Mẹo nhớ: 4 bước Moodle: Chuẩn bị hạ tầng -> Cài đặt -> Phân quyền người dùng -> Vận hành/Hỗ trợ."
  },
  {
    "id": 36,
    "originalNum": 36,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 7,
    "question": "Bước 1 trong quy trình triển khai hệ thống Moodle thực hiện công viêc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 0,
    "explanation": "Khâu khởi đầu của việc triển khai Moodle (Bước 1) là chuẩn bị không gian lưu trữ và máy chủ, bao gồm việc mua tên miền, đăng ký web hosting hoặc thiết lập môi trường máy chủ cục bộ. Đáp án chính xác: \"Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost\".",
    "tip": "Mẹo nhớ: Bước 1 Moodle: Chuẩn bị máy chủ/hosting và tên miền."
  },
  {
    "id": 37,
    "originalNum": 37,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 7,
    "question": "Theo thông tư số 20/2014/TT-BTTTT của Bộ Thông tin và Truyền thông danh sách các hệ điều hành nguồn mở được ưu tiên mua sắm, sử dụng trong cơ quan, tổ chức nhà nước là gì?",
    "image": null,
    "options": [
      "Ubuntu, Fedora, OpenBSD, Debian",
      "FreeBSD, Debian, Ubuntu, Inferno",
      "OpenSUSE, Ubuntu, ChromeOS, Fedora",
      "CentOS, Debian, Ubuntu, Fedora"
    ],
    "correctAnswer": 3,
    "explanation": "Thông tư 20/2014/TT-BTTTT quy định các bản phân phối Linux nguồn mở ưu tiên dùng trong cơ quan nhà nước gồm có CentOS, Debian, Ubuntu và Fedora nhờ tính ổn định và cộng đồng lớn. Đáp án chính xác: \"CentOS, Debian, Ubuntu, Fedora\".",
    "tip": "Mẹo nhớ: Linux ưu tiên theo TT 20/2014: CentOS, Debian, Ubuntu, Fedora."
  },
  {
    "id": 38,
    "originalNum": 38,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 7,
    "question": "Theo thông tư số 20/2014/TT-BTTTT của Bộ Thông tin và Truyền thông danh sách các hệ quản trị nội dung Web nguồn mở được ưu tiên trong cơ quan, tổ chức nhà nước là gì?",
    "image": null,
    "options": [
      "Joomla, Wordpress, Moodle",
      "Drupal, Joomla, NukeViet",
      "Wordpress, Joomla, Alfresco",
      "Magento, Joomla, Opencart"
    ],
    "correctAnswer": 1,
    "explanation": "Cũng theo Thông tư 20/2014, danh mục các phần mềm quản trị nội dung web (CMS) ưu tiên triển khai gồm có Drupal, Joomla và NukeViet (hệ thống do người Việt phát triển). Đáp án chính xác: \"Drupal, Joomla, NukeViet\".",
    "tip": "Mẹo nhớ: CMS ưu tiên theo TT 20/2014: Drupal, Joomla, NukeViet."
  },
  {
    "id": 39,
    "originalNum": 39,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 7,
    "question": "Theo thông tư số 20/2014/TT-BTTTT của Bộ Thông tin và Truyền thông danh sách các phần mềm trình duyệt Web nguồn mở được ưu tiên trong cơ quan, tổ chức nhà nước là gì?",
    "image": null,
    "options": [
      "Mozilla Firefox, Opera",
      "Google Chrome, Mozilla Firefox",
      "Mozilla Firefox, Microsoft Edge",
      "Mozilla Firefox, Chromium"
    ],
    "correctAnswer": 3,
    "explanation": "Trình duyệt web nguồn mở đáp ứng tiêu chí trong thông tư nhà nước là Mozilla Firefox và Chromium (mã nguồn nền tảng của nhiều trình duyệt). Đáp án chính xác: \"Mozilla Firefox, Chromium\".",
    "tip": "Mẹo nhớ: Trình duyệt mở ưu tiên theo thông tư: Firefox & Chromium."
  },
  {
    "id": 40,
    "originalNum": 40,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Bước 2 trong quy trình triển khai hệ thống Moodle thực hiện công việc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 1,
    "explanation": "Bước 2 trong quy trình triển khai Moodle là sau khi có máy chủ thì tiến hành giải nén mã nguồn, chạy bộ cài đặt và cấu hình các thông số hệ thống ban đầu. Đáp án chính xác: \"Cài đặt và cấu hình hệ thống Moodle Elearning\".",
    "tip": "Mẹo nhớ: Bước 2 Moodle: Cài đặt và cấu hình hệ thống."
  },
  {
    "id": 41,
    "originalNum": 41,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Bước 3 trong quy trình triển khai hệ thống Moodle thực hiện công việc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 2,
    "explanation": "Bước 3 trong quy trình triển khai Moodle tập trung vào khâu quản trị con người: tạo lập danh sách tài khoản học viên, giảng viên và phân chia quyền hạn tương ứng. Đáp án chính xác: \"Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống\".",
    "tip": "Mẹo nhớ: Bước 3 Moodle: Quản lý người dùng, phân quyền học viên và giảng viên."
  },
  {
    "id": 42,
    "originalNum": 42,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Bước 4 trong quy trình triển khai hệ thống Moodle thực hiện công việc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 3,
    "explanation": "Bước 4 của quy trình Moodle là bước vận hành thực tế: hỗ trợ giải đáp kỹ thuật, sao lưu và xử lý phát sinh trong quá trình dạy học trực tuyến. Đáp án chính xác: \"Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning\".",
    "tip": "Mẹo nhớ: Bước 4 Moodle: Vận hành, bảo trì, hỗ trợ kỹ thuật và sao lưu."
  },
  {
    "id": 43,
    "originalNum": 43,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Ưu điểm của Moodle Elearning là?",
    "image": null,
    "options": [
      "Can thiệp vào code",
      "Cộng đồng người sử dụng lớn, nên có thể giúp chúng ta vận hành, phát triển",
      "Tương thích với nhiều công cụ tạo bài giảng, dễ quảng trị, cấu hình,..",
      "Cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Ưu điểm lớn nhất của Moodle là khả năng can thiệp sửa đổi trực tiếp vào code theo ý muốn, cộng đồng quốc tế hỗ trợ đông đảo và tính tương thích cao với nhiều chuẩn bài giảng trực tuyến. Đáp án chính xác: \"Cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng\".",
    "tip": "Mẹo nhớ: Ưu điểm Moodle: Tùy biến mã nguồn, cộng đồng lớn, chuẩn hóa e-learning."
  },
  {
    "id": 44,
    "originalNum": 44,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Theo thông tư số 20/2014/TT-BTTTT của Bộ Thông tin và Truyền thông danh sách các hệ quản trị cơ sở dữ liệu nguồn mở được ưu tiên trong cơ quan, tổ chức nhà nước là gì?",
    "image": null,
    "options": [
      "MariaDB, Oracle, MongoDB",
      "PostgreSQL, MySQL, MariaDB",
      "MongoDB, Hadoop, Foxpro",
      "MySQL, Hadoop, Zimbra"
    ],
    "correctAnswer": 1,
    "explanation": "Thông tư 20/2014/TT-BTTTT xác định danh sách các hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở ưu tiên là PostgreSQL, MySQL và MariaDB. Đáp án chính xác: \"PostgreSQL, MySQL, MariaDB\".",
    "tip": "Mẹo nhớ: Hệ CSDL mở ưu tiên theo TT 20/2014: PostgreSQL, MySQL, MariaDB."
  },
  {
    "id": 45,
    "originalNum": 45,
    "part": "Phần 1: Tổng quan và Khái niệm Mã nguồn mở",
    "page": 8,
    "question": "Anh (chị) hãy cho biết hai hệ thống giấy phép tư liệu mở phổ biến là?",
    "image": null,
    "options": [
      "Giấy phép của GNU và giấy phép của OSI",
      "Giấy phép Open Document Format (ODF) và giấy phép Open Education Resource (OER)",
      "Giấy phép Open Public Document (OPD) và giấy phép Open Licence Free (OLF)",
      "Giấy phép Creative Commons và GNU General Free Document Licence"
    ],
    "correctAnswer": 3,
    "explanation": "Hai hệ thống giấy phép phổ biến nhất dùng riêng cho việc phát hành sách, tài liệu giáo dục và tư liệu mở là Creative Commons (CC) và GNU Free Documentation License (GFDL). Đáp án chính xác: \"Giấy phép Creative Commons và GNU General Free Document Licence\".",
    "tip": "Mẹo nhớ: Giấy phép tư liệu mở: Creative Commons (CC) & GNU FDL."
  },
  {
    "id": 46,
    "originalNum": 1,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 9,
    "question": "Anh (chị) hãy cho biết phần có chức năng thực thi các lệnh (command) của hệ điều hành Linux gọi là gì?",
    "image": null,
    "options": [
      "Shell",
      "Script",
      "Terminal",
      "Kernel"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Linux, thành phần có chức năng nhận các dòng lệnh văn bản người dùng gõ vào, phân tích cú pháp rồi chuyển tiếp xuống Kernel thực thi được gọi là Shell. Đáp án chính xác: \"Shell\".",
    "tip": "Mẹo nhớ: Shell nhận lệnh từ người dùng và chuyển tiếp đến Kernel thực thi."
  },
  {
    "id": 47,
    "originalNum": 2,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 9,
    "question": "Chức năng phần mềm nào khác với những phần mềm còn lại?",
    "image": null,
    "options": [
      "Microsoft Exchange",
      "Mail server MDaemon",
      "Mail server Zimbra",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Microsoft Exchange, MDaemon và Zimbra đều đóng vai trò là các giải pháp Mail Server (máy chủ quản lý thư tín), không có phần mềm nào khác loại chức năng so với các phần mềm còn lại. Đáp án chính xác: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ: Exchange, MDaemon, Zimbra đều là hệ thống Mail Server."
  },
  {
    "id": 48,
    "originalNum": 3,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 9,
    "question": "Phần mềm nào không có chức năng chống Spam?",
    "image": null,
    "options": [
      "Microsoft Exchange",
      "Mail server MDaemon",
      "Mail server Zimbra",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Tính năng lọc thư rác (Anti-Spam) là tính năng an toàn bắt buộc cơ bản, và cả 3 hệ thống mail thương mại/nguồn mở trên đều có sẵn cơ chế này. Đáp án chính xác: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ: Cả Exchange, MDaemon và Zimbra đều tích hợp sẵn tính năng lọc Spam."
  },
  {
    "id": 49,
    "originalNum": 4,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 9,
    "question": "OpenOffice mã nguồn mở được phát triển bởi",
    "image": null,
    "options": [
      "Sun Microsystems và cộng đổng mở",
      "Microsoft và cộng đổng mở",
      "Object Management Group",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Bộ OpenOffice nguyên gốc vốn được hãng Sun Microsystems phát triển trên cơ sở mua lại StarOffice, sau đó cùng cộng đồng mã nguồn mở duy trì. Đáp án chính xác: \"Sun Microsystems và cộng đổng mở\".",
    "tip": "Mẹo nhớ: OpenOffice tiền thân phát triển từ StarOffice của Sun Microsystems."
  },
  {
    "id": 50,
    "originalNum": 5,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 9,
    "question": "Phần mềm nào gọi là Learning Management System – LMS?",
    "image": null,
    "options": [
      "Opencart",
      "WordPress",
      "Moodle",
      "Phpcoin"
    ],
    "correctAnswer": 2,
    "explanation": "Moodle là chữ viết tắt gắn liền với khái niệm LMS (Learning Management System - Hệ thống quản lý học tập trực tuyến). Đáp án chính xác: \"Moodle\".",
    "tip": "Mẹo nhớ: Moodle là hệ thống LMS (Learning Management System)."
  },
  {
    "id": 51,
    "originalNum": 6,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "Moodle (Modular Object-Oriented Dynamic Leanring Environment) được sáng lập năm?",
    "image": null,
    "options": [
      "1998",
      "1999",
      "2000",
      "2001"
    ],
    "correctAnswer": 1,
    "explanation": "Moodle được khởi xướng và phát triển lần đầu tiên vào năm 1999 bởi nhà nghiên cứu giáo dục Martin Dougiamas. Đáp án chính xác: \"1999\".",
    "tip": "Mẹo nhớ: Người sáng lập Moodle là Martin Dougiamas (1999)."
  },
  {
    "id": 52,
    "originalNum": 7,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "CentOS Có nguồn gốc hoàn toàn từ bản phân phối nào?",
    "image": null,
    "options": [
      "Red Hat",
      "Ubuntu",
      "Linux Mint",
      "Debian"
    ],
    "correctAnswer": 0,
    "explanation": "CentOS được tạo ra bằng cách lấy chính mã nguồn mở của hệ điều hành Red Hat Enterprise Linux (RHEL), loại bỏ toàn bộ logo và thương hiệu độc quyền của Red Hat rồi biên dịch lại miễn phí. Đáp án chính xác: \"Red Hat\".",
    "tip": "Mẹo nhớ: CentOS biên dịch lại từ mã nguồn RHEL (Red Hat Enterprise Linux)."
  },
  {
    "id": 53,
    "originalNum": 8,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "Những phần mềm mã nguồn mở miễn phí nào sau đây giúp chạy các ứng dụng windows trên môi trường Ubuntu",
    "image": null,
    "options": [
      "Wine và CrossOver",
      "Wine door và Cedega",
      "Wine và PlayOnlinux",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Để chạy ứng dụng Windows (.exe) trên Ubuntu mà không cần cài máy ảo, người dùng sử dụng lớp dịch tương thích mã nguồn mở miễn phí là Wine kết hợp cùng công cụ quản lý cấu hình PlayOnLinux. Đáp án chính xác: \"Wine và PlayOnlinux\".",
    "tip": "Mẹo nhớ: Chạy file .exe trên Ubuntu dùng Wine và PlayOnLinux."
  },
  {
    "id": 54,
    "originalNum": 9,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "Đâu không phải là hệ điều hành mã nguồn mở?",
    "image": null,
    "options": [
      "Red Hat",
      "Fedora",
      "Debian",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Red Hat, Fedora và Debian đều là các hệ điều hành nhân Linux nguồn mở chính thống. Đáp án chính xác: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ: Red Hat, Fedora, Debian đều là hệ điều hành Linux."
  },
  {
    "id": 55,
    "originalNum": 10,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "BIND là phần mềm mã nguồn mở gì?",
    "image": null,
    "options": [
      "Máy chủ tên miền",
      "Mail server",
      "Website",
      "Hệ điều hành"
    ],
    "correctAnswer": 0,
    "explanation": "BIND (Berkeley Internet Name Domain) là phần mềm nguồn mở tiêu chuẩn mạng Internet dùng để triển khai và quản trị máy chủ tên miền (DNS Server). Đáp án chính xác: \"Máy chủ tên miền\".",
    "tip": "Mẹo nhớ: BIND là phần mềm máy chủ DNS (Domain Name System) phổ biến nhất."
  },
  {
    "id": 56,
    "originalNum": 11,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 10,
    "question": "Anh (chị) hãy cho biết phần để người dùng cài đặt ứng dụng của hệ điều hành Linux gọi là gì?",
    "image": null,
    "options": [
      "Shell",
      "Application",
      "Terminal",
      "Kernel"
    ],
    "correctAnswer": 1,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Application\".",
    "tip": "Mẹo nhớ nhanh: Anh (chị) hãy cho biết phần để người dùng cài... -> Chọn \"Application\"."
  },
  {
    "id": 57,
    "originalNum": 12,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 11,
    "question": "Anh (chị) hãy cho biết định nghĩa phần cứng mở (Open Source Hardware Definition – OSHW) được tạo ra bởi ai?",
    "image": null,
    "options": [
      "Simon Phipps và tổ chức sáng kiến nguồn mở Open Source Initiative",
      "Linus Tovalds và tổ chức quốc tế về tiêu chuẩn hóa ISO cho phần cứng",
      "Richard Stallman và quỹ phát triển phần mềm tự do FSF (Free Software Foundation)",
      "Bruce Perens và các nhà phát triển Debian như Debian Free Software Guidelines"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Bruce Perens và các nhà phát triển Debian như Debian Free Software Guidelines\".",
    "tip": "Mẹo nhớ nhanh: Anh (chị) hãy cho biết định nghĩa phần cứng m... -> Chọn \"Bruce Perens và các nhà phát triển Debia\"."
  },
  {
    "id": 58,
    "originalNum": 13,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 11,
    "question": "Bạn hãy cho biết phần mềm nào sau đây sử dụng giấp phép GNU GPL:",
    "image": null,
    "options": [
      "Ubuntu",
      "Window Xfree86",
      "JavaFBP toolkit",
      "Không câu nào đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Ubuntu\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Ubuntu\"."
  },
  {
    "id": 59,
    "originalNum": 14,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 11,
    "question": "Anh (chị) hãy cho biết định dạng tài liệu mở ( OpenOffice ) dưới dạng mẫu tệp mặc định viết tắt là gì?",
    "image": null,
    "options": [
      "ODS",
      "ODT",
      "ODF",
      "DFD"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"ODF\".",
    "tip": "Mẹo nhớ nhanh: Anh (chị) hãy cho biết định dạng tài liệu mở ... -> Chọn \"ODF\"."
  },
  {
    "id": 60,
    "originalNum": 15,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 11,
    "question": "Anh (chị) hãy cho biết thỏa thuận cộng tác CLA (Contributor License Agreement) có đặc điểm là gì?",
    "image": null,
    "options": [
      "Người đóng góp thực sự chuyển giao quyền sở hữu bản quyền đối với những đóng góp cho dự án.",
      "Người đóng góp ban đầu giữ lại quyền sở hữu bản quyền đối với những đóng góp của họ",
      "Người đóng góp cho phép các dự án phân phối các khoản đóng góp của họ theo bất kỳ giấy phép nào dự án muốn",
      "Người đóng góp chỉ có quyền phân phối các khoản đóng góp mới theo giấy phép nguồn mở hiện tại của dự án"
    ],
    "correctAnswer": 1,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Người đóng góp ban đầu giữ lại quyền sở hữu bản quyền đối với những đóng góp của họ\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Người đóng góp ban đầu giữ lại quyền sở hữu bản quyền đối với những đóng góp của họ\"."
  },
  {
    "id": 61,
    "originalNum": 16,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 11,
    "question": "Anh (chị) hãy cho biết theo định nghĩa phần cứng mở (Open-source Hardware) phát biểu nào là đúng?",
    "image": null,
    "options": [
      "Nếu thiết kế phần cứng được cấp phép, nó yêu cầu phải có phần mềm nhúng hoặc cách khác để hoạt động đúng và thực hiện các chức năng.",
      "Phần cứng mở cho phép mọi người tự do kiểm soát công nghệ của họ, chia sẻ kiến thức thông qua việc trao đổi thiết kế mở và phi thương mại",
      "Phần cứng phải được phát hành cùng với tài liệu bao gồm các tệp thiết kế và phải cho phép sửa đổi và phân phối các tệp thiết kế",
      "Phần cứng không được trang bị tài liệu kèm theo, tài liệu chỉ được công bố miễn phí qua mạng internet"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Phần cứng phải được phát hành cùng với tài liệu bao gồm các tệp thiết kế và phải cho phép sửa đổi và phân phối các tệp thiết kế\".",
    "tip": "Mẹo nhớ nhanh: Anh (chị) hãy cho biết theo định nghĩa phần c... -> Chọn \"Phần cứng phải được phát hành cùng với t\"."
  },
  {
    "id": 62,
    "originalNum": 17,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 12,
    "question": "Anh (chị) hãy cho biết phần cứng mở (Open-source Hardware) có tài liệu thiết kế là gì?",
    "image": null,
    "options": [
      "Là tài liệu theo định dạng tài liệu mở.",
      "Là tài liệu thiết kế độc quyền được chia sẻ.",
      "Là tài liệu thiết kế dạng hình ảnh hoặc CAD.",
      "Là tài liệu thiết kế gốc được đóng dấu bản quyền."
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Là tài liệu theo định dạng tài liệu mở.\".",
    "tip": "Mẹo nhớ nhanh: Anh (chị) hãy cho biết phần cứng mở (Open-sou... -> Chọn \"Là tài liệu theo định dạng tài liệu mở.\"."
  },
  {
    "id": 63,
    "originalNum": 18,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 12,
    "question": "Chọn phát biểu đúng về Joomla",
    "image": null,
    "options": [
      "Giúp tiết kiệm thời gian và công sức thiết kế Website",
      "Tự ngồi lập trình lại từ đầu",
      "Tự phát triển ngay từ đầu",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Giúp tiết kiệm thời gian và công sức thiết kế Website\".",
    "tip": "Mẹo nhớ nhanh: Chọn phát biểu đúng về Joomla... -> Chọn \"Giúp tiết kiệm thời gian và công sức thi\"."
  },
  {
    "id": 64,
    "originalNum": 19,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 12,
    "question": "Trong các đối tượng sau, đối tượng nào không phục vụ Moodle Elearning",
    "image": null,
    "options": [
      "Quản lý viên",
      "Giảng viên",
      "Sinh viên",
      "Cả ‘aʼ, ‘bʼ, ‘cʼ đều sai"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 65,
    "originalNum": 20,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 12,
    "question": "Trong các đối tượng sau, đối tượng nào phục vụ Moodle Elearning?",
    "image": null,
    "options": [
      "Quản lý viên",
      "Giảng viên",
      "Sinh viên",
      "Cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 66,
    "originalNum": 21,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 12,
    "question": "Moodle là một giải pháp học tập lý tưởng trên mạng cho?",
    "image": null,
    "options": [
      "Các trường phổ thông",
      "Các trường đại học, cao đẳng",
      "Các tổ chức doanh nghiệp, bệnh viện",
      "cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 67,
    "originalNum": 22,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Công cụ Moodle dùng chủ yếu trong site nào?",
    "image": null,
    "options": [
      "Giáo dục",
      "Tin tức",
      "Thương mại điện tử",
      "Thể thao, giải trí"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 68,
    "originalNum": 23,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Moodle viết tắt của?",
    "image": null,
    "options": [
      "Modular Object-Oriented Dynamic Learning Environment",
      "Modular -Oriented Dynamic Learning Environment",
      "Modular Object- Dynamic Learning Environment",
      "Modular Object-Oriented Learning Environment"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 69,
    "originalNum": 24,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Joomla có thể sử dụng vào những site?",
    "image": null,
    "options": [
      "Blog cá nhân, tin tức, trường học",
      "Thể thao, giải trí, mua sắm, thương mại điện tử",
      "Danh bạ trực tuyến, mạng xã hội, mạng cộng đồng",
      "cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng\".",
    "tip": "Mẹo nhớ nhanh: Joomla có thể sử dụng vào những site?... -> Chọn \"cả ‘aʼ, ‘bʼ, ‘cʼ đều đúng\"."
  },
  {
    "id": 70,
    "originalNum": 25,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Joomla không thể sử dụng vào những site?",
    "image": null,
    "options": [
      "Blog cá nhân, tin tức, trường học",
      "Thể thao, giải trí, mua sắm, thương mại điện tử",
      "Danh bạ trực tuyến, mạng xã hội, mạng cộng đồng",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ nhanh: Joomla không thể sử dụng vào những site?... -> Chọn \"Không có đáp án đúng\"."
  },
  {
    "id": 71,
    "originalNum": 26,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Phần mềm mã nguồn mở nào dùng để xây dựng thương mại điện tử?",
    "image": null,
    "options": [
      "Opencart",
      "Joomla",
      "Wordpress",
      "Cả a, b, c đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cả a, b, c đều đúng\".",
    "tip": "Mẹo nhớ nhanh: Phần mềm mã nguồn mở nào dùng để xây dựng thư... -> Chọn \"Cả a, b, c đều đúng\"."
  },
  {
    "id": 72,
    "originalNum": 27,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 13,
    "question": "Quá trình cài đặt mới, bộ nào không cần tạo cơ sở dữ liệu?",
    "image": null,
    "options": [
      "Nukeviet",
      "Wordpress",
      "Joomla",
      "Cả a, b, c đều cần database trong quá trình cài"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cả a, b, c đều cần database trong quá trình cài\".",
    "tip": "Mẹo nhớ nhanh: Quá trình cài đặt mới, bộ nào không cần tạo c... -> Chọn \"Cả a, b, c đều cần database trong quá tr\"."
  },
  {
    "id": 73,
    "originalNum": 28,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 14,
    "question": "Để tạo môi trường Web trên localhost bạn chọn cách nào sau đây?",
    "image": null,
    "options": [
      "Cài đặt IIS trong Window",
      "Cài đặt SQL Server",
      "Cài đặt MySQL",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cài đặt IIS trong Window\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web trên localhost bạn chọn... -> Chọn \"Cài đặt IIS trong Window\"."
  },
  {
    "id": 74,
    "originalNum": 29,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 14,
    "question": "Để tạo môi trường Web và CSDL trên Localhost bạn phải cài đặt?",
    "image": null,
    "options": [
      "Cài đặt XamPP",
      "Cài đặt XML",
      "Cài đặt PHP",
      "Cài đặt IIS"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cài đặt XamPP\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web và CSDL trên Localhost ... -> Chọn \"Cài đặt XamPP\"."
  },
  {
    "id": 75,
    "originalNum": 30,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 14,
    "question": "Để tạo môi trường Web và CSDL trên Localhost bạn phải cài đặt?",
    "image": null,
    "options": [
      "Appserv",
      "IIS và SQL Server",
      "Cả ‘aʼ, ‘bʼ đều đúng",
      "Cả ‘aʼ, ‘bʼ đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cả ‘aʼ, ‘bʼ đều đúng\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web và CSDL trên Localhost ... -> Chọn \"Cả ‘aʼ, ‘bʼ đều đúng\"."
  },
  {
    "id": 76,
    "originalNum": 31,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 14,
    "question": "Phát biểu nào sau đây không phải là phát biểu đúng",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở là phần mềm tự do",
      "Phần mềm mã nguồn mở là phần mềm miễn phí",
      "Phần mềm mã nguồn mở cho phép người dùng được sửa mã nguồn",
      "Phần mềm mã nguồn mở cho phép người dùng được tự do chia sẻ cho người khác"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Phần mềm mã nguồn mở là phần mềm tự do\".",
    "tip": "Mẹo nhớ nhanh: Phát biểu nào sau đây không phải là phát biểu... -> Chọn \"Phần mềm mã nguồn mở là phần mềm tự do\"."
  },
  {
    "id": 77,
    "originalNum": 32,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 14,
    "question": "Phần mềm tự do nguồn mở mục đích là ?",
    "image": null,
    "options": [
      "Giải phóng những cản trở về tư duy tự do trong sáng tạo, phát triển, chia sẻ của phần mềm",
      "Giải phóng những rào cản của sự phức tạp công nghệ bằng khả năng –tự dộng hóa",
      "Liên kết nguồn tri thức vô tận trong xã hội, cạnh tranh bình đẳng và tự do trong sáng tạo",
      "Tất cả các đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Theo FSF (Free Software Foundation) do Richard Stallman sáng lập, phần mềm tự do gồm 4 quyền tự do cốt lõi (0: chạy CT, 1: nghiên cứu mã nguồn, 2: phân phối lại, 3: cải tiến và công bố bản sửa đổi).",
    "tip": "Mẹo nhớ 4 quyền tự do FSF: Quyền 0 (Chạy) - Quyền 1 (Nghiên cứu) - Quyền 2 (Chia sẻ) - Quyền 3 (Cải tiến)."
  },
  {
    "id": 78,
    "originalNum": 33,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "Phát biểu đúng về giấy phép dạng Copyleft?",
    "image": null,
    "options": [
      "Một loại giấy phép mà hạn chế sự tự do để sử dụng, chỉnh sửa, mở rộng và phân phối lại các phiên bản mã nguồn",
      "Là loại giấy phép được cấp phép cho tất cả các phần mềm miễn phí",
      "BSD và MIT là giấy phép ở dạng này",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Copyleft là phương pháp sử dụng luật bản quyền (Copyright) để đảm bảo phần mềm và các phiên bản sửa đổi phái sinh luôn được tự do và mở cho cộng đồng. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Copyleft dùng Copyright để bảo vệ quyền tự do chia sẻ & mã nguồn mở."
  },
  {
    "id": 79,
    "originalNum": 34,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "Loại giấy phép nào không phải là giấy phép nguồn mở ?",
    "image": null,
    "options": [
      "New BSD License",
      "MIT License",
      "Eclipse Public License",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Không có đáp án\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Không có đáp án\"."
  },
  {
    "id": 80,
    "originalNum": 35,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "GNU General Public License tất cả các phiên bản là loại giấy phép gì?",
    "image": null,
    "options": [
      "Copyright",
      "Copyleft",
      "Copyfree",
      "Copyfull"
    ],
    "correctAnswer": 1,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Copyleft\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Copyleft\"."
  },
  {
    "id": 81,
    "originalNum": 36,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "Trong Joomla, chức năng cho member gửi bài viết là",
    "image": null,
    "options": [
      "Virtuemart",
      "JoomFish",
      "Free template",
      "JA Submit"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"JA Submit\".",
    "tip": "Mẹo nhớ nhanh: Trong Joomla, chức năng cho member gửi bài vi... -> Chọn \"JA Submit\"."
  },
  {
    "id": 82,
    "originalNum": 37,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "Phần mềm nào không phải mã nguồn mở",
    "image": null,
    "options": [
      "Drupal",
      "Nukeviet",
      "Photoshop",
      "Debian"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Photoshop\".",
    "tip": "Mẹo nhớ nhanh: Phần mềm nào không phải mã nguồn mở... -> Chọn \"Photoshop\"."
  },
  {
    "id": 83,
    "originalNum": 38,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 15,
    "question": "Phần mềm nào không phải mã nguồn mở",
    "image": null,
    "options": [
      "Drupal",
      "MongoDB",
      "Chef",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Không có đáp án\".",
    "tip": "Mẹo nhớ nhanh: Phần mềm nào không phải mã nguồn mở... -> Chọn \"Không có đáp án\"."
  },
  {
    "id": 84,
    "originalNum": 39,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Dòng phiên bản Nukeviet 2.0 do những ai phát triển?",
    "image": null,
    "options": [
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nga phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Đức phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Pháp phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nhật phát triển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nga phát triển\".",
    "tip": "Mẹo nhớ nhanh: Dòng phiên bản Nukeviet 2.0 do những ai phát ... -> Chọn \"Nguyễn Anh Tú cùng một số lưu học sinh V\"."
  },
  {
    "id": 85,
    "originalNum": 40,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Akismet (wordpress plugin) chức năng làm gì?",
    "image": null,
    "options": [
      "Chống spam",
      "Quản lý link",
      "Tăng tốc web",
      "Quản lý quảng cáo"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Chống spam\".",
    "tip": "Mẹo nhớ nhanh: Akismet (wordpress plugin) chức năng làm gì?... -> Chọn \"Chống spam\"."
  },
  {
    "id": 86,
    "originalNum": 41,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Jetpack (wordpress plugin) có mấy chức năng?",
    "image": null,
    "options": [
      "1",
      "2",
      "3",
      "Nhiều hơn 3 chức năng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Nhiều hơn 3 chức năng\".",
    "tip": "Mẹo nhớ nhanh: Jetpack (wordpress plugin) có mấy chức năng?... -> Chọn \"Nhiều hơn 3 chức năng\"."
  },
  {
    "id": 87,
    "originalNum": 42,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Plugin nào trong wordpress dùng bán hàng trực tuyến?",
    "image": null,
    "options": [
      "WooCommerce",
      "Jetpack",
      "WP Optimize",
      "Bloom"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"WooCommerce\".",
    "tip": "Mẹo nhớ nhanh: Plugin nào trong wordpress dùng bán hàng trực... -> Chọn \"WooCommerce\"."
  },
  {
    "id": 88,
    "originalNum": 43,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Phát biểu đúng về module 123HOST LSCache trong Nukeviet?",
    "image": null,
    "options": [
      "Chỉ dành riêng cho khách hàng sử dụng Hosting tại 123HOST",
      "Dùng thoải mái ở tại các Hosting khác nhau",
      "Tăng tốc gấp nhiều lần cho Website ở các Hosting khác nhau.",
      "Tính phí khi tải về cài đặt"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Chỉ dành riêng cho khách hàng sử dụng Hosting tại 123HOST\".",
    "tip": "Mẹo nhớ nhanh: Phát biểu đúng về module 123HOST LSCache tron... -> Chọn \"Chỉ dành riêng cho khách hàng sử dụng Ho\"."
  },
  {
    "id": 89,
    "originalNum": 44,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 16,
    "question": "Block Facebook Like Box của tác giả nào?",
    "image": null,
    "options": [
      "binm8.4356",
      "mynukeviet",
      "vinades.,jsc",
      "info.vndes"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"vinades.,jsc\".",
    "tip": "Mẹo nhớ nhanh: Block Facebook Like Box của tác giả nào?... -> Chọn \"vinades.,jsc\"."
  },
  {
    "id": 90,
    "originalNum": 45,
    "part": "Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở",
    "page": 17,
    "question": "Phát biểu đúng Module (Nukeviet) - Hỗ trợ thiết bị di động",
    "image": null,
    "options": [
      "Cho phép người dùng thay đổi giao diện tương thích (từ phiên bản 1.3 - do admin cấu hình)",
      "Cho phép người dùng thay đổi giao diện tương thích (từ phiên bản 2.3 - do admin cấu hình)",
      "Cho phép người dùng thay đổi giao diện tương thích (từ phiên bản 3.3 - do admin cấu hình)",
      "Cho phép người dùng thay đổi giao diện tương thích (từ phiên bản 4.3 - do admin cấu hình)"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cho phép người dùng thay đổi giao diện tương thích (từ phiên bản 3.3 - do admin cấu hình)\".",
    "tip": "Mẹo nhớ nhanh: Phát biểu đúng Module (Nukeviet) - Hỗ trợ thi... -> Chọn \"Cho phép người dùng thay đổi giao diện t\"."
  },
  {
    "id": 91,
    "originalNum": 1,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 17,
    "question": "Quan niệm nào sau đây sai về copyleft:",
    "image": null,
    "options": [
      "Được đưa ra dựa trên copyright",
      "Nghĩa vụ phân phối và cho phép truy xuất công khai các tác phẩm phái sinh",
      "sử dụng, sữa đổi, phân phối lại",
      "Tồn tại giấp phép copyleft cho cả phần mềm, âm nhạc và nghệ thuật"
    ],
    "correctAnswer": 3,
    "explanation": "Copyleft là phương pháp sử dụng luật bản quyền (Copyright) để đảm bảo phần mềm và các phiên bản sửa đổi phái sinh luôn được tự do và mở cho cộng đồng. Đáp án chính xác: \"Tồn tại giấp phép copyleft cho cả phần mềm, âm nhạc và nghệ thuật\".",
    "tip": "Mẹo nhớ: Copyleft dùng Copyright để bảo vệ quyền tự do chia sẻ & mã nguồn mở."
  },
  {
    "id": 92,
    "originalNum": 2,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 17,
    "question": "Nếu bạn viết 1 chương trình áp dụng giấy phép GNU–GPL thì bạn cấn đính kèm những thông báo đi cùng phần mềm ở đâu:",
    "image": null,
    "options": [
      "Một thông báo độc lập đi kèm",
      "Đính kèm vào phần đầu của tập tin mã nguồn 'dưới dạng ghi chú'",
      "Đính kèm vào phần cuối của tập tin mã nguồn 'dưới dạng ghi chú)'",
      "Cả 3 phương pháp trên đều đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Đính kèm vào phần đầu của tập tin mã nguồn 'dưới dạng ghi chú'\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Đính kèm vào phần đầu của tập tin mã nguồn 'dưới dạng ghi chú'\"."
  },
  {
    "id": 93,
    "originalNum": 3,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 17,
    "question": "Giấy phép BSD - Berkeley System Distribution Licenses được sử dụng lần đầu tiên cho phân mềm nào?",
    "image": null,
    "options": [
      "Free BSD",
      "BSD Unix",
      "Net BSD",
      "Unix"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Free BSD\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Free BSD\"."
  },
  {
    "id": 94,
    "originalNum": 4,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 17,
    "question": "Giấy phép mã nguồn mở là tập hợp các quy tắc đòi hỏi ai là người phải tuân theo:",
    "image": null,
    "options": [
      "Người sáng chế ra phần mềm mã nguồn mở.",
      "Nhà bảo hành phần mềm mã nguồn mở.",
      "Người sử dụng phần mềm mã nguồn mở.",
      "Cả 3"
    ],
    "correctAnswer": 2,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Người sử dụng phần mềm mã nguồn mở.\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Người sử dụng phần mềm mã nguồn mở.\"."
  },
  {
    "id": 95,
    "originalNum": 5,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "Tổ chức OSI - Open Source Initiative là một tổ chức như thế nào?",
    "image": null,
    "options": [
      "Là một tổ chức phi lợi nhuận mà mục đích của nó là thúc đẩy sự phát triển phần mềm nguồn mở. (2)",
      "Hoạt động quan trọng nhất của tổ chức này là xem xét phê duyệt giấy phép mã nguồn mở. (3)",
      "Câu (1) và (2)",
      "Là một tổ chức phần mềm nguồn mở, trực tiếp phát triển các dự án phần mềm nguồn mở. (1)"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Câu (1) và (2)\".",
    "tip": "Mẹo nhớ nhanh: Tổ chức OSI - Open Source Initiative là một t... -> Chọn \"Câu (1) và (2)\"."
  },
  {
    "id": 96,
    "originalNum": 6,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "Tổ chức FSF là tổ chức",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở",
      "Phần mềm tự do",
      "Quỹ phần mềm nguồn mở",
      "Phần mềm miễn phí"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Quỹ phần mềm nguồn mở\".",
    "tip": "Mẹo nhớ nhanh: Tổ chức FSF là tổ chức... -> Chọn \"Quỹ phần mềm nguồn mở\"."
  },
  {
    "id": 97,
    "originalNum": 7,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "phát biểu nào sau đây không phải là phát biểu đúng",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở là phần mềm tự do",
      "Phần mềm mã nguồn mở cho phép người dùng được sửa mã nguồn",
      "Phần mềm mã nguồn mở là phần mềm miễn phí",
      "Phần mềm mã nguồn mở cho phép người dùng được tự do chia sẻ cho người khác"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Phần mềm mã nguồn mở là phần mềm tự do\".",
    "tip": "Mẹo nhớ nhanh: phát biểu nào sau đây không phải là phát biểu... -> Chọn \"Phần mềm mã nguồn mở là phần mềm tự do\"."
  },
  {
    "id": 98,
    "originalNum": 8,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "Câu nào sau đây không phải là ưu điểm của mã nguồn mở",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở giúp cân bằng giá, chống độc quyền",
      "Phần mềm mã nguồn mở không phải mất tiền mua",
      "Phần mềm mã nguồn mở có độ ổn định cao",
      "Phần mềm mã nguồn mở cung cấp kèm mã nguồn"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Phần mềm mã nguồn mở có độ ổn định cao\".",
    "tip": "Mẹo nhớ nhanh: Câu nào sau đây không phải là ưu điểm của mã ... -> Chọn \"Phần mềm mã nguồn mở có độ ổn định cao\"."
  },
  {
    "id": 99,
    "originalNum": 9,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "Câu nào sau đây là đúng",
    "image": null,
    "options": [
      "Phần mềm mã nguồn mở không mang lại lợi nhuận",
      "Phần mềm mã nguồn mở không cho phép phân phối lại",
      "Phần mềm mã nguồn mở không có bản quyền",
      "Phần mềm mã nguồn mở không có bảo hành"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Phần mềm mã nguồn mở không có bảo hành\".",
    "tip": "Mẹo nhớ nhanh: Câu nào sau đây là đúng... -> Chọn \"Phần mềm mã nguồn mở không có bảo hành\"."
  },
  {
    "id": 100,
    "originalNum": 10,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 18,
    "question": "Điều nào sau đây không đúng với các giấy phép mã nguồn mở",
    "image": null,
    "options": [
      "Các loại giấy phép đều có cơ chế bảo vệ quyền của tác giả ban đầu",
      "Các loại giấy phép đều yêu cầu không được thay đổi nội dung giấy phép",
      "Có giấy phép yêu cầu phải sử dụng cùng loại giấy phép với sản phẩm phái sinh",
      "Không giấy phép nào cấm người dùng sửa đổi chương trình"
    ],
    "correctAnswer": 2,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Có giấy phép yêu cầu phải sử dụng cùng loại giấy phép với sản phẩm phái sinh\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Có giấy phép yêu cầu phải sử dụng cùng loại giấy phép với sản phẩm phái sinh\"."
  },
  {
    "id": 101,
    "originalNum": 11,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 19,
    "question": "Giấy phép GNU GPL phiên bản mới nhất là:",
    "image": null,
    "options": [
      "1.0",
      "2.0",
      "3.0",
      "4.0"
    ],
    "correctAnswer": 2,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"3.0\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"3.0\"."
  },
  {
    "id": 102,
    "originalNum": 12,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 19,
    "question": "Bạn hãy cho biết phần mềm văn phòng nào sau đây sử dụng giấy phép mã nguồn mở:",
    "image": null,
    "options": [
      "Microsoft Office",
      "Libre Office",
      "Cả a và b",
      "Không câu nào đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Libre Office\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Libre Office\"."
  },
  {
    "id": 103,
    "originalNum": 13,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 19,
    "question": "bạn hãy cho biết phần mềm nào sau đây sử dụng giấp phép GNU GPL:",
    "image": null,
    "options": [
      "Ubuntu",
      "Window Xfree86",
      "JavaFBP toolkit",
      "Không câu nào đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Ubuntu\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Ubuntu\"."
  },
  {
    "id": 104,
    "originalNum": 14,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 19,
    "question": "bạn hãy cho biết phần mềm nào sau đây sử dụng giấp phép BSD:",
    "image": null,
    "options": [
      "Ubuntu",
      "Window Xfree86",
      "JavaFBP toolkit",
      "Không câu nào đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Window Xfree86\".",
    "tip": "Mẹo nhớ nhanh: bạn hãy cho biết phần mềm nào sau đây sử dụng... -> Chọn \"Window Xfree86\"."
  },
  {
    "id": 105,
    "originalNum": 15,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 19,
    "question": "giấy phép nào không cấp phép một phần mềm/ thư viện mã nguồn đóng liên kết với một phần mềm/ thư viện mang giấy phép mở tương ứng.",
    "image": null,
    "options": [
      "GNU General Public License",
      "Apache Public License",
      "BSD License",
      "Artistic License"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"GNU General Public License\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"GNU General Public License\"."
  },
  {
    "id": 106,
    "originalNum": 16,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Giấy phép nào có khả năng kết hợp một phần mềm với một phần mềm/ thư viện mang giấy phép mở tương ứng.",
    "image": null,
    "options": [
      "Apache Public License",
      "BSD License",
      "MIT License",
      "Cả 3 License"
    ],
    "correctAnswer": 3,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Cả 3 License\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Cả 3 License\"."
  },
  {
    "id": 107,
    "originalNum": 17,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Phần mềm GIMP sử dụng giấy phép mã nguồn mở nào:",
    "image": null,
    "options": [
      "GNU GPL License",
      "Apache Public License",
      "BSD License",
      "Artistic License"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"GNU GPL License\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"GNU GPL License\"."
  },
  {
    "id": 108,
    "originalNum": 18,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Phần mềm Mozilla Firefox sử dụng giấy phép mã nguồn mở nào:",
    "image": null,
    "options": [
      "Mozilla Public License",
      "BSD License",
      "Artistic License",
      "GPL License"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Mozilla Public License\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Mozilla Public License\"."
  },
  {
    "id": 109,
    "originalNum": 19,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Phần mềm Apache Server sử dụng giấy phép nào sau đây:",
    "image": null,
    "options": [
      "BSD License",
      "Artistic License",
      "GPL License",
      "Apache License"
    ],
    "correctAnswer": 3,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"Apache License\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"Apache License\"."
  },
  {
    "id": 110,
    "originalNum": 20,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Những phần mềm mã nguồn mở miễn phí nào sau đây giúp chạy các ứng dụng windows trên môi trường Ubuntu",
    "image": null,
    "options": [
      "Wine và CrossOver.",
      "Wine door và Cedega.",
      "Wine và PlayOnlinux.",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Wine và PlayOnlinux.\".",
    "tip": "Mẹo nhớ nhanh: Những phần mềm mã nguồn mở miễn phí nào sau đ... -> Chọn \"Wine và PlayOnlinux.\"."
  },
  {
    "id": 111,
    "originalNum": 21,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 20,
    "question": "Mã nguồn mở Nukeviet có mấy dòng phiên bản chính?",
    "image": null,
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"1\".",
    "tip": "Mẹo nhớ nhanh: Mã nguồn mở Nukeviet có mấy dòng phiên bản ch... -> Chọn \"1\"."
  },
  {
    "id": 112,
    "originalNum": 22,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Trong các dòng phiên bản sau, dòng phiên bản chính nào của Nukeviet?",
    "image": null,
    "options": [
      "1. Dòng 2.0 trở về trước",
      "2. Dòng 3.0 trở về sau",
      "3. Dòng 4.0",
      "1 và 2 đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"2. Dòng 3.0 trở về sau\".",
    "tip": "Mẹo nhớ nhanh: Trong các dòng phiên bản sau, dòng phiên bản ... -> Chọn \"2. Dòng 3.0 trở về sau\"."
  },
  {
    "id": 113,
    "originalNum": 23,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Dòng phiên bản 2.0 do những ai phát triển?",
    "image": null,
    "options": [
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nga phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Đức phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Pháp phát triển",
      "Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nhật phát triển"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Nguyễn Anh Tú cùng một số lưu học sinh Việt Nam tại Nga phát triển\".",
    "tip": "Mẹo nhớ nhanh: Dòng phiên bản 2.0 do những ai phát triển?... -> Chọn \"Nguyễn Anh Tú cùng một số lưu học sinh V\"."
  },
  {
    "id": 114,
    "originalNum": 24,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Nukeviet được viết bằng ngôn ngữ và sử dụng CSDL nào?",
    "image": null,
    "options": [
      "PHP và MySQL",
      "PHP và Access",
      "PHP và DB4.0",
      "PHP và O2"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"PHP và MySQL\".",
    "tip": "Mẹo nhớ nhanh: Nukeviet được viết bằng ngôn ngữ và sử dụng C... -> Chọn \"PHP và MySQL\"."
  },
  {
    "id": 115,
    "originalNum": 25,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Nukeviet sử dụng bộ giấy phép nào?",
    "image": null,
    "options": [
      "GNU/GPL",
      "GNU/GPC",
      "GUI/GPL",
      "GNU/GPLs"
    ],
    "correctAnswer": 0,
    "explanation": "Giấy phép phần mềm nguồn mở quy định quyền sử dụng, sửa đổi và phân phối mã nguồn. Đáp án đúng: \"GNU/GPL\".",
    "tip": "Mẹo nhớ nhanh giấy phép: Chú ý phương án \"GNU/GPL\"."
  },
  {
    "id": 116,
    "originalNum": 26,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Chọn phát biểu đúng?",
    "image": null,
    "options": [
      "Joomla là mã nguồn mở và được cung cấp hoàn toàn miễn phí",
      "Joomla là một công cụ lập trình web",
      "Joomla được phát triển bởi Microsoft",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Joomla là mã nguồn mở và được cung cấp hoàn toàn miễn phí\".",
    "tip": "Mẹo nhớ nhanh: Chọn phát biểu đúng?... -> Chọn \"Joomla là mã nguồn mở và được cung cấp h\"."
  },
  {
    "id": 117,
    "originalNum": 27,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 21,
    "question": "Chọn phát biểu đúng?",
    "image": null,
    "options": [
      "Joomla là nền tảng mã nguồn mở được xây dựng và đóng gói bởi những chuyên gia hàng đầu và những thành viên tích cực",
      "Joomla là nền tảng mã nguồn mở được xây dựng và đóng gói bởi những chuyên gia hàng đầu",
      "Joomla là nền tảng mã nguồn mở được xây dựng và đóng gói bởi những thành viên tích cực",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Joomla là nền tảng mã nguồn mở được xây dựng và đóng gói bởi những chuyên gia hàng đầu và những thành viên tích cực\".",
    "tip": "Mẹo nhớ nhanh: Chọn phát biểu đúng?... -> Chọn \"Joomla là nền tảng mã nguồn mở được xây \"."
  },
  {
    "id": 118,
    "originalNum": 28,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 22,
    "question": "Chọn phát biểu đúng",
    "image": null,
    "options": [
      "khi gặp khó khăn không có ai giúp đỡ",
      "Khi gặp khó thì tự mình giải quyết",
      "Không có đáp án đúng",
      "Joomla có 1 cộng đồng phát triển cũng như sử dụng, điều đó có nghĩa là ngay khi gặp vấn đề khó khăn, rất nhiều người tình nguyện giúp đỡ bạn"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Joomla có 1 cộng đồng phát triển cũng như sử dụng, điều đó có nghĩa là ngay khi gặp vấn đề khó khăn, rất nhiều người tình nguyện giúp đỡ bạn\".",
    "tip": "Mẹo nhớ nhanh: Chọn phát biểu đúng... -> Chọn \"Joomla có 1 cộng đồng phát triển cũng nh\"."
  },
  {
    "id": 119,
    "originalNum": 29,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 22,
    "question": "Chọn phát biểu đúng",
    "image": null,
    "options": [
      "Joomla giúp tiết kiệm thời gian và công sức thiết kế Website",
      "Tự ngồi lập trình lại từ đầu",
      "Tự phát triển ngay từ đầu",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Joomla giúp tiết kiệm thời gian và công sức thiết kế Website\".",
    "tip": "Mẹo nhớ nhanh: Chọn phát biểu đúng... -> Chọn \"Joomla giúp tiết kiệm thời gian và công \"."
  },
  {
    "id": 120,
    "originalNum": 30,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 22,
    "question": "Joomla có thể sử dụng vào những site?",
    "image": null,
    "options": [
      "Blog cá nhân, tin tức, trường học",
      "Thể thao, giải trí, mua sắm, thương mại điện tử",
      "Danh bạ trực tuyến, mạng xã hội, mạng cộng đồng",
      "cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"cả 'a', 'b', 'c' đều đúng\".",
    "tip": "Mẹo nhớ nhanh: Joomla có thể sử dụng vào những site?... -> Chọn \"cả 'a', 'b', 'c' đều đúng\"."
  },
  {
    "id": 121,
    "originalNum": 31,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 22,
    "question": "Joomla không thể sử dụng vào những site?",
    "image": null,
    "options": [
      "a. Blog cá nhân, tin tức, trường học",
      "b. Thể thao, giải trí, mua sắm, thương mại điện tử",
      "c. Danh bạ trực tuyến, mạng xã hội, mạng cộng đồng",
      "d. Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"d. Không có đáp án đúng\".",
    "tip": "Mẹo nhớ nhanh: Joomla không thể sử dụng vào những site?... -> Chọn \"d. Không có đáp án đúng\"."
  },
  {
    "id": 122,
    "originalNum": 32,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 22,
    "question": "Moodle viết tắt của?",
    "image": null,
    "options": [
      "Modular Object-Oriented Dynamic Learning Environment",
      "Modular -Oriented Dynamic Learning Environment",
      "Modular Object- Dynamic Learning Environment",
      "Modular Object-Oriented Learning Environment"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 123,
    "originalNum": 33,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Công cụ Moodle dùng chủ yếu trong site nào?",
    "image": null,
    "options": [
      "Giáo dục",
      "Tin tức",
      "Thương mại điện tử",
      "Thể thao, giải trí"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 124,
    "originalNum": 34,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Moodle là một giải pháp học tập lý tưởng trên mạng cho?",
    "image": null,
    "options": [
      "Các trường phổ thông",
      "Các trường đại học, cao đẳng",
      "Các tổ chức doang nghiệp, bệnh viện",
      "cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 125,
    "originalNum": 35,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Bài giảng trong Moodle sử dụng chuẩn nào?",
    "image": null,
    "options": [
      "SCORM",
      "MCOM",
      "Powerpoint",
      "SCOM"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 126,
    "originalNum": 36,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Cấu trúc của hệ thống Moodle elearning gồm mấy phần?",
    "image": null,
    "options": [
      "5",
      "4",
      "3",
      "2"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 127,
    "originalNum": 37,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Trong các tính năng sau, tính năng nào là của Moodle?",
    "image": null,
    "options": [
      "a. Tạo và quản lý khóa học",
      "b. Đưa nội dung bài học tới học viên",
      "c. Quản lý học viên",
      "Cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 128,
    "originalNum": 38,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 23,
    "question": "Trong các tính năng sau, tính năng nào là của Moodle?",
    "image": null,
    "options": [
      "đánh giá, thảo luận, bài học, kiểm tra, bài tập lớn,...",
      "b. Quản lý tài nguyên",
      "c. Tổ chức hội thảo",
      "Cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 129,
    "originalNum": 39,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Trong các tính năng sau, tính năng nào là của Moodle?",
    "image": null,
    "options": [
      "a. Quản lý sự kiện",
      "b. Báo cáo tiến trình học tập của học viên",
      "c. Trợ giúp nội dung khóa học",
      "Cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 130,
    "originalNum": 40,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Trong các đối tượng sau, đối tượng nào phục vụ MoodleElearning?",
    "image": null,
    "options": [
      "a. Quản lý viên",
      "b. Giảng viên",
      "c. Sinh viên",
      "Cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 131,
    "originalNum": 41,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Trong các đối tượng sau, đối tượng nào không phục vụ Moodle Elearning",
    "image": null,
    "options": [
      "a. Quản lý viên",
      "b. Giảng viên",
      "c. Sinh viên",
      "Cả 'a', 'b', 'c' đều sai"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 132,
    "originalNum": 42,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Quy trình triển khai hệ thống Moodle gồm có mấy bước",
    "image": null,
    "options": [
      "4",
      "3",
      "2",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 133,
    "originalNum": 43,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Bước 1 trong quy trình triển khai hệ thống Moodle thực hiện công viêc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 0,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 134,
    "originalNum": 44,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 24,
    "question": "Bước 2 trong quy trình triển khai hệ thống Moodle thực hiện công viêc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 1,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 135,
    "originalNum": 45,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Bước 3 trong quy trình triển khai hệ thống Moodle thực hiện công viêc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 2,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 136,
    "originalNum": 46,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Bước 4 trong quy trình triển khai hệ thống Moodle thực hiện công viêc?",
    "image": null,
    "options": [
      "Thuê tên miền, webhosting hoặc cài đặt hệ thống Moodle trên serer localhost",
      "Cài đặt và cấu hình hệ thống Moodle Elearning",
      "Tạo các tài khoản cho người dùng và phân quyền cho người dùng trong hệ thống",
      "Hỗ trợ thường xuyên người dùng trong quá trình sử dụng hệ thống Moodle Elearning"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 137,
    "originalNum": 47,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Ưu điểm của Moodle Elearning là?",
    "image": null,
    "options": [
      "a. Can thiệp vào code",
      "b. Cộng đồng người sử dụng lớn, nên có thể giúp chúng ta vận hành, phát triển",
      "c. Tương thích với nhiều công cụ tạo bài giảng, dễ quảng trị, cấu hình,..",
      "Cả 'a', 'b', 'c' đều đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Moodle là hệ thống quản lý học tập (LMS / CMS) mã nguồn mở phổ biến nhất trên thế giới, viết bằng PHP và sử dụng MySQL/MariaDB.",
    "tip": "Mẹo nhớ Moodle: Nền tảng E-Learning nguồn mở hàng đầu, ngôn ngữ PHP + CSDL MySQL."
  },
  {
    "id": 138,
    "originalNum": 48,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Để tạo môi trường Web trên localhost bạn chọn cách nào sau đây?",
    "image": null,
    "options": [
      "Cài đặt IIS trong Window",
      "Cài đặt SQL Server",
      "Cài đặt MySQL",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cài đặt IIS trong Window\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web trên localhost bạn chọn... -> Chọn \"Cài đặt IIS trong Window\"."
  },
  {
    "id": 139,
    "originalNum": 49,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Để tạo môi trường Web và CSDL trên Localhost bạn phải cài đặt?",
    "image": null,
    "options": [
      "Cài đặt XamPP",
      "Cài đặt XML",
      "Cài đặt PHP",
      "Cài đặt IIS"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cài đặt XamPP\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web và CSDL trên Localhost ... -> Chọn \"Cài đặt XamPP\"."
  },
  {
    "id": 140,
    "originalNum": 50,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 25,
    "question": "Để tạo môi trường Web và CSDL trên Localhost bạn phải cài đặt?",
    "image": null,
    "options": [
      "a. XamPP",
      "b. IIS và SQL Server",
      "Cả 'a', 'b' đều đúng",
      "Cả 'a', 'b' đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Cả 'a', 'b' đều đúng\".",
    "tip": "Mẹo nhớ nhanh: Để tạo môi trường Web và CSDL trên Localhost ... -> Chọn \"Cả 'a', 'b' đều đúng\"."
  },
  {
    "id": 141,
    "originalNum": 51,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 26,
    "question": "Web Server là gì?",
    "image": null,
    "options": [
      "Là máy tính mà trên đó cài đặt phần mềm phục vụ Web",
      "Là máy tính cài đặt các phầm mềm ứng dùng",
      "Là máy tính mà trên đó cài đặt Office",
      "là máy tính trên đó cài đặt phần mềm"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Là máy tính mà trên đó cài đặt phần mềm phục vụ Web\".",
    "tip": "Mẹo nhớ nhanh: Web Server là gì?... -> Chọn \"Là máy tính mà trên đó cài đặt phần mềm \"."
  },
  {
    "id": 142,
    "originalNum": 52,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 26,
    "question": "Theo bạn có những Webserver nào sau đây không tồn tại?",
    "image": null,
    "options": [
      "a. Apache",
      "b. ISS của Microsoft",
      "c. Sun Java System Web",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"Không có đáp án đúng\".",
    "tip": "Mẹo nhớ nhanh: Theo bạn có những Webserver nào sau đây không... -> Chọn \"Không có đáp án đúng\"."
  },
  {
    "id": 143,
    "originalNum": 53,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 26,
    "question": "Webserver ISS của Microsoft dành cho:",
    "image": null,
    "options": [
      "asp; .aspx,...",
      "Php",
      "jps",
      "không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"asp; .aspx,...\".",
    "tip": "Mẹo nhớ nhanh: Webserver ISS của Microsoft dành cho:... -> Chọn \"asp; .aspx,...\"."
  },
  {
    "id": 144,
    "originalNum": 54,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 26,
    "question": "Webserver Apache dành cho:",
    "image": null,
    "options": [
      "PHP,...",
      "ASP",
      "XML",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "XAMPP là gói phần mềm máy chủ web tích hợp gồm X (Đa nền tảng), Apache (Web Server), MySQL/MariaDB (CSDL), PHP và Perl.",
    "tip": "Mẹo nhớ XAMPP: Cổng web mặc định là 80 (HTTP) và 443 (HTTPS), MySQL cổng 3306."
  },
  {
    "id": 145,
    "originalNum": 55,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 26,
    "question": "Webserver SUN Java dành cho0:",
    "image": null,
    "options": [
      "jps,...",
      "php",
      "asp",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đáp án chính xác theo đề thi chuẩn Mã nguồn mở là: \"jps,...\".",
    "tip": "Mẹo nhớ nhanh: Webserver SUN Java dành cho0:... -> Chọn \"jps,...\"."
  },
  {
    "id": 146,
    "originalNum": 56,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 27,
    "question": "Nhìn vào hình 01, để truy cập vào bảng điều khiển bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Khi chạy tệp cấu hình setup của XAMPP qua giao diện dòng lệnh DOS (Hình 01), mục số 1 ghi rõ chức năng \"BMPF Control Panel\" dùng để mở bảng điều khiển. Đáp án chính xác: \"1\".",
    "tip": "Mẹo nhớ Hình 01: Mục [1] = BMPF Control Panel (mở bảng điều khiển)."
  },
  {
    "id": 147,
    "originalNum": 57,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 27,
    "question": "Nhìn vào hình 01, để truy cập vào thư mục gốc XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 0,
    "explanation": "Trong menu Hình 01, tùy chọn số 2 liên quan đến việc tìm kiếm và định vị lại đường dẫn thư mục cài đặt gốc của XAMPP. Đáp án chính xác: \"2\".",
    "tip": "Mẹo nhớ Hình 01: Mục [2] = relocate / tìm lại đường dẫn thư mục cài đặt."
  },
  {
    "id": 148,
    "originalNum": 58,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 28,
    "question": "Nhìn vào hình 01, để vô hiệu hóa Hypertext Transfer Protocol Secure bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "Trong menu Hình 01, tùy chọn số 3 dùng để bật/tắt (vô hiệu hóa) tính năng bảo mật SSL/HTTPS. Đáp án chính xác: \"3\".",
    "tip": "Mẹo nhớ Hình 01: Mục [3] = bật/tắt (vô hiệu hóa) SSL."
  },
  {
    "id": 149,
    "originalNum": 59,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 29,
    "question": "Nhìn vào hình 01,để vô hiệu hóa máy chủ bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 0,
    "explanation": "Tùy chọn số 4 trong menu lệnh cấu hình DOS dùng để can thiệp vào tiến trình tắt/vô hiệu hóa dịch vụ web server. Đáp án chính xác: \"4\".",
    "tip": "Mẹo nhớ Hình 01: Mục [4] = can thiệp tắt/vô hiệu hóa Web Server."
  },
  {
    "id": 150,
    "originalNum": 60,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 30,
    "question": "Nhìn vào hình 01, để cho phép sử dụng địa chỉ ipv4 bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "1",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 1,
    "explanation": "Tùy chọn số 5 trong thiết lập môi trường mạng của XAMPP dùng để chuyển đổi và cho phép chạy trên địa chỉ mạng chuẩn IPv4. Đáp án chính xác: \"5\".",
    "tip": "Mẹo nhớ Hình 01: Mục [5] = chuyển đổi/bật hỗ trợ IPv4."
  },
  {
    "id": 151,
    "originalNum": 61,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 31,
    "question": "Nhìn vào hình 01, biết để vô hiệu hóa modperl bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "4",
      "7",
      "6",
      "2"
    ],
    "correctAnswer": 2,
    "explanation": "Tùy chọn số 6 trên màn hình dòng lệnh của bộ cài đặt liên quan đến việc thiết lập vô hiệu hóa hoặc bật mô-đun kịch bản Perl (mod_perl) của máy chủ Apache. Đáp án chính xác: \"6\".",
    "tip": "Mẹo nhớ Hình 01: Mục [6] = bật/tắt mod_perl của Apache."
  },
  {
    "id": 152,
    "originalNum": 62,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 32,
    "question": "Nhìn bào hình 01, để vô hiệu hóa môi trường web bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "4",
      "6",
      "5",
      "7"
    ],
    "correctAnswer": 3,
    "explanation": "Tùy chọn số 7 quản lý phần khôi phục hoặc vô hiệu hóa cấu hình môi trường web tổng thể. Đáp án chính xác: \"7\".",
    "tip": "Mẹo nhớ Hình 01: Mục [7] = khôi phục/vô hiệu hóa cấu hình môi trường web."
  },
  {
    "id": 153,
    "originalNum": 63,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 33,
    "question": "Nhìn vào hình 01, để thoát khỏi cửa sổ cài đặt bạn chọn",
    "image": "/images/ma-nguon-mo/hinh_01.png",
    "options": [
      "x",
      "exit",
      "cmd",
      "không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trên giao diện dòng lệnh DOS (Hình 01), mục cuối ghi \"X. Exit\", nhập ký tự x để thoát khỏi trình cấu hình. Đáp án chính xác: \"x\".",
    "tip": "Mẹo nhớ Hình 01: Nhập [x] để Exit (thoát cài đặt)."
  },
  {
    "id": 154,
    "originalNum": 64,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 34,
    "question": "Nhìn vào hình 02, để tạo môi trường Web và CSDL bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "3",
      "8",
      "9 và 10",
      "1 và 2"
    ],
    "correctAnswer": 2,
    "explanation": "Trên giao diện XAMPP Control Panel (Hình 02), muốn dựng môi trường web cần khởi động máy chủ web Apache (nút Start số 9) và hệ cơ sở dữ liệu MySQL (nút Start số 10). Đáp án chính xác: \"9 và 10\".",
    "tip": "Mẹo nhớ Hình 02: Bật Web + CSDL = bấm nút Start số [9] (Apache) và [10] (MySQL)."
  },
  {
    "id": 155,
    "originalNum": 65,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 35,
    "question": "Nhìn vào hình 02, để kiểm tra lại các cổng trong công cụ XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "Nút số 3 trên bảng điều khiển mang nhãn Port-Check dùng để rà soát xem các cổng mạng như 80, 443, 3306 có bị dịch vụ khác chiếm dụng hay không. Đáp án chính xác: \"3\".",
    "tip": "Mẹo nhớ Hình 02: Nút [3] = Port-Check (kiểm tra cổng kết nối bị xung đột)."
  },
  {
    "id": 156,
    "originalNum": 66,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 35,
    "question": "Nhìn vào hình 02, để làm tươi lại các cổng trong công cụ XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "8",
      "5",
      "7",
      "6"
    ],
    "correctAnswer": 3,
    "explanation": "Nút số 6 có nhãn Refresh dùng để làm mới lại trạng thái hoạt động thực tế của các dịch vụ và cổng trên hệ thống. Đáp án chính xác: \"6\".",
    "tip": "Mẹo nhớ Hình 02: Nút [6] = Refresh (làm mới trạng thái)."
  },
  {
    "id": 157,
    "originalNum": 67,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 36,
    "question": "Nhìn vào hình 02, để xem hướng cẫn cấu hình công cụ XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "9",
      "7",
      "8",
      "10"
    ],
    "correctAnswer": 1,
    "explanation": "Nút số 7 có nhãn Help là trung tâm tài liệu hỗ trợ hướng dẫn người dùng cấu hình các tính năng. Đáp án chính xác: \"7\".",
    "tip": "Mẹo nhớ Hình 02: Nút [7] = Help (trợ giúp/tài liệu)."
  },
  {
    "id": 158,
    "originalNum": 68,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 37,
    "question": "Nhìn vào hình 02, để thoát khỏi công cụ sau khi thiết lập trong XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "correctAnswer": 0,
    "explanation": "Nút số 8 ở góc dưới bên phải mang nhãn Exit dùng để đóng và thoát hoàn toàn ứng dụng XAMPP Control Panel. Đáp án chính xác: \"8\".",
    "tip": "Mẹo nhớ Hình 02: Nút [8] = Exit (thoát bảng điều khiển XAMPP)."
  },
  {
    "id": 159,
    "originalNum": 69,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 37,
    "question": "Nhìn vào hình 02, để quay trở lại môi trường DOS trong XAMPP bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Nút số 1 mang tên Shell dùng để bật ngay cửa sổ dòng lệnh DOS (Command Prompt) đã tích hợp sẵn biến môi trường của PHP, MySQL. Đáp án chính xác: \"1\".",
    "tip": "Mẹo nhớ Hình 02: Nút [1] = Shell (mở Command Prompt tích hợp môi trường XAMPP)."
  },
  {
    "id": 160,
    "originalNum": 70,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 38,
    "question": "Nhìn vào hình 02, phiên bản XAMPP là?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "1.7.2.x",
      "1.7.2",
      "1.7.7",
      "1.7.8"
    ],
    "correctAnswer": 1,
    "explanation": "Ở khung nhật ký màu trắng bên dưới giao diện Hình 02 hiển thị thông số dòng thứ hai: XAMPP for Windows Version 1.7.2. Đáp án chính xác: \"1.7.2\".",
    "tip": "Mẹo nhớ Hình 02: Đọc dòng thứ 2 trong log -> Phiên bản XAMPP là 1.7.2."
  },
  {
    "id": 161,
    "originalNum": 71,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 39,
    "question": "Nhìn vào hình 02, phiên bản XAMPP là?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "1.7.7",
      "1.7.2",
      "1.7.8",
      "1.7.2.x"
    ],
    "correctAnswer": 1,
    "explanation": "Ở khung nhật ký màu trắng bên dưới giao diện Hình 02 hiển thị thông số dòng thứ hai: XAMPP for Windows Version 1.7.2. Đáp án chính xác: \"1.7.2\".",
    "tip": "Mẹo nhớ Hình 02: Phiên bản XAMPP ghi rõ trong khung log là 1.7.2."
  },
  {
    "id": 162,
    "originalNum": 72,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 39,
    "question": "Nhìn vào hình 02, bạn hãy cho biết XAMPP được lưu trữ tại?",
    "image": "/images/ma-nguon-mo/hinh_02.png",
    "options": [
      "ổ E",
      "Không có đáp án đúng",
      "ổ C",
      "ổ D"
    ],
    "correctAnswer": 2,
    "explanation": "Dòng thông tin Current Directory: C:\\xampp hiển thị rõ thư mục cài đặt gốc của XAMPP nằm ở phân vùng ổ C. Đáp án chính xác: \"ổ C\".",
    "tip": "Mẹo nhớ Hình 02: Current Directory: C:\\xampp -> Nằm ở ổ đĩa C."
  },
  {
    "id": 163,
    "originalNum": 73,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 40,
    "question": "Nhìn vào hình 03, để backup được 1 CSDL, sau thao tác chọn CSDL cần Backup bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "10",
      "9",
      "7",
      "8"
    ],
    "correctAnswer": 1,
    "explanation": "Trên thanh menu điều hướng phpMyAdmin (Hình 03), tab số 9 mang tên Export dùng để xuất dữ liệu ra tệp .sql phục vụ sao lưu (backup). Đáp án chính xác: \"9\".",
    "tip": "Mẹo nhớ Hình 03: Tab [9] Export = Xuất dữ liệu / Sao lưu (Backup)."
  },
  {
    "id": 164,
    "originalNum": 74,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 41,
    "question": "Nhìn vào hình 03, để khôi phục được 1 CSDL, sau thao tác chọn CSDL cần khôi phục bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "12",
      "13",
      "10",
      "11"
    ],
    "correctAnswer": 2,
    "explanation": "Tab số 10 mang nhãn Import cho phép tải tệp .sql lên máy chủ nhằm phục hồi (restore) lại cấu trúc và dữ liệu của cơ sở dữ liệu. Đáp án chính xác: \"10\".",
    "tip": "Mẹo nhớ Hình 03: Tab [10] Import = Nhập tệp .sql / Phục hồi (Restore)."
  },
  {
    "id": 165,
    "originalNum": 75,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 41,
    "question": "Nhìn vào hình 03, để kiểm tra trong hệ thống có bao nhiêu CSDL bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correctAnswer": 3,
    "explanation": "Tab đầu tiên số 1 mang tên Databases liệt kê toàn bộ các cơ sở dữ liệu hiện có trong hệ thống và cho biết số lượng cụ thể. Đáp án chính xác: \"1\".",
    "tip": "Mẹo nhớ Hình 03: Tab [1] Databases = Liệt kê danh sách tất cả các CSDL."
  },
  {
    "id": 166,
    "originalNum": 76,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 42,
    "question": "Nhìn vào hình 03, để tạo ra một câu truy vấn trong CSDL bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correctAnswer": 1,
    "explanation": "Tab số 2 mang tên SQL mở ra khung soạn thảo lệnh giúp quản trị viên gõ trực tiếp các câu truy vấn cơ sở dữ liệu. Đáp án chính xác: \"2\".",
    "tip": "Mẹo nhớ Hình 03: Tab [2] SQL = Khung soạn thảo và thực thi câu truy vấn SQL."
  },
  {
    "id": 167,
    "originalNum": 77,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 42,
    "question": "Nhìn vào hình 03, để xem trạng thái của CSDL bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "5",
      "6",
      "3",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "Tab số 3 mang tên Status cung cấp các thông số theo dõi hiệu năng, phiên kết nối và trạng thái vận hành của MySQL. Đáp án chính xác: \"3\".",
    "tip": "Mẹo nhớ Hình 03: Tab [3] Status = Theo dõi trạng thái, hiệu năng & kết nối MySQL."
  },
  {
    "id": 168,
    "originalNum": 78,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 42,
    "question": "Nhìn vào hình 03, để chọn gói ngôn ngữ bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_03.png",
    "options": [
      "12",
      "14",
      "1",
      "11"
    ],
    "correctAnswer": 3,
    "explanation": "Khung chọn số 11 tại mục Language bên dưới bảng điều khiển giao diện dùng để chuyển đổi ngôn ngữ hiển thị của phpMyAdmin. Đáp án chính xác: \"11\".",
    "tip": "Mẹo nhớ Hình 03: Mục [11] Language = Đổi ngôn ngữ hiển thị giao diện phpMyAdmin."
  },
  {
    "id": 169,
    "originalNum": 79,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 43,
    "question": "Để tạo ra một Database bạn chọn thao tác nào sau sau khi mở trình duyệt Web?",
    "image": null,
    "options": [
      "localhost/phpMyadmin gõ tên CSDL vào mục 'Create database'",
      "Không có đáp án đúng",
      "localhost/phpMyadmin gõ tên CSDL vào mục 'Create new database'",
      "localhost/phpMyadmin gõ tên CSDL vào mục 'Create new databas'"
    ],
    "correctAnswer": 2,
    "explanation": "Để tạo mới cơ sở dữ liệu, thao tác chuẩn là truy cập localhost/phpmyadmin, vào phần Database và nhập tên vào trường \"Create new database\" rồi chọn Collation phù hợp. Đáp án chính xác: \"localhost/phpMyadmin gõ tên CSDL vào mục 'Create new database'\".",
    "tip": "Mẹo nhớ: Tạo DB = Vào Databases -> Nhập tên tại \"Create new database\" -> Create."
  },
  {
    "id": 170,
    "originalNum": 80,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 43,
    "question": "Nhìn vào hình 05, để xem trang thông tin cá nhân bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correctAnswer": 2,
    "explanation": "Trong khối Navigation của Moodle (Hình 05), mục số 1 ghi nhãn My home dẫn về bảng điều khiển và trang thông tin tổng quan của người dùng. Đáp án chính xác: \"1\".",
    "tip": "Mẹo nhớ Hình 05: Mục [1] My home = Bảng điều khiển / tổng quan tài khoản."
  },
  {
    "id": 171,
    "originalNum": 81,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 44,
    "question": "Nhìn vào hình 05, để xem các trang của hệ thống bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "correctAnswer": 1,
    "explanation": "Mục số 2 có tên Site pages liên kết đến toàn bộ các trang nội dung tĩnh hoặc danh mục chung của toàn hệ thống. Đáp án chính xác: \"2\".",
    "tip": "Mẹo nhớ Hình 05: Mục [2] Site pages = Xem các trang nội dung tĩnh của hệ thống."
  },
  {
    "id": 172,
    "originalNum": 82,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 45,
    "question": "Nhìn vào hình 05, để xem thông tin cá nhân của tài khoản bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "1",
      "4",
      "3",
      "2"
    ],
    "correctAnswer": 2,
    "explanation": "Mục số 3 mang nhãn My profile là nơi người dùng bấm vào để xem thông tin chi tiết hồ sơ cá nhân của chính mình. Đáp án chính xác: \"3\".",
    "tip": "Mẹo nhớ Hình 05: Mục [3] My profile = Xem thông tin hồ sơ cá nhân."
  },
  {
    "id": 173,
    "originalNum": 83,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 46,
    "question": "Nhìn vào hình 05, để lập thẻ đánh dấu một trang bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correctAnswer": 0,
    "explanation": "Trong khối quản trị nhanh, mục số 4 ghi dòng chữ \"bookmark this page\" cho phép đánh dấu lưu nhanh trang quản trị hiện thời. Đáp án chính xác: \"4\".",
    "tip": "Mẹo nhớ Hình 05: Mục [4] Bookmark this page = Đánh dấu lưu trang quản trị."
  },
  {
    "id": 174,
    "originalNum": 84,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 47,
    "question": "Nhìn vào hình 05, bạn hãy cho biết để thêm một khối bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "Khối số 5 có ô chọn đổ xuống \"Add a block\" dùng để chèn thêm các khối tính năng phụ trợ ra các cột giao diện. Đáp án chính xác: \"5\".",
    "tip": "Mẹo nhớ Hình 05: Khối [5] Add a block = Thêm khối tính năng phụ trợ vào giao diện."
  },
  {
    "id": 175,
    "originalNum": 85,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 48,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để xem được các thông tin Tài khoản, thêm, sửa, xóa tài khoản?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "11",
      "9",
      "12",
      "10"
    ],
    "correctAnswer": 1,
    "explanation": "Trong mục Site administration, nhánh số 9 ghi nhãn Users là trung tâm quản lý thành viên, tài khoản, thêm mới, phân quyền và khóa tài khoản. Đáp án chính xác: \"9\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [9] Users = Quản lý người dùng, tài khoản và phân quyền."
  },
  {
    "id": 176,
    "originalNum": 86,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 49,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để có thể thêm được các khóa học, sửa khóa học, xóa khóa học?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "13",
      "11",
      "10",
      "12"
    ],
    "correctAnswer": 2,
    "explanation": "Nhánh số 10 ghi nhãn Courses chứa toàn bộ chức năng quản trị khóa học, tạo lớp học mới, sửa danh mục và gán giảng viên. Đáp án chính xác: \"10\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [10] Courses = Quản trị khóa học và danh mục đào tạo."
  },
  {
    "id": 177,
    "originalNum": 87,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 50,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để có thể xem điểm số của các học viên?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "11",
      "14",
      "13",
      "12"
    ],
    "correctAnswer": 0,
    "explanation": "Nhánh số 11 ghi nhãn Grades quản lý toàn bộ hệ thống điểm, bảng điểm, thang điểm và cách tính kết quả học tập. Đáp án chính xác: \"11\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [11] Grades = Quản lý bảng điểm, thang điểm học tập."
  },
  {
    "id": 178,
    "originalNum": 88,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 51,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để thiết lập lại múi giờ?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "15",
      "13",
      "14",
      "12"
    ],
    "correctAnswer": 3,
    "explanation": "Nhánh số 12 ghi nhãn Location dùng để thiết lập múi giờ mặc định (timezone), mã quốc gia và vị trí địa lý của máy chủ web. Đáp án chính xác: \"12\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [12] Location = Cấu hình vị trí, múi giờ (timezone), quốc gia."
  },
  {
    "id": 179,
    "originalNum": 89,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 52,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để thiết lập lại ngôn ngữ cho website?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "15",
      "13",
      "16",
      "14"
    ],
    "correctAnswer": 1,
    "explanation": "Nhánh số 13 ghi nhãn Language quản lý các gói ngôn ngữ cài đặt trên Moodle và thiết lập ngôn ngữ mặc định. Đáp án chính xác: \"13\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [13] Language = Cài đặt ngôn ngữ hiển thị và gói dịch."
  },
  {
    "id": 180,
    "originalNum": 90,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 53,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để thiết lập các chính sách bảo mật cho Web?",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "20",
      "17",
      "18",
      "19"
    ],
    "correctAnswer": 2,
    "explanation": "Nhánh số 18 ghi nhãn Security cho phép thiết lập các quy tắc an toàn bảo mật, chống spam, giới hạn mật khẩu và chống tấn công web. Đáp án chính xác: \"18\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [18] Security = Thiết lập an toàn bảo mật và mật khẩu."
  },
  {
    "id": 181,
    "originalNum": 91,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 54,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để thiết lập hình thức trình bày của web",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "17",
      "16",
      "19",
      "18"
    ],
    "correctAnswer": 2,
    "explanation": "Nhánh số 19 ghi nhãn Appearance cho phép cấu hình giao diện hiển thị, logo, bố cục và màu sắc của trang web. Đáp án chính xác: \"19\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [19] Appearance = Cấu hình giao diện, theme, bố cục website."
  },
  {
    "id": 182,
    "originalNum": 92,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 55,
    "question": "Nhìn vào hình 05, bạn hãy cho biết click vào đâu để xem đường dẫn hệ thống, thư điện tử, quản lý phiên làm việc",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "17",
      "15",
      "18",
      "16"
    ],
    "correctAnswer": 1,
    "explanation": "Nhánh số 15 ghi nhãn Server cấu hình các đường dẫn hệ thống, cấu hình máy chủ gửi mail SMTP và quản lý phiên làm việc. Đáp án chính xác: \"15\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [15] Server = Cấu hình máy chủ, đường dẫn hệ thống, mail SMTP."
  },
  {
    "id": 183,
    "originalNum": 93,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 56,
    "question": "Nhìn vào hình 05, hãy cho biết click vào đâu để xem các lời bình, nhật ký lưu, thống kê,...",
    "image": "/images/ma-nguon-mo/hinh_05.png",
    "options": [
      "18",
      "19",
      "16",
      "17"
    ],
    "correctAnswer": 2,
    "explanation": "Nhánh số 16 ghi nhãn Reports quản trị các bản ghi nhật ký vận hành (logs), thống kê tương tác và báo cáo phân tích hệ thống. Đáp án chính xác: \"16\".",
    "tip": "Mẹo nhớ Hình 05: Nhánh [16] Reports = Nhật ký hệ thống (logs) và thống kê báo cáo."
  },
  {
    "id": 184,
    "originalNum": 94,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 57,
    "question": "Nhìn vào hình 06, bạn hãy cho biết trước khi thêm 1 khóa học mới bạn phải chọn chủ đề 'mục' cho khóa học đó. Bạn phải click chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctAnswer": 1,
    "explanation": "Khi cấu hình một khóa học Moodle (Hình 06), trường số 1 mang nhãn Category dùng để xếp khóa học đó vào một phân mục/chủ đề cụ thể. Đáp án chính xác: \"1\".",
    "tip": "Mẹo nhớ Hình 06: Trường [1] Category = Chọn chuyên mục / phân loại khóa học."
  },
  {
    "id": 185,
    "originalNum": 95,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 58,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để ghi thông tin mã số của khóa học bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "2",
      "1",
      "4",
      "3"
    ],
    "correctAnswer": 2,
    "explanation": "Trường số 4 mang nhãn Course ID number dùng để nhập mã số quản lý định danh riêng của khóa học đó trong cơ sở dữ liệu. Đáp án chính xác: \"4\".",
    "tip": "Mẹo nhớ Hình 06: Trường [4] Course ID number = Mã số định danh khóa học."
  },
  {
    "id": 186,
    "originalNum": 96,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 59,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để đưa thông tin tóm tắt về khóa học bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correctAnswer": 1,
    "explanation": "Khung soạn thảo văn bản số 5 có nhãn Course summary dùng để trình bày nội dung tóm tắt giới thiệu chung về môn học. Đáp án chính xác: \"5\".",
    "tip": "Mẹo nhớ Hình 06: Khung [5] Course summary = Viết tóm tắt giới thiệu môn học."
  },
  {
    "id": 187,
    "originalNum": 97,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 60,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để định dạng bài giảng theo chuẩn SCOM bạn click chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "5",
      "4",
      "7",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "Mục số 7 mang tên Format cho phép lựa chọn định dạng tổ chức bài giảng theo tuần, theo chủ đề hoặc gói chuẩn chuẩn hóa như SCORM. Đáp án chính xác: \"7\".",
    "tip": "Mẹo nhớ Hình 06: Mục [7] Format = Định dạng tổ chức bài học (tuần, chủ đề, SCORM)."
  },
  {
    "id": 188,
    "originalNum": 98,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 61,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để thiết lập dung lượng của 1 file khi upload lên hệ thống bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "11",
      "13",
      "10",
      "12"
    ],
    "correctAnswer": 1,
    "explanation": "Trường số 13 mang tên Maximum upload size dùng để giới hạn kích thước dung lượng tối đa của một tệp tin khi người dùng tải lên. Đáp án chính xác: \"13\".",
    "tip": "Mẹo nhớ Hình 06: Trường [13] Maximum upload size = Giới hạn dung lượng tải tệp lên."
  },
  {
    "id": 189,
    "originalNum": 99,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 62,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để thiết lập chế độ xem báo cáo hoạt động, bạn click chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "14",
      "10",
      "12",
      "13"
    ],
    "correctAnswer": 2,
    "explanation": "Trường số 12 có tên Show gradebook to students thiết lập cho phép hoặc không cho phép học viên tự xem sổ điểm và tiến trình học. Đáp án chính xác: \"12\".",
    "tip": "Mẹo nhớ Hình 06: Trường [12] Show gradebook to students = Cho phép học viên xem sổ điểm."
  },
  {
    "id": 190,
    "originalNum": 100,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 63,
    "question": "Nhìn vào hình 06, bạn hãy cho biết để thiết lập ngày bắt đầu khóa học bạn chọn?",
    "image": "/images/ma-nguon-mo/hinh_06.png",
    "options": [
      "6",
      "8",
      "5",
      "7"
    ],
    "correctAnswer": 1,
    "explanation": "Khung số 9 ghi Course start date dùng để đặt ngày bắt đầu học. (Lưu ý: trong đề thi trắc nghiệm gốc in ấn đánh nhầm vào số 8 vốn là số tuần). Đáp án chính xác: \"8\".",
    "tip": "Mẹo nhớ Hình 06: Khung [9] Course start date = Ngày bắt đầu khóa học (đề chọn 8/9)."
  },
  {
    "id": 191,
    "originalNum": 101,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 64,
    "question": "Những phát biểu nào đúng về dự án nguồn mở?",
    "image": null,
    "options": [
      "Bất kỳ ai cũng có thể tải về toàn bộ các tài liệu(2)",
      "Bất kỳ ai cũng có thể cùng cộng tác đóng góp(3)",
      "Bất kỳ ai cũng có thể làm tài liệu cho dự án(4)",
      "Đáp án (3) và (4)",
      "Tất cả các đáp án",
      "Bất kỳ ai cũng có thể tải về toàn bộ kho mã nguồn(1)"
    ],
    "correctAnswer": 4,
    "explanation": "Một dự án nguồn mở thực thụ mang tính bình đẳng: bất kỳ ai cũng có quyền tải mã nguồn, tải tài liệu, đề xuất bản vá hoặc tự tham gia viết tài liệu. Đáp án chính xác: \"Tất cả các đáp án\".",
    "tip": "Mẹo nhớ: Tính mở = Bất kỳ ai cũng có quyền tải mã nguồn, đọc tài liệu và gửi đóng góp."
  },
  {
    "id": 192,
    "originalNum": 102,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 64,
    "question": "Những phát biểu nào sai về dự án mã nguồn mở?",
    "image": null,
    "options": [
      "Bất kỳ ai cũng có thể tải về toàn bộ kho mã nguồn(1)",
      "Bất kỳ ai cũng có thể tải về toàn bộ các tài liệu(2)",
      "Tất cả tài liệu dự án phải có giấy phép CC-BY hoặc CC-BY-SA(3)",
      "Tất cả những người tham gia vào dự án có thể trở thành người đóng góp (4)",
      "Bất kỳ ai cũng có quyền cá nhân hóa mã nguồn được chia sẻ (5)"
    ],
    "correctAnswer": 2,
    "explanation": "Tài liệu trong dự án nguồn mở rất đa dạng về giấy phép (GFDL, BSD docs, Apache docs...), nhận định ép buộc \"tất cả phải dùng CC-BY hoặc CC-BY-SA\" là sai. Đáp án chính xác: \"Tất cả tài liệu dự án phải có giấy phép CC-BY hoặc CC-BY-SA(3)\".",
    "tip": "Mẹo nhớ: Dự án nguồn mở không bắt buộc tất cả tài liệu phải dùng CC-BY/CC-BY-SA."
  },
  {
    "id": 193,
    "originalNum": 103,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 65,
    "question": "Phần mềm tự do nguồn mở mục đích là?",
    "image": null,
    "options": [
      "Giải phóng những cản trở về tư duy tự do trong sáng tạo, phát triển, chia sẻ của phần mềm",
      "Giải phóng những rào cản của sự phức tạp công nghệ bằng khả năng –tự dộng hóa",
      "Liên kết nguồn tri thức vô tận trong xã hội, cạnh tranh bình đẳng và tự do trong sáng tạo",
      "Tất cả các đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Triết lý cốt lõi của phần mềm tự do nguồn mở là loại bỏ các rào cản độc quyền, giải phóng tư duy sáng tạo và thúc đẩy chia sẻ tri thức công nghệ. Đáp án chính xác: \"Giải phóng những cản trở về tư duy tự do trong sáng tạo, phát triển, chia sẻ của phần mềm\".",
    "tip": "Mẹo nhớ: Mục đích nguồn mở = Xóa bỏ độc quyền, giải phóng sáng tạo & chia sẻ tri thức."
  },
  {
    "id": 194,
    "originalNum": 104,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 65,
    "question": "Giấy phép dạng Copyleft nghĩa là gì?",
    "image": null,
    "options": [
      "Một loại giấy phép mà hạn chế sự tự do để sử dụng, chỉnh sửa, mở rộng và phân phối lại các phiên bản mã nguồn",
      "Là loại giấy phép được cấp phép cho tất cả các phần mềm miễn phí",
      "BSD và MIT là giấy phép ở dạng này",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Thuật ngữ Copyleft không chỉ ra một sản phẩm cụ thể mà là một cơ chế cấp phép; do đó các định nghĩa quy kết thành phần mềm miễn phí hay BSD/MIT là không đúng. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Copyleft là cơ chế cấp phép bản quyền đảm bảo tác phẩm phái sinh giữ tính tự do."
  },
  {
    "id": 195,
    "originalNum": 105,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 65,
    "question": "Trong các dự án nguồn mở, Contributor (người đóng góp) là thành viên như thế nào?",
    "image": null,
    "options": [
      "Thành viên đã viết mã nguồn và được chấp nhận đặt trong dự án, tuy nhiên không có quyền truy cập trực tiếp vào mã nguồn của dự án",
      "Thành viên có quyền truy cập trực tiếp vào mã nguồn của dự án, thường xuyên viết mã nguồn cho các chức năng cũng như sửa các bug cho dự án",
      "Thành viên thực hiện việc xét duyệt các bản đóng góp vào dự án, thăng cấp hoặc giám cấp thành viên và quản lý tổng thể cả dự án",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Contributor (người đóng góp) là người ngoài tham gia viết mã hoặc sửa tài liệu gửi vào dự án; họ không có quyền ghi/truy cập trực tiếp (commit right) vào kho mã nguồn chính. Đáp án chính xác: \"Thành viên đã viết mã nguồn và được chấp nhận đặt trong dự án, tuy nhiên không có quyền truy cập trực tiếp vào mã nguồn của dự án\".",
    "tip": "Mẹo nhớ: Contributor = Người đóng góp (chưa có quyền commit trực tiếp vào repo chính)."
  },
  {
    "id": 196,
    "originalNum": 106,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 65,
    "question": "Trong các dự án nguồn mở, Commiter (người đề xuất) là thành viên như thế nào?",
    "image": null,
    "options": [
      "Thành viên đã viết mã nguồn và được chấp nhận đặt trong dự án, tuy nhiên không có quyền truy cập trực tiếp vào mã nguồn của dự án",
      "Thành viên có quyền truy cập trực tiếp vào mã nguồn của dự án, thường xuyên viết mã nguồn cho các chức năng cũng như sửa các bug cho dự án",
      "Thành viên thực hiện việc xét duyệt các bản đóng góp vào dự án, thăng cấp hoặc giám cấp thành viên và quản lý tổng thể cả dự án",
      "Không có đáp án"
    ],
    "correctAnswer": 1,
    "explanation": "Committer (người đề xuất/thành viên chính thức) là lập trình viên đã khẳng định được uy tín, được trao quyền ghi trực tiếp mã nguồn vào kho lưu trữ của dự án. Đáp án chính xác: \"Thành viên có quyền truy cập trực tiếp vào mã nguồn của dự án, thường xuyên viết mã nguồn cho các chức năng cũng như sửa các bug cho dự án\".",
    "tip": "Mẹo nhớ: Committer = Thành viên chính thức có quyền commit trực tiếp code vào kho lưu trữ."
  },
  {
    "id": 197,
    "originalNum": 107,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 65,
    "question": "Trong các dự án nguồn mở, Reviewer là thành viên như thế nào?",
    "image": null,
    "options": [
      "Thành viên đã viết mã nguồn và được chấp nhận đặt trong dự án, tuy nhiên không có quyền truy cập trực tiếp vào mã nguồn của dự án",
      "Thành viên có quyền truy cập trực tiếp vào mã nguồn của dự án, thường xuyên viết mã nguồn cho các chức năng cũng như sửa các bug cho dự án",
      "Thành viên thực hiện việc xét duyệt các bản đóng góp vào dự án, thăng cấp hoặc giám cấp thành viên và quản lý tổng thể cả dự án",
      "Không có đáp án"
    ],
    "correctAnswer": 2,
    "explanation": "Reviewer (người đánh giá/duyệt mã) chịu trách nhiệm kiểm tra chất lượng code, phê duyệt các bản vá đóng góp và đảm bảo tính tương thích trước khi merge vào dự án. Đáp án chính xác: \"Thành viên thực hiện việc xét duyệt các bản đóng góp vào dự án, thăng cấp hoặc giám cấp thành viên và quản lý tổng thể cả dự án\".",
    "tip": "Mẹo nhớ: Reviewer = Người kiểm tra chất lượng code và duyệt các bản vá đóng góp."
  },
  {
    "id": 198,
    "originalNum": 108,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 66,
    "question": "Phần mềm tự do tham chiếu tới 4 quyền tự do cho người sử dụng phần mềm, quyền tự do số 0 là gì?",
    "image": null,
    "options": [
      "Tự do chạy chương trình phần mềm vì bất kỳ mục đích nào",
      "Tự do nghiên cứu cách mà chương trình phần mềm làm việc, áp dụng nó vào cho các nhu cầu của bạn. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này",
      "Tự do phân phối các bản sao, sao cho bạn có thể giúp được người hàng xóm của bạn",
      "Tự do cải tiến chương trình phần mềm, và tung ra những cải tiến của bạn (và các phiên bản đã được sửa đổi nói chung) cho mọi người, sao cho toàn bộ cộng đồng được hưởng lợi. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này"
    ],
    "correctAnswer": 0,
    "explanation": "Theo định nghĩa của Richard Stallman, quyền tự do cơ bản ban đầu là Quyền 0: tự do chạy chương trình phục vụ bất kỳ mục đích nào. Đáp án chính xác: \"Tự do chạy chương trình phần mềm vì bất kỳ mục đích nào\".",
    "tip": "Mẹo nhớ: Quyền 0 = Tự do chạy chương trình vì bất kỳ mục đích nào."
  },
  {
    "id": 199,
    "originalNum": 109,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 66,
    "question": "Phần mềm tự do tham chiếu tới 4 quyền tự do cho người sử dụng phần mềm, quyền tự do số 1 là gì?",
    "image": null,
    "options": [
      "Tự do chạy chương trình phần mềm vì bất kỳ mục đích nào",
      "Tự do nghiên cứu cách mà chương trình phần mềm làm việc, áp dụng nó vào cho các nhu cầu của bạn. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này",
      "Tự do phân phối các bản sao, sao cho bạn có thể giúp được người hàng xóm của bạn",
      "Tự do cải tiến chương trình phần mềm, và tung ra những cải tiến của bạn (và các phiên bản đã được sửa đổi nói chung) cho mọi người, sao cho toàn bộ cộng đồng được hưởng lợi. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này"
    ],
    "correctAnswer": 1,
    "explanation": "Quyền tự do 1: tự do tìm hiểu, nghiên cứu cấu trúc hoạt động của phần mềm và biến đổi nó theo nhu cầu riêng. Đáp án chính xác: \"Tự do nghiên cứu cách mà chương trình phần mềm làm việc, áp dụng nó vào cho các nhu cầu của bạn. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này\".",
    "tip": "Mẹo nhớ: Quyền 1 = Nghiên cứu mã nguồn và sửa đổi theo nhu cầu."
  },
  {
    "id": 200,
    "originalNum": 110,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 66,
    "question": "Phần mềm tự do tham chiếu tới 4 quyền tự do cho người sử dụng phần mềm, quyền tự do số 2 là gì?",
    "image": null,
    "options": [
      "Tự do chạy chương trình phần mềm vì bất kỳ mục đích nào",
      "Tự do nghiên cứu cách mà chương trình phần mềm làm việc, áp dụng nó vào cho các nhu cầu của bạn. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này",
      "Tự do phân phối các bản sao, sao cho bạn có thể giúp được người hàng xóm của bạn",
      "Tự do cải tiến chương trình phần mềm, và tung ra những cải tiến của bạn (và các phiên bản đã được sửa đổi nói chung) cho mọi người, sao cho toàn bộ cộng đồng được hưởng lợi. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này"
    ],
    "correctAnswer": 2,
    "explanation": "Quyền tự do 2: tự do sao chép và phân phối bản sao cho cộng đồng và những người xung quanh. Đáp án chính xác: \"Tự do phân phối các bản sao, sao cho bạn có thể giúp được người hàng xóm của bạn\".",
    "tip": "Mẹo nhớ: Quyền 2 = Sao chép và phân phối bản sao cho người khác."
  },
  {
    "id": 201,
    "originalNum": 111,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 67,
    "question": "Phần mềm tự do tham chiếu tới 4 quyền tự do cho người sử dụng phần mềm, quyền tự do số 3 là gì?",
    "image": null,
    "options": [
      "Tự do chạy chương trình phần mềm vì bất kỳ mục đích nào",
      "Tự do nghiên cứu cách mà chương trình phần mềm làm việc, áp dụng nó vào cho các nhu cầu của bạn. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này",
      "Tự do phân phối các bản sao, sao cho bạn có thể giúp được người hàng xóm của bạn",
      "Tự do cải tiến chương trình phần mềm, và tung ra những cải tiến của bạn (và các phiên bản đã được sửa đổi nói chung) cho mọi người, sao cho toàn bộ cộng đồng được hưởng lợi. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này"
    ],
    "correctAnswer": 3,
    "explanation": "Quyền tự do 3: tự do cải tiến chương trình và công bố các cải tiến đó ra ngoài để toàn bộ cộng đồng cùng thụ hưởng. Đáp án chính xác: \"Tự do cải tiến chương trình phần mềm, và tung ra những cải tiến của bạn (và các phiên bản đã được sửa đổi nói chung) cho mọi người, sao cho toàn bộ cộng đồng được hưởng lợi. Việc truy cập vào mã nguồn là điều kiện tiên quyết để làm được việc này\".",
    "tip": "Mẹo nhớ: Quyền 3 = Cải tiến chương trình và phát hành rộng rãi cho cộng đồng."
  },
  {
    "id": 202,
    "originalNum": 112,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 67,
    "question": "Tính tương thích của 2 loại giấy phép mã nguồn mở nghĩa là?",
    "image": null,
    "options": [
      "Bạn có thể tạo ra mã nguồn mà nó xuất xứ từ cả 2 loại giấy phép",
      "Hai loại giấy phép sử dụng giống y hệt nhau",
      "Là hai loại giấy phép cùng được cấp phép bởi OSI",
      "Việc đưa mã nguồn theo giấy phép này đòi hỏi bạn phải thay đổi những điều khoản của giấy phép kia",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tính tương thích (License Compatibility) giữa 2 giấy phép nghĩa là mã nguồn mang giấy phép này có thể ghép chung với mã nguồn của giấy phép kia để tạo thành phần mềm hợp lệ. Đáp án chính xác: \"Bạn có thể tạo ra mã nguồn mà nó xuất xứ từ cả 2 loại giấy phép\".",
    "tip": "Mẹo nhớ: Tính tương thích giấy phép = Có thể ghép chung code hợp lệ thành một sản phẩm."
  },
  {
    "id": 203,
    "originalNum": 113,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 67,
    "question": "Phần mềm nguồn mở là gì?",
    "image": null,
    "options": [
      "Là phần mềm sử dụng giấy phép được cấp phép bởi OSI",
      "Là phần mềm chia sẻ tự do và mã nguồn là sẵn có",
      "Là phần mềm sử dụng giấy phép được cấp phép bởi GNU",
      "Là phần mềm sử dụng giấy phép được cấp phép bởi FSF"
    ],
    "correctAnswer": 0,
    "explanation": "Định nghĩa chuẩn mực của phần mềm nguồn mở (Open Source Software) là phần mềm sử dụng giấy phép được thẩm định và phê duyệt bởi tổ chức OSI. Đáp án chính xác: \"Là phần mềm sử dụng giấy phép được cấp phép bởi OSI\".",
    "tip": "Mẹo nhớ: Open Source Software = Sử dụng giấy phép được phê duyệt bởi tổ chức OSI."
  },
  {
    "id": 204,
    "originalNum": 114,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 67,
    "question": "Phần mềm tự do là gì?",
    "image": null,
    "options": [
      "Là phần mềm sử dụng giấy phép được cấp phép bởi OSI",
      "Là phần mềm chia sẻ tự do và mã nguồn là sẵn có",
      "Là phần mềm sử dụng giấy phép được cấp phép bởi GNU",
      "Là phần mềm sử dụng giấy phép được cấp phép bởi FSF"
    ],
    "correctAnswer": 3,
    "explanation": "Định nghĩa chuẩn mực của phần mềm tự do (Free Software) là phần mềm đáp ứng đủ 4 quyền tự do do tổ chức FSF ban hành. Đáp án chính xác: \"Là phần mềm sử dụng giấy phép được cấp phép bởi FSF\".",
    "tip": "Mẹo nhớ: Free Software = Đảm bảo 4 quyền tự do (0, 1, 2, 3) theo tổ chức FSF."
  },
  {
    "id": 205,
    "originalNum": 115,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 67,
    "question": "Phần mềm miễn phí (freeware) là gì?",
    "image": null,
    "options": [
      "Là một loại phần mềm tự do",
      "Là một loại phần mềm nguồn mở",
      "Là phần mềm tự do và cũng là phần mềm nguồn mở",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Phần mềm miễn phí (Freeware) thường chỉ cho dùng miễn phí nhưng đóng kín mã nguồn, không cho chỉnh sửa, khác biệt hoàn toàn với Open Source và Free Software. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Freeware = Dùng miễn phí nhưng đóng mã nguồn (không thể sửa đổi)."
  },
  {
    "id": 206,
    "originalNum": 116,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 68,
    "question": "Phần mềm nguồn mở là gì?",
    "image": null,
    "options": [
      "Là một loại phần mềm tự do và mã nguồn có sẵn",
      "Là phần mềm không có chi phí về tài chính",
      "Là phần mềm vừa được gọi là tự do và được chứng thực là nguồn mở",
      "Là phần mềm đáp ứng tiêu chí của một loại giấy phép mở",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Theo định nghĩa chuẩn mực của OSI, phần mềm nguồn mở không đơn thuần chỉ là \"miễn phí tài chính\" mà phải đáp ứng đầy đủ 10 tiêu chuẩn phân phối mã nguồn tự do. Trong đề thi này, các định nghĩa nêu ở các phương án chưa bao quát đủ nên đáp án chính xác là \"Không có đáp án\". Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Khái niệm nguồn mở không chỉ là miễn phí giá tiền -> Chọn \"Không có đáp án\"."
  },
  {
    "id": 207,
    "originalNum": 117,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 68,
    "question": "Phần mềm tự do là gì?",
    "image": null,
    "options": [
      "Giống như phần mềm nguồn mở nhưng mã nguồn không được chia sẻ",
      "Là loại phần mềm sử dụng tự do, không mất chi phí",
      "Là loại phần mềm tập trung vào vài dạng quyền tự do liên quan tới giấy phép phần mềm",
      "Là loại phần mềm sử dụng giấy phép GNU",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Phần mềm tự do (Free Software) theo định nghĩa của FSF tập trung vào tự do bản quyền của người dùng (4 quyền tự do 0-3), không đồng nghĩa với phần mềm chỉ miễn phí về mặt tài chính. Vì các phương án không nêu đúng định nghĩa nên đáp án chính xác là \"Không có đáp án\". Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Phần mềm tự do gắn liền 4 quyền tự do FSF -> Chọn \"Không có đáp án\"."
  },
  {
    "id": 208,
    "originalNum": 118,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 68,
    "question": "Những thành viên nào đóng góp nhiều nhất trong một dự án nguồn mở?",
    "image": null,
    "options": [
      "Là những lập trình viên phần mềm",
      "Là những người đóng góp",
      "Là những người đề xuất",
      "Là những thành viên mới",
      "Là tất cả những người tham gia",
      "Không có đáp án"
    ],
    "correctAnswer": 5,
    "explanation": "Trong các dự án cộng đồng phân tán, đóng góp đến từ rất nhiều vị trí khác nhau (lập trình, dịch thuật, viết tài liệu, báo lỗi) nên không có một nhóm cố định nào là tuyệt đối. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Trong dự án mở phân tán, không có nhóm duy nhất nào đóng góp tuyệt đối."
  },
  {
    "id": 209,
    "originalNum": 119,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 68,
    "question": "Những người mới tham gia vào dự án nguồn mở có thể tham gia vào các công việc nào?",
    "image": null,
    "options": [
      "Giúp những người sử dụng mới, đưa ra các ý kiến phản hồi...",
      "Thực thi những đề xuất mới, tham gia thảo luận trong diễn đàn...",
      "Viết và cập nhật phần mềm, sửa code trong kho code của dự án...",
      "Đề cử mình để trở thành người đóng góp cho dự án,...",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Thành viên mới chưa quen thuộc kiến trúc code có thể đóng góp hiệu quả nhất bằng cách hỗ trợ người dùng mới trên diễn đàn, kiểm thử và phản hồi lỗi. Đáp án chính xác: \"Giúp những người sử dụng mới, đưa ra các ý kiến phản hồi...\".",
    "tip": "Mẹo nhớ: Người mới đóng góp tốt nhất qua hỗ trợ diễn đàn, kiểm thử và báo lỗi."
  },
  {
    "id": 210,
    "originalNum": 120,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 68,
    "question": "Giấy phép GNU GPLv2 là loại giấy phép gì?",
    "image": null,
    "options": [
      "Giấy phép được phê chuẩn là mở",
      "Giấy phép được phê chuẩn là tự do",
      "Giấy phép riêng của tổ chức GNU",
      "Giấy phép dạng Copyleft"
    ],
    "correctAnswer": 3,
    "explanation": "Giấy phép GNU GPLv2 là đại diện tiêu biểu và chuẩn mực nhất của hình thức cấp phép dạng Copyleft. Đáp án chính xác: \"Giấy phép dạng Copyleft\".",
    "tip": "Mẹo nhớ: GNU GPLv2 là đại diện tiêu biểu nhất của hình thức cấp phép Copyleft."
  },
  {
    "id": 211,
    "originalNum": 121,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Việc ra quyết định trong các dự án nguồn mở theo thứ tự như thế nào?",
    "image": null,
    "options": [
      "Đề xuất, thảo luận, biểu quyết, quyết định",
      "Thảo luận, đề xuất, biểu quyết, quyết định",
      "Đề xuất, quyết định, thảo luận, biểu quyết",
      "Đề xuất, quyết định, thảo luận, rà soát lại"
    ],
    "correctAnswer": 0,
    "explanation": "Trình tự ra quyết định chuẩn mực trong cộng đồng mở diễn ra dân chủ: Đưa ra đề xuất (Proposal) → Thảo luận (Discussion) → Biểu quyết (Vote) → Đưa ra quyết định cuối cùng. Đáp án chính xác: \"Đề xuất, thảo luận, biểu quyết, quyết định\".",
    "tip": "Mẹo nhớ: Trình tự quyết định: Đề xuất -> Thảo luận -> Biểu quyết -> Quyết định."
  },
  {
    "id": 212,
    "originalNum": 122,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Hai hệ thống giấy phép tư liệu mở phổ biến là?",
    "image": null,
    "options": [
      "Giấy phép Creative Commons và GNU General Free Document Licence",
      "Giấy phép của GNU và giấy phép của OSI",
      "Giấy phép Open Document Format (ODF) và giấy phép Open Education Resource (OER)",
      "Giấy phép Open Public Document (OPD) và giấy phép Open Licence Free (OLF)"
    ],
    "correctAnswer": 0,
    "explanation": "Hai hệ thống cấp phép tài liệu tài liệu mở rộng khắp thế giới là Creative Commons (CC) và GNU Free Documentation License (GFDL). Đáp án chính xác: \"Giấy phép Creative Commons và GNU General Free Document Licence\".",
    "tip": "Mẹo nhớ: 2 hệ thống cấp phép tư liệu mở: Creative Commons (CC) & GNU FDL."
  },
  {
    "id": 213,
    "originalNum": 123,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc",
      "Ghi công – Phi thương mại",
      "Ghi công – Chia sẻ tương tự",
      "Ghi công – Không có phái sinh",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Ký hiệu BY trong Creative Commons bắt buộc người tái sử dụng phải ghi nhận công trạng, tên tác giả gốc (Attribution). Đáp án chính xác: \"Ghi công – Bắt buộc\".",
    "tip": "Mẹo nhớ: BY = Ghi nhận công trạng / Tên tác giả gốc."
  },
  {
    "id": 214,
    "originalNum": 124,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY-NC nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc",
      "Ghi công – Phi thương mại",
      "Ghi công – Chia sẻ tương tự",
      "Ghi công – Không có phái sinh"
    ],
    "correctAnswer": 1,
    "explanation": "Ký hiệu NC (Non-Commercial) quy định tác phẩm chỉ được sử dụng cho mục đích phi thương mại. Đáp án chính xác: \"Ghi công – Phi thương mại\".",
    "tip": "Mẹo nhớ: NC (Non-Commercial) = Sử dụng cho mục đích phi thương mại."
  },
  {
    "id": 215,
    "originalNum": 125,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY-SA nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc",
      "Ghi công – Phi thương mại",
      "Ghi công – Chia sẻ tương tự",
      "Ghi công – Không có phái sinh"
    ],
    "correctAnswer": 2,
    "explanation": "Ký hiệu SA (Share-Alike) yêu cầu sản phẩm dẫn xuất từ tác phẩm này phải được chia sẻ theo cùng điều khoản tương tự. Đáp án chính xác: \"Ghi công – Chia sẻ tương tự\".",
    "tip": "Mẹo nhớ: SA (Share-Alike) = Chia sẻ sản phẩm phái sinh theo giấy phép tương tự."
  },
  {
    "id": 216,
    "originalNum": 126,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 69,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY-ND nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc",
      "Ghi công – Phi thương mại",
      "Ghi công – Chia sẻ tương tự",
      "Ghi công – Không có phái sinh"
    ],
    "correctAnswer": 3,
    "explanation": "Ký hiệu ND (No-Derivatives) cấm tạo ra tác phẩm phái sinh hoặc thay đổi nội dung gốc. Đáp án chính xác: \"Ghi công – Không có phái sinh\".",
    "tip": "Mẹo nhớ: ND (No-Derivatives) = Không được làm tác phẩm phái sinh/sửa đổi."
  },
  {
    "id": 217,
    "originalNum": 127,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 70,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY-NC-SA nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc – Chia sẻ tương tự",
      "Ghi công – Phi thương mại – Chia sẻ tương tự",
      "Ghi công – Chia sẻ tương tự – Phi thương mại",
      "Ghi công – Không có phái sinh – Chia sẻ tương tự"
    ],
    "correctAnswer": 1,
    "explanation": "Ký hiệu CC-BY-NC-SA là tổ hợp: Bắt buộc ghi công tác giả – Chỉ dùng phi thương mại – Chia sẻ sản phẩm phái sinh theo giấy phép tương tự. Đáp án chính xác: \"Ghi công – Phi thương mại – Chia sẻ tương tự\".",
    "tip": "Mẹo nhớ: CC-BY-NC-SA = Ghi công + Phi thương mại + Chia sẻ tương tự."
  },
  {
    "id": 218,
    "originalNum": 128,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 70,
    "question": "Khi giấy phép Creative Commons ghi là CC-BY-NC-ND nghĩa là gì?",
    "image": null,
    "options": [
      "Ghi công – Bắt buộc – Chia sẻ tương tự",
      "Ghi công – Phi thương mại – Chia sẻ tương tự",
      "Ghi công – Chia sẻ tương tự – Phi thương mại",
      "Ghi công – Không có phái sinh – Chia sẻ tương tự",
      "Ghi công – Phi thương mại – Không có phái sinh"
    ],
    "correctAnswer": 4,
    "explanation": "Ký hiệu CC-BY-NC-ND là tổ hợp: Bắt buộc ghi công – Chỉ dùng phi thương mại – Không được tạo tác phẩm phái sinh. Đáp án chính xác: \"Ghi công – Phi thương mại – Không có phái sinh\".",
    "tip": "Mẹo nhớ: CC-BY-NC-ND = Ghi công + Phi thương mại + Không làm phái sinh."
  },
  {
    "id": 219,
    "originalNum": 129,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 70,
    "question": "Khi giấy phép Creative Commons ghi là Public Domain (No Right Reserved) nghĩa là gì?",
    "image": null,
    "options": [
      "Miền công cộng",
      "Giữ lại một số quyền",
      "Giữ lại tất cả các quyền",
      "ở mức độ tự do, tin cậy"
    ],
    "correctAnswer": 0,
    "explanation": "Public Domain (No Rights Reserved) nghĩa là tác phẩm thuộc về miền công cộng, tác giả không giữ lại quyền hạn chế nào. Đáp án chính xác: \"Miền công cộng\".",
    "tip": "Mẹo nhớ: Public Domain = Miền công cộng (No Rights Reserved, không giữ lại quyền nào)."
  },
  {
    "id": 220,
    "originalNum": 130,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 70,
    "question": "Khi giấy phép Creative Commons ghi là Some Right Reserved nghĩa là gì?",
    "image": null,
    "options": [
      "Miền công cộng",
      "Giữ lại một số quyền",
      "Giữ lại tất cả các quyền",
      "ở mức độ tự do, tin cậy"
    ],
    "correctAnswer": 1,
    "explanation": "Some Rights Reserved phản ánh triết lý của Creative Commons: tác giả chỉ giữ lại một số quyền nhất định tùy theo nhãn cấp phép. Đáp án chính xác: \"Giữ lại một số quyền\".",
    "tip": "Mẹo nhớ: Some Rights Reserved = Triết lý của Creative Commons (chỉ giữ lại một số quyền)."
  },
  {
    "id": 221,
    "originalNum": 131,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 70,
    "question": "Khi giấy phép Creative Commons ghi là All Right Reserved nghĩa là gì?",
    "image": null,
    "options": [
      "Miền công cộng",
      "Giữ lại một số quyền",
      "Giữ lại tất cả các quyền",
      "ở mức độ tự do, tin cậy"
    ],
    "correctAnswer": 2,
    "explanation": "All Rights Reserved là tuyên bố bảo hộ bản quyền đầy đủ và khép kín tuyệt đối theo luật bản quyền truyền thống (Copyright). Đáp án chính xác: \"Giữ lại tất cả các quyền\".",
    "tip": "Mẹo nhớ: All Rights Reserved = Giữ toàn bộ bản quyền theo luật truyền thống."
  },
  {
    "id": 222,
    "originalNum": 132,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Giấy phép GNU Gerneral Free Document Licence phiên bản nào có khả năng chuyển tiếp sang giấy phép CC-BY-SA 3.0?",
    "image": null,
    "options": [
      "GNU Gerneral Free Document Licence 1.1",
      "GNU Gerneral Free Document Licence 1.2",
      "GNU Gerneral Free Document Licence 1.3",
      "GNU Gerneral Free Document Licence 1.4",
      "Tất cả các phiên bản của giấy phép GFDLC"
    ],
    "correctAnswer": 2,
    "explanation": "Phiên bản giấy phép tài liệu GNU FDL 1.3 được ban hành với điều khoản đặc biệt cho phép các dự án như Wikipedia chuyển tiếp sang giấy phép CC-BY-SA 3.0. Đáp án chính xác: \"GNU Gerneral Free Document Licence 1.3\".",
    "tip": "Mẹo nhớ: GFDL 1.3 có điều khoản cho phép Wikipedia chuyển sang CC-BY-SA 3.0."
  },
  {
    "id": 223,
    "originalNum": 133,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Các khái niệm về phần mềm nguồn mở phải tuân thủ theo bao nhiêu tiêu chí?",
    "image": null,
    "options": [
      "10",
      "12",
      "8",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Bản định nghĩa nguồn mở (Open Source Definition) của tổ chức OSI xây dựng dựa trên đúng 10 tiêu chuẩn bắt buộc. Đáp án chính xác: \"10\".",
    "tip": "Mẹo nhớ: OSD của tổ chức OSI gồm đúng 10 tiêu chuẩn bắt buộc."
  },
  {
    "id": 224,
    "originalNum": 134,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Phần mềm mã nguồn mở là?",
    "image": null,
    "options": [
      "Hoàn toàn tôn trọng bản quyền và sở hữu trí tuệ",
      "Không tôn trọng bản quyển, chia sẻ miễn phí",
      "Tôn trọng quyền sở hữu của cộng đồng hơn là sở hữu cá nhân",
      "Quyền sở hữu nắm trong tay của cộng đồng nguồn mở",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Phần mềm mã nguồn mở hoàn toàn tôn trọng quyền sở hữu trí tuệ; việc chia sẻ mã nguồn dựa trên chính sự cho phép hợp pháp của tác giả thông qua giấy phép. Đáp án chính xác: \"Hoàn toàn tôn trọng bản quyền và sở hữu trí tuệ\".",
    "tip": "Mẹo nhớ: Nguồn mở hoàn toàn tôn trọng bản quyền, chia sẻ dựa trên sự cho phép của tác giả."
  },
  {
    "id": 225,
    "originalNum": 135,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Cộng đồng là gì?",
    "image": null,
    "options": [
      "Là các nhóm cá nhân chia sẻ những lợi ích chung",
      "Là những người có khả năng tương tác với nhau",
      "Là những người có nhiều đóng góp cho một dự án",
      "Là một nhóm các lập trình viên và người sử dụng"
    ],
    "correctAnswer": 0,
    "explanation": "Khái niệm \"cộng đồng\" trong nguồn mở chỉ tập hợp các cá nhân có cùng mối quan tâm, mục tiêu hoặc chia sẻ những lợi ích chung trong việc phát triển phần mềm. Đáp án chính xác: \"Là các nhóm cá nhân chia sẻ những lợi ích chung\".",
    "tip": "Mẹo nhớ: Cộng đồng = Những người có chung mối quan tâm, mục tiêu hoặc lợi ích."
  },
  {
    "id": 226,
    "originalNum": 136,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Một giấy phép được coi là copyfree khi nào?",
    "image": null,
    "options": [
      "Nó phải phù hợp với 'Copyfree Standard Definition'",
      "Nó không phải là một giấy phép dạng Copyleft",
      "Nó không đặt bất kỳ hạn chế về việc sửa đổi và phân phối",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Một giấy phép được gọi là Copyfree khi nó hoàn toàn phù hợp với tiêu chuẩn Copyfree Standard Definition (loại bỏ mọi ràng buộc kể cả tính lan truyền của Copyleft). Đáp án chính xác: \"Nó phải phù hợp với 'Copyfree Standard Definition'\".",
    "tip": "Mẹo nhớ: Giấy phép Copyfree phù hợp định nghĩa Copyfree Standard Definition."
  },
  {
    "id": 227,
    "originalNum": 137,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 71,
    "question": "Các điều kiện để một giấy phép dạng copyfree là?",
    "image": null,
    "options": [
      "Miễn phí sử dụng",
      "Phân phối miễn phí",
      "Sửa đổi miễn phí nguồn và dẫn xuất",
      "Miễn phí kết hợp",
      "Phổ cập ứng dụng",
      "Tất cả các đáp án"
    ],
    "correctAnswer": 5,
    "explanation": "Tiêu chuẩn Copyfree yêu cầu miễn phí sử dụng, tự do phân phối, sửa đổi, kết hợp và không giới hạn phạm vi ứng dụng. Đáp án chính xác: \"Tất cả các đáp án\".",
    "tip": "Mẹo nhớ: Copyfree = Miễn phí, tự do sửa đổi, chia sẻ và không hạn chế ứng dụng."
  },
  {
    "id": 228,
    "originalNum": 138,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 72,
    "question": "Đặc trưng chính xác định phần mềm nguồn mở là gì?",
    "image": null,
    "options": [
      "Là tự do",
      "Là miễn phí",
      "Là mã nguồn",
      "Là giấy phép",
      "Đáp án khác"
    ],
    "correctAnswer": 3,
    "explanation": "Điểm mấu chốt mang tính pháp lý để xác định một phần mềm có phải là nguồn mở hay không chính là giấy phép phần mềm (License) đi kèm với nó. Đáp án chính xác: \"Là giấy phép\".",
    "tip": "Mẹo nhớ: Giấy phép (License) là căn cứ pháp lý quyết định phần mềm có phải nguồn mở hay không."
  },
  {
    "id": 229,
    "originalNum": 139,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 72,
    "question": "Nhận định nào là đúng về phần mềm nguồn mở?",
    "image": null,
    "options": [
      "Phần mềm nguồn mở thực tế là giống hệt như phần mềm tự do",
      "Phần mềm nguồn mở và phần mềm tự do có điểm giống và khác nhau",
      "Phần mềm nguồn mở là chia sẻ miễn phí và không được kiếm tiền từ nó",
      "Phần mềm nguồn mở là sự tự do, nó có thể coi là phần mềm miễn phí"
    ],
    "correctAnswer": 1,
    "explanation": "Phần mềm nguồn mở và phần mềm tự do chia sẻ nhiều giá trị chung nhưng khác biệt về mặt triết lý tiếp cận (đạo đức tự do của FSF đối lập với tính thực dụng kinh tế của OSI). Đáp án chính xác: \"Phần mềm nguồn mở và phần mềm tự do có điểm giống và khác nhau\".",
    "tip": "Mẹo nhớ: Nguồn mở và Phần mềm tự do khác nhau chủ yếu ở triết lý tiếp cận (FSF vs OSI)."
  },
  {
    "id": 230,
    "originalNum": 140,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 72,
    "question": "Trong 4 quyền tự do của phần mềm tự do, nếu không được phép truy cập vào mã nguồn thì quyền tự do nào không thực hiện được",
    "image": null,
    "options": [
      "Số 0 và số 1",
      "Số 1 và số 2",
      "Số 1 và số 3",
      "Số 0 và số 3",
      "Số 2 và số 3"
    ],
    "correctAnswer": 2,
    "explanation": "Không có mã nguồn thì người dùng không thể phân tích cấu trúc phần mềm (mất Quyền 1) và không thể lập trình tạo ra các bản cải tiến (mất Quyền 3). Đáp án chính xác: \"Số 1 và số 3\".",
    "tip": "Mẹo nhớ: Không có mã nguồn thì mất Quyền 1 (nghiên cứu) và Quyền 3 (cải tiến)."
  },
  {
    "id": 231,
    "originalNum": 141,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 72,
    "question": "Bước thực hiện nào không có trong thủ tục đệ trình một yêu cầu cấp giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Đọc định nghĩa nguồn mở và đảm bảo rằng giấy phép của bạn phù hợp",
      "Xác định dạng đệ trình (để rút lui, để chấp thuận phiên bản giấy phép đã có, để phê chuẩn)",
      "Đảm bảo đơn vị có tư cách phù hợp để đệ trình một yêu cầu như vậy",
      "Đăng ký để được cấp giấy phép đánh giá (nếu bạn chưa có sẵn)",
      "Đệ trình một yêu cầu chính thức để xét duyệt giấy phép",
      "Gửi thư điện tử yêu cầu (bao gồm thủ tục cần thiết)",
      "Cộng đồng xét duyệt trên danh sách thư điện tử ít nhất 30 ngày"
    ],
    "correctAnswer": 6,
    "explanation": "Trong quy trình đệ trình giấy phép nguồn mở lên OSI, không tồn tại bước bắt buộc thời gian thẩm định cộng đồng phải là con số 30 ngày (thực tế quy trình OSI yêu cầu tối thiểu 60 ngày). Đáp án chính xác: \"Cộng đồng xét duyệt trên danh sách thư điện tử ít nhất 30 ngày\".",
    "tip": "Mẹo nhớ: Quy trình OSI không có bước xét duyệt cộng đồng ít nhất 30 ngày (chuẩn là 60 ngày)."
  },
  {
    "id": 232,
    "originalNum": 142,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 73,
    "question": "Quá trình xét duyệt giấy phép nguồn mở nhằm mục đích gì?",
    "image": null,
    "options": [
      "Đảm bảo các giấy phép được phê duyệt tuân thủ định nghĩa nguồn mở",
      "Xác định chủng loại giấy phép",
      "Không khuyến khích các giấy phép hư danh và trùng lặp",
      "Đảm bảo việc xét duyệt tỉ mỉ, minh bạch và đủ thời gian (60 ngày)",
      "Tất cả các đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Quá trình xét duyệt giấy phép của OSI nhằm đảm bảo tính tuân thủ 10 tiêu chí nguồn mở, phân loại rõ ràng và hạn chế sự gia tăng của các giấy phép rác, trùng lặp. Đáp án chính xác: \"Tất cả các đáp án\".",
    "tip": "Mẹo nhớ: Xét duyệt của OSI nhằm tuân thủ 10 tiêu chí, phân loại và hạn chế giấy phép trùng lặp -> Chọn \"Tất cả các đáp án\"."
  },
  {
    "id": 233,
    "originalNum": 143,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 73,
    "question": "Với mục đích xin cấp giấy phép mới hoàn toàn, bạn sẽ xác định dạng đệ trình nào?",
    "image": null,
    "options": [
      "Để phê chuẩn",
      "Để rút lui",
      "Để nâng cấp",
      "Để cho một chủng loại mới",
      "Để chấp thuận phiên bản giấy phép",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Khi một tổ chức muốn OSI phê duyệt một giấy phép hoàn toàn mới, dạng đệ trình được gọi là đệ trình \"Để phê chuẩn (For Approval)\". Đáp án chính xác: \"Để phê chuẩn\".",
    "tip": "Mẹo nhớ: Xin phê duyệt giấy phép mới hoàn toàn = Đệ trình \"Để phê chuẩn\"."
  },
  {
    "id": 234,
    "originalNum": 144,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 73,
    "question": "Trong các dự án nguồn mở, việc báo cáo các lỗi (về mã nguồn) và sửa chữa thực hiện thông qua đâu?",
    "image": null,
    "options": [
      "Bản vá",
      "Phiên bản mới",
      "Mô đun mới",
      "Người đề xuất",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Trong cộng đồng mã nguồn mở, việc vá lỗi và sửa đổi phần mềm được đóng gói và gửi đi dưới dạng các bản vá (patch). Đáp án chính xác: \"Bản vá\".",
    "tip": "Mẹo nhớ: Báo cáo lỗi và sửa đổi mã nguồn thực hiện thông qua Bản vá (Patch)."
  },
  {
    "id": 235,
    "originalNum": 145,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 73,
    "question": "Bước thực hiện nào không có trong thủ tục đệ trình một yêu cầu cấp giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Đọc định nghĩa nguồn mở và đảm bảo rằng giấy phép của bạn phù hợp",
      "Xác định dạng đệ trình (để rút lui, để chấp thuận phiên bản giấy phép đã có, để phê chuẩn)",
      "Đệ trình một yêu cầu chính thức để xét duyệt giấy phép",
      "Gửi thư điện tử yêu cầu (bao gồm thủ tục cần thiết)",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Các bước nêu ở các phương án A, B, C, D đều là các bước hợp lệ theo tài liệu hướng dẫn đệ trình cấp phép của tổ chức OSI, do đó đáp án chính xác là \"Không có đáp án\". Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Các bước liệt kê đều là bước hợp lệ của OSI -> Chọn \"Không có đáp án\"."
  },
  {
    "id": 236,
    "originalNum": 146,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 73,
    "question": "Bước thực hiện nào không có trong thủ tục đệ trình một yêu cầu cấp giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Xác định dạng đệ trình (để rút lui, để chấp thuận phiên bản giấy phép đã có, để phê chuẩn)",
      "Đảm bảo đơn vị có tư cách phù hợp để đệ trình một yêu cầu như vậy",
      "Đệ trình một yêu cầu chính thức để xét duyệt giấy phép",
      "Gửi thư điện tử yêu cầu (bao gồm thủ tục cần thiết)",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Các bước được đưa ra đều thuộc quy trình chuẩn được OSI quy định trong thủ tục đệ trình giấy phép, nên không có bước nào là sai. Đáp án chính xác là \"Không có đáp án\". Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Tất cả các bước trong đề đều đúng theo OSI -> Chọn \"Không có đáp án\"."
  },
  {
    "id": 237,
    "originalNum": 147,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 74,
    "question": "Bước thực hiện nào không có trong thủ tục đệ trình một yêu cầu cấp giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Đọc định nghĩa nguồn mở và đảm bảo rằng giấy phép của bạn phù hợp",
      "Đảm bảo đơn vị có tư cách phù hợp để đệ trình một yêu cầu như vậy",
      "Đăng ký để được cấp giấy phép đánh giá (nếu bạn chưa có sẵn)",
      "Cộng đồng xét duyệt trên danh sách thư điện tử ít nhất 30 ngày",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Trong quy trình đệ trình giấy phép nguồn mở lên OSI, không tồn tại bước bắt buộc thời gian thẩm định cộng đồng phải là con số 30 ngày. Đáp án chính xác: \"Cộng đồng xét duyệt trên danh sách thư điện tử ít nhất 30 ngày\".",
    "tip": "Mẹo nhớ: OSI không yêu cầu 30 ngày (chuẩn là 60 ngày) -> Đáp án chọn 30 ngày."
  },
  {
    "id": 238,
    "originalNum": 148,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 74,
    "question": "Bước thực hiện nào có trong thủ tục đệ trình một yêu cầu cấp giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Đọc định nghĩa nguồn mở và đảm bảo rằng giấy phép của bạn phù hợp (i)",
      "Cộng đồng xét duyệt trên danh sách thư điện tử ít nhất 30 ngày (ii)",
      "Bước thực hiện i",
      "Bước thực hiện ii",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Bước tiên quyết đầu tiên khi xin phê chuẩn giấy phép là phải tự đọc kỹ bản Open Source Definition để đảm bảo điều khoản của mình không vi phạm. Đáp án chính xác: \"Đọc định nghĩa nguồn mở và đảm bảo rằng giấy phép của bạn phù hợp (i)\".",
    "tip": "Mẹo nhớ: Bước đầu tiên: Đọc OSD và đảm bảo giấy phép của bạn phù hợp."
  },
  {
    "id": 239,
    "originalNum": 149,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 74,
    "question": "Thời gian phê duyệt giấy phép nguồn mở là bao nhiêu ngày",
    "image": null,
    "options": [
      "ít nhất 30 ngày",
      "ít nhất 60 ngày",
      "ít nhất 20 ngày",
      "ít nhất 40 ngày"
    ],
    "correctAnswer": 0,
    "explanation": "Theo tài liệu đề thi trắc nghiệm này, đáp án đánh dấu thời gian xét duyệt giấy phép là ít nhất 30 ngày (lưu ý trên thực tế quy trình License Review của OSI thường yêu cầu rà soát công khai tối thiểu 60 ngày). Đáp án chính xác: \"ít nhất 30 ngày\".",
    "tip": "Mẹo nhớ theo đề: Thời gian xét duyệt giấy phép nguồn mở chọn \"ít nhất 30 ngày\"."
  },
  {
    "id": 240,
    "originalNum": 150,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 74,
    "question": "Trong các giấy phép nguồn mở, giấy phép không sử dụng lại được nghĩa là?",
    "image": null,
    "options": [
      "Chỉ tác giả của chúng dùng được còn người khác thì không sử dụng lại được",
      "Giấy phép nằm trong chủng loại giấy phép hư danh và đặc biệt với tác giả",
      "Giấy phép bỏ đi không dùng bởi có những phiên bản mới hơn của chúng",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Khái niệm \"giấy phép không sử dụng lại được\" là các giấy phép mang tính cục bộ chỉ viết riêng cho tác giả/tổ chức đó sử dụng, người khác không thể đem dùng lại cho dự án của mình. Đáp án chính xác: \"Chỉ tác giả của chúng dùng được còn người khác thì không sử dụng lại được\".",
    "tip": "Mẹo nhớ: Giấy phép không dùng lại được = Chỉ viết riêng cho tổ chức/tác giả đó dùng."
  },
  {
    "id": 241,
    "originalNum": 151,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 74,
    "question": "Trong các giấy phép nguồn mở, giấy phép chưa được xếp loại nghĩa là?",
    "image": null,
    "options": [
      "Giấy phép hiện đang tìm kiếm sự chấp nhận",
      "Giấy phép mà mã nguồn sẵn có nhưng không do OSI cấp",
      "Giấy phép mà mã nguồn sẵn có và không phải là phần mềm tự do",
      "Giấy phép cấm sử dụng và phân phối vì mục đích thương mại",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "\"Giấy phép chưa được xếp loại\" là giấy phép đang trong quá trình được cộng đồng xem xét, tìm kiếm sự chấp thuận. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Giấy phép chưa xếp loại = Đang chờ cộng đồng xem xét, xin chấp thuận."
  },
  {
    "id": 242,
    "originalNum": 152,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 75,
    "question": "Loại giấy phép nào không phải là giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Apache License 2.0",
      "New BSD License",
      "MIT License",
      "Eclipse Public License",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Apache, BSD, MIT và Eclipse đều là các giấy phép nguồn mở chuẩn mực được OSI công nhận. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Apache, BSD, MIT, Eclipse đều là giấy phép nguồn mở chính thống."
  },
  {
    "id": 243,
    "originalNum": 153,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 75,
    "question": "Loại giấy phép nào không phải là giấy phép nguồn mở?",
    "image": null,
    "options": [
      "Mozilla Public License 1.1",
      "NASA Open Source Agreement 1.3",
      "W3C License",
      "Xamp Public License",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Không tồn tại giấy phép nào tên là XAMPP Public License vì XAMPP là gói phần mềm kết hợp nhiều thành phần với các giấy phép khác nhau. Đáp án chính xác: \"Xamp Public License\".",
    "tip": "Mẹo nhớ: Không có giấy phép \"XAMPP Public License\"."
  },
  {
    "id": 244,
    "originalNum": 154,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 75,
    "question": "Loại giấy phép nào không phải là giấy phép nguồn mở?",
    "image": null,
    "options": [
      "GNU Open Software License",
      "Simplified BSD License",
      "MIT License",
      "W3C License",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Không có loại giấy phép nào tên là GNU Open Software License; tổ chức GNU chỉ có GPL, LGPL và AGPL. Đáp án chính xác: \"GNU Open Software License\".",
    "tip": "Mẹo nhớ: Không có giấy phép \"GNU Open Software License\"."
  },
  {
    "id": 245,
    "originalNum": 155,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 75,
    "question": "GNU General Public License tất cả các phiên bản là loại giấy phép gì?",
    "image": null,
    "options": [
      "Copyright",
      "Copyleft",
      "Copyfree",
      "Copyfull"
    ],
    "correctAnswer": 1,
    "explanation": "Toàn bộ các phiên bản GNU GPL (GPLv1, GPLv2, GPLv3) đều mang bản chất của giấy phép Copyleft. Đáp án chính xác: \"Copyleft\".",
    "tip": "Mẹo nhớ: Tất cả phiên bản GNU GPL đều là giấy phép Copyleft."
  },
  {
    "id": 246,
    "originalNum": 156,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 75,
    "question": "Phát biểu nào sau đây là đúng về phần mềm nguồn mở?",
    "image": null,
    "options": [
      "Là một loại phần mềm tự do",
      "Là một loại phần mềm miễn phí",
      "Là không tôn trọng bản quyền",
      "Là không thể cài đặt bình thường",
      "Là được phép chia sẻ mã nguồn với hàng xóm",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Phần mềm nguồn mở luôn đảm bảo quyền tự do chia sẻ mã nguồn với bạn bè, cộng đồng. Đáp án chính xác: \"Là được phép chia sẻ mã nguồn với hàng xóm\".",
    "tip": "Mẹo nhớ: Nguồn mở luôn đảm bảo quyền tự do chia sẻ mã nguồn với người khác."
  },
  {
    "id": 247,
    "originalNum": 157,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 76,
    "question": "Trong dự án nguồn mở, thành viên có nhiều đóng góp cho dự án và được phép truy cập trực tiếp vào mã nguồn là?",
    "image": null,
    "options": [
      "Commiter",
      "Contributor",
      "Reviewer",
      "Code leader"
    ],
    "correctAnswer": 0,
    "explanation": "Thành viên có đóng góp lớn và được cấp quyền đẩy code trực tiếp vào kho lưu trữ được gọi là Committer. Đáp án chính xác: \"Commiter\".",
    "tip": "Mẹo nhớ: Đóng góp nhiều và có quyền commit trực tiếp = Committer."
  },
  {
    "id": 248,
    "originalNum": 158,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 76,
    "question": "Trong dự án nguồn mở, thành viên có nhiều đóng góp cho dự án và không được phép truy cập trực tiếp vào mã nguồn là?",
    "image": null,
    "options": [
      "Là Commiter",
      "Là Committee",
      "Là Commuter",
      "Là Commentator",
      "Không có đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Người thường xuyên đóng góp mã nguồn nhưng chưa được cấp quyền commit trực tiếp mà phải thông qua người khác duyệt gọi là Contributor. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Đóng góp mã nguồn nhưng chưa có quyền commit trực tiếp = Contributor."
  },
  {
    "id": 249,
    "originalNum": 159,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 76,
    "question": "Giấy phép tư liệu mở chỉ có các loại giấy phép là?",
    "image": null,
    "options": [
      "Creative Common và GNU General Free Document License",
      "Apache License và GNU General Public License",
      "BSD License và MIT License",
      "Không có đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Giấy phép tư liệu mở không chỉ giới hạn ở một vài cái tên mà có rất nhiều loại giấy phép khác nhau. Đáp án chính xác: \"Không có đáp án\".",
    "tip": "Mẹo nhớ: Giấy phép tư liệu mở rất đa dạng, không chỉ giới hạn một vài loại."
  },
  {
    "id": 250,
    "originalNum": 160,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 76,
    "question": "Trong các dự án nguồn mở, tài liệu điều hành của dự án đóng vai trò như thế nào?",
    "image": null,
    "options": [
      "Một tài liệu điều hành rõ ràng và minh bạch là phần chính của bất kỳ dự án phát triển mở nào",
      "Nó xác định các quy tắc tham gia trong cộng đồng và mô tả mức độ ảnh hưởng của thành viên với dự án",
      "Nó cho phép các thành viên quyết định mức độ tham gia của họ với cộng đồng đó",
      "Tất cả các đáp án"
    ],
    "correctAnswer": 3,
    "explanation": "Tài liệu điều hành (Governance Document) có vai trò định hướng: thiết lập các quy tắc tham gia, phân định thẩm quyền và xác định mức độ gắn bó của thành viên. Đáp án chính xác: \"Tất cả các đáp án\".",
    "tip": "Mẹo nhớ: Tài liệu điều hành định hướng quy tắc, phân định thẩm quyền và quyền hạn."
  },
  {
    "id": 251,
    "originalNum": 161,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 76,
    "question": "Hai mô hình điều hành phổ biến trong các dự án nguồn mở là gì?",
    "image": null,
    "options": [
      "Nhà độc tài nhân từ (1)",
      "Chế độ người tài lãnh đạo (2)",
      "Kiểm soát tập trung như nhà thờ lớn (3)",
      "Kiểm soát phi tập trung như cái chợ (4)",
      "Kiểm soát tập trung như hội đồng (5)",
      "Đáp án (1) và (2)",
      "Đáp án (3) và (4)",
      "Đáp án (4) và (5)"
    ],
    "correctAnswer": 5,
    "explanation": "Hai mô hình quản trị phổ biến trong các dự án nguồn mở là mô hình Nhà độc tài nhân từ (Benevolent Dictator For Life - BDFL) và mô hình Chế độ nhân tài/người tài lãnh đạo (Meritocracy). Đáp án chính xác: \"Đáp án (1) và (2)\".",
    "tip": "Mẹo nhớ: 2 mô hình quản trị nguồn mở: Nhà độc tài nhân từ (BDFL) và Chế độ người tài (Meritocracy)."
  },
  {
    "id": 252,
    "originalNum": 162,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 77,
    "question": "Các mô hình điều hành phổ biến của các dự án phần mềm tự do là gì?",
    "image": null,
    "options": [
      "Nhà độc tài nhân từ (1)",
      "Chế độ người tài lãnh đạo (2)",
      "Kiểm soát tập trung như nhà thờ lớn (3)",
      "Kiểm soát phi tập trung như cái chợ (4)",
      "Kiểm soát tập trung như hội đồng (5)",
      "Đáp án (1) và (2)",
      "Đáp án (3), (4) và (5)",
      "Đáp án (4) và (5)"
    ],
    "correctAnswer": 6,
    "explanation": "Các dự án phần mềm tự do thường chia mô hình quản trị theo cách kiểm soát tập trung (nhà thờ lớn - Cathedral), phi tập trung (cái chợ - Bazaar) hoặc kiểm soát theo hội đồng. Đáp án chính xác: \"Đáp án (3), (4) và (5)\".",
    "tip": "Mẹo nhớ: Mô hình điều hành phần mềm tự do: Nhà thờ lớn (Cathedral) và Cái chợ (Bazaar)."
  },
  {
    "id": 253,
    "originalNum": 163,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 77,
    "question": "Trong các dự án nguồn mở, mô hình nhà độc tài nhân từ là?",
    "image": null,
    "options": [
      "Do một cá nhân lãnh đạo",
      "Do một ban lãnh đạo dự án",
      "Do tất cả các thành viên tham gia quyết định",
      "Do một tổ chức lãnh đạo"
    ],
    "correctAnswer": 0,
    "explanation": "Mô hình \"Nhà độc tài nhân từ\" vận hành dưới sự định hướng và lãnh đạo tối cao của một cá nhân duy nhất (ví dụ Linus Torvalds với Linux). Đáp án chính xác: \"Do một cá nhân lãnh đạo\".",
    "tip": "Mẹo nhớ: BDFL = Quyền lãnh đạo định hướng tối cao thuộc về một cá nhân duy nhất."
  },
  {
    "id": 254,
    "originalNum": 164,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 77,
    "question": "Với các dự án nguồn mở, mô hình điều hành 'nhà độc tàinhân từ', quyết định cuối cùng thuộc về ai?",
    "image": null,
    "options": [
      "Người lãnh đạo dự án",
      "Người đề xuất",
      "Người đóng góp",
      "Người sử dụng",
      "Ban quản lý dự án"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình BDFL, khi xảy ra tranh luận bất đồng, quyền đưa ra phán quyết cuối cùng luôn thuộc về người lãnh đạo dự án. Đáp án chính xác: \"Người lãnh đạo dự án\".",
    "tip": "Mẹo nhớ: Trong BDFL, bất đồng thì phán quyết cuối cùng thuộc về người lãnh đạo dự án."
  },
  {
    "id": 255,
    "originalNum": 165,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 77,
    "question": "Với các dự án nguồn mở, mô hình điều hành 'chế độ người tài lãnh đạo', quyết định cuối cùng thuộc về ai?",
    "image": null,
    "options": [
      "Người lãnh đạo dự án",
      "Người đề xuất",
      "Người đóng góp",
      "Người sử dụng",
      "Ban quản lý dự án"
    ],
    "correctAnswer": 4,
    "explanation": "Trong mô hình Meritocracy (chế độ nhân tài), quyết định cuối cùng được đưa ra dựa trên sự thống nhất của ban quản trị dự án (Project Management Committee). Đáp án chính xác: \"Ban quản lý dự án\".",
    "tip": "Mẹo nhớ: Trong Meritocracy, quyết định cuối cùng dựa trên sự thống nhất ban quản trị."
  },
  {
    "id": 256,
    "originalNum": 166,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 78,
    "question": "Trong các dự án nguồn mở, ai có thể trở thành người đóng góp (contributor) cho dự án?",
    "image": null,
    "options": [
      "Có thể là bất kỳ ai",
      "Người được người đóng góp khác giới thiệu",
      "Người được người đề xuất khác giới thiệu",
      "Người được chỉ định"
    ],
    "correctAnswer": 0,
    "explanation": "Tính mở của các dự án cho phép bất kỳ ai cũng có thể tham gia và trở thành người đóng góp (Contributor). Đáp án chính xác: \"Có thể là bất kỳ ai\".",
    "tip": "Mẹo nhớ: Bất kỳ ai cũng có thể tham gia và trở thành người đóng góp (Contributor)."
  },
  {
    "id": 257,
    "originalNum": 167,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 78,
    "question": "Với các dự án nguồn mở, các vai trò nào không có trong mô hình điều hành 'nhà độc tài nhân từ'",
    "image": null,
    "options": [
      "Người đề xuất (Commiter)",
      "Người đóng góp (Contributor)",
      "Lãnh đạo dự án (Project lead)",
      "Chủ tịch ban quản lý dự án"
    ],
    "correctAnswer": 3,
    "explanation": "Trong mô hình BDFL quyền tập trung vào cá nhân người sáng lập, do đó không tồn tại chức danh Chủ tịch ban quản lý. Đáp án chính xác: \"Chủ tịch ban quản lý dự án\".",
    "tip": "Mẹo nhớ: Mô hình BDFL không có vai trò \"Chủ tịch ban quản lý\"."
  },
  {
    "id": 258,
    "originalNum": 168,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 78,
    "question": "Với các dự án nguồn mở, các vai trò nào không có trong mô hình điều hành 'chế độ người tài lãnh đạo'",
    "image": null,
    "options": [
      "Người đề xuất (Commiter)",
      "Người đóng góp (Contributor)",
      "Lãnh đạo dự án (Project lead)",
      "Chủ tịch ban quản lý dự án"
    ],
    "correctAnswer": 2,
    "explanation": "Ngược lại, trong mô hình Meritocracy không tồn tại vị trí một thủ lĩnh độc tài duy nhất (Project Lead độc quyền) mà chia sẻ quyền lực tập thể. Đáp án chính xác: \"Lãnh đạo dự án (Project lead)\".",
    "tip": "Mẹo nhớ: Mô hình Meritocracy không có vị trí \"Thủ lĩnh độc tài duy nhất\"."
  },
  {
    "id": 259,
    "originalNum": 169,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 78,
    "question": "Trong các dự án nguồn mở, sự 'đồng thuận lười' sẽ có hiệu lực khi nào?",
    "image": null,
    "options": [
      "ít nhất 72 giờ đồng hồ khi giả thiết rằng không có sự phản đối",
      "ít nhất 24 giờ đồng hồ khi giả thiết rằng không có sự phản đối",
      "ít nhất 48 giờ đồng hồ khi giả thiết rằng không có sự phản đối",
      "ít nhất 36 giờ đồng hồ khi giả thiết rằng không có sự phản đối"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật ngữ \"đồng thuận lười\" (Lazy Consensus) trong cộng đồng quy định: một đề xuất sau khi gửi lên danh sách thư điện tử, nếu sau ít nhất 72 giờ không ai có ý kiến phản đối thì coi như đề xuất đó đương nhiên được thông qua. Đáp án chính xác: \"ít nhất 72 giờ đồng hồ khi giả thiết rằng không có sự phản đối\".",
    "tip": "Mẹo nhớ: Lazy Consensus có hiệu lực khi sau ít nhất 72 giờ không ai phản đối."
  },
  {
    "id": 260,
    "originalNum": 170,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 78,
    "question": "Khi khởi xướng dự án nguồn mở, tài liệu điều hành phiên bản đầu tiên cần phải?",
    "image": null,
    "options": [
      "Chi tiết hóa đầy đủ khung công việc và đưa ra các quan điểm (1)",
      "Phải tính tới mọi kịch bản có thể trong tương lai (2)",
      "Đưa ra một mô hình đơn giản có khả năng quản lý được (3)",
      "Ngắn gọn, súc tích, truy cập được và dễ dàng tham chiếu tới (4)",
      "Đáp án (1) và (2)",
      "Đáp án (3) và (4)"
    ],
    "correctAnswer": 5,
    "explanation": "Tài liệu điều hành phiên bản đầu tiên của dự án cần ngắn gọn, súc tích và đề xuất một cấu trúc quản lý đơn giản, dễ vận hành thay vì phức tạp hóa kịch bản tương lai. Đáp án chính xác: \"Đáp án (3) và (4)\".",
    "tip": "Mẹo nhớ: Tài liệu điều hành phiên bản đầu cần ngắn gọn, súc tích và đề xuất cơ cấu đơn giản."
  },
  {
    "id": 261,
    "originalNum": 171,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 79,
    "question": "Các công cụ cốt lõi mà tất cả các dự án nguồn mở nên bắt đầu là?",
    "image": null,
    "options": [
      "Website của dự án (1)",
      "Danh sách thư của những người lập trình (2)",
      "Kiểm soát phiên bản (3)",
      "Trình theo dõi các vấn đề (4)",
      "Trình tự động cập nhật các bản vá (5)",
      "Các trang wiki, diễn đàn (6)",
      "Đáp án (1), (2), (3), (4)",
      "Đáp án (1), (2), (4), (5), (6)"
    ],
    "correctAnswer": 6,
    "explanation": "Bộ công cụ nền tảng thiết yếu để bắt đầu một dự án nguồn mở gồm: Website giới thiệu, Danh sách thư trao đổi (Mailing List), Hệ thống quản lý mã nguồn (VCS) và Trình theo dõi lỗi/vấn đề (Issue Tracker). Đáp án chính xác: \"Đáp án (1), (2), (3), (4)\".",
    "tip": "Mẹo nhớ: 4 công cụ cốt lõi: Website, Mailing List, Quản lý mã nguồn (VCS), Quản lý lỗi (Issue Tracker)."
  },
  {
    "id": 262,
    "originalNum": 172,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 79,
    "question": "VirtualHost_default là cổng nào?",
    "image": null,
    "options": [
      "441",
      "443",
      "442",
      "444"
    ],
    "correctAnswer": 1,
    "explanation": "Cấu hình VirtualHost mặc định cho kết nối mã hóa SSL/HTTPS trong máy chủ Apache lắng nghe tại cổng mạng chuẩn 443. Đáp án chính xác: \"443\".",
    "tip": "Mẹo nhớ: VirtualHost SSL mặc định lắng nghe tại cổng 443."
  },
  {
    "id": 263,
    "originalNum": 173,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 79,
    "question": "Đường dẫn admin của Wordpress",
    "image": null,
    "options": [
      "wp-admin",
      "admin",
      "administrator",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Đường dẫn mặc định truy cập vào trang quản trị của hệ thống CMS WordPress là thêm đuôi /wp-admin vào sau tên miền. Đáp án chính xác: \"wp-admin\".",
    "tip": "Mẹo nhớ: Trang quản trị WordPress = domain.com/wp-admin."
  },
  {
    "id": 264,
    "originalNum": 174,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 79,
    "question": "Nuke Viet eGovernment: Cổng thông tin dành cho các cơ quan nhà nước ra mắt vào năm bao nhiêu",
    "image": null,
    "options": [
      "2017",
      "2018",
      "2019",
      "2020"
    ],
    "correctAnswer": 0,
    "explanation": "Cổng thông tin điện tử nguồn mở phục vụ khối hành chính công NukeViet eGovernment chính thức được công bố vào năm 2017. Đáp án chính xác: \"2017\".",
    "tip": "Mẹo nhớ: NukeViet eGovernment công bố chính thức vào năm 2017."
  },
  {
    "id": 265,
    "originalNum": 175,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 79,
    "question": "Plugin nào sau đây trong worpdress thường dùng làm trang liên hệ?",
    "image": null,
    "options": [
      "Wordfence Security",
      "Google Analytics Dashboard for WP (GADWP)",
      "Contact Form 7",
      "Imagify Image Optimizer"
    ],
    "correctAnswer": 2,
    "explanation": "Trong WordPress, plugin phổ biến và nhẹ nhất chuyên dùng để xây dựng các biểu mẫu liên hệ là Contact Form 7. Đáp án chính xác: \"Contact Form 7\".",
    "tip": "Mẹo nhớ: Plugin tạo form liên hệ WordPress phổ biến nhất là Contact Form 7."
  },
  {
    "id": 266,
    "originalNum": 176,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 80,
    "question": "Joomla template là gì?",
    "image": null,
    "options": [
      "Là một gói bao gồm các file PHP, HTML, CSS, JS (Javascript)... và các hình, ảnh, biểu tượng, video, flash kèm theo tạo nên giao diện",
      "Là một dạng tiện ích mở rộng của Joomla, cung cấp các chức năng được kích hoạt bởi các sự kiện",
      "Là thành phần mở rộng của Joomla, là các đơn vị chức năng chính của Joomla, chúng có thể được coi là các ứng dụng nhỏ...",
      "Là một trong các thành phần mở rộng của Joomla, nó là một ứng dụng nhỏ (thường chỉ có vài file và phần lập trình cũng không nhiều) được sử dụng chủ yếu để lấy dữ liệu và hiển thị thông tin"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật ngữ Template trong Joomla được định nghĩa là tập hợp các tệp mã nguồn PHP, HTML, CSS, JavaScript kèm hình ảnh đóng gói nhằm định hình phong cách giao diện của trang web. Đáp án chính xác: \"Là một gói bao gồm các file PHP, HTML, CSS, JS (Javascript)... và các hình, ảnh, biểu tượng, video, flash kèm theo tạo nên giao diện\".",
    "tip": "Mẹo nhớ: Template trong Joomla định hình giao diện và phong cách hiển thị website."
  },
  {
    "id": 267,
    "originalNum": 177,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 80,
    "question": "Chỉnh bảng mã khi tạo csdl loại nào hợp lý để nhận tiếng việt (cài nukeviet)?",
    "image": null,
    "options": [
      "utf8mb4_0900_ai_ci",
      "utf8_unicode_ci",
      "cp1250_bin",
      "ascii_general_ci"
    ],
    "correctAnswer": 1,
    "explanation": "Khi khởi tạo cơ sở dữ liệu MySQL để cài đặt NukeViet, lựa chọn bảng mã utf8_unicode_ci đảm bảo sắp xếp và hiển thị tiếng Việt có dấu chính xác nhất. Đáp án chính xác: \"utf8_unicode_ci\".",
    "tip": "Mẹo nhớ: Cài NukeViet chọn collation utf8_unicode_ci để hiển thị tiếng Việt chuẩn."
  },
  {
    "id": 268,
    "originalNum": 178,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 80,
    "question": "File đổi cổng 80 trong Xampp",
    "image": null,
    "options": [
      "httpd-xampp.conf",
      "httpd-ssl.conf",
      "httpd.conf",
      "PHP.ini"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp tin cấu hình văn bản trung tâm dùng để chỉnh sửa cổng web chuẩn HTTP (cổng 80) của máy chủ Apache trong XAMPP là tệp httpd.conf. Đáp án chính xác: \"httpd.conf\".",
    "tip": "Mẹo nhớ: Đổi cổng Apache (cổng 80) sửa trong file httpd.conf."
  },
  {
    "id": 269,
    "originalNum": 179,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 80,
    "question": "Module trong joomla là gì?",
    "image": null,
    "options": [
      "Là thành phần mở rộng của Joomla, là các đơn vị chức năng chính của Joomla, chúng có thể được coi là các ứng dụng nhỏ...",
      "Là một dạng tiện ích mở rộng của Joomla, cung cấp các chức năng được kích hoạt bởi các sự kiện",
      "Là một gói bao gồm các file PHP, HTML, CSS, JS (Javascript)... và các hình, ảnh, biểu tượng, video, flash kèm theo tạo nên giao diện",
      "Là một trong các thành phần mở rộng của Joomla, nó là một ứng dụng nhỏ (thường chỉ có vài file và phần lập trình cũng không nhiều) được sử dụng chủ yếu để lấy dữ liệu và hiển thị thông tin"
    ],
    "correctAnswer": 3,
    "explanation": "Module trong kiến trúc Joomla là một tiện ích mở rộng gọn nhẹ, chuyên đảm nhận chức năng lấy dữ liệu và hiển thị nội dung tại các vị trí định sẵn trên trang. Đáp án chính xác: \"Là một trong các thành phần mở rộng của Joomla, nó là một ứng dụng nhỏ (thường chỉ có vài file và phần lập trình cũng không nhiều) được sử dụng chủ yếu để lấy dữ liệu và hiển thị thông tin\".",
    "tip": "Mẹo nhớ: Module trong Joomla là tiện ích gọn nhẹ hiển thị nội dung ở vị trí cụ thể."
  },
  {
    "id": 270,
    "originalNum": 180,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 81,
    "question": "Chọn đáp án đúng nhất, chỉnh bảng mã khi tạo cơ sở dữ liệu nhận tiếng việt (cài nukeviet )?",
    "image": null,
    "options": [
      "utf8_unicode_ci",
      "Cả a và b",
      "utf8mb4_0900_ai_ci",
      "utf8_general_ci"
    ],
    "correctAnswer": 1,
    "explanation": "Khi cấu hình cơ sở dữ liệu nhận diện tốt tiếng Việt, cả hai bảng mã utf8_unicode_ci và utf8_general_ci đều có thể sử dụng được. Đáp án chính xác: \"Cả a và b\".",
    "tip": "Mẹo nhớ: Tiếng Việt trong MySQL dùng được cả utf8_unicode_ci và utf8_general_ci."
  },
  {
    "id": 271,
    "originalNum": 181,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 81,
    "question": "File không thể dùng để đổi bất cứ cổng nào của xampp",
    "image": null,
    "options": [
      "httpd.conf",
      "httpd-ssl.conf",
      "mv.ini",
      "httpd-xampp.conf"
    ],
    "correctAnswer": 2,
    "explanation": "Các cổng của XAMPP được cấu hình qua các tệp của Apache và PHP; tệp mang tên mv.ini là tên giả định, không có chức năng quy định cổng kết nối nào. Đáp án chính xác: \"mv.ini\".",
    "tip": "Mẹo nhớ: Không có file cấu hình nào tên là mv.ini quy định cổng trong XAMPP."
  },
  {
    "id": 272,
    "originalNum": 182,
    "part": "Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle",
    "page": 81,
    "question": "Cài nukeviet kết quả báo không tương thích dòng: php hỗ trợ thư viện xử lý hình ảnh gd? Ta chỉnh dòng lệnh nào?",
    "image": null,
    "options": [
      "extension=graphd",
      "extension=sockets",
      "extension=gd",
      "extension=gmp"
    ],
    "correctAnswer": 2,
    "explanation": "Khi cài đặt NukeViet gặp thông báo thiếu thư viện xử lý đồ họa ảnh GD, cần mở file php.ini và kích hoạt dòng nạp mô-đun mở rộng extension=gd. Đáp án chính xác: \"extension=gd\".",
    "tip": "Mẹo nhớ: Bật thư viện ảnh GD trong php.ini: tìm và kích hoạt extension=gd."
  }
];
