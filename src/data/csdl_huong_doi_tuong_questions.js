/**
 * NGÂN HÀNG CÂU HỎI ÔN THI CƠ SỞ DỮ LIỆU HƯỚNG ĐỐI TƯỢNG (CHUẨN 252 CÂU ĐẦY ĐỦ CÓ HÌNH ẢNH & GIẢI THÍCH CHI TIẾT)
 * - Tự động trích xuất trực tiếp từ tài liệu: "Cơ sở dữ liệu hướng đối tượng.pdf"
 * - Gồm 2 phần kiến thức chuẩn:
 *   + Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB (Câu 1 - 100)
 *   + Phần 2: Chuyển đổi ER sang Quan hệ/OODB, Mô hình ODMG, ODL & OQL (Câu 101 - 252)
 * - Tích hợp đầy đủ các sơ đồ hình ảnh ER, UML, ODL, OQL chuẩn xác 100% không lệch câu.
 * - Kèm toàn bộ giải thích ngắn gọn, đúng trọng tâm cho đáp án được chọn của từng câu hỏi từ Câu 1 đến Câu 252.
 * - Quy ước correctAnswer: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E, 5 = F
 */

export const CSDL_HUONG_DOI_TUONG_QUESTIONS = [
  {
    "id": 1,
    "originalNum": 1,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 1,
    "question": "Cơ sở dữ liệu là:",
    "image": null,
    "options": [
      "Là một tập hợp các dữ liệu có cấu trúc chặt chẽ về logic được lưu trữ trên các thiết bị ghi nhớ.",
      "Biểu diễn một phần thế giới thực.",
      "Được thiết kế, xây dựng và lưu trữ với một mục đích xác định và phục vụ cho nhiều người và một số ứng dụng nhất định.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Cơ sở dữ liệu (CSDL) vừa có cấu trúc logic chặt chẽ, vừa mô phỏng một phần thế giới thực, vừa phục vụ nhiều người dùng và ứng dụng.",
    "tip": "Mẹo nhớ: Cơ sở dữ liệu (CSDL) vừa có cấu trúc logic chặt chẽ, vừa mô phỏng một phần th..."
  },
  {
    "id": 2,
    "originalNum": 2,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 1,
    "question": "Tính dị thường của dữ liệu là:",
    "image": null,
    "options": [
      "Một dữ liệu nào đó được lưu trữ đi lưu trữ lại ở nhiều nơi trong cùng một CSDL, gây nên sự khác nhau về dữ liệu.",
      "Thông tin về cùng một đối tượng có thể khác nhau trên các tập tin khác nhau trong cùng một hệ thống thông tin.",
      "Là các tập tin được tạo bởi nhiều lập trình viên khác nhau nên có nhiều nội dung khác nhau về cùng một đối tượng.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 1,
    "explanation": "Dị thường (anomaly) là hiện tượng dữ liệu về cùng một đối tượng không đồng nhất giữa các nơi lưu trữ.",
    "tip": "Mẹo nhớ: Dị thường (anomaly) là hiện tượng dữ liệu về cùng một đối tượng không đồng nh..."
  },
  {
    "id": 3,
    "originalNum": 3,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 1,
    "question": "Hậu quả của việc dư thừa dữ liệu:",
    "image": null,
    "options": [
      "Kho lưu trữ và chi phí sản xuất lớn hơn.",
      "Sự không nhất quán của dữ liệu.",
      "Xuất hiện nhiều bản copy của cùng một dữ liệu sẽ không phù hợp lâu dài.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Dư thừa dữ liệu làm tốn bộ nhớ, tăng chi phí và gây không nhất quán dữ liệu về lâu dài.",
    "tip": "Mẹo nhớ: Dư thừa dữ liệu làm tốn bộ nhớ, tăng chi phí và gây không nhất quán dữ liệu v..."
  },
  {
    "id": 4,
    "originalNum": 4,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 1,
    "question": "Các thông tin của khách hàng đã có trong hệ thống khách hàng của một ngân hàng. Nay ngân hàng mở rộng thêm một số loại hình kinh doanh khác, phần mở rộng này không được tính đến trong hệ thống cũ vì vậy các thông tin của khách hàng trong hệ thống cũ không được cập nhật tự động sang hệ thống mới, nên hệ thống mới phải tự cập nhật mới. Tình huống trên làm dữ liệu trong hệ thống ngân hàng bị:",
    "image": null,
    "options": [
      "Dư thừa dữ liệu.",
      "Mất mát dữ liệu.",
      "Dữ liệu bị sai.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 0,
    "explanation": "Hệ thống mới phải tự nhập lại thông tin khách hàng đã có ở hệ thống cũ dẫn đến cùng thông tin bị lưu lặp lại (dư thừa).",
    "tip": "Mẹo nhớ: Hệ thống mới phải tự nhập lại thông tin khách hàng đã có ở hệ thống cũ dẫn đế..."
  },
  {
    "id": 5,
    "originalNum": 5,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 2,
    "question": "Các thông tin của khách hàng đã có trong hệ thống khách hàng của một ngân hàng. Nay ngân hàng mở rộng thêm một số loại hình kinh doanh khác, phần mở rộng này đã được tính đến trong hệ thống cũ vì vậy các thông tin của khách hàng trong hệ thống được cập nhật tự động sang hệ thống mới. Tình huống trên làm dữ liệu trong hệ thống ngân hàng?",
    "image": "/images/csdl-huong-doi-tuong/he_thong_khach_hang_ngan_hang.png",
    "options": [
      "(1) Nhất quán.",
      "(2) Không bị dư thừa.",
      "(3) Không phải cập nhật các thông tin mới của khách hàng trong hệ thống mới.",
      "(1) và (2)."
    ],
    "correctAnswer": 3,
    "explanation": "Tự động cập nhật đồng bộ giúp dữ liệu vừa nhất quán (1), vừa tránh trùng lặp dư thừa (2).",
    "tip": "Mẹo nhớ: Tự động cập nhật đồng bộ giúp dữ liệu vừa nhất quán (1), vừa tránh trùng lặp ..."
  },
  {
    "id": 6,
    "originalNum": 6,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 2,
    "question": "Ưu điểm của cách lưu trữ dữ liệu trong CSDL là:",
    "image": null,
    "options": [
      "Giảm thiểu sự trùng lặp thông tin đến mức thấp nhất, do đó đảm bảo tính nhất quán, tính toàn vẹn của dữ liệu.",
      "Chia sẻ thông tin cho một nhóm người dùng nhất định, tiết kiệm tài nguyên, dữ liệu được truy xuất theo một cách chung.",
      "Khả năng bảo vệ thông tin chỉ dùng cho ứng dụng quản lý CSDL.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 0,
    "explanation": "Mục tiêu cốt lõi của CSDL là chuẩn hóa để giảm thiểu trùng lặp, duy trì tính toàn vẹn và nhất quán.",
    "tip": "Mẹo nhớ: Mục tiêu cốt lõi của CSDL là chuẩn hóa để giảm thiểu trùng lặp, duy trì tính ..."
  },
  {
    "id": 7,
    "originalNum": 7,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 2,
    "question": "Các mức của một hệ cơ sở dữ liệu là:",
    "image": null,
    "options": [
      "Mức vật lý, mức quan niệm, mức khung nhìn.",
      "Mức vật lý, mức logic, mức người dùng.",
      "Mức logic mức quan niệm và mức khung nhìn.",
      "Mức vật lý, mức khung nhìn và mức người dùng."
    ],
    "correctAnswer": 0,
    "explanation": "Kiến trúc ANSI-SPARC 3 mức gồm: mức vật lý (trong), mức quan niệm (logic), và mức khung nhìn (ngoài).",
    "tip": "Mẹo nhớ: Kiến trúc ANSI-SPARC 3 mức gồm: mức vật lý (trong), mức quan niệm (logic), và..."
  },
  {
    "id": 8,
    "originalNum": 8,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 2,
    "question": "Mức khung nhìn trong kiến trúc cơ sở dữ liệu là mức có đặc điểm:",
    "image": null,
    "options": [
      "Là lớp của những người sử dụng, mức ngoài là khác nhau với mỗi người sử dụng.",
      "Mô tả những dữ liệu nào được lưu trữ trong CSDL và mối quan hệ giữa chúng.",
      "Mô tả dữ liệu được thực sự lưu trữ như thế nào trong CSDL.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 0,
    "explanation": "Mức khung nhìn (View/External) là mức hiển thị tùy chỉnh cho từng nhóm người dùng cuối.",
    "tip": "Mẹo nhớ: Mức khung nhìn (View/External) là mức hiển thị tùy chỉnh cho từng nhóm người ..."
  },
  {
    "id": 9,
    "originalNum": 9,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 3,
    "question": "Trong hướng đối tượng, tập hợp các thực thể hay các đối tượng có cùng đặc tính được gọi là:",
    "image": null,
    "options": [
      "Lớp.",
      "Đối tượng.",
      "Thực thể.",
      "Phương thức."
    ],
    "correctAnswer": 0,
    "explanation": "Lớp (Class) định nghĩa tập hợp các đối tượng có chung đặc tính (thuộc tính) và hành vi (phương thức).",
    "tip": "Mẹo nhớ: Lớp (Class) định nghĩa tập hợp các đối tượng có chung đặc tính (thuộc tính) v..."
  },
  {
    "id": 10,
    "originalNum": 10,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 3,
    "question": "Mức vật lý – Physical level, được hiểu là:",
    "image": null,
    "options": [
      "Mức ngoài của CSDL, gồm một số khung nhìn khác nhau của những người sử dụng đặt vào CSDL.",
      "Mô tả những dữ liệu nào được lưu trữ trong CSDL và có những mối quan hệ nào giữa chúng.",
      "Mức trong của CSDL, mô tả dữ liệu được thực sự lưu trữ như thế nào trong CSDL.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 2,
    "explanation": "Mức vật lý mô tả chi tiết cách thức dữ liệu thực sự được tổ chức, chỉ mục và lưu trên đĩa cứng.",
    "tip": "Mẹo nhớ: Mức vật lý mô tả chi tiết cách thức dữ liệu thực sự được tổ chức, chỉ mục và ..."
  },
  {
    "id": 11,
    "originalNum": 11,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 3,
    "question": "Mức thấp nhất mô tả dữ liệu được lưu trữ như thế nào là mức:",
    "image": null,
    "options": [
      "Mức vật lý.",
      "Mức quan niệm.",
      "Mức logic.",
      "Mức ngoài."
    ],
    "correctAnswer": 0,
    "explanation": "Mức vật lý là tầng thấp nhất sát với phần cứng lưu trữ.",
    "tip": "Mẹo nhớ: Mức vật lý là tầng thấp nhất sát với phần cứng lưu trữ."
  },
  {
    "id": 12,
    "originalNum": 12,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 3,
    "question": "Mức mà mô hình dữ liệu phản ánh thế giới thực để lưu trữ trong CSDL là mức nào:",
    "image": null,
    "options": [
      "Mức quan niệm.",
      "Mức người dùng.",
      "Mức vật lý.",
      "Mức vật lý và mức quan niệm."
    ],
    "correctAnswer": 0,
    "explanation": "Mức quan niệm (Conceptual level) là mức trừu tượng hóa thế giới thực thành các thực thể và mối quan hệ.",
    "tip": "Mẹo nhớ: Mức quan niệm (Conceptual level) là mức trừu tượng hóa thế giới thực thành cá..."
  },
  {
    "id": 13,
    "originalNum": 13,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 3,
    "question": "Hệ quản trị cơ sở dữ liệu là:",
    "image": null,
    "options": [
      "Một hệ thống các chương trình cho phép người sử dụng giao tiếp với CSDL.",
      "Một hệ thống các chương trình cho phép tổ chức cơ sở dữ liệu lưu trữ trên thiết bị ghi nhớ.",
      "Một hệ thống các chương trình cho chúng ta các thủ tục để sửa đổi cấu trúc CSDL, cập nhật và truy vấn trên các dữ liệu.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Hệ quản trị CSDL (DBMS) cung cấp phần mềm tổ chức lưu trữ, giao tiếp người dùng và các thủ tục DDL/DML/DCL.",
    "tip": "Mẹo nhớ: Hệ quản trị CSDL (DBMS) cung cấp phần mềm tổ chức lưu trữ, giao tiếp người dù..."
  },
  {
    "id": 14,
    "originalNum": 14,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 4,
    "question": "Hệ quản trị CSDL có các chức năng:",
    "image": null,
    "options": [
      "Hỗ trợ mô hình dữ liệu để tổ chức CSDL.",
      "Hỗ trợ một vài ngôn ngữ lập trình cao cấp cho phép người sử dụng định nghĩa cấu trúc dữ liệu, truy xuất dữ liệu.",
      "Quản lý giao dịch và điều khiển truy xuất.",
      "Có khả năng bảo vệ và phục hồi dữ liệu.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 4,
    "explanation": "DBMS đảm nhiệm toàn bộ: mô hình hóa, ngôn ngữ truy vấn, kiểm soát đồng thời/giao dịch và an toàn/phục hồi.",
    "tip": "Mẹo nhớ: DBMS đảm nhiệm toàn bộ: mô hình hóa, ngôn ngữ truy vấn, kiểm soát đồng thời/g..."
  },
  {
    "id": 15,
    "originalNum": 15,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 4,
    "question": "Mô hình thực thể liên kết có vai trò gì trong việc thiết kế CSDL:",
    "image": null,
    "options": [
      "Giảm bớt tính tự nhiên trong cuộc của con người và gần gũi hơn với ngôn ngữ máy.",
      "Không có vai trò gì.",
      "Định nghĩa các đối tượng được cài đặt vào CSDL.",
      "Định nghĩa các thực thể sẽ được cài đặt vào hệ thống."
    ],
    "correctAnswer": 0,
    "explanation": "Mô hình ER đóng vai trò cầu nối, chuyển đổi ngôn ngữ mô tả đời sống tự nhiên thành mô hình logic có cấu trúc.",
    "tip": "Mẹo nhớ: Mô hình ER đóng vai trò cầu nối, chuyển đổi ngôn ngữ mô tả đời sống tự nhiên ..."
  },
  {
    "id": 16,
    "originalNum": 16,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 4,
    "question": "Lược đồ của CSDL là gì:",
    "image": null,
    "options": [
      "Toàn bộ mô tả CSDL, tương ứng với ba mức của hệ CSDL có ba loại lược đồ.",
      "Toàn bộ dữ liệu được lưu trữ trong CSDL tại một thời điểm nhất định, có ba loại lược đồ.",
      "Toàn bộ thể hiện của CSDL mô tả cách nhìn dữ liệu khác nhau của những người sử dụng khác nhau.",
      "Toàn bộ mô tả về cách thức lưu trữ dữ liệu vào bảng hay đối tượng của CSDL."
    ],
    "correctAnswer": 0,
    "explanation": "Lược đồ (Schema) là toàn bộ bản thiết kế/mô tả cấu trúc CSDL ứng với 3 mức trừu tượng.",
    "tip": "Mẹo nhớ: Lược đồ (Schema) là toàn bộ bản thiết kế/mô tả cấu trúc CSDL ứng với 3 mức tr..."
  },
  {
    "id": 17,
    "originalNum": 17,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 4,
    "question": "Kiểu thực thể (Entity type) là:",
    "image": null,
    "options": [
      "Là khái niệm để chỉ một lớp các đối tượng có cùng đặc tính chung mà người ta muốn quản lý thông tin về nó.",
      "Là những cá thể của một đối tượng cụ thể trong thế giới thực.",
      "Là một tập hợp gồm các thực thể có tính chất giống nhau.",
      "Gồm các thực thể cùng được thể hiện bởi một tập các thuộc tính."
    ],
    "correctAnswer": 3,
    "explanation": "Kiểu thực thể (Entity Type) nhóm các thực thể có chung một tập các thuộc tính mô tả.",
    "tip": "Mẹo nhớ: Kiểu thực thể (Entity Type) nhóm các thực thể có chung một tập các thuộc tính..."
  },
  {
    "id": 18,
    "originalNum": 18,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 4,
    "question": "Trong các thuộc tính của thực thể, thế nào là thuộc tính phức hợp (composite attribute):",
    "image": null,
    "options": [
      "Thuộc tính có kiểu dữ liệu nguyên tố.",
      "Thuộc tính được định nghĩa bởi các thuộc tính khác.",
      "Thuộc tính có một giá trị cho một thực thể cụ thể.",
      "Thuộc tính có một tập hợp các giá trị cho cùng một thực thể.",
      "Thuộc tính mà giá trị của nó được suy diễn từ các thực thể liên quan.",
      "Thuộc tính phức tạp dùng đến khi không có thông tin về thuộc tính."
    ],
    "correctAnswer": 1,
    "explanation": "Thuộc tính phức hợp cấu thành từ nhiều thuộc tính thành phần nhỏ hơn (ví dụ: Họ tên = Họ + Tên).",
    "tip": "Mẹo nhớ: Thuộc tính phức hợp cấu thành từ nhiều thuộc tính thành phần nhỏ hơn (ví dụ: ..."
  },
  {
    "id": 19,
    "originalNum": 19,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 5,
    "question": "Thể hiện của CSDL là gì:",
    "image": null,
    "options": [
      "Toàn bộ mô tả CSDL, tương ứng với ba mức của hệ CSDL có nhiều loại thể hiện.",
      "Toàn bộ dữ liệu được lưu trữ trong CSDL tại một thời điểm nhất định, có nhiều thể hiện.",
      "Toàn bộ mô tả cách nhìn dữ liệu khác nhau của những người sử dụng khác nhau.",
      "Toàn bộ mô tả về cách thức lưu trữ dữ liệu vào bảng hay đối tượng của CSDL.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 1,
    "explanation": "Thể hiện (Instance/State) là toàn bộ dữ liệu cụ thể đang tồn tại trong CSDL tại một thời điểm.",
    "tip": "Mẹo nhớ: Thể hiện (Instance/State) là toàn bộ dữ liệu cụ thể đang tồn tại trong CSDL t..."
  },
  {
    "id": 20,
    "originalNum": 20,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 5,
    "question": "Thực thể (Entity) là:",
    "image": null,
    "options": [
      "Là khái niệm để chỉ một lớp các đối tượng có cùng đặc tính chung mà người ta muốn quản lý thông tin về nó.",
      "Là những cá thể của một đối tượng cụ thể trong thế giới thực.",
      "Là một tập hợp gồm các thực thể có tính chất giống nhau.",
      "Gồm các thực thể cùng được thể hiện bởi một tập các thuộc tính."
    ],
    "correctAnswer": 0,
    "explanation": "Trong ngữ cảnh tài liệu, câu này dùng chung định nghĩa với đối tượng/thực thể cần quản lý thông tin.",
    "tip": "Mẹo nhớ: Trong ngữ cảnh tài liệu, câu này dùng chung định nghĩa với đối tượng/thực thể..."
  },
  {
    "id": 21,
    "originalNum": 21,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 5,
    "question": "Tập thực thể (Entity set) là:",
    "image": null,
    "options": [
      "Là khái niệm để chỉ một lớp các đối tượng có cùng đặc tính chung mà người ta muốn quản lý thông tin về nó.",
      "Là những cá thể của một đối tượng cụ thể trong thế giới thực.",
      "Là một tập hợp gồm các thực thể có tính chất giống nhau.",
      "Gồm các thực thể cùng được thể hiện bởi một tập các thuộc tính."
    ],
    "correctAnswer": 2,
    "explanation": "Tập thực thể (Entity Set) là tập hợp chứa các thực thể có cùng tính chất.",
    "tip": "Mẹo nhớ: Tập thực thể (Entity Set) là tập hợp chứa các thực thể có cùng tính chất."
  },
  {
    "id": 22,
    "originalNum": 22,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 5,
    "question": "Theo ví dụ sau: (1)NHANVIEN(Tên, Tuổi, Lương), (2)(nv1(Hà, 25, 3tr), nv2(Hưng, 30,3,5tr)), (3)Ngày_sinh, (4)Công_ty. Kiểu thực thể là:",
    "image": null,
    "options": [
      "(1).",
      "(2).",
      "(3).",
      "(4)."
    ],
    "correctAnswer": 0,
    "explanation": "(1) NHANVIEN(Tên, Tuổi, Lương) biểu diễn lược đồ/kiểu thực thể.",
    "tip": "Mẹo nhớ: (1) NHANVIEN(Tên, Tuổi, Lương) biểu diễn lược đồ/kiểu thực thể."
  },
  {
    "id": 23,
    "originalNum": 23,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 5,
    "question": "Theo ví dụ sau: (1)NHANVIEN(Tên, Tuổi, Lương), (2)(nv1(Hà, 25, 3tr), nv2(Hưng, 30, 3,5tr)), (3)Ngày_sinh, (4)Công_ty. Thực thể là:",
    "image": null,
    "options": [
      "NHANVIEN.",
      "nv1 và nv2.",
      "Hưng và Hà.",
      "Công_ty"
    ],
    "correctAnswer": 1,
    "explanation": "nv1 và nv2 là hai đối tượng thể hiện cụ thể (thực thể).",
    "tip": "Mẹo nhớ: nv1 và nv2 là hai đối tượng thể hiện cụ thể (thực thể)."
  },
  {
    "id": 24,
    "originalNum": 24,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 6,
    "question": "Trong các thuộc tính của thực thể có thể lồng các thuộc tính nào vào nhau để biểu diễn một thuộc tính phức tạp (complex attribute):",
    "image": null,
    "options": [
      "Thuộc tính phức hợp và đa trị.",
      "Thuộc tính phức hợp và đơn trị.",
      "Thuộc tính phức hợp và đơn giản.",
      "Thuộc tính phức hợp và lưu trữ.",
      "Thuộc tính phức hợp và dẫn xuất"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính phức tạp (Complex attribute) được tạo thành khi lồng thuộc tính phức hợp và đa trị.",
    "tip": "Mẹo nhớ: Thuộc tính phức tạp (Complex attribute) được tạo thành khi lồng thuộc tính ph..."
  },
  {
    "id": 25,
    "originalNum": 25,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 6,
    "question": "Thuộc tính của thực thể sử dụng giá trị rỗng (null) khi:",
    "image": null,
    "options": [
      "Khi một thuộc tính không có giá trị đối với một thực thể.",
      "Dùng để chỉ ra giá trị của thuộc tính là chưa biết.",
      "Chỉ ra là không có thông tin, hoặc không biết được sự tồn tại của giá trị.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Giá trị NULL đại diện cho: không áp dụng, chưa biết, hoặc thiếu dữ liệu.",
    "tip": "Mẹo nhớ: Giá trị NULL đại diện cho: không áp dụng, chưa biết, hoặc thiếu dữ liệu."
  },
  {
    "id": 26,
    "originalNum": 26,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 6,
    "question": "Trong phân tích thiết kế hệ thống thường phân ra làm 3 loại thuộc tính của thực thể, đó là:",
    "image": null,
    "options": [
      "Thuộc tính khóa, thuộc tính mô tả, thuộc tính kết nối.",
      "Thuộc tính định danh, thuộc tính lưu trữ, thuộc tính quan hệ.",
      "Thuộc tính khóa, thuộc tính định danh, thuộc tính kết nối.",
      "Thuộc tính định danh, thuộc tính mô tả, thuộc tính quan hệ."
    ],
    "correctAnswer": 0,
    "explanation": "3 nhóm thuộc tính cơ bản trong thiết kế ER: khóa (nhận diện), mô tả (đặc tính), kết nối (liên kết).",
    "tip": "Mẹo nhớ: 3 nhóm thuộc tính cơ bản trong thiết kế ER: khóa (nhận diện), mô tả (đặc tính..."
  },
  {
    "id": 27,
    "originalNum": 27,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 6,
    "question": "Thuộc tính định danh trong mô hình thực thể liên kết được hiểu là:",
    "image": null,
    "options": [
      "Thuộc tính khoá.",
      "Thuộc tính có một giá trị.",
      "Thuộc tính không nhập giá trị.",
      "Thuộc tính đặt tên."
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính định danh đóng vai trò là thuộc tính khóa duy nhất.",
    "tip": "Mẹo nhớ: Thuộc tính định danh đóng vai trò là thuộc tính khóa duy nhất."
  },
  {
    "id": 28,
    "originalNum": 28,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 6,
    "question": "Cho thực thể PHIEUTHU(so_phieu, tên_khách, dia_chi_khach, ngay_lap, ma_hang, ten_hang, so_luong,don_gia). Thuộc tính nào là định danh?",
    "image": null,
    "options": [
      "so_phieu.",
      "ngay_lap.",
      "ma_hang.",
      "Không có đáp án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "so_phieu là giá trị phân biệt duy nhất từng hóa đơn/phiếu thu.",
    "tip": "Mẹo nhớ: so_phieu là giá trị phân biệt duy nhất từng hóa đơn/phiếu thu."
  },
  {
    "id": 29,
    "originalNum": 29,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Thuộc tính khóa là thuộc tính mà các giá trị của nó nhận dạng một thực thể một cách duy nhất trong một kiểu thực thể. Vậy thuộc tính này gồm:",
    "image": null,
    "options": [
      "Một thuộc tính duy nhất.",
      "Một tập tối thiểu các thuộc tính.",
      "Ít nhất là một thuộc tính.",
      "Tất cả các ý trên đều đúng."
    ],
    "correctAnswer": 2,
    "explanation": "Khóa có thể là khóa đơn (1 thuộc tính) hoặc khóa ghép (tập nhiều thuộc tính), nên có ít nhất 1 thuộc tính.",
    "tip": "Mẹo nhớ: Khóa có thể là khóa đơn (1 thuộc tính) hoặc khóa ghép (tập nhiều thuộc tính),..."
  },
  {
    "id": 30,
    "originalNum": 30,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Phương thức được hiểu là:",
    "image": null,
    "options": [
      "Những tác động của lớp và đối tượng vào hệ thống.",
      "Hình thức mà lớp đó đối xử với hệ thống.",
      "Là những chương trình con của hệ thống.",
      "Là các đoạn ‘ʼcodeʼʼ của chương trình."
    ],
    "correctAnswer": 0,
    "explanation": "Phương thức là hành vi, hàm xử lý các tác động giữa đối tượng và hệ thống.",
    "tip": "Mẹo nhớ: Phương thức là hành vi, hàm xử lý các tác động giữa đối tượng và hệ thống."
  },
  {
    "id": 31,
    "originalNum": 31,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Giả sử ta có kiểu thực thể SV(MSV, hoten, ngaysinh,gioitinh) và ta có thông tin: msv=ʼ01ʼ, ngaysinh={1/5/1980}, gioitinh=nam. Thông tin chi tiết bên được hiểu là gì?",
    "image": null,
    "options": [
      "Một cá thể của kiểu thực thể SV.",
      "Một tập thực thể của kiểu thực thể SV.",
      "Một bản ghi trong bảng SV.",
      "Tất cả các ý trên đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Bộ giá trị cụ thể của một sinh viên là một cá thể (instance) của SV.",
    "tip": "Mẹo nhớ: Bộ giá trị cụ thể của một sinh viên là một cá thể (instance) của SV."
  },
  {
    "id": 32,
    "originalNum": 32,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Trong lược đồ ER, hình e-líp cạnh đôi ký hiệu cho loại thuộc tính nào:",
    "image": null,
    "options": [
      "Thuộc tính đa trị.",
      "Thuộc tính phức hợp.",
      "Thuộc tính dẫn xuất.",
      "Không biểu diễn thuộc tính."
    ],
    "correctAnswer": 0,
    "explanation": "Ký hiệu chuẩn Chen ER: elip nét đôi đại diện cho thuộc tính đa trị.",
    "tip": "Mẹo nhớ: Ký hiệu chuẩn Chen ER: elip nét đôi đại diện cho thuộc tính đa trị."
  },
  {
    "id": 33,
    "originalNum": 33,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Tính đóng gói được hiểu là:",
    "image": null,
    "options": [
      "Code và dữ liệu được gói với nhau trong cùng một lớp.",
      "Các đối tượng được gói với nhau trong cùng một lớp.",
      "Toàn bộ chương trình tạo thành một gói thống nhất.",
      "Code và dữ liệu tạo thành một khối thống nhất. Nếu dùng dữ liệu thì phải sử dụng code và ngược lại."
    ],
    "correctAnswer": 0,
    "explanation": "Tính đóng gói (Encapsulation) gói cả thuộc tính (dữ liệu) và phương thức (code xử lý) vào một lớp.",
    "tip": "Mẹo nhớ: Tính đóng gói (Encapsulation) gói cả thuộc tính (dữ liệu) và phương thức (cod..."
  },
  {
    "id": 34,
    "originalNum": 34,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 7,
    "question": "Tính kế thừa được hiểu là:",
    "image": null,
    "options": [
      "Code và dữ liệu kế thừa nhau từ lớp cũ sang lớp mới.",
      "Có thể kế thừa code và dữ liệu từ lớp cũ sang lớp mới.",
      "Có thể kế thừa phương thức từ lớp cũ sang lớp mới.",
      "Có thể kế thừa dữ liệu từ lớp cũ sang lớp mới."
    ],
    "correctAnswer": 1,
    "explanation": "Kế thừa cho phép lớp con tái sử dụng và mở rộng dữ liệu lẫn code từ lớp cha.",
    "tip": "Mẹo nhớ: Kế thừa cho phép lớp con tái sử dụng và mở rộng dữ liệu lẫn code từ lớp cha."
  },
  {
    "id": 35,
    "originalNum": 35,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 8,
    "question": "Với phiếu giao hàng trên. Lớp Hàng gồm những thuộc tính nào?",
    "image": "/images/csdl-huong-doi-tuong/phieu_giao_hang.png",
    "options": [
      "HANG(mã_hàng, tên_hàng, đơn_vị, đơn_giá, số_lượng).",
      "HANG(mã_hàng, tên_hàng, đơn_vị).",
      "HANG(mã_hàng, tên_hàng, đơn_vị, đơn_giá, số_lượng, thành_tiền).",
      "Không có đáp án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Bỏ qua thành_tiền vì là thuộc tính suy diễn từ số_lượng * đơn_giá.",
    "tip": "Mẹo nhớ: Bỏ qua thành_tiền vì là thuộc tính suy diễn từ số_lượng * đơn_giá."
  },
  {
    "id": 36,
    "originalNum": 36,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 8,
    "question": "Với phiếu giao hàng trên. Lớp Phiếu_giao_hàng gồm các thuộc tính:",
    "image": "/images/csdl-huong-doi-tuong/phieu_giao_hang.png",
    "options": [
      "Không có đáp án đúng.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá, thành_tiền.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá, địa_chỉ_khách, thành_tiền."
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính của phiếu giao hàng đúng quy chuẩn chỉ gồm thông tin chung của phiếu, các phương án B, C, D đều bị gộp sai thuộc tính hàng hóa.",
    "tip": "Mẹo nhớ: Thuộc tính của phiếu giao hàng đúng quy chuẩn chỉ gồm thông tin chung của phi..."
  },
  {
    "id": 37,
    "originalNum": 37,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 9,
    "question": "Nếu lớp Cây_ăn_quả và lớp Cây_bóng_mát gộp thành một lớp mới lấy tên là Cây. Lớp Cây có đầy đủ các tính chất cũng như thuộc tính của 2 lớp trên. Lớp Cây đã sử dụng tính chất:",
    "image": null,
    "options": [
      "Tổng quát hoá.",
      "Chuyên biệt hóa.",
      "Kế thừa và tổng quát hoá.",
      "Kế thừa và chuyên biệt hóa",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trừu tượng hóa từ các lớp cụ thể lên lớp cha chung là quá trình tổng quát hóa (Generalization).",
    "tip": "Mẹo nhớ: Trừu tượng hóa từ các lớp cụ thể lên lớp cha chung là quá trình tổng quát hóa..."
  },
  {
    "id": 38,
    "originalNum": 38,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 9,
    "question": "Nếu lớp Cây được tạo thành từ các phương thức của lớp cây_ăn_quả và lớp Cây_bóng_mát thì Lớp Cây đã sử dụng tính chất của hướng đối tượng là:",
    "image": null,
    "options": [
      "Kế thừa.",
      "Tổng quát hoá.",
      "Nâng cấp.",
      "Đa hình."
    ],
    "correctAnswer": 0,
    "explanation": "Tái sử dụng phương thức từ các lớp tạo nên lớp mới là tính kế thừa.",
    "tip": "Mẹo nhớ: Tái sử dụng phương thức từ các lớp tạo nên lớp mới là tính kế thừa."
  },
  {
    "id": 39,
    "originalNum": 39,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 10,
    "question": "Tính đóng gói được hiểu là:",
    "image": null,
    "options": [
      "Thuộc tính và phương thức luôn đi kèm với nhau.",
      "Đi với thuộc tính nào thì phải có phương thức đấy.",
      "Phương thức có thể không phụ thuộc vào thuộc tính.",
      "Thuộc tính phải nêu rõ thuộc tính đó thuộc kiểu giữ liệu gì."
    ],
    "correctAnswer": 0,
    "explanation": "Đóng gói quy định dữ liệu và các thao tác trên dữ liệu phải gắn liền nhau trong một đơn vị lớp.",
    "tip": "Mẹo nhớ: Đóng gói quy định dữ liệu và các thao tác trên dữ liệu phải gắn liền nhau tro..."
  },
  {
    "id": 40,
    "originalNum": 40,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 10,
    "question": "Trong lược đồ ER, phát biểu không đúng về thực thể mạnh là:",
    "image": null,
    "options": [
      "Tồn tại độc lập với các kiểu thực thể khác.",
      "Có một định danh duy nhất.",
      "Là chủ sở hữu nếu có một kiểu thực thể yếu khác dựa vào nó.",
      "Thể hiện trên sơ đồ bằng hình chữ nhật cạnh đôi."
    ],
    "correctAnswer": 3,
    "explanation": "Hình chữ nhật nét đôi biểu diễn thực thể yếu; thực thể mạnh dùng nét đơn.",
    "tip": "Mẹo nhớ: Hình chữ nhật nét đôi biểu diễn thực thể yếu; thực thể mạnh dùng nét đơn."
  },
  {
    "id": 41,
    "originalNum": 41,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 10,
    "question": "Trong lược đồ ER, phát biểu không đúng về thực thể yếu:",
    "image": null,
    "options": [
      "Tồn tại độc lập với các kiểu thực thể khác.",
      "Có một định danh duy nhất.",
      "Là chủ sở hữu nếu có một kiểu thực thể khác dựa vào nó.",
      "Thể hiện trên sơ đồ bằng hình chữ nhật cạnh đơn.",
      "Tất cả các ý trên"
    ],
    "correctAnswer": 4,
    "explanation": "Thực thể yếu không độc lập, không có khóa đầy đủ và dùng nét đôi, nên A, B, C, D đều không đúng về nó.",
    "tip": "Mẹo nhớ: Thực thể yếu không độc lập, không có khóa đầy đủ và dùng nét đôi, nên A, B, C..."
  },
  {
    "id": 42,
    "originalNum": 42,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 10,
    "question": "Trong lược đồ ER, phát biểu nào đúng về thực thể yếu:",
    "image": null,
    "options": [
      "Không thể tồn tại độc lập (1).",
      "Không có định danh cho bản thân (2).",
      "Thể hiện trên sơ đồ bằng hình chữ nhật cạnh đơn (3).",
      "(1) và (2).",
      "(2) và (3)."
    ],
    "correctAnswer": 3,
    "explanation": "Thực thể yếu không thể tồn tại độc lập và không tự có khóa chính xác định danh riêng.",
    "tip": "Mẹo nhớ: Thực thể yếu không thể tồn tại độc lập và không tự có khóa chính xác định dan..."
  },
  {
    "id": 43,
    "originalNum": 43,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 10,
    "question": "Mô hình dữ liệu là:",
    "image": null,
    "options": [
      "Là cách thức trong đó dữ liệu được lưu trữ tổ chức như một cấu trúc định sẵn với mục đích truy cập nhanh và hiệu quả trong quản lý.",
      "Là cách thức trong đó dữ liệu được mô tả dưới dạng bảng với các cấu trúc bảng, bộ, khóa, trường nhằm mục đích quản lý dữ liệu phục vụ truy cập nhanh.",
      "Là cách thức trong đó dữ liệu được mô tả dưới dạng các lớp dữ liệu với các khái niệm thuộc tính, phương thức, nhằm mục đích quản lý dữ liệu dưới dạng đối tượng.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Định nghĩa tổng quát mô hình dữ liệu là cấu trúc quy định cách tổ chức, lưu trữ và thao tác dữ liệu.",
    "tip": "Mẹo nhớ: Định nghĩa tổng quát mô hình dữ liệu là cấu trúc quy định cách tổ chức, lưu t..."
  },
  {
    "id": 44,
    "originalNum": 44,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 11,
    "question": "Trong tuyên ngôn thứ nhất về hệ quản trị CSDL hướng đối tượng, tác giả đưa ra số lượng đặc trưng của hệ quản trị CSDL hướng đối tượng buộc phải có:",
    "image": null,
    "options": [
      "13.",
      "14.",
      "15.",
      "16."
    ],
    "correctAnswer": 0,
    "explanation": "Bản tuyên ngôn Atkinson (1989) nêu ra đúng 13 tiêu chí bắt buộc cho ODBMS.",
    "tip": "Mẹo nhớ: Bản tuyên ngôn Atkinson (1989) nêu ra đúng 13 tiêu chí bắt buộc cho ODBMS."
  },
  {
    "id": 45,
    "originalNum": 45,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 11,
    "question": "Trong tiêu chuẩn ODMG hỗ trợ bộ sưu tập các đối tượng, gồm:",
    "image": null,
    "options": [
      "3 loại.",
      "4 loại.",
      "5 loại.",
      "6 loại."
    ],
    "correctAnswer": 2,
    "explanation": "5 loại cấu trúc bộ sưu tập (Collection) của ODMG: Set, Bag, List, Array, Dictionary.",
    "tip": "Mẹo nhớ: 5 loại cấu trúc bộ sưu tập (Collection) của ODMG: Set, Bag, List, Array, Dict..."
  },
  {
    "id": 46,
    "originalNum": 46,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 11,
    "question": "Trong tuyên ngôn thế hệ thứ 3 của OODB ra đời vào năm:",
    "image": null,
    "options": [
      "1989",
      "1990",
      "1993",
      "1995"
    ],
    "correctAnswer": 3,
    "explanation": "Chuẩn ODMG 1.2/Tuyên ngôn OODB thế hệ 3 được hoàn thiện năm 1995.",
    "tip": "Mẹo nhớ: Chuẩn ODMG 1.2/Tuyên ngôn OODB thế hệ 3 được hoàn thiện năm 1995."
  },
  {
    "id": 47,
    "originalNum": 47,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 11,
    "question": "Thành phần chính trong ODMG 3.0 là:",
    "image": null,
    "options": [
      "Mô hình đối tượng.",
      "Ngôn ngữ định nghĩa đối tượng.",
      "Ngôn ngữ truy vấn đối tượng.",
      "Liên kết ngôn ngữ.",
      "Tất cả phương án đều đúng."
    ],
    "correctAnswer": 4,
    "explanation": "ODMG 3.0 bao gồm: Object Model, ODL, OQL và Language Bindings (C++, Java, Smalltalk).",
    "tip": "Mẹo nhớ: ODMG 3.0 bao gồm: Object Model, ODL, OQL và Language Bindings (C++, Java, Sma..."
  },
  {
    "id": 48,
    "originalNum": 48,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 11,
    "question": "So sánh sự tương ứng mô hình dữ liệu quan hệ với mô hình hướng đối tượng Class tương đương với:",
    "image": "/images/csdl-huong-doi-tuong/so_sanh_quan_he_huong_doi_tuong.png",
    "options": [
      "Relation.",
      "Tuple.",
      "Column.",
      "Store Procedure."
    ],
    "correctAnswer": 0,
    "explanation": "Lớp (Class) trong hướng đối tượng tương ứng với Quan hệ/Bảng (Relation) trong mô hình quan hệ.",
    "tip": "Mẹo nhớ: Lớp (Class) trong hướng đối tượng tương ứng với Quan hệ/Bảng (Relation) trong..."
  },
  {
    "id": 49,
    "originalNum": 49,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 12,
    "question": "So sánh sự tương ứng mô hình dữ liệu quan hệ với mô hình hướng đối tượng ObjectInstance tương đương với:",
    "image": "/images/csdl-huong-doi-tuong/so_sanh_quan_he_huong_doi_tuong.png",
    "options": [
      "Relation.",
      "Tuple.",
      "Column.",
      "Store Procedure."
    ],
    "correctAnswer": 1,
    "explanation": "Đối tượng cụ thể (Object Instance) tương ứng với Bản ghi/Bộ (Tuple).",
    "tip": "Mẹo nhớ: Đối tượng cụ thể (Object Instance) tương ứng với Bản ghi/Bộ (Tuple)."
  },
  {
    "id": 50,
    "originalNum": 50,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 13,
    "question": "So sánh sự tương ứng mô hình dữ liệu quan hệ với mô hình hướng đối tượng Attributes tương đương với:",
    "image": "/images/csdl-huong-doi-tuong/so_sanh_quan_he_huong_doi_tuong.png",
    "options": [
      "Relation.",
      "Tuple.",
      "Column.",
      "Store Procedure."
    ],
    "correctAnswer": 2,
    "explanation": "Thuộc tính (Attribute) tương ứng với Cột/Trường (Column).",
    "tip": "Mẹo nhớ: Thuộc tính (Attribute) tương ứng với Cột/Trường (Column)."
  },
  {
    "id": 51,
    "originalNum": 51,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 14,
    "question": "Có hai hướng phát triển thành CSDL hướng đối tượng đó là:",
    "image": null,
    "options": [
      "Mở rộng ngôn ngữ lập trình sang CSDL hướng đối tượng và mở rộng mô hình quan hệ sang CSDL hướng đối tượng.",
      "Mở rộng ngôn ngữ lập trình sang CSDL hướng đối tượng và mở rộng mô hình mạng sang CSDL hướng đối tượng.",
      "Mở rộng ngôn ngữ lập trình sang CSDL hướng đối tượng và mở rộng mô hình kiến trúc dữ liệu sang CSDL hướng đối tượng.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Hai hướng phát triển OODB: mở rộng OOPL thêm tính bền vững, hoặc mở rộng RDBMS thêm các đặc tính đối tượng.",
    "tip": "Mẹo nhớ: Hai hướng phát triển OODB: mở rộng OOPL thêm tính bền vững, hoặc mở rộng RDBM..."
  },
  {
    "id": 52,
    "originalNum": 52,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 14,
    "question": "Gemtone là một OODB được mở rộng theo hướng phát triển:",
    "image": null,
    "options": [
      "Ngôn ngữ lập trình.",
      "Mô hình quan hệ.",
      "Mô hình mạng.",
      "Mô hình kiến trúc mạng."
    ],
    "correctAnswer": 0,
    "explanation": "GemStone được phát triển trực tiếp bằng cách mở rộng ngôn ngữ Smalltalk.",
    "tip": "Mẹo nhớ: GemStone được phát triển trực tiếp bằng cách mở rộng ngôn ngữ Smalltalk."
  },
  {
    "id": 53,
    "originalNum": 53,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 15,
    "question": "INGRES là một OODB được mở rộng theo hướng phát triển từ:",
    "image": null,
    "options": [
      "Ngôn ngữ lập trình.",
      "Mô hình quan hệ.",
      "Mô hình mạng.",
      "Mô hình kiến trúc mạng."
    ],
    "correctAnswer": 1,
    "explanation": "INGRES là hệ quản trị cơ sở dữ liệu quan hệ được mở rộng tính năng đối tượng.",
    "tip": "Mẹo nhớ: INGRES là hệ quản trị cơ sở dữ liệu quan hệ được mở rộng tính năng đối tượng."
  },
  {
    "id": 54,
    "originalNum": 54,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 15,
    "question": "ODL là ngôn ngữ đặc tả đối tượng phổ biến, có đặc điểm:",
    "image": null,
    "options": [
      "Hỗ trợ tính khả chuyển của lược đồ CSDL (1).",
      "Hỗ trợ mọi cấu trúc ngữ nghĩa của mô hình đối tượng không cần theo chuẩn ODMG (2).",
      "Dùng để định nghĩa lược đồ lớp, các hoạt động và các trạng thái của tập các đối tượng trong CSDL (3).",
      "Dùng để xây dựng mô hình lớp, hành vi của đối tượng và duy trì tính toàn vẹn của CSDL (4).",
      "(1) và (2).",
      "(1) và (3).",
      "(1) và (4)"
    ],
    "correctAnswer": 5,
    "explanation": "ODL đảm bảo tính chuyển đổi lược đồ (1) và định nghĩa cấu trúc/hành vi của lớp trong CSDL (3).",
    "tip": "Mẹo nhớ: ODL đảm bảo tính chuyển đổi lược đồ (1) và định nghĩa cấu trúc/hành vi của lớ..."
  },
  {
    "id": 55,
    "originalNum": 55,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 15,
    "question": "Trong ngôn ngữ định nghĩa đối tượng (ODL), từ khóa mô tả tên chung của các cá thể trong lớp đối tượng là:",
    "image": null,
    "options": [
      "extent + Tên.",
      "extends + Tên.",
      "exception + Tên.",
      "explicit + Tên."
    ],
    "correctAnswer": 0,
    "explanation": "extent <tên> khai báo tập hợp toàn bộ các đối tượng thể hiện của một lớp.",
    "tip": "Mẹo nhớ: extent <tên> khai báo tập hợp toàn bộ các đối tượng thể hiện của một lớp."
  },
  {
    "id": 56,
    "originalNum": 56,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 15,
    "question": "OQL là ngôn ngữ truy vấn CSDL hướng đối tượng đã được đề xuất trong:",
    "image": null,
    "options": [
      "ODMG-93.",
      "ODMG-95.",
      "ODMG-92.",
      "ODMG-99."
    ],
    "correctAnswer": 0,
    "explanation": "Chuẩn OQL lần đầu được định nghĩa trong phiên bản ODMG-93.",
    "tip": "Mẹo nhớ: Chuẩn OQL lần đầu được định nghĩa trong phiên bản ODMG-93."
  },
  {
    "id": 57,
    "originalNum": 57,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 15,
    "question": "OQL là ngôn ngữ truy vấn CSDL hướng đối tượng dựa trên:",
    "image": null,
    "options": [
      "Mô hình đối tượng ODMG và SQL-92.",
      "Mô hình đối tượng OM và chuẩn ODMG-93.",
      "Mô hình lớp và ngôn ngữ truy vấn SQL.",
      "Mô hình ORM và ngôn ngữ truy vấn hướng đối tượng."
    ],
    "correctAnswer": 0,
    "explanation": "OQL được thiết kế dựa trên mô hình đối tượng ODMG và kế thừa cú pháp chuẩn của SQL-92.",
    "tip": "Mẹo nhớ: OQL được thiết kế dựa trên mô hình đối tượng ODMG và kế thừa cú pháp chuẩn củ..."
  },
  {
    "id": 58,
    "originalNum": 58,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 16,
    "question": "Mô hình EER là mô hình có khái niệm:",
    "image": null,
    "options": [
      "Tất cả khái niệm của mô hình ER.",
      "Lớp con và lớp cha.",
      "Tổng quát hóa và chuyên biệt hóa.",
      "Của hướng đối tượng như: tính kế thừa.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 4,
    "explanation": "Mô hình EER kế thừa toàn bộ ER và bổ sung chuyên biệt hóa, tổng quát hóa, kế thừa lớp.",
    "tip": "Mẹo nhớ: Mô hình EER kế thừa toàn bộ ER và bổ sung chuyên biệt hóa, tổng quát hóa, kế ..."
  },
  {
    "id": 59,
    "originalNum": 59,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 16,
    "question": "Mô hình ER là mô hình có khái niệm:",
    "image": null,
    "options": [
      "Tất cả khái niệm của mô hình EER.",
      "Tổng quát hóa và chuyên biệt hóa.",
      "Thuộc tính và thực thể.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 2,
    "explanation": "ER truyền thống chỉ tập trung vào thực thể và thuộc tính.",
    "tip": "Mẹo nhớ: ER truyền thống chỉ tập trung vào thực thể và thuộc tính."
  },
  {
    "id": 60,
    "originalNum": 60,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 16,
    "question": "Trong mô hình EER, khái niệm chuyên biệt hóa nghĩa là:",
    "image": null,
    "options": [
      "Quá trình định nghĩa một hoặc nhiều kiểu thực thể con của một kiểu thực thể cha và xác định các mối quan hệ cha con.",
      "Quá trình định nghĩa một kiểu thực thể chung từ một tập các kiểu thực thể chuyên biệt.",
      "Quá trình xác định một tập hợp lớp con của kiểu thực thể.",
      "Quá trình xác định một thể hiện của kiểu thực thể cha có thể đồng thời là thể hiện của nhiều hơn một kiểu thực thể con hay không."
    ],
    "correctAnswer": 0,
    "explanation": "Chuyên biệt hóa (Specialization) là tách một kiểu thực thể cha thành các kiểu thực thể con đặc thù.",
    "tip": "Mẹo nhớ: Chuyên biệt hóa (Specialization) là tách một kiểu thực thể cha thành các kiểu..."
  },
  {
    "id": 61,
    "originalNum": 61,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 16,
    "question": "Trong mô hình EER, khái niệm tổng quát hóa nghĩa là:",
    "image": null,
    "options": [
      "Quá trình định nghĩa một hoặc nhiều kiểu thực thể con của một kiểu thực thể cha và xác định các mối quan hệ cha con.",
      "Quá trình định nghĩa một kiểu thực thể chung từ một tập các kiểu thực thể chuyên biệt.",
      "Quá trình xác định một tập hợp lớp con của kiểu thực thể.",
      "Quá trình xác định một thể hiện của kiểu thực thể cha có thể đồng thời là thể hiện của nhiều hơn một kiểu thực thể con hay không."
    ],
    "correctAnswer": 1,
    "explanation": "Tổng quát hóa (Generalization) là gom các thực thể con có nét chung thành thực thể cha.",
    "tip": "Mẹo nhớ: Tổng quát hóa (Generalization) là gom các thực thể con có nét chung thành thự..."
  },
  {
    "id": 62,
    "originalNum": 62,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 16,
    "question": "Trong mô hình EER, quá trình tổng quát hóa dùng cách thiết kế:",
    "image": null,
    "options": [
      "TOP-DOWN.",
      "BOTTOM-UP.",
      "INSIDE-OUT.",
      "OUTSIDE-IN."
    ],
    "correctAnswer": 1,
    "explanation": "Đi từ các lớp con cụ thể lên lớp cha chung là phương pháp thiết kế từ dưới lên (Bottom-Up).",
    "tip": "Mẹo nhớ: Đi từ các lớp con cụ thể lên lớp cha chung là phương pháp thiết kế từ dưới lê..."
  },
  {
    "id": 63,
    "originalNum": 63,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Trong mô hình EER, quá trình chuyên biệt hóa dùng cách thiết kế:",
    "image": null,
    "options": [
      "TOP-DOWN.",
      "BOTTOM-UP.",
      "INSIDE-OUT.",
      "OUTSIDE-IN."
    ],
    "correctAnswer": 0,
    "explanation": "Đi từ lớp cha tổng quát chia nhỏ thành các lớp con là phương pháp từ trên xuống (Top-Down).",
    "tip": "Mẹo nhớ: Đi từ lớp cha tổng quát chia nhỏ thành các lớp con là phương pháp từ trên xuố..."
  },
  {
    "id": 64,
    "originalNum": 64,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Trong mô hình thực thể liên kết (ER) để biểu diễn một thuộc tính dẫn xuất ta dùng ký hiệu:",
    "image": null,
    "options": [
      "Hình e-líp cạnh nét đơn.",
      "Hình e-líp cạnh nét đôi.",
      "Hình e-líp cạnh nét rời.",
      "Không có thuộc tính này."
    ],
    "correctAnswer": 2,
    "explanation": "Thuộc tính dẫn xuất (Derived) được vẽ bằng hình elip nét đứt/rời.",
    "tip": "Mẹo nhớ: Thuộc tính dẫn xuất (Derived) được vẽ bằng hình elip nét đứt/rời."
  },
  {
    "id": 65,
    "originalNum": 65,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Trong mô hình thực thể liên kết (ER) để biểu diễn một thuộc tính đa trị ta sử dụng:",
    "image": null,
    "options": [
      "Hình e-líp cạnh nét đơn.",
      "Hình e-líp cạnh nét đôi.",
      "Hình e-líp cạnh nét rời.",
      "Hình e-líp có đánh dấu."
    ],
    "correctAnswer": 1,
    "explanation": "Thuộc tính đa trị (Multivalued) được biểu diễn bằng hình elip viền đôi.",
    "tip": "Mẹo nhớ: Thuộc tính đa trị (Multivalued) được biểu diễn bằng hình elip viền đôi."
  },
  {
    "id": 66,
    "originalNum": 66,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Chọn phương án ứng với thuộc tính đa trị:",
    "image": null,
    "options": [
      "Giới tính",
      "Bằng cấp",
      "Trình độ",
      "Họ và tên"
    ],
    "correctAnswer": 1,
    "explanation": "Một người có thể có nhiều bằng cấp khác nhau nên bằng cấp là đa trị.",
    "tip": "Mẹo nhớ: Một người có thể có nhiều bằng cấp khác nhau nên bằng cấp là đa trị."
  },
  {
    "id": 67,
    "originalNum": 67,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Chọn phương án ứng với thuộc tính phức hợp:",
    "image": null,
    "options": [
      "Giới tính",
      "Bằng cấp",
      "Trình độ",
      "Họ và tên"
    ],
    "correctAnswer": 3,
    "explanation": "Họ và tên tách được thành Họ, Đệm, Tên nên là thuộc tính phức hợp.",
    "tip": "Mẹo nhớ: Họ và tên tách được thành Họ, Đệm, Tên nên là thuộc tính phức hợp."
  },
  {
    "id": 68,
    "originalNum": 68,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 17,
    "question": "Mỗi một thực thể chuyển thành một quan hệ. Là một bước trong việc chuyển đổi:",
    "image": null,
    "options": [
      "Mô hình thực tế sang mô hình thực thể.",
      "Mô hình thực thể sang mô hình hướng đối tượng.",
      "Mô hình quan hệ sang mô hình hướng đối tượng.",
      "Mô hình thực thể sang mô hình quan hệ."
    ],
    "correctAnswer": 3,
    "explanation": "Đây là bước ánh xạ cơ bản 1:1 từ thực thể trong lược đồ ER thành bảng/quan hệ trong CSDL quan hệ.",
    "tip": "Mẹo nhớ: Đây là bước ánh xạ cơ bản 1:1 từ thực thể trong lược đồ ER thành bảng/quan hệ..."
  },
  {
    "id": 69,
    "originalNum": 69,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 18,
    "question": "Khi chuyển đổi mô hình ER sang mô hình quan hệ, ta thực hiện. Chọn đáp án đúng nhất:",
    "image": null,
    "options": [
      "Với mỗi thực thể E trong lược đồ ER chuyển thành một quan hệ R chứa mọi thuộc tính của E.",
      "Với mỗi thực thể E trong lược đồ ER chuyển thành một quan hệ R chứa mọi thuộc tính của E và các thuộc tính trong mối quan hệ liên quan đến thực thể E đó.",
      "Với mỗi thực thể E trong lược đồ ER chuyển thành một quan hệ R nhưng chỉ lấy thuộc tính định danh và đa trị của thực thể E đó.",
      "Với mỗi thực thể E trong lược đồ ER chuyển thành một quan hệ R chứa mọi thuộc tính của E và thuộc tính định danh của quan hệ liên quan đến thực thể đó."
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi thực thể mạnh tạo thành một quan hệ chứa các thuộc tính đơn của nó.",
    "tip": "Mẹo nhớ: Mỗi thực thể mạnh tạo thành một quan hệ chứa các thuộc tính đơn của nó."
  },
  {
    "id": 70,
    "originalNum": 70,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 18,
    "question": "Trong chuyển đổi mô hình ER sang mô hình quan hệ, ta thực hiện. Chọn đáp án đúng nhất:",
    "image": null,
    "options": [
      "Với mỗi kiểu thực thể E trong lược đồ ER tạo ra một quan hệ R chứa mọi thuộc tính đơn của E. Với các thuộc tính phức hợp, chỉ lấy các thuộc tính thành phần đơn của nó. Chọn một trong các thuộc tính khóa của E làm khóa chính cho R.",
      "Thuộc tính định danh của các thực thể E trong ER được chuyển thành thuộc tính khóa trong quan hệ R.",
      "Thuộc tính phức hợp trong E không được đưa vào quan hệ R.",
      "Với mỗi kiểu liên kết hai ngôi R kiểu 1: N, hãy xác định quan hệ S biểu diễn kiểu thực thể tham gia ở phía N của kiểu liên kết. Đưa khóa chính của quan hệ T biểu diễn kiểu thực thể tham gia vào R ở phía 1 vào làm khóa ngoài trong S."
    ],
    "correctAnswer": 1,
    "explanation": "Khóa chính/định danh của thực thể ER chuyển đổi thành khóa chính (Primary Key) của bảng quan hệ.",
    "tip": "Mẹo nhớ: Khóa chính/định danh của thực thể ER chuyển đổi thành khóa chính (Primary Key..."
  },
  {
    "id": 71,
    "originalNum": 71,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 18,
    "question": "Mô hình ER (hình trên) có mấy mối quan hệ sở hữu, phụ thuộc:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "2.",
      "3.",
      "1.",
      "4."
    ],
    "correctAnswer": 2,
    "explanation": "Chỉ có 1 thực thể yếu duy nhất là CON phụ thuộc vào thực thể mạnh NHÂNVIÊN qua liên kết sở hữu Có.",
    "tip": "Mẹo nhớ: Chỉ có 1 thực thể yếu duy nhất là CON phụ thuộc vào thực thể mạnh NHÂNVIÊN qu..."
  },
  {
    "id": 72,
    "originalNum": 72,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 20,
    "question": "Trong mô hình ER trên. Thuộc tính nào là phức hợp:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Giám sát.",
      "Làm việc cho.",
      "Địa điểm.",
      "Họ tên."
    ],
    "correctAnswer": 3,
    "explanation": "Họ tên là thuộc tính phức hợp vì phân rã thành Họ đệm và Tên.",
    "tip": "Mẹo nhớ: Họ tên là thuộc tính phức hợp vì phân rã thành Họ đệm và Tên."
  },
  {
    "id": 73,
    "originalNum": 73,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 21,
    "question": "Để chuyển đổi thuộc tính đa trị từ mô hình ER sang mô hình hướng đối tượng ta thực hiện:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Mỗi một thuộc tính đa trị thành một lớp mới.",
      "Các thuộc tính đa trị trong ER thành một lớp mới.",
      "Giữ nguyên không cần thay đổi gì.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Khi sang mô hình đối tượng, thuộc tính đa trị thường được tách thành một lớp riêng để quản lý các phần tử.",
    "tip": "Mẹo nhớ: Khi sang mô hình đối tượng, thuộc tính đa trị thường được tách thành một lớp ..."
  },
  {
    "id": 74,
    "originalNum": 74,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 21,
    "question": "Để chuyển đổi thuộc tính phức hợp trong mô hình ER sang mô hình hướng đối tượng, ta thực hiện:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Chuyển thành một lớp mới.",
      "Chuyển đổi thuộc tính đa trị.",
      "Chuyển thành mối liên kết.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 3,
    "explanation": "Thuộc tính phức hợp được ánh xạ thành kiểu cấu trúc cấu trúc dữ liệu (struct / tuple) hoặc lớp con lồng nhau chứ không theo các phương án A, B, C.",
    "tip": "Mẹo nhớ: Thuộc tính phức hợp được ánh xạ thành kiểu cấu trúc cấu trúc dữ liệu (struct ..."
  },
  {
    "id": 75,
    "originalNum": 75,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 21,
    "question": "Chuyển đổi mỗi một thuộc tính đa trị của một thực thể thành một quan hệ mới. Là một bước trong việc chuyển đổi:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Chuyển đổi mối quan hệ N:M.",
      "Chuyển đổi thuộc tính đa trị.",
      "Với kiểu liên kết n ngôi R.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Biến thuộc tính đa trị thành bảng mới có khóa ngoại tham chiếu về thực thể gốc là quy tắc chuyển đổi thuộc tính đa trị sang mô hình quan hệ.",
    "tip": "Mẹo nhớ: Biến thuộc tính đa trị thành bảng mới có khóa ngoại tham chiếu về thực thể gố..."
  },
  {
    "id": 76,
    "originalNum": 76,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 21,
    "question": "Chuyển đổi từ mô hình ER sang mô hình Quan hệ ta được các quan hệ:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Nhân Viên, Đơn Vị, Con, Dự án, Quản Lý, Làm việc cho, Kiểm.",
      "Quản lý, Nhân viên, Đơn vị, Con, Dự án.",
      "Nhân viên, Đơn vị, Con, Dự án.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 2,
    "explanation": "4 thực thể gốc chuyển thành 4 quan hệ ban đầu: Nhân viên, Đơn vị, Con, Dự án.",
    "tip": "Mẹo nhớ: 4 thực thể gốc chuyển thành 4 quan hệ ban đầu: Nhân viên, Đơn vị, Con, Dự án."
  },
  {
    "id": 77,
    "originalNum": 77,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 23,
    "question": "Chuyển đổi từ mô hình ER sang mô hình quan hệ. Việc chuyển đổi mối liên kết là chuyển đổi mối liên kết:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "N:1.",
      "1:N.",
      "1:1.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Cần chuyển đổi tất cả các loại liên kết nhị phân 1:1, 1:N và N:M.",
    "tip": "Mẹo nhớ: Cần chuyển đổi tất cả các loại liên kết nhị phân 1:1, 1:N và N:M."
  },
  {
    "id": 78,
    "originalNum": 78,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 23,
    "question": "Hình trên mối quan hệ nào chứa thuộc tính riêng của quan hệ:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Quản lý.",
      "Làm việc.",
      "Kiểm.",
      "Có."
    ],
    "correctAnswer": 0,
    "explanation": "Liên kết Quản lý có thuộc tính riêng gắn trên hình thoi là Ngày bắt đầu.",
    "tip": "Mẹo nhớ: Liên kết Quản lý có thuộc tính riêng gắn trên hình thoi là Ngày bắt đầu."
  },
  {
    "id": 79,
    "originalNum": 79,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 25,
    "question": "Hình trên, khi chuyển đổi từ mô hình ER sang mô hình quan hệ, các mối quan hệ nào sẽ được chuyển đổi bằng cách lấy khoá chính của quan hệ này đưa vào quan hệ kia làm khoá liên kết?",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Làm việc cho.",
      "Giám sát.",
      "Kiểm.",
      "Tất cả các phương án trên."
    ],
    "correctAnswer": 3,
    "explanation": "Các liên kết 1:1 và 1:N (như Quản lý, Giám sát, Làm việc cho, Kiểm) đều đưa khóa chính của một bên sang bên kia làm khóa ngoại.",
    "tip": "Mẹo nhớ: Các liên kết 1:1 và 1:N (như Quản lý, Giám sát, Làm việc cho, Kiểm) đều đưa k..."
  },
  {
    "id": 80,
    "originalNum": 80,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 26,
    "question": "Chuyển đổi từ mô hình ER sang mô hình quan hệ hãy cho biết các mối quan hệ nào trong lược đồ ER trên sẽ được chuyển đổi thành một quan hệ mới:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Làm việc.",
      "Làm việc cho.",
      "Kiểm.",
      "Tất cả các phương án trên."
    ],
    "correctAnswer": 0,
    "explanation": "Liên kết Làm việc là liên kết N:M nên bắt buộc phải tạo thành một bảng trung gian mới.",
    "tip": "Mẹo nhớ: Liên kết Làm việc là liên kết N:M nên bắt buộc phải tạo thành một bảng trung ..."
  },
  {
    "id": 81,
    "originalNum": 81,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 27,
    "question": "Chuyển đổi từ mô hình ER sang mô hình quan hệ hãy cho biết các mối quan hệ nào trong lược đồ ER trên sẽ được chuyển đổi thành một quan hệ mới:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Giám sát.",
      "Làm việc cho.",
      "Kiểm.",
      "Tất cả các phương án trên đều sai."
    ],
    "correctAnswer": 3,
    "explanation": "Cả Giám sát, Làm việc cho, Kiểm đều là quan hệ 1:N / 1:1 nên không tạo bảng mới độc lập mà cài đặt qua khóa ngoại.",
    "tip": "Mẹo nhớ: Cả Giám sát, Làm việc cho, Kiểm đều là quan hệ 1:N / 1:1 nên không tạo bảng m..."
  },
  {
    "id": 82,
    "originalNum": 82,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 28,
    "question": "Trong lược đồ ER Công Ty trên cho biết thuộc tính nào là thuộc tính đa trị?",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Địa điểm.",
      "Họ tên.",
      "Con.",
      "Giới tính."
    ],
    "correctAnswer": 0,
    "explanation": "Địa điểm của Đơn vị được vẽ bằng elip viền đôi, đại diện cho thuộc tính đa trị.",
    "tip": "Mẹo nhớ: Địa điểm của Đơn vị được vẽ bằng elip viền đôi, đại diện cho thuộc tính đa trị."
  },
  {
    "id": 83,
    "originalNum": 83,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 30,
    "question": "Trong lược đồ ER Công Ty trên cho biết thuộc tính nào là thuộc tính phức?",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Địa điểm.",
      "Họ tên.",
      "Con.",
      "Giới tính."
    ],
    "correctAnswer": 1,
    "explanation": "Họ tên phân rã thành các elip con (Họ đệm, Tên) nên là thuộc tính phức hợp.",
    "tip": "Mẹo nhớ: Họ tên phân rã thành các elip con (Họ đệm, Tên) nên là thuộc tính phức hợp."
  },
  {
    "id": 84,
    "originalNum": 84,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 31,
    "question": "Trong lược đồ ER Công Ty trên cho biết quan hệ nào là quan hệ tham gia vào 3 mối liên kết trở lên?",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Con.",
      "Nhân viên.",
      "Dự án.",
      "Đơn vị."
    ],
    "correctAnswer": 1,
    "explanation": "Thực thể Nhân viên tham gia vào: Giám sát, Quản lý, Làm việc cho, Làm việc, Có (5 mối liên kết).",
    "tip": "Mẹo nhớ: Thực thể Nhân viên tham gia vào: Giám sát, Quản lý, Làm việc cho, Làm việc, C..."
  },
  {
    "id": 85,
    "originalNum": 85,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 32,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ tại bước thứ nhất ta được quan hệ Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ). Nếu thực hiện tiếp bước thứ hai ta được quan hệ Nhân viên gồm các thuộc tính sau:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Con).",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người quản lý).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 2 trong quy tắc 7 bước là xử lý thực thể yếu (tạo quan hệ Con), chưa tác động thêm cột vào bảng Nhân viên.",
    "tip": "Mẹo nhớ: Bước 2 trong quy tắc 7 bước là xử lý thực thể yếu (tạo quan hệ Con), chưa tác..."
  },
  {
    "id": 86,
    "originalNum": 86,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 33,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ tại bước thứ hai ta được quan hệ Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ). Nếu chuyển đổi sang mô hình hướng đối tượng thì quan hệ nhân viên gồm các thuộc tính:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người giám sát).",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người quản lý).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển đổi lớp ban đầu vẫn bảo toàn các thuộc tính cơ bản của thực thể.",
    "tip": "Mẹo nhớ: Chuyển đổi lớp ban đầu vẫn bảo toàn các thuộc tính cơ bản của thực thể."
  },
  {
    "id": 87,
    "originalNum": 87,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 35,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ. Để chuyển đổi mối quan hệ làm việc cho đối với quan hệ Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người giám sát). Ta được quan hệ Nhân viên mới gồm thuộc tính:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người giám sát, Mã đơn vị).",
      "Nhân viên (Mã số, Họ đệm, Tên, Ngày sinh, Giới tính, Lương, Địa chỉ, Người quản lý, Người giám sát).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết 1:N Làm việc cho đưa khóa chính Mã đơn vị vào bảng Nhân viên làm khóa ngoại.",
    "tip": "Mẹo nhớ: Liên kết 1:N Làm việc cho đưa khóa chính Mã đơn vị vào bảng Nhân viên làm khó..."
  },
  {
    "id": 88,
    "originalNum": 88,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 36,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ. Để chuyển đổi hai mối liên kết là Kiêm và làm việc cho của quan hệ Dự án (Mã số, Tên, Địa điểm), ta được quan hệ Dự án gồm các thuộc tính sau:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Dự án (Mã số, Tên, Địa điểm, Mã đơn vị).",
      "Dự án (Mã số, Tên, Địa điểm, Mã đơn vị, Mã nhân viên).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Kiểm là liên kết 1:N giữa Đơn vị và Dự án, đưa khóa Mã đơn vị vào quan hệ Dự án.",
    "tip": "Mẹo nhớ: Kiểm là liên kết 1:N giữa Đơn vị và Dự án, đưa khóa Mã đơn vị vào quan hệ Dự án."
  },
  {
    "id": 89,
    "originalNum": 89,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 38,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ. Để chuyển đổi mối quan hệ Kiêm đối với quan hệ Đơn vị (Mã số, Tên, Địa điểm) ta được quan hệ Đơn vị mới gồm các thuộc tính sau:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Đơn vị (Mã số, Tên, Địa điểm, Mã dự án).",
      "Đơn vị (Mã số, Tên, Địa điểm, Mã dự án, Mã nhân viên).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Nếu coi quan hệ kiểm soát dự án gán mã dự án quản lý vào đơn vị (theo quy ước bài trắc nghiệm).",
    "tip": "Mẹo nhớ: Nếu coi quan hệ kiểm soát dự án gán mã dự án quản lý vào đơn vị (theo quy ước..."
  },
  {
    "id": 90,
    "originalNum": 90,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 39,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ tại bước thứ hai ta được quan hệ Đơn vị (Mã số, Tên, Địa điểm). Nếu thực hiện tiếp bước thứ ba ta được quan hệ Đơn vị gồm các thuộc tính sau:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Đơn vị (Mã số, Tên, Địa điểm, Người quản lý).",
      "Đơn vị (Mã số, Tên, Địa điểm, Mã dự án, Mã nhân viên).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Bước 3 giải quyết liên kết 1:1 Quản lý, đưa mã nhân viên (Người quản lý) vào quan hệ Đơn vị.",
    "tip": "Mẹo nhớ: Bước 3 giải quyết liên kết 1:1 Quản lý, đưa mã nhân viên (Người quản lý) vào ..."
  },
  {
    "id": 91,
    "originalNum": 91,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 40,
    "question": "Khi chuyển đổi từ mô hình ER sang mô hình quan hệ tại bước thứ ba ta được quan hệ Đơn vị (Mã số, Tên, Địa điểm, Người quản lý). Nếu thực hiện tiếp bước thứ tư ta được quan hệ Đơn vị gồm các thuộc tính sau:",
    "image": "/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png",
    "options": [
      "Không có gì thay đổi.",
      "Đơn vị (Mã số, Tên, Địa điểm).",
      "Đơn vị (Mã số, Tên, Địa điểm, Mã dự án, Mã nhân viên).",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 4 giải quyết liên kết 1:N (Làm việc cho), bảng Đơn vị không phải nhận thêm khóa ngoại từ bước này.",
    "tip": "Mẹo nhớ: Bước 4 giải quyết liên kết 1:N (Làm việc cho), bảng Đơn vị không phải nhận th..."
  },
  {
    "id": 92,
    "originalNum": 92,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 42,
    "question": "Trong mô hình thực thể liên kết, thuộc tính đơn nghĩa là:",
    "image": null,
    "options": [
      "Thuộc tính có kiểu dữ liệu nguyên tố.",
      "Thuộc tính có giá trị duy nhất cho một thực thể.",
      "Thuộc tính có giá trị được lưu duy nhất một lần.",
      "Thuộc tính có thể có nhiều giá trị đơn giản để mô tả."
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính đơn (Atomic) mang kiểu dữ liệu nguyên tố không thể chia cắt nhỏ hơn.",
    "tip": "Mẹo nhớ: Thuộc tính đơn (Atomic) mang kiểu dữ liệu nguyên tố không thể chia cắt nhỏ hơn."
  },
  {
    "id": 93,
    "originalNum": 93,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 42,
    "question": "Trong mô hình thực thể liên kết, thuộc tính phức hợp nghĩa là:",
    "image": null,
    "options": [
      "Thuộc tính không thể phân chia được thành các thành phần nhỏ hơn.",
      "Thuộc tính có giá trị duy nhất cho một thực thể.",
      "Không có phương án đúng.",
      "Thuộc tính có thể có một tập giá trị cho cùng một thực thể."
    ],
    "correctAnswer": 2,
    "explanation": "Không có đáp án nào khớp chính xác định nghĩa (thuộc tính gồm nhiều thuộc tính thành phần).",
    "tip": "Mẹo nhớ: Không có đáp án nào khớp chính xác định nghĩa (thuộc tính gồm nhiều thuộc tín..."
  },
  {
    "id": 94,
    "originalNum": 94,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 42,
    "question": "Trong mô hình thực thể liên kết, thuộc tính đa trị nghĩa là:",
    "image": null,
    "options": [
      "Thuộc tính không thể phân chia được thành các thành phần nhỏ hơn.",
      "Thuộc tính có giá trị duy nhất cho một thực thể cụ thể.",
      "Thuộc tính có kiểu tổ hợp từ nhiều thuộc tính khác.",
      "Thuộc tính có một tập hợp các giá trị cho cùng một thực thể."
    ],
    "correctAnswer": 3,
    "explanation": "Thuộc tính đa trị chứa một tập nhiều giá trị cho cùng một thực thể.",
    "tip": "Mẹo nhớ: Thuộc tính đa trị chứa một tập nhiều giá trị cho cùng một thực thể."
  },
  {
    "id": 95,
    "originalNum": 95,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 42,
    "question": "Cho mô tả bài toán sau: Một bệnh viện có một số lượng lớn các bác sĩ đăng ký. Mỗi bác sĩ có một mã số duy nhất, họ tên, địa chỉ và số điện thoại. Mỗi bác sĩ đều có ít nhất một chuyên khoa. Thông tin về chuyên khoa gồm mã chuyên khoa, tên chuyên khoa. Bệnh viện lưu trữ tên, địa chỉ của bệnh nhân, và gán cho mỗi bệnh nhân mã số duy nhất. Bất cứ bệnh nhân nhập viện phải được theo dõi bởi một và chỉ một bác sĩ. Khi nhập viện, bệnh nhân phải được điều trị bởi ít nhất một bác sĩ. Một bác sĩ có thể điều trị nhiều bệnh nhân, hoặc không điều trị bất kỳ bệnh nhân nào. Bất cứ khi nào bệnh nhân được điều trị bởi một bác sĩ, bệnh viện đều ghi lại ngày và giờ và liệu pháp điều trị. Hãy cho biết các kiểu thực thể có trong bài toán trên?",
    "image": null,
    "options": [
      "Bác sĩ, Chuyên khoa, Bệnh nhân.",
      "Bệnh viện, Bác sĩ, Chuyên khoa, Bệnh nhân, Liệu pháp điều trị.",
      "Không có phương án đúng.",
      "Bác sĩ, Khoa, Bệnh nhân."
    ],
    "correctAnswer": 0,
    "explanation": "3 đối tượng độc lập cần quản lý trong mô tả là: Bác sĩ, Chuyên khoa, Bệnh nhân.",
    "tip": "Mẹo nhớ: 3 đối tượng độc lập cần quản lý trong mô tả là: Bác sĩ, Chuyên khoa, Bệnh nhân."
  },
  {
    "id": 96,
    "originalNum": 96,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 42,
    "question": "Cho mô tả bài toán sau: Một bệnh viện có một số lượng lớn các bác sĩ đăng ký. Mỗi bác sĩ có một mã số duy nhất, họ tên, địa chỉ và số điện thoại. Mỗi bác sĩ đều có ít nhất một chuyên khoa. Thông tin về chuyên khoa gồm mã chuyên khoa, tên chuyên khoa. Bệnh viện lưu trữ tên, địa chỉ của bệnh nhân, và gán cho mỗi bệnh nhân mã số duy nhất. Bất cứ bệnh nhân nhập viện phải được theo dõi bởi một và chỉ một bác sĩ. Khi nhập viện, bệnh nhân phải được điều trị bởi ít nhất một bác sĩ. Một bác sĩ có thể điều trị nhiều bệnh nhân, hoặc không điều trị bất kỳ bệnh nhân nào. Bất cứ khi nào bệnh nhân được điều trị bởi một bác sĩ, bệnh viện đều ghi lại ngày và giờ và liệu pháp điều trị. Hãy cho biết các mối quan hệ có trong bài toán trên?",
    "image": null,
    "options": [
      "Bác sĩ có Chuyên khoa.",
      "Bác sĩ Theo dõi Bệnh nhân.",
      "Bác sĩ điều trị Bệnh nhân.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Cả 3 hành vi đều là các mối quan hệ được nhắc đến trực tiếp trong đề bài.",
    "tip": "Mẹo nhớ: Cả 3 hành vi đều là các mối quan hệ được nhắc đến trực tiếp trong đề bài."
  },
  {
    "id": 97,
    "originalNum": 97,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 43,
    "question": "Cho mô tả bài toán sau: Một bệnh viện có một số lượng lớn các bác sĩ đăng ký. Mỗi bác sĩ có một mã số duy nhất, họ tên, địa chỉ và số điện thoại. Mỗi bác sĩ đều có ít nhất một chuyên khoa. Thông tin về chuyên khoa gồm mã chuyên khoa, tên chuyên khoa. Bệnh viện lưu trữ tên, địa chỉ của bệnh nhân, và gán cho mỗi bệnh nhân mã số duy nhất. Bất cứ bệnh nhân nhập viện phải được theo dõi bởi một và chỉ một bác sĩ. Khi nhập viện, bệnh nhân phải được điều trị bởi ít nhất một bác sĩ. Một bác sĩ có thể điều trị nhiều bệnh nhân, hoặc không điều trị bất kỳ bệnh nhân nào. Bất cứ khi nào bệnh nhân được điều trị bởi một bác sĩ, bệnh viện đều ghi lại ngày và giờ và liệu pháp điều trị. Hãy chỉ ra quan hệ có thuộc tính đi kèm?",
    "image": null,
    "options": [
      "Bác sĩ có Chuyên khoa.",
      "Bác sĩ Theo dõi Bệnh nhân.",
      "Bác sĩ điều trị Bệnh nhân.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 2,
    "explanation": "Mối quan hệ điều trị có gắn thuộc tính: ngày giờ và liệu pháp điều trị.",
    "tip": "Mẹo nhớ: Mối quan hệ điều trị có gắn thuộc tính: ngày giờ và liệu pháp điều trị."
  },
  {
    "id": 98,
    "originalNum": 98,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 43,
    "question": "Cho mô tả bài toán sau: Một bệnh viện có một số lượng lớn các bác sĩ đăng ký. Mỗi bác sĩ có một mã số duy nhất, họ tên, địa chỉ và số điện thoại. Mỗi bác sĩ đều có ít nhất một chuyên khoa. Thông tin về chuyên khoa gồm mã chuyên khoa, tên chuyên khoa. Bệnh viện lưu trữ tên, địa chỉ của bệnh nhân, và gán cho mỗi bệnh nhân mã số duy nhất. Bất cứ bệnh nhân nhập viện phải được theo dõi bởi một và chỉ một bác sĩ. Khi nhập viện, bệnh nhân phải được điều trị bởi ít nhất một bác sĩ. Một bác sĩ có thể điều trị nhiều bệnh nhân, hoặc không điều trị bất kỳ bệnh nhân nào. Bất cứ khi nào bệnh nhân được điều trị bởi một bác sĩ, bệnh viện đều ghi lại ngày và giờ và liệu pháp điều trị. Hãy chỉ ra quan hệ n phân trong bài toán trên?",
    "image": null,
    "options": [
      "Bác sĩ có Chuyên khoa.",
      "Bác sĩ Theo dõi Bệnh nhân.",
      "Bác sĩ điều trị Bệnh nhân.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Cả ba liên kết trong bài toán đều là liên kết nhị phân (2 ngôi), không có liên kết N ngôi.",
    "tip": "Mẹo nhớ: Cả ba liên kết trong bài toán đều là liên kết nhị phân (2 ngôi), không có liê..."
  },
  {
    "id": 99,
    "originalNum": 99,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 43,
    "question": "Trong mô hình đối tượng ODMG bộ sưu tập các đối tượng là:",
    "image": null,
    "options": [
      "Set, Bag, List, Array, Dictionary.",
      "Set, Tuple, Bag, List, Dictionary.",
      "Set, Bag, List, Record, Tuple.",
      "Set, List, Bag, Array, Tuple.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 0,
    "explanation": "ODMG hỗ trợ 5 kiểu collection: Set, Bag, List, Array, Dictionary.",
    "tip": "Mẹo nhớ: ODMG hỗ trợ 5 kiểu collection: Set, Bag, List, Array, Dictionary."
  },
  {
    "id": 100,
    "originalNum": 100,
    "part": "Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB",
    "page": 44,
    "question": "Thuộc tính đa trị trong lược đồ hướng đối tượng được xác định với từ khóa:",
    "image": null,
    "options": [
      "Set",
      "Union",
      "Get",
      "Không có phương án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Trong chuẩn ODMG/ODL, tập đa trị không trùng được khai báo bằng Set<T>.",
    "tip": "Mẹo nhớ: Trong chuẩn ODMG/ODL, tập đa trị không trùng được khai báo bằng Set<T>."
  },
  {
    "id": 101,
    "originalNum": 101,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 44,
    "question": "Từ khóa Set chỉ ra rằng bộ các đối tượng yêu cầu:",
    "image": null,
    "options": [
      "Không sắp xếp, không được trùng nhau.",
      "Không sắp xếp, được trùng nhau.",
      "Được sắp xếp, được thêm các phần tử.",
      "Được sắp xếp, được thay thế các phần tử.",
      "Không sắp xếp các cặp <khóa, giá trị>"
    ],
    "correctAnswer": 0,
    "explanation": "Set là tập hợp không thứ tự và các phần tử là duy nhất (không trùng lặp).",
    "tip": "Mẹo nhớ: Set là tập hợp không thứ tự và các phần tử là duy nhất (không trùng lặp)."
  },
  {
    "id": 102,
    "originalNum": 102,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 44,
    "question": "Từ khóa Bag chỉ ra rằng bộ các đối tượng yêu cầu:",
    "image": null,
    "options": [
      "Không sắp xếp, không được trùng nhau.",
      "Không sắp xếp, được trùng nhau.",
      "Được sắp xếp, được thêm các phần tử.",
      "Được sắp xếp, được thay thế các phần tử.",
      "Không sắp xếp các cặp <khóa, giá trị>"
    ],
    "correctAnswer": 1,
    "explanation": "Bag (multiset) là tập hợp không thứ tự nhưng cho phép chứa các phần tử trùng lặp.",
    "tip": "Mẹo nhớ: Bag (multiset) là tập hợp không thứ tự nhưng cho phép chứa các phần tử trùng ..."
  },
  {
    "id": 103,
    "originalNum": 103,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 44,
    "question": "Từ khóa List chỉ ra rằng bộ các đối tượng yêu cầu:",
    "image": null,
    "options": [
      "Không sắp xếp, không được trùng nhau.",
      "Không sắp xếp, được trùng nhau.",
      "Được sắp xếp, được thêm các phần tử.",
      "Được sắp xếp, được thay thế các phần tử.",
      "Không sắp xếp các cặp <khóa, giá trị>"
    ],
    "correctAnswer": 2,
    "explanation": "List duy trì thứ tự tuần tự và cho phép bổ sung phần tử.",
    "tip": "Mẹo nhớ: List duy trì thứ tự tuần tự và cho phép bổ sung phần tử."
  },
  {
    "id": 104,
    "originalNum": 104,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 44,
    "question": "Từ khóa Array chỉ ra rằng bộ các đối tượng yêu cầu:",
    "image": null,
    "options": [
      "Không sắp xếp, không được trùng nhau.",
      "Không sắp xếp, được trùng nhau.",
      "Được sắp xếp, được thêm các phần tử.",
      "Được sắp xếp, được thay thế các phần tử.",
      "Không sắp xếp các cặp <khóa, giá trị>"
    ],
    "correctAnswer": 3,
    "explanation": "Array có kích thước/chỉ số xác định theo thứ tự và cho phép cập nhật/thay thế phần tử tại vị trí.",
    "tip": "Mẹo nhớ: Array có kích thước/chỉ số xác định theo thứ tự và cho phép cập nhật/thay thế..."
  },
  {
    "id": 105,
    "originalNum": 105,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 45,
    "question": "Chuyển đổi từ mô hình ER sang mô hình hướng đối tượng gồm mấy quy tắc chuyển đổi:",
    "image": null,
    "options": [
      "3.",
      "4.",
      "5.",
      "6."
    ],
    "correctAnswer": 2,
    "explanation": "Quy trình chuẩn chuyển đổi từ ER sang OODB gồm 5 quy tắc chính.",
    "tip": "Mẹo nhớ: Quy trình chuẩn chuyển đổi từ ER sang OODB gồm 5 quy tắc chính."
  },
  {
    "id": 106,
    "originalNum": 106,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 45,
    "question": "Quy tắc chuyển đổi thứ nhất từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ is-a.",
      "Chuyển đổi mỗi quan hệ 1:1.",
      "Chuyển đổi mối quan hệ 1:n.",
      "Chuyển đổi mối quan hệ n:m."
    ],
    "correctAnswer": 0,
    "explanation": "Quy tắc 1 xử lý quan hệ thừa kế / chuyên biệt hóa (is-a).",
    "tip": "Mẹo nhớ: Quy tắc 1 xử lý quan hệ thừa kế / chuyên biệt hóa (is-a)."
  },
  {
    "id": 107,
    "originalNum": 107,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 45,
    "question": "Quy tắc chuyển đổi thứ hai từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ is-a.",
      "Chuyển đổi mỗi quan hệ 1:1.",
      "Chuyển đổi mối quan hệ 1:n.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Quy tắc 2 là chuyển đổi quan hệ nhị nguyên không có thuộc tính riêng (không có phương án đúng ở danh sách các đáp án A/B/C).",
    "tip": "Mẹo nhớ: Quy tắc 2 là chuyển đổi quan hệ nhị nguyên không có thuộc tính riêng (không c..."
  },
  {
    "id": 108,
    "originalNum": 108,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 45,
    "question": "Quy tắc chuyển đổi thứ hai từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ nhị nguyên is-a (is-an).",
      "Chuyển đổi mối quan hệ nhị nguyên không thuộc tính.",
      "Chuyển đổi mối quan hệ nhị nguyên có kèm thuộc tính.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Phát biểu chính xác: Quy tắc 2 chuyển đổi mối quan hệ nhị nguyên không kèm thuộc tính.",
    "tip": "Mẹo nhớ: Phát biểu chính xác: Quy tắc 2 chuyển đổi mối quan hệ nhị nguyên không kèm th..."
  },
  {
    "id": 109,
    "originalNum": 109,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 45,
    "question": "Quan hệ nhị nguyên không thuộc tính là:",
    "image": null,
    "options": [
      "Quan hệ gồm ít nhất hai thực thể tham gia và không phát sinh thuộc tính khi xảy ra mối quan hệ.",
      "Quan hệ phải có hai thực thể tham gia và không phát sinh thuộc tính khi xảy ra mối quan hệ.",
      "Quan hệ có nhiều nhất hai thực thể tham gia và không phát sinh thuộc tính khi xảy ra mối quan hệ.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Quan hệ nhị nguyên nối đúng 2 thực thể và không có thuộc tính gắn trên hình thoi liên kết.",
    "tip": "Mẹo nhớ: Quan hệ nhị nguyên nối đúng 2 thực thể và không có thuộc tính gắn trên hình t..."
  },
  {
    "id": 110,
    "originalNum": 110,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 46,
    "question": "Quy tắc chuyển đổi thứ ba từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ nhị nguyên is-a (is-an).",
      "Chuyển đổi mỗi quan hệ nhị nguyên không thuộc tính.",
      "Chuyển đổi mối quan hệ nhị nguyên có kèm thuộc tính.",
      "Chuyển đổi mối quan hệ nhị nguyên phản xạ.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 2,
    "explanation": "Quy tắc 3 xử lý mối liên kết nhị nguyên có kèm thuộc tính riêng.",
    "tip": "Mẹo nhớ: Quy tắc 3 xử lý mối liên kết nhị nguyên có kèm thuộc tính riêng."
  },
  {
    "id": 111,
    "originalNum": 111,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 46,
    "question": "Quy tắc chuyển đổi thứ tư từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ is-a (is-an).",
      "Chuyển đổi mỗi quan hệ không thuộc tính.",
      "Chuyển đổi mối quan hệ có kèm thuộc tính.",
      "Chuyển đổi mối quan hệ phản xạ.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Quy tắc 4 xử lý mối liên kết phản xạ (thực thể tự liên kết với chính nó).",
    "tip": "Mẹo nhớ: Quy tắc 4 xử lý mối liên kết phản xạ (thực thể tự liên kết với chính nó)."
  },
  {
    "id": 112,
    "originalNum": 112,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 46,
    "question": "Quy tắc chuyển đổi thứ năm từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ nhị nguyên is-a (is-an).",
      "Chuyển đổi mỗi quan hệ nhị nguyên không thuộc tính.",
      "Chuyển đổi mối quan hệ nhị nguyên có kèm thuộc tính.",
      "Chuyển đổi mối quan hệ nhị nguyên phản xạ.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 4,
    "explanation": "Quy tắc 5 là quan hệ đa nguyên (N ngôi), không trùng với các lựa chọn A, B, C, D.",
    "tip": "Mẹo nhớ: Quy tắc 5 là quan hệ đa nguyên (N ngôi), không trùng với các lựa chọn A, B, C..."
  },
  {
    "id": 113,
    "originalNum": 113,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 46,
    "question": "Quy tắc chuyển đổi thứ năm từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Chuyển đổi mối quan hệ is-a (is-an).",
      "Chuyển đổi mối quan hệ đa nguyên.",
      "Chuyển đổi mối quan hệ phản xạ.",
      "Chuyển đổi mối quan hệ nhị nguyên.",
      "Không có phương án đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Quy tắc 5 là xử lý liên kết đa nguyên (n >= 3).",
    "tip": "Mẹo nhớ: Quy tắc 5 là xử lý liên kết đa nguyên (n >= 3)."
  },
  {
    "id": 114,
    "originalNum": 114,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 46,
    "question": "Nội dung của quy tắc chuyển đổi thứ nhất từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Nếu tập thực thể A là có mối quan hệ is-a với tập thực thể B thì lớp A sẽ kế thừa tất cả các thuộc tính trong lớp B, đồng thời bổ sung các thuộc tính riêng của lớp A. Đây chính là tính kế thừa trong mô hình dữ liệu hướng đối tượng.",
      "Nếu hai tập thực thể A và B có mối quan hệ R (R không có thuộc tính), thì mỗi lớp A và B, ngoài các thuộc tính trong tập thực thể A và B, sẽ được bổ sung thêm thuộc tính R (gọi là thuộc tính mối quan hệ).",
      "Xét một tập thực thể A có mối quan hệ R vào chính tập A. Nếu thông qua R mỗi đối tượng thuộc lớp A có quan hệ nhiều nhất với một đối tượng thuộc lớp A thì thuộc tính R trong lớp A sẽ được khai báo: <Tên thuộc tính R>: <Lớp A>. Trong trường hợp mỗi đối tượng thuộc lớp A có thể quan hệ với nhiều đối tượng thuộc lớp A thì thuộc tính R có khai báo: <Tên thuộc tính R>: set(<Lớp A>).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Quan hệ is-a chuyển thành kế thừa lớp (lớp con kế thừa lớp cha).",
    "tip": "Mẹo nhớ: Quan hệ is-a chuyển thành kế thừa lớp (lớp con kế thừa lớp cha)."
  },
  {
    "id": 115,
    "originalNum": 115,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 47,
    "question": "Nội dung của quy tắc chuyển đổi thứ hai từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Nếu tập thực thể A là có mối quan hệ is-a với tập thực thể B thì lớp A sẽ kế thừa tất cả các thuộc tính trong lớp B, đồng thời bổ sung các thuộc tính riêng của lớp A. Đây chính là tính kế thừa trong mô hình dữ liệu hướng đối tượng.",
      "Nếu hai tập thực thể A và B có mối quan hệ R (R không có thuộc tính), thì mỗi lớp A và B, ngoài các thuộc tính trong tập thực thể A và B, sẽ được bổ sung thêm thuộc tính R (gọi là thuộc tính mối quan hệ).",
      "Xét một tập thực thể A có mối quan hệ R vào chính tập A. Nếu thông qua R mỗi đối tượng thuộc lớp A có quan hệ nhiều nhất với một đối tượng thuộc lớp A thì thuộc tính R trong lớp A sẽ được khai báo: <Tên thuộc tính R>: <Lớp A>. Trong trường hợp mỗi đối tượng thuộc lớp A có thể quan hệ với nhiều đối tượng thuộc lớp A thì thuộc tính R có khai báo: <Tên thuộc tính R>: set(<Lớp A>).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết không thuộc tính chuyển thành thuộc tính tham chiếu (relationship attribute) trỏ sang lớp đối tác.",
    "tip": "Mẹo nhớ: Liên kết không thuộc tính chuyển thành thuộc tính tham chiếu (relationship at..."
  },
  {
    "id": 116,
    "originalNum": 116,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 47,
    "question": "Nội dung của quy tắc chuyển đổi thứ ba từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Nếu tập thực thể A là có mối quan hệ is-a với tập thực thể B thì lớp A sẽ kế thừa tất cả các thuộc tính trong lớp B, đồng thời bổ sung các thuộc tính riêng của lớp A. Đây chính là tính kế thừa trong mô hình dữ liệu hướng đối tượng.",
      "Nếu hai tập thực thể A và B có mối quan hệ R (R không có thuộc tính), thì mỗi lớp A và B, ngoài các thuộc tính trong tập thực thể A và B, sẽ được bổ sung thêm thuộc tính R (gọi là thuộc tính mối quan hệ).",
      "Xét một tập thực thể A có mối quan hệ R vào chính tập : . Trong trường hợp mỗi đối tượng",
      "Nếu thông qua R mỗi đối tượng thuộc lớp A có quan hệ thuộc lớp A có thể quan hệ với nhiều nhiều nhất với một đối tượng thuộc lớp A thì thuộc tính R đối tượng thuộc lớp A thì thuộc tính R trong lớp A sẽ được khai báo: có khai báo: : set().",
      "Không có phương án đúng."
    ],
    "correctAnswer": 2,
    "explanation": "Trong quan hệ đệ quy, nếu liên kết 1-nhiều thì dùng kiểu set(<Lớp A>).",
    "tip": "Mẹo nhớ: Trong quan hệ đệ quy, nếu liên kết 1-nhiều thì dùng kiểu set(<Lớp A>)."
  },
  {
    "id": 117,
    "originalNum": 117,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 47,
    "question": "Cho lược đồ ER trên ta phải áp dụng quy tắc số mấy để chuyển mối quan hệ is-a sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_is_a_nguoi_nhanvien.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 0,
    "explanation": "Lược đồ có nhãn is-a giữa Nguoi và Nhanvien áp dụng Quy tắc 1.",
    "tip": "Mẹo nhớ: Lược đồ có nhãn is-a giữa Nguoi và Nhanvien áp dụng Quy tắc 1."
  },
  {
    "id": 118,
    "originalNum": 118,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 48,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_is_a_nguoi_nhanvien.png",
    "options": [
      "Tại lớp Nhân viên sẽ có thêm thuộc tính inherits: Nguoi.",
      "Không có gì thay đổi ở lược đồ hai lớp.",
      "Tại lớp Nguoi có thêm thuộc tính inherits: Nhân viên.",
      "Tại lớp Nhân viên sẽ có thêm thuộc tính inherits: Nguoi và tại lớp Nguoi có thêm thuộc tính inherits: Nhân viên."
    ],
    "correctAnswer": 0,
    "explanation": "NHANVIEN kế thừa NGUOI nên khai báo thêm thuộc tính/mệnh đề inherits: Nguoi.",
    "tip": "Mẹo nhớ: NHANVIEN kế thừa NGUOI nên khai báo thêm thuộc tính/mệnh đề inherits: Nguoi."
  },
  {
    "id": 119,
    "originalNum": 119,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 49,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc số mấy để chuyển mối quan hệ quanly sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_truongkhoa_khoa.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết 1:1 giữa Truongkhoa và Khoa không có thuộc tính đi kèm thuộc Quy tắc 2.",
    "tip": "Mẹo nhớ: Liên kết 1:1 giữa Truongkhoa và Khoa không có thuộc tính đi kèm thuộc Quy tắc 2."
  },
  {
    "id": 120,
    "originalNum": 120,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 50,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_truongkhoa_khoa.png",
    "options": [
      "Tại lớp Trưởng khoa sẽ có thêm thuộc tính quanly: Khoa.",
      "Không có gì thay đổi ở lược đồ hai lớp.",
      "Tại lớp Khoa có thêm thuộc tính quanly: Truongkhoa.",
      "Tại lớp Trưởng khoa có thêm thuộc tính quanly: Khoa và tại lớp Khoa có thêm thuộc tính quanly: Truongkhoa."
    ],
    "correctAnswer": 3,
    "explanation": "Cả hai bên đều tham chiếu trực tiếp đối tượng của nhau: Trưởng khoa trỏ tới Khoa và Khoa trỏ tới Trưởng khoa.",
    "tip": "Mẹo nhớ: Cả hai bên đều tham chiếu trực tiếp đối tượng của nhau: Trưởng khoa trỏ tới K..."
  },
  {
    "id": 121,
    "originalNum": 121,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 51,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc số mấy để chuyển mối quan hệ quanly sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết 1:N không thuộc tính áp dụng Quy tắc 2.",
    "tip": "Mẹo nhớ: Liên kết 1:N không thuộc tính áp dụng Quy tắc 2."
  },
  {
    "id": 122,
    "originalNum": 122,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 52,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa.png",
    "options": [
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: Khoa.",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: set(Khoa) và tại lớp Khoa có thêm thuộc tính Thuoc: set(Giaovien).",
      "Tại lớp Khoa có thêm thuộc tính Thuoc: set(Giaovien).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: Khoa và tại lớp Khoa có thêm thuộc tính Thuoc: set(Giaovien)."
    ],
    "correctAnswer": 3,
    "explanation": "Giáo viên thuộc 1 Khoa (Thuoc: Khoa), còn Khoa có nhiều giáo viên (Thuoc: set(Giaovien)).",
    "tip": "Mẹo nhớ: Giáo viên thuộc 1 Khoa (Thuoc: Khoa), còn Khoa có nhiều giáo viên (Thuoc: set..."
  },
  {
    "id": 123,
    "originalNum": 123,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 53,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa.png",
    "options": [
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: set(Khoa).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: set(Khoa) và tại lớp Khoa có thêm thuộc tính Thuoc: set(Giaovien).",
      "Tại lớp Khoa có thêm thuộc tính Thuoc: set(Giaovien).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: Khoa và tại lớp Khoa có thêm thuộc tính Thuoc: (Giaovien).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 4,
    "explanation": "Các phương án đưa ra đều viết sai cú pháp (D thiếu chữ set) nên chọn E.",
    "tip": "Mẹo nhớ: Các phương án đưa ra đều viết sai cú pháp (D thiếu chữ set) nên chọn E."
  },
  {
    "id": 124,
    "originalNum": 124,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 54,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc số mấy để chuyển mối quan hệ quanly sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_mon.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết nhị nguyên không có thuộc tính phụ áp dụng Quy tắc 2.",
    "tip": "Mẹo nhớ: Liên kết nhị nguyên không có thuộc tính phụ áp dụng Quy tắc 2."
  },
  {
    "id": 125,
    "originalNum": 125,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 55,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_mon.png",
    "options": [
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Giang: set(Mon).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Giang: set(Mon) và tại lớp Mon có thêm thuộc tính Giang: Set(Giaovien).",
      "Tại lớp Mon có thêm thuộc tính Giang: set(Giaovien).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Thuoc: Khoa và tại lớp Khoa có thêm thuộc tính Thuoc: (Giaovien).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Liên kết N:N yêu cầu cả hai lớp đều có thuộc tính đối ngẫu kiểu set của nhau.",
    "tip": "Mẹo nhớ: Liên kết N:N yêu cầu cả hai lớp đều có thuộc tính đối ngẫu kiểu set của nhau."
  },
  {
    "id": 126,
    "originalNum": 126,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 56,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc số mấy để chuyển mối quan hệ phản xạ sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_nguoi_sinh_con.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 2,
    "explanation": "Mối quan hệ tự thân Sinh của thực thể NGUOI là quan hệ phản xạ.",
    "tip": "Mẹo nhớ: Mối quan hệ tự thân Sinh của thực thể NGUOI là quan hệ phản xạ."
  },
  {
    "id": 127,
    "originalNum": 127,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 57,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc chuyển đổi mô hình ER sang mô hình hướng đối tượng ta sẽ được kết quả:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Giang1: set(Gvien_Khoa).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Giang1: set(Gvien_Khoa) và tại lớp Khoa có thêm thuộc tính Giang2: Set(Gvien_Khoa).",
      "Tại lớp Khoa có thêm thuộc tính Giang2: set(Gvien_Khoa).",
      "Tại lớp Giáo viên sẽ có thêm thuộc tính Giang1: set(Gvien_Khoa) và tại lớp Khoa có thêm thuộc tính Giang2: Set(Gvien_Khoa). Và lớp Gvien_Khoa sẽ có thuộc tính là (ID_gvien_khoa: AllID, Giang1: Giaovien, Giang2: Khoa, tongsotiet: integer).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Quan hệ N:N có thuộc tính tongsotiet sinh ra một lớp trung gian Gvien_Khoa lưu các tham chiếu và thuộc tính này.",
    "tip": "Mẹo nhớ: Quan hệ N:N có thuộc tính tongsotiet sinh ra một lớp trung gian Gvien_Khoa lư..."
  },
  {
    "id": 128,
    "originalNum": 128,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 58,
    "question": "Cho lược đồ ER trên sau khi áp dụng quy tắc số mấy để chuyển mối quan hệ Giảng sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "Quy tắc số 1.",
      "Quy tắc số 2.",
      "Quy tắc số 3.",
      "Quy tắc số 4."
    ],
    "correctAnswer": 3,
    "explanation": "Liên kết N:N có thuộc tính gắn kèm áp dụng quy tắc chuyển đổi liên kết có thuộc tính.",
    "tip": "Mẹo nhớ: Liên kết N:N có thuộc tính gắn kèm áp dụng quy tắc chuyển đổi liên kết có thu..."
  },
  {
    "id": 129,
    "originalNum": 129,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 59,
    "question": "Cho lược đồ ER trên, tên các thực thể có trong lược đồ là:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "Giaovien, Giang, Khoa.",
      "Giaovien, Khoa.",
      "Giaovien, Khoa, Tongsotiet, Giang.",
      "Không có phương án nào đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Trong sơ đồ chỉ có 2 hình chữ nhật là hai thực thể: GIAOVIEN và KHOA.",
    "tip": "Mẹo nhớ: Trong sơ đồ chỉ có 2 hình chữ nhật là hai thực thể: GIAOVIEN và KHOA."
  },
  {
    "id": 130,
    "originalNum": 130,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 60,
    "question": "Cho lược đồ ER trên, Tongsotiet được gọi là:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "Thuộc tính của liên kết Giang.",
      "Thuộc tính của kiểu thực thể Khoa và Giáo viên.",
      "Thuộc tính không thể sử dụng.",
      "Không có phương án nào đúng."
    ],
    "correctAnswer": 0,
    "explanation": "tongsotiet nối trực tiếp vào hình thoi giang nên là thuộc tính của liên kết.",
    "tip": "Mẹo nhớ: tongsotiet nối trực tiếp vào hình thoi giang nên là thuộc tính của liên kết."
  },
  {
    "id": 131,
    "originalNum": 131,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 61,
    "question": "Cho lược đồ ER trên, sau khi chuyển đổi từ mô hình ER sang mô hình quan hệ ta sẽ được những quan hệ nào:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "Quan hệ: Giáo viên, Khoa, Gvien_Khoa (sinh ra do liên kết Giang).",
      "Quan hệ: Giáo viên, Khoa.",
      "Không thể chuyển đổi mô hình sang mô hình quan hệ.",
      "Không có phương án nào đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển sang mô hình quan hệ, liên kết N:N tách thành bảng trung gian Gvien_Khoa.",
    "tip": "Mẹo nhớ: Chuyển sang mô hình quan hệ, liên kết N:N tách thành bảng trung gian Gvien_Khoa."
  },
  {
    "id": 132,
    "originalNum": 132,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 62,
    "question": "Cho lược đồ ER trên, để chuyển đổi liên kết Giảng sang mô hình quan hệ ta phải thực hiện bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png",
    "options": [
      "3.",
      "4.",
      "5.",
      "6."
    ],
    "correctAnswer": 2,
    "explanation": "Bước 5 trong thuật toán 7 bước là chuyển đổi kiểu liên kết N:N.",
    "tip": "Mẹo nhớ: Bước 5 trong thuật toán 7 bước là chuyển đổi kiểu liên kết N:N."
  },
  {
    "id": 133,
    "originalNum": 133,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 63,
    "question": "Cho lược đồ ER trên, để chuyển đổi liên kết Thuộc sang mô hình quan hệ ta phải thực hiện bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_khoa.png",
    "options": [
      "3.",
      "4.",
      "5.",
      "6."
    ],
    "correctAnswer": 1,
    "explanation": "Bước 4 trong thuật toán 7 bước là chuyển đổi kiểu liên kết 1:N.",
    "tip": "Mẹo nhớ: Bước 4 trong thuật toán 7 bước là chuyển đổi kiểu liên kết 1:N."
  },
  {
    "id": 134,
    "originalNum": 134,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 64,
    "question": "Cho lược đồ ER trên, chuyển đổi lược đồ sang mô hình quan hệ ta được các quan hệ:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_mon.png",
    "options": [
      "Giáo viên, Giáo viên_thuộc_Khoa, Khoa.",
      "Khoa, Giáo viên.",
      "Khoa.",
      "Giáo viên."
    ],
    "correctAnswer": 0,
    "explanation": "Ánh xạ sinh ra 3 bảng: Giáo viên, Khoa và bảng liên kết trung gian.",
    "tip": "Mẹo nhớ: Ánh xạ sinh ra 3 bảng: Giáo viên, Khoa và bảng liên kết trung gian."
  },
  {
    "id": 135,
    "originalNum": 135,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 65,
    "question": "Cho lược đồ ER trên, chuyển đổi lược đồ sang mô hình quan hệ ta được các thuộc tính của quan hệ như sau:",
    "image": "/images/csdl-huong-doi-tuong/er_giaovien_mon.png",
    "options": [
      "Giáo viên(id_gv, hodem, ten, tuoi, id_k); Khoa(id_k, tenkhoa, sodienthoai).",
      "Giáo viên(id_gv, hoten, tuoi); Khoa(id_k, tenkhoa, sodienthoai).",
      "Gáo viên(id_gv, hoten, tuoi); Khoa(id_k, tenkhoa, sodienthoai, id_gv).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Khóa ngoại id_k của Khoa được đưa sang bảng Giáo viên, thuộc tính phức hợp họ tên được tách ra.",
    "tip": "Mẹo nhớ: Khóa ngoại id_k của Khoa được đưa sang bảng Giáo viên, thuộc tính phức hợp họ..."
  },
  {
    "id": 136,
    "originalNum": 136,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 66,
    "question": "Cho lược đồ ER trên, chuyển đổi lược đồ sang mô hình quan hệ ta được các thuộc tính của quan hệ như sau:",
    "image": "/images/csdl-huong-doi-tuong/er_truongkhoa_khoa.png",
    "options": [
      "Truongkhoa(id_tk, hodem, ten, tuoi); Khoa(id_k, tenkhoa, sodienthoai, id_tk).",
      "Truongkhoa(id_tk, hoten, tuoi, id_khoa); Khoa(id_k, tenkhoa, sodienthoai, id_tk).",
      "Truongkhoa(id_tk, hodem, ten, tuoi); Quanly(id_tk, id_khoa); Khoa(id_k, tenkhoa, sodienthoai, id_tk).",
      "Truongkhoa(id_tk, hodem, ten, tuoi, id_khoa), Khoa(id_k, tenkhoa, sodienthoai)."
    ],
    "correctAnswer": 0,
    "explanation": "Khóa của Trưởng khoa (id_tk) đưa sang bảng Khoa làm khóa ngoại đại diện quan hệ quản lý.",
    "tip": "Mẹo nhớ: Khóa của Trưởng khoa (id_tk) đưa sang bảng Khoa làm khóa ngoại đại diện quan ..."
  },
  {
    "id": 137,
    "originalNum": 137,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 67,
    "question": "Cho lược đồ ER trên, chuyển đổi lược đồ sang mô hình quan hệ ta áp dụng bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_truongkhoa_khoa.png",
    "options": [
      "3.",
      "4.",
      "5.",
      "7."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 3 trong quy trình chuyển đổi chuyên giải quyết các mối quan hệ 1:1.",
    "tip": "Mẹo nhớ: Bước 3 trong quy trình chuyển đổi chuyên giải quyết các mối quan hệ 1:1."
  },
  {
    "id": 138,
    "originalNum": 138,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 68,
    "question": "Hạt nhân của mô hình hướng đối tượng là:",
    "image": null,
    "options": [
      "Lớp.",
      "Quan hệ.",
      "Thực thể.",
      "Liên kết."
    ],
    "correctAnswer": 0,
    "explanation": "Lớp (Class) là đơn vị đóng gói cốt lõi và nền tảng của mô hình hướng đối tượng.",
    "tip": "Mẹo nhớ: Lớp (Class) là đơn vị đóng gói cốt lõi và nền tảng của mô hình hướng đối tượng."
  },
  {
    "id": 139,
    "originalNum": 139,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, sự liên kết giữa các lớp đối tượng thực hiện thông qua:",
    "image": null,
    "options": [
      "Liên kết.",
      "Kết nhập.",
      "Kế thừa và sự phụ thuộc.",
      "Tất cả các phương án đều đúng."
    ],
    "correctAnswer": 3,
    "explanation": "Hướng đối tượng thể hiện mối quan hệ phong phú qua kế thừa, kết tập và liên kết thuộc tính.",
    "tip": "Mẹo nhớ: Hướng đối tượng thể hiện mối quan hệ phong phú qua kế thừa, kết tập và liên k..."
  },
  {
    "id": 140,
    "originalNum": 140,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, mỗi quan hệ giữa các lớp được thể hiện như:",
    "image": null,
    "options": [
      "Kế thừa.",
      "Sự trừu tượng.",
      "Phương thức.",
      "Thuộc tính của lớp, gọi là thuộc tính quan hệ."
    ],
    "correctAnswer": 3,
    "explanation": "Mối quan hệ được cài đặt trực tiếp thành thuộc tính trỏ đối tượng (Relationship attribute).",
    "tip": "Mẹo nhớ: Mối quan hệ được cài đặt trực tiếp thành thuộc tính trỏ đối tượng (Relationsh..."
  },
  {
    "id": 141,
    "originalNum": 141,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, lớp A có thuộc tính mối quan hệ R với lớp B thì thuộc tính mối quan hệ R có:",
    "image": null,
    "options": [
      "Kiểu dữ liệu là lớp B.",
      "Kiểu dữ liệu cha được xác định.",
      "Kiểu dữ liệu quan hệ.",
      "Kiểu dữ liệu số nguyên."
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính liên kết tới lớp B sẽ mang kiểu dữ liệu là đối tượng tham chiếu của lớp B.",
    "tip": "Mẹo nhớ: Thuộc tính liên kết tới lớp B sẽ mang kiểu dữ liệu là đối tượng tham chiếu củ..."
  },
  {
    "id": 142,
    "originalNum": 142,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, lớp A có thuộc tính mối quan hệ R với lớp B, nếu mỗi đối tượng thuộc lớp A có quan hệ với nhiều đối tượng thuộc lớp B thì R được xem như thuộc tính:",
    "image": null,
    "options": [
      "Đa trị.",
      "Đơn trị.",
      "Phức hợp.",
      "Phát sinh."
    ],
    "correctAnswer": 0,
    "explanation": "Liên kết 1-nhiều chứa tập hợp nhiều phần tử nên được định kiểu đa trị.",
    "tip": "Mẹo nhớ: Liên kết 1-nhiều chứa tập hợp nhiều phần tử nên được định kiểu đa trị."
  },
  {
    "id": 143,
    "originalNum": 143,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, lớp A có thuộc tính mối quan hệ R với lớp B, và thuộc tính R là thuộc tính đa trị thì trong lớp A ta sẽ khai báo:",
    "image": null,
    "options": [
      "R: lớp B;",
      "R: set(lớp B);",
      "R: set(lớp A);",
      "R: lớp A;"
    ],
    "correctAnswer": 1,
    "explanation": "Đa trị trong mô hình đối tượng được bọc bằng từ khóa bộ sưu tập set(lớp B).",
    "tip": "Mẹo nhớ: Đa trị trong mô hình đối tượng được bọc bằng từ khóa bộ sưu tập set(lớp B)."
  },
  {
    "id": 144,
    "originalNum": 144,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 69,
    "question": "Trong mô hình hướng đối tượng, để khai báo thuộc tính phức ta sử dụng từ khóa:",
    "image": null,
    "options": [
      "Set;",
      "List;",
      "Bag;",
      "Tuple;"
    ],
    "correctAnswer": 3,
    "explanation": "Cấu trúc bản ghi/phức hợp gom nhiều trường được biểu diễn bằng Tuple.",
    "tip": "Mẹo nhớ: Cấu trúc bản ghi/phức hợp gom nhiều trường được biểu diễn bằng Tuple."
  },
  {
    "id": 145,
    "originalNum": 145,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 70,
    "question": "Trong mô hình hướng đối tượng, để khai báo thuộc tính bằng cấp ta khai báo như sau:",
    "image": null,
    "options": [
      "Bằng cấp: Tuple;",
      "Bằng cấp: Set;",
      "Bằng cấp: List;",
      "Bằng cấp: Bag;"
    ],
    "correctAnswer": 1,
    "explanation": "Bằng cấp là thuộc tính đa trị nên dùng Set.",
    "tip": "Mẹo nhớ: Bằng cấp là thuộc tính đa trị nên dùng Set."
  },
  {
    "id": 146,
    "originalNum": 146,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 70,
    "question": "Trong mô hình hướng đối tượng, gọi C1 là siêu lớp (superclass) của lớp C2 có nghĩa là:",
    "image": null,
    "options": [
      "C1 là cha của lớp C2;",
      "C1 là con của lớp C2;",
      "C1 là anh em của lớp C2;",
      "Tất cả đều sai;"
    ],
    "correctAnswer": 0,
    "explanation": "Superclass dịch chính xác là lớp cha / siêu lớp.",
    "tip": "Mẹo nhớ: Superclass dịch chính xác là lớp cha / siêu lớp."
  },
  {
    "id": 147,
    "originalNum": 147,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 70,
    "question": "Trong lược đồ CSDL hướng đối tượng, để mô tả quan hệ kế thừa (sự phân cấp lớp) ta sử dụng:",
    "image": null,
    "options": [
      "Cung nét dày dạng mũi tên;",
      "Cung nét mỏng dạng mũi tên;",
      "Cung nét dày;",
      "Cung nét mỏng;"
    ],
    "correctAnswer": 0,
    "explanation": "Cung nét dày hình mũi tên biểu diễn mối quan hệ kế thừa phân cấp.",
    "tip": "Mẹo nhớ: Cung nét dày hình mũi tên biểu diễn mối quan hệ kế thừa phân cấp."
  },
  {
    "id": 148,
    "originalNum": 148,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 71,
    "question": "Trong lược đồ CSDL hướng đối tượng, để mô tả mỗi quan hệ giữa các lớp bằng:",
    "image": null,
    "options": [
      "Cung nét dày dạng mũi tên;",
      "Cung nét mỏng dạng mũi tên;",
      "Cung nét dày;",
      "Cung nét mỏng;"
    ],
    "correctAnswer": 1,
    "explanation": "Cung nét mảnh dạng mũi tên biểu diễn mối quan hệ liên kết/tham chiếu thông thường.",
    "tip": "Mẹo nhớ: Cung nét mảnh dạng mũi tên biểu diễn mối quan hệ liên kết/tham chiếu thông th..."
  },
  {
    "id": 149,
    "originalNum": 149,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 71,
    "question": "Trong lược đồ CSDL hướng đối tượng, kiểu phạm vi được bảo vệ đánh dấu bằng dấu:",
    "image": null,
    "options": [
      "Dấu +.",
      "Dấu #.",
      "Dấu -.",
      "Dấu ~."
    ],
    "correctAnswer": 1,
    "explanation": "Ký hiệu chuẩn UML: # là protected (được bảo vệ), + là public, - là private.",
    "tip": "Mẹo nhớ: Ký hiệu chuẩn UML: # là protected (được bảo vệ), + là public, - là private."
  },
  {
    "id": 150,
    "originalNum": 150,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 71,
    "question": "Hãy cho biết, hình vẽ trên mô phỏng cho:",
    "image": "/images/csdl-huong-doi-tuong/ke_thua_boi_submarine.png",
    "options": [
      "Kế thừa bội.",
      "Kế thừa đơn.",
      "Sai vì sử dụng cung mũi tên.",
      "Tất cả các phương án đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Lớp Submarine kế thừa từ hai nhánh khác nhau (NuclearPoweredVehicle và WaterVehicle), tức là đa kế thừa (kế thừa bội).",
    "tip": "Mẹo nhớ: Lớp Submarine kế thừa từ hai nhánh khác nhau (NuclearPoweredVehicle và WaterV..."
  },
  {
    "id": 151,
    "originalNum": 151,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 72,
    "question": "Mối quan hệ kết tập là một kiểu kết hợp đặc biệt được sử dụng để:",
    "image": null,
    "options": [
      "Mô hình hóa mối quan hệ tổng thể – các thành phần của nó.",
      "Mô hình hóa mối quan hệ phân biệt độc lập giữa hai lớp đối tượng.",
      "Mô hình hóa mối quan hệ cá thể – thể hiện của hai lớp cha – con.",
      "Tất cả các phương án đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Quan hệ kết tập (Aggregation) biểu diễn ngữ nghĩa \"toàn thể - bộ phận\" (whole-part).",
    "tip": "Mẹo nhớ: Quan hệ kết tập (Aggregation) biểu diễn ngữ nghĩa \"toàn thể - bộ phận\" (whole..."
  },
  {
    "id": 152,
    "originalNum": 152,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 72,
    "question": "Kết tập là một kiểu kết hợp đặc biệt, gồm có:",
    "image": null,
    "options": [
      "Kết tập cơ sở, kết tập hợp thành.",
      "Kết tập cơ sở, kết tập hợp thành, kết tập phản xạ.",
      "Kết tập phản xạ, kết tập hợp thành.",
      "Kết tập phản xạ, kết tập hợp thành, kết tập bộ phận."
    ],
    "correctAnswer": 0,
    "explanation": "Kết tập gồm: Kết tập cơ sở (Aggregation) và Hợp thành chặt chẽ (Composition).",
    "tip": "Mẹo nhớ: Kết tập gồm: Kết tập cơ sở (Aggregation) và Hợp thành chặt chẽ (Composition)."
  },
  {
    "id": 153,
    "originalNum": 153,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 72,
    "question": "Cho lược đồ ER như trên, sau khi thực hiện chuyển đổi sang mô hình hướng đối tượng bằng quy tắc số 4 ta sẽ được lớp Người gồm các thuộc tính:",
    "image": "/images/csdl-huong-doi-tuong/er_nguoi_sinh_con.png",
    "options": [
      "id: allID, Hoten: String, Tuoi: Integer, Con: Set(Nguoi), Cha, Me: Nguoi.",
      "id: allID, Hoten: String, Tuoi: Integer, Cha, Me: Nguoi.",
      "id: allID, Hoten: String, Tuoi: Integer, Con: Set(Nguoi).",
      "id: allID, Hoten: String, Tuoi: Integer."
    ],
    "correctAnswer": 0,
    "explanation": "Con là đa trị Set(Nguoi), Cha, Me là đối tượng đơn Nguoi.",
    "tip": "Mẹo nhớ: Con là đa trị Set(Nguoi), Cha, Me là đối tượng đơn Nguoi."
  },
  {
    "id": 154,
    "originalNum": 154,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 73,
    "question": "Cho lược đồ ER như trên, sau khi thực hiện chuyển đổi sang mô hình quan hệ ta sẽ được quan hệ Người:",
    "image": "/images/csdl-huong-doi-tuong/er_nguoi_sinh_con.png",
    "options": [
      "Nguoi(id, hoten, tuoi, id_cha, id_me).",
      "Nguoi(id, hoten, tuoi, id_cha, id_me, id_con).",
      "Nguoi(id, hoten, tuoi, id_cha).",
      "Nguoi(id, hoten, tuoi)."
    ],
    "correctAnswer": 0,
    "explanation": "Bảng Người nhận thêm 2 trường khóa ngoại là id_cha và id_me.",
    "tip": "Mẹo nhớ: Bảng Người nhận thêm 2 trường khóa ngoại là id_cha và id_me."
  },
  {
    "id": 155,
    "originalNum": 155,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 74,
    "question": "Cho lược đồ ER như trên, sau khi thực hiện chuyển đổi sang mô hình hướng đối tượng ta sẽ được các lớp:",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "Giáo viên, Lớp, Môn học, Lịch dạy.",
      "Giáo viên, Lớp, Môn học.",
      "Giáo viên, Lịch dạy, Môn học.",
      "Giáo viên, Lịch dạy, Lớp."
    ],
    "correctAnswer": 0,
    "explanation": "Quan hệ 3 ngôi Dạy được chuyển thành lớp thứ 4: Lịch dạy.",
    "tip": "Mẹo nhớ: Quan hệ 3 ngôi Dạy được chuyển thành lớp thứ 4: Lịch dạy."
  },
  {
    "id": 156,
    "originalNum": 156,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 75,
    "question": "Cho lược đồ ER như trên, sau khi thực hiện chuyển đổi sang mô hình hướng đối tượng ta sẽ áp dụng quy tắc chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "5.",
      "4.",
      "3.",
      "2."
    ],
    "correctAnswer": 0,
    "explanation": "Chuyển đổi mối quan hệ đa nguyên (từ 3 thực thể trở lên) áp dụng Quy tắc 5.",
    "tip": "Mẹo nhớ: Chuyển đổi mối quan hệ đa nguyên (từ 3 thực thể trở lên) áp dụng Quy tắc 5."
  },
  {
    "id": 157,
    "originalNum": 157,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 76,
    "question": "Cho lược đồ ER như trên, sau khi thực hiện chuyển đổi sang mô hình hướng đối tượng ta sẽ áp dụng quy tắc chuyển đổi thứ 5, quy tắc này làm phát sinh thêm một lớp mới từ quan hệ Dạy gọi là Lịch Dạy, Lịch Dạy sẽ gồm những thuộc tính gì?",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "Thời gian: String, Giang: Giaovien, Gomco: Monhoc, Botri: Lop.",
      "Thời gian: String, Gomco: Monhoc, Botri: Lop.",
      "Giang: Giaovien, Gomco: Monhoc, Botri: Lop.",
      "Thời gian: String, Giang: Giaovien, Gomco: Monhoc."
    ],
    "correctAnswer": 0,
    "explanation": "Lớp mới chứa thuộc tính riêng Thoigian và 3 tham chiếu tới 3 lớp tham gia (Giang: Giaovien, Gomco: Monhoc, Botri: Lop).",
    "tip": "Mẹo nhớ: Lớp mới chứa thuộc tính riêng Thoigian và 3 tham chiếu tới 3 lớp tham gia (Gi..."
  },
  {
    "id": 158,
    "originalNum": 158,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 77,
    "question": "Cho lược đồ ER như trên, quan hệ Dạy được gọi là:",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "Quan hệ đa nguyên.",
      "Quan hệ nhị nguyên.",
      "Quan hệ phức hợp.",
      "Quan hệ đa trị."
    ],
    "correctAnswer": 0,
    "explanation": "Liên kết kết nối 3 thực thể (Giáo viên, Lớp, Môn học) gọi là liên kết đa nguyên.",
    "tip": "Mẹo nhớ: Liên kết kết nối 3 thực thể (Giáo viên, Lớp, Môn học) gọi là liên kết đa nguyên."
  },
  {
    "id": 159,
    "originalNum": 159,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 78,
    "question": "Cho lược đồ ER như trên, thực hiện chuyển đổi sang mô hình quan hệ ta sẽ được số thực thể là:",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "4.",
      "5.",
      "3.",
      "2."
    ],
    "correctAnswer": 0,
    "explanation": "Bao gồm 3 thực thể ban đầu cộng với 1 bảng được hình thành từ mối quan hệ đa nguyên, tổng cộng là 4.",
    "tip": "Mẹo nhớ: Bao gồm 3 thực thể ban đầu cộng với 1 bảng được hình thành từ mối quan hệ đa ..."
  },
  {
    "id": 160,
    "originalNum": 160,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 78,
    "question": "Cho lược đồ ER như trên, thực hiện chuyển đổi sang mô hình quan hệ sẽ phát sinh thêm một quan hệ mới là quan hệ Lịch dạy, quan hệ này gồm những thuộc tính:",
    "image": "/images/csdl-huong-doi-tuong/er_3_ngoi_day.png",
    "options": [
      "id_gv, id_lop, id_monhoc.",
      "id_gv, id_lop, id_monhoc, thoigian.",
      "id_lop, thoigian.",
      "id_lop, id_gv, id_monhoc, thoigian, hoten, sotiet."
    ],
    "correctAnswer": 1,
    "explanation": "Bảng trung gian gom đủ các khóa ngoại của 3 thực thể và thuộc tính riêng thoigian.",
    "tip": "Mẹo nhớ: Bảng trung gian gom đủ các khóa ngoại của 3 thực thể và thuộc tính riêng thoi..."
  },
  {
    "id": 161,
    "originalNum": 161,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 79,
    "question": "Chuyển mỗi thực thể thành một quan hệ là việc?",
    "image": null,
    "options": [
      "Chuyển tên thực thể thành tên quan hệ.",
      "Chuyển các thuộc tính của thực thể thành thuộc tính của quan hệ.",
      "Chuyển thuộc tính định danh của thực thể thành thuộc tính khoá của quan hệ.",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Đổi thực thể sang quan hệ bao gồm: đổi tên bảng, ánh xạ danh sách thuộc tính và đặt khóa chính.",
    "tip": "Mẹo nhớ: Đổi thực thể sang quan hệ bao gồm: đổi tên bảng, ánh xạ danh sách thuộc tính ..."
  },
  {
    "id": 162,
    "originalNum": 162,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 79,
    "question": "Với phiếu giao hàng trên ta tìm được những thực thể nào?",
    "image": "/images/csdl-huong-doi-tuong/phieu_giao_hang.png",
    "options": [
      "DM_KHACH, DM_HANG.",
      "MD_KHACH, DM_HANG, PHIEU_GIAO_HANG.",
      "Không có đáp án đúng.",
      "PHIEU_GIAO_HANG, DM_KHACH."
    ],
    "correctAnswer": 0,
    "explanation": "Từ biểu mẫu hóa đơn/phiếu giao tách ra 2 danh mục chính: Khách hàng và Hàng hóa.",
    "tip": "Mẹo nhớ: Từ biểu mẫu hóa đơn/phiếu giao tách ra 2 danh mục chính: Khách hàng và Hàng hóa."
  },
  {
    "id": 163,
    "originalNum": 163,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 80,
    "question": "Cho lược đồ ER như trên, các quan hệ sinh ra tại bước chuyển đổi thứ nhất từ mô hình ER sang mô hình quan hệ là:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "Bác sĩ, Chuyên khoa, Bệnh nhân.",
      "Bác sĩ, Chuyên khoa, Bệnh nhân, Liệu pháp điều trị.",
      "Bệnh nhân, Bác Sĩ, Liệu pháp điều trị.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 1 chuyển các thực thể mạnh thành quan hệ: Bác sĩ, Chuyên khoa, Bệnh nhân.",
    "tip": "Mẹo nhớ: Bước 1 chuyển các thực thể mạnh thành quan hệ: Bác sĩ, Chuyên khoa, Bệnh nhân."
  },
  {
    "id": 164,
    "originalNum": 164,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 81,
    "question": "Cho lược đồ ER như trên, các quan hệ sinh ra sau khi thực hiện bảy bước chuyển đổi từ mô hình ER sang mô hình quan hệ là:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "Bác sĩ, Chuyên khoa, Bệnh nhân.",
      "Bác sĩ, Chuyên khoa, Bệnh nhân, Bảng theo dõi điều trị.",
      "Bệnh nhân, Bác Sĩ, Liệu pháp điều trị.",
      "Tất cả đều đúng."
    ],
    "correctAnswer": 1,
    "explanation": "Quan hệ N:N Điều trị có thuộc tính phát sinh bảng thứ 4 là Bảng điều trị.",
    "tip": "Mẹo nhớ: Quan hệ N:N Điều trị có thuộc tính phát sinh bảng thứ 4 là Bảng điều trị."
  },
  {
    "id": 165,
    "originalNum": 165,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 82,
    "question": "Cho lược đồ ER như trên, các lớp đối tượng sinh ra sau khi thực hiện chuyển đổi từ mô hình ER sang mô hình hướng đối tượng là:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "Lớp đối tượng Bác sĩ, Lớp đối tượng Chuyên khoa, Lớp đối tượng Bệnh nhân.",
      "Lớp đối tượng Bác sĩ, Lớp đối tượng Chuyên khoa, Lớp đối tượng Bệnh nhân, Lớp đối tượng Bảng theo dõi điều trị.",
      "Lớp Bệnh nhân, Lớp Bác Sĩ, Lớp Liệu pháp điều trị.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Ánh xạ tương tự sang OODB tạo ra 4 lớp tương ứng.",
    "tip": "Mẹo nhớ: Ánh xạ tương tự sang OODB tạo ra 4 lớp tương ứng."
  },
  {
    "id": 166,
    "originalNum": 166,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 83,
    "question": "Cho lược đồ ER như trên, các lớp đối tượng sinh ra sau khi thực hiện chuyển đổi từ mô hình ER sang mô hình hướng đối tượng:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "Lớp đối tượng Bác sĩ, Lớp đối tượng Chuyên khoa, Lớp đối tượng Bệnh nhân.",
      "Lớp đối tượng Bác sĩ, Lớp đối tượng Chuyên khoa, Lớp đối tượng Bệnh nhân, Lớp đối tượng Bảng theo dõi điều trị.",
      "Lớp Bệnh nhân, Lớp Bác Sĩ, Lớp Liệu pháp điều trị.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 1,
    "explanation": "Trùng nội dung với Câu 165.",
    "tip": "Mẹo nhớ: Trùng nội dung với Câu 165."
  },
  {
    "id": 167,
    "originalNum": 167,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 84,
    "question": "Cho lược đồ ER trên, lược đồ quan hệ kết quả sau khi thực hiện chuyển đổi từ ER sang là:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "Bác Sĩ(Mã bs, Họ đêm, Tên, Số đt, Địa chỉ, mã ck), Bệnh nhân(Mã bn, Họ đêm, tên, địa chỉ, Bác sĩ theo dõi), Chuyên khoa(mã ck, Tên ck), Bảng điều trị (mã bn, mã bs, ngày đt, liệu pháp).",
      "Bác Sĩ(Mã bs, Họ đêm, Tên, Số đt, Địa chỉ), Bệnh nhân(Mã bn, Họ đêm, tên, địa chỉ), Chuyên khoa(mã ck, Tên ck), Bảng điều trị (mã bn, mã bs, ngày đt, liệu pháp).",
      "Bác Sĩ(Mã bs, Họ đêm, Tên, Số đt, Địa chỉ, mã ck), Bệnh nhân(Mã bn, Họ đêm, tên, địa chỉ), Chuyên khoa(mã ck, Tên ck), Bảng điều trị (mã bn, mã bs, ngày đt, liệu pháp).",
      "Không có phương án đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Đầy đủ các thuộc tính và khóa ngoại: mã ck nằm trong Bác sĩ, Bác sĩ theo dõi nằm trong Bệnh nhân, bảng Điều trị nhận khóa ghép.",
    "tip": "Mẹo nhớ: Đầy đủ các thuộc tính và khóa ngoại: mã ck nằm trong Bác sĩ, Bác sĩ theo dõi ..."
  },
  {
    "id": 168,
    "originalNum": 168,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 85,
    "question": "Cho lược đồ ER trên, kết quả sau khi thực hiện chuyển đổi từ ER sang quan hệ là: Bác Sĩ(Mã bs, Họ đêm, Tên, Số đt, Địa chỉ, mã ck), Bệnh nhân(Mã bn, Họ đêm, tên, địa chỉ, Bác sĩ theo dõi), Chuyên khoa(mã ck, Tên ck), Bảng điều trị (mã bn, mã bs, ngày đt, liệu pháp). Quan hệ Bảng điều trị sẽ được phát sinh tại bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "5.",
      "6.",
      "7.",
      "8."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 5 giải quyết các mối quan hệ nhiều-nhiều (N:M).",
    "tip": "Mẹo nhớ: Bước 5 giải quyết các mối quan hệ nhiều-nhiều (N:M)."
  },
  {
    "id": 169,
    "originalNum": 169,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 86,
    "question": "Cho lược đồ ER trên, thuộc tính mã ck được thêm vào quan hệ Bác Sĩ tại bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "4.",
      "5.",
      "6.",
      "7."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 4 giải quyết quan hệ 1:N (Chuyên khoa - Bác sĩ), đưa khóa ngoại vào bên N (Bác sĩ).",
    "tip": "Mẹo nhớ: Bước 4 giải quyết quan hệ 1:N (Chuyên khoa - Bác sĩ), đưa khóa ngoại vào bên ..."
  },
  {
    "id": 170,
    "originalNum": 170,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 87,
    "question": "Cho lược đồ ER trên, thuộc tính Bác sĩ theo dõi được thêm vào quan hệ Bệnh nhân tại bước chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png",
    "options": [
      "4.",
      "5.",
      "6.",
      "8."
    ],
    "correctAnswer": 0,
    "explanation": "Bước 4 xử lý liên kết 1:N (Bác sĩ - Bệnh nhân), đưa mã bác sĩ vào Bệnh nhân.",
    "tip": "Mẹo nhớ: Bước 4 xử lý liên kết 1:N (Bác sĩ - Bệnh nhân), đưa mã bác sĩ vào Bệnh nhân."
  },
  {
    "id": 171,
    "originalNum": 171,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 88,
    "question": "Ngôn ngữ DDL là:",
    "image": null,
    "options": [
      "Ngôn ngữ định nghĩa dữ liệu.",
      "Ngôn ngữ truy vấn dữ liệu.",
      "Ngôn ngữ định nghĩa cấu trúc.",
      "Tất cả các phương án đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "DDL viết tắt của Data Definition Language (Ngôn ngữ định nghĩa dữ liệu).",
    "tip": "Mẹo nhớ: DDL viết tắt của Data Definition Language (Ngôn ngữ định nghĩa dữ liệu)."
  },
  {
    "id": 172,
    "originalNum": 172,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 88,
    "question": "Một lớp mới có thể được định nghĩa bằng lệnh:",
    "image": null,
    "options": [
      "(make-class ClassName [:superclasses ListOfSuperClasses] [:attributes ListOfAttributes] [:methods ListOfMethodSpecs])",
      "Ngôn ngữ truy vấn dữ liệu.",
      "Ngôn ngữ định nghĩa cấu trúc.",
      "Tất cả các phương án đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Cú pháp khai báo lớp trong ODL/O2.",
    "tip": "Mẹo nhớ: Cú pháp khai báo lớp trong ODL/O2."
  },
  {
    "id": 173,
    "originalNum": 173,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 89,
    "question": "Ngôn ngữ DML là:",
    "image": null,
    "options": [
      "Ngôn ngữ thao tác dữ liệu.",
      "Ngôn ngữ truy vấn dữ liệu.",
      "Ngôn ngữ định nghĩa cấu trúc.",
      "Ngôn ngữ định nghĩa dữ liệu."
    ],
    "correctAnswer": 0,
    "explanation": "DML viết tắt của Data Manipulation Language (Ngôn ngữ thao tác dữ liệu).",
    "tip": "Mẹo nhớ: DML viết tắt của Data Manipulation Language (Ngôn ngữ thao tác dữ liệu)."
  },
  {
    "id": 174,
    "originalNum": 174,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 89,
    "question": "Ngôn ngữ DML là:",
    "image": null,
    "options": [
      "Ngôn ngữ cho phép khởi tạo, cập nhật, xóa các thể hiện riêng lẻ của lớp.",
      "Ngôn ngữ cho phép mô tả lược đồ đối với cơ sở dữ liệu hướng đối tượng.",
      "Cho phép đặc tả các giao dịch, điều khiển tính toàn vẹn ngữ nghĩa, sự cấp phép và quản lý truy cập các phương thức.",
      "Ngôn ngữ định nghĩa cấu trúc."
    ],
    "correctAnswer": 0,
    "explanation": "DML thực hiện thêm, sửa, xóa, truy xuất các đối tượng dữ liệu cụ thể.",
    "tip": "Mẹo nhớ: DML thực hiện thêm, sửa, xóa, truy xuất các đối tượng dữ liệu cụ thể."
  },
  {
    "id": 175,
    "originalNum": 175,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 89,
    "question": "Ngôn ngữ DDL là:",
    "image": null,
    "options": [
      "Ngôn ngữ cho phép khởi tạo, cập nhật, xóa các thể hiện riêng lẻ của lớp.",
      "Ngôn ngữ cho phép mô tả lược đồ đối với cơ sở dữ liệu hướng đối tượng.",
      "Cho phép đặc tả các giao dịch, điều khiển tính toàn vẹn ngữ nghĩa, sự cấp phép và quản lý truy cập các phương thức.",
      "Ngôn ngữ định nghĩa cấu trúc."
    ],
    "correctAnswer": 1,
    "explanation": "DDL dùng để mô tả lược đồ, cấu trúc bảng/lớp.",
    "tip": "Mẹo nhớ: DDL dùng để mô tả lược đồ, cấu trúc bảng/lớp."
  },
  {
    "id": 176,
    "originalNum": 176,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 89,
    "question": "Ngôn ngữ DCL là:",
    "image": null,
    "options": [
      "Ngôn ngữ cho phép khởi tạo, cập nhật, xóa các thể hiện riêng lẻ của lớp.",
      "Ngôn ngữ cho phép mô tả lược đồ đối với cơ sở dữ liệu hướng đối tượng.",
      "Cho phép đặc tả các giao dịch, điều khiển tính toàn vẹn ngữ nghĩa, sự cấp phép và quản lý truy cập các phương thức.",
      "Ngôn ngữ định nghĩa cấu trúc."
    ],
    "correctAnswer": 2,
    "explanation": "DCL (Data Control Language) quản lý giao dịch, cấp quyền và bảo mật dữ liệu.",
    "tip": "Mẹo nhớ: DCL (Data Control Language) quản lý giao dịch, cấp quyền và bảo mật dữ liệu."
  },
  {
    "id": 177,
    "originalNum": 177,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 89,
    "question": "Ngôn ngữ DCL là:",
    "image": null,
    "options": [
      "Ngôn ngữ thao tác dữ liệu.",
      "Ngôn ngữ truy vấn dữ liệu.",
      "Ngôn ngữ điều khiển dữ liệu.",
      "Ngôn ngữ định nghĩa dữ liệu."
    ],
    "correctAnswer": 2,
    "explanation": "DCL là viết tắt của Data Control Language (Ngôn ngữ điều khiển dữ liệu).",
    "tip": "Mẹo nhớ: DCL là viết tắt của Data Control Language (Ngôn ngữ điều khiển dữ liệu)."
  },
  {
    "id": 178,
    "originalNum": 178,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 90,
    "question": "Reeloop là:",
    "image": null,
    "options": [
      "Ngôn ngữ truy vấn hướng đối tượng.",
      "Hệ quản trị cơ sở dữ liệu hướng đối tượng.",
      "Chuẩn của ngôn ngữ truy vấn hướng đối tượng.",
      "Ngôn ngữ định nghĩa dữ liệu."
    ],
    "correctAnswer": 0,
    "explanation": "Reeloop là một ngôn ngữ truy vấn hướng đối tượng thử nghiệm trong hệ thống O2.",
    "tip": "Mẹo nhớ: Reeloop là một ngôn ngữ truy vấn hướng đối tượng thử nghiệm trong hệ thống O2."
  },
  {
    "id": 179,
    "originalNum": 179,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 90,
    "question": "Hệ thống O2 liên kết với thế giới CSDL bằng các chức năng:",
    "image": null,
    "options": [
      "Định danh đối tượng.",
      "Kiểu trừu tượng.",
      "Sự đóng gói.",
      "Tính kế thừa và sự ràng buộc.",
      "Tất cả các phương án đều đúng."
    ],
    "correctAnswer": 4,
    "explanation": "Hệ O2 hỗ trợ đầy đủ OID, trừu tượng hóa, đóng gói và kế thừa.",
    "tip": "Mẹo nhớ: Hệ O2 hỗ trợ đầy đủ OID, trừu tượng hóa, đóng gói và kế thừa."
  },
  {
    "id": 180,
    "originalNum": 180,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 90,
    "question": "OQL là ngôn ngữ:",
    "image": null,
    "options": [
      "Truy vấn đối tượng.",
      "Định nghĩa đối tượng.",
      "Cho phép sự đóng gói.",
      "Thể hiện tính kế thừa và sự ràng buộc.",
      "Tất cả các phương án đều đúng."
    ],
    "correctAnswer": 4,
    "explanation": "OQL tích hợp các đặc tính hướng đối tượng vào ngôn ngữ truy vấn.",
    "tip": "Mẹo nhớ: OQL tích hợp các đặc tính hướng đối tượng vào ngôn ngữ truy vấn."
  },
  {
    "id": 181,
    "originalNum": 181,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 90,
    "question": "Đầu vào của một truy vấn OQL là:",
    "image": null,
    "options": [
      "Một (hoặc nhiều hơn một) tập hợp các thể hiện của lớp được truy vấn hoặc các lớp trong đồ thị lược đồ của lớp được truy vấn.",
      "Tập hợp các lớp trong lược đồ hướng đối tượng.",
      "Tập hợp các đối tượng độc lập trong lược đồ hướng đối tượng.",
      "Một tập hợp các thể hiện thuộc lớp cơ sở hay một tập hợp các thể hiện thuộc các lớp trong đồ thị truy vấn."
    ],
    "correctAnswer": 0,
    "explanation": "Đầu vào truy vấn là tập thể hiện của lớp đích hoặc các lớp trong đồ thị liên kết.",
    "tip": "Mẹo nhớ: Đầu vào truy vấn là tập thể hiện của lớp đích hoặc các lớp trong đồ thị liên ..."
  },
  {
    "id": 182,
    "originalNum": 182,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 90,
    "question": "Đầu ra của một truy vấn OQL là:",
    "image": null,
    "options": [
      "Một (hoặc nhiều hơn một) tập hợp các thể hiện của lớp được truy vấn hoặc các lớp trong đồ thị lược đồ của lớp được truy vấn.",
      "Tập hợp các lớp trong lược đồ hướng đối tượng.",
      "Tập hợp các đối tượng độc lập trong lược đồ hướng đối tượng.",
      "Một tập hợp các thể hiện thuộc lớp cơ sở hay một tập hợp các thể hiện thuộc các lớp trong đồ thị truy vấn."
    ],
    "correctAnswer": 3,
    "explanation": "Kết quả đầu ra là tập hợp các thể hiện được lọc theo biểu thức đồ thị.",
    "tip": "Mẹo nhớ: Kết quả đầu ra là tập hợp các thể hiện được lọc theo biểu thức đồ thị."
  },
  {
    "id": 183,
    "originalNum": 183,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 91,
    "question": "Cho các lớp đối tượng trong lược đồ hướng đối tượng như sau: SELECT s.number FROM s IN Software Kết quả của câu lệnh truy vấn này là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về một tập hợp các số nguyên là thể hiện của thuộc tính mã số của các đối tượng phần mềm s.",
      "Trả về mã số của đối tượng s.",
      "Trả về thuộc tính mã số của lớp phần mềm.",
      "Trả về thuộc tính mã số của đối tượng s."
    ],
    "correctAnswer": 0,
    "explanation": "s.number trả về trường số nguyên mã số của các đối tượng phần mềm.",
    "tip": "Mẹo nhớ: s.number trả về trường số nguyên mã số của các đối tượng phần mềm."
  },
  {
    "id": 184,
    "originalNum": 184,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 92,
    "question": "Cho các lớp đối tượng trong lược đồ hướng đối tượng như trên. SELECT p FROM p IN s.team, s IN Software WHERE s.number = 111 Kết quả của câu lệnh truy vấn là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về một tập hợp các số nguyên là thể hiện của thuộc tính mã số của các đối tượng phần mềm s.",
      "Trả về tập hợp các đối tượng p (người lập trình) tham gia trong phần mềm có mã số là 111.",
      "Trả về tập hợp các đối tượng p có thuộc tính team của đối tượng s.",
      "Trả về thuộc tính mã số của đối tượng s."
    ],
    "correctAnswer": 1,
    "explanation": "Truy vấn duyệt p IN s.team với s.number = 111 để lấy các lập trình viên của phần mềm 111.",
    "tip": "Mẹo nhớ: Truy vấn duyệt p IN s.team với s.number = 111 để lấy các lập trình viên của p..."
  },
  {
    "id": 185,
    "originalNum": 185,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 92,
    "question": "Để truy cập đến các thành phần dữ liệu của một đối tượng trong CSDL hướng đối tượng phải thông qua:",
    "image": null,
    "options": [
      "Biểu thức đường dẫn.",
      "Tên lớp.",
      "Tên đối tượng.",
      "Thể hiện thuộc tính của đối tượng."
    ],
    "correctAnswer": 0,
    "explanation": "Truy cập thuộc tính lồng trong đối tượng bằng biểu thức đường dẫn (Path Expression).",
    "tip": "Mẹo nhớ: Truy cập thuộc tính lồng trong đối tượng bằng biểu thức đường dẫn (Path Expre..."
  },
  {
    "id": 186,
    "originalNum": 186,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 93,
    "question": "Nếu x là một đối tượng, a là một thuộc tính của đối tượng x, khi đó biểu thức đường dẫn để truy cập đến giá trị thuộc tính a của đối tượng x là:",
    "image": null,
    "options": [
      "x.a",
      "x::a",
      "x->a",
      "Tất cả các phương án đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Toán tử dấu chấm x.a dùng để truy xuất thuộc tính.",
    "tip": "Mẹo nhớ: Toán tử dấu chấm x.a dùng để truy xuất thuộc tính."
  },
  {
    "id": 187,
    "originalNum": 187,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 93,
    "question": "Nếu x là một đối tượng, r là một thuộc tính mối quan hệ, khi đó biểu thức đường dẫn x.r là:",
    "image": null,
    "options": [
      "Thể hiện kết nối của mối quan hệ khi truy vấn.",
      "Thể hiện truy xuất đến thuộc tính r của x.",
      "Thể hiện sự truy xuất từ đối tượng thuộc lớp khác đến thuộc tính r.",
      "Tất cả các phương án đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "x.r duyệt qua mối quan hệ để kết nối dữ liệu giữa hai lớp.",
    "tip": "Mẹo nhớ: x.r duyệt qua mối quan hệ để kết nối dữ liệu giữa hai lớp."
  },
  {
    "id": 188,
    "originalNum": 188,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 93,
    "question": "Cho truy vấn sau: SELECT p.name, p.role(p,s); FROM p IN Programmer, s IN p.works_on; WHERE s.number = 111 Ý nghĩa của biểu thức p.name là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về tên của đối tượng p.",
      "Trả về mã số của phần mềm.",
      "Trả về giá trị của hàm name.",
      "Trả về tập hợp các phần mềm s mà nhà lập trình p tham gia."
    ],
    "correctAnswer": 0,
    "explanation": "p.name trỏ tới thuộc tính tên của lập trình viên p.",
    "tip": "Mẹo nhớ: p.name trỏ tới thuộc tính tên của lập trình viên p."
  },
  {
    "id": 189,
    "originalNum": 189,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 93,
    "question": "Cho truy vấn sau: SELECT p.name, p.role(p,s); FROM p IN Programmer, s IN p.works_on; WHERE s.number = 111 Ý nghĩa của biểu thức s.number:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về tên của đối tượng p.",
      "Trả về mã số của phần mềm s.",
      "Trả về giá trị của hàm name.",
      "Trả về tập hợp các phần mềm s mà nhà lập trình p tham gia."
    ],
    "correctAnswer": 1,
    "explanation": "s.number trỏ tới mã số của phần mềm s.",
    "tip": "Mẹo nhớ: s.number trỏ tới mã số của phần mềm s."
  },
  {
    "id": 190,
    "originalNum": 190,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 94,
    "question": "Cho truy vấn sau: SELECT p.name, p.role(p,s); FROM p IN Programmer, s IN p.works_on; WHERE s.number = 111 Ý nghĩa của biểu thức p.role(p,s) là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về tên của đối tượng p.",
      "Trả về mã số của phần mềm s.",
      "Trả về giá trị của hàm role nói lên vai trò của nhà lập trình p trong phần mềm s.",
      "Trả về tập hợp các phần mềm s mà nhà lập trình p tham gia."
    ],
    "correctAnswer": 2,
    "explanation": "role(p,s) là phương thức tính toán trả về vai trò cụ thể của p trong dự án s.",
    "tip": "Mẹo nhớ: role(p,s) là phương thức tính toán trả về vai trò cụ thể của p trong dự án s."
  },
  {
    "id": 191,
    "originalNum": 191,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 94,
    "question": "Cho truy vấn sau: SELECT p.name, p.role(p,s); FROM p IN Programmer, s IN p.works_on; WHERE s.number = 111. Ý nghĩa của biểu thức p.work_on là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Trả về tên của đối tượng p.",
      "Trả về mã số của phần mềm s.",
      "Trả về giá trị của hàm role nói lên vai trò của nhà lập trình p trong phần mềm s.",
      "Trả về tập hợp các phần mềm s mà nhà lập trình p tham gia."
    ],
    "correctAnswer": 3,
    "explanation": "p.works_on là tập hợp kiểu Set(Software) lưu các dự án phần mềm mà p tham gia.",
    "tip": "Mẹo nhớ: p.works_on là tập hợp kiểu Set(Software) lưu các dự án phần mềm mà p tham gia."
  },
  {
    "id": 192,
    "originalNum": 192,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 94,
    "question": "OQL được chia thành:",
    "image": null,
    "options": [
      "2 loại.",
      "3 loại.",
      "4 loại.",
      "5 loại."
    ],
    "correctAnswer": 0,
    "explanation": "Chia làm 2 nhóm cơ bản: truy vấn đơn lớp và truy vấn đồ thị đa lớp.",
    "tip": "Mẹo nhớ: Chia làm 2 nhóm cơ bản: truy vấn đơn lớp và truy vấn đồ thị đa lớp."
  },
  {
    "id": 193,
    "originalNum": 193,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 94,
    "question": "OQL được chia thành:",
    "image": null,
    "options": [
      "Truy vấn trên một lớp đối tượng và truy vấn nối nhiều lớp trên một cấu trúc phân lớp.",
      "Truy vấn trên một lớp đối tượng và truy vấn trên nhiều lớp độc lập.",
      "Truy vấn trên các lớp đối tượng và truy vấn trên các thể hiện của lớp đối tượng.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Nội dung của 2 nhóm truy vấn OQL được nêu cụ thể tại phương án A.",
    "tip": "Mẹo nhớ: Nội dung của 2 nhóm truy vấn OQL được nêu cụ thể tại phương án A."
  },
  {
    "id": 194,
    "originalNum": 194,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 94,
    "question": "Cho cú pháp câu lệnh Select như sau: SELECT E(e) FROM e IN E WHERE C(e). Trong cú pháp lệnh trên thì e là:",
    "image": null,
    "options": [
      "Thể hiện của lớp.",
      "Biểu thức đường dẫn.",
      "Hàm của lớp.",
      "Tập các lớp."
    ],
    "correctAnswer": 0,
    "explanation": "e là biến duyệt qua từng thể hiện (instance) của lớp.",
    "tip": "Mẹo nhớ: e là biến duyệt qua từng thể hiện (instance) của lớp."
  },
  {
    "id": 195,
    "originalNum": 195,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 95,
    "question": "Cho cú pháp câu lệnh Select như sau: SELECT E(e) FROM e IN E WHERE C(e). Trong cú pháp lệnh trên thì E là:",
    "image": null,
    "options": [
      "Thể hiện của lớp.",
      "Biểu thức đường dẫn. Hoặc hàm của lớp.",
      "Tất cả đều sai.",
      "Tập các lớp."
    ],
    "correctAnswer": 1,
    "explanation": "E chỉ định nguồn tập hợp đối tượng hoặc hàm trả về tập hợp.",
    "tip": "Mẹo nhớ: E chỉ định nguồn tập hợp đối tượng hoặc hàm trả về tập hợp."
  },
  {
    "id": 196,
    "originalNum": 196,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 95,
    "question": "Cho cú pháp câu lệnh Select như sau: SELECT E(e) FROM e IN E WHERE C(e). Trong cú pháp trên thì mệnh đề From chỉ ra:",
    "image": null,
    "options": [
      "Thể hiện của lớp.",
      "Biểu thức đường dẫn. Hoặc hàm của lớp.",
      "Tập hợp các đối tượng truy vấn theo biểu thức đường dẫn E.",
      "Tập các lớp."
    ],
    "correctAnswer": 2,
    "explanation": "FROM xác định miền đối tượng cần quét.",
    "tip": "Mẹo nhớ: FROM xác định miền đối tượng cần quét."
  },
  {
    "id": 197,
    "originalNum": 197,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 95,
    "question": "Cho cú pháp câu lệnh Select như sau: SELECT E(e) FROM e IN E WHERE C(e). Trong cú pháp trên thì mệnh đề Where chỉ ra:",
    "image": null,
    "options": [
      "Thể hiện của lớp.",
      "Biểu thức đường dẫn. Hoặc hàm của lớp.",
      "Tập hợp các đối tượng truy vấn theo biểu thức đường dẫn E.",
      "Điều kiện truy vấn."
    ],
    "correctAnswer": 3,
    "explanation": "Mệnh đề WHERE luôn chứa biểu thức điều kiện lọc.",
    "tip": "Mẹo nhớ: Mệnh đề WHERE luôn chứa biểu thức điều kiện lọc."
  },
  {
    "id": 198,
    "originalNum": 198,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 95,
    "question": "Cho các lớp như trên: Câu truy vấn để hiển thị tên nhóm, số điện thoại và tên nhà quản lý của các nhóm lập trình của công ty là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT g.name, g.phone_no, g.manager.name FROM g In Group;",
      "SELECT g.name, g.phone_no, manager.name FROM g In Group;",
      "SELECT g.name, g.phone_no, g.manager.name FROM g In Programer.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Đúng cú pháp truy cập đường dẫn: g.name, g.phone_no, g.manager.name.",
    "tip": "Mẹo nhớ: Đúng cú pháp truy cập đường dẫn: g.name, g.phone_no, g.manager.name."
  },
  {
    "id": 199,
    "originalNum": 199,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 96,
    "question": "Cho các lớp như trên, hãy cho biết câu lệnh truy vấn sau: SELECT g.name, g.phone_no, g.manager.name FROM g In Group; Sai ở đâu:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "g.manager.name",
      "g in Group",
      "g.phone_no",
      "Câu lệnh truy vấn đúng không sai."
    ],
    "correctAnswer": 3,
    "explanation": "Câu lệnh viết hoàn toàn chuẩn xác theo OQL.",
    "tip": "Mẹo nhớ: Câu lệnh viết hoàn toàn chuẩn xác theo OQL."
  },
  {
    "id": 200,
    "originalNum": 200,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 97,
    "question": "Cho các lớp như trên, hãy cho biết câu lệnh truy vấn sau: SELECT p.name, p.group.name, p.phone_no FROM p IN Group WHERE p.floor = 2; Sai ở:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "g.manager.name",
      "p IN Group",
      "g.phone_no",
      "Câu lệnh truy vấn đúng không sai."
    ],
    "correctAnswer": 1,
    "explanation": "Biến p có thuộc tính floor thuộc lớp Programmer, viết p IN Group là gán sai tập đối tượng.",
    "tip": "Mẹo nhớ: Biến p có thuộc tính floor thuộc lớp Programmer, viết p IN Group là gán sai t..."
  },
  {
    "id": 201,
    "originalNum": 201,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 98,
    "question": "Cho các lớp như trên: Câu truy vấn để hiển thị tên, số điện thoại và tên nhóm của những nhà lập trình làm việc ở tầng 2 là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT p.name, p.group.name, p.phone_no FROM p IN Programmer WHERE p.floor = 2;",
      "SELECT p.name, group.name, p.phone_no FROM p IN Programmer WHERE p.floor = 2;",
      "SELECT p.name, programmer.group.name, p.phone_no FROM p IN Group WHERE p.floor = 2;",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Phải quét p IN Programmer và duyệt đường dẫn qua nhóm bằng p.group.name.",
    "tip": "Mẹo nhớ: Phải quét p IN Programmer và duyệt đường dẫn qua nhóm bằng p.group.name."
  },
  {
    "id": 202,
    "originalNum": 202,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 99,
    "question": "Cho các lớp như trên, hãy cho biết câu lệnh truy vấn sau: SELECT p.name, group.name, p.phone_no FROM p IN Programmer WHERE p.floor = 2; Sai ở:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "group.name",
      "p IN Group",
      "g.phone_no",
      "Câu lệnh truy vấn đúng không sai."
    ],
    "correctAnswer": 0,
    "explanation": "Viết thiếu biến đối tượng, phải là p.group.name chứ không thể gọi thẳng group.name.",
    "tip": "Mẹo nhớ: Viết thiếu biến đối tượng, phải là p.group.name chứ không thể gọi thẳng group..."
  },
  {
    "id": 203,
    "originalNum": 203,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 100,
    "question": "Cho các lớp như trên: Câu truy vấn liệt kê tên, số điện thoại của các nhà lập trình có mã số lớn hơn 111 và thuộc nhóm phân tích:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT p.name, p.phone_no FROM p IN Programmer; WHERE (p.group.name = ‘Analysisʼ) AND (p.number > 111);",
      "SELECT p.name, p.phone_no FROM p IN Programmer; WHERE (p.name = ‘Analysisʼ) AND (p.number > 111);",
      "SELECT p.name, p.phone_no FROM p IN Programmer; WHERE (p.name = ‘Analysisʼ) AND (p.group > 111);",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "explanation": "Lọc đúng: p.group.name = 'Analysis' và p.number > 111.",
    "tip": "Mẹo nhớ: Lọc đúng: p.group.name = 'Analysis' và p.number > 111."
  },
  {
    "id": 204,
    "originalNum": 204,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 101,
    "question": "Cho các lớp như trên, cho câu lệnh truy vấn: SELECT p.name, p.phone_no FROM p IN Programmer; WHERE (p.group.name = ‘Analysisʼ) AND (p.number > 111); Câu lệnh sai ở:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Sai tại p.name;",
      "Sai ở p IN Programmer;",
      "Sai ở p.phone_no",
      "Tất cả đều sai."
    ],
    "correctAnswer": 3,
    "explanation": "Câu lệnh đúng ngữ pháp logic nên các lý do bắt bẻ ở A, B, C đều sai.",
    "tip": "Mẹo nhớ: Câu lệnh đúng ngữ pháp logic nên các lý do bắt bẻ ở A, B, C đều sai."
  },
  {
    "id": 205,
    "originalNum": 205,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 102,
    "question": "Trong truy vấn OQL cho phép truy vấn tối đa:",
    "image": null,
    "options": [
      "1 lớp đối tượng",
      "2 lớp đối tượng",
      "3 lớp đối tượng",
      "Nhiều lớp đối tượng tùy theo sự phân cấp lớp."
    ],
    "correctAnswer": 3,
    "explanation": "OQL không giới hạn cứng số lượng lớp kết nối mà phụ thuộc vào đồ thị tham chiếu.",
    "tip": "Mẹo nhớ: OQL không giới hạn cứng số lượng lớp kết nối mà phụ thuộc vào đồ thị tham chiếu."
  },
  {
    "id": 206,
    "originalNum": 206,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 102,
    "question": "Cho các lớp đối tượng như trên. Để hiển thị mã số, tên nhóm của các nhà lập trình tham gia trong dự án phần mềm số 101 và vai trò của họ trong dự án đó ta chọn câu lệnh:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT p.number, p.name, p.group.name, p.role(p, s) FROM p IN Programmer, s IN Software WHERE (s.number = 101) AND (s IN p.works_on);",
      "SELECT p.number, p.name, p.group.name, p.role(p, s) FROM p IN Programmer, s IN Software WHERE (p.number = 101) AND (s IN p.works_on);",
      "SELECT p.number, p.name, p.group, p.role(p, s) FROM p IN Programmer, s IN Software WHERE (s.number = 101) AND (s IN p.works_on);",
      "SELECT p.number, p.name, p.group.name, role(p, s) FROM p IN Programmer, s IN Software WHERE (s.number = 101) AND (s IN p.works_on);"
    ],
    "correctAnswer": 0,
    "explanation": "Đúng điều kiện dự án s.number = 101, ràng buộc tham gia s IN p.works_on và gọi hàm p.role(p, s).",
    "tip": "Mẹo nhớ: Đúng điều kiện dự án s.number = 101, ràng buộc tham gia s IN p.works_on và gọ..."
  },
  {
    "id": 207,
    "originalNum": 207,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 103,
    "question": "Cho các lớp đối tượng như trên. Và câu lệnh OQL như sau: SELECT p.number, p.name, p.group, p.role(p, s) FROM p IN Programmer, s IN Software WHERE (s.number = 101) AND (s IN p.works_on); câu lệnh sai ở:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Câu lệnh không sai",
      "Sai tại p.group",
      "Sai tại p IN Programmer",
      "Sai tại s IN Software."
    ],
    "correctAnswer": 1,
    "explanation": "p.group trả về nguyên đối tượng lớp Group, muốn in tên nhóm phải gọi thuộc tính con p.group.name.",
    "tip": "Mẹo nhớ: p.group trả về nguyên đối tượng lớp Group, muốn in tên nhóm phải gọi thuộc tí..."
  },
  {
    "id": 208,
    "originalNum": 208,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 104,
    "question": "Cho các lớp đối tượng như trên. Và câu lệnh OQL như sau: SELECT p.number, p.name, p.group, p.role(p, s) FROM p IN Programmer, s IN Software WHERE (s.number = 101) AND (s IN p.works_on); Câu lệnh này sẽ hiển thị mã số, tên, tên nhóm các nhà lập trình tham gia trong dự án phần mềm số 101 và vai trò của họ trong dự án. Tuy nhiên câu lệnh này bị lỗi tại p.group cần sửa lại là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Câu lệnh không sai",
      "p.group.name",
      "p IN Software",
      "s IN Programmer."
    ],
    "correctAnswer": 1,
    "explanation": "Giải pháp sửa lỗi là trỏ tiếp tới thuộc tính chuỗi p.group.name.",
    "tip": "Mẹo nhớ: Giải pháp sửa lỗi là trỏ tiếp tới thuộc tính chuỗi p.group.name."
  },
  {
    "id": 209,
    "originalNum": 209,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 105,
    "question": "Cho các lớp đối tượng như trên. Và câu lệnh OQL như sau: SELECT p.name, p.phone_no, p.group.name FROM p IN Programmer, s IN Software WHERE (p.number = 111) AND NOT(s IN p.works_on); Câu lệnh này sẽ hiển thị tên, số điện thoại, tên nhóm của các nhà lập trình không làm việc ở dự án phần mềm số 111. Tuy nhiên câu lệnh này bị lỗi tại:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Tất cả các phương án",
      "p.number = 111",
      "s IN p.work_on",
      "s IN Software."
    ],
    "correctAnswer": 1,
    "explanation": "Số 111 là mã của dự án phần mềm (s.number = 111), không phải mã của lập trình viên (p.number).",
    "tip": "Mẹo nhớ: Số 111 là mã của dự án phần mềm (s.number = 111), không phải mã của lập trình..."
  },
  {
    "id": 210,
    "originalNum": 210,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 106,
    "question": "Cho các lớp đối tượng như trên. Và câu lệnh OQL như sau: SELECT p.name, p.phone_no, p.group.name FROM p IN Programmer, s IN Software WHERE (p.number = 111) AND NOT(s IN p.works_on); Câu lệnh này sẽ hiển thị tên, số điện thoại, tên nhóm của các nhà lập trình không làm việc ở dự án phần mềm số 111. Tuy nhiên câu lệnh này bị lỗi tại điều kiện Where cần sửa lại là:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "Không có phương án đúng",
      "s.number = 111",
      "s IN s.work_on",
      "s IN Group."
    ],
    "correctAnswer": 1,
    "explanation": "Cần sửa lại thành s.number = 111.",
    "tip": "Mẹo nhớ: Cần sửa lại thành s.number = 111."
  },
  {
    "id": 211,
    "originalNum": 211,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 107,
    "question": "Cho các lớp đối tượng như trên. Để hiển thị tên, số điện thoại, tên nhóm, của các nhà lập trình không làm việc ở dự án phần mềm số 111. Ta chọn phương án nào trong các phương án sau:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT p.name, p.phone_no, p.group.name FROM p IN Programmer, s IN Software WHERE (s.number = 111) AND NOT(s IN p.works_on);",
      "SELECT p.name, p.phone_no, p.group.name FROM p IN Programmer, s IN Software WHERE (p.number = 111) AND NOT(s IN p.works_on);",
      "SELECT p.name, p.phone_no, s.group.name FROM p IN Programmer, s IN Software WHERE (p.number = 111) AND NOT(s IN p.works_on);",
      "SELECT p.name, p.phone_no, p.group.name FROM p IN Programmer, s IN Software WHERE (p.number = 111) AND NOT(s IN s.works_on);"
    ],
    "correctAnswer": 0,
    "explanation": "Mệnh đề chính xác: (s.number = 111) AND NOT(s IN p.works_on).",
    "tip": "Mẹo nhớ: Mệnh đề chính xác: (s.number = 111) AND NOT(s IN p.works_on)."
  },
  {
    "id": 212,
    "originalNum": 212,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 108,
    "question": "Cho các lớp đối tượng như trên. Liệt kê mã số, tên, kinh phí của các dự án phần mềm sau năm 1997 do nhà lập trình có mã số 111 quản lý. Ta chọn phương án nào trong các phương án sau:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "SELECT s.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997);",
      "SELECT p.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997);",
      "SELECT s.number, p.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997);",
      "SELECT s.number, s.name, p.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997);"
    ],
    "correctAnswer": 0,
    "explanation": "Lấy thông tin dự án s.number, s.name, s.budget do lập trình viên mã 111 quản lý sau năm 1997.",
    "tip": "Mẹo nhớ: Lấy thông tin dự án s.number, s.name, s.budget do lập trình viên mã 111 quản ..."
  },
  {
    "id": 213,
    "originalNum": 213,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 109,
    "question": "Cho các lớp đối tượng như trên. Liệt kê mã số, tên, kinh phí của các dự án phần mềm sau năm 1997 do nhà lập trình có mã số 111 quản lý. Ta có câu lệnh OQL sau: SELECT s.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (s.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997); Tuy nhiên câu lệnh trên bị lỗi tại:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "s.name",
      "s.number=111",
      "p IN s.team",
      "role(p,s)= ‘Manageʼ"
    ],
    "correctAnswer": 1,
    "explanation": "Đề bài yêu cầu mã số 111 là của lập trình viên, nhưng câu lệnh lại gán s.number = 111 (mã phần mềm).",
    "tip": "Mẹo nhớ: Đề bài yêu cầu mã số 111 là của lập trình viên, nhưng câu lệnh lại gán s.numb..."
  },
  {
    "id": 214,
    "originalNum": 214,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 110,
    "question": "Cho các lớp đối tượng như trên. Liệt kê mã số, tên, kinh phí của các dự án phần mềm sau năm 1997 do nhà lập trình có mã số 111 quản lý. Ta có câu lệnh OQL sau: SELECT s.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p) = ‘Manageʼ) AND (year(s.date) >1997); Tuy nhiên câu lệnh trên bị lỗi tại:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "s.name",
      "p.number=111",
      "p IN s.team",
      "role(p)= ‘Manageʼ"
    ],
    "correctAnswer": 3,
    "explanation": "Hàm role nhận 2 tham số role(p, s) chứ không phải 1 tham số.",
    "tip": "Mẹo nhớ: Hàm role nhận 2 tham số role(p, s) chứ không phải 1 tham số."
  },
  {
    "id": 215,
    "originalNum": 215,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 110,
    "question": "Cho các lớp đối tượng như trên. Liệt kê mã số, tên, kinh phí của các dự án phần mềm sau năm 1997 do nhà lập trình có mã số 111 quản lý. Ta có câu lệnh OQL sau: SELECT s.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (s IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(s.date) >1997); Tuy nhiên câu lệnh trên bị lỗi tại:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "s.name",
      "p.number=111",
      "s IN s.team",
      "role(p,s)= ‘Manageʼ"
    ],
    "correctAnswer": 2,
    "explanation": "Viết sai thành s IN s.team, đúng phải là kiểm tra lập trình viên p IN s.team.",
    "tip": "Mẹo nhớ: Viết sai thành s IN s.team, đúng phải là kiểm tra lập trình viên p IN s.team."
  },
  {
    "id": 216,
    "originalNum": 216,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 110,
    "question": "Cho các lớp đối tượng như trên. Liệt kê mã số, tên, kinh phí của các dự án phần mềm sau năm 1997 do nhà lập trình có mã số 111 quản lý. Ta có câu lệnh OQL sau: SELECT s.number, s.name, s.budget FROM s IN Software, p IN Programmer WHERE (p.number = 111) AND (p IN s.team) AND (role(p,s) = ‘Manageʼ) AND (year(p.date) >1997); Tuy nhiên câu lệnh trên bị lỗi tại:",
    "image": "/images/csdl-huong-doi-tuong/oql_classes_schema.png",
    "options": [
      "year(p.date)>1997",
      "p.number=111",
      "p IN s.team",
      "role(p,s)= ‘Manageʼ"
    ],
    "correctAnswer": 0,
    "explanation": "Trường ngày tạo date nằm ở lớp phần mềm s, viết p.date là sai vì lớp Programmer không có trường này.",
    "tip": "Mẹo nhớ: Trường ngày tạo date nằm ở lớp phần mềm s, viết p.date là sai vì lớp Programm..."
  },
  {
    "id": 217,
    "originalNum": 217,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 111,
    "question": "Hãy cho biết đặc trưng của OQL:",
    "image": null,
    "options": [
      "OQL hỗ trợ kiểu phong phú hơn.",
      "OQL có thể tích hợp với các tính năng của ngôn ngữ lập trình hướng đối tượng như Smalltalk, C++, Java",
      "Truy vấn trên tất cả các thể hiện thuộc lớp chỉ ra trong đồ thị truy vấn",
      "Tất cả các phương án"
    ],
    "correctAnswer": 3,
    "explanation": "Tất cả các câu trên đều mô tả đúng các ưu điểm đặc trưng của OQL.",
    "tip": "Mẹo nhớ: Tất cả các câu trên đều mô tả đúng các ưu điểm đặc trưng của OQL."
  },
  {
    "id": 218,
    "originalNum": 218,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 111,
    "question": "Cho lớp Giao viên như sau: Class GIAOVIEN properties OID: ID; Hoten: String; Tuoi: Integer; Sothich: Set(String); Thuoc: KHOA; Giang: Set(MONHOC); Diachi: Tuple(Sonha: Integer; Duong: String; Thanhpho: String); operations ....... End GIAOVIEN. OID được gọi là thuộc tính:",
    "image": null,
    "options": [
      "Định danh.",
      "Khóa",
      "Thuộc tính đa trị",
      "Thuộc tính mỗi quan hệ"
    ],
    "correctAnswer": 0,
    "explanation": "OID (Object Identifier) là định danh đối tượng duy nhất.",
    "tip": "Mẹo nhớ: OID (Object Identifier) là định danh đối tượng duy nhất."
  },
  {
    "id": 219,
    "originalNum": 219,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 111,
    "question": "Cho lớp Giao viên như sau: Class GIAOVIEN properties OID: ID; Hoten: String; Tuoi: Integer; Sothich: Set(String); Thuoc: KHOA; Giang: Set(MONHOC); Diachi: Tuple(Sonha: Integer; Duong: String; Thanhpho: String); operations ....... End GIAOVIEN. Sothich được gọi là thuộc tính:",
    "image": null,
    "options": [
      "Định danh.",
      "Khóa",
      "Thuộc tính đa trị",
      "Thuộc tính mỗi quan hệ"
    ],
    "correctAnswer": 2,
    "explanation": "Sothich: Set(String) là kiểu tập hợp nên là thuộc tính đa trị.",
    "tip": "Mẹo nhớ: Sothich: Set(String) là kiểu tập hợp nên là thuộc tính đa trị."
  },
  {
    "id": 220,
    "originalNum": 220,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 112,
    "question": "Cho lớp Giao viên như sau: Class GIAOVIEN properties OID: ID; Hoten: String; Tuoi: Integer; Sothich: Set(String); Thuoc: KHOA; Giang: Set(MONHOC); Diachi: Tuple(Sonha: Integer; Duong: String; Thanhpho: String); operations ....... End GIAOVIEN. Thuoc được gọi là thuộc tính:",
    "image": null,
    "options": [
      "Định danh.",
      "Khóa",
      "Thuộc tính đa trị",
      "Thuộc tính mỗi quan hệ"
    ],
    "correctAnswer": 3,
    "explanation": "Thuoc: KHOA tham chiếu sang lớp khác nên là thuộc tính quan hệ.",
    "tip": "Mẹo nhớ: Thuoc: KHOA tham chiếu sang lớp khác nên là thuộc tính quan hệ."
  },
  {
    "id": 221,
    "originalNum": 221,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 113,
    "question": "Cho lớp Giao viên như sau: Class GIAOVIEN properties OID: ID; Hoten: String; Tuoi: Integer; Sothich: Set(String); Thuoc: KHOA; Giang: Set(MONHOC); Diachi: Tuple(Sonha: Integer; Duong: String; Thanhpho: String); operations ....... End GIAOVIEN. Diachi được gọi là thuộc tính:",
    "image": null,
    "options": [
      "Định danh.",
      "Phức hợp",
      "Thuộc tính đa trị",
      "Thuộc tính mỗi quan hệ"
    ],
    "correctAnswer": 1,
    "explanation": "Tuple(...) gom nhiều trường nhỏ cấu thành nên là thuộc tính phức hợp.",
    "tip": "Mẹo nhớ: Tuple(...) gom nhiều trường nhỏ cấu thành nên là thuộc tính phức hợp."
  },
  {
    "id": 222,
    "originalNum": 222,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 113,
    "question": "Cho các lớp đối tượng như trên. Câu lệnh truy vấn sau: SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.DiemTB >= 7 Làm nhiệm vụ:",
    "image": null,
    "options": [
      "Liệt kê tên những sinh viên đã tốt nghiệp có điểm trung bình >=7",
      "Liệt kê tên những sinh viên đã tốt nghiệp",
      "Liệt kê tên những sinh viên có trong bảng SV_Tốt nghiệp và có điểm trung bình >=7",
      "Câu lệnh sai cú pháp"
    ],
    "correctAnswer": 0,
    "explanation": "Điều kiện p.DiemTB >= 7 lọc đúng tên sinh viên đạt chuẩn tốt nghiệp có điểm từ 7 trở lên.",
    "tip": "Mẹo nhớ: Điều kiện p.DiemTB >= 7 lọc đúng tên sinh viên đạt chuẩn tốt nghiệp có điểm t..."
  },
  {
    "id": 223,
    "originalNum": 223,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 114,
    "question": "Cho các lớp đối tượng như trên. Câu lệnh truy vấn sau: SELECT Name FROM p in SV_TOTNGHIEP WHERE p.DiemTB >= 7 Câu lệnh trên sai ở:",
    "image": null,
    "options": [
      "Không có lỗi sai",
      "Sai ở Select Name",
      "Sai ở p in SV_TOTNGHIÊP",
      "Sai ở mệnh đề Where"
    ],
    "correctAnswer": 1,
    "explanation": "Thiếu tiền tố biến đối tượng, phải viết p.Name thay vì viết trơ trọi Name.",
    "tip": "Mẹo nhớ: Thiếu tiền tố biến đối tượng, phải viết p.Name thay vì viết trơ trọi Name."
  },
  {
    "id": 224,
    "originalNum": 224,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 114,
    "question": "Cho các lớp đối tượng như trên. Để hiển thị ra tên những sinh viên đã tốt nghiệp với điểm trung bình >=8 ta chọn câu lệnh nào?",
    "image": null,
    "options": [
      "SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.DiemTB >= 7",
      "SELECT s.Name FROM p in SV_TOTNGHIEP WHERE p.DiemTB >= 7",
      "SELECT Name FROM p in SV_TOTNGHIEP WHERE DiemTB >= 7",
      "SELECT Name FROM SV_TOTNGHIEP WHERE p.DiemTB >= 7"
    ],
    "correctAnswer": 0,
    "explanation": "Cú pháp đúng nhất trong các phương án là câu có tiền tố đối tượng p.Name và p.DiemTB (đề bài in 8 nhưng các phương án dùng mốc 7 theo mẫu).",
    "tip": "Mẹo nhớ: Cú pháp đúng nhất trong các phương án là câu có tiền tố đối tượng p.Name và p..."
  },
  {
    "id": 225,
    "originalNum": 225,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 114,
    "question": "Cho các lớp đối tượng như trên. Để hiển thị ra tên những sinh viên đã tốt nghiệp mà trưởng khoa quản lý sinh viên đó là Le An ta chọn câu lệnh:",
    "image": null,
    "options": [
      "SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.Khoa.Truongkhoa.Hoten = ‘Le Anʼ",
      "SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.Khoa.Hoten = ‘Le An'",
      "SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.Khoa.Truongkhoa = ‘Le Anʼ",
      "SELECT p.Name FROM p in SV_TOTNGHIEP WHERE p.Truongkhoa.Hoten = ‘Le Anʼ"
    ],
    "correctAnswer": 0,
    "explanation": "Dùng chuỗi đường dẫn điều hướng chính xác: p.Khoa.Truongkhoa.Hoten = 'Le An'.",
    "tip": "Mẹo nhớ: Dùng chuỗi đường dẫn điều hướng chính xác: p.Khoa.Truongkhoa.Hoten = 'Le An'."
  },
  {
    "id": 226,
    "originalNum": 226,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 114,
    "question": "Cho các lớp đối tượng như trên. Để liệt kê ra tên những giáo viên có sở thích là Xem TV ta chọn câu lệnh:",
    "image": null,
    "options": [
      "SELECT p.Name FROM p in GIAOVIEN WHERE ‘xem TVʼ in p.Sothich",
      "SELECT Name FROM p in GIAOVIEN WHERE ‘xem TVʼ in p.Sothich",
      "SELECT p.Name FROM GIAOVIEN WHERE ‘xem TVʼ in p.Sothich",
      "SELECT p.Name FROM p in GIAOVIEN WHERE Sothich = ‘xem TVʼ"
    ],
    "correctAnswer": 0,
    "explanation": "Kiểm tra phần tử trong tập Set dùng toán tử: 'xem TV' in p.Sothich.",
    "tip": "Mẹo nhớ: Kiểm tra phần tử trong tập Set dùng toán tử: 'xem TV' in p.Sothich."
  },
  {
    "id": 227,
    "originalNum": 227,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 114,
    "question": "Cho các lớp đối tượng như trên. Cho câu lệnh truy vấn liệt kê tất cả tên giáo viên có sở thích là xem tivi như sau: SELECT p.Name FROM p in GIAOVIEN WHERE ‘xem TVʼ in p.Sothich Hãy cho biết câu lệnh trên sai ở đâu?",
    "image": null,
    "options": [
      "Sai ở mệnh đề Where",
      "Sai ở mệnh đề From",
      "Sai ở mệnh đề Select",
      "Câu lệnh trên đúng"
    ],
    "correctAnswer": 3,
    "explanation": "Câu lệnh OQL viết đúng toàn bộ cú pháp.",
    "tip": "Mẹo nhớ: Câu lệnh OQL viết đúng toàn bộ cú pháp."
  },
  {
    "id": 228,
    "originalNum": 228,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 115,
    "question": "Cho các lớp đối tượng như trên. Cho câu lệnh truy vấn liệt kê tên của những sinh viên đã tốt nghiệp mà tuổi của sinh viên đó lớn hơn tuổi của giáo viên hướng dẫn: SELECT p.Name FROM p in SV_TOTNGHIEP, WHERE p.Tuoi > f.Tuoi Hãy cho biết câu lệnh trên sai ở:",
    "image": null,
    "options": [
      "Sai ở mệnh đề Where",
      "Sai ở mệnh đề From",
      "Sai ở mệnh đề Select",
      "Câu lệnh trên đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Mệnh đề FROM bị kết thúc lửng bằng dấu phẩy và chưa khai báo biến f.",
    "tip": "Mẹo nhớ: Mệnh đề FROM bị kết thúc lửng bằng dấu phẩy và chưa khai báo biến f."
  },
  {
    "id": 229,
    "originalNum": 229,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 115,
    "question": "Cho các lớp đối tượng như trên. Cho câu lệnh truy vấn liệt kê tên của những sinh viên đã tốt nghiệp mà tuổi của sinh viên đó lớn hơn tuổi của giáo viên hướng dẫn SELECT p.Name FROM p in SV_TOTNGHIEP, WHERE p.Tuoi > f.Tuoi Câu lệnh truy vấn sai tại mệnh đề From cần sửa là:",
    "image": null,
    "options": [
      "FROM p in SV_TOTNGHIEP, f in p.GVhuongdan",
      "FROM SV_TOTNGHIEP, GVhuongdan",
      "FROM p in SV_TOTNGHIEP, f in GVhuongdan",
      "FROM SV_TOTNGHIEP,"
    ],
    "correctAnswer": 0,
    "explanation": "Cần định nghĩa f thông qua tập giáo viên hướng dẫn của sinh viên: f in p.GVhuongdan.",
    "tip": "Mẹo nhớ: Cần định nghĩa f thông qua tập giáo viên hướng dẫn của sinh viên: f in p.GVhu..."
  },
  {
    "id": 230,
    "originalNum": 230,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 115,
    "question": "Cho các lớp đối tượng như trên. Cho câu lệnh truy vấn SELECT p.Name FROM p in SV_TOTNGHIEP, f in p.GVhuongdan WHERE p.Tuoi > f. Tuoi Kết quả của câu lệnh truy vấn trên là:",
    "image": null,
    "options": [
      "Liệt kê tên những sinh viên đã tốt nghiệp mà có tuổi lớn hơn tuổi của giáo viên hướng dẫn",
      "Liệt kê những sinh viên đã tốt nghiệp mà có tuổi nhỏ hơn tuổi của giáo viên hướng dẫn",
      "Liệt kê tên của những giáo viên mà có tuổi nhỏ hơn tuổi của sinh viên mình hướng dẫn"
    ],
    "correctAnswer": 0,
    "explanation": "Ý nghĩa đúng theo biểu thức điều kiện p.Tuoi > f.Tuoi.",
    "tip": "Mẹo nhớ: Ý nghĩa đúng theo biểu thức điều kiện p.Tuoi > f.Tuoi."
  },
  {
    "id": 231,
    "originalNum": 231,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 115,
    "question": "Cho lược đồ ER như trên. Để chuyển đổi mối quan hệ phản xạ như trên ta sử dụng quy tắc chuyển đổi thứ:",
    "image": "/images/csdl-huong-doi-tuong/er_nguoi_sinh_con.png",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 3,
    "explanation": "Quan hệ phản xạ được quy định theo Quy tắc 4 của bài học.",
    "tip": "Mẹo nhớ: Quan hệ phản xạ được quy định theo Quy tắc 4 của bài học."
  },
  {
    "id": 232,
    "originalNum": 232,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 116,
    "question": "Sự dư thừa dữ liệu là?",
    "image": null,
    "options": [
      "Một dữ liệu nào đó được lưu trữ đi lưu trữ lại ở nhiều nơi trong cùng một CSDL.",
      "Là lưu trữ những dữ liệu không liên quan gì đến hệ thống.",
      "Là các file được tạo bởi nhiều lập trình viên khác nhau nên có nhiều nội dung bị lặp lại.",
      "Tất cả các ý trên"
    ],
    "correctAnswer": 0,
    "explanation": "Dư thừa dữ liệu là hiện tượng cùng một mẩu dữ liệu được lưu lặp lại không cần thiết ở nhiều nơi.",
    "tip": "Mẹo nhớ: Dư thừa dữ liệu là hiện tượng cùng một mẩu dữ liệu được lưu lặp lại không cần..."
  },
  {
    "id": 233,
    "originalNum": 233,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 116,
    "question": "Kiến trúc của một hệ cơ sở dữ liệu gồm mấy mức?",
    "image": null,
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correctAnswer": 0,
    "explanation": "Kiến trúc CSDL chuẩn gồm 3 mức (Vật lý, Quan niệm, Khung nhìn).",
    "tip": "Mẹo nhớ: Kiến trúc CSDL chuẩn gồm 3 mức (Vật lý, Quan niệm, Khung nhìn)."
  },
  {
    "id": 234,
    "originalNum": 234,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Mức khung nhìn trong kiến trúc cơ sở dữ liệu là mức của?",
    "image": null,
    "options": [
      "Người sử dụng (user)",
      "Người lập trình",
      "Người thiết kế hệ thống",
      "Của tất cả"
    ],
    "correctAnswer": 0,
    "explanation": "Mức khung nhìn phục vụ trực tiếp cho người dùng cuối (users).",
    "tip": "Mẹo nhớ: Mức khung nhìn phục vụ trực tiếp cho người dùng cuối (users)."
  },
  {
    "id": 235,
    "originalNum": 235,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Tập hợp các thực thể hay các đối tượng có cùng đặc tính được gọi là?",
    "image": null,
    "options": [
      "Lớp",
      "Đối tượng",
      "Thực thể",
      "Phương thức"
    ],
    "correctAnswer": 0,
    "explanation": "Tập hợp các đối tượng cùng chung bản chất/đặc trưng tạo thành Lớp.",
    "tip": "Mẹo nhớ: Tập hợp các đối tượng cùng chung bản chất/đặc trưng tạo thành Lớp."
  },
  {
    "id": 236,
    "originalNum": 236,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Để xây dựng mô hình thực thể liên kết ta sử dụng các khái niệm nào?",
    "image": null,
    "options": [
      "Thực thể - thuộc tính - quan hệ",
      "Bảng - trường - liên kết bảng",
      "Thực thể - trường - quan hệ",
      "Bảng - thuộc tính khoá - quan hệ"
    ],
    "correctAnswer": 0,
    "explanation": "Ba trụ cột của ER là: Thực thể (Entity), Thuộc tính (Attribute) và Quan hệ (Relationship).",
    "tip": "Mẹo nhớ: Ba trụ cột của ER là: Thực thể (Entity), Thuộc tính (Attribute) và Quan hệ (R..."
  },
  {
    "id": 237,
    "originalNum": 237,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Thực thể là gì?",
    "image": null,
    "options": [
      "Là một lớp các đối tượng cụ thể",
      "Là những khái niệm có cùng đặc trưng mà ta quan tâm.",
      "Là một tập hợp các đối tượng được nghiên cứu trong CSDL",
      "Tất cả các ý trên."
    ],
    "correctAnswer": 3,
    "explanation": "Cả 3 phát biểu đều mô tả các khía cạnh nhận thức về thực thể.",
    "tip": "Mẹo nhớ: Cả 3 phát biểu đều mô tả các khía cạnh nhận thức về thực thể."
  },
  {
    "id": 238,
    "originalNum": 238,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Có mấy loại thuộc tính trong thực thể?",
    "image": null,
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctAnswer": 2,
    "explanation": "4 loại thuộc tính căn bản: đơn, phức hợp, đơn trị/đa trị, và dẫn xuất.",
    "tip": "Mẹo nhớ: 4 loại thuộc tính căn bản: đơn, phức hợp, đơn trị/đa trị, và dẫn xuất."
  },
  {
    "id": 239,
    "originalNum": 239,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 117,
    "question": "Thuộc tính “định danh” trong mô hình thực thể liên kết được hiểu là?",
    "image": null,
    "options": [
      "Thuộc tính khoá",
      "Thuộc tính có nhiều giá trị",
      "Như những thuộc tính khác",
      "Thuộc tính tên gọi"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính định danh là thuộc tính xác định tính duy nhất (thuộc tính khóa).",
    "tip": "Mẹo nhớ: Thuộc tính định danh là thuộc tính xác định tính duy nhất (thuộc tính khóa)."
  },
  {
    "id": 240,
    "originalNum": 240,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Lớp là gì?",
    "image": null,
    "options": [
      "Tập hợp các thực thể hay các đối tượng có cùng đặc tính.",
      "Là tập hợp các đối tượng giống hệt nhau.",
      "Là những đối tượng có chung một mục đích.",
      "Tất cả các ý trên đều đúng."
    ],
    "correctAnswer": 0,
    "explanation": "Khái niệm lớp: tập hợp các đối tượng có cùng đặc tính.",
    "tip": "Mẹo nhớ: Khái niệm lớp: tập hợp các đối tượng có cùng đặc tính."
  },
  {
    "id": 241,
    "originalNum": 241,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Phương thức được hiểu là?",
    "image": null,
    "options": [
      "Những tác động của lớp và đối tượng vào hệ thống.",
      "Hình thức mà lớp đó đối xử với hệ thống.",
      "Là những chương trình con của hệ thống",
      "Là các đoạn ‘ʼcodeʼʼ của chương trình"
    ],
    "correctAnswer": 2,
    "explanation": "Phương thức là các chương trình con/hàm xử lý gắn với lớp.",
    "tip": "Mẹo nhớ: Phương thức là các chương trình con/hàm xử lý gắn với lớp."
  },
  {
    "id": 242,
    "originalNum": 242,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Giả sử một lớp được khai báo như hình trên. Các thành phần: id_sv, hoten, ngaysinh. Được hiểu là?",
    "image": null,
    "options": [
      "Thuộc tính",
      "Phương thức",
      "Thực thể",
      "Hành vi"
    ],
    "correctAnswer": 0,
    "explanation": "id_sv, hoten, ngaysinh đại diện cho dữ liệu mô tả nên là Thuộc tính.",
    "tip": "Mẹo nhớ: id_sv, hoten, ngaysinh đại diện cho dữ liệu mô tả nên là Thuộc tính."
  },
  {
    "id": 243,
    "originalNum": 243,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Tính đóng gói được hiểu là?",
    "image": null,
    "options": [
      "Code và dữ liệu được gói với nhau trong cùng một lớp",
      "Các đối tượng được gói với nhau trong cùng một lớp",
      "Toàn bộ chương trình tạo thành một gói thống nhất",
      "Code và dữ liệu tạo thành một khối thống nhất. Nếu dùng dữ liệu thì phải sử dụng code và ngược lại."
    ],
    "correctAnswer": 0,
    "explanation": "Đóng gói là gom dữ liệu và code xử lý vào một đơn vị thống nhất (Lớp).",
    "tip": "Mẹo nhớ: Đóng gói là gom dữ liệu và code xử lý vào một đơn vị thống nhất (Lớp)."
  },
  {
    "id": 244,
    "originalNum": 244,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Tính kế thừa được hiểu là?",
    "image": null,
    "options": [
      "Code và dữ liệu kế thừa nhau từ lớp cũ sang lớp mới",
      "Có thể kế thừa code và dữ liệu từ lớp cũ sang lớp mới.",
      "Có thể kế thừa phương thức từ lớp cũ sang lớp mới.",
      "Có thể kế thừa dữ liệu từ lớp cũ sang lớp mới"
    ],
    "correctAnswer": 1,
    "explanation": "Kế thừa mang lại khả năng tái sử dụng thuộc tính và mã nguồn từ lớp cha sang lớp con.",
    "tip": "Mẹo nhớ: Kế thừa mang lại khả năng tái sử dụng thuộc tính và mã nguồn từ lớp cha sang ..."
  },
  {
    "id": 245,
    "originalNum": 245,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 118,
    "question": "Với phiếu giao hàng trên. Lớp Hàng gồm những thuộc tính nào?",
    "image": "/images/csdl-huong-doi-tuong/phieu_giao_hang.png",
    "options": [
      "HANG(mã_hàng, tên_hàng, đơn_vị, đơn_giá, số_lượng)",
      "HANG(mã_hàng, tên_hàng, đơn_vị)",
      "HANG(mã_hàng, tên_hàng, đơn_vị, đơn_giá, số_lượng, thành_tiền)",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Lớp Hàng hóa gồm các thuộc tính lưu trữ thực tế, không chứa thuộc tính tính toán thành_tiền.",
    "tip": "Mẹo nhớ: Lớp Hàng hóa gồm các thuộc tính lưu trữ thực tế, không chứa thuộc tính tính t..."
  },
  {
    "id": 246,
    "originalNum": 246,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 119,
    "question": "Với phiếu giao hàng trên. Lớp Phiếu_giao_hàng gồm các thuộc tính nào?",
    "image": "/images/csdl-huong-doi-tuong/phieu_giao_hang.png",
    "options": [
      "Không có đáp án đúng.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá, thành_tiền.",
      "Số_phiếu, tên_khách, tên_hàng, Số_lượng, đơn_giá, địa_chỉ_khách, thành_tiền."
    ],
    "correctAnswer": 0,
    "explanation": "Các đáp án liệt kê đều gom lẫn lộn thông tin chi tiết hóa đơn với hàng hóa.",
    "tip": "Mẹo nhớ: Các đáp án liệt kê đều gom lẫn lộn thông tin chi tiết hóa đơn với hàng hóa."
  },
  {
    "id": 247,
    "originalNum": 247,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 119,
    "question": "Nếu lớp Cây_ăn_quả và lớp Cây_bóng_mát gộp thành một lớp mới lấy tên là Cây. Lớp Cây có đầy đủ các tính chất cũng như thuộc tính của 2 lớp trên. Lớp Cây đã sử dụng tính chất nào?",
    "image": null,
    "options": [
      "Khái quát hoá",
      "Kế thừa",
      "Kế thừa và khái quát hoá",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Gom các lớp nhỏ thành một lớp cha chung mang đặc tính tổng quát là Khái quát hóa.",
    "tip": "Mẹo nhớ: Gom các lớp nhỏ thành một lớp cha chung mang đặc tính tổng quát là Khái quát ..."
  },
  {
    "id": 248,
    "originalNum": 248,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 119,
    "question": "Nếu lớp Cây được tạo thành từ các phương thức của lớp cây_ăn_quả và lớp Cây_bóng_mát thì Lớp Cây đã sử dụng tính chất nào của hướng đối tượng?",
    "image": null,
    "options": [
      "Kế thừa",
      "Khái quát hoá",
      "Nâng cấp",
      "Đa hình"
    ],
    "correctAnswer": 0,
    "explanation": "Lớp mới nhận và tái sử dụng các phương thức có sẵn là tính Kế thừa.",
    "tip": "Mẹo nhớ: Lớp mới nhận và tái sử dụng các phương thức có sẵn là tính Kế thừa."
  },
  {
    "id": 249,
    "originalNum": 249,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 119,
    "question": "Tính đóng gói được hiểu là?",
    "image": null,
    "options": [
      "Thuộc tính và phương thức luôn đi kèm với nhau.",
      "Đi với thuộc tính nào thì phảo có phương thức đấy",
      "Phương thức có thẻ có có thể không không phụ thuộc vào thuộc tính",
      "Thuộc tính phải nêu rõ thuộc tính đó thuộc kiểu giữ liệu gì."
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính (dữ liệu) và phương thức (hành vi) luôn đóng gói đi liền với nhau.",
    "tip": "Mẹo nhớ: Thuộc tính (dữ liệu) và phương thức (hành vi) luôn đóng gói đi liền với nhau."
  },
  {
    "id": 250,
    "originalNum": 250,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 119,
    "question": "Encapsulation. Được hiểu là?",
    "image": null,
    "options": [
      "Tính đóng gói",
      "Tính kế thừa",
      "Tính đa hình",
      "Sự phụ thuộc"
    ],
    "correctAnswer": 0,
    "explanation": "Encapsulation dịch sang thuật ngữ chuyên ngành là Tính đóng gói.",
    "tip": "Mẹo nhớ: Encapsulation dịch sang thuật ngữ chuyên ngành là Tính đóng gói."
  },
  {
    "id": 251,
    "originalNum": 251,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 120,
    "question": "Inheritance. Có nghĩa là?",
    "image": null,
    "options": [
      "Tính kế thừa",
      "Tính đa hình",
      "Sự phụ thuộc",
      "Tính đóng gói"
    ],
    "correctAnswer": 0,
    "explanation": "Inheritance là Tính kế thừa.",
    "tip": "Mẹo nhớ: Inheritance là Tính kế thừa."
  },
  {
    "id": 252,
    "originalNum": 252,
    "part": "Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL",
    "page": 120,
    "question": "Hệ cơ sở dữ liệu gồm có mấy phần?",
    "image": null,
    "options": [
      "1",
      "2",
      "3",
      "4 EduQuiz - Nền tảng thi trắc nghiệm online tốt nhất"
    ],
    "correctAnswer": 2,
    "explanation": "Một hệ CSDL hoàn chỉnh gồm 3 thành phần chính: Dữ liệu (Database), Hệ quản trị CSDL (DBMS), và Ứng dụng/Con người.",
    "tip": "Mẹo nhớ: Một hệ CSDL hoàn chỉnh gồm 3 thành phần chính: Dữ liệu (Database), Hệ quản tr..."
  }
];
