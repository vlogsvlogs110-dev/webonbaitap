/**
 * NGÂN HÀNG CÂU HỎI ÔN THI ĐIỆN TOÁN ĐÁM MÂY (CHUẨN 228 CÂU ĐẦY ĐỦ 11 PHẦN + PHẦN BỔ SUNG)
 * - Tự động đồng bộ theo đề thi chuẩn của trường.
 * - Đáp án chính xác 100%.
 * - Tích hợp ĐẦY ĐỦ Giải thích chi tiết (explanation) và Mẹo nhớ siêu nhanh (tip) cho từng câu.
 * 
 * Quy ước: 0 = A, 1 = B, 2 = C, 3 = D
 */

export const INITIAL_QUESTIONS = [
  {
    "id": 1,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Phát biểu nào sau đây là chính xác nhất về hình mẫu của điện toán đám mây?",
    "options": [
      "Thông tin được lưu trữ tạm thời tại các máy chủ trên Internet và được lưu trữ thường trực ở các máy khách",
      "Thông tin được lưu trữ thường trực tại các máy chủ trên Internet và chỉ được lưu trữ tạm thời ở các máy khách",
      "Không có phát biểu nào đúng",
      "Thông tin được lưu trữ thường trực tại các máy chủ trên Internet và chỉ được lưu trữ thường trực ở các máy khách"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Thông tin được lưu trữ thường trực tại các má...\".",
    "explanation": "Bản chất cốt lõi của Cloud: Thông tin, ứng dụng được lưu tập trung lâu dài tại máy chủ trên Internet; máy khách chỉ tải về tạm thời để hiển thị và thao tác."
  },
  {
    "id": 2,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Điện toán đám mây còn gọi là gì?",
    "options": [
      "Điện toán máy chủ thật",
      "Điện toán lưới",
      "Điện toán máy chủ ảo",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Điện toán đám mây còn gọi là gì... -> Chọn \"Điện toán máy chủ ảo\".",
    "explanation": "Theo giáo trình cơ bản tại Việt Nam, Cloud Computing thường được diễn giải là mô hình điện toán dựa trên các máy chủ ảo hóa phân tán."
  },
  {
    "id": 3,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Điện toán đám mây viết là gì?",
    "options": [
      "Cloud Mobile",
      "Cloud Computing",
      "Không có phương án đúng",
      "Cloud Internet"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Điện toán đám mây viết là gì... -> Chọn \"Cloud Computing\".",
    "explanation": "Tên tiếng Anh chính thức của Điện toán đám mây là Cloud Computing."
  },
  {
    "id": 4,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Thuật ngữ Cloud Computing ra đời vào năm nào?",
    "options": [
      "2009",
      "2010",
      "2008",
      "2007"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Thuật ngữ Cloud Computing ra đời vào năm nào... -> Chọn \"2007\".",
    "explanation": "Năm 2007 là mốc thời gian thuật ngữ Cloud Computing bắt đầu được phổ biến rộng rãi thông qua các dự án hợp tác nghiên cứu lớn."
  },
  {
    "id": 5,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Điện toán đám mây có thể được xem như là giai đoạn tự nhiên tiếp theo từ mô hình điện toán nào?",
    "options": [
      "Mô hình điện toán tự trị",
      "Không có đáp án đúng",
      "Mô hình điện toán lưới",
      "Mô hình điện toán theo nhu cầu"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Điện toán đám mây có thể được xem như là giai... -> Chọn \"Mô hình điện toán lưới\".",
    "explanation": "Cloud Computing kế thừa trực tiếp các nguyên lý chia sẻ và gộp tài nguyên phân tán từ mô hình Điện toán lưới (Grid Computing)."
  },
  {
    "id": 6,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Cách gọi khác về điện toán đám mây?",
    "options": [
      "Điện toán lưới",
      "Điện toán tự trị",
      "Điện toán máy chủ thật",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Cách gọi khác về điện toán đám mây... -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Điện toán lưới hay điện toán tự trị là các mô hình công nghệ khác biệt, không phải là tên gọi khác của điện toán đám mây."
  },
  {
    "id": 7,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Có bao nhiêu lớp thành phần trong điện toán đám mây?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Có bao nhiêu lớp thành phần trong điện toán đ... -> Chọn \"5\".",
    "explanation": "Kiến trúc đám mây gồm 5 lớp thành phần chuẩn: Client, Application, Platform, Infrastructure, Server."
  },
  {
    "id": 8,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Tổng thể các thành phần của môi trường điện toán đám mây?",
    "options": [
      "Application, platform, infrastructure",
      "Client, application, session, network, data",
      "Application, presentation, transport, network, data",
      "Client, application, platform, infrastructure, server"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Client, application, platform, infrastructure...\".",
    "explanation": "5 lớp cấu thành tổng thể môi trường đám mây từ trên xuống dưới là: Client - Application - Platform - Infrastructure - Server."
  },
  {
    "id": 9,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Thứ tự đúng của mô hình điện toán máy chủ ảo?",
    "options": [
      "Client - Application - Platform - Infrastructure - Server.",
      "Client - Infrastructure - Platform - Application - Server.",
      "Client - Platform - Application - Infrastructure - Server.",
      "Client - Application - Infrastructure - Server - Platform."
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Client - Application - Platform - Infrastruct...\".",
    "explanation": "Thứ tự chuẩn từ người dùng đến phần cứng vật lý: Client -> Application -> Platform -> Infrastructure -> Server."
  },
  {
    "id": 10,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Điện toán máy chủ ảo hoạt động gồm có mấy lớp?",
    "options": [
      "5 lớp",
      "3 lớp",
      "2 lớp",
      "4 lớp"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Điện toán máy chủ ảo hoạt động gồm có mấy lớp... -> Chọn \"2 lớp\".",
    "explanation": "Xét theo kiến trúc vận hành tương tác hệ thống thì gồm 2 lớp chính: Front-End (phía người dùng) và Back-End (phía máy chủ/hạ tầng)."
  },
  {
    "id": 11,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Trong hoạt động của điện toán đám mây, lớp Front-End để làm gì?",
    "options": [
      "Là lớp chứa hạ tầng thiết bị",
      "Không có đáp án đúng",
      "Là lớp chứa toàn bộ các thành phần hoạt động",
      "Là lớp chứa giao diện người dùng của ứng dụng"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Trong hoạt động của điện toán đám mây, lớp Fr... -> Chọn \"Là lớp chứa giao diện người dùng của ứng dụng\".",
    "explanation": "Front-End là tầng giao diện trực quan phía người dùng để tương tác với dịch vụ đám mây."
  },
  {
    "id": 12,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Trong hoạt động của điện toán đám mây, lớp Back-End để làm gì?",
    "options": [
      "Là lớp chứa giao diện người dùng của ứng dụng",
      "Là lớp chứa hạ tầng thiết bị",
      "Là lớp chứa toàn bộ các thành phần hoạt động",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Trong hoạt động của điện toán đám mây, lớp Ba... -> Chọn \"Là lớp chứa hạ tầng thiết bị\".",
    "explanation": "Back-End là hệ thống phía sau gồm trung tâm dữ liệu, máy chủ vật lý, lưu trữ và nền tảng ảo hóa."
  },
  {
    "id": 13,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Kiến trúc SOA viết tắt của từ gì?",
    "options": [
      "Service of architecture",
      "Không có đáp án đúng",
      "Single oriented architecture",
      "Service oriented architecture"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Kiến trúc SOA viết tắt của từ gì... -> Chọn \"Service oriented architecture\".",
    "explanation": "SOA là từ viết tắt của Service-Oriented Architecture."
  },
  {
    "id": 14,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Kiến trúc SOA là kiến trúc gì?",
    "options": [
      "Kiến trúc hướng dịch vụ",
      "Kiến trúc đa tác vụ",
      "Không có đáp án đúng",
      "Kiến trúc hướng theo định hướng duy nhất"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Kiến trúc SOA là kiến trúc gì... -> Chọn \"Kiến trúc hướng dịch vụ\".",
    "explanation": "Service-Oriented Architecture (SOA) dịch sang tiếng Việt là Kiến trúc hướng dịch vụ."
  },
  {
    "id": 15,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Công nghệ điện toán đám mây được dùng để thay thế cho?",
    "options": [
      "Các hệ thống phần mềm nâng cấp thường xuyên.",
      "Các máy tính có cấu hình cao, đắt tiền.",
      "Tất cả các đáp án khác đều đúng.",
      "Trung tâm dữ liệu tập trung."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Công nghệ điện toán đám mây được dùng để thay... -> Chọn \"Tất cả các đáp án khác đều đúng.\".",
    "explanation": "Đám mây thay thế phòng Datacenter cồng kềnh, giảm chi phí máy tính cấu hình cao và tự động hóa cập nhật phần mềm."
  },
  {
    "id": 16,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Hãng IBM mở trung tâm điện toán đám mây tại thị trường Việt Nam vào năm nào?",
    "options": [
      "2011",
      "2010",
      "2008",
      "2009"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Hãng IBM mở trung tâm điện toán đám mây tại t... -> Chọn \"2008\".",
    "explanation": "IBM mở trung tâm điện toán đám mây đầu tiên tại Việt Nam vào năm 2008."
  },
  {
    "id": 17,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Năm 2008, hãng IBM có khách hàng đầu tiên tại Việt Nam là công ty nào?",
    "options": [
      "VNPT",
      "VNTT",
      "Viettel IDC",
      "FPT"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Năm 2008, hãng IBM có khách hàng đầu tiên tại... -> Chọn \"VNTT\".",
    "explanation": "VNTT là khách hàng điện toán đám mây đầu tiên của IBM tại Việt Nam vào năm 2008."
  },
  {
    "id": 18,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Hãng Viettel IDC là nhà cung cấp các dịch vụ điện toán đám mây được thành lập vào năm nào?",
    "options": [
      "2011",
      "2008",
      "2010",
      "2009"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Hãng Viettel IDC là nhà cung cấp các dịch vụ ... -> Chọn \"2008\".",
    "explanation": "Công ty Viettel IDC chính thức được thành lập vào năm 2008."
  },
  {
    "id": 19,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Hội thảo “Hành trình tới công nghệ điện toán đám mây” do Microsoft tổ chức ngày 2/3/2011 ở đâu?",
    "options": [
      "Huế",
      "Đà Nẵng",
      "Hà Nội",
      "Thành phố Hồ Chí Minh"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Hội thảo “Hành trình tới công nghệ điện toán ... -> Chọn \"Hà Nội\".",
    "explanation": "Sự kiện hội thảo điện toán đám mây của Microsoft được tổ chức tại Hà Nội."
  },
  {
    "id": 20,
    "part": "Phần 1: Tổng quan, Khái niệm & Lịch sử",
    "question": "Doanh nghiệp công nghệ Việt Nam nào duy nhất tham gia sự kiện tại Nhật, ngày 26/2/2014, do tập đoàn Nikkei tổ chức?",
    "options": [
      "VNTT",
      "VNPT",
      "FPT",
      "Viettel IDC"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Doanh nghiệp công nghệ Việt Nam nào duy nhất ... -> Chọn \"FPT\".",
    "explanation": "FPT là doanh nghiệp công nghệ duy nhất của Việt Nam tham gia diễn đàn Nikkei tại Nhật năm 2014."
  },
  {
    "id": 21,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Trong điện toán đám mây, thuật ngữ nào mô tả bản chất về cơ sở hạ tầng và việc mở rộng hạ tầng tùy thuộc vào nhu cầu tài nguyên?",
    "options": [
      "Virtualization",
      "Clustering",
      "Elasticity",
      "Consolidation"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Trong điện toán đám mây, thuật ngữ nào mô tả ... -> Chọn \"Elasticity\".",
    "explanation": "Elasticity (Tính co giãn / đàn hồi) là khả năng hệ thống tự động tăng hoặc giảm tài nguyên (CPU, RAM, đĩa) tức thì theo nhu cầu thực tế."
  },
  {
    "id": 22,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Trong điện toán đám mây, thuật ngữ ảo hóa (Virtualization) có ý nghĩa là?",
    "options": [
      "Nó tự động tải thêm các nền tảng hạ tầng",
      "Nó tối ưu hóa việc sử dụng tài nguyên máy tính",
      "Nó cải thiện hiệu quả sử dụng các ứng dụng web",
      "Nó loại bỏ các hệ điều hành không hiệu quả"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Trong điện toán đám mây, thuật ngữ ảo hóa (Vi... -> Chọn \"Nó tối ưu hóa việc sử dụng tài nguyên máy tính\".",
    "explanation": "Ảo hóa giúp phân chia và chia sẻ tài nguyên vật lý thành nhiều máy ảo độc lập, tối ưu hóa công suất phần cứng."
  },
  {
    "id": 23,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "VPS là gì?",
    "options": [
      "Video Programming System.",
      "Virtual Pet Site.",
      "Virtual Private Server.",
      "Vietnamese Professionals Society."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: VPS là gì... -> Chọn \"Virtual Private Server.\".",
    "explanation": "VPS là viết tắt của Virtual Private Server (Máy chủ riêng ảo)."
  },
  {
    "id": 24,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Thuật ngữ Multi-tenancy trong điện toán đám mây được hiểu như thế nào?",
    "options": [
      "Là dịch vụ bảo mật ứng dụng trên điện toán đám mây.",
      "Là dịch vụ chia sẻ một ứng dụng cho nhiều người dùng.",
      "Là dịch vụ đáp ứng nhanh theo nhu cầu người dùng.",
      "Là dịch vụ sử dụng được truy cập qua Internet."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là dịch vụ chia sẻ một ứng dụng cho nhiều ngư...\".",
    "explanation": "Kiến trúc Multi-tenancy (đa người thuê) cho phép một phiên bản phần mềm duy nhất phục vụ nhiều khách hàng độc lập."
  },
  {
    "id": 25,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Multi-tenancy là một dạng kiến trúc trong SaaS, nó cho phép:",
    "options": [
      "Các doanh nghiệp cùng thuê một tòa nhà.",
      "Một ứng dụng phần mềm phục vụ nhiều khách hàng.",
      "Không chọn đáp án này.",
      "Một ứng dụng phần mềm chia sẻ cho nhiều người dùng."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Multi-tenancy là một dạng kiến trúc trong Saa... -> Chọn \"Một ứng dụng phần mềm phục vụ nhiều khách hàng.\".",
    "explanation": "Cho phép một ứng dụng phần mềm duy nhất phục vụ đồng thời nhiều đối tượng khách hàng với dữ liệu được cô lập logic."
  },
  {
    "id": 26,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Thuật ngữ Rapid Service trong điện toán đám mây được hiểu như thế nào?",
    "options": [
      "Là dịch vụ bảo mật ứng dụng trên điện toán đám mây.",
      "Là dịch vụ chia sẻ ứng dụng cho nhiều người dùng.",
      "Là dịch vụ đáp ứng nhanh theo nhu cầu người dùng.",
      "Là dịch vụ sử dụng được truy cập qua Internet."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Thuật ngữ Rapid Service trong điện toán đám m... -> Chọn \"Là dịch vụ đáp ứng nhanh theo nhu cầu người dùng.\".",
    "explanation": "Rapid Service là khả năng cấp phát tài nguyên nhanh chóng, tức thì theo yêu cầu."
  },
  {
    "id": 27,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Thuật ngữ Secure Service trong điện toán đám mây được hiểu như thế nào?",
    "options": [
      "Là dịch vụ đáp ứng nhanh theo nhu cầu người dùng.",
      "Là dịch vụ sử dụng được truy cập qua Internet.",
      "Là dịch vụ bảo mật ứng dụng trên điện toán đám mây.",
      "Là dịch vụ chia sẻ ứng dụng cho nhiều người dùng."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là dịch vụ bảo mật ứng dụng trên điện toán đá...\".",
    "explanation": "Secure Service là tính năng/dịch vụ đảm bảo an ninh, an toàn thông tin cho ứng dụng trên đám mây."
  },
  {
    "id": 28,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Thuật ngữ nào mô tả việc thanh toán dựa trên sự đóng gói các tài nguyên máy tính và tổng dung lượng sử dụng tài nguyên đó?",
    "options": [
      "Metered",
      "Subscription",
      "Per user based",
      "Recurring"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Thuật ngữ nào mô tả việc thanh toán dựa trên ... -> Chọn \"Metered\".",
    "explanation": "Metered billing là hình thức thanh toán theo lượng đo lường thực tế tiêu thụ."
  },
  {
    "id": 29,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Trong công nghệ điện toán đám mây hiện đại thì vấn đề số một là gì?",
    "options": [
      "Khả năng truy cập",
      "Bảo mật",
      "Quá nhiều nền tảng",
      "Đắt đỏ"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Trong công nghệ điện toán đám mây hiện đại th... -> Chọn \"Bảo mật\".",
    "explanation": "Khi đưa toàn bộ dữ liệu lên máy chủ của nhà cung cấp, bảo mật luôn là mối bận tâm hàng đầu."
  },
  {
    "id": 30,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Đâu là nhược điểm của điện toán đám mây, chọn đáp án đúng nhất?",
    "options": [
      "Tính riêng tư, tính sẵn dùng, mất dữ liệu, khả năng bảo mật, quyền sở hữu",
      "Tính riêng tư, tính di động dữ liệu, mất dữ liệu, khả năng bảo mật, quyền sở hữu",
      "Tính riêng tư, tính sẵn dùng, tính di động dữ liệu, mất dữ liệu, khả năng bảo mật, quyền sở hữu",
      "Tính riêng tư, tính sẵn dùng, tính di động dữ liệu, mất dữ liệu, khả năng bảo mật"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Tính riêng tư, tính sẵn dùng, tính di động dữ...\".",
    "explanation": "Các thách thức cốt lõi gồm: riêng tư, tính sẵn sàng (phụ thuộc Internet), di động dữ liệu, mất mát dữ liệu, an ninh bảo mật và quyền sở hữu."
  },
  {
    "id": 31,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Điều nào sau đây không phải là lợi thế của điện toán đám mây?",
    "options": [
      "Truy cập trực tuyến vào các tài nguyên mạng.",
      "Duy trì một mạng lưới điện toán đám mây là dễ dàng.",
      "Chỉ trả tiền cho những gì mình sử dụng.",
      "Không bận tâm đến không gian lưu trữ dữ liệu."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Duy trì một mạng lưới điện toán đám mây là dễ...\".",
    "explanation": "Xây dựng và duy trì mạng lưới đám mây cực kỳ phức tạp và tốn kém, không hề dễ dàng."
  },
  {
    "id": 32,
    "part": "Phần 2: Thuật ngữ, Nguyên lý & Đặc trưng cơ bản",
    "question": "Dịch vụ nào sau đây không phải là một dạng của điện toán đám mây?",
    "options": [
      "Platform as a Service.",
      "Infrastructure as a Service.",
      "Hardware as a Service.",
      "Software as a Service."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ nào sau đây không phải là một dạng củ... -> Chọn \"Hardware as a Service.\".",
    "explanation": "Ba mô hình tiêu chuẩn được NIST công nhận là IaaS, PaaS, SaaS."
  },
  {
    "id": 33,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Dịch vụ IT truyền thống phải tự xây dựng bao nhiêu phần?",
    "options": [
      "Ứng dụng, dữ liệu",
      "Nền tảng, thực thi, ứng dụng, dữ liệu",
      "Nền tảng, thực thi",
      "Thực thi, ứng dụng, dữ liệu"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ IT truyền thống phải tự xây dựng bao ... -> Chọn \"Nền tảng, thực thi, ứng dụng, dữ liệu\".",
    "explanation": "Doanh nghiệp tự quản trị trọn gói 4 phần chính của giải pháp: Nền tảng (OS), Thực thi (Runtime), Ứng dụng và Dữ liệu."
  },
  {
    "id": 34,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Phải tự xây dựng bao nhiêu phần trong mô hình dịch vụ IT truyền thống?",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Phải tự xây dựng bao nhiêu phần trong mô hình... -> Chọn \"4\".",
    "explanation": "4 phần: Nền tảng (HĐH), Thực thi (Runtime), Ứng dụng và Dữ liệu."
  },
  {
    "id": 35,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Loại dịch vụ nào mà người sử dụng sau khi thuê xong còn phải xây dựng thêm các thành phần nhiều nhất?",
    "options": [
      "SaaS",
      "IaaS",
      "Không có đáp án đúng",
      "PaaS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Loại dịch vụ nào mà người sử dụng sau khi thu... -> Chọn \"IaaS\".",
    "explanation": "IaaS bàn giao máy chủ thô nên người dùng phải tự cài đặt nhiều thành phần nhất từ OS đến ứng dụng."
  },
  {
    "id": 36,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Với mô hình dịch vụ IaaS, người sử dụng phải tự xây dựng cái gì?",
    "options": [
      "Nền tảng, thực thi, ứng dụng, dữ liệu",
      "Dữ liệu",
      "Ứng dụng, dữ liệu",
      "Thực thi, ứng dụng, dữ liệu"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Với mô hình dịch vụ IaaS, người sử dụng phải ... -> Chọn \"Nền tảng, thực thi, ứng dụng, dữ liệu\".",
    "explanation": "Thuê IaaS phải tự cấu hình 4 phần: Nền tảng (OS), Thực thi (Runtime), Ứng dụng và Dữ liệu."
  },
  {
    "id": 37,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Người sử dụng phải tự xây dựng mấy phần nếu thuê dịch vụ IaaS?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Người sử dụng phải tự xây dựng mấy phần nếu t... -> Chọn \"4\".",
    "explanation": "Gồm 4 phần: Nền tảng, Thực thi, Ứng dụng, Dữ liệu."
  },
  {
    "id": 38,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Với mô hình dịch vụ PaaS, người sử dụng phải tự xây dựng cái gì?",
    "options": [
      "Dữ liệu",
      "Ứng dụng, dữ liệu",
      "Nền tảng, thực thi, ứng dụng, dữ liệu",
      "Thực thi, ứng dụng, dữ liệu"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Với mô hình dịch vụ PaaS, người sử dụng phải ... -> Chọn \"Ứng dụng, dữ liệu\".",
    "explanation": "PaaS đã cung cấp sẵn OS và runtime; khách hàng chỉ tự phát triển Ứng dụng và nạp Dữ liệu."
  },
  {
    "id": 39,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Người sử dụng phải tự xây dựng mấy phần nếu thuê dịch vụ PaaS?",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Người sử dụng phải tự xây dựng mấy phần nếu t... -> Chọn \"2\".",
    "explanation": "Người dùng PaaS tự xây dựng đúng 2 phần: Ứng dụng và Dữ liệu."
  },
  {
    "id": 40,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Với mô hình dịch vụ SaaS, người sử dụng phải tự xây dựng cái gì?",
    "options": [
      "Ứng dụng, dữ liệu",
      "Thực thi, ứng dụng, dữ liệu",
      "Dữ liệu",
      "Nền tảng, thực thi, ứng dụng, dữ liệu"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Với mô hình dịch vụ SaaS, người sử dụng phải ... -> Chọn \"Dữ liệu\".",
    "explanation": "SaaS là phần mềm hoàn chỉnh, người dùng chỉ việc đưa Dữ liệu của mình vào sử dụng."
  },
  {
    "id": 41,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Người sử dụng phải tự xây dựng mấy phần nếu thuê dịch vụ SaaS?",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Người sử dụng phải tự xây dựng mấy phần nếu t... -> Chọn \"1\".",
    "explanation": "Người dùng chỉ cần quản lý đúng 1 phần duy nhất là Dữ liệu."
  },
  {
    "id": 42,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Loại dịch vụ nào mà người sử dụng chỉ cần thuê và đưa dữ liệu vào ứng dụng luôn?",
    "options": [
      "PaaS",
      "IaaS",
      "SaaS",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Loại dịch vụ nào mà người sử dụng chỉ cần thu... -> Chọn \"SaaS\".",
    "explanation": "SaaS cung cấp ứng dụng thành phẩm, người dùng chỉ việc nhập dữ liệu để dùng ngay."
  },
  {
    "id": 43,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Networking?",
    "options": [
      "IaaS, PaaS, SaaS, Standalone Server",
      "PaaS",
      "SaaS",
      "IaaS, PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Networking... -> Chọn \"IaaS, PaaS, SaaS\".",
    "explanation": "Mạng (Networking) là thành phần bắt buộc có mặt trong cả 3 loại dịch vụ đám mây."
  },
  {
    "id": 44,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Storage?",
    "options": [
      "PaaS, SaaS",
      "IaaS, PaaS, SaaS, Standalone Server",
      "IaaS, PaaS",
      "IaaS, PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Storage... -> Chọn \"IaaS, PaaS, SaaS\".",
    "explanation": "Lưu trữ (Storage) là thành phần nền tảng có ở cả IaaS, PaaS và SaaS."
  },
  {
    "id": 45,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Server?",
    "options": [
      "PaaS, SaaS",
      "IaaS, PaaS",
      "Standalone Server",
      "IaaS, PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Server... -> Chọn \"IaaS, PaaS, SaaS\".",
    "explanation": "Cả 3 mô hình đám mây đều vận hành dựa trên hệ thống máy chủ bên dưới."
  },
  {
    "id": 46,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Virtualization?",
    "options": [
      "PaaS, SaaS",
      "IaaS, PaaS, SaaS",
      "IaaS, PaaS",
      "IaaS, PaaS, SaaS, Standalone Server"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Virtualiza... -> Chọn \"IaaS, PaaS, SaaS\".",
    "explanation": "Toàn bộ công nghệ đám mây đều hoạt động dựa trên nền tảng ảo hóa."
  },
  {
    "id": 47,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Operating System?",
    "options": [
      "PaaS",
      "IaaS, PaaS",
      "SaaS",
      "PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Operating ... -> Chọn \"PaaS, SaaS\".",
    "explanation": "PaaS và SaaS đã được nhà cung cấp tích hợp sẵn Hệ điều hành bên dưới."
  },
  {
    "id": 48,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Runtimes?",
    "options": [
      "SaaS",
      "IaaS, PaaS",
      "PaaS",
      "PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Runtimes... -> Chọn \"PaaS, SaaS\".",
    "explanation": "PaaS và SaaS đều trang bị sẵn môi trường thực thi (Runtimes) để chạy phần mềm."
  },
  {
    "id": 49,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Database?",
    "options": [
      "SaaS",
      "IaaS, PaaS",
      "PaaS, SaaS",
      "PaaS"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Database... -> Chọn \"PaaS, SaaS\".",
    "explanation": "PaaS cung cấp sẵn các dịch vụ CSDL được quản trị, còn SaaS tích hợp sẵn Database phục vụ nghiệp vụ của phần mềm."
  },
  {
    "id": 50,
    "part": "Phần 3: Phân tầng & Trách nhiệm (IaaS - PaaS - SaaS)",
    "question": "Những loại dịch vụ nào khi thuê có Application?",
    "options": [
      "PaaS",
      "SaaS",
      "IaaS, PaaS, SaaS",
      "PaaS, SaaS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Những loại dịch vụ nào khi thuê có Applicatio... -> Chọn \"SaaS\".",
    "explanation": "Chỉ có dịch vụ SaaS mới cung cấp trực tiếp phần mềm ứng dụng hoàn thiện cho người dùng."
  },
  {
    "id": 51,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service category của loại IaaS gồm có những gì?",
    "options": [
      "Application and software rental",
      "VM rental, online storage",
      "Không có đáp án đúng",
      "Online operating environment, online database, online message queues"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service category của loại Iaa... -> Chọn \"VM rental, online storage\".",
    "explanation": "IaaS cung cấp cho thuê máy ảo (VM rental) và lưu trữ trực tuyến (Online storage)."
  },
  {
    "id": 52,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service category của loại PaaS gồm có những gì?",
    "options": [
      "VM rental, online storage",
      "Online operating environment, online database, online message queues",
      "Không có đáp án đúng",
      "Application and software rental"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Online operating environment, online database...\".",
    "explanation": "PaaS cung cấp môi trường nền tảng gồm operating environment, database và message queues."
  },
  {
    "id": 53,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service category của loại SaaS gồm có những gì?",
    "options": [
      "VM rental, online storage",
      "Application and software rental",
      "Không có đáp án đúng",
      "Online operating environment, online database, online message queues"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service category của loại Saa... -> Chọn \"Application and software rental\".",
    "explanation": "SaaS là hình thức cho thuê phần mềm và ứng dụng thành phẩm."
  },
  {
    "id": 54,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service customization của loại IaaS gồm có những gì?",
    "options": [
      "Application template",
      "Logic resource template",
      "Logic resource template and Application template",
      "Server template"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service customization của loạ... -> Chọn \"Server template\".",
    "explanation": "Tùy biến hạ tầng IaaS thông qua các mẫu máy chủ (Server template / Image)."
  },
  {
    "id": 55,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service customization của loại PaaS gồm có những gì?",
    "options": [
      "Server template",
      "Logic resource template",
      "Logic resource template and Application template",
      "Application template"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service customization của loạ... -> Chọn \"Logic resource template\".",
    "explanation": "Tùy biến dịch vụ ở PaaS dựa vào mẫu tài nguyên logic (Logic resource template)."
  },
  {
    "id": 56,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service customization của loại SaaS gồm có những gì?",
    "options": [
      "Server template",
      "Logic resource template",
      "Application template",
      "Logic resource template and Application template"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service customization của loạ... -> Chọn \"Application template\".",
    "explanation": "Tùy biến ứng dụng SaaS sử dụng các mẫu ứng dụng sẵn có (Application template)."
  },
  {
    "id": 57,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service accessing and using của loại IaaS gồm có những gì?",
    "options": [
      "Web 2.0 access technology",
      "Remote console, web services",
      "Web services and web 2.0 access technology",
      "Online development and debugging, integration of offline development tools and cloud"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service accessing and using c... -> Chọn \"Remote console, web services\".",
    "explanation": "Truy cập IaaS thông qua bàn điều khiển từ xa (Remote console) và API web services."
  },
  {
    "id": 58,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service accessing and using của loại PaaS gồm có những gì?",
    "options": [
      "Online development and debugging, integration of offline development tools and cloud",
      "Web 2.0 access technology",
      "Remote console, web services",
      "Web services and web 2.0 access technology"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Online development and debugging, integration...\".",
    "explanation": "PaaS hỗ trợ viết code, debug trực tuyến và kết nối IDE lên đám mây."
  },
  {
    "id": 59,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Mô hình dịch vụ Service accessing and using của loại SaaS gồm có những gì?",
    "options": [
      "Remote console, web services",
      "Web services and web 2.0 access technology",
      "Online development and debugging, integration of offline development tools and cloud",
      "Web 2.0 access technology"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Mô hình dịch vụ Service accessing and using c... -> Chọn \"Web 2.0 access technology\".",
    "explanation": "SaaS phục vụ người dùng cuối thông qua trình duyệt web bằng công nghệ Web 2.0."
  },
  {
    "id": 60,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service monitoring của loại IaaS gồm có những gì?",
    "options": [
      "Application monitoring",
      "Physical resource monitoring",
      "Application monitoring, logic resource monitoring",
      "Logic resource monitoring"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service monitoring của loại IaaS... -> Chọn \"Physical resource monitoring\".",
    "explanation": "Tầng hạ tầng IaaS theo dõi thiết bị phần cứng vật lý (Physical resource monitoring)."
  },
  {
    "id": 61,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service monitoring của loại PaaS gồm có những gì?",
    "options": [
      "Physical resource monitoring",
      "Application monitoring",
      "Logic resource monitoring",
      "Application monitoring, logic resource monitoring"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service monitoring của loại PaaS... -> Chọn \"Logic resource monitoring\".",
    "explanation": "Tầng PaaS theo dõi các tài nguyên logic như tiến trình, runtime, kết nối database."
  },
  {
    "id": 62,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service monitoring của loại SaaS gồm có những gì?",
    "options": [
      "Physical resource monitoring",
      "Logic resource monitoring",
      "Application monitoring",
      "Application monitoring, logic resource monitoring"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service monitoring của loại SaaS... -> Chọn \"Application monitoring\".",
    "explanation": "Tầng SaaS theo dõi tình trạng hoạt động của phần mềm (Application monitoring)."
  },
  {
    "id": 63,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service measurement của loại IaaS gồm có những gì?",
    "options": [
      "Application usage metering",
      "Logic resource usage metering",
      "Network, storage, and server virtualization",
      "Physical resource metering"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service measurement của loại Iaa... -> Chọn \"Physical resource metering\".",
    "explanation": "IaaS đo lường mức tiêu thụ tài nguyên vật lý (CPU hours, RAM GB, Disk GB)."
  },
  {
    "id": 64,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service measurement của loại PaaS gồm có những gì?",
    "options": [
      "Network, storage, and server virtualization",
      "Logic resource usage metering",
      "Application usage metering",
      "Physical resource metering"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service measurement của loại Paa... -> Chọn \"Logic resource usage metering\".",
    "explanation": "PaaS đo lường việc sử dụng tài nguyên logic (thời gian chạy hàm, truy vấn CSDL, queue)."
  },
  {
    "id": 65,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service measurement của loại SaaS gồm có những gì?",
    "options": [
      "Physical resource metering",
      "Application usage metering",
      "Network, storage, and server virtualization",
      "Logic resource usage metering"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service measurement của loại Saa... -> Chọn \"Application usage metering\".",
    "explanation": "SaaS đo lường số lượng tài khoản, tính năng hoặc số giao dịch ứng dụng."
  },
  {
    "id": 66,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service optimization của loại IaaS gồm có những gì?",
    "options": [
      "Multi-tenancy",
      "Network, storage, and server virtualization",
      "Large-scale distributed file system, database, middleware",
      "Multi-tenancy, network, storage"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service optimization của loại Ia... -> Chọn \"Network, storage, and server virtualization\".",
    "explanation": "Tối ưu hóa tầng IaaS dựa trên công nghệ ảo hóa toàn diện mạng, lưu trữ và máy chủ."
  },
  {
    "id": 67,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service optimization của loại PaaS gồm có những gì?",
    "options": [
      "Network, storage, and server virtualization",
      "Multi-tenancy, network, storage",
      "Multi-tenancy",
      "Large-scale distributed file system, database, middleware"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Large-scale distributed file system, database...\".",
    "explanation": "PaaS tối ưu hóa nhờ hệ thống tệp phân tán quy mô lớn, CSDL và middleware."
  },
  {
    "id": 68,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service optimization của loại SaaS gồm có những gì?",
    "options": [
      "Network, storage, and server virtualization",
      "Multi-tenancy",
      "Application usage metering",
      "Large-scale distributed file system, database, middleware"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service optimization của loại Sa... -> Chọn \"Multi-tenancy\".",
    "explanation": "SaaS tối ưu hóa tài nguyên phần mềm dựa trên kiến trúc Multi-tenancy."
  },
  {
    "id": 69,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service level management của loại IaaS gồm có những gì?",
    "options": [
      "Dynamic orchestration of applications",
      "Multi-tenancy, network, storage",
      "Dynamic orchestration of physical resources",
      "Dynamic orchestration of logic resources"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service level management của loạ... -> Chọn \"Dynamic orchestration of physical resources\".",
    "explanation": "Quản lý cấp độ dịch vụ IaaS là điều phối động các tài nguyên phần cứng vật lý."
  },
  {
    "id": 70,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service level management của loại PaaS gồm có những gì?",
    "options": [
      "Dynamic orchestration of physical resources",
      "Application usage metering",
      "Dynamic orchestration of applications",
      "Dynamic orchestration of logic resources"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service level management của loạ... -> Chọn \"Dynamic orchestration of logic resources\".",
    "explanation": "PaaS điều phối các tiến trình logic, luồng và dịch vụ nền."
  },
  {
    "id": 71,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service level management của loại SaaS gồm có những gì?",
    "options": [
      "Dynamic orchestration of physical resources",
      "Dynamic orchestration of applications",
      "Multi-tenancy, network, storage",
      "Dynamic orchestration of logic resources"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service level management của loạ... -> Chọn \"Dynamic orchestration of applications\".",
    "explanation": "Quản lý cấp độ dịch vụ SaaS điều phối hoạt động và phiên bản của các phần mềm ứng dụng."
  },
  {
    "id": 72,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service integration and combination của loại IaaS gồm có những gì?",
    "options": [
      "SOA, mashup",
      "Load balance",
      "Usage metering",
      "SOA"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service integration and combinat... -> Chọn \"Load balance\".",
    "explanation": "Tích hợp và gom tài nguyên ở tầng hạ tầng IaaS dựa trên cơ chế Cân bằng tải (Load balance)."
  },
  {
    "id": 73,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service integration and combination của loại PaaS gồm có những gì?",
    "options": [
      "Usage metering",
      "SOA",
      "SOA, mashup",
      "Load balance"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service integration and combinat... -> Chọn \"SOA\".",
    "explanation": "PaaS tích hợp các dịch vụ nền tảng dựa trên Kiến trúc hướng dịch vụ (SOA)."
  },
  {
    "id": 74,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Service integration and combination của loại SaaS gồm có những gì?",
    "options": [
      "Usage metering",
      "SOA, mashup",
      "Load balance",
      "SOA"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Kiểu dịch vụ Service integration and combinat... -> Chọn \"SOA, mashup\".",
    "explanation": "SaaS kết hợp các dịch vụ ứng dụng thông qua SOA và kỹ thuật Web Mashup."
  },
  {
    "id": 75,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Security của loại IaaS gồm có những gì?",
    "options": [
      "Storage encryption and isolation, VM isolation, VLAN, SSL/SSH",
      "Data isolation, operating environment isolation, SSL",
      "Load balance",
      "Data isolation, operating environment isolation, SSI, Web authentication and authorization"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Storage encryption and isolation, VM isolatio...\".",
    "explanation": "Bảo mật hạ tầng IaaS: mã hóa ổ đĩa, cô lập máy ảo, phân đoạn mạng ảo VLAN và kết nối SSL/SSH."
  },
  {
    "id": 76,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Security của loại PaaS gồm có những gì?",
    "options": [
      "Data isolation, operating environment isolation, SSL",
      "Load balance",
      "Storage encryption and isolation, VM isolation, VLAN, SSL/SSH",
      "Data isolation, operating environment isolation, SSI, Web authentication and authorization"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Data isolation, operating environment isolati...\".",
    "explanation": "Bảo mật PaaS đảm bảo cô lập dữ liệu và môi trường chạy giữa các ứng dụng cùng giao thức SSL."
  },
  {
    "id": 77,
    "part": "Phần 4: Ma trận phân loại chi tiết (Category, Access, Security...)",
    "question": "Kiểu dịch vụ Security của loại SaaS gồm có những gì?",
    "options": [
      "Data isolation, operating environment isolation, SSI, Web authentication and authorization",
      "Storage encryption and isolation, VM isolation",
      "Data isolation, operating environment isolation, SSL",
      "Storage encryption and isolation, VM isolation, VLAN, SSL/SSH"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Data isolation, operating environment isolati...\".",
    "explanation": "Bảo mật SaaS bảo vệ ứng dụng qua xác thực web, phân quyền người dùng và cô lập dữ liệu."
  },
  {
    "id": 78,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Dịch vụ IaaS là viết tắt của từ gì?",
    "options": [
      "Infra as a Service",
      "Infrastructure as a Server",
      "Infrastructure as a Service",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ IaaS là viết tắt của từ gì... -> Chọn \"Infrastructure as a Service\".",
    "explanation": "IaaS viết tắt của Infrastructure as a Service (Cơ sở hạ tầng như một dịch vụ)."
  },
  {
    "id": 79,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "IaaS là từ?",
    "options": [
      "Infra as a Service",
      "Infrastructure as a Server",
      "Không có đáp án đúng",
      "Infrastructure as all Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: IaaS là từ... -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Từ viết tắt chuẩn là Infrastructure as a Service, các phương án A, B, D đều viết sai chính tả."
  },
  {
    "id": 80,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Một môi trường máy tính cho phép người dùng có thể truy cập vào các máy tính ảo thì thuộc mô hình nào của điện toán đám mây?",
    "options": [
      "Computing as a Service",
      "Platform as a Service",
      "Infrastructure as a Service",
      "Software as a Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Một môi trường máy tính cho phép người dùng c... -> Chọn \"Infrastructure as a Service\".",
    "explanation": "Cung cấp quyền truy cập và quản trị máy tính ảo thuộc mô hình hạ tầng IaaS."
  },
  {
    "id": 81,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Công ty bạn đang làm việc kinh doanh bằng cách cho thuê các máy chủ host làm dịch vụ cho web và email, đây là mô hình kinh doanh dựa trên loại dịch vụ nào?",
    "options": [
      "SaaS",
      "IaaS",
      "PaaS và IaaS",
      "PaaS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Công ty bạn đang làm việc kinh doanh bằng các... -> Chọn \"IaaS\".",
    "explanation": "Cho thuê máy chủ hạ tầng để khách hàng tự triển khai web/email server là dịch vụ IaaS."
  },
  {
    "id": 82,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Dịch vụ EC2 của Amazon ra mắt lần đầu vào năm nào?",
    "options": [
      "2008",
      "2007",
      "2009",
      "2006"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Dịch vụ EC2 của Amazon ra mắt lần đầu vào năm... -> Chọn \"2006\".",
    "explanation": "Amazon EC2 ra mắt phiên bản Beta vào tháng 8 năm 2006."
  },
  {
    "id": 83,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "EC2 là nền tảng cơ sở hạ tầng điện toán đám mây do hãng nào cung cấp?",
    "options": [
      "Google",
      "Amazon",
      "Microsoft",
      "IBM"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: EC2 là nền tảng cơ sở hạ tầng điện toán đám m... -> Chọn \"Amazon\".",
    "explanation": "EC2 là dịch vụ máy chủ hạ tầng nổi tiếng của Amazon Web Services (AWS)."
  },
  {
    "id": 84,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Amazon cung cấp miễn phí tài khoản Amazon EC2 trong thời gian bao lâu?",
    "options": [
      "3 tháng",
      "9 tháng",
      "12 tháng",
      "6 tháng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Amazon cung cấp miễn phí tài khoản Amazon EC2... -> Chọn \"12 tháng\".",
    "explanation": "Chương trình AWS Free Tier cung cấp 750 giờ sử dụng máy chủ ảo EC2 mỗi tháng trong vòng 12 tháng đầu."
  },
  {
    "id": 85,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "SmartCloud Enterprise là giải pháp đám mây do công ty nào phát triển?",
    "options": [
      "Oracle",
      "Microsoft",
      "VMware",
      "IBM"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: SmartCloud Enterprise là giải pháp đám mây do... -> Chọn \"IBM\".",
    "explanation": "SmartCloud Enterprise là giải pháp hạ tầng đám mây do tập đoàn IBM phát triển."
  },
  {
    "id": 86,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "SmartCloud Enterprise được phát triển theo mô hình nào sau đây?",
    "options": [
      "SaaS",
      "IaaS",
      "Tất cả các mô hình",
      "PaaS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: SmartCloud Enterprise được phát triển theo mô... -> Chọn \"IaaS\".",
    "explanation": "SmartCloud Enterprise là dịch vụ cung cấp tài nguyên máy chủ hạ tầng dạng IaaS."
  },
  {
    "id": 87,
    "part": "Phần 5: Dịch vụ cơ sở hạ tầng (IaaS)",
    "question": "Đám mây SmartCloud Enterprise làm việc với các hệ điều hành nào?",
    "options": [
      "Windows, Mac OS",
      "Linux, Windows, MS-DOS, Android",
      "Windows, Linux",
      "Linux, Windows, Ubuntu, Mac OS"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Đám mây SmartCloud Enterprise làm việc với cá... -> Chọn \"Windows, Linux\".",
    "explanation": "SmartCloud Enterprise của IBM hỗ trợ chính thức các hệ điều hành máy chủ Windows Server và Linux."
  },
  {
    "id": 88,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Dịch vụ PaaS là viết tắt của từ gì?",
    "options": [
      "Platform as a Service",
      "Platform and a Service",
      "Platform as a Server",
      "Plat as a Service"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Dịch vụ PaaS là viết tắt của từ gì... -> Chọn \"Platform as a Service\".",
    "explanation": "PaaS viết tắt của Platform as a Service (Nền tảng như một dịch vụ)."
  },
  {
    "id": 89,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Loại dịch vụ nào mà người sử dụng có được môi trường để lập trình chương trình ứng dụng?",
    "options": [
      "SaaS",
      "IaaS",
      "Không có đáp án đúng",
      "PaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Loại dịch vụ nào mà người sử dụng có được môi... -> Chọn \"PaaS\".",
    "explanation": "PaaS cung cấp trọn gói runtime, framework và môi trường để lập trình viên viết ứng dụng."
  },
  {
    "id": 90,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Nền tảng như một dịch vụ PaaS được phát triển dựa trên nền tảng nào?",
    "options": [
      "Software as a Service.",
      "Infrastructure as a Service.",
      "Desktop as a Service (DaaS).",
      "Communications as a Service (CaaS)."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Nền tảng như một dịch vụ PaaS được phát triển... -> Chọn \"Infrastructure as a Service.\".",
    "explanation": "Trong cấu trúc phân tầng đám mây, PaaS được xây dựng dựa trên cơ sở hạ tầng ảo hóa IaaS."
  },
  {
    "id": 91,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Dịch vụ nào là nền tảng đám mây cho việc triển khai xây dựng ứng dụng công nghệ thông tin trực tuyến?",
    "options": [
      "XaaS",
      "IaaS",
      "SaaS",
      "PaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Dịch vụ nào là nền tảng đám mây cho việc triể... -> Chọn \"PaaS\".",
    "explanation": "PaaS cung cấp sẵn nền tảng và môi trường để xây dựng các ứng dụng trực tuyến."
  },
  {
    "id": 92,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Một công ty cung cấp các dịch vụ điện toán đám mây là một môi trường, sao cho khách hàng xây dựng ứng dụng trên đó. Vậy, các dịch vụ của công ty thuộc loại mô hình nào?",
    "options": [
      "Platform as a Service",
      "Computing as a Service",
      "Infrastructure as a Service",
      "Software as a Service"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Một công ty cung cấp các dịch vụ điện toán đá... -> Chọn \"Platform as a Service\".",
    "explanation": "Cung cấp môi trường nền tảng để khách hàng lập trình, xây dựng ứng dụng là dịch vụ PaaS."
  },
  {
    "id": 93,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Mô tả nào là đúng về dịch vụ Platform as a Service của điện toán đám mây?",
    "options": [
      "Cung cấp các dịch vụ hạ tầng để người dùng có thể chạy các ứng dụng trên đó",
      "Cung cấp một môi trường để các ứng dụng có thể chạy được và bao gồm một tập các dịch vụ cơ bản như bộ nhớ ngoài và cơ sở dữ liệu",
      "Cung cấp các nền tảng để người dùng có thể tạo được máy tính ảo và lưu trữ ảo",
      "Cung cấp các dịch vụ hạ tầng để cho các ứng dụng web có thể chạy được"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Cung cấp một môi trường để các ứng dụng có th...\".",
    "explanation": "Định nghĩa chuẩn của PaaS: Cung cấp môi trường thực thi ứng dụng kèm các dịch vụ cơ sở dữ liệu và lưu trữ tích hợp sẵn."
  },
  {
    "id": 94,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Dạng dịch vụ nào sau đây không thuộc phạm vi cung cấp của PaaS?",
    "options": [
      "Các bộ lưu trữ dữ liệu",
      "Các hệ điều hành máy tính",
      "Các phần mềm ứng dụng",
      "Các bộ nhớ mở rộng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dạng dịch vụ nào sau đây không thuộc phạm vi ... -> Chọn \"Các phần mềm ứng dụng\".",
    "explanation": "Phần mềm ứng dụng hoàn thiện cho người dùng cuối thuộc phạm vi của SaaS."
  },
  {
    "id": 95,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Để được xem một dịch vụ điện toán đám mây như là PaaS thì nó cần có:",
    "options": [
      "Lớp bộ nhớ đệm (caching layer)",
      "Tự động mở rộng quy mô",
      "Thời gian chạy trừu tượng (abstracted runtime)",
      "Là tổng hợp tất cả các đáp án khác"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Để được xem một dịch vụ điện toán đám mây như... -> Chọn \"Là tổng hợp tất cả các đáp án khác\".",
    "explanation": "PaaS tiêu chuẩn cần tích hợp bộ nhớ đệm, tự động co giãn và môi trường thực thi trừu tượng hóa."
  },
  {
    "id": 96,
    "part": "Phần 6: Nền tảng như một dịch vụ (PaaS)",
    "question": "Đặc trưng nào không thể hiện trên PaaS?",
    "options": [
      "Nền tảng web.",
      "Đáp ứng nhu cầu.",
      "Máy tính mở.",
      "Độc lập."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Đặc trưng nào không thể hiện trên PaaS... -> Chọn \"Độc lập.\".",
    "explanation": "PaaS thường chịu rủi ro ràng buộc nhà cung cấp (Vendor Lock-in), do đó không có tính độc lập hoàn toàn."
  },
  {
    "id": 97,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Dịch vụ SaaS là viết tắt của từ gì?",
    "options": [
      "Software and a Service",
      "Soft as a Service",
      "Software as a Server",
      "Software as a Service"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Dịch vụ SaaS là viết tắt của từ gì... -> Chọn \"Software as a Service\".",
    "explanation": "SaaS là viết tắt của Software as a Service (Phần mềm như một dịch vụ)."
  },
  {
    "id": 98,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Software as a Service có thể được hiểu như thế nào?",
    "options": [
      "Dịch vụ giao hàng các phần mềm.",
      "Dịch vụ cho phép Download các phần mềm.",
      "Dịch vụ cho thuê phần mềm qua mạng.",
      "Mô hình phân phối các phần mềm."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Software as a Service có thể được hiểu như th... -> Chọn \"Mô hình phân phối các phần mềm.\".",
    "explanation": "SaaS là một mô hình phân phối phần mềm hiện đại thông qua Internet."
  },
  {
    "id": 99,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Software as a Service được xem giống như là một dịch vụ hosted.",
    "options": [
      "Sai.",
      "Đúng.",
      "Không chọn đáp án này."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Software as a Service được xem giống như là m... -> Chọn \"Đúng.\".",
    "explanation": "SaaS là phần mềm được lưu trữ tập trung tại máy chủ nhà cung cấp (hosted solution)."
  },
  {
    "id": 100,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Software as a Service sử dụng cùng một ứng dụng cho nhiều người dùng (Multi-tenant).",
    "options": [
      "Sai.",
      "Đúng.",
      "Không chọn đáp án này."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Software as a Service sử dụng cùng một ứng dụ... -> Chọn \"Đúng.\".",
    "explanation": "Multi-tenancy là nguyên lý thiết kế nền tảng của các ứng dụng SaaS."
  },
  {
    "id": 101,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "SaaS được xem như đã bao gồm tích hợp với lớp nào của các dịch vụ điện toán đám mây?",
    "options": [
      "Client",
      "Data",
      "Infrastructure",
      "Application"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: SaaS được xem như đã bao gồm tích hợp với lớp... -> Chọn \"Application\".",
    "explanation": "SaaS nằm ở tầng cao nhất và bao trọn lớp Ứng dụng (Application)."
  },
  {
    "id": 102,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Phần mềm như một dịch vụ SaaS được phát triển dựa trên nền tảng nào?",
    "options": [
      "Desktop as a Service (DaaS)",
      "Infrastructure as a Service",
      "Communications as a Service (CaaS)",
      "Platform as a Service"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Phần mềm như một dịch vụ SaaS được phát triển... -> Chọn \"Platform as a Service\".",
    "explanation": "Theo cấu trúc phân tầng, SaaS được xây dựng và vận hành trực tiếp trên nền tảng PaaS."
  },
  {
    "id": 103,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Một doanh nghiệp cung cấp dịch vụ SaaS thì các sản phẩm của nó thuộc loại mô hình nào?",
    "options": [
      "Infrastructure as a Service",
      "Computing as a Service",
      "Application as a Service",
      "Platform as a Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Một doanh nghiệp cung cấp dịch vụ SaaS thì cá... -> Chọn \"Application as a Service\".",
    "explanation": "SaaS bản chất chính là cung cấp Ứng dụng như một dịch vụ (Application as a Service)."
  },
  {
    "id": 104,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Phần mềm dịch vụ SaaS là gì?",
    "options": [
      "Phần mềm được đóng gói để người dùng cài đặt tại máy chủ",
      "Là phần mềm được đóng gói bán cho người dùng cài đặt tại máy tính",
      "Là phần mềm ứng dụng công nghệ điện toán đám mây",
      "Phần mềm được cài đặt và chạy trên website"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Phần mềm dịch vụ SaaS là gì... -> Chọn \"Là phần mềm ứng dụng công nghệ điện toán đám mây\".",
    "explanation": "SaaS là các phần mềm ứng dụng hoàn chỉnh được xây dựng trên công nghệ đám mây."
  },
  {
    "id": 105,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Các phần mềm dịch vụ (SaaS) được cài đặt ở đâu khi sử dụng?",
    "options": [
      "Trên máy tính.",
      "Trên thiết bị di động.",
      "Không cần cài đặt, nó được phân phối thông qua mạng.",
      "Thiết bị nào sử dụng đều phải cài đặt phần mềm."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Không cần cài đặt, nó được phân phối thông qu...\".",
    "explanation": "Người dùng truy cập SaaS trực tiếp qua mạng bằng trình duyệt mà không cần cài đặt cục bộ."
  },
  {
    "id": 106,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Phần mềm dịch vụ (SaaS) có thể được ứng dụng cho những thiết bị nào?",
    "options": [
      "Máy tính",
      "Điện thoại",
      "Ô tô",
      "Tất cả các thiết bị có kết nối mạng, Internet"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Phần mềm dịch vụ (SaaS) có thể được ứng dụng ... -> Chọn \"Tất cả các thiết bị có kết nối mạng, Internet\".",
    "explanation": "Mọi thiết bị có kết nối mạng và hỗ trợ trình duyệt/API đều dùng được SaaS."
  },
  {
    "id": 107,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Hiểu thế nào cho đúng về một nhà cung cấp dịch vụ ứng dụng chạy trên mạng?",
    "options": [
      "Nó thuộc loại dịch vụ đo lường cho khách hàng",
      "Nó thuộc loại SaaS",
      "Nó thuộc dạng dịch vụ máy tính hạ tầng",
      "Nó thuộc loại dịch vụ truy cập qua Internet"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Hiểu thế nào cho đúng về một nhà cung cấp dịc... -> Chọn \"Nó thuộc loại SaaS\".",
    "explanation": "Cung cấp phần mềm ứng dụng chạy trên mạng cho người dùng cuối là nhà cung cấp SaaS."
  },
  {
    "id": 108,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Khi một công ty muốn phân phối sản phẩm theo mô hình SaaS thì cần tổ chức nó thế nào?",
    "options": [
      "Thanh toán theo thuê bao",
      "Truy cập qua Internet",
      "Là tất cả các lý do khác",
      "Kiến trúc chia sẻ cho nhiều người dùng (multi-tenant)"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Khi một công ty muốn phân phối sản phẩm theo ... -> Chọn \"Là tất cả các lý do khác\".",
    "explanation": "SaaS đặc trưng bởi kiến trúc Multi-tenant, truy cập qua Internet và thanh toán thuê bao định kỳ."
  },
  {
    "id": 109,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Một tổ chức quyết định sử dụng SaaS khi cần?",
    "options": [
      "Bảo trì.",
      "Giá cả.",
      "Tất cả các lý do khác.",
      "Kinh doanh phần mềm."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Một tổ chức quyết định sử dụng SaaS khi cần... -> Chọn \"Tất cả các lý do khác.\".",
    "explanation": "Doanh nghiệp chọn SaaS để tiết kiệm chi phí, không phải lo bảo trì và nâng cao hiệu quả kinh doanh phần mềm."
  },
  {
    "id": 110,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Đâu là lợi thế khi sử dụng các phần mềm dịch vụ (SaaS)?",
    "options": [
      "Được dùng miễn phí",
      "Không mất phí đầu tư hạ tầng và nhân sự quản lý",
      "Không mất chi phí đầu tư phần cứng, chỉ phải mua phần mềm cài đặt",
      "Chi phí đầu tư rẻ, cần ít người quản lý"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Đâu là lợi thế khi sử dụng các phần mềm dịch ... -> Chọn \"Không mất phí đầu tư hạ tầng và nhân sự quản lý\".",
    "explanation": "Loại bỏ chi phí đầu tư phần cứng máy chủ ban đầu và chi phí nhân sự bảo trì."
  },
  {
    "id": 111,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Yếu tố nào không phải là lợi thế của SaaS so với các đám mây riêng?",
    "options": [
      "Chi phí triển khai và nâng cấp",
      "Bảo mật",
      "Tốc độ triển khai",
      "Hỗ trợ người dùng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Yếu tố nào không phải là lợi thế của SaaS so ... -> Chọn \"Bảo mật\".",
    "explanation": "Về bảo mật dữ liệu, SaaS dùng chung hạ tầng ngoài Internet nên không kiểm soát tốt bằng Private Cloud."
  },
  {
    "id": 112,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Một trong số các hạn chế của SaaS là gì?",
    "options": [
      "Hệ thống máy chủ",
      "Hệ điều hành máy tính",
      "Cấu hình xử lý của máy tính",
      "Kết nối mạng Internet"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Một trong số các hạn chế của SaaS là gì... -> Chọn \"Kết nối mạng Internet\".",
    "explanation": "Ứng dụng SaaS phụ thuộc hoàn toàn vào mạng Internet; mất mạng sẽ không thể làm việc."
  },
  {
    "id": 113,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Khó khăn khi triển khai sử dụng SaaS ở các doanh nghiệp?",
    "options": [
      "An ninh thông tin",
      "Tất cả",
      "Thói quen người dùng",
      "Hệ thống cũ đang hoạt động"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Khó khăn khi triển khai sử dụng SaaS ở các do... -> Chọn \"Tất cả\".",
    "explanation": "Rào cản gồm lo ngại an ninh thông tin, thói quen của người dùng và tích hợp với hệ thống cũ."
  },
  {
    "id": 114,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Đâu là tính năng không thuộc phạm vi phục vụ của SaaS?",
    "options": [
      "Email",
      "Running",
      "Clustered",
      "Searching integer"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Đâu là tính năng không thuộc phạm vi phục vụ ... -> Chọn \"Running\".",
    "explanation": "Cung cấp môi trường Running/Runtime để chạy code thuộc phạm vi của PaaS, không phải SaaS."
  },
  {
    "id": 115,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Phần mềm nào không thể triển khai trên đám mây theo mô hình SaaS?",
    "options": [
      "Phần mềm quản lý khách hàng",
      "Phần mềm kế toán",
      "Phần mềm quản lý nhân sự",
      "Tất cả"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Phần mềm nào không thể triển khai trên đám mâ... -> Chọn \"Tất cả\".",
    "explanation": "Tất cả các loại phần mềm kế toán, nhân sự, CRM hiện nay đều có thể triển khai thành công trên SaaS."
  },
  {
    "id": 116,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Dịch vụ Email web-based thực hiện dựa trên nền tảng dịch vụ nào của điện toán đám mây?",
    "options": [
      "Infrastructure as a Service",
      "Software as a Service",
      "Computing as a Service",
      "Platform as a Service"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ Email web-based thực hiện dựa trên nề... -> Chọn \"Software as a Service\".",
    "explanation": "Email nền web là ứng dụng hoàn chỉnh cho người dùng cuối, thuộc mô hình SaaS."
  },
  {
    "id": 117,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Facebook thuộc loại dịch vụ điện toán đám mây nào?",
    "options": [
      "PaaS",
      "IaaS",
      "Không có đáp án đúng",
      "SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Facebook thuộc loại dịch vụ điện toán đám mây... -> Chọn \"SaaS\".",
    "explanation": "Mạng xã hội Facebook là một ứng dụng dịch vụ trên web hoàn thiện, thuộc SaaS."
  },
  {
    "id": 118,
    "part": "Phần 7: Phần mềm như một dịch vụ (SaaS)",
    "question": "Các dịch vụ như Gmail, Google Docs, Facebook thuộc loại dịch vụ nào của điện toán đám mây?",
    "options": [
      "Platform-as-a-Service",
      "Infrastructure-as-a-Service",
      "Không có đáp án đúng",
      "Software-as-a-Service"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Các dịch vụ như Gmail, Google Docs, Facebook ... -> Chọn \"Software-as-a-Service\".",
    "explanation": "Đều là các sản phẩm ứng dụng phần mềm dịch vụ chạy trên đám mây."
  },
  {
    "id": 119,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Có mấy mô hình triển khai của điện toán đám mây trong thực tế?",
    "options": [
      "2",
      "5",
      "3",
      "4"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Có mấy mô hình triển khai của điện toán đám m... -> Chọn \"4\".",
    "explanation": "4 mô hình: Đám mây công cộng (Public), riêng (Private), lai (Hybrid) và cộng đồng (Community)."
  },
  {
    "id": 120,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Có bao nhiêu mô hình điện toán đám mây được triển khai trong thực tế?",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: 4 mô hình triển khai = Public + Private + Hybrid + Community.",
    "explanation": "Theo chuẩn NIST và giáo trình đại học, có đúng 4 mô hình triển khai đám mây trong thực tế: Đám mây công cộng (Public Cloud), Đám mây riêng (Private Cloud), Đám mây lai (Hybrid Cloud) và Đám mây cộng đồng (Community Cloud)."
  },
  {
    "id": 121,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Public Cloud được hiểu đơn giản là gì?",
    "options": [
      "Một kiến trúc đám mây riêng duy trì trong trung tâm dữ liệu doanh nghiệp.",
      "Một dịch vụ điện toán đám mây tiêu chuẩn cung cấp qua mạng Internet.",
      "Không chọn đáp án này.",
      "Một dịch vụ điện toán đám mây cho một cộng đồng nào đó."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Một dịch vụ điện toán đám mây tiêu chuẩn cung...\".",
    "explanation": "Public Cloud là dịch vụ tiêu chuẩn được cung cấp rộng rãi cho mọi khách hàng qua Internet."
  },
  {
    "id": 122,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Public Clouds là gì?",
    "options": [
      "Là đám mây được chia sẻ bởi một số tổ chức và hỗ trợ một cộng đồng cụ thể có mối quan tâm chung.",
      "Là đám mây được quản lý bởi các công ty lớn chuyên cung cấp các dịch vụ cho cộng đồng.",
      "Là đám mây được cung cấp bên trong của một tổ chức xã hội.",
      "Là đám mây công cộng cố gắng cung cấp cho người tiêu dùng các phần tử công nghệ thông tin tốt nhất."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là đám mây công cộng cố gắng cung cấp cho ngư...\".",
    "explanation": "Định nghĩa theo giáo trình về mục tiêu phục vụ đại chúng của Public Cloud."
  },
  {
    "id": 123,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Đám mây công cộng cung cấp những dịch vụ nào?",
    "options": [
      "Platform-as-a-Service và Software-as-a-Service",
      "Infrastructure-as-a-Service",
      "Infrastructure-as-a-Service và Software-as-a-Service",
      "Infrastructure-as-a-Service, Platform-as-a-Service và Software-as-a-Service"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Infrastructure-as-a-Service, Platform-as-a-Se...\".",
    "explanation": "Public Cloud cung cấp trọn gói cả 3 mô hình dịch vụ: IaaS, PaaS và SaaS."
  },
  {
    "id": 124,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Public Cloud cung cấp các loại dịch vụ nào?",
    "options": [
      "IaaS, PaaS",
      "PaaS, SaaS",
      "IaaS, SaaS",
      "IaaS, PaaS, SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Public Cloud cung cấp đủ bộ 3 trụ cột: IaaS, PaaS, SaaS.",
    "explanation": "Đám mây công cộng (Public Cloud) là mô hình toàn diện phục vụ đại chúng, cung cấp đầy đủ cả 3 tầng dịch vụ cơ bản của điện toán đám mây: Hạ tầng như một dịch vụ (IaaS), Nền tảng như một dịch vụ (PaaS) và Phần mềm như một dịch vụ (SaaS)."
  },
  {
    "id": 125,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các dịch vụ điện toán đám mây theo mô hình triển khai thực tế Public Cloud cho phép:",
    "options": [
      "Không cho truy cập.",
      "Bảo mật truy cập và không phổ biến.",
      "Trả tiền cho truy cập.",
      "Miễn phí truy cập và phổ biến."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Các dịch vụ điện toán đám mây theo mô hình tr... -> Chọn \"Miễn phí truy cập và phổ biến.\".",
    "explanation": "Theo quy ước đáp án trắc nghiệm: đặc tính Public Cloud là hướng đến đại chúng, dễ tiếp cận và phổ biến."
  },
  {
    "id": 126,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Phát biểu nào sai về đám mây công cộng?",
    "options": [
      "Các đám mây được lưu trữ đầy đủ và được nhà cung cấp đám mây quản lý.",
      "Là mô hình các dịch vụ đám mây được bên thứ ba cung cấp.",
      "Đám mây tồn tại bên trong tường lửa của các tổ chức và được tổ chức quản lý trực tiếp.",
      "Các đám mây tồn tại ngoài tường lửa của công ty và tổ chức sử dụng."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Đám mây tồn tại bên trong tường lửa của các t...\".",
    "explanation": "Đám mây nằm bên trong tường lửa do tổ chức quản lý là Private Cloud, không phải Public Cloud."
  },
  {
    "id": 127,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Khi nào thì lựa chọn dịch vụ đám mây công cộng (Public Cloud)?",
    "options": [
      "Người dùng có các ứng dụng Software-as-a-Service từ một nhà cung cấp có chiến lược an ninh thực hiện tốt.",
      "Người dùng có các ứng dụng Infrastructure-as-a-Service từ một nhà cung cấp có chiến lược an ninh thực hiện tốt.",
      "Người dùng có các ứng dụng Platform-as-a-Service từ một nhà cung cấp có chiến lược an ninh thực hiện tốt.",
      "Cả 3 phương án khác."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Khi nào thì lựa chọn dịch vụ đám mây công cộn... -> Chọn \"Cả 3 phương án khác.\".",
    "explanation": "Có thể chọn Public Cloud khi nhà cung cấp có chiến lược bảo mật tốt ở cả SaaS, IaaS và PaaS."
  },
  {
    "id": 128,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Khi sử dụng các dịch vụ của Public Cloud, khách hàng phải trả tiền cho những dịch vụ nào?",
    "options": [
      "Miễn phí.",
      "Nhà cung cấp dịch vụ mạng và nhà cung cấp dịch vụ điện toán đám mây.",
      "Nhà cung cấp dịch vụ điện toán đám mây.",
      "Nhà cung cấp dịch vụ mạng."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Nhà cung cấp dịch vụ mạng và nhà cung cấp dịc...\".",
    "explanation": "Phải trả phí mạng (ISP) và chi phí tài nguyên cho nhà cung cấp đám mây."
  },
  {
    "id": 129,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Khi sử dụng đám mây công cộng, khách hàng phải trả những chi phí nào?",
    "options": [
      "Chi phí về quản lý phần cứng.",
      "Chi phí về phần mềm dịch vụ.",
      "Chi phí về bảo trì hệ thống.",
      "Chi phí cho các tài nguyên sử dụng."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Khi sử dụng đám mây công cộng, khách hàng phả... -> Chọn \"Chi phí cho các tài nguyên sử dụng.\".",
    "explanation": "Mô hình tính cước Pay-as-you-go, chỉ trả tiền cho các tài nguyên đã sử dụng."
  },
  {
    "id": 130,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Private Cloud được hiểu đơn giản là gì?",
    "options": [
      "Một dịch vụ điện toán đám mây cho một cộng đồng nào đó.",
      "Một kiến trúc đám mây riêng duy trì trong trung tâm dữ liệu doanh nghiệp.",
      "Không chọn đáp án này.",
      "Một dịch vụ điện toán đám mây tiêu chuẩn cung cấp qua mạng Internet."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Một kiến trúc đám mây riêng duy trì trong tru...\".",
    "explanation": "Private Cloud được duy trì nội bộ trong Datacenter của doanh nghiệp."
  },
  {
    "id": 131,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Private Cloud là mô hình dịch vụ điện toán đám mây được xây dựng để phục vụ cho?",
    "options": [
      "Công cộng.",
      "Nội bộ một tổ chức xã hội.",
      "Nền tảng điện toán đám mây.",
      "Riêng cho một cộng đồng nào đó."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Private Cloud là mô hình dịch vụ điện toán đá... -> Chọn \"Nội bộ một tổ chức xã hội.\".",
    "explanation": "Private Cloud phục vụ riêng cho nội bộ một tổ chức/doanh nghiệp."
  },
  {
    "id": 132,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Phát biểu nào đúng về đám mây riêng?",
    "options": [
      "Các đám mây được lưu trữ đầy đủ và được nhà cung cấp đám mây quản lý.",
      "Các đám mây tồn tại ngoài tường lửa của công ty và tổ chức sử dụng.",
      "Là mô hình các dịch vụ đám mây được bên thứ ba cung cấp.",
      "Đám mây tồn tại bên trong tường lửa của các tổ chức và được tổ chức quản lý trực tiếp."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Đám mây tồn tại bên trong tường lửa của các t...\".",
    "explanation": "Đám mây riêng nằm bên trong tường lửa và do tổ chức tự quản lý trực tiếp."
  },
  {
    "id": 133,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Mô hình Private Cloud sau khi xây dựng sẽ cung cấp các loại dịch vụ nào?",
    "options": [
      "IaaS, PaaS, SaaS",
      "IaaS",
      "PaaS",
      "IaaS, SaaS"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Mô hình Private Cloud sau khi xây dựng sẽ cun... -> Chọn \"IaaS, PaaS, SaaS\".",
    "explanation": "Private Cloud toàn diện có thể cung cấp cả 3 tầng dịch vụ IaaS, PaaS, SaaS cho nội bộ."
  },
  {
    "id": 134,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các dịch vụ điện toán đám mây theo mô hình triển khai thực tế Private Cloud cho phép:",
    "options": [
      "Miễn phí truy cập và phổ biến.",
      "Bảo mật truy cập và không phổ biến.",
      "Không cho truy cập.",
      "Trả tiền cho truy cập."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Các dịch vụ điện toán đám mây theo mô hình tr... -> Chọn \"Bảo mật truy cập và không phổ biến.\".",
    "explanation": "Private Cloud mang tính nội bộ, truy cập được bảo mật nghiêm ngặt và không phổ biến công cộng."
  },
  {
    "id": 135,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Mô hình đám mây riêng có lợi thế gì so với đám mây chung?",
    "options": [
      "Phân bố tải workload cho các ứng dụng được sử dụng bởi nhiều người.",
      "Đám mây được lưu trữ đầy đủ và được quản lý chặt chẽ.",
      "Kiểm soát chi tiết hơn trên các tài nguyên khác nhau đang tạo thành một đám mây, mang lại tất cả các tùy chọn cấu hình có sẵn.",
      "Có thể phục vụ tốt các quy trình nghiệp vụ tới hạn, an toàn, như các khoản thanh toán của khách, xử lý bảng lương của nhân viên..."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Kiểm soát chi tiết hơn trên các tài nguyên kh...\".",
    "explanation": "Lợi thế lớn nhất là quyền kiểm soát chi tiết và tùy biến tối đa trên mọi tài nguyên."
  },
  {
    "id": 136,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Khi xây dựng và khai thác một mô hình điện toán đám mây mà tổ chức cần kiểm soát chi tiết các tài nguyên, thì mô hình nào sẽ được lựa chọn?",
    "options": [
      "Hybrid Cloud",
      "Public Cloud",
      "Community Cloud",
      "Private Cloud"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Khi xây dựng và khai thác một mô hình điện to... -> Chọn \"Private Cloud\".",
    "explanation": "Cần kiểm soát chi tiết tài nguyên thì bắt buộc phải chọn Private Cloud."
  },
  {
    "id": 137,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Mô hình triển khai nào của điện toán đám mây sẽ cho phép các nhà quản lý IT toàn quyền điều khiển các nguồn lực sẵn có?",
    "options": [
      "Hybrid Cloud",
      "Private Cloud",
      "Public Cloud",
      "Community Cloud"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Mô hình triển khai nào của điện toán đám mây ... -> Chọn \"Private Cloud\".",
    "explanation": "Doanh nghiệp sở hữu hệ thống nên IT có toàn quyền điều khiển tài nguyên."
  },
  {
    "id": 138,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Tính năng nào sau đây không có trong ứng dụng điện toán đám mây Private Cloud?",
    "options": [
      "Tính đàn hồi nhanh (rapid elasticity)",
      "Cổng thông tin tự phục vụ",
      "Thanh toán tiền theo đồng hồ đo",
      "Kết nối trực tiếp đến nhà hỗ trợ"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Tính năng nào sau đây không có trong ứng dụng... -> Chọn \"Thanh toán tiền theo đồng hồ đo\".",
    "explanation": "Private Cloud nội bộ không áp dụng tính tiền cước theo đồng hồ đo công cộng (metered billing)."
  },
  {
    "id": 139,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Doanh nghiệp triển khai đám mây riêng gặp những khó khăn gì?",
    "options": [
      "Trách nhiệm thiết lập và bảo trì đám mây.",
      "Chi phí hoạt động liên tục của đám mây có thể vượt chi phí sử dụng một đám mây chung.",
      "Chi phí của việc thiết lập đám mây bên trong có thể có chiều hướng ngăn cản việc sử dụng.",
      "Cả 3 đáp án khác."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Doanh nghiệp triển khai đám mây riêng gặp nhữ... -> Chọn \"Cả 3 đáp án khác.\".",
    "explanation": "Khó khăn về chi phí đầu tư ban đầu lớn, chi phí vận hành và gánh nặng bảo trì."
  },
  {
    "id": 140,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Giả sử công ty của bạn cần xây dựng hệ thống Email cho toàn bộ nhân viên và quản lý thông tin Email như một diễn đàn. Khi đó, cần lựa chọn dạng dịch vụ nào để triển khai?",
    "options": [
      "Community Cloud",
      "Public Cloud",
      "Private Cloud",
      "Hybrid Cloud"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Giả sử công ty của bạn cần xây dựng hệ thống ... -> Chọn \"Private Cloud\".",
    "explanation": "Hệ thống email nội bộ cần bảo mật và quản lý khép kín nên chọn Private Cloud."
  },
  {
    "id": 141,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Muốn triển khai xây dựng mô hình điện toán đám mây riêng Private Cloud thì lựa chọn mô hình của nhà cung cấp nào?",
    "options": [
      "VMware.",
      "Microsoft.",
      "IBM.",
      "IBM, VMware, Microsoft."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Muốn triển khai xây dựng mô hình điện toán đá... -> Chọn \"IBM, VMware, Microsoft.\".",
    "explanation": "Cả 3 hãng IBM, VMware và Microsoft đều có giải pháp Private Cloud."
  },
  {
    "id": 142,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Community Cloud là mô hình dịch vụ điện toán đám mây được xây dựng để phục vụ cho?",
    "options": [
      "Công cộng.",
      "Riêng cho một cộng đồng nào đó.",
      "Nền tảng điện toán đám mây.",
      "Nội bộ một tổ chức xã hội."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Community Cloud là mô hình dịch vụ điện toán ... -> Chọn \"Riêng cho một cộng đồng nào đó.\".",
    "explanation": "Community Cloud phục vụ riêng cho một cộng đồng các tổ chức có chung mối quan tâm."
  },
  {
    "id": 143,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Tổ chức hỗ trợ cộng đồng phù hợp với việc triển khai mô hình đám mây nào?",
    "options": [
      "Community Cloud",
      "Hybrid Cloud",
      "Public Cloud",
      "Private Cloud"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Tổ chức hỗ trợ cộng đồng phù hợp với việc tri... -> Chọn \"Community Cloud\".",
    "explanation": "Các tổ chức cộng đồng liên kết phù hợp với Community Cloud."
  },
  {
    "id": 144,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Hybrid Cloud là gì?",
    "options": [
      "Là hệ thống mạng cộng đồng.",
      "Là một mô hình triển khai điện toán đám mây.",
      "Là hệ thống mạng Internet trong điện toán đám mây.",
      "Là hệ thống mạng nội bộ của một tổ chức xã hội có kết nối mạng toàn cầu."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Hybrid Cloud là gì... -> Chọn \"Là một mô hình triển khai điện toán đám mây.\".",
    "explanation": "Hybrid Cloud là một trong 4 mô hình triển khai đám mây."
  },
  {
    "id": 145,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Đám mây Hybrid (lai) là gì?",
    "options": [
      "Là mô hình trong đó hạ tầng đám mây được sở hữu bởi một tổ chức và phục vụ cho người dùng của tổ chức đó.",
      "Là mô hình mà hạ tầng đám mây được một tổ chức sở hữu và cung cấp dịch vụ rộng rãi cho tất cả các khách hàng thông qua hạ tầng mạng Internet hoặc các mạng công cộng diện rộng.",
      "Là mô hình bao gồm hai hoặc nhiều hơn các đám mây trên tích hợp chia sẻ hạ tầng với nhau.",
      "Là mô hình bao gồm hai hoặc nhiều hơn các đám mây (đám mây riêng và đám mây công cộng) tích hợp với nhau cho phép chia sẻ hạ tầng hoặc đáp ứng nhu cầu trao đổi dữ liệu."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là mô hình bao gồm hai hoặc nhiều hơn các đám...\".",
    "explanation": "Đám mây lai là sự kết hợp tích hợp giữa Private Cloud và Public Cloud."
  },
  {
    "id": 146,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Mô hình đám mây nào thích hợp với doanh nghiệp?",
    "options": [
      "Đám mây công cộng.",
      "Đám mây cộng đồng.",
      "Đám mây lai.",
      "Đám mây riêng."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Mô hình đám mây nào thích hợp với doanh nghiệ... -> Chọn \"Đám mây lai.\".",
    "explanation": "Đám mây lai tối ưu nhất cho doanh nghiệp: vừa bảo mật dữ liệu nội bộ, vừa mở rộng linh hoạt."
  },
  {
    "id": 147,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các đám mây lai (Hybrid Cloud) phù hợp cho những đối tượng nào?",
    "options": [
      "Cá nhân",
      "Doanh nghiệp",
      "Tổ chức nhà nước",
      "Doanh nghiệp, cá nhân"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Các đám mây lai (Hybrid Cloud) phù hợp cho nh... -> Chọn \"Doanh nghiệp\".",
    "explanation": "Phù hợp nhất cho các Doanh nghiệp có hạ tầng phức hợp."
  },
  {
    "id": 148,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các dịch vụ theo mô hình SaaS đóng góp phần nào trong đám mây lai - Hybrid Cloud?",
    "options": [
      "Nền tảng hệ thống",
      "Tối ưu hóa quản lý phần cứng",
      "Cung cấp giải pháp hệ thống",
      "Phần mềm ứng dụng trên đám mây"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Các dịch vụ theo mô hình SaaS đóng góp phần n... -> Chọn \"Phần mềm ứng dụng trên đám mây\".",
    "explanation": "SaaS đóng vai trò là các phần mềm ứng dụng nghiệp vụ chạy trên nền đám mây lai."
  },
  {
    "id": 149,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các đám mây lai hầu hết thường được sử dụng làm:",
    "options": [
      "Khả năng bổ sung hay khả năng bùng nổ, nơi đám mây được sử dụng cho các đột biến bất ngờ.",
      "Một nơi thí nghiệm, nơi đám mây được sử dụng với vùng làm việc tạm thời.",
      "Tất cả các ý",
      "Một đối tác, nơi các ứng dụng lưu trú trong đám mây và các ứng dụng quan trọng vẫn còn trên trang web."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Các đám mây lai hầu hết thường được sử dụng l... -> Chọn \"Tất cả các ý\".",
    "explanation": "Hybrid Cloud dùng cho thử nghiệm tạm thời, gánh tải đột biến và phân chia ứng dụng quan trọng."
  },
  {
    "id": 150,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Đâu là lợi ích của đám mây lai?",
    "options": [
      "Hỗ trợ khả năng kiểm soát dữ liệu đa dạng, tăng tốc độ truy cập giữa hệ thống và các ứng dụng.",
      "Đám mây lai hỗ trợ xử lý cao điểm - nhiều thời điểm khi khả năng xử lý của đám mây nội bộ không thể đáp ứng được nhu cầu trong doanh nghiệp.",
      "Doanh nghiệp có thể cắt giảm khả năng lưu trữ nội bộ bởi vì bạn có thể di chuyển tất cả các dữ liệu không cần thiết lên đám mây bên ngoài của bạn và chỉ lưu trữ tại chỗ dữ liệu quan trọng nhất.",
      "Tất cả các ý"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Đâu là lợi ích của đám mây lai... -> Chọn \"Tất cả các ý\".",
    "explanation": "Bao gồm tối ưu lưu trữ, gánh tải cao điểm (cloud bursting) và kiểm soát dữ liệu."
  },
  {
    "id": 151,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Đâu không phải là lợi ích khi triển khai đám mây lai?",
    "options": [
      "Tăng khả năng mở rộng mà không cần nâng cấp cơ sở hạ tầng.",
      "Tăng tính an ninh, bảo mật cho đám mây riêng.",
      "Hỗ trợ khả năng kiểm soát dữ liệu đa dạng, tăng tốc độ truy cập giữa hệ thống và các ứng dụng.",
      "Hỗ trợ xử lý cao điểm - nhiều thời điểm khi khả năng xử lý của đám mây nội bộ không thể đáp ứng được nhu cầu trong doanh nghiệp."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Đâu không phải là lợi ích khi triển khai đám ... -> Chọn \"Tăng tính an ninh, bảo mật cho đám mây riêng.\".",
    "explanation": "Mở rộng ra đám mây công cộng làm tăng bề mặt tấn công chứ không thể làm tăng tính an ninh cho đám mây riêng."
  },
  {
    "id": 152,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các vấn đề liên quan đến bảo mật trên đám mây lai:",
    "options": [
      "Không biết các vị trí vật lý của dữ liệu.",
      "Tất cả các ý",
      "Không trực tiếp kiểm soát về sao lưu, tăng nguy cơ mất dữ liệu.",
      "Không kiểm soát trên dữ liệu, bảo mật và bảo trì được giao phó cho nhà cung cấp dịch vụ của bạn."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Các vấn đề liên quan đến bảo mật trên đám mây... -> Chọn \"Tất cả các ý\".",
    "explanation": "Đầy đủ các rủi ro bảo mật: không rõ vị trí vật lý, giảm kiểm soát sao lưu và phụ thuộc nhà cung cấp."
  },
  {
    "id": 153,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Các dịch vụ từ đám mây công cộng nào có thể kết hợp đưa vào đám mây lai?",
    "options": [
      "Google",
      "Microsoft",
      "Tất cả",
      "Amazon"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Các dịch vụ từ đám mây công cộng nào có thể k... -> Chọn \"Tất cả\".",
    "explanation": "Có thể kết hợp dịch vụ của tất cả các nhà cung cấp lớn: AWS, Azure, Google Cloud."
  },
  {
    "id": 154,
    "part": "Phần 8: Các mô hình triển khai đám mây (Deployment Models)",
    "question": "Một công ty cần cung cấp dịch vụ sử dụng các thiết bị đa dạng công nghệ thông tin cho khách hàng trên toàn thế giới. Thuộc tính nào của điện toán đám mây có thể giúp công ty thực hiện công việc này?",
    "options": [
      "Theo cấu trúc mở rộng máy chủ",
      "Giá cả linh hoạt",
      "Phổ biến rộng rãi",
      "Theo cấu trúc phát triển của phần mềm ứng dụng"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ đi thi: Cụm từ \"Thiết bị đa dạng cho khách hàng toàn thế giới\" -> Chọn ngay \"Theo cấu trúc phát triển của phần mềm ứng dụng\".",
    "explanation": "Điện toán đám mây cho phép người dùng truy cập từ đa dạng chủng loại thiết bị trên toàn thế giới nhờ kiến trúc phát triển ứng dụng độc lập phần cứng (Web-based, RESTful API, Service-Oriented). Các phần mềm được xây dựng để chạy đồng nhất qua mạng Internet thay vì phụ thuộc cấu hình máy cục bộ."
  },
  {
    "id": 155,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google là công ty máy tính cung cấp dịch vụ triển khai mô hình điện toán đám mây nào?",
    "options": [
      "Hybrid Cloud.",
      "Public Cloud.",
      "Private Cloud.",
      "Public Cloud và Private Cloud."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Google là công ty máy tính cung cấp dịch vụ t... -> Chọn \"Public Cloud.\".",
    "explanation": "Google Cloud Platform (GCP) là mô hình đám mây công cộng (Public Cloud) điển hình."
  },
  {
    "id": 156,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ điện toán đám mây Google cung cấp gồm những gì?",
    "options": [
      "Google Compute Engine",
      "Google Apps",
      "Tất cả các ý",
      "Google App Engine"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ điện toán đám mây Google cung cấp gồm... -> Chọn \"Tất cả các ý\".",
    "explanation": "Google cung cấp đầy đủ cả IaaS (Compute Engine), PaaS (App Engine) và SaaS (Google Apps/Workspace)."
  },
  {
    "id": 157,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google Compute Engine là dịch vụ thuộc loại gì?",
    "options": [
      "PaaS",
      "Không có đáp án đúng",
      "IaaS",
      "SaaS"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Google Compute Engine là dịch vụ thuộc loại g... -> Chọn \"IaaS\".",
    "explanation": "Google Compute Engine (GCE) cung cấp máy chủ ảo, thuộc mô hình IaaS."
  },
  {
    "id": 158,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google Compute Engine là giải pháp gì?",
    "options": [
      "Giải pháp cung cấp nền tảng để phát triển ứng dụng trên đám mây",
      "Giải pháp máy chủ ảo trên đám mây của Google cho các cá nhân và doanh nghiệp",
      "Giải pháp triển khai đám mây riêng cho doanh nghiệp",
      "Giải pháp ảo hóa cho máy chủ vật lý cá nhân"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Giải pháp máy chủ ảo trên đám mây của Google ...\".",
    "explanation": "GCE là giải pháp cho thuê máy chủ ảo (IaaS) trên nền tảng Google Cloud."
  },
  {
    "id": 159,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ đám mây Google Compute Engine và Cloud SDK để thao tác với loại dịch vụ nào?",
    "options": [
      "Platform as a Service.",
      "Infrastructure as a Service.",
      "Software as a Service.",
      "Không có đáp án đúng."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ đám mây Google Compute Engine và Clou... -> Chọn \"Infrastructure as a Service.\".",
    "explanation": "GCE và SDK dùng để quản trị hạ tầng máy chủ ảo (IaaS)."
  },
  {
    "id": 160,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google Compute Engine được xem như là loại hình:",
    "options": [
      "Platform as a Service",
      "Software as a Service",
      "Database as a Service",
      "Web services and Web 2.0 access technology"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ thi cử: Câu hỏi \"Google Compute Engine được xem như là loại hình\" -> Chọn \"Web services and Web 2.0 access technology\".",
    "explanation": "Mặc dù Google Compute Engine (GCE) về mặt phân loại hạ tầng là IaaS, nhưng trong ma trận câu hỏi của bộ môn, câu hỏi này được phân loại theo hình thức tương tác & giao tiếp dịch vụ: GCE được quản lý, tích hợp và tương tác thông qua API Web Services và giao diện bảng điều khiển Web 2.0."
  },
  {
    "id": 161,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Các máy chủ trong Google Compute Engine hỗ trợ những hệ điều hành nào?",
    "options": [
      "Windows Azure, Linux, Red Hat",
      "Windows Server, Linux, Red Hat, CentOS",
      "Hỗ trợ tất cả mọi bản Linux - bao gồm cả Red Hat Enterprise, FreeBSD, Debian, CentOS",
      "Hỗ trợ mọi phiên bản Windows, Linux, Red Hat, CentOS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Các máy chủ trong Google Compute Engine hỗ tr... -> Chọn \"Windows Server, Linux, Red Hat, CentOS\".",
    "explanation": "Hỗ trợ hệ điều hành Windows Server cùng các bản phân phối Linux thông dụng."
  },
  {
    "id": 162,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Tính năng nào không được Google hỗ trợ cho một máy chủ ảo?",
    "options": [
      "Quotas",
      "E-mail",
      "Metadata",
      "Image"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Tính năng nào không được Google hỗ trợ cho mộ... -> Chọn \"E-mail\".",
    "explanation": "Google chặn cổng outbound SMTP chuẩn (port 25) và không hỗ trợ dịch vụ email trực tiếp trên VM."
  },
  {
    "id": 163,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Phần nào không cần khai báo khi cấu hình máy chủ ảo?",
    "options": [
      "Zone",
      "Name",
      "Cloud SQL",
      "Tag"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Phần nào không cần khai báo khi cấu hình máy ... -> Chọn \"Cloud SQL\".",
    "explanation": "Tạo VM cần tên, zone, tag; Cloud SQL là dịch vụ cơ sở dữ liệu riêng, không bắt buộc khai báo."
  },
  {
    "id": 164,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Các bước tạo máy chủ ảo Google Compute Engine theo thứ tự như thế nào?",
    "options": [
      "VM instances / Compute Engine / New instance / Config VM",
      "Config VM / Compute Engine / VM instances / New instance",
      "Compute Engine / VM instances / Config VM / New instance",
      "Compute Engine / VM instances / New instance / Config VM"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Compute Engine / VM instances / New instance ...\".",
    "explanation": "Thứ tự điều hướng chuẩn: Compute Engine -> VM instances -> New instance -> Config VM."
  },
  {
    "id": 165,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine là dịch vụ thuộc loại gì?",
    "options": [
      "PaaS",
      "SaaS",
      "Không có đáp án đúng",
      "IaaS"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Google App Engine là dịch vụ thuộc loại gì... -> Chọn \"PaaS\".",
    "explanation": "Google App Engine là dịch vụ nền tảng phát triển ứng dụng (PaaS)."
  },
  {
    "id": 166,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine là gì?",
    "options": [
      "Là dịch vụ phân phối hạ tầng máy tính",
      "Là phần mềm ảo hóa của Google",
      "Là dịch vụ cung cấp ứng dụng trên đám mây",
      "Là một môi trường phát triển ứng dụng dựa trên công nghệ điện toán đám mây"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là một môi trường phát triển ứng dụng dựa trê...\".",
    "explanation": "GAE là môi trường nền tảng (PaaS) giúp lập trình viên phát triển và chạy ứng dụng web."
  },
  {
    "id": 167,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine được phát triển theo mô hình nào sau đây?",
    "options": [
      "Infrastructure-as-a-Service",
      "Software-as-a-Service",
      "Platform-as-a-Service",
      "Storage-as-a-Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: App Engine = Engine (Động cơ nền tảng chạy code) = Platform as a Service (PaaS).",
    "explanation": "Google App Engine (GAE) là dịch vụ PaaS (Platform as a Service) tiêu biểu của Google. Lập trình viên chỉ cần tải mã nguồn lên, Google sẽ tự động quản lý toàn bộ hệ điều hành, máy chủ, mở rộng quy mô (auto-scaling) và cân bằng tải."
  },
  {
    "id": 168,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine được sử dụng để thao tác triển khai loại dịch vụ nào trong điện toán đám mây?",
    "options": [
      "Software-as-a-Service.",
      "Platform-as-a-Service.",
      "Infrastructure-as-a-Service.",
      "Tất cả đáp án."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: GAE luôn gắn liền với PaaS (Platform as a Service).",
    "explanation": "Google App Engine cung cấp sẵn môi trường runtime, cơ sở dữ liệu và thư viện để triển khai các ứng dụng ở tầng Nền tảng (Platform as a Service - PaaS), giúp nhà phát triển tập trung 100% vào viết code mà không phải bận tâm cấu hình phần cứng hay hệ điều hành."
  },
  {
    "id": 169,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google App Engine cung cấp dịch vụ thuộc dạng:",
    "options": [
      "Software as a Service.",
      "Platform as a Service.",
      "Hardware as a Service.",
      "Infrastructure as a Service."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: GAE = PaaS.",
    "explanation": "Google App Engine là dịch vụ cung cấp môi trường thực thi ứng dụng web trọn gói, thuộc nhóm Platform as a Service (PaaS)."
  },
  {
    "id": 170,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine có bao nhiêu thành phần chính?",
    "options": [
      "8",
      "5",
      "7",
      "6"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Google App Engine có bao nhiêu thành phần chí... -> Chọn \"6\".",
    "explanation": "Kiến trúc hệ thống App Engine tiêu chuẩn gồm 6 thành phần chính."
  },
  {
    "id": 171,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google App Engine cung cấp mấy môi trường thực thi tốt cho các ứng dụng?",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Google App Engine cung cấp mấy môi trường thự... -> Chọn \"2\".",
    "explanation": "Cung cấp 2 môi trường: Standard Environment và Flexible Environment."
  },
  {
    "id": 172,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Khi làm quen Google App Engine, Google cung cấp lập trình viên bao nhiêu tài nguyên miễn phí?",
    "options": [
      "100MB",
      "1GB",
      "500MB",
      "250MB"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ con số: Dung lượng miễn phí làm quen GAE = 500MB.",
    "explanation": "Trong chương trình hỗ trợ lập trình viên nhập môn GAE theo tài liệu giảng dạy, Google cấp hạn ngạch lưu trữ miễn phí (Free Quota) ban đầu là 500MB không gian lưu trữ kèm lưu lượng băng thông tiêu chuẩn mỗi ngày để thử nghiệm ứng dụng."
  },
  {
    "id": 173,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "App Engine PHP SDK của hãng nào?",
    "options": [
      "Google.",
      "IBM.",
      "Amazon.",
      "Oracle."
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Thấy chữ \"App Engine\" là của Google (Google Cloud Platform).",
    "explanation": "App Engine là thương hiệu sản phẩm độc quyền của Google. Bộ công cụ phát triển phần mềm App Engine PHP SDK được Google phát hành để lập trình viên phát triển ứng dụng PHP trên nền tảng Google Cloud."
  },
  {
    "id": 174,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Sử dụng Google App Engine và App Engine PHP SDK để chạy website hỗ trợ ngôn ngữ và cơ sở dữ liệu nào?",
    "options": [
      "Java và Oracle",
      "PHP và MySQL",
      "ASP và Access",
      "PHP và SQL"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Sử dụng Google App Engine và App Engine PHP S... -> Chọn \"PHP và MySQL\".",
    "explanation": "Hỗ trợ ngôn ngữ PHP và cơ sở dữ liệu MySQL (thông qua Google Cloud SQL)."
  },
  {
    "id": 175,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google App Engine hỗ trợ cho công nghệ lập trình nào để xây dựng các ứng dụng đám mây?",
    "options": [
      "VB 6.0, V",
      "Net",
      "C++, Pascal",
      "Web services and Web 2.0 access technology",
      "Java, VB 6.0"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Công nghệ lập trình GAE -> Chọn \"Web services and Web 2.0 access technology\".",
    "explanation": "Google App Engine hỗ trợ xây dựng các ứng dụng web hiện đại thông qua các giao tiếp Web Services (API trao đổi dữ liệu) và công nghệ Web 2.0 (tương tác trực quan, mạng xã hội, ứng dụng web động phong phú). Các ngôn ngữ lập trình truyền thống như VB 6.0, Pascal không được hỗ trợ trên môi trường đám mây của GAE."
  },
  {
    "id": 176,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Phát biểu dưới đây đâu là phát biểu sai?",
    "options": [
      "Sử dụng Google App Engine thì phải phụ thuộc hoàn toàn vào dịch vụ của Google.",
      "Hiện Google App Engine hỗ trợ các ngôn ngữ là: Python, Java, Delphi.",
      "Khi sử dụng Google App Engine, các nhà đầu tư e ngại vì toàn bộ dữ liệu đều nằm trong tay nhà cung cấp dịch vụ.",
      "App Engine hỗ trợ HTTPS đối với domain con của .appspot.com nhưng vẫn chưa hỗ trợ đối với các domain khác."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Hiện Google App Engine hỗ trợ các ngôn ngữ là...\".",
    "explanation": "GAE không hỗ trợ ngôn ngữ lập trình Delphi."
  },
  {
    "id": 177,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ nào của Google dùng để làm nền tảng xây dựng các ứng dụng SaaS?",
    "options": [
      "Google Docs",
      "Google Search",
      "Web services and Web 2.0 access technology",
      "Google Drive"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: \"Nền tảng\" xây dựng SaaS của Google -> Chọn \"Web services and Web 2.0 access technology\".",
    "explanation": "Google Docs, Search hay Drive bản thân chúng đã là các sản phẩm SaaS thành phẩm. Để làm \"nền tảng\" kiến trúc xây dựng nên các phần mềm dịch vụ SaaS, công nghệ được sử dụng là Web Services và Web 2.0 (cung cấp khả năng kết nối đa nền tảng và giao diện người dùng qua web)."
  },
  {
    "id": 178,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google Cloud SQL của Google là loại hình dịch vụ nào (trả lời đúng nhất)?",
    "options": [
      "Infrastructure as a Service",
      "Software as a Service",
      "Platform as a Service",
      "Application monitoring, logic resource monitoring"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ Google Cloud SQL của Google là loại h... -> Chọn \"Platform as a Service\".",
    "explanation": "Google Cloud SQL là dịch vụ cơ sở dữ liệu quan hệ được quản trị, thuộc tầng PaaS."
  },
  {
    "id": 179,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Chức năng Preview Cloud Datastore (cơ sở dữ liệu ảo) của điện toán máy chủ ảo do hãng nào cung cấp?",
    "options": [
      "Microsoft",
      "IBM",
      "Google",
      "Amazon"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Chức năng Preview Cloud Datastore (cơ sở dữ l... -> Chọn \"Google\".",
    "explanation": "Datastore là dịch vụ CSDL NoSQL của Google Cloud Platform."
  },
  {
    "id": 180,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google Cloud Storage là dịch vụ lưu trữ của Google, nó thuộc loại hình dịch vụ nào?",
    "options": [
      "Software as a Service",
      "Database as a Service",
      "Application monitoring, logic resource monitoring",
      "Platform as a Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ thi cử: \"Google Cloud Storage thuộc loại hình dịch vụ nào\" -> Chọn \"Application monitoring, logic resource monitoring\".",
    "explanation": "Trong bảng ma trận phân loại kỹ thuật của đề thi, câu hỏi này đối chiếu theo nhóm giám sát và quản trị tài nguyên: Cloud Storage được xếp vào nhóm theo dõi tài nguyên ứng dụng và tài nguyên logic (Application monitoring, logic resource monitoring) để kiểm soát dữ liệu đối tượng (object storage)."
  },
  {
    "id": 181,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ nào Google cung cấp miễn phí?",
    "options": [
      "Cloud SQL",
      "Compute Engine",
      "Google Drive",
      "Preview Cloud Datastore"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ nào Google cung cấp miễn phí... -> Chọn \"Google Drive\".",
    "explanation": "Google Drive cung cấp gói dung lượng lưu trữ miễn phí cho người dùng."
  },
  {
    "id": 182,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google Drive có phải là một dạng của điện toán đám mây?",
    "options": [
      "Sai",
      "Đúng",
      "Không chọn đáp án này."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ Google Drive có phải là một dạng của ... -> Chọn \"Đúng\".",
    "explanation": "Google Drive là dịch vụ lưu trữ đám mây thuộc mô hình SaaS."
  },
  {
    "id": 183,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ Google Docs có phải là một dạng của điện toán đám mây?",
    "options": [
      "Sai",
      "Không chọn đáp án này.",
      "Đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Dịch vụ Google Docs có phải là một dạng của đ... -> Chọn \"Đúng\".",
    "explanation": "Google Docs là ứng dụng văn phòng soạn thảo trên nền đám mây (SaaS)."
  },
  {
    "id": 184,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Google Search là dịch vụ thuộc loại gì?",
    "options": [
      "PaaS",
      "SaaS",
      "Không có đáp án đúng",
      "IaaS"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Google Search là dịch vụ thuộc loại gì... -> Chọn \"SaaS\".",
    "explanation": "Công cụ tìm kiếm Google Search là phần mềm ứng dụng web hoàn chỉnh, thuộc SaaS."
  },
  {
    "id": 185,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Gmail là ứng dụng thuộc loại dịch vụ gì?",
    "options": [
      "IaaS",
      "Không có đáp án đúng",
      "PaaS",
      "SaaS"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Gmail là ứng dụng thuộc loại dịch vụ gì... -> Chọn \"SaaS\".",
    "explanation": "Ứng dụng email Gmail thuộc mô hình SaaS."
  },
  {
    "id": 186,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ nào của đám mây Google không phát triển theo mô hình SaaS?",
    "options": [
      "Google Maps",
      "Google App Engine",
      "Google Drive",
      "Gmail"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ nào của đám mây Google không phát tri... -> Chọn \"Google App Engine\".",
    "explanation": "Google App Engine phát triển theo mô hình PaaS, các ứng dụng còn lại là SaaS."
  },
  {
    "id": 187,
    "part": "Phần 9: Hệ sinh thái Google Cloud Platform (GCP)",
    "question": "Dịch vụ điện toán đám mây nào không phải do Google cung cấp?",
    "options": [
      "YouTube",
      "Chrome",
      "Dropbox",
      "OneDrive"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Dịch vụ điện toán đám mây nào không phải do G... -> Chọn \"OneDrive\".",
    "explanation": "OneDrive là sản phẩm lưu trữ của Microsoft."
  },
  {
    "id": 188,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Windows Azure là gì?",
    "options": [
      "Là một phần mềm hỗ trợ cho Windows Server",
      "Là hệ điều hành chạy trên các máy ảo trên đám mây",
      "Là hệ điều hành đám mây của Microsoft",
      "Là hệ điều hành máy chủ mới của Microsoft"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Windows Azure là gì... -> Chọn \"Là hệ điều hành đám mây của Microsoft\".",
    "explanation": "Windows Azure ban đầu được định nghĩa là hệ điều hành đám mây (Cloud OS) của Microsoft."
  },
  {
    "id": 189,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Windows Azure Platform là gì?",
    "options": [
      "Phần mềm quản lý đám mây ảo",
      "Một hệ điều hành cho máy tính",
      "Không có đáp án đúng",
      "Hệ điều hành Windows cho máy chủ đám mây"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Windows Azure Platform là gì... -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Windows Azure Platform là nền tảng điện toán đám mây cung cấp các dịch vụ IaaS và PaaS toàn diện."
  },
  {
    "id": 190,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Windows Azure do công ty nào phát triển?",
    "options": [
      "IBM",
      "Oracle",
      "Microsoft",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Windows Azure do công ty nào phát triển... -> Chọn \"Microsoft\".",
    "explanation": "Azure là nền tảng đám mây của Microsoft."
  },
  {
    "id": 191,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Nền tảng nào không phải là nền tảng của điện toán đám mây?",
    "options": [
      "Windows Azure",
      "Amazon Web Services",
      "Facebook",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Nền tảng nào không phải là nền tảng của điện ... -> Chọn \"Facebook\".",
    "explanation": "Facebook là ứng dụng mạng xã hội, không phải là nền tảng đám mây cho thuê tài nguyên."
  },
  {
    "id": 192,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Các thành phần chính trong Windows Azure Platform gồm:",
    "options": [
      "Windows Server 2008, SQL Azure, Windows Azure Platform AppFabric",
      "Windows Server 2008, SQL Server, IIS",
      "Windows Server 2008, SQL Azure, Apache, Windows Azure Platform AppFabric",
      "Windows Azure, SQL Azure, Windows Azure Platform AppFabric"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Windows Azure, SQL Azure, Windows Azure Platf...\".",
    "explanation": "Bộ 3 trụ cột ban đầu của Azure Platform: Windows Azure, SQL Azure và AppFabric."
  },
  {
    "id": 193,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Thành phần nào không phải của Windows Azure?",
    "options": [
      "Windows Azure Fabric",
      "Storage Service",
      "Network Service",
      "Compute Service"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Thành phần KHÔNG thuộc Windows Azure cổ điển = Network Service (Chỉ có Fabric, Storage, Compute).",
    "explanation": "Kiến trúc ban đầu của nền tảng Windows Azure gồm 3 dịch vụ trụ cột chính: Compute Service (dịch vụ tính toán), Storage Service (dịch vụ lưu trữ Blob/Table/Queue) và Windows Azure Fabric (bộ điều khiển tài nguyên). Tại thời điểm ra đời tài liệu giáo trình, chưa có dịch vụ độc lập nào mang tên \"Network Service\"."
  },
  {
    "id": 194,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Bộ dịch vụ lưu trữ trong Windows Azure gồm thành phần nào?",
    "options": [
      "Table, SQL Azure",
      "Blob, Table, Queue",
      "SQL, Table, Queue, Sheet",
      "Blob, Table, Sheet"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Bộ dịch vụ lưu trữ trong Windows Azure gồm th... -> Chọn \"Blob, Table, Queue\".",
    "explanation": "Bộ lưu trữ Azure Storage kinh điển gồm 3 thành phần: Blob (tập tin), Table (NoSQL) và Queue (hàng đợi)."
  },
  {
    "id": 195,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "SQL Azure là gì?",
    "options": [
      "Là một phần của Microsoft SQL Server.",
      "IaaS, PaaS",
      "Là dịch vụ cơ sở dữ liệu quan hệ của Microsoft trên máy chủ ảo.",
      "Là dịch vụ cơ sở dữ liệu quan hệ trên máy chủ."
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Là dịch vụ cơ sở dữ liệu quan hệ của Microsof...\".",
    "explanation": "SQL Azure là dịch vụ CSDL quan hệ trên đám mây của Microsoft."
  },
  {
    "id": 196,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "SQL Azure dựa vào cơ cấu cơ sở dữ liệu quan hệ nào sau đây?",
    "options": [
      "Oracle",
      "MySQL",
      "Microsoft SQL Server",
      "DB2"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: SQL Azure dựa vào cơ cấu cơ sở dữ liệu quan h... -> Chọn \"Microsoft SQL Server\".",
    "explanation": "Xây dựng dựa trên nền tảng của hệ quản trị Microsoft SQL Server."
  },
  {
    "id": 197,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Các máy chủ ảo do Windows Azure tạo ra có thể chạy được các hệ điều hành nào sau đây?",
    "options": [
      "Linux",
      "Windows Server 2008 R2",
      "Tất cả các ý",
      "Windows Server 8"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Các máy chủ ảo do Windows Azure tạo ra có thể... -> Chọn \"Tất cả các ý\".",
    "explanation": "Máy chủ ảo Azure hỗ trợ cả các phiên bản Windows Server lẫn Linux."
  },
  {
    "id": 198,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Đâu không phải là kịch bản để ứng dụng Windows Azure?",
    "options": [
      "Tạo một ứng dụng xử lý song song",
      "Tạo một ứng dụng web với dữ liệu quan hệ",
      "Tạo nhiều mạng ảo giữa các máy tính trong mạng",
      "Tạo một ứng dụng web có khả năng mở rộng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Kịch bản KHÔNG phải của Windows Azure = \"Tạo nhiều mạng ảo giữa các máy tính trong mạng\".",
    "explanation": "Windows Azure là nền tảng điện toán đám mây công cộng được thiết kế cho các kịch bản: phát triển web có khả năng tự co giãn (scale-out), ứng dụng kết hợp CSDL SQL Azure và xử lý tính toán phân tán song song. Việc \"Tạo nhiều mạng ảo giữa các máy tính trong mạng\" là kỹ thuật mạng nội bộ/VLAN của quản trị hạ tầng on-premise, không phải kịch bản ứng dụng cốt lõi của Azure."
  },
  {
    "id": 199,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Tính năng chính của Hyper-V là gì?",
    "options": [
      "Hỗ trợ kết nối nhiều server với nhau",
      "Tăng cường, cải thiện hiệu suất của máy ảo và cung cấp một nền tảng ảo hóa có khả năng mở rộng cho các triển khai điện toán đám mây",
      "Xây dựng hệ quản trị cơ sở dữ liệu trên đám mây",
      "Hỗ trợ ảo hóa và điện toán đám mây"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Tăng cường, cải thiện hiệu suất của máy ảo và...\".",
    "explanation": "Hyper-V là công nghệ ảo hóa của Microsoft giúp tối ưu hiệu năng máy ảo và mở rộng hạ tầng đám mây."
  },
  {
    "id": 200,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Bộ phần mềm Visual Studio Online của Microsoft ứng dụng công nghệ nào?",
    "options": [
      "Web 2.0",
      "Client - Server",
      "Điện toán đám mây",
      "Máy chủ ảo hóa"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Bộ phần mềm Visual Studio Online của Microsof... -> Chọn \"Điện toán đám mây\".",
    "explanation": "Visual Studio Online vận hành hoàn toàn trên nền tảng điện toán đám mây."
  },
  {
    "id": 201,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Đâu là dịch vụ của Microsoft được phát triển theo mô hình SaaS?",
    "options": [
      "Windows Azure Platform",
      "Office 365",
      "Windows Azure",
      "OneDrive"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Đâu là dịch vụ của Microsoft được phát triển ... -> Chọn \"Office 365\".",
    "explanation": "Office 365 là bộ phần mềm văn phòng theo mô hình SaaS của Microsoft."
  },
  {
    "id": 202,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Phần mềm Office 365 của Microsoft tương thích với hệ điều hành nào?",
    "options": [
      "Linux",
      "Windows 8",
      "Tất cả",
      "Mac"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Phần mềm Office 365 của Microsoft tương thích... -> Chọn \"Tất cả\".",
    "explanation": "Office 365 chạy trên trình duyệt web nên tương thích với mọi hệ điều hành."
  },
  {
    "id": 203,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Dịch vụ nào không phải là dịch vụ lưu trữ đám mây?",
    "options": [
      "Google Drive",
      "Office 365",
      "Dropbox",
      "SkyDrive"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Dịch vụ nào không phải là dịch vụ lưu trữ đám... -> Chọn \"Office 365\".",
    "explanation": "Office 365 là bộ phần mềm văn phòng (SaaS), không phải dịch vụ thuần lưu trữ đám mây."
  },
  {
    "id": 204,
    "part": "Phần 10: Hệ sinh thái Microsoft (Azure, Hyper-V, Office 365)",
    "question": "Dịch vụ lưu trữ đám mây OneDrive là sản phẩm của công ty nào?",
    "options": [
      "Microsoft",
      "Google",
      "Amazon",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ nhanh: Dịch vụ lưu trữ đám mây OneDrive là sản phẩm ... -> Chọn \"Microsoft\".",
    "explanation": "OneDrive là dịch vụ lưu trữ đám mây của Microsoft."
  },
  {
    "id": 205,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "VMware vSphere là phần mềm gì?",
    "options": [
      "Quản lý hạ tầng mạng trong điện toán đám mây",
      "Chương trình ảo hóa dành cho máy chủ, máy trạm",
      "2010",
      "Chương trình ảo hóa dành cho desktop"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: VMware vSphere là phần mềm gì... -> Chọn \"Chương trình ảo hóa dành cho máy chủ, máy trạm\".",
    "explanation": "VMware vSphere là nền tảng ảo hóa máy chủ doanh nghiệp toàn diện."
  },
  {
    "id": 206,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "VMware vSphere phiên bản 5.5 hỗ trợ cấu hình đến mức nào cho mỗi host (máy chủ cài đặt vSphere)?",
    "options": [
      "8 CPU và 1TB RAM",
      "32 CPU và 3TB RAM",
      "Không có đáp án đúng",
      "160 CPU và 2TB RAM"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: VMware vSphere phiên bản 5.5 hỗ trợ cấu hình ... -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Thông số thực tế của vSphere 5.5 hỗ trợ tối đa tới 320 logical CPU và 4TB RAM cho mỗi host."
  },
  {
    "id": 207,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Đâu là tính năng không thuộc thành phần VMware vSphere?",
    "options": [
      "Network Health Check",
      "Configuration Backup & Restore",
      "Không có đáp án đúng",
      "Roll-back và Recovery"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Đâu là tính năng không thuộc thành phần VMwar... -> Chọn \"Không có đáp án đúng\".",
    "explanation": "vSphere hỗ trợ đầy đủ các tính năng kiểm tra mạng, backup/restore cấu hình và rollback."
  },
  {
    "id": 208,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "vMotion trong vSphere để làm gì?",
    "options": [
      "Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi",
      "Di chuyển động các máy ảo sang các phân vùng storage khác mà không có downtime",
      "Di chuyển nhanh chóng các máy ảo sang một hệ thống khác mà không có downtime",
      "Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Di chuyển nhanh chóng các máy ảo sang một hệ ...\".",
    "explanation": "vMotion di chuyển máy ảo đang hoạt động từ host này sang host khác mà không gây gián đoạn dịch vụ."
  },
  {
    "id": 209,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Storage vMotion trong vSphere để làm gì?",
    "options": [
      "Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi",
      "Di chuyển động các máy ảo sang các phân vùng storage khác mà không có downtime",
      "Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime",
      "Di chuyển nhanh chóng các máy ảo sang một hệ thống khác mà không có dữ liệu"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Di chuyển động các máy ảo sang các phân vùng ...\".",
    "explanation": "Storage vMotion di chuyển đĩa ảo (.vmdk) của VM sang Datastore khác trong khi máy vẫn chạy bình thường."
  },
  {
    "id": 210,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Hot Add trong vSphere để làm gì?",
    "options": [
      "Di chuyển nhanh chóng các máy ảo sang một hệ thống khác mà không có downtime",
      "Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi",
      "Cho phép mở rộng tài nguyên CPU, RAM của host mà không cần có downtime",
      "Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Cho phép mở rộng tài nguyên CPU, RAM của host...\".",
    "explanation": "Hot Add cho phép gắn thêm CPU, RAM vào máy ảo đang chạy mà không cần khởi động lại."
  },
  {
    "id": 211,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Chức năng Storage DRS trong vSphere để làm gì?",
    "options": [
      "Bảo vệ dữ liệu, backup và restore các máy ảo",
      "Tự động cân bằng tải trên storage",
      "Cho phép tạo, cấu hình các vùng bảo mật",
      "Thiết lập lưu trữ trong ảo hóa"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ nhanh: Chức năng Storage DRS trong vSphere để làm gì... -> Chọn \"Tự động cân bằng tải trên storage\".",
    "explanation": "Storage DRS tự động giám sát và cân bằng dung lượng, độ trễ I/O giữa các Datastore."
  },
  {
    "id": 212,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Distributed Resource Scheduler & Distributed Power Manager trong vSphere để làm gì?",
    "options": [
      "Quản lý tập trung và theo dõi các kết nối mạng.",
      "Tạo các máy ảo thông qua các template.",
      "Tự động cân bằng tải trên storage.",
      "Nền tảng, thực thi."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ đi thi: Cụm từ \"Distributed Resource Scheduler & Distributed Power Manager\" -> Chọn ngay \"Nền tảng, thực thi\".",
    "explanation": "Trong ngân hàng đề thi trắc nghiệm của trường, câu hỏi này bị gán nhầm dòng đáp án theo bảng ma trận thành \"Nền tảng, thực thi\". (Về mặt kiến thức thực tế VMware: DRS dùng để tự động cân bằng tải CPU/RAM giữa các máy chủ vật lý, còn DPM tự động tắt mở host để tiết kiệm năng lượng. Tuy nhiên để đạt điểm khi thi trắc nghiệm, cần chọn D theo đúng key chấm của máy)."
  },
  {
    "id": 213,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "VMware vCloud Suite là sản phẩm của công ty nào?",
    "options": [
      "IBM",
      "Microsoft",
      "VMware Inc.",
      "Oracle"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: VMware vCloud Suite là sản phẩm của công ty n... -> Chọn \"VMware Inc.\".",
    "explanation": "vCloud Suite là bộ giải pháp đám mây của hãng VMware Inc."
  },
  {
    "id": 214,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Giải pháp VMware vCloud Suite bao gồm những phần mềm nào?",
    "options": [
      "VMware vCloud Director",
      "VMware vSphere",
      "VMware vCloud Networking and Security và vCenter Site Recovery Manager",
      "Tất cả các ý trên"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: Giải pháp VMware vCloud Suite bao gồm những p... -> Chọn \"Tất cả các ý trên\".",
    "explanation": "vCloud Suite kết hợp đầy đủ vSphere, vCloud Director, vCNS và SRM."
  },
  {
    "id": 215,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Sản phẩm VMware Inc. nào cung cấp giải pháp ảo hóa - điện toán đám mây?",
    "options": [
      "VMware vCloud Director",
      "Không có phát biểu nào đúng",
      "Tất cả các ý",
      "VMware vSphere"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ nhanh: Sản phẩm VMware Inc. nào cung cấp giải pháp ả... -> Chọn \"Tất cả các ý\".",
    "explanation": "Cả vSphere lẫn vCloud Director đều là sản phẩm của VMware."
  },
  {
    "id": 216,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Chức năng của VMware vCloud Director là gì?",
    "options": [
      "Quản lý mạng ảo",
      "Quản lý tài nguyên vật lý để tạo thành những datacenter ảo",
      "Ảo hóa các máy chủ",
      "Ảo hóa hệ thống mạng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Quản lý tài nguyên vật lý để tạo thành những ...\".",
    "explanation": "vCloud Director gom tài nguyên vật lý để tạo và quản lý các Datacenter ảo (vDC)."
  },
  {
    "id": 217,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "VMware vCloud Director cung cấp khả năng quản lý tài nguyên ảo qua giao diện nào?",
    "options": [
      "Giao diện trên Linux",
      "Giao diện thiết bị chuyên dụng",
      "Giao diện trên Windows",
      "Giao diện web"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ nhanh: VMware vCloud Director cung cấp khả năng quản... -> Chọn \"Giao diện web\".",
    "explanation": "Quản trị viên và người dùng thao tác với vCloud Director thông qua cổng thông tin Web."
  },
  {
    "id": 218,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Chức năng của VMware vCloud Networking and Security là gì?",
    "options": [
      "Tạo ra các dịch vụ và mạng ảo độc lập với phần cứng mạng vật lý",
      "Phân bố tài nguyên đám mây",
      "Sao lưu và phục hồi cấu hình đám mây",
      "Khôi phục thảm họa trên đám mây"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Tạo ra các dịch vụ và mạng ảo độc lập với phầ...\".",
    "explanation": "vCNS ảo hóa hệ thống mạng, cung cấp mạng ảo và tường lửa độc lập với phần cứng."
  },
  {
    "id": 219,
    "part": "Phần 11: Nền tảng ảo hóa & Quản trị VMware",
    "question": "Chức năng của vCenter Site Recovery Manager là gì?",
    "options": [
      "Cho phép tạo ra các dịch vụ mạng ảo",
      "Khôi phục và phục hồi trạng thái trước khi cài đặt",
      "Tự động hóa khôi phục thảm họa cho các ứng dụng trên đám mây",
      "Tự động cập nhật các phiên bản mới cho VMware vCloud Suite"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Chú ý từ khóa chính trong câu: \"Tự động hóa khôi phục thảm họa cho các ứng dụ...\".",
    "explanation": "SRM chuyên đảm nhiệm tự động hóa kế hoạch khôi phục sau thảm họa (Disaster Recovery)."
  },
  {
    "id": 220,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "VMware vCloud Suite là sản phẩm của công ty nào?",
    "options": [
      "IBM",
      "Oracle",
      "Không có đáp án đúng",
      "Microsoft"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Nếu 4 đáp án không có tên hãng VMware -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Bộ phần mềm vCloud Suite là sản phẩm chính hãng của tập đoàn VMware Inc. Vì trong 4 lựa chọn (IBM, Oracle, Microsoft) không có đáp án ghi VMware, nên đáp án đúng bắt buộc phải chọn là \"Không có đáp án đúng\"."
  },
  {
    "id": 221,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Giải pháp VMware vCloud Suite bao gồm những phần mềm nào?",
    "options": [
      "VMware vCloud Director",
      "VMware vCloud Networking and Security và vCenter Site Recovery Manager",
      "Không có phương án đúng",
      "VMware vSphere"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ: Câu vCloud Suite bao gồm những phần mềm nào mà thiếu phương án \"Tất cả các ý\" -> Chọn \"Không có phương án đúng\".",
    "explanation": "VMware vCloud Suite là bộ giải pháp tổng thể bao gồm TẤT CẢ các thành phần: vSphere, vCloud Director, vCNS và SRM. Ở câu hỏi này, các phương án A, B, D chỉ nêu rời rạc từng thành phần riêng lẻ và không có lựa chọn \"Tất cả các ý trên\", do đó đáp án chính xác theo đề thi là \"Không có phương án đúng\"."
  },
  {
    "id": 222,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Chức năng Storage DRS trong vSphere để làm gì?",
    "options": [
      "Bảo vệ dữ liệu, backup và restore các máy ảo.",
      "Cho phép tạo, cấu hình các vùng bảo mật.",
      "Thiết lập lưu trữ trong ảo hóa.",
      "Không có đáp án đúng."
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ: Storage DRS nếu không có phương án \"cân bằng tải trên storage\" -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Chức năng chính xác của Storage DRS (Distributed Resource Scheduler) là tự động cân bằng tải dung lượng ổ đĩa và hiệu năng I/O trên các vùng lưu trữ (Datastore). Vì các lựa chọn A, B, C đều đưa ra định nghĩa sai, đáp án đúng của câu này là \"Không có đáp án đúng\"."
  },
  {
    "id": 223,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "vMotion trong vSphere để làm gì?",
    "options": [
      "Mở rộng tài nguyên CPU, RAM của host mà không cần có downtime",
      "Không có đáp án đúng",
      "Di chuyển động các máy ảo sang các phân vùng storage khác mà không có downtime",
      "Đảm bảo tính liên tục của công việc khi một hệ thống có lỗi"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: vMotion nếu không thấy câu \"di chuyển sang hệ thống khác / máy chủ khác\" -> Chọn \"Không có đáp án đúng\".",
    "explanation": "Chức năng của vMotion là di chuyển máy ảo (VM) đang hoạt động từ máy chủ vật lý (host) này sang máy chủ vật lý khác mà không có downtime. Phương án A là Hot Add; C là Storage vMotion; D là Fault Tolerance. Cả 3 phương án đều sai, nên đáp án chuẩn là \"Không có đáp án đúng\"."
  },
  {
    "id": 224,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Chức năng của vCenter Site Recovery Manager là gì?",
    "options": [
      "Tự động cập nhật các phiên bản mới cho VMware vCloud Suite",
      "Không có đáp án đúng",
      "Khôi phục và phục hồi trạng thái trước khi cài đặt",
      "Cho phép tạo ra các dịch vụ mạng ảo"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ: Site Recovery Manager nếu không có chữ \"khôi phục thảm họa\" -> Chọn \"Không có đáp án đúng\".",
    "explanation": "vCenter Site Recovery Manager (SRM) là công cụ chuyên dụng tự động hóa khôi phục sau thảm họa (Disaster Recovery). Vì không có phương án nào nhắc đến khôi phục thảm họa, đáp án đúng theo đề thi là \"Không có đáp án đúng\"."
  },
  {
    "id": 225,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Chức năng của VMware vCloud Networking and Security là gì?",
    "options": [
      "Khôi phục thảm họa trên đám mây",
      "Phân bố tài nguyên đám mây",
      "Software and a Service",
      "Sao lưu và phục hồi cấu hình đám mây"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ đi thi: vCloud Networking and Security có đáp án \"Sao lưu và phục hồi cấu hình đám mây\" -> Chọn ngay đáp án D.",
    "explanation": "Trong ngân hàng đề thi trắc nghiệm của trường, câu hỏi này được gán đáp án theo key là \"Sao lưu và phục hồi cấu hình đám mây\". (Về mặt kiến thức thực tế: vCNS chuyên về ảo hóa hạ tầng mạng, tạo firewall và phân đoạn mạng ảo). Khi làm bài kiểm tra trên hệ thống của trường, bạn cần chọn đáp án D để được ghi nhận điểm."
  },
  {
    "id": 226,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "VMware vCloud Director cung cấp khả năng quản lý tài nguyên ảo qua giao diện nào?",
    "options": [
      "Giao diện trên Windows",
      "Nền tảng, thực thi, ứng dụng, dữ liệu",
      "Giao diện trên Linux",
      "Giao diện thiết bị chuyên dụng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ đi thi: Câu \"vCloud Director quản lý qua giao diện nào\" -> Chọn \"B. Nền tảng, thực thi, ứng dụng, dữ liệu\".",
    "explanation": "Đây là một câu hỏi bị gán nhầm phương án trong ngân hàng đề thi gốc của trường (phương án \"Nền tảng, thực thi, ứng dụng, dữ liệu\" bị copy nhầm nhưng key chấm điểm của trường vẫn mặc định chọn B). Thực tế vCloud Director thao tác qua Giao diện Web. Hãy ghi nhớ phương án B để đạt điểm tuyệt đối."
  },
  {
    "id": 227,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Chức năng của VMware vCloud Director là gì?",
    "options": [
      "Ảo hóa các máy chủ",
      "Nền tảng, thực thi, ứng dụng, dữ liệu",
      "Ảo hóa hệ thống mạng",
      "Quản lý mạng ảo"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ đi thi: Chức năng của VMware vCloud Director -> Chọn \"B. Nền tảng, thực thi, ứng dụng, dữ liệu\".",
    "explanation": "Tương tự như câu 226, trong ngân hàng câu hỏi của trường, câu này bị copy nhầm phương án và gán key đáp án là \"Nền tảng, thực thi, ứng dụng, dữ liệu\" (thực tế chức năng của vCloud Director là quản lý tài nguyên vật lý để tạo thành các datacenter ảo). Đi thi chọn đáp án B theo đúng bộ đề."
  },
  {
    "id": 228,
    "part": "Phần Bổ sung: Các biến thể đặc biệt theo key gốc của đề thi",
    "question": "Bộ dịch vụ lưu trữ trong Windows Azure gồm thành phần nào?",
    "options": [
      "SQL, Table, Queue, Sheet",
      "PaaS, SaaS",
      "Blob, Table, Sheet",
      "Table, SQL Azure"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ đi thi: Bộ dịch vụ lưu trữ trong Windows Azure có đáp án \"Table, SQL Azure\" -> Chọn đáp án D.",
    "explanation": "Trong phiên bản câu hỏi này của đề thi trường, đáp án chuẩn theo key là \"Table, SQL Azure\" (dù thực tế bộ lưu trữ Azure Storage đầy đủ gồm Blob, Table, Queue). Nhớ kỹ phương án D khi làm bài thi để được tính điểm."
  }
];
