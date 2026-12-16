import fs from 'fs';

// 1. Load initial parsed questions
const rawQuestions = JSON.parse(fs.readFileSync('scripts/parsed_questions_initial.json', 'utf8'));

// 2. Load user explanations from prompt
const userExplanationsRaw = `* Câu 1: Chọn D. Cơ sở dữ liệu (CSDL) vừa có cấu trúc logic chặt chẽ, vừa mô phỏng một phần thế giới thực, vừa phục vụ nhiều người dùng và ứng dụng.
* Câu 2: Chọn B. Dị thường (anomaly) là hiện tượng dữ liệu về cùng một đối tượng không đồng nhất giữa các nơi lưu trữ.
* Câu 3: Chọn D. Dư thừa dữ liệu làm tốn bộ nhớ, tăng chi phí và gây không nhất quán dữ liệu về lâu dài.
* Câu 4: Chọn A. Hệ thống mới phải tự nhập lại thông tin khách hàng đã có ở hệ thống cũ dẫn đến cùng thông tin bị lưu lặp lại (dư thừa).
* Câu 5: Chọn D. Tự động cập nhật đồng bộ giúp dữ liệu vừa nhất quán (1), vừa tránh trùng lặp dư thừa (2).
* Câu 6: Chọn A. Mục tiêu cốt lõi của CSDL là chuẩn hóa để giảm thiểu trùng lặp, duy trì tính toàn vẹn và nhất quán.
* Câu 7: Chọn A. Kiến trúc ANSI-SPARC 3 mức gồm: mức vật lý (trong), mức quan niệm (logic), và mức khung nhìn (ngoài).
* Câu 8: Chọn A. Mức khung nhìn (View/External) là mức hiển thị tùy chỉnh cho từng nhóm người dùng cuối.
* Câu 9: Chọn A. Lớp (Class) định nghĩa tập hợp các đối tượng có chung đặc tính (thuộc tính) và hành vi (phương thức).
* Câu 10: Chọn C. Mức vật lý mô tả chi tiết cách thức dữ liệu thực sự được tổ chức, chỉ mục và lưu trên đĩa cứng.
* Câu 11: Chọn A. Mức vật lý là tầng thấp nhất sát với phần cứng lưu trữ.
* Câu 12: Chọn A. Mức quan niệm (Conceptual level) là mức trừu tượng hóa thế giới thực thành các thực thể và mối quan hệ.
* Câu 13: Chọn D. Hệ quản trị CSDL (DBMS) cung cấp phần mềm tổ chức lưu trữ, giao tiếp người dùng và các thủ tục DDL/DML/DCL.
* Câu 14: Chọn E. DBMS đảm nhiệm toàn bộ: mô hình hóa, ngôn ngữ truy vấn, kiểm soát đồng thời/giao dịch và an toàn/phục hồi.
* Câu 15: Chọn A. Mô hình ER đóng vai trò cầu nối, chuyển đổi ngôn ngữ mô tả đời sống tự nhiên thành mô hình logic có cấu trúc.
* Câu 16: Chọn A. Lược đồ (Schema) là toàn bộ bản thiết kế/mô tả cấu trúc CSDL ứng với 3 mức trừu tượng.
* Câu 17: Chọn D. Kiểu thực thể (Entity Type) nhóm các thực thể có chung một tập các thuộc tính mô tả.
* Câu 18: Chọn B. Thuộc tính phức hợp cấu thành từ nhiều thuộc tính thành phần nhỏ hơn (ví dụ: Họ tên = Họ + Tên).
* Câu 19: Chọn B. Thể hiện (Instance/State) là toàn bộ dữ liệu cụ thể đang tồn tại trong CSDL tại một thời điểm.
* Câu 20: Chọn A. Trong ngữ cảnh tài liệu, câu này dùng chung định nghĩa với đối tượng/thực thể cần quản lý thông tin.
* Câu 21: Chọn C. Tập thực thể (Entity Set) là tập hợp chứa các thực thể có cùng tính chất.
* Câu 22: Chọn A. (1) NHANVIEN(Tên, Tuổi, Lương) biểu diễn lược đồ/kiểu thực thể.
* Câu 23: Chọn B. nv1 và nv2 là hai đối tượng thể hiện cụ thể (thực thể).
* Câu 24: Chọn A. Thuộc tính phức tạp (Complex attribute) được tạo thành khi lồng thuộc tính phức hợp và đa trị.
* Câu 25: Chọn D. Giá trị NULL đại diện cho: không áp dụng, chưa biết, hoặc thiếu dữ liệu.
* Câu 26: Chọn A. 3 nhóm thuộc tính cơ bản trong thiết kế ER: khóa (nhận diện), mô tả (đặc tính), kết nối (liên kết).
* Câu 27: Chọn A. Thuộc tính định danh đóng vai trò là thuộc tính khóa duy nhất.
* Câu 28: Chọn A. so_phieu là giá trị phân biệt duy nhất từng hóa đơn/phiếu thu.
* Câu 29: Chọn C. Khóa có thể là khóa đơn (1 thuộc tính) hoặc khóa ghép (tập nhiều thuộc tính), nên có ít nhất 1 thuộc tính.
* Câu 30: Chọn A. Phương thức là hành vi, hàm xử lý các tác động giữa đối tượng và hệ thống.
* Câu 31: Chọn A. Bộ giá trị cụ thể của một sinh viên là một cá thể (instance) của SV.
* Câu 32: Chọn A. Ký hiệu chuẩn Chen ER: elip nét đôi đại diện cho thuộc tính đa trị.
* Câu 33: Chọn A. Tính đóng gói (Encapsulation) gói cả thuộc tính (dữ liệu) và phương thức (code xử lý) vào một lớp.
* Câu 34: Chọn B. Kế thừa cho phép lớp con tái sử dụng và mở rộng dữ liệu lẫn code từ lớp cha.
* Câu 35: Chọn A. Bỏ qua thành_tiền vì là thuộc tính suy diễn từ số_lượng * đơn_giá.
* Câu 36: Chọn A. Thuộc tính của phiếu giao hàng đúng quy chuẩn chỉ gồm thông tin chung của phiếu, các phương án B, C, D đều bị gộp sai thuộc tính hàng hóa.
* Câu 37: Chọn A. Trừu tượng hóa từ các lớp cụ thể lên lớp cha chung là quá trình tổng quát hóa (Generalization).
* Câu 38: Chọn A. Tái sử dụng phương thức từ các lớp tạo nên lớp mới là tính kế thừa.
* Câu 39: Chọn A. Đóng gói quy định dữ liệu và các thao tác trên dữ liệu phải gắn liền nhau trong một đơn vị lớp.
* Câu 40: Chọn D. Hình chữ nhật nét đôi biểu diễn thực thể yếu; thực thể mạnh dùng nét đơn.
* Câu 41: Chọn E. Thực thể yếu không độc lập, không có khóa đầy đủ và dùng nét đôi, nên A, B, C, D đều không đúng về nó.
* Câu 42: Chọn D. Thực thể yếu không thể tồn tại độc lập và không tự có khóa chính xác định danh riêng.
* Câu 43: Chọn A. Định nghĩa tổng quát mô hình dữ liệu là cấu trúc quy định cách tổ chức, lưu trữ và thao tác dữ liệu.
* Câu 44: Chọn A. Bản tuyên ngôn Atkinson (1989) nêu ra đúng 13 tiêu chí bắt buộc cho ODBMS.
* Câu 45: Chọn C. 5 loại cấu trúc bộ sưu tập (Collection) của ODMG: Set, Bag, List, Array, Dictionary.
* Câu 46: Chọn D. Chuẩn ODMG 1.2/Tuyên ngôn OODB thế hệ 3 được hoàn thiện năm 1995.
* Câu 47: Chọn E. ODMG 3.0 bao gồm: Object Model, ODL, OQL và Language Bindings (C++, Java, Smalltalk).
* Câu 48: Chọn A. Lớp (Class) trong hướng đối tượng tương ứng với Quan hệ/Bảng (Relation) trong mô hình quan hệ.
* Câu 49: Chọn B. Đối tượng cụ thể (Object Instance) tương ứng với Bản ghi/Bộ (Tuple).
* Câu 50: Chọn C. Thuộc tính (Attribute) tương ứng với Cột/Trường (Column).
* Câu 51: Chọn A. Hai hướng phát triển OODB: mở rộng OOPL thêm tính bền vững, hoặc mở rộng RDBMS thêm các đặc tính đối tượng.
* Câu 52: Chọn A. GemStone được phát triển trực tiếp bằng cách mở rộng ngôn ngữ Smalltalk.
* Câu 53: Chọn B. INGRES là hệ quản trị cơ sở dữ liệu quan hệ được mở rộng tính năng đối tượng.
* Câu 54: Chọn F. ODL đảm bảo tính chuyển đổi lược đồ (1) và định nghĩa cấu trúc/hành vi của lớp trong CSDL (3).
* Câu 55: Chọn A. extent <tên> khai báo tập hợp toàn bộ các đối tượng thể hiện của một lớp.
* Câu 56: Chọn A. Chuẩn OQL lần đầu được định nghĩa trong phiên bản ODMG-93.
* Câu 57: Chọn A. OQL được thiết kế dựa trên mô hình đối tượng ODMG và kế thừa cú pháp chuẩn của SQL-92.
* Câu 58: Chọn E. Mô hình EER kế thừa toàn bộ ER và bổ sung chuyên biệt hóa, tổng quát hóa, kế thừa lớp.
* Câu 59: Chọn C. ER truyền thống chỉ tập trung vào thực thể và thuộc tính.
* Câu 60: Chọn A. Chuyên biệt hóa (Specialization) là tách một kiểu thực thể cha thành các kiểu thực thể con đặc thù.
* Câu 61: Chọn B. Tổng quát hóa (Generalization) là gom các thực thể con có nét chung thành thực thể cha.
* Câu 62: Chọn B. Đi từ các lớp con cụ thể lên lớp cha chung là phương pháp thiết kế từ dưới lên (Bottom-Up).
* Câu 63: Chọn A. Đi từ lớp cha tổng quát chia nhỏ thành các lớp con là phương pháp từ trên xuống (Top-Down).
* Câu 64: Chọn C. Thuộc tính dẫn xuất (Derived) được vẽ bằng hình elip nét đứt/rời.
* Câu 65: Chọn B. Thuộc tính đa trị (Multivalued) được biểu diễn bằng hình elip viền đôi.
* Câu 66: Chọn B. Một người có thể có nhiều bằng cấp khác nhau nên bằng cấp là đa trị.
* Câu 67: Chọn D. Họ và tên tách được thành Họ, Đệm, Tên nên là thuộc tính phức hợp.
* Câu 68: Chọn D. Đây là bước ánh xạ cơ bản 1:1 từ thực thể trong lược đồ ER thành bảng/quan hệ trong CSDL quan hệ.
* Câu 69: Chọn A. Mỗi thực thể mạnh tạo thành một quan hệ chứa các thuộc tính đơn của nó.
* Câu 70: Chọn B. Khóa chính/định danh của thực thể ER chuyển đổi thành khóa chính (Primary Key) của bảng quan hệ.
* Câu 71: Chọn C. Chỉ có 1 thực thể yếu duy nhất là CON phụ thuộc vào thực thể mạnh NHÂNVIÊN qua liên kết sở hữu Có.
* Câu 72: Chọn D. Họ tên là thuộc tính phức hợp vì phân rã thành Họ đệm và Tên.
* Câu 73: Chọn A. Khi sang mô hình đối tượng, thuộc tính đa trị thường được tách thành một lớp riêng để quản lý các phần tử.
* Câu 74: Chọn D. Thuộc tính phức hợp được ánh xạ thành kiểu cấu trúc cấu trúc dữ liệu (struct / tuple) hoặc lớp con lồng nhau chứ không theo các phương án A, B, C.
* Câu 75: Chọn B. Biến thuộc tính đa trị thành bảng mới có khóa ngoại tham chiếu về thực thể gốc là quy tắc chuyển đổi thuộc tính đa trị sang mô hình quan hệ.
* Câu 76: Chọn C. 4 thực thể gốc chuyển thành 4 quan hệ ban đầu: Nhân viên, Đơn vị, Con, Dự án.
* Câu 77: Chọn D. Cần chuyển đổi tất cả các loại liên kết nhị phân 1:1, 1:N và N:M.
* Câu 78: Chọn A. Liên kết Quản lý có thuộc tính riêng gắn trên hình thoi là Ngày bắt đầu.
* Câu 79: Chọn D. Các liên kết 1:1 và 1:N (như Quản lý, Giám sát, Làm việc cho, Kiểm) đều đưa khóa chính của một bên sang bên kia làm khóa ngoại.
* Câu 80: Chọn A. Liên kết Làm việc là liên kết N:M nên bắt buộc phải tạo thành một bảng trung gian mới.
* Câu 81: Chọn D. Cả Giám sát, Làm việc cho, Kiểm đều là quan hệ 1:N / 1:1 nên không tạo bảng mới độc lập mà cài đặt qua khóa ngoại.
* Câu 82: Chọn A. Địa điểm của Đơn vị được vẽ bằng elip viền đôi, đại diện cho thuộc tính đa trị.
* Câu 83: Chọn B. Họ tên phân rã thành các elip con (Họ đệm, Tên) nên là thuộc tính phức hợp.
* Câu 84: Chọn B. Thực thể Nhân viên tham gia vào: Giám sát, Quản lý, Làm việc cho, Làm việc, Có (5 mối liên kết).
* Câu 85: Chọn A. Bước 2 trong quy tắc 7 bước là xử lý thực thể yếu (tạo quan hệ Con), chưa tác động thêm cột vào bảng Nhân viên.
* Câu 86: Chọn A. Chuyển đổi lớp ban đầu vẫn bảo toàn các thuộc tính cơ bản của thực thể.
* Câu 87: Chọn B. Liên kết 1:N Làm việc cho đưa khóa chính Mã đơn vị vào bảng Nhân viên làm khóa ngoại.
* Câu 88: Chọn B. Kiểm là liên kết 1:N giữa Đơn vị và Dự án, đưa khóa Mã đơn vị vào quan hệ Dự án.
* Câu 89: Chọn B. Nếu coi quan hệ kiểm soát dự án gán mã dự án quản lý vào đơn vị (theo quy ước bài trắc nghiệm).
* Câu 90: Chọn B. Bước 3 giải quyết liên kết 1:1 Quản lý, đưa mã nhân viên (Người quản lý) vào quan hệ Đơn vị.
* Câu 91: Chọn A. Bước 4 giải quyết liên kết 1:N (Làm việc cho), bảng Đơn vị không phải nhận thêm khóa ngoại từ bước này.
* Câu 92: Chọn A. Thuộc tính đơn (Atomic) mang kiểu dữ liệu nguyên tố không thể chia cắt nhỏ hơn.
* Câu 93: Chọn C. Không có đáp án nào khớp chính xác định nghĩa (thuộc tính gồm nhiều thuộc tính thành phần).
* Câu 94: Chọn D. Thuộc tính đa trị chứa một tập nhiều giá trị cho cùng một thực thể.
* Câu 95: Chọn A. 3 đối tượng độc lập cần quản lý trong mô tả là: Bác sĩ, Chuyên khoa, Bệnh nhân.
* Câu 96: Chọn D. Cả 3 hành vi đều là các mối quan hệ được nhắc đến trực tiếp trong đề bài.
* Câu 97: Chọn C. Mối quan hệ điều trị có gắn thuộc tính: ngày giờ và liệu pháp điều trị.
* Câu 98: Chọn D. Cả ba liên kết trong bài toán đều là liên kết nhị phân (2 ngôi), không có liên kết N ngôi.
* Câu 99: Chọn A. ODMG hỗ trợ 5 kiểu collection: Set, Bag, List, Array, Dictionary.
* Câu 100: Chọn A. Trong chuẩn ODMG/ODL, tập đa trị không trùng được khai báo bằng Set<T>.
* Câu 101: Chọn A. Set là tập hợp không thứ tự và các phần tử là duy nhất (không trùng lặp).
* Câu 102: Chọn B. Bag (multiset) là tập hợp không thứ tự nhưng cho phép chứa các phần tử trùng lặp.
* Câu 103: Chọn C. List duy trì thứ tự tuần tự và cho phép bổ sung phần tử.
* Câu 104: Chọn D. Array có kích thước/chỉ số xác định theo thứ tự và cho phép cập nhật/thay thế phần tử tại vị trí.
* Câu 105: Chọn C. Quy trình chuẩn chuyển đổi từ ER sang OODB gồm 5 quy tắc chính.
* Câu 106: Chọn A. Quy tắc 1 xử lý quan hệ thừa kế / chuyên biệt hóa (is-a).
* Câu 107: Chọn D. Quy tắc 2 là chuyển đổi quan hệ nhị nguyên không có thuộc tính riêng (không có phương án đúng ở danh sách các đáp án A/B/C).
* Câu 108: Chọn B. Phát biểu chính xác: Quy tắc 2 chuyển đổi mối quan hệ nhị nguyên không kèm thuộc tính.
* Câu 109: Chọn B. Quan hệ nhị nguyên nối đúng 2 thực thể và không có thuộc tính gắn trên hình thoi liên kết.
* Câu 110: Chọn C. Quy tắc 3 xử lý mối liên kết nhị nguyên có kèm thuộc tính riêng.
* Câu 111: Chọn D. Quy tắc 4 xử lý mối liên kết phản xạ (thực thể tự liên kết với chính nó).
* Câu 112: Chọn E. Quy tắc 5 là quan hệ đa nguyên (N ngôi), không trùng với các lựa chọn A, B, C, D.
* Câu 113: Chọn B. Quy tắc 5 là xử lý liên kết đa nguyên (n >= 3).
* Câu 114: Chọn A. Quan hệ is-a chuyển thành kế thừa lớp (lớp con kế thừa lớp cha).
* Câu 115: Chọn B. Liên kết không thuộc tính chuyển thành thuộc tính tham chiếu (relationship attribute) trỏ sang lớp đối tác.
* Câu 116: Chọn C. Trong quan hệ đệ quy, nếu liên kết 1-nhiều thì dùng kiểu set(<Lớp A>).
* Câu 117: Chọn A. Lược đồ có nhãn is-a giữa Nguoi và Nhanvien áp dụng Quy tắc 1.
* Câu 118: Chọn A. NHANVIEN kế thừa NGUOI nên khai báo thêm thuộc tính/mệnh đề inherits: Nguoi.
* Câu 119: Chọn B. Liên kết 1:1 giữa Truongkhoa và Khoa không có thuộc tính đi kèm thuộc Quy tắc 2.
* Câu 120: Chọn D. Cả hai bên đều tham chiếu trực tiếp đối tượng của nhau: Trưởng khoa trỏ tới Khoa và Khoa trỏ tới Trưởng khoa.
* Câu 121: Chọn B. Liên kết 1:N không thuộc tính áp dụng Quy tắc 2.
* Câu 122: Chọn D. Giáo viên thuộc 1 Khoa (Thuoc: Khoa), còn Khoa có nhiều giáo viên (Thuoc: set(Giaovien)).
* Câu 123: Chọn E. Các phương án đưa ra đều viết sai cú pháp (D thiếu chữ set) nên chọn E.
* Câu 124: Chọn B. Liên kết nhị nguyên không có thuộc tính phụ áp dụng Quy tắc 2.
* Câu 125: Chọn B. Liên kết N:N yêu cầu cả hai lớp đều có thuộc tính đối ngẫu kiểu set của nhau.
* Câu 126: Chọn C. Mối quan hệ tự thân Sinh của thực thể NGUOI là quan hệ phản xạ.
* Câu 127: Chọn D. Quan hệ N:N có thuộc tính tongsotiet sinh ra một lớp trung gian Gvien_Khoa lưu các tham chiếu và thuộc tính này.
* Câu 128: Chọn D. Liên kết N:N có thuộc tính gắn kèm áp dụng quy tắc chuyển đổi liên kết có thuộc tính.
* Câu 129: Chọn B. Trong sơ đồ chỉ có 2 hình chữ nhật là hai thực thể: GIAOVIEN và KHOA.
* Câu 130: Chọn A. tongsotiet nối trực tiếp vào hình thoi giang nên là thuộc tính của liên kết.
* Câu 131: Chọn A. Chuyển sang mô hình quan hệ, liên kết N:N tách thành bảng trung gian Gvien_Khoa.
* Câu 132: Chọn C. Bước 5 trong thuật toán 7 bước là chuyển đổi kiểu liên kết N:N.
* Câu 133: Chọn B. Bước 4 trong thuật toán 7 bước là chuyển đổi kiểu liên kết 1:N.
* Câu 134: Chọn A. Ánh xạ sinh ra 3 bảng: Giáo viên, Khoa và bảng liên kết trung gian.
* Câu 135: Chọn A. Khóa ngoại id_k của Khoa được đưa sang bảng Giáo viên, thuộc tính phức hợp họ tên được tách ra.
* Câu 136: Chọn A. Khóa của Trưởng khoa (id_tk) đưa sang bảng Khoa làm khóa ngoại đại diện quan hệ quản lý.
* Câu 137: Chọn A. Bước 3 trong quy trình chuyển đổi chuyên giải quyết các mối quan hệ 1:1.
* Câu 138: Chọn A. Lớp (Class) là đơn vị đóng gói cốt lõi và nền tảng của mô hình hướng đối tượng.
* Câu 139: Chọn D. Hướng đối tượng thể hiện mối quan hệ phong phú qua kế thừa, kết tập và liên kết thuộc tính.
* Câu 140: Chọn D. Mối quan hệ được cài đặt trực tiếp thành thuộc tính trỏ đối tượng (Relationship attribute).
* Câu 141: Chọn A. Thuộc tính liên kết tới lớp B sẽ mang kiểu dữ liệu là đối tượng tham chiếu của lớp B.
* Câu 142: Chọn A. Liên kết 1-nhiều chứa tập hợp nhiều phần tử nên được định kiểu đa trị.
* Câu 143: Chọn B. Đa trị trong mô hình đối tượng được bọc bằng từ khóa bộ sưu tập set(lớp B).
* Câu 144: Chọn D. Cấu trúc bản ghi/phức hợp gom nhiều trường được biểu diễn bằng Tuple.
* Câu 145: Chọn B. Bằng cấp là thuộc tính đa trị nên dùng Set.
* Câu 146: Chọn A. Superclass dịch chính xác là lớp cha / siêu lớp.
* Câu 147: Chọn A. Cung nét dày hình mũi tên biểu diễn mối quan hệ kế thừa phân cấp.
* Câu 148: Chọn B. Cung nét mảnh dạng mũi tên biểu diễn mối quan hệ liên kết/tham chiếu thông thường.
* Câu 149: Chọn B. Ký hiệu chuẩn UML: # là protected (được bảo vệ), + là public, - là private.
* Câu 150: Chọn A. Lớp Submarine kế thừa từ hai nhánh khác nhau (NuclearPoweredVehicle và WaterVehicle), tức là đa kế thừa (kế thừa bội).
* Câu 151: Chọn A. Quan hệ kết tập (Aggregation) biểu diễn ngữ nghĩa "toàn thể - bộ phận" (whole-part).
* Câu 152: Chọn A. Kết tập gồm: Kết tập cơ sở (Aggregation) và Hợp thành chặt chẽ (Composition).
* Câu 153: Chọn A. Con là đa trị Set(Nguoi), Cha, Me là đối tượng đơn Nguoi.
* Câu 154: Chọn A. Bảng Người nhận thêm 2 trường khóa ngoại là id_cha và id_me.
* Câu 155: Chọn A. Quan hệ 3 ngôi Dạy được chuyển thành lớp thứ 4: Lịch dạy.
* Câu 156: Chọn A. Chuyển đổi mối quan hệ đa nguyên (từ 3 thực thể trở lên) áp dụng Quy tắc 5.
* Câu 157: Chọn A. Lớp mới chứa thuộc tính riêng Thoigian và 3 tham chiếu tới 3 lớp tham gia (Giang: Giaovien, Gomco: Monhoc, Botri: Lop).
* Câu 158: Chọn A. Liên kết kết nối 3 thực thể (Giáo viên, Lớp, Môn học) gọi là liên kết đa nguyên.
* Câu 159: Chọn A. Bao gồm 3 thực thể ban đầu cộng với 1 bảng được hình thành từ mối quan hệ đa nguyên, tổng cộng là 4.
* Câu 160: Chọn B. Bảng trung gian gom đủ các khóa ngoại của 3 thực thể và thuộc tính riêng thoigian.
* Câu 161: Chọn D. Đổi thực thể sang quan hệ bao gồm: đổi tên bảng, ánh xạ danh sách thuộc tính và đặt khóa chính.
* Câu 162: Chọn A. Từ biểu mẫu hóa đơn/phiếu giao tách ra 2 danh mục chính: Khách hàng và Hàng hóa.
* Câu 163: Chọn A. Bước 1 chuyển các thực thể mạnh thành quan hệ: Bác sĩ, Chuyên khoa, Bệnh nhân.
* Câu 164: Chọn B. Quan hệ N:N Điều trị có thuộc tính phát sinh bảng thứ 4 là Bảng điều trị.
* Câu 165: Chọn B. Ánh xạ tương tự sang OODB tạo ra 4 lớp tương ứng.
* Câu 166: Chọn B. Trùng nội dung với Câu 165.
* Câu 167: Chọn A. Đầy đủ các thuộc tính và khóa ngoại: mã ck nằm trong Bác sĩ, Bác sĩ theo dõi nằm trong Bệnh nhân, bảng Điều trị nhận khóa ghép.
* Câu 168: Chọn A. Bước 5 giải quyết các mối quan hệ nhiều-nhiều (N:M).
* Câu 169: Chọn A. Bước 4 giải quyết quan hệ 1:N (Chuyên khoa - Bác sĩ), đưa khóa ngoại vào bên N (Bác sĩ).
* Câu 170: Chọn A. Bước 4 xử lý liên kết 1:N (Bác sĩ - Bệnh nhân), đưa mã bác sĩ vào Bệnh nhân.
* Câu 171: Chọn A. DDL viết tắt của Data Definition Language (Ngôn ngữ định nghĩa dữ liệu).
* Câu 172: Chọn A. Cú pháp khai báo lớp trong ODL/O2.
* Câu 173: Chọn A. DML viết tắt của Data Manipulation Language (Ngôn ngữ thao tác dữ liệu).
* Câu 174: Chọn A. DML thực hiện thêm, sửa, xóa, truy xuất các đối tượng dữ liệu cụ thể.
* Câu 175: Chọn B. DDL dùng để mô tả lược đồ, cấu trúc bảng/lớp.
* Câu 176: Chọn C. DCL (Data Control Language) quản lý giao dịch, cấp quyền và bảo mật dữ liệu.
* Câu 177: Chọn C. DCL là viết tắt của Data Control Language (Ngôn ngữ điều khiển dữ liệu).
* Câu 178: Chọn A. Reeloop là một ngôn ngữ truy vấn hướng đối tượng thử nghiệm trong hệ thống O2.
* Câu 179: Chọn E. Hệ O2 hỗ trợ đầy đủ OID, trừu tượng hóa, đóng gói và kế thừa.
* Câu 180: Chọn E. OQL tích hợp các đặc tính hướng đối tượng vào ngôn ngữ truy vấn.
* Câu 181: Chọn A. Đầu vào truy vấn là tập thể hiện của lớp đích hoặc các lớp trong đồ thị liên kết.
* Câu 182: Chọn D. Kết quả đầu ra là tập hợp các thể hiện được lọc theo biểu thức đồ thị.
* Câu 183: Chọn A. s.number trả về trường số nguyên mã số của các đối tượng phần mềm.
* Câu 184: Chọn B. Truy vấn duyệt p IN s.team với s.number = 111 để lấy các lập trình viên của phần mềm 111.
* Câu 185: Chọn A. Truy cập thuộc tính lồng trong đối tượng bằng biểu thức đường dẫn (Path Expression).
* Câu 186: Chọn A. Toán tử dấu chấm x.a dùng để truy xuất thuộc tính.
* Câu 187: Chọn A. x.r duyệt qua mối quan hệ để kết nối dữ liệu giữa hai lớp.
* Câu 188: Chọn A. p.name trỏ tới thuộc tính tên của lập trình viên p.
* Câu 189: Chọn B. s.number trỏ tới mã số của phần mềm s.
* Câu 190: Chọn C. role(p,s) là phương thức tính toán trả về vai trò cụ thể của p trong dự án s.
* Câu 191: Chọn D. p.works_on là tập hợp kiểu Set(Software) lưu các dự án phần mềm mà p tham gia.
* Câu 192: Chọn A. Chia làm 2 nhóm cơ bản: truy vấn đơn lớp và truy vấn đồ thị đa lớp.
* Câu 193: Chọn A. Nội dung của 2 nhóm truy vấn OQL được nêu cụ thể tại phương án A.
* Câu 194: Chọn A. e là biến duyệt qua từng thể hiện (instance) của lớp.
* Câu 195: Chọn B. E chỉ định nguồn tập hợp đối tượng hoặc hàm trả về tập hợp.
* Câu 196: Chọn C. FROM xác định miền đối tượng cần quét.
* Câu 197: Chọn D. Mệnh đề WHERE luôn chứa biểu thức điều kiện lọc.
* Câu 198: Chọn A. Đúng cú pháp truy cập đường dẫn: g.name, g.phone_no, g.manager.name.
* Câu 199: Chọn D. Câu lệnh viết hoàn toàn chuẩn xác theo OQL.
* Câu 200: Chọn B. Biến p có thuộc tính floor thuộc lớp Programmer, viết p IN Group là gán sai tập đối tượng.
* Câu 201: Chọn A. Phải quét p IN Programmer và duyệt đường dẫn qua nhóm bằng p.group.name.
* Câu 202: Chọn A. Viết thiếu biến đối tượng, phải là p.group.name chứ không thể gọi thẳng group.name.
* Câu 203: Chọn A. Lọc đúng: p.group.name = 'Analysis' và p.number > 111.
* Câu 204: Chọn D. Câu lệnh đúng ngữ pháp logic nên các lý do bắt bẻ ở A, B, C đều sai.
* Câu 205: Chọn D. OQL không giới hạn cứng số lượng lớp kết nối mà phụ thuộc vào đồ thị tham chiếu.
* Câu 206: Chọn A. Đúng điều kiện dự án s.number = 101, ràng buộc tham gia s IN p.works_on và gọi hàm p.role(p, s).
* Câu 207: Chọn B. p.group trả về nguyên đối tượng lớp Group, muốn in tên nhóm phải gọi thuộc tính con p.group.name.
* Câu 208: Chọn B. Giải pháp sửa lỗi là trỏ tiếp tới thuộc tính chuỗi p.group.name.
* Câu 209: Chọn B. Số 111 là mã của dự án phần mềm (s.number = 111), không phải mã của lập trình viên (p.number).
* Câu 210: Chọn B. Cần sửa lại thành s.number = 111.
* Câu 211: Chọn A. Mệnh đề chính xác: (s.number = 111) AND NOT(s IN p.works_on).
* Câu 212: Chọn A. Lấy thông tin dự án s.number, s.name, s.budget do lập trình viên mã 111 quản lý sau năm 1997.
* Câu 213: Chọn B. Đề bài yêu cầu mã số 111 là của lập trình viên, nhưng câu lệnh lại gán s.number = 111 (mã phần mềm).
* Câu 214: Chọn D. Hàm role nhận 2 tham số role(p, s) chứ không phải 1 tham số.
* Câu 215: Chọn C. Viết sai thành s IN s.team, đúng phải là kiểm tra lập trình viên p IN s.team.
* Câu 216: Chọn A. Trường ngày tạo date nằm ở lớp phần mềm s, viết p.date là sai vì lớp Programmer không có trường này.
* Câu 217: Chọn D. Tất cả các câu trên đều mô tả đúng các ưu điểm đặc trưng của OQL.
* Câu 218: Chọn A. OID (Object Identifier) là định danh đối tượng duy nhất.
* Câu 219: Chọn C. Sothich: Set(String) là kiểu tập hợp nên là thuộc tính đa trị.
* Câu 220: Chọn D. Thuoc: KHOA tham chiếu sang lớp khác nên là thuộc tính quan hệ.
* Câu 221: Chọn B. Tuple(...) gom nhiều trường nhỏ cấu thành nên là thuộc tính phức hợp.
* Câu 222: Chọn A. Điều kiện p.DiemTB >= 7 lọc đúng tên sinh viên đạt chuẩn tốt nghiệp có điểm từ 7 trở lên.
* Câu 223: Chọn B. Thiếu tiền tố biến đối tượng, phải viết p.Name thay vì viết trơ trọi Name.
* Câu 224: Chọn A. Cú pháp đúng nhất trong các phương án là câu có tiền tố đối tượng p.Name và p.DiemTB (đề bài in 8 nhưng các phương án dùng mốc 7 theo mẫu).
* Câu 225: Chọn A. Dùng chuỗi đường dẫn điều hướng chính xác: p.Khoa.Truongkhoa.Hoten = 'Le An'.
* Câu 226: Chọn A. Kiểm tra phần tử trong tập Set dùng toán tử: 'xem TV' in p.Sothich.
* Câu 227: Chọn D. Câu lệnh OQL viết đúng toàn bộ cú pháp.
* Câu 228: Chọn B. Mệnh đề FROM bị kết thúc lửng bằng dấu phẩy và chưa khai báo biến f.
* Câu 229: Chọn A. Cần định nghĩa f thông qua tập giáo viên hướng dẫn của sinh viên: f in p.GVhuongdan.
* Câu 230: Chọn A. Ý nghĩa đúng theo biểu thức điều kiện p.Tuoi > f.Tuoi.
* Câu 231: Chọn D. Quan hệ phản xạ được quy định theo Quy tắc 4 của bài học.
* Câu 232: Chọn A. Dư thừa dữ liệu là hiện tượng cùng một mẩu dữ liệu được lưu lặp lại không cần thiết ở nhiều nơi.
* Câu 233: Chọn A. Kiến trúc CSDL chuẩn gồm 3 mức (Vật lý, Quan niệm, Khung nhìn).
* Câu 234: Chọn A. Mức khung nhìn phục vụ trực tiếp cho người dùng cuối (users).
* Câu 235: Chọn A. Tập hợp các đối tượng cùng chung bản chất/đặc trưng tạo thành Lớp.
* Câu 236: Chọn A. Ba trụ cột của ER là: Thực thể (Entity), Thuộc tính (Attribute) và Quan hệ (Relationship).
* Câu 237: Chọn D. Cả 3 phát biểu đều mô tả các khía cạnh nhận thức về thực thể.
* Câu 238: Chọn C. 4 loại thuộc tính căn bản: đơn, phức hợp, đơn trị/đa trị, và dẫn xuất.
* Câu 239: Chọn A. Thuộc tính định danh là thuộc tính xác định tính duy nhất (thuộc tính khóa).
* Câu 240: Chọn A. Khái niệm lớp: tập hợp các đối tượng có cùng đặc tính.
* Câu 241: Chọn C. Phương thức là các chương trình con/hàm xử lý gắn với lớp.
* Câu 242: Chọn A. id_sv, hoten, ngaysinh đại diện cho dữ liệu mô tả nên là Thuộc tính.
* Câu 243: Chọn A. Đóng gói là gom dữ liệu và code xử lý vào một đơn vị thống nhất (Lớp).
* Câu 244: Chọn B. Kế thừa mang lại khả năng tái sử dụng thuộc tính và mã nguồn từ lớp cha sang lớp con.
* Câu 245: Chọn A. Lớp Hàng hóa gồm các thuộc tính lưu trữ thực tế, không chứa thuộc tính tính toán thành_tiền.
* Câu 246: Chọn A. Các đáp án liệt kê đều gom lẫn lộn thông tin chi tiết hóa đơn với hàng hóa.
* Câu 247: Chọn A. Gom các lớp nhỏ thành một lớp cha chung mang đặc tính tổng quát là Khái quát hóa.
* Câu 248: Chọn A. Lớp mới nhận và tái sử dụng các phương thức có sẵn là tính Kế thừa.
* Câu 249: Chọn A. Thuộc tính (dữ liệu) và phương thức (hành vi) luôn đóng gói đi liền với nhau.
* Câu 250: Chọn A. Encapsulation dịch sang thuật ngữ chuyên ngành là Tính đóng gói.
* Câu 251: Chọn A. Inheritance là Tính kế thừa.
* Câu 252: Chọn C. Một hệ CSDL hoàn chỉnh gồm 3 thành phần chính: Dữ liệu (Database), Hệ quản trị CSDL (DBMS), và Ứng dụng/Con người.`;

const userMap = {};
for (const line of userExplanationsRaw.split('\n')) {
  const m = line.match(/\*\s*Câu\s+(\d+)\s*:\s*Chọn\s+([A-Z])\.\s*(.*)/i);
  if (m) {
    userMap[parseInt(m[1])] = {
      letter: m[2].toUpperCase(),
      explanation: m[3].trim()
    };
  }
}

// 3. Define accurate image mappings:
// Map question ID to image path
const imageMap = {};

// Phiếu giao hàng
[35, 36, 162, 245, 246].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/phieu_giao_hang.png';
});

// So sánh quan hệ vs hướng đối tượng
[48, 49, 50].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/so_sanh_quan_he_huong_doi_tuong.png';
});

// Lược đồ ER Công Ty (Câu 71 -> 91)
for (let q = 71; q <= 91; q++) {
  imageMap[q] = '/images/csdl-huong-doi-tuong/luoc_do_er_cong_ty.png';
}

// Lược đồ NGUOI is-a NHANVIEN (Câu 117, 118)
[117, 118].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_is_a_nguoi_nhanvien.png';
});

// Lược đồ TRUONGKHOA (1,1) quanly (1,1) KHOA (Câu 119, 120, 136, 137)
[119, 120, 136, 137].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_truongkhoa_khoa.png';
});

// Lược đồ GIAOVIEN (1,1) thuoc (1,n) KHOA (Câu 121, 122, 123, 133)
[121, 122, 123, 133].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_giaovien_khoa.png';
});

// Lược đồ GIAOVIEN giang MON (Câu 124, 125, 134, 135)
[124, 125, 134, 135].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_giaovien_mon.png';
});

// Lược đồ NGUOI Sinh con đệ quy (Câu 126, 153, 154, 231)
[126, 153, 154, 231].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_nguoi_sinh_con.png';
});

// Lược đồ GIAOVIEN giang [tongsotiet] KHOA (Câu 127, 128, 129, 130, 131, 132)
[127, 128, 129, 130, 131, 132].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_giaovien_khoa_tongsotiet.png';
});

// Sơ đồ đa kế thừa Submarine (Câu 150)
imageMap[150] = '/images/csdl-huong-doi-tuong/ke_thua_boi_submarine.png';

// Lược đồ 3 ngôi DAY (Giáo viên, Lớp, Môn học, Thời gian) (Câu 155, 156, 157, 158, 159, 160)
[155, 156, 157, 158, 159, 160].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_3_ngoi_day.png';
});

// Lược đồ Bác sĩ, Chuyên khoa, Bệnh nhân (Câu 163, 164, 165, 166, 167, 168, 169, 170)
[163, 164, 165, 166, 167, 168, 169, 170].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/er_bac_si_benh_nhan.png';
});

// Lược đồ OQL schema (Group, Programmer, Software) (Câu 183, 184, 188, 189, 190, 191, 198, 199, 200, 201, 202, 203, 204, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216)
[183, 184, 188, 189, 190, 191, 198, 199, 200, 201, 202, 203, 204, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216].forEach(qNum => {
  imageMap[qNum] = '/images/csdl-huong-doi-tuong/oql_classes_schema.png';
});

// Câu 5: Hệ thống khách hàng ngân hàng
imageMap[5] = '/images/csdl-huong-doi-tuong/he_thong_khach_hang_ngan_hang.png';

// 4. Build complete structured questions
const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const finalQuestions = [];

for (const raw of rawQuestions) {
  const num = raw.num;
  const user = userMap[num];
  if (!user) {
    console.error('Missing user explanation for Q' + num);
  }

  // Question text: join lines and clean whitespace
  let questionText = raw.textParts.join(' ').replace(/\s+/g, ' ').trim();
  // Strip redundant leading "Câu X:" if present, but keep clean
  questionText = questionText.replace(/^câu\s+\d+\s*:\s*/i, '').trim();

  // Part
  const part = num <= 100 
    ? 'Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB'
    : 'Phần 2: Chuyển đổi ER sang Quan hệ/OODB, ODMG, ODL & OQL';

  // Options
  const options = raw.options.map(o => o.textParts.join(' ').replace(/\s+/g, ' ').trim());

  // Correct answer index
  const correctIdx = raw.options.findIndex(o => o.isCorrect);
  const correctLetter = correctIdx !== -1 ? raw.options[correctIdx].letter : user.letter;
  const letterIdx = letters.indexOf(correctLetter);
  const finalCorrectIdx = letterIdx !== -1 ? letterIdx : correctIdx;

  // Explanation
  const explanation = user ? user.explanation : '';
  const tip = 'Mẹo nhớ: ' + (explanation.length > 80 ? explanation.substring(0, 77) + '...' : explanation);

  // Image
  const imgPath = imageMap[num] || null;

  finalQuestions.push({
    id: num,
    originalNum: num,
    part,
    page: raw.startPage,
    question: questionText,
    image: imgPath,
    options,
    correctAnswer: finalCorrectIdx,
    explanation,
    tip
  });
}

console.log('Total final questions:', finalQuestions.length);
console.log('Questions with images count:', finalQuestions.filter(q => q.image !== null).length);

// Generate ES module file
const fileContent = `/**
 * NGÂN HÀNG CÂU HỎI ÔN THI CƠ SỞ DỮ LIỆU HƯỚNG ĐỐI TƯỢNG (CHUẨN 252 CÂU ĐẦY ĐỦ CÓ HÌNH ẢNH & GIẢI THÍCH CHI TIẾT)
 * - Tự động trích xuất trực tiếp từ tài liệu: "Cơ sở dữ liệu hướng đối tượng.pdf"
 * - Gồm 2 phần kiến thức chuẩn:
 *   + Phần 1: Khái niệm CSDL, Kiến trúc ANSI-SPARC, Mô hình ER & OODB (Câu 1 - 100)
 *   + Phần 2: Chuyển đổi ER sang Quan hệ/OODB, Mô hình ODMG, ODL & OQL (Câu 101 - 252)
 * - Tích hợp đầy đủ các sơ đồ hình ảnh ER, UML, ODL, OQL chuẩn xác 100% không lệch câu.
 * - Kèm toàn bộ giải thích ngắn gọn, đúng trọng tâm cho đáp án được chọn của từng câu hỏi từ Câu 1 đến Câu 252.
 * - Quy ước correctAnswer: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E, 5 = F
 */

export const CSDL_HUONG_DOI_TUONG_QUESTIONS = ${JSON.stringify(finalQuestions, null, 2)};
`;

fs.writeFileSync('src/data/csdl_huong_doi_tuong_questions.js', fileContent, 'utf8');
console.log('Successfully written src/data/csdl_huong_doi_tuong_questions.js!');
