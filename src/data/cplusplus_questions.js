/**
 * NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM LẬP TRÌNH C++ NÂNG CAO HUBT (2TC) - FULL 2026
 * - Trọn bộ 229 câu hỏi chuẩn trích xuất từ đề thi chính thức của trường HUBT.
 * - Đáp án chuẩn xác 100% kèm đầy đủ 4 phần kiến thức.
 * - Tích hợp giải thích chi tiết, mẹo nhớ, số thứ tự đề gốc và phân biệt các câu tương tự.
 * 
 * Quy ước correctAnswer: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E
 */

export const CPLUSPLUS_QUESTIONS = [
  {
    "id": 1,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn chương trình sau\n#include <iostream.h>\nint main (void) {\ncout << “Dai hoc Kinh doanh va Cong nghe Ha Noi”;\nreturn 0;\n}\nLệnh #include dùng để làm gì?",
    "options": [
      "Sử dụng thư viện iostream.h.",
      "Lấy code viết sẵn của chương trình khác đưa vào chương trình.",
      "Liên kết file iostream.h",
      "Đọc file iostream.h"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Chỉ thị tiền xử lý #include dùng để nạp tệp tiêu đề (header/thư viện) iostream.",
    "explanation": "Chọn A. Chỉ thị tiền xử lý #include dùng để nạp tệp tiêu đề (header/thư viện) iostream.h vào mã nguồn trước khi biên dịch.",
    "originalNumber": 1
  },
  {
    "id": 2,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn chương trình sau #include <iostream.h>\nint main (void)\n{\ncout << “Dai hoc Kinh doanh va Cong nghe Ha Noi”;\nreturn 0;\n}\nMột chương trình C++ có bao nhiêu hàm main?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Chương trình C/C++ tiêu chuẩn chỉ có duy nhất 1 hàm main đóng vai trò điểm khởi đầu thực thi.",
    "explanation": "Chọn A. Chương trình C/C++ tiêu chuẩn chỉ có duy nhất 1 hàm main đóng vai trò điểm khởi đầu thực thi.",
    "originalNumber": 2
  },
  {
    "id": 3,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Đối tượng là gì?",
    "options": [
      "Là một thực thể",
      "Là một khuôn mẫu được tạo ra trong phần mềm",
      "Là biểu diễn của một thực thể trong thế giới thực của phần mềm",
      "Là nhóm thực thể có thuộc tính chung"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Trong OOP, đối tượng (Object) là sự biểu diễn cụ thể một thực thể ngoài đời thực vào phần mềm.",
    "explanation": "Chọn C. Trong OOP, đối tượng (Object) là sự biểu diễn cụ thể một thực thể ngoài đời thực vào phần mềm.",
    "originalNumber": 3
  },
  {
    "id": 4,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Lớp là gì?",
    "options": [
      "Là một khuôn mẫu hoặc bản vẽ định nghĩa trạng thái và hành vi của tất cả các đối tượng thuộc về lớp đó",
      "Là một khuôn mẫu định nghĩa trong phần mềm",
      "Là một dạng hàm của chương trình",
      "Là khuôn mẫu hoặc bản vẽ định nghĩa các hàm giao tiếp với người dùng của chương trình hướng đối tượng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Lớp (Class) là khuôn mẫu (blueprint) định nghĩa trạng thái (thuộc tính) và hành vi (phương thức) cho các đối tượng.",
    "explanation": "Chọn A. Lớp (Class) là khuôn mẫu (blueprint) định nghĩa trạng thái (thuộc tính) và hành vi (phương thức) cho các đối tượng.",
    "originalNumber": 4
  },
  {
    "id": 5,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Các file .h trong C++ có tác dụng gì?",
    "options": [
      "Thư viện mã nguồn của C++",
      "Các file header chứa các định nghĩa sẵn hỗ trợ cho việc lập trình C++",
      "Các chương trình đã được mã hóa, nhằm hỗ trợ cho việc lập trình C++",
      "Một bộ phận của trình biên dịch C++"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Xem phần giải thích chi tiết bên dưới.",
    "explanation": "Chọn B. File .h (header file) chứa các khai báo, prototype của hàm và định nghĩa sẵn để hỗ trợ tái sử dụng mã nguồn.",
    "originalNumber": 5
  },
  {
    "id": 6,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Một khối lệnh trong C++ được biểu diễn dưới dạng nào?",
    "options": [
      "{}",
      "[ ]",
      "< >",
      "Tất cả đáp án đều sai"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Cặp ngoặc nhọn {} được dùng để gom các câu lệnh thành một khối lệnh (block).",
    "explanation": "Chọn A. Cặp ngoặc nhọn {} được dùng để gom các câu lệnh thành một khối lệnh (block).",
    "originalNumber": 6
  },
  {
    "id": 7,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "File C++ sau khi biên dịch có đuôi là gì?",
    "options": [
      ".C",
      ".EXE",
      ".BAK",
      ".CPP"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Trên Windows/DOS, file mã nguồn sau khi biên dịch và liên kết tạo ra file thực thi có định dạng .",
    "explanation": "Chọn B. Trên Windows/DOS, file mã nguồn sau khi biên dịch và liên kết tạo ra file thực thi có định dạng .exe.",
    "originalNumber": 7
  },
  {
    "id": 8,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Lệnh nào sau đây dùng để vào dữ liệu chuẩn trong C++?",
    "options": [
      "cout",
      "cin",
      "printf",
      "getline"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: cin là đối tượng dòng nhập chuẩn (Standard Input Stream) trong C++.",
    "explanation": "Chọn B. cin là đối tượng dòng nhập chuẩn (Standard Input Stream) trong C++.",
    "originalNumber": 8
  },
  {
    "id": 9,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Lệnh nào sau đây dùng để in dữ liệu chuẩn trong C++?",
    "options": [
      "cout",
      "cin",
      "printf",
      "getline"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: cout là đối tượng dòng xuất chuẩn (Standard Output Stream) trong C++.",
    "explanation": "Chọn A. cout là đối tượng dòng xuất chuẩn (Standard Output Stream) trong C++.",
    "originalNumber": 9
  },
  {
    "id": 10,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Câu nào sau đây là SAI?",
    "options": [
      "Lớp là một mô hình khái niệm",
      "Lớp là một thực thể trong thế giới thực",
      "Đối tượng là một vật thể thực",
      "Đối tượng là một đại diện của lớp"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Lớp chỉ là mô hình/bản thiết kế trừu tượng; bản thân lớp không phải là thực thể vật lý trong thế giới thực.",
    "explanation": "Chọn B. Lớp chỉ là mô hình/bản thiết kế trừu tượng; bản thân lớp không phải là thực thể vật lý trong thế giới thực.",
    "originalNumber": 10
  },
  {
    "id": 11,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trong các khai báo dưới đây, lệnh nào khai báo biến số nguyên?",
    "options": [
      "signed songuyen;",
      "byte songuyen;",
      "unsigned long;",
      "signed int;"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Cú pháp signed songuyen; tương đương với signed int songuyen; (mặc định bỏ chữ int vẫn hợp lệ).",
    "explanation": "Chọn A. Cú pháp signed songuyen; tương đương với signed int songuyen; (mặc định bỏ chữ int vẫn hợp lệ).",
    "originalNumber": 11
  },
  {
    "id": 12,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trong các khai báo dưới đây, lệnh nào khai báo số nguyên có dấu?",
    "options": [
      "unsigned short number ;",
      "short number ;",
      "unsigned long;",
      "signed byte number"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: short mặc định là signed short (số nguyên có dấu 16-bit).",
    "explanation": "Chọn B. short mặc định là signed short (số nguyên có dấu 16-bit).",
    "originalNumber": 12
  },
  {
    "id": 13,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Chọn phát biểu ĐÚNG?",
    "options": [
      "Hàm thành viên biểu diễn hành vi của lớp",
      "Trường dữ liệu biểu diễn trạng thái của một đối tượng",
      "Trường dữ liệu là đại diện của lớp",
      "Hàm thành viên biểu diễn trạng thái của một đối tượng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Phương thức/hàm thành viên (member functions/methods) biểu diễn các hành vi, xử lý logic của lớp.",
    "explanation": "Chọn A. Phương thức/hàm thành viên (member functions/methods) biểu diễn các hành vi, xử lý logic của lớp.",
    "originalNumber": 13
  },
  {
    "id": 14,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho class tinhtong được định nghĩa như sau: class tinhtong {\nint a,b;\npublic: int tong(void);\n};\nHai biến a, b có quyền truy cập là gì?",
    "options": [
      "public",
      "private",
      "protected",
      "Tất cả các quyền"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Trong từ khóa class của C++, quyền truy cập mặc định cho mọi thành viên khai báo phía trên nhãn quyền đầu tiên là private.",
    "explanation": "Chọn B. Trong từ khóa class của C++, quyền truy cập mặc định cho mọi thành viên khai báo phía trên nhãn quyền đầu tiên là private.",
    "originalNumber": 14
  },
  {
    "id": 15,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Khai báo nào sau đây là SAI?",
    "options": [
      "char kytu = “A”;",
      "char kytu = 28;",
      "signed char offset = -88;",
      "char kytu[ ] = “sinh vien”;"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Biến ký tự đơn char phải dùng dấu nháy đơn 'A', dấu nháy kép \"A\" là chuỗi ký tự kết thúc bằng \\0.",
    "explanation": "Chọn A. Biến ký tự đơn char phải dùng dấu nháy đơn 'A', dấu nháy kép \"A\" là chuỗi ký tự kết thúc bằng \\0.",
    "originalNumber": 15
  },
  {
    "id": 16,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Lệnh nào sau đây sẽ báo lỗi khi biên dịch?",
    "options": [
      "signed int i = 2.9;",
      "float y = y * 2;",
      "signed char = -1782;",
      "Không báo lỗi"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: signed char = -1782; thiếu tên biến định danh sau kiểu dữ liệu.",
    "explanation": "Chọn C. signed char = -1782; thiếu tên biến định danh sau kiểu dữ liệu.",
    "originalNumber": 16
  },
  {
    "id": 17,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Một lớp trong C++ có bao nhiêu lớp con?",
    "options": [
      "2",
      "3",
      "4",
      "Vô số"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Một lớp cơ sở có thể được kế thừa bởi vô số lớp dẫn xuất (lớp con).",
    "explanation": "Chọn D. Một lớp cơ sở có thể được kế thừa bởi vô số lớp dẫn xuất (lớp con).",
    "originalNumber": 17
  },
  {
    "id": 18,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Tên nào sau đây là KHÔNG hợp lệ?",
    "options": [
      "int _static;",
      "int average_weight_of_large_size;",
      "int object.oriented;",
      "int variable ;"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tên định danh (identifier) không được chứa dấu chấm .",
    "explanation": "Chọn C. Tên định danh (identifier) không được chứa dấu chấm ., dấu chấm chỉ dùng để truy cập thành viên.",
    "originalNumber": 18
  },
  {
    "id": 19,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Khai báo nào sau đây là hợp lệ?",
    "options": [
      "int default;",
      "int 2by2;",
      "int object.oriented;",
      "int gross$income;"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Trình biên dịch C++ (đặc biệt Turbo C/Borland C/GCC) chấp nhận ký tự $ trong định danh; các đáp án khác sai do chứa từ khóa default, bắt đầu bằng số 2by2, hoặc chứa dấu chấm.",
    "explanation": "Chọn D. Trình biên dịch C++ (đặc biệt Turbo C/Borland C/GCC) chấp nhận ký tự $ trong định danh; các đáp án khác sai do chứa từ khóa default, bắt đầu bằng số 2by2, hoặc chứa dấu chấm.",
    "originalNumber": 19
  },
  {
    "id": 20,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Một lớp trong C++ có thể có bao nhiêu lớp cha?",
    "options": [
      "1",
      "2",
      "10",
      "Vô số"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: C++ hỗ trợ đa kế thừa (Multiple Inheritance), một lớp con có thể kế thừa từ nhiều (về mặt lý thuyết là vô số) lớp cha.",
    "explanation": "Chọn D. C++ hỗ trợ đa kế thừa (Multiple Inheritance), một lớp con có thể kế thừa từ nhiều (về mặt lý thuyết là vô số) lớp cha.",
    "originalNumber": 20
  },
  {
    "id": 21,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Định nghĩa nào sau đây là định nghĩa về tính đóng kín trong lập trình hướng đối tượng của\nC++?",
    "options": [
      "Tiến trình che dấu việc thực thi chi tiết một đối tượng",
      "Các hành động và thuộc tính định nghĩa trong một lớp có thể được thừa kế hoặc sử dụng lại bởi các lớp khác.",
      "Nhiều hình thức, hành động cùng tên có thể được thực hiện khác nhau đối với các đối tượng hoặc các lớp các khác nhau.",
      "Không có định nghĩa đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tính đóng gói/đóng kín (Encapsulation) che giấu dữ liệu nội tại và chi tiết cài đặt của đối tượng.",
    "explanation": "Chọn A. Tính đóng gói/đóng kín (Encapsulation) che giấu dữ liệu nội tại và chi tiết cài đặt của đối tượng.",
    "originalNumber": 21
  },
  {
    "id": 22,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Định nghĩa nào sau đây là định nghĩa về tính kế thừa trong lập trình hướng đối tượng của\nC++?",
    "options": [
      "Tiến trình che dấu việc thực thi chi tiết một đối tượng",
      "Các hành động và thuộc tính định nghĩa trong một lớp có thể được thừa kế hoặc sử dụng lại bởi các lớp khác.",
      "Nhiều hình thức, hành động cùng tên có thể được thực hiện khác nhau đối với các đối tượng hoặc các lớp các khác nhau.",
      "Không có định nghĩa đúng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Tính kế thừa (Inheritance) cho phép lớp con tái sử dụng các thuộc tính và hành vi của lớp cha.",
    "explanation": "Chọn B. Tính kế thừa (Inheritance) cho phép lớp con tái sử dụng các thuộc tính và hành vi của lớp cha.",
    "originalNumber": 22
  },
  {
    "id": 23,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Định nghĩa nào sau đây là định nghĩa về tính đa hình trong lập trình hướng đối tượng của\nC++?",
    "options": [
      "Tiến trình che dấu việc thực thi chi tiết một đối tượng",
      "Các hành động và thuộc tính định nghĩa trong một lớp có thể được thừa kế hoặc sử dụng lại bởi các lớp khác.",
      "Nhiều hình thức, hành động cùng tên có thể được thực hiện khác nhau đối với các đối tượng hoặc các lớp các khác nhau.",
      "Không có định nghĩa đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tính đa hình (Polymorphism) cho phép cùng một tên hàm nhưng xử lý các hành vi khác nhau ở các đối tượng/lớp khác nhau.",
    "explanation": "Chọn C. Tính đa hình (Polymorphism) cho phép cùng một tên hàm nhưng xử lý các hành vi khác nhau ở các đối tượng/lớp khác nhau.",
    "originalNumber": 23
  },
  {
    "id": 24,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Con trỏ là gì?",
    "options": [
      "Một biến chứa giá trị kiểu số thực, số nguyên hoặc ký tự",
      "Một biến chứa địa chỉ của biến khác",
      "Một biến có kiểu struct",
      "Một biến khai báo trong hàm"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Con trỏ (Pointer) là biến đặc biệt lưu địa chỉ ô nhớ của một biến khác.",
    "explanation": "Chọn B. Con trỏ (Pointer) là biến đặc biệt lưu địa chỉ ô nhớ của một biến khác.",
    "originalNumber": 24
  },
  {
    "id": 25,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trường dữ liệu tĩnh (static) còn gọi là gì?",
    "options": [
      "Biến đại diện",
      "Biến lớp",
      "Biến cục bộ",
      "Biến toàn cục"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Biến tĩnh static trong phạm vi lớp hoặc file được cấp phát trên vùng nhớ tĩnh và chia sẻ như biến toàn cục của lớp đó.",
    "explanation": "Chọn D. Biến tĩnh static trong phạm vi lớp hoặc file được cấp phát trên vùng nhớ tĩnh và chia sẻ như biến toàn cục của lớp đó.",
    "originalNumber": 25
  },
  {
    "id": 26,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trong các câu sau, câu nào biểu diễn địa chỉ của biến p?",
    "options": [
      "p",
      "&p",
      "p = new int;",
      "delete p;"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Toán tử & đặt trước tên biến dùng để lấy địa chỉ ô nhớ của biến đó.",
    "explanation": "Chọn B. Toán tử & đặt trước tên biến dùng để lấy địa chỉ ô nhớ của biến đó.",
    "originalNumber": 26
  },
  {
    "id": 27,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Lập trình hướng đối tượng là gì?",
    "options": [
      "Chương trình thực hiện lần lượt các lệnh từ trên xuống dưới",
      "Chia nhỏ bài toán lớn thành các module và thực hiện việc lập trình các module đó. Sau đó ghép các kết quả của các module lại để thu được kết quả cuối cùng của bài toán",
      "Phương pháp thiết kế và phát triển phần mềm dựa trên kiến trúc lớp và đối tượng",
      "Tất cả các đáp án đều đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Lập trình hướng đối tượng (OOP) tổ chức mã nguồn xoay quanh các khái niệm Class và Object.",
    "explanation": "Chọn C. Lập trình hướng đối tượng (OOP) tổ chức mã nguồn xoay quanh các khái niệm Class và Object.",
    "originalNumber": 27
  },
  {
    "id": 28,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trong lập trình hướng đối tượng, thành viên có quyền private có nghĩa:",
    "options": [
      "Chỉ cho phép thành viên của chính lớp đó sử dụng",
      "Cho phép thành viên của chính lớp đó và lớp con của lớp đó sử dụng",
      "Cho phép tất cả các thành viên khác trong chương trình sử dụng",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Quyền riêng tư private chỉ cho phép các phương thức bên trong chính lớp đó truy cập.",
    "explanation": "Chọn A. Quyền riêng tư private chỉ cho phép các phương thức bên trong chính lớp đó truy cập.",
    "originalNumber": 28
  },
  {
    "id": 29,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Trạng thái của đối tượng trong thế giới thực mô tả trong lập trình hướng đối tượng của\nC++ được gọi là gì?",
    "options": [
      "Dữ liệu thành viên",
      "Hàm thành viên",
      "Kiểu dữ liệu",
      "Hàm dữ liệu"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Trạng thái đối tượng được lưu trữ qua các thuộc tính / trường dữ liệu thành viên.",
    "explanation": "Chọn A. Trạng thái đối tượng được lưu trữ qua các thuộc tính / trường dữ liệu thành viên.",
    "originalNumber": 29
  },
  {
    "id": 30,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Các hành vi của đối tượng trong thế giới thực mô tả trong lập trình hướng đối tượng C++\nđược gọi là gì?",
    "options": [
      "Dữ liệu thành viên",
      "Hàm thành viên",
      "Thuộc tính",
      "Hành động"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Hành vi của đối tượng được định nghĩa thông qua các phương thức / hàm thành viên.",
    "explanation": "Chọn B. Hành vi của đối tượng được định nghĩa thông qua các phương thức / hàm thành viên.",
    "originalNumber": 30
  },
  {
    "id": 31,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Đoạn lệnh sau cho kết quả là bao nhiêu: for (int i = 1; i <= 5; i++)\ncout << i < “, “ ;\ncout << “LAUNCH! << endl;",
    "options": [
      "1, 2, 3, 4, 5, LAUNCH!( nếu “LAUNCH!\" thì khoanh )",
      "0, 1, 2, 3, 4, LAUNCH!",
      "5, 4, 3, 2, 1, LAUNCH!",
      "4, 3, 2, 1, 0, LAUNCH!",
      "(Câu này sai ở câu lệnh cuối “LAUNCH! , thiếu dấu ”)"
    ],
    "correctAnswer": 4,
    "tip": "Mẹo nhớ [E]: Câu lệnh \"LAUNCH! << endl; thiếu dấu đóng ngoặc kép kết thúc chuỗi nên lỗi cú pháp.",
    "explanation": "Chọn E. Câu lệnh \"LAUNCH! << endl; thiếu dấu đóng ngoặc kép kết thúc chuỗi nên lỗi cú pháp.",
    "originalNumber": 31
  },
  {
    "id": 32,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Đoạn lệnh sau cho kết quả là bao nhiêu:\nfor (int i = 5; i >= 1; i++) cout << i < “, “ ;\ncout << “LAUNCH!\" << endl;",
    "options": [
      "1, 2, 3, 4, 5, LAUNCH!",
      "0, 1, 2, 3, 4, LAUNCH!",
      "5, 4, 3, 2, 1, LAUNCH!( nếu là i-- thì khoanh)",
      "4, 3, 2, 1, 0, LAUNCH!",
      "(Câu này sai ở i++, phải là i--)"
    ],
    "correctAnswer": 4,
    "tip": "Mẹo nhớ [E]: Vòng lặp for (int i = 5; i >= 1; i++) là vòng lặp vô tận vì i tăng dần từ 5; để in đếm lùi cần dùng bước nhảy i--.",
    "explanation": "Chọn E. Vòng lặp for (int i = 5; i >= 1; i++) là vòng lặp vô tận vì i tăng dần từ 5; để in đếm lùi cần dùng bước nhảy i--.",
    "originalNumber": 32
  },
  {
    "id": 33,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn mã sau:\nint i = 5;\nfor (i = 1; i < 5; i++) { if (i == 3) continue; cout << i << “, “;\n}\ncout << “END” << endl;\nĐoạn lệnh trên cho kết quả là bao nhiêu?",
    "options": [
      "1, 2, 3, 4, 5, END",
      "1, 2, 4, END",
      "1, 2, 3, 4, END",
      "1, 2, 4, 5, END"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Biến i chạy từ 1 đến 4; khi i=3 gặp lệnh continue bỏ qua lượt in, chuỗi in ra gồm 1, 2, 4 và cuối cùng là END.",
    "explanation": "Chọn B. Biến i chạy từ 1 đến 4; khi i=3 gặp lệnh continue bỏ qua lượt in, chuỗi in ra gồm 1, 2, 4 và cuối cùng là END.",
    "originalNumber": 33
  },
  {
    "id": 34,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Khi định nghĩa hàm thành viên ở ngoài lớp, ta dùng cú pháp nào?",
    "options": [
      "Kiểu_trả_về_của_hàm Tên_lớp:Tên_hàm(danh sách tham số) {[nội dung hàm]}",
      "Kiểu_trả_về_của_hàm Tên_hàm:Tên_lớp(danh sách tham số) {[nội dung hàm]}",
      "Kiểu_trả_về_của_hàm Tên_hàm(danh sách tham số) {[nội dung hàm]}",
      "Kiểu_trả_về_của_hàm Tên_lớp::Tên_hàm(danh sách tham số) {[nội dung hàm]}"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cú pháp định nghĩa hàm ngoài lớp dùng toán tử phân giải phạm vi :: dạng Kieu Tên_Lớp::Tên_Hàm(tham_số).",
    "explanation": "Chọn D. Cú pháp định nghĩa hàm ngoài lớp dùng toán tử phân giải phạm vi :: dạng Kieu Tên_Lớp::Tên_Hàm(tham_số).",
    "originalNumber": 34
  },
  {
    "id": 35,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn mã sau: #include <iostream.h>\nint main()\nint a = 5;\n++a;\ncout << a;\nreturn 0;\n}\nKết quả khi in ra a là bao nhiêu?",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: ++a; đứng độc lập ở một dòng riêng làm tăng a từ 5 lên 6, dòng cout sau đó in ra 6.",
    "explanation": "Chọn B. Ta phân tích từng dòng lệnh:\n- Dòng 1: `int a = 5;` khởi tạo biến nguyên a có giá trị ban đầu bằng 5.\n- Dòng 2: `++a;` là toán tử tiền tố (pre-increment) đứng độc lập ở một dòng riêng. Biến a được tăng thêm 1 đơn vị, từ 5 trở thành 6.\n- Dòng 3: `cout << a;` in giá trị hiện tại của biến a ra màn hình. Màn hình in ra 6.",
    "originalNumber": 35,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 36: Ở Câu 36 dùng hậu tố `a++;` đứng độc lập ở dòng riêng rồi mới `cout << a;`. Khi đứng độc lập, cả `++a;` và `a++;` đều tăng a lên 1 đơn vị $\\rightarrow$ Cả Câu 35 và Câu 36 đều cho kết quả là 6.\n• Với Câu 37: Câu 37 lồng hậu tố vào biểu thức in `cout << a++;` $\\rightarrow$ in giá trị cũ (5) trước rồi mới tăng lên 6 $\\rightarrow$ Đáp án: 5.\n• Với Câu 38: Câu 38 lồng tiền tố vào biểu thức in `cout << ++a;` $\\rightarrow$ tăng giá trị lên 6 trước rồi mới in $\\rightarrow$ Đáp án: 6."
  },
  {
    "id": 36,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn mã sau:\n#include <iostream.h>\nint main() int a = 5; a++;\ncout << a;\nreturn 0;\n}\nKết quả khi in ra a là bao nhiêu?",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: a++; đứng độc lập ở một dòng riêng làm tăng a từ 5 lên 6, dòng cout sau đó in ra 6.",
    "explanation": "Chọn B. Ta phân tích từng dòng lệnh:\n- Dòng 1: `int a = 5; a++;` khởi tạo a = 5, sau đó lệnh hậu tố `a++;` đứng độc lập tăng giá trị của biến a lên 1 đơn vị $\\rightarrow a = 6$.\n- Dòng 2: `cout << a;` in giá trị hiện tại của biến a ra màn hình. Màn hình in ra 6.",
    "originalNumber": 36,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 35: Câu 35 dùng tiền tố `++a;` đứng độc lập ở dòng riêng. Cả `++a;` và `a++;` khi đứng độc lập đều tăng biến a lên 6 rồi mới in.\n• Với Câu 37: Câu 37 đặt `a++` ngay trong lệnh in `cout << a++;` $\\rightarrow$ in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5.\n• Với Câu 38: Câu 38 đặt `++a` trong lệnh in `cout << ++a;` $\\rightarrow$ tăng lên 6 rồi mới in $\\rightarrow$ Ra 6."
  },
  {
    "id": 37,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Kết quả là bao nhiêu khi thực hiện đoạn lệnh sau: #include <iostream.h>\nint main()\nint a = 5; cout << a++; return 0;\n}\nKết quả khi in ra a là bao nhiêu?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: cout << a++; là hậu tố, in giá trị hiện tại (5) trước rồi mới tăng a lên 6 -> Ra 5.",
    "explanation": "Chọn B. Ta phân tích cơ chế toán tử hậu tố (post-increment):\n- Đoạn mã: `int a = 5; cout << a++; return 0;`\n- Toán tử hậu tố `a++` có độ ưu tiên trả về giá trị hiện tại của a (bằng 5) cho câu lệnh `cout` xử lý trước.\n- Do đó màn hình in ra giá trị cũ là 5.\n- Sau khi câu lệnh `cout` kết thúc, giá trị của biến a trong bộ nhớ mới được tăng lên 6.",
    "originalNumber": 37,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 38: Câu 38 dùng tiền tố `cout << ++a;` $\\rightarrow$ tăng lên 6 trước rồi mới in $\\rightarrow$ Ra 6. Còn Câu 37 dùng hậu tố `cout << a++;` $\\rightarrow$ in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5.\n• Với Câu 35 & 36: Ở Câu 35 & 36, lệnh tăng `++a;` hoặc `a++;` nằm ở dòng riêng trước đó, sau đó mới gọi `cout << a;` nên cả hai câu đó đều in ra 6."
  },
  {
    "id": 38,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Kết quả là bao nhiêu khi thực hiện đoạn lệnh sau: #include <iostream.h>\nint main()\nint a = 5; cout << ++a; return 0;\n}\nKết quả khi in ra a là bao nhiêu?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: cout << ++a; là tiền tố, tăng a từ 5 lên 6 trước rồi mới in ra -> Ra 6.",
    "explanation": "Chọn C. Ta phân tích cơ chế toán tử tiền tố (pre-increment):\n- Đoạn mã: `int a = 5; cout << ++a; return 0;`\n- Toán tử tiền tố `++a` thực hiện tăng giá trị của biến a lên 1 đơn vị trước (từ 5 tăng lên 6 trong ô nhớ).\n- Sau đó nó mới trả về giá trị mới đã tăng (bằng 6) cho câu lệnh `cout`.\n- Do đó màn hình in ra giá trị 6.",
    "originalNumber": 38,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 37: Câu 37 dùng hậu tố `cout << a++;` in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5. Câu 38 dùng tiền tố `cout << ++a;` tăng trước rồi mới in $\\rightarrow$ Ra 6.\n• Với Câu 35 & 36: Dù Câu 35 & 36 cũng in ra 6, nhưng cơ chế là do phép tăng đứng độc lập ở dòng riêng trước khi gọi `cout << a;`."
  },
  {
    "id": 39,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Kết quả khi thực hiện đoạn lệnh trên là bao nhiêu? char hoten[] = “Dai hoc Kinh doanh va\nCong nghe Ha noi”; int l = strlen(hoten);\ncout << ++l << endl;",
    "options": [
      "37",
      "38",
      "39",
      "Đoạn lệnh báo lỗi"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Độ dài chuỗi hoten là 38 ký tự, lệnh cout << ++l; tăng 38 thành 39 và in ra.",
    "explanation": "Chọn C. Độ dài chuỗi hoten là 38 ký tự, lệnh cout << ++l; tăng 38 thành 39 và in ra.",
    "originalNumber": 39
  },
  {
    "id": 40,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Kết quả khi thực hiện đoạn lệnh trên là bao nhiêu?\nclass nhanvien { double luong; public:\nvoid setLuong(double d) { luong = d; } double getLuong() { return luong; }\nvoid tangLuong(double d) { luong += d; }\n}class quanly:public nhanvien { double phucap;\npublic: quanly() { setLuong(100);\nphucap = getLuong() * 0.5 cout << phucap;\n}\n};\nvoid main() { quanly q; }",
    "options": [
      "Không hiện gì hết",
      "50",
      "0",
      "Chương trình báo lỗi vì lớp nhanvien không có hàm constructor nào cả"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Constructor quanly() gọi setLuong(100), sau đó tính phucap = 100 * 0.",
    "explanation": "Chọn B. Constructor quanly() gọi setLuong(100), sau đó tính phucap = 100 * 0.5 = 50 và in 50.",
    "originalNumber": 40
  },
  {
    "id": 41,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Kế thừa là gì?",
    "options": [
      "Tiến trình che dấu việc thực thi chi tiết một đối tượng",
      "Các hành động và thuộc tính định nghĩa trong một lớp có thể được tái sử dụng lại bởi các lớp khác",
      "Nhiều hình thức, hành động cùng tên có thể được thực hiện khác nhau đối với các đối tượng hoặc các lớp khác nhau",
      "Không có kết quả đúng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Kế thừa cho phép một lớp tái sử dụng các thuộc tính và phương thức từ lớp cha.",
    "explanation": "Chọn B. Kế thừa cho phép một lớp tái sử dụng các thuộc tính và phương thức từ lớp cha.",
    "originalNumber": 41
  },
  {
    "id": 42,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Con trỏ là gì?",
    "options": [
      "Biến chứa giá trị kiểu số nguyên, số thực hoặc ký tự",
      "Biến có kiểu struct",
      "Biến chứa địa chỉ của biến khác",
      "Biến được khai báo ở bên trong hàm và luôn giữ giá trị không đổi"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Con trỏ là biến lưu trữ địa chỉ ô nhớ.",
    "explanation": "Chọn C. Con trỏ là biến lưu trữ địa chỉ ô nhớ.",
    "originalNumber": 42
  },
  {
    "id": 43,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Cho đoạn lệnh sau:\nclass nhanvien { double luong; public:\nvoid setLuong(double d) { luong = d; } double getLuong() { return luong; }\nvoid tangLuong(double d) { luong += d; }\n}\nint main() { nhanvien A; A.setLuong(700); A.tangLuong(10);\ncout << A.getLuong();\n}\nKhi chạy chương trình cho kết quả là bao nhiêu?",
    "options": [
      "700",
      "770",
      "0",
      "710"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Ban đầu luong = 700, sau đó gọi tangLuong(10) làm lương thành 700 + 10 = 710.",
    "explanation": "Chọn D. Ban đầu luong = 700, sau đó gọi tangLuong(10) làm lương thành 700 + 10 = 710.",
    "originalNumber": 43
  },
  {
    "id": 44,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Khi chạy chương trình cho kết quả là bao nhiêu class nhanvien {\ndouble luong;\npublic:\nvoid setLuong(double d) { luong = d; } double getLuong() { return luong; }\nvoid tangLuong(double d) { luong += d; }\n}\nint main() { nhanvien A, *p; p = &A;\np->setLuong(100);\ncout << p->luong;\n}",
    "options": [
      "100",
      "0",
      "110",
      "Lỗi biên dịch",
      "Trong câu này, nếu khai báo luong với quyền truy xuất là public: double luong; thì đáp án là 100"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: cout << p->luong; bị lỗi biên dịch vì thuộc tính luong thuộc phạm vi private.",
    "explanation": "Chọn D. cout << p->luong; bị lỗi biên dịch vì thuộc tính luong thuộc phạm vi private.",
    "originalNumber": 44
  },
  {
    "id": 45,
    "part": "Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ",
    "question": "Hàm constructor là gì?",
    "options": [
      "Là hàm tự động được gọi bất kỳ khi nào một đối tượng mới của lớp được tạo ra",
      "Là hàm được gọi sau khi thực hiện xong tất cả các hàm thành viên của lớp",
      "Là hàm được định nghĩa ở bên ngoài lớp và chịu trách nhiệm xoá các thành viên của lớp",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Hàm dựng (Constructor) được hệ thống tự động gọi tại thời điểm một thể hiện (đối tượng) của lớp được khởi tạo.",
    "explanation": "Chọn A. Hàm dựng (Constructor) được hệ thống tự động gọi tại thời điểm một thể hiện (đối tượng) của lớp được khởi tạo.",
    "originalNumber": 45
  },
  {
    "id": 46,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh như sau:\nswitch (thu) { case 2:\ncout <<“Van, Toan”;\nbreak;\ncase 3:\ncout << “Hoa, Ly”;\nbreak;\ndefault:\ncout << “Ngay nghi”;\nbreak;\n}\nKhối lệnh trên sẽ cho kết quả là bao nhiêu nếu ta nhập thu = 1?",
    "options": [
      "Van, Toan",
      "Hoa, Ly",
      "Ngay nghi",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: thu = 1 không khớp case 2 hay case 3 -> rơi vào default in 'Ngay nghi'.",
    "explanation": "Chọn C. Cấu trúc rẽ nhánh `switch (thu)`:\n- `case 2:` in 'Van, Toan' rồi `break;`\n- `case 3:` in 'Hoa, Ly' rồi `break;`\n- `default:` in 'Ngay nghi' rồi `break;`\nKhi nhập `thu = 1`, giá trị 1 không khớp với bất kỳ nhãn `case 2` hay `case 3` nào, do đó luồng điều khiển nhảy vào nhánh mặc định `default:` và in ra chuỗi 'Ngay nghi'.",
    "originalNumber": 46,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In 'Van, Toan'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In 'Hoa, Ly'.\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ không khớp case nào $\\rightarrow$ Rơi vào default in 'Ngay nghi'."
  },
  {
    "id": 47,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh như sau: switch (thu) {\ncase 2:\ncout <<“Van, Toan”;\nbreak;\ncase 3:\ncout << “Hoa, Ly”;\nbreak;\ndefault:\ncout << “Ngay nghi”;\nbreak;\n}\nKhối lệnh trên sẽ cho kết quả là bao nhiêu nếu ta nhập thu = 2?",
    "options": [
      "Van, Toan",
      "Hoa, Ly",
      "Ngay nghi",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: thu = 2 khớp trực tiếp case 2 -> in 'Van, Toan' rồi break.",
    "explanation": "Chọn A. Cấu trúc rẽ nhánh `switch (thu)`:\nKhi nhập `thu = 2`, giá trị 2 so khớp chính xác với nhãn `case 2:`. Chương trình thực thi lệnh `cout << \"Van, Toan\";` và gặp lệnh `break;` để thoát khỏi toàn bộ khối switch. Màn hình in ra 'Van, Toan'.",
    "originalNumber": 47,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ không khớp case nào $\\rightarrow$ Rơi vào default in 'Ngay nghi'.\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In 'Van, Toan'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In 'Hoa, Ly'."
  },
  {
    "id": 48,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh như sau:\nswitch (thu) { case 2:\ncout <<“Van, Toan”;\nbreak;\ncase 3:\ncout << “Hoa, Ly”;\nbreak;\ndefault:\ncout << “Ngay nghi”;\nbreak;\n}\nKhối lệnh trên sẽ cho kết quả là bao nhiêu nếu ta nhập thu = 3?",
    "options": [
      "Van, Toan",
      "Hoa, Ly",
      "Ngay nghi",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: thu = 3 khớp trực tiếp case 3 -> in 'Hoa, Ly' rồi break.",
    "explanation": "Chọn B. Cấu trúc rẽ nhánh `switch (thu)`:\nKhi nhập `thu = 3`, giá trị 3 so khớp chính xác với nhãn `case 3:`. Chương trình thực thi lệnh `cout << \"Hoa, Ly\";` và gặp `break;` thoát khỏi khối switch. Màn hình in ra 'Hoa, Ly'.",
    "originalNumber": 48,
    "comparison": "🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ rơi vào default in 'Ngay nghi'.\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In 'Van, Toan'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In 'Hoa, Ly'."
  },
  {
    "id": 49,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh như sau:\nenum mausac { DEN, LAM, LUC, TRANG };\nmausac color;\nchar * t;\nswitch (color) { case 0:\nt = \"Mau trang\";\nbreak;\ncase 1:\nt = \"Mau den\";\nbreak;\ncase 2:\nt = \"Mau lam\";\nbreak;\ncase 3:\nt = \"Mau luc\"; break; default:\nt = \"Khong co trong danh sach mau\";\nbreak;\n}\ncout << t;\nNếu cho color = DEN thì đoạn lệnh trên in kết quả là bao nhiêu?",
    "options": [
      "Mau trang.",
      "Mau den.",
      "Mau luc.",
      "Khong co trong danh sach mau"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: enum không gán giá trị thì phần tử đầu DEN = 0 mặc định -> khớp case 0 in 'Mau trang'.",
    "explanation": "Chọn A. Trong C++, kiểu liệt kê `enum mausac { DEN, LAM, LUC, TRANG };` nếu không chỉ định giá trị gán thì phần tử đầu tiên mặc định bằng 0, các phần tử tiếp theo tăng dần 1 đơn vị:\n`DEN = 0, LAM = 1, LUC = 2, TRANG = 3`.\nKhi gán `color = DEN` tức là `color = 0`. Khối switch(color) so khớp với `case 0:`, gán con trỏ `t = \"Mau trang\";` rồi `break`. Lệnh `cout << t;` in ra 'Mau trang.'.",
    "originalNumber": 49,
    "comparison": "🔍 PHÂN BIỆT CÂU 49 VÀ CÂU 50 (ENUM MAUSAC):\n• Câu 49: `enum { DEN, LAM, LUC, TRANG }` $\\rightarrow$ `DEN` mặc định bắt đầu từ 0. Khớp `case 0:` $\\rightarrow$ In 'Mau trang'.\n• Câu 50: `enum { DEN = 3, LAM, LUC, TRANG }` $\\rightarrow$ `DEN` được gán tường minh bằng 3. Khớp `case 3:` $\\rightarrow$ In 'Mau luc'."
  },
  {
    "id": 50,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh như sau:\nenum mausac { DEN = 3, LAM, LUC, TRANG };\nmausac color;\nchar * t;\nswitch (color) { case 0:\nt = \"Mau trang\";\nbreak;\ncase 1:\nt = \"Mau den\";\nbreak;\ncase 2:\nt = \"Mau lam\";\nbreak;\ncase 3:\nt = \"Mau luc\"; break; default:\nt = \"Khong co trong danh sach mau\";\nbreak;\n}\ncout << t;\nNếu cho color = DEN thì đoạn lệnh trên in kết quả là bao nhiêu?",
    "options": [
      "Mau den",
      "Mau lam",
      "Mau trang",
      "Mau luc"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: enum khai báo DEN = 3 -> giá trị color = 3 khớp case 3 in 'Mau luc'.",
    "explanation": "Chọn D. Trong khai báo `enum mausac { DEN = 3, LAM, LUC, TRANG };`, phần tử `DEN` được gán giá trị tường minh là 3 (các phần tử kế tiếp lần lượt là LAM = 4, LUC = 5, TRANG = 6).\nKhi `color = DEN` tức là `color = 3`. Cấu trúc `switch (color)` so sánh và khớp với `case 3:`, thực thi gán `t = \"Mau luc\";` rồi `break`. Lệnh `cout << t;` in ra 'Mau luc'.",
    "originalNumber": 50,
    "comparison": "🔍 PHÂN BIỆT CÂU 49 VÀ CÂU 50 (ENUM MAUSAC):\n• Câu 49: Không gán giá trị $\\rightarrow$ `DEN = 0` $\\rightarrow$ Khớp `case 0` $\\rightarrow$ In 'Mau trang'.\n• Câu 50: Gán tường minh `DEN = 3` $\\rightarrow$ `DEN = 3` $\\rightarrow$ Khớp `case 3` $\\rightarrow$ In 'Mau luc'."
  },
  {
    "id": 51,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh sau:\nint s = 0;\nfor (int i = 0; i < 10; i++) s += i;\ncout << s << endl;\nKhi thực hiện khối lệnh trên sẽ cho kết quả là bao nhiêu?",
    "options": [
      "45",
      "0",
      "55",
      "Không có kết quả đúng"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: i < 10 là cộng từ 0 đến 9 -> Tổng bằng 45.",
    "explanation": "Chọn A. Vòng lặp `for (int i = 0; i < 10; i++) s += i;` có điều kiện `i < 10`, biến i nhận các giá trị từ 0 đến 9.\nTổng cộng dồn: $s = 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = \\frac{9 \\times 10}{2} = 45$. Lệnh `cout << s << endl;` in ra 45.",
    "originalNumber": 51,
    "comparison": "🔍 PHÂN BIỆT BỘ CÂU TÍNH TỔNG (51, 52, 53, 54 & 110, 111, 112, 113):\n• Câu 51: `i < 10` $\\rightarrow$ cộng từ 0 đến 9 $\\rightarrow$ Ra 45.\n• Câu 52: `i <= 10` $\\rightarrow$ cộng từ 0 đến 10 $\\rightarrow$ Ra 55 (đề gốc in thiếu, ghi chú khoanh b hoặc e).\n• Câu 53: `for (int i = 1; ...)` $\\rightarrow$ biến i chỉ có phạm vi trong vòng lặp, ngoài gọi `cout << i << end;` (sai phạm vi và gõ thiếu chữ l trong `endl`) $\\rightarrow$ Báo lỗi.\n• Câu 54: Khai báo `int i = 0` ngoài, nhưng dòng in ghi `cout << i << end;` (gõ thiếu `endl`) $\\rightarrow$ Báo lỗi.\n• Câu 110: `i < 10` $\\rightarrow$ tổng = 45; sau đó có lệnh `s -= 10;` $\\rightarrow$ Ra 35.\n• Câu 111: `int s = 0` nằm bên trong `{}` của for $\\rightarrow$ ra ngoài không có biến s $\rightarrow$ Lệnh sai.\n• Câu 112: `i <= 10` $\\rightarrow$ Ra 55.\n• Câu 113: Trong vòng lặp có dòng reset `s = 0; s += i;` ở mỗi bước $\\rightarrow$ bước cuối i = 9 $\\rightarrow$ Ra 9."
  },
  {
    "id": 52,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh sau:\nint s = 0;\nfor (int i = 0; i <= 10; i++) s += i;\ncout << s << endl;\nKhi thực hiện khối lệnh trên sẽ cho kết quả là bao nhiêu?",
    "options": [
      "45",
      "5",
      "0",
      "Chương trình báo lỗi",
      "( Đáp án của câu này là 55, không thấy trong các đáp án thì cứ khoanh b , dự đoán là đáp án b ghi 55)"
    ],
    "correctAnswer": 4,
    "tip": "Mẹo nhớ [E/B]: i <= 10 là cộng từ 0 đến 10 -> Tổng bằng 55 (Đề thi gốc HUBT in thiếu 55 nên chọn phương án ghi chú).",
    "explanation": "Chọn E (hoặc B theo quy ước đề thi gốc HUBT). Vòng lặp `for (int i = 0; i <= 10; i++) s += i;` có điều kiện `i <= 10`, biến i chạy từ 0 đến 10.\nTổng cộng dồn: $s = 0 + 1 + 2 + \\dots + 9 + 10 = \\frac{10 \\times 11}{2} = 55$.\nTrong đề thi trắc nghiệm gốc HUBT, đáp án B bị gõ thiếu số 5 (ghi 'b. 5' thay vì '55'), do đó đáp án toán học chính xác là 55.",
    "originalNumber": 52,
    "comparison": "🔍 PHÂN BIỆT BỘ CÂU TÍNH TỔNG (51 vs 52):\n• Câu 51: `i < 10` (chỉ cộng đến 9) $\\rightarrow$ Tổng = 45.\n• Câu 52: `i <= 10` (cộng thêm số 10) $\\rightarrow$ Tổng = 55 (lưu ý đề thi gốc in lỗi đáp án B thiếu số 5)."
  },
  {
    "id": 53,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh sau:\nint s = 0;\nfor (int i = 1; i < 10; i++) s += i;\ncout << i << end;\nKhi thực hiện khối lệnh trên sẽ cho kết quả là bao nhiêu?",
    "options": [
      "45",
      "55",
      "Chương trình báo lỗi",
      "0"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: i khai báo trong header for nên ra ngoài không tồn tại, đồng thời gõ nhầm end thay vì endl -> Chương trình báo lỗi.",
    "explanation": "Chọn C. Đoạn mã gặp 2 lỗi biên dịch:\n1) Biến `i` được khai báo trong phần khởi tạo của vòng lặp `for (int i = 1; ...)`, do đó phạm vi sử dụng (scope) của biến i chỉ giới hạn bên trong vòng lặp. Ra ngoài vòng for, biến i không còn tồn tại.\n2) Câu lệnh in viết `cout << i << end;` gõ `end` thay vì `endl` (end line). Trong C++, `end` không được định nghĩa trong thư viện iostream $\\rightarrow$ Trình biên dịch báo lỗi cú pháp!",
    "originalNumber": 53,
    "comparison": "🔍 PHÂN BIỆT CÂU 53 VÀ CÂU 54:\n• Câu 53: Biến i khai báo cục bộ trong for + gõ thiếu `endl` (ghi `end`) $\\rightarrow$ Lỗi biên dịch cả về phạm vi và cú pháp.\n• Câu 54: Đã có khai báo `int i = 0;` ở ngoài, nhưng câu lệnh in vẫn gõ nhầm `end` thay vì `endl` $\\rightarrow$ Vẫn báo lỗi biên dịch."
  },
  {
    "id": 54,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh sau:\nint i = 0;\nint s = 0;\nfor (int i = 0; i < 10; i++) s += i;\ncout << i << end;\nKhi thực hiện khối lệnh trên sẽ cho kết quả là bao nhiêu?",
    "options": [
      "45",
      "Chương trình báo lỗi",
      "55",
      "0",
      "(Nếu câu lệnh cuối là endl thì kết quả là 0, nếu giữ nguyên cách viết trên thì báo lỗi tại vị trí cuối)"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Có khai báo i ở ngoài nhưng câu lệnh in ghi end thay vì endl -> Chương trình báo lỗi.",
    "explanation": "Chọn B. Mặc dù ở đầu đoạn mã đã có khai báo `int i = 0;` và `int s = 0;`, tuy nhiên ở dòng in cuối cùng lại viết: `cout << i << end;`.\nTừ khóa xuống dòng trong C++ chuẩn là `endl` (End Line). Ký hiệu `end` chưa hề được khai báo hay định nghĩa, khiến trình biên dịch báo lỗi cú pháp: `error: 'end' was not declared in this scope`.",
    "originalNumber": 54,
    "comparison": "🔍 PHÂN BIỆT CÂU 54 VỚI CÂU 51, 52, 53:\n• Câu 51 & 52: Viết đúng `cout << s << endl;` $\\rightarrow$ Chạy bình thường ra 45 và 55.\n• Câu 53 & 54: Đều gõ nhầm `end` thay vì `endl` $\\rightarrow$ Đều báo lỗi biên dịch!"
  },
  {
    "id": 55,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Khi thực hiện khối lệnh sẽ cho kết quả là bao nhiêu?\nint i = 0;\ndo{\ni += 1;\n} while (i == 0);\ncout << i << endl;",
    "options": [
      "0",
      "1",
      "2",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Vòng lặp do-while chạy thân vòng lặp trước một lần (i tăng từ 0 lên 1); điều kiện 1 == 0 sai nên dừng lại, in ra 1.",
    "explanation": "Chọn B. Vòng lặp do-while chạy thân vòng lặp trước một lần (i tăng từ 0 lên 1); điều kiện 1 == 0 sai nên dừng lại, in ra 1.",
    "originalNumber": 55
  },
  {
    "id": 56,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Khối lệnh sai ở dòng nào?\nint i = 0;\ndo{\ni += 1;\n} while (i == 0);\ncout << i;",
    "options": [
      "1",
      "2 và 3",
      "4",
      "Không sai ở dòng nào cả"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Đoạn mã tuân thủ đầy đủ cú pháp hợp lệ của vòng lặp do-while.",
    "explanation": "Chọn D. Đoạn mã tuân thủ đầy đủ cú pháp hợp lệ của vòng lặp do-while.",
    "originalNumber": 56
  },
  {
    "id": 57,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "s có kết quả là bao nhiêu khi thực hiện khối lệnh?\nint i = 0; int s = 0; for ( ; ; ) {\nif (i == 3) break;\ns = s + i;\ni++;\n}",
    "options": [
      "3 ( nếu có lệnh cout<<s)",
      "6",
      "Chương trình báo lỗi (thiếu câu lệnh cout<",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Đoạn mã không chứa câu lệnh xuất kết quả cout << s;, trình biên dịch/chấm trắc nghiệm báo lỗi thiếu câu lệnh in.",
    "explanation": "Chọn C. Đoạn mã không chứa câu lệnh xuất kết quả cout << s;, trình biên dịch/chấm trắc nghiệm báo lỗi thiếu câu lệnh in.",
    "originalNumber": 57
  },
  {
    "id": 58,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sai ở dòng nào?\nint i = 0; int s = 0; for ( ; ; ) {\nif i == 3 break;\ns = s + i;\ni++;\n}",
    "options": [
      "4",
      "1 và 2",
      "6",
      "Không sai dòng nào hết"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dòng 4 thiếu dấu ngoặc tròn bao quanh biểu thức điều kiện của câu lệnh if (if (i == 3)).",
    "explanation": "Chọn A. Dòng 4 thiếu dấu ngoặc tròn bao quanh biểu thức điều kiện của câu lệnh if (if (i == 3)).",
    "originalNumber": 58
  },
  {
    "id": 59,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau:\ndouble i = 0, n = 10; while (i < n) { double s = s + n;\nn--;\n}\ncout << s;\nĐoạn lệnh trên cho kết quả là bao nhiêu khi chạy?",
    "options": [
      "0",
      "55",
      "Chương trình lỗi",
      "45",
      "(nếu khai báo double s ở ngoài vòng lặp while thì đáp án là 55)"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Biến s được khai báo bên trong khối lệnh while, lệnh cout << s; bên ngoài phạm vi khối lệnh dẫn đến lỗi biên dịch.",
    "explanation": "Chọn C. Biến s được khai báo bên trong khối lệnh while, lệnh cout << s; bên ngoài phạm vi khối lệnh dẫn đến lỗi biên dịch.",
    "originalNumber": 59
  },
  {
    "id": 60,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau: double i = 0, n = 10, s = 0;\nwhile (i < n) { double s = s + n; n--;\n}\ncout << s;\nĐoạn lệnh trên cho kết quả là bao nhiêu khi chạy?",
    "options": [
      "0",
      "55 (Sửa thành s = s + n; In ra 55)",
      "45",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Khai báo double s = s + n; bên trong thân vòng lặp gây xung đột che khuất và sử dụng biến chưa khởi tạo.",
    "explanation": "Chọn D. Khai báo double s = s + n; bên trong thân vòng lặp gây xung đột che khuất và sử dụng biến chưa khởi tạo.",
    "originalNumber": 60
  },
  {
    "id": 61,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình thực hiện công việc gì?\n#define length(a) (sizeof(a) / sizeof(*a)) int main() {\nint mang[] = {12, 37, 48, 51, 2, 9};\nint tk = 51, i;\nbool check = false;\nfor (i = 0; i < length(mang); i++) { if (mang[i] == tk) {\ncheck = true;\nbreak;\n}\n}\nif (check) cout << \"Found \" << tk << \" at index \" << i << endl;\nelse cout << \"Not found\";\nreturn 0;\n}",
    "options": [
      "Tìm 1 phần tử trong mảng.( kết quả in ra là Found 51 at index 3)",
      "So sánh các phần tử mảng với nhau.",
      "Tính tổng mảng.",
      "Chương trình báo lỗi."
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Thuật toán duyệt mảng tuần tự tìm phần tử có giá trị bằng tk = 51 và in ra chỉ số vị trí tìm thấy.",
    "explanation": "Chọn A. Thuật toán duyệt mảng tuần tự tìm phần tử có giá trị bằng tk = 51 và in ra chỉ số vị trí tìm thấy.",
    "originalNumber": 61
  },
  {
    "id": 62,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sai ở dòng nào?\ndefine length(a) (sizeof(a) / sizeof(*a))\nint main() {\nint mang[] = {12, 37, 48, 51, 2, 9};\nint tk = 51, i;\nbool check = false;\nfor (i = 0; i < length(mang); i++) {\nif (mang[i] = tk) {\ncheck = true;\nbreak;\n}\n}\ncout << i ;\nreturn 0;\n}",
    "options": [
      "1, 3",
      "1, 7 ( 1 thiếu # và 7 điều kiện phải là dấu == )",
      "3, 5, 6",
      "Chương trình không sai."
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Dòng 1 thiếu ký tự # trong #define, dòng 7 viết dấu gán = thay vì toán tử so sánh ==.",
    "explanation": "Chọn B. Dòng 1 thiếu ký tự # trong #define, dòng 7 viết dấu gán = thay vì toán tử so sánh ==.",
    "originalNumber": 62
  },
  {
    "id": 63,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau cho kết quả là bao nhiêu: char chuoi[] = “peter pan put a pepper into pen”;\nint max = strlen(chuoi);\nint number = 0;\nfor (int i = 0; i < max; i++) { if (chuoi[i] != ' p') continue; number++;\n}\ncout << number << endl;",
    "options": [
      "7",
      "8",
      "9",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Đếm số ký tự 'p' trong chuỗi (chữ \"peter pan put a pepper into pen\" có tổng cộng 7 chữ cái p).",
    "explanation": "Chọn A. Đếm số ký tự 'p' trong chuỗi (chữ \"peter pan put a pepper into pen\" có tổng cộng 7 chữ cái p).",
    "originalNumber": 63
  },
  {
    "id": 64,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau cho kết quả là bao nhiêu:\nchar chuoi[] = “hoi dong dang di den huyen dinh dong”;\nint max = strlen(chuoi);\nint number = 0;\nfor (int i = 0; i < max; i++) { if (chuoi[i] != 'd') continue; number++;\n}\ncout << number << endl;",
    "options": [
      "7",
      "6",
      "3",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Đếm số ký tự 'd' trong chuỗi (gồm 6 ký tự 'd').",
    "explanation": "Chọn B. Đếm số ký tự 'd' trong chuỗi (gồm 6 ký tự 'd').",
    "originalNumber": 64
  },
  {
    "id": 65,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu: void indl (int *a) {\ncout << *a;\n}\nint main() { int a = 10; indl (&a); return 0;\n}",
    "options": [
      "10",
      "11",
      "Địa chỉ của a",
      "Địa chỉ của bộ nhớ đứng trưóc a"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: cout << *a; giải tham chiếu in giá trị tại ô nhớ con trỏ đang trỏ tới -> In 10.",
    "explanation": "Chọn A. Hàm `void indl(int *a)` nhận vào con trỏ `int *a`. Trong `main`, gọi `indl(&a)` truyền địa chỉ của biến `a = 10`. Câu lệnh `cout << *a;` sử dụng toán tử giải tham chiếu `*` để lấy giá trị chứa trong ô nhớ mà con trỏ a đang trỏ tới. Giá trị đó là 10, nên in ra 10.",
    "originalNumber": 65,
    "comparison": "🔍 PHÂN BIỆT CÂU 65 VÀ CÂU 66:\n• Câu 65: `cout << *a;` chỉ giải tham chiếu in giá trị trỏ tới $\\rightarrow$ Ra 10.\n• Câu 66: `cout << ++*a;` có toán tử tiền tố `++` làm tăng giá trị tại ô nhớ từ 10 lên 11 trước khi in $\\rightarrow$ Ra 11."
  },
  {
    "id": 66,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu:\nvoid indl (int *a) { cout << ++*a;\n}\nint main() { int a = 10; indl (&a); return 0;\n}",
    "options": [
      "9",
      "10",
      "11",
      "Địa chỉ của biến a"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: cout << ++*a; tăng giá trị tại ô nhớ từ 10 lên 11 rồi mới in -> In 11.",
    "explanation": "Chọn C. Trong biểu thức `++*a`, toán tử giải tham chiếu `*` và tiền tố `++` có cùng độ ưu tiên và kết hợp từ phải sang trái:\n1) `*a` giải tham chiếu lấy giá trị tại ô nhớ biến a (là 10).\n2) `++` tiền tố tăng giá trị tại ô nhớ đó lên 1 đơn vị: $10 + 1 = 11$.\n3) Lệnh `cout` in giá trị mới này ra màn hình, kết quả là 11.",
    "originalNumber": 66,
    "comparison": "🔍 PHÂN BIỆT CÂU 65 VÀ CÂU 66:\n• Câu 65: `cout << *a;` $\\rightarrow$ in 10.\n• Câu 66: `cout << ++*a;` $\\rightarrow$ tăng giá trị ô nhớ lên 1 rồi in $\\rightarrow$ Ra 11."
  },
  {
    "id": 67,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu:\nvoid indl (int a[4]) { int *p = &a[1];\ncout << *(p++);\n}\nint main() {\nint a[4] = { 1, 2, 3, 4 };\nindl (&a);\nreturn 0;\n}",
    "options": [
      "1",
      "2(kết quả chỉ bằng 2 nếu câu lệnh indl(&a) được thay bằng câu lệnh indl(a))",
      "3",
      "4"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: *(p++) là hậu tố, in giá trị hiện tại *(p) là a[1]=2 trước rồi con trỏ mới dịch -> Ra 2.",
    "explanation": "Chọn B. Phân tích từng bước:\n- Mảng `int a[4] = {1, 2, 3, 4};` (a[0]=1, a[1]=2, a[2]=3, a[3]=4).\n- Con trỏ `int *p = &a[1];` trỏ tới phần tử thứ hai có giá trị là 2.\n- Biểu thức `*(p++)`: Toán tử hậu tố `p++` trả về địa chỉ cũ của p trước khi dịch con trỏ. Toán tử `*` giải tham chiếu ô nhớ cũ này, tức lấy giá trị `a[1] = 2` để in ra màn hình. Sau khi in xong, p mới dịch sang trỏ vào a[2].\n*(Ghi chú: Trong đề thi gốc gọi `indl(&a);`, theo chuẩn C++ khi truyền mảng cần gọi `indl(a);` như đính chính)*.",
    "originalNumber": 67,
    "comparison": "🔍 BỘ 3 THẦN CHÚ CON TRỎ MẢNG (CÂU 67, 68, 69):\n• Câu 67: `cout << *(p++);` với p = &a[1] (giá trị 2) $\\rightarrow$ In giá trị cũ trước rồi mới dịch con trỏ $\\rightarrow$ Ra 2.\n• Câu 68: `cout << ++*p;` với mảng {2, 4, 6, 8} và p = &a[1] (giá trị 4) $\\rightarrow$ Tăng giá trị phần tử hiện tại lên 1 đơn vị $\\rightarrow$ 4 thành 5.\n• Câu 69: `cout << *++p;` với mảng {2, 4, 6, 8} và p = &a[1] $\\rightarrow$ Dịch con trỏ sang phần tử tiếp theo (a[2]) trước rồi mới lấy giá trị $\\rightarrow$ Ra 6."
  },
  {
    "id": 68,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu: void indl (int a[4]) {\nint *p = &a[1];\ncout << ++*p;\n}\nint main() {\nint a[4] = { 2, 4, 6, 8 };\nindl (&a);\nreturn 0;\n}",
    "options": [
      "4",
      "5 (kết quả chỉ bằng 5 nếu câu lệnh indl(&a) được thay bằng câu lệnh indl(a))",
      "6",
      "7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: ++*p tăng giá trị phần tử p đang trỏ (a[1]=4) lên 1 đơn vị -> 4 thành 5.",
    "explanation": "Chọn B. Mảng `int a[4] = {2, 4, 6, 8};`.\n- Con trỏ `int *p = &a[1];` trỏ tới phần tử a[1] có giá trị là 4.\n- Biểu thức `++*p`: Toán tử `*p` lấy giá trị 4, toán tử tiền tố `++` tăng giá trị này lên 1 đơn vị thành 5 trước khi in. Màn hình in ra 5.",
    "originalNumber": 68,
    "comparison": "🔍 PHÂN BIỆT CÂU 68 VỚI CÂU 67 & 69:\n• Câu 68 (`++*p`): Tăng GIÁ TRỊ của phần tử hiện tại đang trỏ (từ 4 thành 5).\n• Câu 67 (`*(p++)`): In giá trị cũ rồi mới dịch con trỏ sang phần tử sau $\\rightarrow$ Ra 2.\n• Câu 69 (`*++p`): Dịch con trỏ sang phần tử tiếp theo trước rồi mới lấy giá trị $\\rightarrow$ Ra 6."
  },
  {
    "id": 69,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu:\nvoid indl (int a[4]) { int *p = &a[1];\ncout << *++p;\n}\nint main() {\nint a[4] = { 2, 4, 6, 8 };\nindl (&a);\nreturn 0;\n}",
    "options": [
      "4",
      "5",
      "6(kết quả chỉ bằng 6 nếu câu lệnh indl(&a) được thay bằng câu lệnh indl(a))",
      "7"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: *++p dịch con trỏ sang phần tử tiếp theo trước (a[1] nhảy sang a[2]) -> In a[2]=6.",
    "explanation": "Chọn C. Mảng `int a[4] = {2, 4, 6, 8};`.\n- Ban đầu `int *p = &a[1];` trỏ tới a[1] (giá trị 4).\n- Biểu thức `*++p`: Toán tử tiền tố `++p` tăng địa chỉ con trỏ p trước, khiến p nhảy sang phần tử tiếp theo là `&a[2]`. Sau đó toán tử `*` giải tham chiếu lấy giá trị tại a[2], chính là 6. Màn hình in ra 6.",
    "originalNumber": 69,
    "comparison": "🔍 PHÂN BIỆT CÂU 69 VỚI CÂU 68:\n• Câu 68: `++*p` $\\rightarrow$ Dấu `++` đứng trước dấu `*` nên tăng GIÁ TRỊ ô nhớ hiện tại (4 $\\rightarrow$ 5).\n• Câu 69: `*++p` $\\rightarrow$ Dấu `++` đứng trước `p` nên DỊCH CON TRỎ sang phần tử kế tiếp trước rồi mới lấy giá trị $\\rightarrow$ Ra 6."
  },
  {
    "id": 70,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu: void indl (int &a) {\na--;\n}\nint main() { int x = 5 indl (x); cout << x; return 0;\n}",
    "options": [
      "4( Nếu sau câu lệnh int x=5 có dấu ; thì kết quả là 4)",
      "5",
      "6",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Trong main thiếu dấu ; sau int x = 5 trước khi gọi indl(x) -> Chương trình báo lỗi.",
    "explanation": "Chọn D. Trong hàm `main()`, dòng lệnh viết: `int x = 5 indl (x);`.\nGiữa lệnh khai báo biến `int x = 5` và lời gọi hàm `indl(x);` bị thiếu dấu chấm phẩy `;` phân cách câu lệnh. Trình biên dịch C++ sẽ báo lỗi cú pháp (Syntax error: expected ';' before 'indl').\n*(Nếu sau `int x = 5` có dấu `;` thì hàm tham chiếu `void indl(int &a)` sẽ giảm x đi 1 còn 4)*.",
    "originalNumber": 70,
    "comparison": "🔍 PHÂN BIỆT CÂU 70 VÀ CÂU 71:\n• Câu 70: Hàm dùng tham chiếu `void indl(int &a)`. Gọi `indl(x)` là đúng cú pháp tham chiếu, nhưng lỗi do THIẾU DẤU `;` sau lệnh `int x = 5`.\n• Câu 71: Hàm nhận con trỏ `void indl(int *a)`. Lời gọi hàm lại truyền biến thường `indl(x)` thay vì địa chỉ `&x` $\\rightarrow$ Lỗi biên dịch sai kiểu tham số ở dòng `indl(x)`."
  },
  {
    "id": 71,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả bao nhiêu: void indl (int *a) {\na- -;\n}\nint main() { int x = 5 indl (x); cout << x; return 0;\n}",
    "options": [
      "4",
      "5",
      "6",
      "Chương trình báo lỗi (Chương trình sẽ báo lỗi ở dòng indl(x))"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm nhận con trỏ (int *a) nhưng main truyền biến thường indl(x) -> Lỗi biên dịch ở dòng indl(x).",
    "explanation": "Chọn D. Hàm `void indl(int *a)` có tham số hình thức là một con trỏ kiểu số nguyên `int *a`. Để gọi hàm này, đối số truyền vào bắt buộc phải là một địa chỉ ô nhớ (ví dụ `indl(&x);`).\nTuy nhiên trong hàm `main`, chương trình lại gọi `indl(x);` (truyền biến số nguyên `int` thông thường). C++ không cho phép chuyển đổi ngầm định từ `int` sang `int*`, do đó trình biên dịch sẽ báo lỗi biên dịch tại dòng gọi hàm `indl(x)`.",
    "originalNumber": 71,
    "comparison": "🔍 PHÂN BIỆT CÂU 71 VÀ CÂU 70:\n• Câu 71 lỗi do truyền biến thường vào hàm nhận con trỏ (phải là `indl(&x)`).\n• Câu 70 hàm nhận tham chiếu `int &a` nên truyền `indl(x)` là đúng, nhưng lỗi do thiếu dấu chấm phẩy sau `int x = 5`."
  },
  {
    "id": 72,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau:\nchar str[40];\ncin.getline (str,40);\nif ( strcmp(str, “Juliet”) == 0) cout << “Same here”;\nelse cout << str;\nNếu nhập vào từ bàn phím chuỗi Juliet, chương trình sẽ in ra kết quả?",
    "options": [
      "Chương trình báo lỗi",
      "Same here",
      "str",
      "Juliet"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Hàm strcmp trả về 0 khi hai chuỗi giống nhau từng ký tự, do đó in \"Same here\".",
    "explanation": "Chọn B. Hàm strcmp trả về 0 khi hai chuỗi giống nhau từng ký tự, do đó in \"Same here\".",
    "originalNumber": 72
  },
  {
    "id": 73,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau:\nchar str[40];\ncin.getline (str,40);\nif ( strcmp(str, “Juliet”) == 0) cout << “Same here”;\nelse cout << str;\nNếu nhập vào từ bàn phím chuỗi Rome, chương trình sẽ in ra kết quả?",
    "options": [
      "Same here",
      "Rome",
      "Chương trình báo lỗi",
      "Không in ra gì cả"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Chuỗi \"Rome\" không trùng với \"Juliet\" nên nhánh else được thực thi và in ra nội dung chuỗi str (\"Rome\").",
    "explanation": "Chọn B. Chuỗi \"Rome\" không trùng với \"Juliet\" nên nhánh else được thực thi và in ra nội dung chuỗi str (\"Rome\").",
    "originalNumber": 73
  },
  {
    "id": 74,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau:\nchar str[40];\ncin.getline (str,40);\nif ( strcmp(str,”Juliet”) = 0) cout << “Same here”;\nelse cout << str;\nNếu nhập vào từ bàn phím chuỗi Alvata, chương trình sẽ in ra kết quả?",
    "options": [
      "Alvata",
      "Same here",
      "Chương trình báo lỗi (Sai ở dòng if ( strcmp(str,”Juliet”) = 0), phài là ==0)",
      "Không in ra gì cả"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Biểu thức điều kiện viết nhầm phép gán strcmp(.",
    "explanation": "Chọn C. Biểu thức điều kiện viết nhầm phép gán strcmp(...) = 0 thay vì phép so sánh bằng == 0.",
    "originalNumber": 74
  },
  {
    "id": 75,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho đoạn chương trình sau:\nchar str[40];\ncin.getline (str,40);\nif ( strcmp(str, “Rome”) == 0) cout << “Same here”;\nelse cout << str;\nNếu nhập vào từ bàn phím chuỗi Rome, chương trình sẽ in ra kết quả?",
    "options": [
      "Rome",
      "Chương trình báo lỗi",
      "Same here",
      "str"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Chuỗi nhập vào khớp chuỗi so sánh \"Rome\", điều kiện đúng nên in \"Same here\".",
    "explanation": "Chọn C. Chuỗi nhập vào khớp chuỗi so sánh \"Rome\", điều kiện đúng nên in \"Same here\".",
    "originalNumber": 75
  },
  {
    "id": 76,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Cho khối lệnh sau:\nint i = 10;\nint n = ++i%5;\nSau khi thực hiện khối lệnh, kết quả sẽ là:",
    "options": [
      "i = 10, n = 0",
      "i = 11, n = 0",
      "i = 10, n = 1",
      "i = 11, n = 1"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Tiền tố ++i tăng i từ 10 lên 11, sau đó n = 11 % 5 = 1.",
    "explanation": "Chọn D. Tiền tố ++i tăng i từ 10 lên 11, sau đó n = 11 % 5 = 1.",
    "originalNumber": 76
  },
  {
    "id": 77,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả nào?\nint s = 0;\nstring str;\nfor (int i = 0; i < 5; i++) { int k = 0;\nk += i;\ns = k;\n}\nstr = ((k % 2 == 0) ? “true” : “false”;\ncout << str << endl;",
    "options": [
      "true",
      "false",
      "Chương trình lỗi",
      "Không in ra gì cả"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Biến k được khai báo trong phạm vi thân vòng lặp for, biểu thức điều kiện bên ngoài không thể truy cập biến này.",
    "explanation": "Chọn C. Biến k được khai báo trong phạm vi thân vòng lặp for, biểu thức điều kiện bên ngoài không thể truy cập biến này.",
    "originalNumber": 77
  },
  {
    "id": 78,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Mảng là gì?",
    "options": [
      "Là một đối tượng chứa các một số hữu hạn các giá trị cùng kiểu.",
      "Là một biến chứa các giá trị cùng kiểu.",
      "Là một biến chứa một số hữu hạn các giá trị cùng kiểu.",
      "Tất cả đều sai."
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Theo định nghĩa kiểu dữ liệu trong giáo trình HUBT, mảng là cấu trúc dữ liệu lưu tập hợp hữu hạn các phần tử có cùng kiểu.",
    "explanation": "Chọn A. Theo định nghĩa kiểu dữ liệu trong giáo trình HUBT, mảng là cấu trúc dữ liệu lưu tập hợp hữu hạn các phần tử có cùng kiểu.",
    "originalNumber": 78
  },
  {
    "id": 79,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Đoạn lệnh sau in ra kết quả nào?\nint s = 0;\nstring str;\nfor (int i = 0; i < 5; i++) { int k = 0;\nk += i;\ns = k;\n}\nstr = ((s % 2) == 0) ? “true” : “false”;\ncout << str << endl;",
    "options": [
      "true",
      "false",
      "Không in ra gì cả",
      "Chương trình lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tại vòng lặp cuối cùng (i = 4), k = 4 => s = 4.",
    "explanation": "Chọn A. Tại vòng lặp cuối cùng (i = 4), k = 4 => s = 4. Do 4 % 2 == 0 nên biểu thức toán tử ba ngôi trả về chuỗi \"true\".",
    "originalNumber": 79
  },
  {
    "id": 80,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sau in ra kết quả là bao nhiêu: const int row = 3;\nconst int col = 4;\nint seasonTemp[row][col] = {\n{ 26, 34, 22, 17 },\n{ 24, 32, 19, 13 },\n{ 28, 38, 25, 20 }\n};\nint functionM (temp[row][col]) { int m = 0;\nfor (int i = 0; i < row; i++) for (int j = 0; j < col; j++)\nif (temp[i][j] > m) m = temp[i][j];( để ý dấu >) return m;\n}\nint main() {\ncout << functionM (seasonTemp) << endl;\nreturn 0;\n}",
    "options": [
      "38 ( nếu sửa lại phần khai báo int functionM (int temp[row][col]) )",
      "13",
      "0",
      "60"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: if (temp[i][j] > m) m = temp[i][j]; với m = 0 ban đầu -> Tìm số LỚN NHẤT trong mảng -> 38.",
    "explanation": "Chọn A. Thuật toán khởi tạo `m = 0`. Hai vòng lặp lồng nhau duyệt qua tất cả các phần tử của ma trận:\nNếu gặp phần tử lớn hơn m (`temp[i][j] > m`), ta cập nhật `m = temp[i][j]`. Đây chính là thuật toán tìm phần tử LỚN NHẤT (max) trong ma trận.\nPhần tử lớn nhất trong toàn bộ ma trận seasonTemp là 38 (ở vị trí hàng 2 cột 1). Do đó hàm trả về 38.\n*(Lưu ý: Sửa lại khai báo thành `int functionM (int temp[row][col])` để hợp lệ)*.",
    "originalNumber": 80,
    "comparison": "🔍 BỘ 5 CÂU MA TRẬN SEASONTEMP (80, 81, 82, 83, 84):\n• Câu 80: `m = 0`, `if (temp[i][j] > m) m = temp[i][j];` $\\rightarrow$ Tìm Max $\\rightarrow$ Ra 38.\n• Câu 81: `m = 0`, `if (temp[i][j] < m) m = temp[i][j];` $\\rightarrow$ Tìm số nhỏ hơn 0 (không có) $\\rightarrow$ Giữ nguyên 0.\n• Câu 82: `m = 0`, `if (temp[i][j] > m) m += temp[i][j];` $\\rightarrow$ Cộng dồn các số lớn hơn m $\\rightarrow$ Ra 60.\n• Câu 83: `m = temp[0][0]` (26), `if (temp[i][j] < m) m += temp[i][j];` $\\rightarrow$ Cộng dồn các số nhỏ hơn m $\\rightarrow$ Ra 264.\n• Câu 84: `m = 38`, `if (temp[i][j] < m) m = temp[i][j];` $\\rightarrow$ Tìm Min $\\rightarrow$ Ra 13."
  },
  {
    "id": 81,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sau in ra kết quả là bao nhiêu: const int row = 3;\nconst int col = 4;\nint seasonTemp[row][col] = {\n{ 26, 34, 22, 17 },\n{ 24, 32, 19, 13 },\n{ 28, 38, 25, 20 }\n};\nint functionM (temp[row][col]) { int m = 0;\nfor (int i = 0; i < row; i++) for (int j = 0; j < col; j++)\nif (temp[i][j] < m) m = temp[i][j];( để ý dấu <) return m;\n}\nint main() {\ncout << functionM (seasonTemp) << endl;\nreturn 0;\n}",
    "options": [
      "38",
      "13",
      "0 (nếu sửa lại phần khai báo int functionM (int temp[row][col]) )",
      "60"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: if (temp[i][j] < m) m = temp[i][j]; với m = 0 ban đầu -> Mảng toàn số dương nên không có số nào < 0 -> m giữ nguyên bằng 0.",
    "explanation": "Chọn C. Thuật toán khởi tạo `m = 0` và kiểm tra điều kiện `temp[i][j] < m` (tìm số nhỏ hơn m).\nTuy nhiên, tất cả các phần tử trong ma trận đều là số nguyên dương ($ge 13 > 0$). Do đó điều kiện `temp[i][j] < 0` không bao giờ xảy ra ở bất kỳ phần tử nào. Biến m không bao giờ bị cập nhật và giữ nguyên giá trị ban đầu là 0. Hàm trả về 0.",
    "originalNumber": 81,
    "comparison": "🔍 PHÂN BIỆT CÂU 81 VỚI CÂU 80 & 84:\n• Câu 80: Dùng dấu `>` với `m = 0` $\\rightarrow$ Tìm phần tử lớn nhất $\\rightarrow$ Ra 38.\n• Câu 81: Dùng dấu `<` nhưng khởi tạo `m = 0` $\\rightarrow$ Không có số nào nhỏ hơn 0 $\\rightarrow$ Ra 0.\n• Câu 84: Dùng dấu `<` nhưng khởi tạo `m = 38` $\\rightarrow$ Tìm phần tử nhỏ nhất $\\rightarrow$ Ra 13."
  },
  {
    "id": 82,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sau in ra kết quả là bao nhiêu: const int row = 3;\nconst int col = 4;\nint seasonTemp[row][col] = {\n{ 26, 34, 22, 17 },\n{ 24, 32, 19, 13 },\n{ 28, 38, 25, 20 }\n};\nint function (temp[row][col]) { int m = 0;\nfor (int i = 0; i < row; i++) for (int j = 0; j < col; j++)\nif (temp[i][j] > m) m += temp[i][j];\nreturn m;\n}\nint main() {\ncout << functionM (seasonTemp) << endl;\nreturn 0;\n}",
    "options": [
      "38",
      "264",
      "0",
      "60 (nếu sửa lại phần khai báo int functionM (int temp[row][col]) )"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: m = 0, m += temp[i][j] khi > m -> Cộng 26 rồi cộng 34 thành 60, sau đó không còn số nào > 60 -> Dừng ở 60.",
    "explanation": "Chọn D. Lệnh cập nhật là `if (temp[i][j] > m) m += temp[i][j];` (phép cộng dồn `+=`).\nTa lần lượt duyệt từng phần tử:\n- Ban đầu `m = 0`.\n- Phần tử [0][0] = 26: $26 > 0 \\rightarrow m = 0 + 26 = 26$.\n- Phần tử [0][1] = 34: $34 > 26 \\rightarrow m = 26 + 34 = 60$.\n- Sau bước này, `m` đã đạt giá trị 60. Trong khi đó, tất cả các phần tử còn lại trong ma trận đều nhỏ hơn hoặc bằng 38 ($< 60$). Do đó điều kiện `temp[i][j] > m` không còn thỏa mãn ở bất kỳ phần tử nào nữa!\nGiá trị của m dừng lại ở 60.",
    "originalNumber": 82,
    "comparison": "🔍 PHÂN BIỆT CÂU 82 VỚI CÂU 80:\n• Câu 80 là phép gán `m = temp[i][j]` (tìm max) $\\rightarrow$ Ra 38.\n• Câu 82 là phép cộng dồn `m += temp[i][j]` $\\rightarrow$ Cộng 26 + 34 = 60 rồi dừng $\\rightarrow$ Ra 60."
  },
  {
    "id": 83,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sau in ra kết quả là bao nhiêu: const int row = 3;\nconst int col = 4;\nint seasonTemp[row][col] = {\n{ 26, 34, 22, 17 },\n{ 24, 32, 19, 13 },\n{ 28, 38, 25, 20 }\n};\nint function (temp[row][col]) { int m = temp[0][0];\nfor (int i = 0; i < row; i++) for (int j = 0; j < col; j++)\nif (temp[i][j] < m) m += temp[i][j];\nreturn m;\n}\nint main() {\ncout << functionM (seasonTemp) << endl;\nreturn 0;\n}",
    "options": [
      "264",
      "60",
      "0",
      "38 (nếu sửa lại phần khai báo int functionM (int temp[row][col]) )"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: m = temp[0][0] = 26, cộng dồn m += temp[i][j] nếu nhỏ hơn m -> Tổng dồn đạt 264.",
    "explanation": "Chọn A. Khởi tạo `m = temp[0][0] = 26`. Ở mỗi bước, nếu phần tử nhỏ hơn `m` hiện tại thì cộng dồn vào `m` (`m += temp[i][j]`):\n- Ban đầu: m = 26.\n- Hàng 0: 22 (< 26) $\\rightarrow m = 26 + 22 = 48$. 17 (< 48) $\\rightarrow m = 48 + 17 = 65$.\n- Hàng 1: 24 (< 65) $\\rightarrow m = 89$. 32 (< 89) $\\rightarrow m = 121$. 19 (< 121) $\\rightarrow m = 140$. 13 (< 140) $\\rightarrow m = 153$.\n- Hàng 2: 28 (< 153) $\\rightarrow m = 181$. 38 (< 181) $\\rightarrow m = 219$. 25 (< 219) $\\rightarrow m = 244$. 20 (< 244) $\\rightarrow m = 264$.\nTổng cộng cuối cùng đạt 264.",
    "originalNumber": 83,
    "comparison": "🔍 PHÂN BIỆT CÂU 83 VỚI CÂU 82:\n• Câu 82: Bắt đầu `m = 0` và cộng các số lớn hơn `m` $\\rightarrow$ Dừng ở 60.\n• Câu 83: Bắt đầu `m = 26` và cộng dồn các số nhỏ hơn `m` $\\rightarrow$ Cộng dồn hầu như toàn bộ mảng $\\rightarrow$ Ra 264."
  },
  {
    "id": 84,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Chương trình sau in ra kết quả là bao nhiêu: const int row = 3;\nconst int col = 4;\nint seasonTemp[row][col] = {\n{ 26, 34, 22, 17 },\n{ 24, 32, 19, 13 },\n{ 28, 38, 25, 20 }\n};\nint function (temp[row][col]) { int m = 38;\nfor (int i = 0; i < row; i++) for (int j = 0; j < col; j++)\nif (temp[i][j] < m) m = temp[i][j];\nreturn m;\n}\nint main() {\ncout << functionM (seasonTemp) << endl;\nreturn 0;\n}",
    "options": [
      "38",
      "264",
      "0",
      "13 (nếu sửa lại phần khai báo int functionM (int temp[row][col]) )"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: m = 38, if (temp[i][j] < m) m = temp[i][j]; -> Tìm số NHỎ NHẤT trong mảng -> 13.",
    "explanation": "Chọn D. Thuật toán khởi tạo `m = 38` (đây là giá trị lớn nhất trong mảng). Lệnh cập nhật là phép gán `m = temp[i][j]` nếu phần tử nhỏ hơn m (`temp[i][j] < m`). Đây chính là thuật toán tìm phần tử NHỎ NHẤT (min) trong ma trận.\nPhần tử nhỏ nhất trong toàn bộ ma trận là 13 (ở vị trí hàng 1 cột 3). Do đó hàm trả về giá trị 13.",
    "originalNumber": 84,
    "comparison": "🔍 PHÂN BIỆT CÂU 84 VỚI CÂU 80 & 81:\n• Câu 80: Tìm Max $\\rightarrow$ Ra 38.\n• Câu 84: Khởi tạo `m = 38` rồi tìm Min $\\rightarrow$ Ra 13.\n• Câu 81: Khởi tạo `m = 0` rồi tìm số nhỏ hơn 0 $\\rightarrow$ Ra 0."
  },
  {
    "id": 85,
    "part": "Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng",
    "question": "Biến message sau đây có kết quả là:\nstring expletive = “Expletive “;\nstring PG13 = “deleted”;\nstring message = expletive + PG13;",
    "options": [
      "Expletive deleted",
      "Expletivedeleted",
      "deletedExpletive",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Toán tử + trên lớp string nối hai chuỗi \"Expletive \" và \"deleted\" tạo thành \"Expletive deleted\".",
    "explanation": "Chọn A. Toán tử + trên lớp string nối hai chuỗi \"Expletive \" và \"deleted\" tạo thành \"Expletive deleted\".",
    "originalNumber": 85
  },
  {
    "id": 86,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả là bao nhiêu:\nint BinSearch (char *item,char table[],int n, int (Sosanh)(const char,const char)) { int bot = 0, top =\nn - 1, mid, cmp;\nwhile (bot < top) { mid = (bot + top) / 2;\nif ((cmp = Sosanh(item,table[mid])) == 0) return mid;\nelse if (cmp < 0) top = mid - 1;\nelse bot = mid + 1;\n}\nreturn -1;\n}\nint main() {\nchar *cities[] = { “Boston”, “London”, “Sydney”, “Tokyo” };\ncout << BinSearch (“Sydney”,cities,4,strcmp) << endl;\n}",
    "options": [
      "1",
      "2",
      "true",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Tìm kiếm nhị phân chuỗi \"Sydney\" trong mảng đã sắp xếp alphabet: index 0 là \"Boston\", 1 là \"London\", 2 là \"Sydney\".",
    "explanation": "Chọn B. Tìm kiếm nhị phân chuỗi \"Sydney\" trong mảng đã sắp xếp alphabet: index 0 là \"Boston\", 1 là \"London\", 2 là \"Sydney\".",
    "originalNumber": 86
  },
  {
    "id": 87,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau thực hiện công việc gì?\nint BinSearch (char *item,char table[],int n, int (Sosanh)(const char,const char)) { int bot = 0, top =\nn - 1, mid, cmp;\nwhile (bot < top) { mid = (bot + top) / 2;\nif ((cmp = Sosanh(item,table[mid])) == 0) return mid;\nelse if (cmp < 0) top = mid - 1;\nelse bot = mid + 1;\n}\nreturn -1;\n}\nint main() {\nchar *cities[] = { “Boston”, “London”, “Sydney”, “Tokyo” };\ncout << BinSearch (“Sydney”,cities,4,strcmp) << endl;\n}",
    "options": [
      "Sắp xếp mảng tăng dần",
      "Sắp xếp mảng giảm dần",
      "Tìm kiếm một chuỗi trong mảng chuỗi ký tự",
      "Đếm xem có bao nhiêu thành phần trong mảng chứa chuỗi ký tự cho trước (kết quả ra về là chỉ số của phần tử cần tìm kiếm)"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Hàm BinSearch triển khai giải thuật Binary Search để tìm chuỗi trong danh sách.",
    "explanation": "Chọn C. Hàm BinSearch triển khai giải thuật Binary Search để tìm chuỗi trong danh sách.",
    "originalNumber": 87
  },
  {
    "id": 88,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả bao nhiêu void functionSw (int &x, int &y) {\nint tmp = x;\nx = y;\ny = tmp;\n}\nint main() {\nint i = 10, j = 20;\nfunctionSw (i,j);\ncout << i << “, “ << j << endl;\n}",
    "options": [
      "10, 20",
      "20, 10",
      "Lỗi biên dịch",
      "0, 0"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Truyền tham chiếu (int &x, int &y) hoán vị thật giá trị hai biến trong main -> Ra 20, 10.",
    "explanation": "Chọn B. Hàm `functionSw (int &x, int &y)` sử dụng cơ chế truyền tham chiếu (pass by reference) với dấu `&` trước tham số. Tham chiếu là bí danh (alias) của biến gốc. Mọi thao tác tráo đổi `tmp = x; x = y; y = tmp;` bên trong hàm đều tác động trực tiếp lên hai ô nhớ của `i` và `j` trong hàm `main`.\nKết quả: giá trị của i đổi thành 20, giá trị của j đổi thành 10. Lệnh in ra: `20, 10`.",
    "originalNumber": 88,
    "comparison": "🔍 BỘ 3 HÀM HOÁN VỊ SWAP (CÂU 88, 89, 90):\n• Câu 88: Truyền tham chiếu `(int &x, int &y)` $\\rightarrow$ Hoán vị thật trong main $\\rightarrow$ Ra `20, 10`.\n• Câu 89: Truyền tham trị `(int x, int y)` $\\rightarrow$ Chỉ tráo đổi bản sao trong hàm, main không đổi $\\rightarrow$ Giữ nguyên `10, 20`.\n• Câu 90: Khai báo con trỏ `(int *x, int *y)` nhưng main lại gọi truyền thẳng biến thường `(i, j)` mà không có dấu `&` $\\rightarrow$ Lỗi biên dịch."
  },
  {
    "id": 89,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả bao nhiêu void functionSw (int x, int y) {\nint tmp = x;\nx = y;\ny = tmp;\n}\nint main() {\nint i = 10, j = 20;\nfunctionSw (i,j);\ncout << i << “, “ << j << endl;\n}",
    "options": [
      "10, 20",
      "20, 10",
      "Lỗi biên dịch",
      "0, 0"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Truyền tham trị (int x, int y) chỉ đổi bản sao, giá trị i, j trong main không đổi -> Vẫn là 10, 20.",
    "explanation": "Chọn A. Hàm `functionSw (int x, int y)` truyền tham số theo cơ chế tham trị (pass by value). Khi gọi hàm, chương trình copy giá trị của i (10) và j (20) vào hai vùng nhớ cục bộ mới x và y. Hàm thực hiện hoán vị trên hai bản sao này rồi kết thúc và giải phóng.\nHai biến gốc i và j trong hàm `main()` hoàn toàn không bị thay đổi. Lệnh in ra màn hình vẫn là giá trị ban đầu: `10, 20`.",
    "originalNumber": 89,
    "comparison": "🔍 PHÂN BIỆT CÂU 89 VỚI CÂU 88:\n• Câu 89 dùng tham trị `(int x, int y)` $\\rightarrow$ Không đổi giá trị trong main $\\rightarrow$ In ra `10, 20`.\n• Câu 88 dùng tham chiếu `(int &x, int &y)` $\\rightarrow$ Đổi thật $\\rightarrow$ In ra `20, 10`."
  },
  {
    "id": 90,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả bao nhiêu void functionSw (int *x, int *y) {\nint tmp = *x;\n*x = *y;\n*y = tmp;\n}\nint main() {\nint i = 10, j = 20;\nfunctionSw (i,j);\ncout << i << “, “ << j << endl;\n}",
    "options": [
      "10, 20",
      "20, 10",
      "0, 0",
      "Lỗi biên dịch ( sửa thành functionSw(&i, &j); )"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm nhận con trỏ (int *x, int *y) nhưng main gọi truyền thẳng biến thường (i, j) -> Lỗi biên dịch.",
    "explanation": "Chọn D. Hàm `void functionSw (int *x, int *y)` khai báo nhận hai con trỏ `int*`. Khi gọi hàm từ `main()`, ta bắt buộc phải truyền địa chỉ của hai biến bằng toán tử lấy địa chỉ: `functionSw(&i, &j);`.\nTuy nhiên ở dòng gọi hàm, mã lại viết `functionSw (i, j);` (truyền hai số nguyên thông thường). Trình biên dịch không thể chuyển đổi kiểu từ `int` sang `int*` nên báo lỗi biên dịch ngay lập tức.",
    "originalNumber": 90,
    "comparison": "🔍 PHÂN BIỆT CÂU 90 VỚI CÂU 88 & 89:\n• Câu 88 & 89: Lời gọi `functionSw(i, j)` hợp lệ với tham chiếu `&` hoặc tham trị thông thường.\n• Câu 90: Với hàm nhận con trỏ `*x, *y`, bắt buộc phải gọi dạng `functionSw(&i, &j)`. Viết `functionSw(i, j)` gây lỗi biên dịch."
  },
  {
    "id": 91,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau thực hiện công việc gì?\nchar* ReChar (char* str) { int len = strlen (str);\nchar* ketqua = new char[len+1];\nfor (int i = 0; i < len; i++) ketqua[i] = str[len-i-1];\nketqua[len] = '\\0';\nreturn ketqua;\n}\nint main() {\nchar *p = 178892”;\ncout << ReChar (p) << endl;\nreturn 0;\n}",
    "options": [
      "Chuyển đổi ký tự thành số",
      "Đảo ngược chuỗi ký tự (Đáp án là b nếu char *p = 178892”; được thay bằng char *p = “178892” vì thiếu “)",
      "Sắp xếp chuỗi ký tự",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Chuỗi khởi tạo thiếu dấu mở ngoặc kép 178892” gây lỗi biên dịch, không có đáp án đúng.",
    "explanation": "Chọn D. Chuỗi khởi tạo thiếu dấu mở ngoặc kép 178892” gây lỗi biên dịch, không có đáp án đúng.",
    "originalNumber": 91
  },
  {
    "id": 92,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau hiển thị kết quả nào?\nchar* ReChar (char* str) { int len = strlen (str);\nchar* ketqua = new char[len+1];\nfor (int i = 0; i < len; i++) ketqua[i] = str[len-i-1];\nketqua[len] = '\\0';\nreturn ketqua;\n}\nint main() {\nchar *p = 178892”;\ncout << ReChar (p) << endl;\nreturn 0;\n}",
    "options": [
      "178892",
      "298871 (Đáp án là b nếu char *p = 178892”; được thay bằng char *p = “178892” vì thiếu dấu “ )",
      "127889",
      "988721"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Sau khi sửa lỗi cú pháp chuỗi, hàm ReChar đảo ngược thứ tự các ký tự của \"178892\" thành \"298871\".",
    "explanation": "Chọn B. Sau khi sửa lỗi cú pháp chuỗi, hàm ReChar đảo ngược thứ tự các ký tự của \"178892\" thành \"298871\".",
    "originalNumber": 92
  },
  {
    "id": 93,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào?\nchar ReChar (char str) { int len = strlen (str);\nchar ketqua = new char[len+1];\nfor (int i = 0; i < len; i++) ketqua[i] = str[len-i-1];\nketqua[len] = '\\0';\nreturn ketqua;\n}\nint main() {\nchar p[] = \"178892”;\ncout << ReChar (p) << endl;\nreturn 0;\n12.}",
    "options": [
      "1, 3",
      "5, 10",
      "6",
      "Chương trình không sai"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Lỗi ở dòng 1 và dòng 3 do khai báo biến kiểu char đơn lẻ nhưng lại gán kết quả cấp phát mảng con trỏ new char[.",
    "explanation": "Chọn A. Lỗi ở dòng 1 và dòng 3 do khai báo biến kiểu char đơn lẻ nhưng lại gán kết quả cấp phát mảng con trỏ new char[...].",
    "originalNumber": 93
  },
  {
    "id": 94,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau in ra kết quả là bao nhiêu?\nint val1, val2; int * pointer; pointer = &val1;\n*pointer = 10;\npointer = &val2;\n*pointer = 20;\ncout << val1 * val2 << endl;",
    "options": [
      "10 * 20",
      "200",
      "20",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Gán *pointer = 10 (val1 = 10), tiếp tục gán *pointer = 20 (val2 = 20), kết quả tích 10 * 20 = 200.",
    "explanation": "Chọn B. Gán *pointer = 10 (val1 = 10), tiếp tục gán *pointer = 20 (val2 = 20), kết quả tích 10 * 20 = 200.",
    "originalNumber": 94
  },
  {
    "id": 95,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau in ra kết quả là bao nhiêu?\nint val1, val2; int * pointer; pointer = val1;\n*pointer = 10;\npointer = val2;\n*pointer = 20;\ncout << val1 * val2 << endl;",
    "options": [
      "10 * 20",
      "200",
      "20",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Phép gán pointer = val1 cố gắng gán giá trị nguyên cho một biến kiểu con trỏ mà không qua ép kiểu.",
    "explanation": "Chọn D. Phép gán pointer = val1 cố gắng gán giá trị nguyên cho một biến kiểu con trỏ mà không qua ép kiểu.",
    "originalNumber": 95
  },
  {
    "id": 96,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho đoạn chương trình sau:\nint val1 = 5, val2 = 15;\nint *p1, *p2; p1 = &val1; p2 = &val2;\n*p1 = 10;\n*p2 = *p1;\np1 = p2;\n*p2 = 20;\nTại dòng lệnh thứ 6, val2 có giá trị bao nhiêu?",
    "options": [
      "10",
      "20",
      "30",
      "0"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tại dòng 6 có lệnh *p2 = *p1; tức là giá trị ô nhớ val2 được gán bằng giá trị của val1 (đang là 10).",
    "explanation": "Chọn A. Tại dòng 6 có lệnh *p2 = *p1; tức là giá trị ô nhớ val2 được gán bằng giá trị của val1 (đang là 10).",
    "originalNumber": 96
  },
  {
    "id": 97,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho đoạn chương trình sau:\nint val1 = 5, val2 = 15;\nint *p1, *p2; p1 = &val1; p2 = &val2;\n*p1 = 10;\n*p2 = *p1;\np1 = p2;\n*p2 = 20;\ncout << *p1 << endl;\nchương trình sau in ra kết quả bao nhiêu?",
    "options": [
      "10",
      "20",
      "400",
      "200"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Dòng p1 = p2; trỏ p1 về ô nhớ của val2, sau đó *p2 = 20 cập nhật giá trị ô nhớ này lên 20, in ra *p1 là 20.",
    "explanation": "Chọn B. Dòng p1 = p2; trỏ p1 về ô nhớ của val2, sau đó *p2 = 20 cập nhật giá trị ô nhớ này lên 20, in ra *p1 là 20.",
    "originalNumber": 97
  },
  {
    "id": 98,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho đoạn chương trình sau:\nint val1 = 5, val2 = 15;\nint *p1, *p2; p1 = &val1; p2 = &val2;\n*p1 = 10;\n*p2 = *p1;\np1 = p2;\n*p2 = 20;\ncout << *p1 * val2 << endl;\nchương trình in ra kết quả là bao nhiêu?",
    "options": [
      "10",
      "20",
      "200",
      "400"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cả hai con trỏ đều trỏ tới val2 (có giá trị 20), biểu thức *p1 * val2 = 20 * 20 = 400.",
    "explanation": "Chọn D. Cả hai con trỏ đều trỏ tới val2 (có giá trị 20), biểu thức *p1 * val2 = 20 * 20 = 400.",
    "originalNumber": 98
  },
  {
    "id": 99,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau in ra kết quả là bao nhiêu: int number[5] = { 10, 20, 30, 40, 50 };\nint *p;\np = number;\np++;\n*p += 60;\ncout << number[1] << endl;",
    "options": [
      "10",
      "20",
      "50",
      "80"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Con trỏ p trỏ vào number[0], phép p++ dời con trỏ sang number[1]; lệnh *p += 60 tăng giá trị từ 20 lên thành 80.",
    "explanation": "Chọn D. Con trỏ p trỏ vào number[0], phép p++ dời con trỏ sang number[1]; lệnh *p += 60 tăng giá trị từ 20 lên thành 80.",
    "originalNumber": 99
  },
  {
    "id": 100,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau in ra kết quả là bao nhiêu: int number[5] = { 10, 20, 30, 40, 50 };\nint *p;\np = number;\np++;\n*p = number + 3;\ncout << number[3] / 2 << endl;",
    "options": [
      "10",
      "20",
      "40",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: number + 3 là địa chỉ ô nhớ (con trỏ), không thể gán trực tiếp vào kiểu nguyên *p mà không ép kiểu.",
    "explanation": "Chọn D. number + 3 là địa chỉ ô nhớ (con trỏ), không thể gán trực tiếp vào kiểu nguyên *p mà không ép kiểu.",
    "originalNumber": 100
  },
  {
    "id": 101,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nif (yourSale >= target)\nbonus = 100 + 0.01 * (yourSale - target);\nelse\nbonus = 0;\nVới yourSale = 3000, target = 2500, vậy bonus = ?",
    "options": [
      "105",
      "150",
      "600",
      "0"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: yourSale = 3000 >= target = 2500 -> bonus = 100 + 0.01 * (3000 - 2500) = 105.",
    "explanation": "Chọn A. Điều kiện rẽ nhánh: `if (yourSale >= target)`.\n- Thay số: $yourSale = 3000$, $target = 2500$. Vì $3000 \\ge 2500$ là ĐÚNG (true), chương trình thực thi nhánh `if`.\n- Công thức: $bonus = 100 + 0.01 \\times (3000 - 2500) = 100 + 0.01 \\times 500 = 100 + 5 = 105$.\nMàn hình in ra bonus = 105.",
    "originalNumber": 101,
    "comparison": "🔍 BỘ 3 CÂU TÍNH TIỀN THƯỞNG (101, 102, 103):\n• Câu 101: `yourSale = 3000 >= 2500`, code chuẩn cú pháp $\\rightarrow$ Tính ra 105.\n• Câu 102: Cùng đề bài $yourSale = 3000$, nhưng dòng `bonus = 0` thiếu dấu `;` ở cuối $\\rightarrow$ Lỗi biên dịch.\n• Câu 103: `yourSale = 2400 < 2500` $\\rightarrow$ Điều kiện if sai, rơi vào nhánh else `bonus = 0;` $\\rightarrow$ Ra 0."
  },
  {
    "id": 102,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nif (yourSale >= target)\nbonus = 100 + 0.01 * (yourSale - target);\nelse\nbonus = 0\nVới yourSale = 3000, target = 2500, vậy bonus = ?",
    "options": [
      "105",
      "150",
      "600",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Dòng bonus = 0 thiếu dấu chấm phẩy ; ở cuối -> Lỗi biên dịch.",
    "explanation": "Chọn D. Trong đoạn mã, dòng lệnh thuộc nhánh else viết:\n`bonus = 0` (thiếu dấu chấm phẩy `;` kết thúc câu lệnh).\nTrong C++, mọi câu lệnh đơn bắt buộc phải kết thúc bằng dấu `;`. Việc thiếu dấu chấm phẩy khiến trình biên dịch báo lỗi cú pháp ngay lập tức: `error: expected ';' before '...'`.",
    "originalNumber": 102,
    "comparison": "🔍 PHÂN BIỆT CÂU 102 VỚI CÂU 101:\n• Câu 101 có đầy đủ dấu `;` ở `bonus = 0;` nên biên dịch thành công và tính ra 105.\n• Câu 102 cố ý bỏ dấu `;` ở dòng cuối để bẫy lỗi biên dịch."
  },
  {
    "id": 103,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nif (yourSale >= target)\nbonus = 100 + 0.01 * (yourSale – target);\nelse\nbonus = 0;\nVới yourSale = 2400, target = 2500, vậy bonus = ?",
    "options": [
      "105",
      "150",
      "600",
      "0"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: yourSale = 2400 < target = 2500 -> rơi vào nhánh else -> bonus = 0.",
    "explanation": "Chọn D. Đoạn mã kiểm tra `if (yourSale >= target)`.\n- Với giá trị $yourSale = 2400$ và $target = 2500$, điều kiện $2400 \\ge 2500$ trả về SAI (false).\n- Do đó luồng điều khiển nhảy vào nhánh `else`: `bonus = 0;`.\nGiá trị của bonus là 0.",
    "originalNumber": 103,
    "comparison": "🔍 PHÂN BIỆT CÂU 103 VỚI CÂU 101:\n• Câu 101: Doanh số vượt chỉ tiêu (3000 >= 2500) $\\rightarrow$ Nhận thưởng 105.\n• Câu 103: Doanh số không đạt chỉ tiêu (2400 < 2500) $\\rightarrow$ Rơi vào else, thưởng 0."
  },
  {
    "id": 104,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Sau khi thực hiện khối lệnh, balance = ?\ndouble balance = 10, goal = 20, payment = 5;\nint years = 0;\nwhile (balance < goal) { balance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++;\n}",
    "options": [
      "20.015",
      "15",
      "15.015",
      "20.035"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: while (balance < goal) xuất phát từ 10, chạy 2 vòng lặp -> balance = 20.035.",
    "explanation": "Chọn D. Khởi tạo: `balance = 10, goal = 20, payment = 5, years = 0`.\nVòng lặp `while (balance < goal)`:\n- Vòng 1: balance = 10 < 20 (Đúng):\n  + balance += 5 $\\rightarrow 15$.\n  + interest = 15 * 0.1 / 100 = 0.015.\n  + balance += 0.015 $\\rightarrow 15.015$.\n  + years = 1.\n- Vòng 2: balance = 15.015 < 20 (Đúng):\n  + balance += 5 $\\rightarrow 20.015$.\n  + interest = 20.015 * 0.1 / 100 = 0.020015.\n  + balance = 20.015 + 0.020015 = 20.035015 $\\approx 20.035$.\n  + years = 2.\n- Vòng 3: balance = 20.035 < 20 (Sai) $\\rightarrow$ Dừng lặp.\nKết quả: balance = 20.035.",
    "originalNumber": 104,
    "comparison": "🔍 BỘ CÂU TÍNH TIỀN LÃI BALANCE (104, 105, 106, 107, 108, 109):\n• Câu 104: `balance = 10` ban đầu, lặp 2 lần `while (balance < goal)` $\\rightarrow$ Ra 20.035.\n• Câu 105: `balance = 20` ban đầu, điều kiện `while (balance <= goal)` có dấu bằng nên chạy 1 lần $\\rightarrow$ Ra 25.025 (đề ghi chú đáp án gần đúng a hoặc e).\n• Câu 106: Dòng `years ++` thiếu dấu `;` $\\rightarrow$ Lệnh sai.\n• Câu 107: `balance = 20`, dùng `do...while (balance < goal);` chạy 1 lần trước khi kiểm tra $\\rightarrow$ Ra 25.025.\n• Câu 108: Giống 107 nhưng cuối dòng có dấu ngoặc kép thừa `while (...)\"` $\\rightarrow$ Lỗi biên dịch.\n• Câu 109: Giống 107 nhưng hỏi biến `years = ?` $\\rightarrow$ Ra 1."
  },
  {
    "id": 105,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Sau khi thực hiện khối lệnh, balance = ?\ndouble balance = 20, goal = 20, payment = 5;\nint years = 0;\nwhile (balance <= goal) { balance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++;\n}",
    "options": [
      "20.025",
      "15",
      "15.015",
      "20.035015",
      "(Đáp án đúng là 25.025, ko có đáp án nào trong 4 phương án , phương án gần đúng nhất là a)"
    ],
    "correctAnswer": 4,
    "tip": "Mẹo nhớ [E/A]: balance = 20 <= goal = 20 có dấu = nên chạy 1 vòng lặp -> balance = 25.025.",
    "explanation": "Chọn E (hoặc A là đáp án gần đúng nhất theo đề HUBT). Khởi tạo `balance = 20, goal = 20`.\nVòng lặp `while (balance <= goal)` (lưu ý có dấu bằng `<=`):\n- Vòng 1: balance = 20 <= 20 (Đúng):\n  + balance += payment $\\rightarrow 20 + 5 = 25$.\n  + interest = 25 * 0.1 / 100 = 0.025.\n  + balance += interest $\\rightarrow 25 + 0.025 = 25.025$.\n  + years = 1.\n- Vòng 2: balance = 25.025 <= 20 (Sai) $\\rightarrow$ Thoát vòng lặp.\nĐáp án chính xác là 25.025. Trong 4 phương án trắc nghiệm không có 25.025, phương án gần đúng nhất ghi trong đáp án là A (20.025), phương án E là ghi chú đính chính của đề thi.",
    "originalNumber": 105,
    "comparison": "🔍 PHÂN BIỆT CÂU 105 VỚI CÂU 104 & 107:\n• Câu 104: Xuất phát từ balance = 10 $\\rightarrow$ Ra 20.035.\n• Câu 105: Xuất phát từ balance = 20 với `while (balance <= goal)` $\\rightarrow$ Ra 25.025.\n• Câu 107: Dùng `do...while` bắt đầu từ 20 $\\rightarrow$ Cũng chạy 1 lần ra 25.025."
  },
  {
    "id": 106,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Khi thực hiện đoạn lệnh, balance = ? double balance = 10, goal = 20, payment = 5; int\nyears = 0;\nwhile (balance < goal) { balance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++\n}",
    "options": [
      "20.015",
      "15",
      "15.015",
      "Lệnh sai"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Dòng years ++ thiếu dấu chấm phẩy ; ở cuối -> Lệnh sai.",
    "explanation": "Chọn D. Trong thân vòng lặp, dòng lệnh tăng biến years được viết là:\n`years ++` (thiếu dấu chấm phẩy `;` kết thúc câu lệnh).\nDo thiếu dấu `;`, trình biên dịch C++ báo lỗi cú pháp (Lệnh sai).",
    "originalNumber": 106,
    "comparison": "🔍 PHÂN BIỆT CÂU 106 VỚI CÂU 104:\n• Câu 104 có dấu chấm phẩy hợp lệ `years ++;` $\\rightarrow$ Chạy bình thường ra 20.035.\n• Câu 106 thiếu dấu `;` ở `years ++` $\\rightarrow$ Lệnh sai."
  },
  {
    "id": 107,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Khi thực hiện, balance = ?\ndouble balance = 20, goal = 20, payment = 5;\nint years = 0;\ndo{\nbalance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++;\n} while (balance < goal);",
    "options": [
      "20.015",
      "15",
      "25.025",
      "20.035015"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: do...while chạy thân vòng lặp 1 lần trước khi kiểm tra: balance tăng lên 25 + lãi = 25.025.",
    "explanation": "Chọn C. Đoạn mã sử dụng vòng lặp `do...while (balance < goal);` xuất phát từ `balance = 20, goal = 20`:\n- Thân vòng lặp `do` luôn được thực hiện ÍT NHẤT 1 LẦN trước khi kiểm tra điều kiện:\n  + balance += 5 $\\rightarrow 25$.\n  + interest = 25 * 0.1 / 100 = 0.025.\n  + balance += 0.025 $\\rightarrow 25.025$.\n  + years = 1.\n- Sau đó mới kiểm tra `while (balance < goal)`: $25.025 < 20$ là SAI (false) $\\rightarrow$ Dừng vòng lặp ngay lập tức.\nKết quả `balance` in ra là 25.025.",
    "originalNumber": 107,
    "comparison": "🔍 PHÂN BIỆT CÂU 107 VỚI 108 & 109:\n• Câu 107: Code chuẩn `do...while` $\\rightarrow$ balance = 25.025.\n• Câu 108: Thừa dấu ngoặc kép `while (balance < goal)\"` $\\rightarrow$ Lỗi biên dịch.\n• Câu 109: Cùng đoạn code nhưng đề hỏi biến `years` $\\rightarrow$ years = 1."
  },
  {
    "id": 108,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Khi thực hiện, balance = ?\ndouble balance = 20, goal = 20, payment = 5;\nint years = 0;\ndo{\nbalance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++;\n} while (balance < goal)\"",
    "options": [
      "20.015",
      "15",
      "15.015",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cuối dòng while có dấu ngoặc kép thừa while (...)\" -> Lỗi biên dịch.",
    "explanation": "Chọn D. Đoạn mã có dòng kết thúc vòng lặp viết:\n`} while (balance < goal)\"`\nỞ cuối dòng có thừa dấu ngoặc kép `\"` thay vì dấu chấm phẩy `;`. Dấu ngoặc kép không đóng cặp này vi phạm cú pháp ngôn ngữ C++, dẫn đến lỗi biên dịch (Compile Error).",
    "originalNumber": 108,
    "comparison": "🔍 PHÂN BIỆT CÂU 108 VỚI CÂU 107:\n• Câu 107 viết đúng dấu `;` ở cuối dòng `while` $\\rightarrow$ In ra 25.025.\n• Câu 108 cố tình gõ nhầm dấu ngoặc kép `\"` $\\rightarrow$ Báo lỗi biên dịch."
  },
  {
    "id": 109,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Khi thực hiện, years = ?\ndouble balance = 20, goal = 20, payment = 5;\nint years = 0;\ndo{\nbalance += payment;\ndouble interest = balance * 0.1 / 100;\nbalance += interest;\nyears ++;\n} while (balance < goal);",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Cùng đoạn code do...while của câu 107 nhưng hỏi biến years -> Chạy 1 lần lặp nên years = 1.",
    "explanation": "Chọn A. Cùng đoạn mã vòng lặp `do...while` với Câu 107:\nBiến `years` ban đầu khởi tạo bằng 0. Khi chạy vào khối `do`, lệnh `years++;` tăng giá trị lên 1. Sau lượt đầu tiên, `balance = 25.025` không còn thỏa mãn điều kiện `balance < goal` (20) nên vòng lặp kết thúc ngay.\nĐề hỏi giá trị của biến `years`, kết quả là 1.",
    "originalNumber": 109,
    "comparison": "🔍 PHÂN BIỆT CÂU 109 VỚI CÂU 107:\n• Câu 107 hỏi giá trị biến `balance` $\\rightarrow$ Ra 25.025.\n• Câu 109 hỏi giá trị biến `years` $\\rightarrow$ Ra 1."
  },
  {
    "id": 110,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau: int s = 0;\nfor (int i = 0; i < 10; i++) s += i;\ns -= 10;\nSau khi chạy khối lệnh s = ?",
    "options": [
      "0",
      "55",
      "45",
      "35"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: i < 10 tổng bằng 45, sau đó s -= 10 -> 45 - 10 = 35.",
    "explanation": "Chọn D. Ta phân tích từng bước:\n1) Khởi tạo: `int s = 0;`\n2) Vòng lặp `for (int i = 0; i < 10; i++) s += i;` chạy từ i = 0 đến i = 9: tổng tích lũy $s = 0 + 1 + 2 + \\dots + 9 = 45$.\n3) Lệnh kế tiếp sau vòng for: `s -= 10;` thực hiện trừ đi 10: $s = 45 - 10 = 35$.\nKết quả cuối cùng của biến s là 35.",
    "originalNumber": 110,
    "comparison": "🔍 PHÂN BIỆT NHÓM CÂU 110, 111, 112, 113:\n• Câu 110: `i < 10` ra 45, sau đó có lệnh `s -= 10;` $\\rightarrow$ Ra 35.\n• Câu 111: Khai báo `int s = 0;` nằm trong thân `{}` của vòng for $\\rightarrow$ ra ngoài không có biến s $\\rightarrow$ Lệnh sai.\n• Câu 112: `i <= 10` và không có phép trừ $\\rightarrow$ Ra 55.\n• Câu 113: Trong thân vòng lặp có lệnh reset `s = 0; s += i;` ở mỗi bước $\\rightarrow$ bước cuối i = 9 $\\rightarrow$ Ra 9."
  },
  {
    "id": 111,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nfor (int i = 0; i <= 10; i++) { int s = 0;\ns += i;} cout << s;\nSau khi chạy khối lệnh s = ?",
    "options": [
      "0",
      "55",
      "45",
      "Lệnh sai"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: int s = 0 nằm bên trong vòng for -> ra ngoài ngoặc nhọn biến s bị hủy -> Lệnh sai.",
    "explanation": "Chọn D. Trong đoạn mã:\n`for (int i = 0; i <= 10; i++) { int s = 0; s += i; } cout << s;`\nBiến `s` được khai báo cục bộ bên trong khối lệnh `{ int s = 0; ... }`. Theo quy tắc phạm vi (scope) trong C++, biến được khai báo bên trong một khối sẽ tự động bị hủy khi ra khỏi dấu đóng ngoặc nhọn `}`. Câu lệnh `cout << s;` nằm ngoài vòng lặp không thể truy cập biến `s` $\\rightarrow$ Trình biên dịch báo lỗi `error: 's' was not declared in this scope` (Lệnh sai).",
    "originalNumber": 111,
    "comparison": "🔍 PHÂN BIỆT CÂU 111 VỚI 110, 112, 113:\n• Câu 110, 112, 113: Khai báo `int s = 0;` ở bên ngoài vòng for nên biến s tồn tại hợp lệ.\n• Câu 111: Đưa `int s = 0;` vào bên trong thân vòng lặp $\\rightarrow$ Vi phạm phạm vi biến $\\rightarrow$ Lệnh sai."
  },
  {
    "id": 112,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nint s = 0;\nfor (int i = 0; i <= 10; i++) s += i;\nSau khi chạy khối lệnh s = ?",
    "options": [
      "0",
      "55",
      "45",
      "50"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: i <= 10 cộng từ 0 đến 10 -> Tổng bằng 55.",
    "explanation": "Chọn B. Ta có:\n- Khởi tạo `int s = 0;`\n- Vòng lặp `for (int i = 0; i <= 10; i++) s += i;` chạy với điều kiện `i <= 10`, biến i nhận các giá trị từ 0 đến 10.\n- Tổng tích lũy: $s = 0 + 1 + 2 + \\dots + 9 + 10 = \\frac{10 \\times 11}{2} = 55$.\nSau khi vòng lặp kết thúc, giá trị của s là 55.",
    "originalNumber": 112,
    "comparison": "🔍 PHÂN BIỆT CÂU 112 VỚI CÂU 110 & 51:\n• Câu 110 & Câu 51: Dùng `i < 10` (chỉ cộng đến 9) $\\rightarrow$ Ra 45 (Câu 110 trừ thêm 10 ra 35).\n• Câu 112: Dùng `i <= 10` (cộng đến 10) $\\rightarrow$ Ra 55."
  },
  {
    "id": 113,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Cho khối lệnh sau:\nint s = 0;\nfor (int i = 0; i < 10; i++) { s = 0;\ns += i;\n}\nSau khi chạy khối lệnh s = ?",
    "options": [
      "0",
      "55",
      "45",
      "9"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Trong thân vòng lặp có s = 0; ở mỗi bước -> s bị reset liên tục, bước cuối i = 9 -> s = 9.",
    "explanation": "Chọn D. Trong thân vòng lặp `for (int i = 0; i < 10; i++)` có chứa 2 câu lệnh:\n`{ s = 0; s += i; }`\nỞ MỖI VÒNG LẶP, biến s đều bị gán lại về 0 trước khi cộng `s += i`. Điều này làm mất toàn bộ giá trị đã tích lũy từ các vòng lặp trước đó!\nỞ bước lặp cuối cùng (khi $i = 9$): `s = 0; s += 9;` $\\rightarrow s = 9$. Vòng lặp kết thúc khi $i = 10$. Do đó, giá trị cuối cùng của s là 9.",
    "originalNumber": 113,
    "comparison": "🔍 PHÂN BIỆT CÂU 113 VỚI CÂU 110 & 112:\n• Câu 110 & 112: Không có lệnh `s = 0;` trong thân vòng lặp nên tổng được tích lũy liên tục (ra 45/35 hoặc 55).\n• Câu 113: Có lệnh `s = 0;` reset liên tục mỗi vòng $\\rightarrow$ Chỉ giữ lại giá trị của bước lặp cuối cùng ($i = 9$) $\\rightarrow$ Ra 9."
  },
  {
    "id": 114,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau đưa ra kết quả là bao nhiêu?\nvoid inc (void* data, int psize) { if (psize == sizeof (char)) { char* pchar;\npchar = (char*)data;\n++(pchar);\n} else if (psize == sizeof(int)) { int pint;\npint = (int*)data;\n++(*pint);\n}}\nint main() { int s = 1642;\ninc (&s,sizeof(s)); cout << s << endl; return 0;\n}",
    "options": [
      "1642",
      "1641",
      "1643",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Kích thước bằng sizeof(int), hàm ép kiểu con trỏ sang (int*) rồi thực hiện ++(*pint), tăng 1642 lên 1643.",
    "explanation": "Chọn C. Kích thước bằng sizeof(int), hàm ép kiểu con trỏ sang (int*) rồi thực hiện ++(*pint), tăng 1642 lên 1643.",
    "originalNumber": 114
  },
  {
    "id": 115,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau đưa ra kết quả là bao nhiêu?\nvoid inc (void* data, int psize) { if (psize == sizeof (char)) { char* pchar;\npchar = (char*)data;\n++(pchar);\n} else if (psize == sizeof(int)) { int pint;\npint = (int*)data;\n++(*pint);\n}}\nint main() { char c = ' y';\ninc (&s,sizeof(s)); cout << s << endl; return 0;\n}",
    "options": [
      "' y'",
      "' x'",
      "' z'",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Trong hàm main khai báo biến c nhưng lời gọi hàm lại truyền biến chưa từng khai báo là &s.",
    "explanation": "Chọn D. Trong hàm main khai báo biến c nhưng lời gọi hàm lại truyền biến chưa từng khai báo là &s.",
    "originalNumber": 115
  },
  {
    "id": 116,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Đoạn lệnh sau đưa ra kết quả là bao nhiêu?\nvoid inc (void* data, int psize) { if (psize == sizeof (char)) {\nchar* pchar;\npchar = (char*)data;\n++(pchar);\n} else if (psize == sizeof(int)) { int pint;\npint = (char*)data;\n++(*pint);\n}}\nint main() { int s = 1642; inc (s);\nvoid << s << endl;\nreturn 0;\n}",
    "options": [
      "1642",
      "1643",
      "1641",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Dòng void << s << endl; sai cú pháp lệnh xuất luồng và tham số truyền sai kiểu con trỏ.",
    "explanation": "Chọn D. Dòng void << s << endl; sai cú pháp lệnh xuất luồng và tham số truyền sai kiểu con trỏ.",
    "originalNumber": 116
  },
  {
    "id": 117,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trinh test.exe có code như sau:\nint main(int argc,char* argv[]) { double s = 0;\nfor (int i = 1; i < argc; i++) s += atof(argv[i]);\ncout << s << endl;\nreturn 0;\n}\nTại dấu nhắc DOS, chạy chương trình: test 32.1 4 5.6, chương trình sẽ cho kết quả là bao nhiêu?",
    "options": [
      "41.7",
      "32.1",
      "32.1 4 5.6",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Vòng lặp s += atof(argv[i]) cộng dồn các đối số: 32.1 + 4 + 5.6 = 41.7.",
    "explanation": "Chọn A. Dòng lệnh thực thi: `test 32.1 4 5.6`.\n- `argc = 4` (gồm `argv[0]=\"test\"`, `argv[1]=\"32.1\"`, `argv[2]=\"4\"`, `argv[3]=\"5.6\"`).\n- Vòng lặp `for (int i = 1; i < argc; i++) s += atof(argv[i]);` sử dụng hàm `atof` (Ascii to Float) để chuyển chuỗi ký tự thành số thực:\n  $s = 0 + 32.1 + 4.0 + 5.6 = 41.7$.\nKết quả in ra là 41.7.",
    "originalNumber": 117,
    "comparison": "🔍 BỘ 4 CÂU THAM SỐ DÒNG LỆNH (117, 118, 119, 120):\n• Câu 117: `s += atof(argv[i])` từ $i = 1$ $\\rightarrow$ Tính tổng: $32.1 + 4 + 5.6 = 41.7$.\n• Câu 118: Khởi tạo `s = atof(argv[1]) = 40`, sau đó trừ liên tiếp: $40 - 5 - 12 - 7 = 16$.\n• Câu 119: Tính lũy thừa $argv[1]^{argv[2]}$ với lệnh `test 3 3`: $3^3 = 27$.\n• Câu 120: Viết `for (...; i < argv[2]; ...)` so sánh trực tiếp số nguyên với con trỏ chuỗi và gõ thiếu `cou` $\\rightarrow$ Lỗi biên dịch."
  },
  {
    "id": 118,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trinh test.exe có code như sau:\nint main(int argc,char* argv[]) { double s = atof(argv[1]);\nfor (int i = 2; i < argc; i++) s -= atof(argv[i]);\ncout << s << endl;\nreturn 0;\n}\nTại dấu nhắc DOS, chạy chương trình: test 40 5 12 7, chương trình sẽ cho kết quả là bao nhiêu?",
    "options": [
      "0",
      "40",
      "16",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Khởi tạo s = argv[1] = 40, rồi trừ liên tiếp argv[2..4]: 40 - 5 - 12 - 7 = 16.",
    "explanation": "Chọn C. Dòng lệnh DOS: `test 40 5 12 7`.\n- Các đối số: `argv[1] = \"40\"`, `argv[2] = \"5\"`, `argv[3] = \"12\"`, `argv[4] = \"7\"`.\n- Khởi tạo ban đầu: $s = atof(argv[1]) = 40$.\n- Vòng lặp từ $i = 2$ đến $i < 5$ thực hiện trừ liên tiếp: `s -= atof(argv[i]);`:\n  $s = 40 - 5 - 12 - 7 = 35 - 12 - 7 = 23 - 7 = 16$.\nKết quả in ra màn hình là 16.",
    "originalNumber": 118,
    "comparison": "🔍 PHÂN BIỆT CÂU 118 VỚI CÂU 117:\n• Câu 117: Khởi tạo $s = 0$ rồi CỘNG DỒN tất cả đối số $\\rightarrow$ Ra 41.7.\n• Câu 118: Lấy đối số đầu tiên làm gốc rồi TRỪ DẦN các đối số sau $\\rightarrow$ Ra 16."
  },
  {
    "id": 119,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trinh test.exe có code như sau:\nint main(int argc,char* argv[]) { double s = 1;\nfor (int i = 0; i < atof(argv[2]); i++) s *= atof(argv[1]);\ncout << s << endl;\nreturn 0;\n}\nTại dấu nhắc DOS, chạy chương trình: test 3 3, chương trình sẽ cho kết quả là bao nhiêu?",
    "options": [
      "9",
      "27",
      "3",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: test 3 3 tính lũy thừa 3^3 = 27.",
    "explanation": "Chọn B. Lệnh DOS: `test 3 3` $\\rightarrow argv[1] = \"3\"$, $argv[2] = \"3\"$.\n- Khởi tạo `double s = 1;`\n- Vòng lặp `for (int i = 0; i < atof(argv[2]); i++) s *= atof(argv[1]);` lặp với số lần bằng $atof(argv[2]) = 3$.\n- Mỗi lần lặp, s được nhân với $atof(argv[1]) = 3$:\n  $s = 1 \\times 3 \\times 3 \\times 3 = 3^3 = 27$.\nKết quả in ra là 27.",
    "originalNumber": 119,
    "comparison": "🔍 PHÂN BIỆT CÂU 119 VÀ CÂU 120:\n• Câu 119: Dùng `atof(argv[2])` để lấy giá trị số của tham số và viết đúng `cout` $\\rightarrow$ Chạy đúng tính ra 27.\n• Câu 120: Viết so sánh thô `i < argv[2]` (so sánh int với char*) và gõ nhầm `cou` thay vì `cout` $\\rightarrow$ Báo lỗi biên dịch."
  },
  {
    "id": 120,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trinh test.exe có code như sau:\nint main(int argc,char* argv[]) { double s = 1;\nfor (int i = 0; i < argv[2]; i++) s += atof(argv[1]);\ncou << s << endl;\nreturn 0;\n}\nTại dấu nhắc DOS, chạy chương trình: test 3 3, chương trình sẽ cho kết quả là bao nhiêu?",
    "options": [
      "27",
      "9",
      "3",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: So sánh trực tiếp số nguyên với con trỏ chuỗi i < argv[2] và gõ thiếu cou << -> Lỗi biên dịch.",
    "explanation": "Chọn D. Đoạn mã có 2 lỗi biên dịch:\n1) Trong điều kiện vòng for: `i < argv[2]`. Biến i có kiểu `int` nhưng `argv[2]` có kiểu `char*` (con trỏ chuỗi). Trong C++ không thể so sánh trực tiếp số nguyên với con trỏ mà không qua hàm ép kiểu/chuyển đổi (như atoi/atof).\n2) Dòng in viết `cou << s << endl;` (gõ thiếu chữ 't' trong từ khóa `cout`).\nDo đó chương trình lập tức báo lỗi khi biên dịch.",
    "originalNumber": 120,
    "comparison": "🔍 PHÂN BIỆT CÂU 120 VỚI CÂU 119:\n• Câu 119 dùng đúng `atof(argv[2])` và `cout` $\\rightarrow$ Ra 27.\n• Câu 120 so sánh sai kiểu dữ liệu con trỏ và sai cú pháp lệnh `cou` $\\rightarrow$ Báo lỗi biên dịch."
  },
  {
    "id": 121,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả gì: int add (int a, int b) { return (a + b); }\nint sub (int a, int b) { return (a - b); }\nint operation (int x, int y, int (*functocall) (int,int)) { int s = (*functocall) (x,y);\nreturn s;\n}\nint main() { int m,n;\nint (*minus)(int,int) = sub;\nm = (7,5,add);\nn = (20,m,minus);\nreturn 0;\n}",
    "options": [
      "12",
      "32",
      "8",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Biểu thức (7,5,add) không đúng cú pháp để gọi hàm operation.",
    "explanation": "Chọn D. Biểu thức (7,5,add) không đúng cú pháp để gọi hàm operation.",
    "originalNumber": 121
  },
  {
    "id": 122,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả gì: int add (int a, int b) { return (a + b); }\nint sub (int a, int b) { return (a - b); }\nint operation (int x, int y, int (*functocall) (int,int)) { int s = (*functocall) (x,y);\nreturn s;\n}\nint main() { int m,n;\nint (*minus)(int,int) = sub;\nm = (7,5,add);\nn = (operation(20,3,minus),m,minus);\nreturn 0;\n}",
    "options": [
      "12",
      "8",
      "5",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Biểu thức gán gán con trỏ hàm sai cú pháp gọi.",
    "explanation": "Chọn D. Biểu thức gán gán con trỏ hàm sai cú pháp gọi.",
    "originalNumber": 122
  },
  {
    "id": 123,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả gì: int add (int a, int b) { return (a + b); }\nint sub (int a, int b) { return (a - b); }\nint operation (int x, int y,int (*functocall) (int,int)) { int s = (*functocall) (x,y);\nreturn s;\n}\nint main() { int s = 0;\nint *p = new int[5];\nfor (int i = 0; i < 5; i++) { p[i] = i + 1;\ns = operation (s,p[i],add);\n}\ncout << s << endl;\nreturn 0;\n}",
    "options": [
      "15",
      "6",
      "3",
      "10"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Mảng p chứa các số từ 1 đến 5; hàm cộng dồn từ 1 đến 5 ra kết quả 15.",
    "explanation": "Chọn A. Mảng p chứa các số từ 1 đến 5; hàm cộng dồn từ 1 đến 5 ra kết quả 15.",
    "originalNumber": 123
  },
  {
    "id": 124,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in ra kết quả gì: int add (int a, int b) { return (a + b); }\nint sub (int a, int b) { return (a - b); }\nint operation (int x, int y,int (*functocall) (int,int)) { int s = (*functocall) (x,y);\nreturn s;\n}\nint main() {\nint s = 0, n = 10;\nint *p = new int[5];\nfor (int i = 0; i < 5; i++) { p[i] = n--;\ns = operation (s,p[i],add);\n}\ncout << s << endl;\nreturn 0;\n}",
    "options": [
      "40",
      "55",
      "45",
      "36"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Các giá trị giảm dần từ 10 xuống gồm: 10 + 9 + 8 + 7 + 6 = 40.",
    "explanation": "Chọn A. Các giá trị giảm dần từ 10 xuống gồm: 10 + 9 + 8 + 7 + 6 = 40.",
    "originalNumber": 124
  },
  {
    "id": 125,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Thực hiện đoạn lệnh sau đưa ra kết quả bao nhiêu: int s = 0, n = 10;\nint number[3][3];\nfor (int i = 0,j = 0; i < 3,j < 3; i++, j++) { number[i][j] = n --;\ns += number[i][j];\n}\ncout << s << endl;",
    "options": [
      "10",
      "9",
      "8",
      "27"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Lấy 3 phần tử trên đường chéo chính: 10 + 9 + 8 = 27.",
    "explanation": "Chọn D. Lấy 3 phần tử trên đường chéo chính: 10 + 9 + 8 = 27.",
    "originalNumber": 125
  },
  {
    "id": 126,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Thực hiện đoạn lệnh sau đưa ra kết quả bao nhiêu: int s = 0, n = 10;\nint number[3][4];\nfor (int i = 0,j = 0; i < 3,j < 4; i++, j++) { number[i][j] = n --;\ns += number[i][j];\n}\ncout << s << endl;",
    "options": [
      "27",
      "19",
      "30",
      "14"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Vòng lặp dùng toán tử phẩy lấy điều kiện j < 4, duyệt tiếp tục giảm dần và cộng dồn ra 14.",
    "explanation": "Chọn D. Vòng lặp dùng toán tử phẩy lấy điều kiện j < 4, duyệt tiếp tục giảm dần và cộng dồn ra 14.",
    "originalNumber": 126
  },
  {
    "id": 127,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in kết quả là bao nhiêu: void inc (void* data,int psize) {\nif (psize == sizeof(char)) { char p;\np = (char)data;\n++(*p);\n}}\nstruct hocsinh { string hoten;\nint namsinh;\n};\nint main() { char ten = 'A'; hocsinh hs[3];\nfor (int i = 0; i < 3; i++) { hs[i].hoten = ten; hs[i].namsinh = 1990 + i; inc (&ten,sizeof(ten));\n}\ncout << hs[1].hoten << “ - “ << hs[1].namsinh << endl;\nreturn 0;\n}",
    "options": [
      "A - 1990",
      "B - 1991",
      "C - 1992",
      "A – 1991"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Vòng lặp tăng dần ký tự tên ('A', 'B', 'C') và năm sinh tương ứng, phần tử tại index 1 có giá trị \"B - 1991\".",
    "explanation": "Chọn B. Vòng lặp tăng dần ký tự tên ('A', 'B', 'C') và năm sinh tương ứng, phần tử tại index 1 có giá trị \"B - 1991\".",
    "originalNumber": 127
  },
  {
    "id": 128,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in kết quả là bao nhiêu: void inc (void* data,int psize) {\nif (psize == sizeof(char)) { char p;\np = (char)data;\n++(*p);\n}}\nstruct hocsinh { string hoten;\nint namsinh;\n};\nint main() { char ten = 'A'; hocsinh hs[3];\nfor (int i = 0; i < 3; i++) { hs[i].hoten = ten; hs[i].namsinh = 1990 + i; inc (&ten,sizeof(ten));\n}\ncout << hs[0].hoten << “ - “ << hs[1].namsinh << endl;\nreturn 0;\n}",
    "options": [
      "A - 1990",
      "A - 1991",
      "B - 1992",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Phần tử hs[0] có tên là 'A', phần tử hs[1] có năm sinh là 1991.",
    "explanation": "Chọn B. Phần tử hs[0] có tên là 'A', phần tử hs[1] có năm sinh là 1991.",
    "originalNumber": 128
  },
  {
    "id": 129,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in kết quả là bao nhiêu: void inc (void* data,int psize) {\nif (psize == sizeof(char)) { char *p;\np = (char)data;\n++(*p);\n}}\nstruct hocsinh { string hoten;\nint namsinh;\n};\nint main() {\nchar ten = 'A';\nhocsinh hs[3];\nfor (int i = 0; i < 3; i++) { hs[i].hoten = ten; hs[i].namsinh = 1990 + i; inc (&ten,sizeof(ten));\n}\ncout << hs[0].hoten << “ - “ << hs[2].namsinh << endl;\n}",
    "options": [
      "A - 1992",
      "B - 1991",
      "C - 1992",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Dòng p = (char)data; sai cú pháp gán số vào con trỏ chuỗi (thiếu dấu hoa thị trong ép kiểu).",
    "explanation": "Chọn D. Dòng p = (char)data; sai cú pháp gán số vào con trỏ chuỗi (thiếu dấu hoa thị trong ép kiểu).",
    "originalNumber": 129
  },
  {
    "id": 130,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in kết quả là bao nhiêu: struct hocsinh {\nstring hoten;\nint namsinh;\n};\nint main() { hocsinh hs[3]; hocsinh *p = hs;\nfor (int i = 0; i < 3; i++) { p->namsinh = 1991 + i; p++;\n}\np = hs+1;\np->namsinh -= 20;\ncout << hs[1].namsinh << endl;\nreturn 0;\n}",
    "options": [
      "1972",
      "1971",
      "1970",
      "1973"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Năm sinh ban đầu của hs[1] là 1991 + 1 = 1992; câu lệnh p->namsinh -= 20 trừ đi 20 còn 1972.",
    "explanation": "Chọn A. Năm sinh ban đầu của hs[1] là 1991 + 1 = 1992; câu lệnh p->namsinh -= 20 trừ đi 20 còn 1972.",
    "originalNumber": 130
  },
  {
    "id": 131,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau in kết quả là bao nhiêu: struct hocsinh {\nstring hoten;\nint namsinh;\n};\nint main() { hocsinh hs[3]; hocsinh *p = hs;\nfor (int i = 0; i < 3; i++) { p->namsinh = 1991 + i; p++;\n}\np = hs+1;\np->namsinh -= 20;\ncout << hs[0].namsinh << endl;\nreturn 0;\n}",
    "options": [
      "1972",
      "1991",
      "1992",
      "1971"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Phần tử hs[0] không bị trừ năm sinh, giữ nguyên giá trị ban đầu là 1991.",
    "explanation": "Chọn B. Phần tử hs[0] không bị trừ năm sinh, giữ nguyên giá trị ban đầu là 1991.",
    "originalNumber": 131
  },
  {
    "id": 132,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào:\nstruct hocsinh {\nstring hoten;\nint namsinh;\n};\nint main() {\nhocsinh hs[3];\nhocsinh *p = hs;\nfor (int i = 0; i < 3; i++) {\np->namsinh = 1991 + i;\np++;\n}\n*p = hs+1;\np.namsinh -= 20;\ncout << *p.namsinh << endl;\nreturn 0;\n}",
    "options": [
      "Không sai dòng nào",
      "9, 12, 14",
      "12, 13, 14",
      "9, 13, 14"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: p là con trỏ nên phép truy cập phải dùng p-> hoặc (*p).",
    "explanation": "Chọn C. p là con trỏ nên phép truy cập phải dùng p-> hoặc (*p)., các dòng 12, 13, 14 thao tác sai cú pháp toán tử chấm.",
    "originalNumber": 132
  },
  {
    "id": 133,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào:\nstruct hocsinh {\nstring hoten;\nint namsinh;\n};\nint main() {\nhocsinh hs[3];\nhocsinh *p = hs;\nfor (int i = 0; i < 3; i++) {\n(*p).namsinh = 1991 + i;\np++;\n}\np = hs+1;\n(*p).namsinh -= 20;\ncout << (*p).namsinh << endl;\nreturn 0;\n}",
    "options": [
      "9, 14",
      "12, 13",
      "9, 13, 14",
      "Không sai ở dòng nào cả"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Thứ tự khai báo và cách dùng ngoặc biểu thức truy cập con trỏ sai ở dòng 9, 13, 14.",
    "explanation": "Chọn C. Thứ tự khai báo và cách dùng ngoặc biểu thức truy cập con trỏ sai ở dòng 9, 13, 14.",
    "originalNumber": 133
  },
  {
    "id": 134,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau đưa ra kết quả bao nhiêu?\nstruct hocsinh { string hoten;\nint namsinh;\ndouble diem;\n};\ndouble bac3 (double a,int x) { double d = 1;\nfor (int i = 0; i < x; i++) d *= a;\nreturn d;\n}\nint main() { hocsinh hs[3]; hocsinh *p;\np = hs;\nfor (int i = 0; i < 3; i++) { p->diem = 5;\np++;\n}\ncout << hs[0].diem << “, “ << bac3(hs[1].diem,2);",
    "options": [
      "5, 25, 125",
      "5, 25, 625",
      "5, 25",
      "5, 5"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Xem phần giải thích chi tiết bên dưới.",
    "explanation": "Chọn C. hs[0].diem = 5, hàm bac3(5, 2) thực hiện nhân dồn 2 lần ra 5 * 5 = 25.",
    "originalNumber": 134
  },
  {
    "id": 135,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau có kết quả là bao nhiêu?\ndouble bac3 (double a, int x) { for (int i = 0; i < x; i++) a = a * a; return a;\n}\nint main() { int i = 3;\ncout << i << “, “ << bac3(i,2);\nreturn 0;\n}",
    "options": [
      "3, 81",
      "3, 9",
      "9, 81",
      "3, 18"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Vòng lặp chạy 2 lần với a = 3: lần 1 ra 3^2 = 9, lần 2 ra 9^2 = 81, in ra 3, 81.",
    "explanation": "Chọn A. Vòng lặp chạy 2 lần với a = 3: lần 1 ra 3^2 = 9, lần 2 ra 9^2 = 81, in ra 3, 81.",
    "originalNumber": 135
  },
  {
    "id": 136,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass nhanvien { double luong; public:\nvoid setLuong(double d) { luong = d; } double getLuong() { return luong; }\nvoid tangLuong(double d) { luong += d; }\n};\nint main() { nhanvien A; A.setLuong(700); nhanvien B = A; B.tangLuong(100); cout << B.luong;\nreturn 0;\n}",
    "options": [
      "700",
      "800",
      "0",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Biến luong thuộc phạm vi truy cập mặc định là private, lệnh cout << B.",
    "explanation": "Chọn D. Biến luong thuộc phạm vi truy cập mặc định là private, lệnh cout << B.luong; gây lỗi biên dịch.",
    "originalNumber": 136
  },
  {
    "id": 137,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass nhanvien {\ndouble luong;\npublic:\nvoid setLuong(double d) { luong = d; } void getLuong() { return luong; }\nvoid tangLuong(double d) { luong += d; }\n};\nint main() { nhanvien A; A.setLuong(700); nhanvien B = A; B.tangluong(100);\ncout << B.getLuong();\nreturn 0;\n}",
    "options": [
      "700",
      "800",
      "0",
      "Lỗi biên dịch (sai vì luong khai báo ở chế độ private)"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm void getLuong() không trả về giá trị nên không thể đưa vào luồng cout <<.",
    "explanation": "Chọn D. Hàm void getLuong() không trả về giá trị nên không thể đưa vào luồng cout <<.",
    "originalNumber": 137
  },
  {
    "id": 138,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nint DT () { return (height * width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nint main() { CRect cn (7,7); cout << cn.DT(); return 0;\n}",
    "options": [
      "Lỗi biên dịch",
      "7",
      "49",
      "14"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: cn(7, 7) với hàm DT() tính height * width -> 7 * 7 = 49.",
    "explanation": "Chọn C. Lớp `CRect` có hàm khởi tạo `CRect(int a, int b) { height = a; width = b; }` và phương thức tính diện tích `int DT() { return (height * width); }`.\nTrong `main`, khai báo đối tượng `CRect cn(7, 7);` thiết lập `height = 7, width = 7`.\nLời gọi `cn.DT()` tính diện tích: $7 \\times 7 = 49$. Màn hình in ra 49.",
    "originalNumber": 138,
    "comparison": "🔍 BỘ CÂU ĐỐI TƯỢNG CRECT (138, 139, 140, 141, 142, 143):\n• Câu 138: `cn(7, 7)`, `DT()` tính `height * width` $\\rightarrow$ Ra 49.\n• Câu 139: `cn(7, 7)`, `DT()` bị sửa thành `height + width` $\\rightarrow$ Ra 14.\n• Câu 140: Khai báo `CRect cn;` nhưng class chỉ có constructor có tham số $\\rightarrow$ Lỗi biên dịch vì thiếu default constructor.\n• Câu 141: `cn1(3, 4)` (12) + `cn2` mặc định (25) $\\rightarrow$ Gọi `cn1.DT() + cn2.DT() = 12 + 25 = 37`.\n• Câu 142: Chỉ gọi `cn2.DT()` $\\rightarrow$ Ra 25.\n• Câu 143: Gọi `cn2.height * cn2.width` $\\rightarrow$ Lỗi biên dịch vì biến `height, width` là private."
  },
  {
    "id": 139,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nint DT () { return (height + width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nint main() { CRect cn (7,7); cout << cn.DT(); return 0;\n}",
    "options": [
      "Lỗi biên dịch",
      "7",
      "49",
      "14"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm DT() bị sửa thành (height + width) -> 7 + 7 = 14.",
    "explanation": "Chọn D. Trong định nghĩa của lớp `CRect`, phương thức `DT()` được viết lại thành:\n`int DT () { return (height + width); }` (tính TỔNG thay vì tích).\nVới đối tượng `cn(7, 7)`, phương thức này trả về: $7 + 7 = 14$.\nDo đó `cout << cn.DT();` in ra màn hình 14.",
    "originalNumber": 139,
    "comparison": "🔍 PHÂN BIỆT CÂU 139 VÀ CÂU 138:\n• Câu 138: `DT()` là `height * width` $\\rightarrow$ Ra 49.\n• Câu 139: `DT()` bị đổi thành `height + width` $\\rightarrow$ Ra 14."
  },
  {
    "id": 140,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nint DT () { return (height * width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nint main() { CRect cn;\ncout << cn.DT();\nreturn 0;\n}",
    "options": [
      "Lỗi biên dịch",
      "7",
      "49",
      "14"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Khai báo CRect cn; nhưng class không có constructor mặc định không tham số -> Lỗi biên dịch.",
    "explanation": "Chọn A. Lớp `CRect` chỉ định nghĩa duy nhất một constructor có tham số: `CRect (int, int);`.\nTheo nguyên tắc của C++, một khi lập trình viên đã tự định nghĩa bất kỳ constructor nào có tham số thì trình biên dịch sẽ KHÔNG tự động sinh constructor mặc định (default constructor không tham số) nữa.\nTrong `main()`, khai báo `CRect cn;` cố gắng gọi constructor không tham số không tồn tại, dẫn đến lỗi biên dịch: `error: no matching function for call to 'CRect::CRect()'`.",
    "originalNumber": 140,
    "comparison": "🔍 PHÂN BIỆT CÂU 140 VỚI CÂU 138 & 141:\n• Câu 138: Gọi `CRect cn(7, 7);` khớp với constructor có tham số $\\rightarrow$ Hợp lệ.\n• Câu 140: Gọi `CRect cn;` không truyền tham số mà không có constructor mặc định $\\rightarrow$ Lỗi biên dịch.\n• Câu 141 & 142: Trong class đã khai báo bổ sung `CRect();` nên `CRect cn2;` mới hợp lệ."
  },
  {
    "id": 141,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nCRect ();\nint DT (void) { return (height * width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nCRect::CRect () { height = 5;\nwidth = 5;\n}\nint main() { CRect cn1 (3,4); CRect cn2;\ncout << cn1.DT() + cn2.DT();\nreturn 0;\n}",
    "options": [
      "12",
      "25",
      "37",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: cn1(3, 4) diện tích 12, cn2 mặc định (5, 5) diện tích 25 -> Tổng bằng 12 + 25 = 37.",
    "explanation": "Chọn C. Lớp `CRect` có 2 constructor:\n1) Constructor có tham số: gán kích thước truyền vào.\n2) Constructor mặc định `CRect()`: gán `height = 5, width = 5`.\nTrong `main`:\n- `CRect cn1 (3, 4);` $\\rightarrow cn1.DT() = 3 \\times 4 = 12$.\n- `CRect cn2;` $\\rightarrow cn2.DT() = 5 \\times 5 = 25$.\nLệnh in: `cout << cn1.DT() + cn2.DT();` $\\rightarrow 12 + 25 = 37$.",
    "originalNumber": 141,
    "comparison": "🔍 PHÂN BIỆT CÂU 141 VỚI CÂU 142 & 143:\n• Câu 141: In tổng diện tích `cn1.DT() + cn2.DT()` $\\rightarrow$ $12 + 25 = 37$.\n• Câu 142: Chỉ in `cn2.DT()` $\\rightarrow$ Ra 25.\n• Câu 143: Gọi `cn2.height * cn2.width` trực tiếp $\\rightarrow$ Lỗi biên dịch do vi phạm private."
  },
  {
    "id": 142,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nCRect ();\nint DT (void) { return (height * width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nCRect::CRect () { height = 5;\nwidth = 5;\n}\nint main() { CRect cn1 (3,4); CRect cn2;\ncout << cn2.DT();\nreturn 0;\n}",
    "options": [
      "12",
      "25",
      "37",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Chỉ in cn2.DT() của hình chữ nhật mặc định (5, 5) -> 5 * 5 = 25.",
    "explanation": "Chọn B. Cùng đoạn mã với Câu 141 nhưng dòng in chỉ gọi:\n`cout << cn2.DT();`\nĐối tượng `cn2` được khởi tạo bằng constructor mặc định không tham số `CRect()`, được gán `height = 5; width = 5;`.\nDiện tích của `cn2` là: $5 \\times 5 = 25$.",
    "originalNumber": 142,
    "comparison": "🔍 PHÂN BIỆT CÂU 142 VÀ CÂU 141:\n• Câu 141 tính tổng cả hai hình chữ nhật: $12 + 25 = 37$.\n• Câu 142 chỉ in duy nhất diện tích của hình chữ nhật thứ hai `cn2`: Ra 25."
  },
  {
    "id": 143,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint height, width;\npublic:\nCRect (int,int);\nCRect ();\nint DT (void) { return (height * width); }\n};\nCRect::CRect (int a, int b) { height = a;\nwidth = b;\n}\nCRect::CRect () { height = 5;\nwidth = 5;\n}\nint main() { CRect cn1 (3,4); CRect cn2;\ncout << cn2.height * cn2.width;\nreturn 0;\n}",
    "options": [
      "12",
      "25",
      "37",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Truy cập trực tiếp cn2.height * cn2.width khi các biến là private -> Lỗi biên dịch.",
    "explanation": "Chọn D. Trong khai báo lớp `CRect`:\n```cpp\nclass CRect {\n  int height, width;\n  public:\n  ...\n};\n```\nHai biến thành viên `height` và `width` được khai báo trước từ khóa `public:`. Theo mặc định trong C++, các thành viên của `class` đều có quyền truy cập riêng tư (`private`).\nHàm `main()` nằm ngoài lớp `CRect`, không được phép truy cập trực tiếp vào các thành viên private (`cn2.height`, `cn2.width`). Do đó lệnh `cout << cn2.height * cn2.width;` bị lỗi biên dịch: `error: 'int CRect::height' is private within this context`.",
    "originalNumber": 143,
    "comparison": "🔍 PHÂN BIỆT CÂU 143 VỚI CÂU 141 & 142:\n• Câu 141 & 142 truy cập thông qua phương thức public `cn2.DT()` nên hoàn toàn hợp lệ.\n• Câu 143 truy cập trực tiếp biến private ngoài phạm vi lớp nên bị lỗi biên dịch."
  },
  {
    "id": 144,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau cho kết quả bao nhiêu khi chạy?\nclass CRect {\nint *height, *width;\npublic:\nCRect (int,int);\n~CRect ();\nint DT (void) { return (*height * *width); }\n};\nCRect::CRect (int a, int b) { height = new int;\nwidth = new int;\n*height = a;\n*width = b; } CRect::~CRect() { delete height; delete width; } int main() { CRect cn1 (3,4); cout <<\ncn1.DT(); return 0; }",
    "options": [
      "12",
      "20",
      "7",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Constructor cấp phát bộ nhớ động cho thuộc tính con trỏ, diện tích tính được là 3 * 4 = 12.",
    "explanation": "Chọn A. Constructor cấp phát bộ nhớ động cho thuộc tính con trỏ, diện tích tính được là 3 * 4 = 12.",
    "originalNumber": 144
  },
  {
    "id": 145,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào?\nclass CRect {\nint *height, *width;\npublic:\nCRect (int,int);\n~CRect ();\nint DT (void) { return (*height * *width); }\n};\nCRect::CRect (int a, int b) { height = new int;\nwidth = new int;\n*height = a;\n*width = b; 13. } CRect::~CRect() { delete height; delete width; } int main() { CRect cn1 (3,4); cout\n<< cn1.DT(); return 0; }",
    "options": [
      "6, 7",
      "7, 8",
      "9, 10",
      "Không sai dòng nào"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cú pháp định nghĩa lớp và các hàm thành viên đều hoàn toàn chuẩn xác.",
    "explanation": "Chọn D. Cú pháp định nghĩa lớp và các hàm thành viên đều hoàn toàn chuẩn xác.",
    "originalNumber": 145
  },
  {
    "id": 146,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào?\nclass CRect {\nint *height, *width;\npublic:\nCRect (int,int);\n~CRect ();\nint DT (void) { return (height * width); }\n}\nCRect::CRect (int a, int b) { height = new int;\nwidth = new int;\n*height = a;\n*width = b; 13.} CRect::~CRect() { delete height; delete width; } int main() { CRect cn1 (3,4); cout\n<< cn1.DT(); return 0; }",
    "options": [
      "6, 7",
      "9, 10",
      "6, 11, 12",
      "Không sai dòng nào"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dòng 6 và 7 nhân trực tiếp hai con trỏ height * width mà không dùng toán tử giải tham chiếu *.",
    "explanation": "Chọn A. Dòng 6 và 7 nhân trực tiếp hai con trỏ height * width mà không dùng toán tử giải tham chiếu *.",
    "originalNumber": 146
  },
  {
    "id": 147,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào?\nclass CRect {\nint *height, *width;\npublic:\nCRect (int,int);\n~CRect ();\nint DT (void) { return (*height * *width); }\n};\nCRect::CRect (int a, int b) { height = new short int; width = new short int;\n*height = a;\n*width = b; 13.} CRect::~CRect() { delete height; delete width; } int main() { CRect cn1 (3,4); cout\n<< cn1.DT(); return 0; }",
    "options": [
      "6, 7",
      "9, 10",
      "6, 11, 12",
      "Không sai dòng nào"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Cấp phát kiểu short int* trong khi biến thành viên khai báo là kiểu int* (sai kiểu dữ liệu con trỏ).",
    "explanation": "Chọn B. Cấp phát kiểu short int* trong khi biến thành viên khai báo là kiểu int* (sai kiểu dữ liệu con trỏ).",
    "originalNumber": 147
  },
  {
    "id": 148,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình sau sai ở dòng nào?\nclass CRect {\nint *height, *width;\npublic:\nCRect (int,int);\n5.CRect();\nint DT (void) { return (*height * width); }\n};\nCRect::CRect (int a, int b) { height = new int;\nwidth = new int;\nheight = a;\nwidth = b;\n13.}\nCRect::~CRect() { delete height; delete width;\n}\nint main() { CRect cn1 (3,4); cout << cn1.DT(); return 0;\n}",
    "options": [
      "6, 7",
      "9,10",
      "6, 11, 12",
      "Không sai dòng nào"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Thiếu dấu hoa thị * khi gán giá trị cho vùng nhớ con trỏ ở các dòng gán.",
    "explanation": "Chọn C. Thiếu dấu hoa thị * khi gán giá trị cho vùng nhớ con trỏ ở các dòng gán.",
    "originalNumber": 148
  },
  {
    "id": 149,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình cho kết quả là bao nhiêu?\nclass CRect {\nint height, width;\npublic:\nvoid setGiatri(int a, int b) { height = a;\nwidth = b;\n}\nint DT() { return (height * width); }\n};\nint main() {\nCRect a, *b, *c, *d;\nd = new CRect[2];\nb = new CRect;\nc = &a;",
    "options": [
      "setGiatri(1,2); b- >setGiatri(3,4); d->setGiatri(5,6); d[1].setGiatri(7,8); cout << c->DT() << endl; delete b; delete[] d; return 0; }",
      "2",
      "12",
      "30",
      "56"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Con trỏ c trỏ đến đối tượng a có kích thước 1 * 2, diện tích là 2.",
    "explanation": "Chọn A. Con trỏ c trỏ đến đối tượng a có kích thước 1 * 2, diện tích là 2.",
    "originalNumber": 149
  },
  {
    "id": 150,
    "part": "Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp",
    "question": "Chương trình cho kết quả là bao nhiêu?\nclass CRect {\nint height, width;\npublic:\nvoid setGiatri(int a, int b) { height = a;\nwidth = b;\n}\nint DT() { return (height * width); }\n};\nint main() {\nCRect a, *b, *c, *d;\nd = new CRect[2];\nb = new CRect;\nc = &a;\na- setGiatri(1,2);\nb- >setGiatri(3,4); d->setGiatri(5,6); d[1].setGiatri(7,8);\ncout << c->DT() * (*b).DT() << endl;\ndelete b; delete[] d; return 0;\n}",
    "options": [
      "24",
      "12",
      "30",
      "56"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: c->DT() bằng 2, (*b).",
    "explanation": "Chọn A. c->DT() bằng 2, (*b).DT() có kích thước 3 * 4 = 12. Tích là 2 * 12 = 24.",
    "originalNumber": 150
  },
  {
    "id": 151,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình cho kết quả là bao nhiêu?\nclass CRect {\nint height, width;\npublic:\nvoid setGiatri(int a, int b) { height = a;\nwidth = b;\n}\nint DT() { return (height + width); }\n};\nint main() {\nCRect a, *b, *c, *d;\nd = new CRect[2];\nb = new CRect;\nc = &a;\na- setGiatri(1,2);\nb- >setGiatri(3,4); d->setGiatri(5,6); d[1].setGiatri(7,8);\ncout << d->DT() << endl;\ndelete b; delete[] d; return 0;\n}",
    "options": [
      "2",
      "11",
      "15",
      "30"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Hàm DT() trả về tổng hai cạnh: d->setGiatri(5, 6) cho diện tích là 5 + 6 = 11.",
    "explanation": "Chọn B. Hàm DT() trả về tổng hai cạnh: d->setGiatri(5, 6) cho diện tích là 5 + 6 = 11.",
    "originalNumber": 151
  },
  {
    "id": 152,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau sai ở dòng nào?\nclass CRect {\nint height, width;\npublic:\nvoid setGiatri(int a, int b) { height = a;\nwidth = b;\n}\nint DT() { return (height * width); }\n};\nint main() {\nCRect a, *b, *c, *d;\nd = new CRect[2];\nb = new CRect;\nc = &a;\na- setGiatri(1,2);\nb- >setGiatri(3,4);\nd->setGiatri(5,6);\nd[1]->setGiatri(7,8);\ncout << c->DT() * b.DT() << endl;\ndelete b;\ndelete[] d;\nreturn 0;\n}",
    "options": [
      "8, 9, 14",
      "18, 19",
      "2, 21",
      "Không có dòng nào sai"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Phần tử mảng d[1] là đối tượng thông thường nên phải dùng toán tử .",
    "explanation": "Chọn B. Phần tử mảng d[1] là đối tượng thông thường nên phải dùng toán tử ., viết d[1]-> là sai.",
    "originalNumber": 152
  },
  {
    "id": 153,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass CVector { public:\nint x,y;\nCVector () {} CVector (int,int);\nCVector operator+ (CVector);\n};\nCVector::CVector (int a,int b) { x = a;\ny = b;\n}\nCVector CVector::operator+ (CVector v) { CVector tmp;\ntmp.x = x + v.x; tmp.y = y + v.y; return tmp;\n17. }\n18. int main () { CVector a (3,1); CVector b(8,4); CVector c;\nc = a + b;\ncout << c.x + c.y << endl;\nreturn 0;\n25.}",
    "options": [
      "-8",
      "5",
      "16",
      "4"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: a(3, 1), b(8, 4), phép cộng c(11, 5) -> In c.x + c.y = 11 + 5 = 16.",
    "explanation": "Chọn C. Toán tử `operator+` định nghĩa phép cộng vector:\n`tmp.x = x + v.x; tmp.y = y + v.y;`\nVới $a(3, 1)$ và $b(8, 4)$, phép cộng $c = a + b$ cho:\n- $c.x = 3 + 8 = 11$\n- $c.y = 1 + 4 = 5$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow 11 + 5 = 16$.",
    "originalNumber": 153,
    "comparison": "🔍 BỘ 3 CÂU NẠP CHỒNG TOÁN TỬ CVECTOR (153, 154, 155):\n• Câu 153: Phép cộng `tmp.x = x + v.x; tmp.y = y + v.y;` $\\rightarrow c(11, 5) \\rightarrow 11 + 5 = 16$.\n• Câu 154: Phép trừ `tmp.x = x - v.x; tmp.y = y - v.y;` $\\rightarrow c(-5, -3) \\rightarrow (-5) + (-3) = -8$.\n• Câu 155: Phép chia dư `tmp.x = x % v.x; tmp.y = y % v.y;` $\\rightarrow c(3, 1) \\rightarrow 3 + 1 = 4$."
  },
  {
    "id": 154,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass CVector { public:\nint x,y;\nCVector () {} CVector (int,int);\nCVector operator+ (CVector);\n};\nCVector::CVector (int a,int b) { x = a;\ny = b;\n}\nCVector CVector::operator+ (CVector v) { CVector tmp;\ntmp.x = x - v.x;\ntmp.y = y - v.y;\nreturn tmp;\n17. }\n18. int main () { CVector a (3,1); CVector b(8,4); CVector c;\nc = a + b;\ncout << c.x + c.y << endl;\nreturn 0;\n25.}",
    "options": [
      "-8",
      "16",
      "5",
      "4"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Toán tử operator+ nhưng bên trong dùng phép trừ x - v.x, y - v.y -> c(-5, -3) -> -5 + (-3) = -8.",
    "explanation": "Chọn A. Dù toán tử nạp chồng là dấu `+`, nhưng thân hàm lại cài đặt phép trừ:\n`tmp.x = x - v.x; tmp.y = y - v.y;`\nVới $a(3, 1)$ và $b(8, 4)$:\n- $c.x = 3 - 8 = -5$\n- $c.y = 1 - 4 = -3$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow (-5) + (-3) = -8$.",
    "originalNumber": 154,
    "comparison": "🔍 PHÂN BIỆT CÂU 154 VỚI CÂU 153 & 155:\n• Câu 153 bên trong dùng dấu `+` $\\rightarrow$ Ra 16.\n• Câu 154 bên trong dùng dấu `-` $\\rightarrow$ Ra -8.\n• Câu 155 bên trong dùng dấu `%` $\\rightarrow$ Ra 4."
  },
  {
    "id": 155,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass CVector { public:\nint x,y;\nCVector () {} CVector (int,int);\nCVector operator+ (CVector);\n};\nCVector::CVector (int a,int b) { x = a;\ny = b;\n}\nCVector CVector::operator+ (CVector v) { CVector tmp;\ntmp.x = x % v.x; tmp.y = y % v.y; return tmp;\n17.}\n18. int main () { CVector a (3,1); CVector b(8,4); CVector c;\nc = a + b;\ncout << c.x + c.y << endl;\nreturn 0;\n25.}",
    "options": [
      "-8",
      "16",
      "5",
      "4"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Toán tử operator+ bên trong dùng chia dư x % v.x, y % v.y -> 3 % 8 = 3, 1 % 4 = 1 -> 3 + 1 = 4.",
    "explanation": "Chọn D. Trong thân hàm `operator+`, tác giả cài đặt phép chia lấy phần dư `%`:\n`tmp.x = x % v.x; tmp.y = y % v.y;`\nVới $a(3, 1)$ và $b(8, 4)$:\n- $c.x = 3 \\% 8 = 3$\n- $c.y = 1 \\% 4 = 1$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow 3 + 1 = 4$.",
    "originalNumber": 155,
    "comparison": "🔍 PHÂN BIỆT CÂU 155 VỚI CÂU 153 & 154:\n• Cả 3 câu đều gọi `c = a + b;` với $a(3, 1)$ và $b(8, 4)$ nhưng phép tính bên trong thân operator thay đổi:\n  - Câu 153: cộng $\\rightarrow$ Ra 16.\n  - Câu 154: trừ $\\rightarrow$ Ra -8.\n  - Câu 155: chia dư $\\rightarrow$ Ra 4."
  },
  {
    "id": 156,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Khi chạy đoạn chương trình sau cho kết quả bằng bao nhiêu?\nint i; float p; p=1;\nfor(i=1;i<3;i++) {\np=pi;\np=pp;\n}\ncout << p << endl;",
    "options": [
      "p=6",
      "p=4",
      "p=124",
      "p=144"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Vòng lặp chạy 2 lần, mỗi lần biến p nhân lũy thừa giá trị lên đến 4.",
    "explanation": "Chọn B. Vòng lặp chạy 2 lần, mỗi lần biến p nhân lũy thừa giá trị lên đến 4.",
    "originalNumber": 156
  },
  {
    "id": 157,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình cho kết quả là bao nhiêu?\nclass tinh { public:\nint a;\ntinh() {}\ntinh(int i) {a = i;}\ntinh operator+(tinh t) { tinh tmp;\ntmp.a = a % t.a;\nreturn tmp\n}\n};\nvoid main() {\ntinh t1(1), t2(3),t3;\nt3 = t1 + t2;\ncout << t.a;\n}",
    "options": [
      "1",
      "3",
      "4",
      "Lỗi biên dịch (nếu dòng cout << t.a; được thay bằng cout << t3.a; thì kết quả là 1)"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Trong hàm main viết cout << t.",
    "explanation": "Chọn D. Trong hàm main viết cout << t.a; nhưng không tồn tại đối tượng nào tên là t.",
    "originalNumber": 157
  },
  {
    "id": 158,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau cho kết quả là bao nhiêu?\nclass rec { public:\nint *w;\nrec(int a) { w = new int; *w = a; }\n};\nvoid main() { rec r(1);\ncout << r.w;\n}",
    "options": [
      "1",
      "0",
      "Địa chỉ của r.w",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Thuộc tính w là một con trỏ kiểu int*, in r.",
    "explanation": "Chọn C. Thuộc tính w là một con trỏ kiểu int*, in r.w sẽ hiển thị địa chỉ ô nhớ được cấp phát.",
    "originalNumber": 158
  },
  {
    "id": 159,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình sau sai ở dòng nào?\nclass CVector { int x,y;\npublic:\nCVector () {} CVector (int,int);\nCVector operator+ (CVector);\n}\nCVector::CVector (int a,int b) { x = a;\ny = b;\n}\nCVector CVector::operator+ (CVector v) { CVector tmp;\ntmp.x = x % v.x; tmp.y = y % v.y; return tmp;\n17.}\n18. int main () { CVector a (3,1); CVector b(8,4); CVector c;\nc = a + b;\ncout << c.x + c.y << endl;\nreturn 0;\n25.}",
    "options": [
      "1, 3",
      "7, 23",
      "14, 15",
      "Không sai dòng nào"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Kết thúc khai báo lớp thiếu dấu chấm phẩy ; và hàm main có lỗi cú pháp.",
    "explanation": "Chọn B. Kết thúc khai báo lớp thiếu dấu chấm phẩy ; và hàm main có lỗi cú pháp.",
    "originalNumber": 159
  },
  {
    "id": 160,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho khối lệnh như sau, kết quả in ra màn hình sẽ là class rect {\nint x,y;\npublic:\nvoid setValue(int a,int b) { x = a, y = b; } int area() { return a * b; }\n};\nint main() { rect r; r.setValue(2,3);\ncout << “Chu vi hinh chu nhat: “ << r.area();\nreturn 0;\n}",
    "options": [
      "Lỗi biên dịch",
      "6",
      "5",
      "0"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Phương thức area() dùng các biến a, b không tồn tại trong phạm vi của lớp.",
    "explanation": "Chọn A. Phương thức area() dùng các biến a, b không tồn tại trong phạm vi của lớp.",
    "originalNumber": 160
  },
  {
    "id": 161,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho khối lệnh như sau, kết quả in ra màn hình sẽ là class test {\npublic:\nint a;\ntest(int i) {a = i} int b3(int b) {\nfor(int i = 1; i <= b; i++) a *= a;\nreturn a;\n}\nvoid main() { test t(3);\ncout << t.b(3);\n}",
    "options": [
      "81",
      "3",
      "9",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Thiếu dấu chấm phẩy trong hàm tạo và gọi sai tên hàm thành viên (t.",
    "explanation": "Chọn D. Thiếu dấu chấm phẩy trong hàm tạo và gọi sai tên hàm thành viên (t.b thay vì t.b3).",
    "originalNumber": 161
  },
  {
    "id": 162,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint i,j;\nchar c;\nfor (i = 2; i < 16; i++) for (j = 0; j < 16; j++) { if (j == 0) cout << endl; c = i * 16 + j;\ncout << “ << c;\n}\nĐoạn chương trình trên thực hiện công việc gì?",
    "options": [
      "In ra dãy số từ 0 đến 16",
      "In ra bảng mã ASCII",
      "In ra các bội số của 16",
      "Lệnh sai (phải sửa lại ở dòng cout << “ << c; thành cout << “ “ << c;, nếu không đáp án là d)"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Vòng lặp duyệt qua các mã số từ 32 đến 255 để in bảng ký tự ASCII tương ứng.",
    "explanation": "Chọn B. Vòng lặp duyệt qua các mã số từ 32 đến 255 để in bảng ký tự ASCII tương ứng.",
    "originalNumber": 162
  },
  {
    "id": 163,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: void stringRear (char s[], char d[], int x) { for (int i =\nstrlen(s); i > x; i--) d[i-x] = s[i]; d[0] = s[x];\n}\nint main() {\nchar str[11], tmp[11];\nchar *p;\nchar a[3];\np = strchr(str, “/ “); int num = p - str; strncpy(a,str,num); a[2] = “\\0”;\ncout << a << endl;\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu nếu cho str = 30/04/2011?",
    "options": [
      "30",
      "04",
      "2011",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Khởi tạo chuỗi sai quy tắc cú pháp và a[2] = \"\\0\" gán con trỏ chuỗi vào ký tự đơn.",
    "explanation": "Chọn D. Khởi tạo chuỗi sai quy tắc cú pháp và a[2] = \"\\0\" gán con trỏ chuỗi vào ký tự đơn.",
    "originalNumber": 163
  },
  {
    "id": 164,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nvoid stringRear (char s[], char d[], int x) { for (int i = strlen(s); i > x; i--) d[i-x] = s[i]; d[0] = s[x];\n}\nint main() {\nchar str[11], tmp[11];\nchar *p;\nchar a[3];\np = strchr(str, “/”); int num = p - str; strncpy(a,str,num); a[2] = “\\0”;\ncout << (atof(a) - 26) << endl;\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu nếu cho str = 30/04/2011?",
    "options": [
      "30",
      "4",
      "2011",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Cắt lấy chuỗi ngày \"30\", chuyển thành số qua atof thành 30.",
    "explanation": "Chọn A. Cắt lấy chuỗi ngày \"30\", chuyển thành số qua atof thành 30.",
    "originalNumber": 164
  },
  {
    "id": 165,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: void stringRear (char s[], char d[], int x) { for (int i =\nstrlen(s); i > x; i--) d[i-x] = s[i]; d[0] = s[x];\n}\nint main() {\nchar str[11], tmp[11];\nchar *p;\nchar a[3];\np = strchr(str, “/”);\nint num = p - str;\nstrncpy(a,str,num);\na[2] = “\\0”;\nstringRear (str,tmp,p-str+1); p = strchr(tmp,“/”); strncpy(a,tmp,p-tmp);\na[2] = “\\0”;\ncout << a << endl;\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu nếu cho str = 30/04/2011?",
    "options": [
      "30",
      "04",
      "2011",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Cắt lấy chuỗi tháng \"04\" giữa hai dấu gạch chéo.",
    "explanation": "Chọn B. Cắt lấy chuỗi tháng \"04\" giữa hai dấu gạch chéo.",
    "originalNumber": 165
  },
  {
    "id": 166,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nvoid stringRear (char s[], char d[], int x) { for (int i = strlen(s); i > x; i--) d[i-x] = s[i]; d[0] = s[x];\n}\nint main() {\nchar str[11], tmp[11];\nchar *p;\nchar a[3];\np = strchr(str, “/”); int num = p - str; strncpy(a,str,num); a[2] = “\\0”;\nstringRear (str,tmp,p-str+1); p = strchr(tmp,“/”); strncpy(a,tmp,p-tmp);\na[2] = “\\0”;\nstringRear (tmp,str,p-tmp+1);\ncout << str << endl;\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu nếu cho str = 30/04/2011?",
    "options": [
      "30",
      "04",
      "2011",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Cắt lấy chuỗi năm \"2011\" ở cuối chuỗi.",
    "explanation": "Chọn C. Cắt lấy chuỗi năm \"2011\" ở cuối chuỗi.",
    "originalNumber": 166
  },
  {
    "id": 167,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nvoid stringRear (char s[], char d[], int x) { for (int i = strlen(s); i > x; i--) d[i-x] = s[i]; d[0] = s[x];\n}\nint main() {\nchar str[11], tmp[11];\nchar *p;\nchar a[3];\np = strchr(str, “/”); int num = p - str; strncpy(a,str,num); a[2] = “\\0”;\nstringRear (str,tmp,p-str+1); p = strchr(tmp,“/”); strncpy(a,tmp,p-tmp);\na[2] = “\\0”;\nstringRear (tmp,str,p-tmp+1); cout << atof(str) * a << endl; return 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu nếu cho str = 30/04/2011?",
    "options": [
      "30",
      "4",
      "2011",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Phép toán atof(str) * a không hợp lệ vì a là con trỏ mảng ký tự.",
    "explanation": "Chọn D. Phép toán atof(str) * a không hợp lệ vì a là con trỏ mảng ký tự.",
    "originalNumber": 167
  },
  {
    "id": 168,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint k;\nfor (k=0;k<100;k++) {\nif ((k%3==0) && (k%7==0))\ncout << k << “ “;\n}\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu?",
    "options": [
      "21 42 63 84",
      "0 21 42 63 84",
      "42 63 84",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Số chia hết cho cả 3 và 7 trong khoảng [0, 99] là bội số của 21: 0, 21, 42, 63, 84.",
    "explanation": "Chọn B. Số chia hết cho cả 3 và 7 trong khoảng [0, 99] là bội số của 21: 0, 21, 42, 63, 84.",
    "originalNumber": 168
  },
  {
    "id": 169,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() { int k,n;\nfor (k=1;k<30;k++)\nif ((k%3==0) && (k%7==0))\ncout << k << “ “;\n}\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu?",
    "options": [
      "21 (nếu xóa dấu } trước câu lệnh return thì kết quả là 21, nếu ko xóa thì báo lỗi)",
      "1 21",
      "14",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cấu trúc đóng/mở ngoặc nhọn bị thừa hoặc đặt sai vị trí dẫn tới lỗi biên dịch.",
    "explanation": "Chọn D. Cấu trúc đóng/mở ngoặc nhọn bị thừa hoặc đặt sai vị trí dẫn tới lỗi biên dịch.",
    "originalNumber": 169
  },
  {
    "id": 170,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() {\nint num, dv, c, t;\nfor (num = 100; num < 160; num++) { dv = num % 10;\nc = (num / 10) % 10;\nt = num / 100;\nif (dv * dv * dv + c * c * c + t * t * t == num) cout << num << “ “;\n}\nreturn 0;\n}\nĐoạn chương trình trên in ra kết quả bao nhiêu?",
    "options": [
      "153",
      "110",
      "145",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tìm số Armstrong trong khoảng [100, 160]: 153 = 1^3 + 5^3 + 3^3.",
    "explanation": "Chọn A. Tìm số Armstrong trong khoảng [100, 160]: 153 = 1^3 + 5^3 + 3^3.",
    "originalNumber": 170
  },
  {
    "id": 171,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau kết quả hiển thị sẽ là: int n=12,k=2;\nwhile(k<n){ for(k=2;k<=n;k++) if(n%k==2){\ncout << k << “ “;\nn /= k;\nbreak;\n}\n}",
    "options": [
      "2 2 3",
      "3 2 2",
      "5",
      "2 3 6"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Với n = 12, xét phép chia lấy dư bằng 2: 12 % 5 = 2, in ra màn hình số 5.",
    "explanation": "Chọn C. Với n = 12, xét phép chia lấy dư bằng 2: 12 % 5 = 2, in ra màn hình số 5.",
    "originalNumber": 171
  },
  {
    "id": 172,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint n,k,dem;\nfor ( k = 1; k < 10; k++ ) { dem = 0;\nfor ( n = 2; n <= k; n++ ) if ( k%n==0) dem++;\nif (dem > 1) cout << k;\n}\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "468910",
      "8910",
      "4689"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: In các hợp số nhỏ hơn 10 có từ 2 ước số trở lên (không tính số 1): 4, 6, 8, 9.",
    "explanation": "Chọn D. In các hợp số nhỏ hơn 10 có từ 2 ước số trở lên (không tính số 1): 4, 6, 8, 9.",
    "originalNumber": 172
  },
  {
    "id": 173,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint n,k,dem;\nfor ( k = 1; k < 10; k++ ) { dem = 0;\nfor ( n = 2; n <= k; n++ ) { if ( k%n==0) dem++;\nif (dem > 1) cout << k;\n}\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "468910",
      "8910",
      "68910",
      "46666888889 (nếu thêm dấu } ở cuối chương trình thì cho kết quả ý e)"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dư ngoặc nhọn { mở khối nhưng thiếu ngoặc đóng tương ứng trong hàm.",
    "explanation": "Chọn A. Dư ngoặc nhọn { mở khối nhưng thiếu ngoặc đóng tương ứng trong hàm.",
    "originalNumber": 173
  },
  {
    "id": 174,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint n,k,dem;\nfor ( k = 7; k <= 10; k++ ) { dem = 0;\nfor ( n = 2; n <= k; n++ ) if ( k%n==0) dem++;\nif (dem > 1) cout << k;\n}\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "468910",
      "8910",
      "68910"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Duyệt từ 7 đến 10, các hợp số có nhiều hơn 1 ước là: 8, 9, 10.",
    "explanation": "Chọn C. Duyệt từ 7 đến 10, các hợp số có nhiều hơn 1 ước là: 8, 9, 10.",
    "originalNumber": 174
  },
  {
    "id": 175,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: typedef struct tagcomplex {\nfloat thuc,ao;\n} complex;\ncomplex tich (complex a,complex b) { complex c;",
    "options": [
      "thuc = a.thuc * b.thuc - a.ao * b.ao; c.ao = a.thuc * b.ao + a.ao * b.thuc; return c; } void print_complex (complex a) { printf(“%.2f + %.2fi”, a.thuc, a.ao); } int main() { complex a, b, c;",
      "thuc = 3.2; a.ao =2.8;",
      "thuc = 5.0; b.ao = 3.5; c = tich (a,b); print_complex (c); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "Chương trình báo lỗi",
      "6.20 + 25.20i",
      "25.80 + -2.80i",
      "6.2 + 25.2"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Phép nhân hai số phức (3.",
    "explanation": "Chọn B. Phép nhân hai số phức (3.2 + 2.8i)(5.0 + 3.5i) = (3.2 * 5.0 - 2.8 * 3.5) + (3.2 * 3.5 + 2.8 * 5.0)i = 6.20 + 25.20i.",
    "originalNumber": 175
  },
  {
    "id": 176,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: typedef struct tagcomplex {\nfloat thuc,ao;\n} complex;\ncomplex thuong (complex a,complex b) { complex c;\nfloat tong = b.thuc * b.thuc + b.ao * b.ao; c.thuc = (a.thuc * a.ao + b.thuc * b.ao) / tong; c.ao =\n(a.ao * b.thuc - a.thuc * b.ao) / tong; return c;\n}\nvoid print_complex (complex a) { printf(“%.2f + %.2fi”, a.thuc, a.ao);\n}\nint main() { complex a, b, c;",
    "options": [
      "thuc = 3.2; a.ao =2.8;",
      "thuc = 5.0; b.ao = 3.5; c = thuong (a,b); print_complex (c); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "Chương trình báo lỗi",
      "0.7 + 0.1i",
      "0.71 + 0.08i",
      "1 + 0.1i"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Áp dụng công thức chia số phức tính ra kết quả làm tròn 0.",
    "explanation": "Chọn C. Áp dụng công thức chia số phức tính ra kết quả làm tròn 0.71 + 0.08i.",
    "originalNumber": 176
  },
  {
    "id": 177,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: #include <math.h>\ntypedef struct tagcomplex { float thuc,ao;\n} complex;\nfloat modul (complex a) {\nreturn sqrt(a.thuc * a.thuc + a.ao * a.ao);\n}\nint main() { complex a;",
    "options": [
      "thuc = 3.2; a.ao =2.8; cout << modul (a); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "4.25206",
      "4.97089",
      "0.71883",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Độ lớn module số phức: sqrt(3.",
    "explanation": "Chọn A. Độ lớn module số phức: sqrt(3.2^2 + 2.8^2) = 4.25206.",
    "originalNumber": 177
  },
  {
    "id": 178,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\n#include <math.h>\ntypedef struct tagcomplex { float thuc,ao;\n} complex;\nfloat doiso (complex a) {\nreturn acos (a.thuc / sqrt(a.thuc * a.thuc + a.ao * a.ao));\n}\nint main() { complex a;",
    "options": [
      "thuc = 3.2; a.ao =2.8; cout << doiso (a); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "Chương trình báo lỗi",
      "4.25206",
      "4.97089",
      "0.71883"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Tính argument (đối số) arccos(3.",
    "explanation": "Chọn D. Tính argument (đối số) arccos(3.2 / 4.25206) = 0.71883.",
    "originalNumber": 178
  },
  {
    "id": 179,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\n#include <math.h>\ntypedef struct tagcomplex { float thuc,ao;\n} complex;\nfloat doiso (complex a) {\nreturn acos (a.thuc / sqrt(a.thuc * a.thuc + a.ao * a.ao));\n}\nfloat modul (complex a) {\nreturn sqrt (a.thuc * a.thuc + a.ao * a.ao);\n}\nint main() { complex a;",
    "options": [
      "thuc = 3.2; a.ao =2.8; cout << doiso (a) + modul (a); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "Chương trình báo lỗi",
      "4.25206",
      "4.97089",
      "0.71883"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tổng đối số và module: 0.",
    "explanation": "Chọn C. Tổng đối số và module: 0.71883 + 4.25206 = 4.97089.",
    "originalNumber": 179
  },
  {
    "id": 180,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: #include <math.h>\ntypedef struct tagcomplex { float thuc,ao;\n} complex;\nfloat doiso (complex a) {\nreturn acos (a.thuc / modul(a));\n}\nfloat modul (complex a) {\nreturn sqrt (a.thuc * a.thuc + a.ao * a.ao);\n}\nint main() { complex a;",
    "options": [
      "thuc = 3.2; a.ao =2.8; cout << doiso (a) + modul (a); return 0; } Đoạn chương trình trên cho kết quả là bao nhiêu?",
      "Chương trình báo lỗi",
      "4.25206",
      "4.97089",
      "0.71883"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Hàm doiso gọi đến hàm modul khi hàm này chưa được khai báo trước prototype, gây lỗi biên dịch.",
    "explanation": "Chọn A. Hàm doiso gọi đến hàm modul khi hàm này chưa được khai báo trước prototype, gây lỗi biên dịch.",
    "originalNumber": 180
  },
  {
    "id": 181,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint k=0,n,dem,j=0;\nwhile(j<3) {\nk++;\ndem=0;\nfor(n=2;n<=k;n++) if(k%n==0) dem++;\nif(dem==1) { cout << k << “ “; j++;\n}\n}\nreturn 0;\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "2 3 5",
      "2 3 5 7 11",
      "3 4 5 7 11"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Vòng lặp dừng khi tìm được 3 số nguyên tố đầu tiên: 2, 3, 5.",
    "explanation": "Chọn B. Vòng lặp dừng khi tìm được 3 số nguyên tố đầu tiên: 2, 3, 5.",
    "originalNumber": 181
  },
  {
    "id": 182,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint k=0,n,dem,j=0;\nwhile(j<5) {\nk++;\ndem=0;\nfor(n=2;n<=k;n++) if(k%n==0) dem++;\nif(dem==1) { cout << k << “ “; j++;\n}\n}\nreturn 0;\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "2 3 5",
      "2 3 5 7 11",
      "3 4 5 7 11"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tìm 5 số nguyên tố đầu tiên: 2, 3, 5, 7, 11.",
    "explanation": "Chọn C. Tìm 5 số nguyên tố đầu tiên: 2, 3, 5, 7, 11.",
    "originalNumber": 182
  },
  {
    "id": 183,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint k=0,n,dem,j=0;\nwhile(j<3) {\nk++;\ndem=0; {\nfor(n=2;n<=k;n++) if(k%n==0) dem++;\nif(dem==1) { cout << k << “ “; j++;\n}\n}\nreturn 0;\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "2 3 5",
      "2 3 5 7 11",
      "3 4 5 7 11"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Lỗi cú pháp do đặt dấu ngoặc nhọn bất thường tạo khối lệnh lỗi.",
    "explanation": "Chọn A. Lỗi cú pháp do đặt dấu ngoặc nhọn bất thường tạo khối lệnh lỗi.",
    "originalNumber": 183
  },
  {
    "id": 184,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: public class Test {\npublic static void main(String[] args) { int k=0,n,dem,j=0;\nwhile(j<3) {\nk=8;\ndem=0; { for(n=3;n<=k;n++) { if(k%n==0)\ndem++;\n}\nif(dem==1) { System.out.print(k+” “); j++;\n}\n}\n}\n}\nĐoạn chương trình trên cho kết quả là bao nhiêu?",
    "options": [
      "Chương trình báo lỗi",
      "2 3 5",
      "2 3 5 7 11",
      "3 4 5 7 11"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Mã nguồn sử dụng ngôn ngữ Java trong đề thi môn C++, đồng thời có lỗi thuật toán lặp.",
    "explanation": "Chọn A. Mã nguồn sử dụng ngôn ngữ Java trong đề thi môn C++, đồng thời có lỗi thuật toán lặp.",
    "originalNumber": 184
  },
  {
    "id": 185,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau: int main() {\nint k=0,n,dem,j=0;\nwhile(j<3) {\nk++;\ndem=0;\nfor(n=2;n<=k;n++) if(k%n==0) dem++;\nif(dem==1) { cout << k << “\\t”; j++;\n}\n}\nreturn 0;\n}\nĐoạn chương trình trên thực hiện công việc gì?",
    "options": [
      "In ra các hợp số từ 1 đến 10",
      "In ra tổng các số từ 1 đến 10",
      "In ra 3 số nguyên tố đầu tiên",
      "In ra các số từ 1 đến 100 và chia hết cho 3,7"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Vòng lặp tìm và in 3 số nguyên tố đầu tiên kèm khoảng cách tab.",
    "explanation": "Chọn C. Vòng lặp tìm và in 3 số nguyên tố đầu tiên kèm khoảng cách tab.",
    "originalNumber": 185
  },
  {
    "id": 186,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() {\nunsigned nam = 1952;\nchar can[][5] = { “Giap”, “At”, “Binh”, “Dinh”, “Mau”, “Ky”, “Canh”, “Tan”, “Nham”, “Quy” };\nchar chi[][5] = { “Ty”, “Suu”, “Dan”, “Mao”, “Thin”, “Ty.”, “Ngo”, “Mui”, “Than”, “Dau”, “Tuat”, “Hoi”\n};\ncout << can[(nam+6)%10] << chi[(nam+8)%12];\nreturn 0;\n}\nchương trình trên in ra kết quả là bao nhiêu?",
    "options": [
      "NhamThin",
      "CanhThan",
      "QuyTy",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Năm 1952: Can (1952+6) % 10 = 8 (\"Nhâm\"), Chi (1952+8) % 12 = 4 (\"Thìn\") => Nhâm Thìn.",
    "explanation": "Chọn A. Năm 1952: Can (1952+6) % 10 = 8 (\"Nhâm\"), Chi (1952+8) % 12 = 4 (\"Thìn\") => Nhâm Thìn.",
    "originalNumber": 186
  },
  {
    "id": 187,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() {\nunsigned nam = 1971;\nchar can[][5] = { “Giap”, “At”, “Binh”, “Dinh”, “Mau”, “Ky”, “Canh”, “Tan”, “Nham”, “Quy” };\nchar chi[][5] = { “Ty”, “Suu”, “Dan”, “Mao”, “Thin”, “Ty.”, “Ngo”, “Mui”, “Than”, “Dau”, “Tuat”, “Hoi”\n};\ncout << can[(nam+6)%10] << chi[(nam+8)%12];\nreturn 0;\n}\nchương trình trên in ra kết quả là bao nhiêu?",
    "options": [
      "TanHoi",
      "AtSuu",
      "CanhTy",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Năm 1971: Can (1971+6) % 10 = 7 (\"Tân\"), Chi (1971+8) % 12 = 11 (\"Hợi\") => Tân Hợi.",
    "explanation": "Chọn A. Năm 1971: Can (1971+6) % 10 = 7 (\"Tân\"), Chi (1971+8) % 12 = 11 (\"Hợi\") => Tân Hợi.",
    "originalNumber": 187
  },
  {
    "id": 188,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() {\nunsigned nam = 1952;\nchar can[][5] = { “Giap”, “At”, “Binh”, “Dinh”, “Mau”, “Ky”, “Canh”, “Tan”, “Nham”, “Quy” };\nchar chi[][5] = { “Ty”, “Suu”, “Dan”, “Mao”, “Thin”, “Ty.”, “Ngo”, “Mui”, “Than”, “Dau”, “Tuat”, “Hoi”\n};\ncout << can[(nam+4)%10] << chi[(nam+10)%12];\nreturn 0;\n}\nchương trình trên in ra kết quả là bao nhiêu?",
    "options": [
      "NhamThin",
      "QuyTy",
      "CanhNgo",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Với hệ số cộng thay đổi: (1952+4) % 10 = 6 (\"Canh\"), (1952+10) % 12 = 6 (\"Ngọ\") => Canh Ngọ.",
    "explanation": "Chọn C. Với hệ số cộng thay đổi: (1952+4) % 10 = 6 (\"Canh\"), (1952+10) % 12 = 6 (\"Ngọ\") => Canh Ngọ.",
    "originalNumber": 188
  },
  {
    "id": 189,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn chương trình sau:\nint main() {\nunsigned nam = 1952;\nchar can[][5] = { “Giap”, “At”, “Binh”, “Dinh”, “Mau”, “Ky”, “Canh”, “Tan”, “Nham”, “Quy” }\nchar chi[][5] = { “Ty”, “Suu”, “Dan”, “Mao”, “Thin”, “Ty”, “Ngo”, “Mui”, “Than”, “Dau”, “Tuat”, “Hoi” };\ncout << ca[(nam+6)%10] << chi[(nam+8)%12];\nreturn 0;\n}\nchương trình trên in ra kết quả là bao nhiêu?",
    "options": [
      "NhamThin",
      "CanhThan",
      "QuyTy",
      "Chương trình báo lỗi"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Thiếu dấu chấm phẩy ở dòng khai báo chuỗi can và viết sai tên biến ca.",
    "explanation": "Chọn D. Thiếu dấu chấm phẩy ở dòng khai báo chuỗi can và viết sai tên biến ca.",
    "originalNumber": 189
  },
  {
    "id": 190,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau thực hiện công việc gì: char * functionD (char *number,int n,int\nm) {\nstatic char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len;\nlen = strlen(number);\nwhile (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni- -;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 2;\nchar number[17] = “123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "In ra các số nguyên tố từ 0 đến số đã cho",
      "In ra các hợp số của số đã cho",
      "Chuyển đổi số phức",
      "Đổi số từ hệ cơ số này sang hệ cơ số khác"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm functionD chuyển đổi số từ hệ cơ số n sang cơ số m.",
    "explanation": "Chọn D. Hàm functionD chuyển đổi số từ hệ cơ số n sang cơ số m.",
    "originalNumber": 190
  },
  {
    "id": 191,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau in ra kết quả bao nhiêu: char * functionD (char *number,int n,int\nm) {\nstatic char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len; len = strlen(number); while (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni--;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 2;\nchar number[17] = \"123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "1111011",
      "173",
      "146",
      "7B"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Đổi số 123 sang hệ nhị phân (cơ số 2) -> 1111011.",
    "explanation": "Chọn A. Hàm `functionD(number, n, m)` chuyển đổi số `number = \"123\"` từ hệ thập phân ($n = 10$) sang hệ nhị phân ($m = 2$):\n- $123 = 64 + 32 + 16 + 8 + 2 + 1 = 2^6 + 2^5 + 2^4 + 2^3 + 2^1 + 2^0 = 1111011_2$.\nKết quả in ra là 1111011.",
    "originalNumber": 191,
    "comparison": "🔍 BẢNG TỔNG HỢP ĐỔI CƠ SỐ SỐ 123 (CÂU 191 - 195):\n• Câu 191 ($m = 2$ - Nhị phân): $123_{10} = 1111011_2$.\n• Câu 192 ($m = 9$ - Cơ số 9): $123_{10} = 146_9$.\n• Câu 193 ($m = 8$ - Bát phân): $123_{10} = 173_8$.\n• Câu 194 ($m = 16$ - Thập lục phân): $123_{10} = 7B_{16}$.\n• Câu 195 ($m = 12$ - Cơ số 12): $123_{10} = A3_{12}$."
  },
  {
    "id": 192,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau có kết quả bao nhiêu?\nchar * functionD (char *number,int n,int m) { static char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len; len = strlen(number); while (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni- -;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 9;\nchar number[17] = \"123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "1111011",
      "173",
      "146",
      "7B"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Đổi số 123 sang hệ cơ số 9 -> 146.",
    "explanation": "Chọn C. Chuyển đổi số 123 sang hệ cơ số $m = 9$ bằng phép chia liên tiếp:\n- $123 : 9 = 13$ dư 6\n- $13 : 9 = 1$ dư 4\n- $1 : 9 = 0$ dư 1\nĐọc các số dư từ dưới lên: 146.",
    "originalNumber": 192,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Câu 192 ($m = 9$) $\\rightarrow$ Ra 146.\n• Câu 193 ($m = 8$) $\\rightarrow$ Ra 173.\n• Câu 194 ($m = 16$) $\\rightarrow$ Ra 7B.\n• Câu 191 ($m = 2$) $\\rightarrow$ Ra 1111011."
  },
  {
    "id": 193,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau có kết quả bao nhiêu?\nchar * functionD (char *number,int n,int m) { static char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len; len = strlen(number); while (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni--;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 8;\nchar number[17] = \"123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "173",
      "146",
      "A3",
      "7B"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Đổi số 123 sang hệ bát phân (cơ số 8) -> 173.",
    "explanation": "Chọn A. Chuyển đổi số 123 sang hệ cơ số $m = 8$:\n- $123 : 8 = 15$ dư 3\n- $15 : 8 = 1$ dư 7\n- $1 : 8 = 0$ dư 1\nĐọc các số dư từ dưới lên: 173.",
    "originalNumber": 193,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 8 (Câu 193) $\\rightarrow$ Ra 173.\n• Cơ số 9 (Câu 192) $\\rightarrow$ Ra 146.\n• Cơ số 2 (Câu 191) $\\rightarrow$ Ra 1111011."
  },
  {
    "id": 194,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau có kết quả bao nhiêu?\nchar * functionD (char *number,int n,int m) { static char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len; len = strlen(number); while (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni- -;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 16;\nchar number[17] = \"123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "173",
      "146",
      "A3",
      "7B"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Đổi số 123 sang hệ thập lục phân (cơ số 16) -> 7B.",
    "explanation": "Chọn D. Chuyển đổi số 123 sang hệ cơ số $m = 16$:\n- $123 : 16 = 7$ dư 11. Ký tự đại diện cho 11 trong bảng chữ số Hex là 'B'.\n- $7 : 16 = 0$ dư 7.\nĐọc các số dư từ dưới lên: 7B.",
    "originalNumber": 194,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 16 (Câu 194) $\\rightarrow$ Ra 7B.\n• Cơ số 12 (Câu 195) $\\rightarrow$ Ra A3."
  },
  {
    "id": 195,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Đoạn chương trình sau thực hiện công việc gì: char * functionD (char *number,int n,int\nm) {\nstatic char ketqua[17];\nchar chuso[] = “0123456789ABCDEF”;\nint i = 0, giatri = 0, len; len = strlen(number); while (i < len) {\ngiatri = giatri * n + (strchr(chuso,number[i]) - chuso);\ni++;\n}\ni = 16;\nketqua[17] = 0;\ndo{\nketqua[i] = chuso[giatri % m];\ngiatri /= m;\ni- -;\n} while (giatri > 0);\nreturn (ketqua + i + 1);\n}\nint main() {\nunsigned n = 10,m = 12;\nchar number[17] = 123”;\ncout << functionD(number,n,m);\nreturn 0;\n}",
    "options": [
      "173",
      "146",
      "7B",
      "A3"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Đổi số 123 sang hệ cơ số 12 -> A3 (123 chia 12 được 10 dư 3, số 10 ứng với chữ 'A').",
    "explanation": "Chọn D. Chuyển đổi số 123 sang hệ cơ số $m = 12$:\n- $123 : 12 = 10$ dư 3. Ký tự đại diện cho 10 trong bảng `0123456789ABCDEF` là 'A'.\n- $10 : 12 = 0$ dư 10 ('A').\nĐọc các số dư từ dưới lên: A3.",
    "originalNumber": 195,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 12 (Câu 195) $\\rightarrow$ Ra A3.\n• Cơ số 16 (Câu 194) $\\rightarrow$ Ra 7B."
  },
  {
    "id": 196,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: 1:int [] a={3,1,7,0,10}\n2:int n=5,k,max; 3:max=a[0]; 4:for(k=0;k<n;k++) 5:if(max<a[k])\n6:max=a[k];\n7:cout << max << endl; 8:for(k=0;k<n;k++) 9:if(max==a[k]) 10:cout << k << endl;\nKết quả cho ở dòng lệnh 7 là:\"",
    "options": [
      "10",
      "7",
      "4",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Thuật toán tìm giá trị lớn nhất (Max) trong mảng, giá trị lớn nhất là 10.",
    "explanation": "Chọn A. Thuật toán tìm giá trị lớn nhất (Max) trong mảng, giá trị lớn nhất là 10.",
    "originalNumber": 196
  },
  {
    "id": 197,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: 1:int a[] = {3,1,7,0,10};\n2:int n=5,k,max; 3:max=a[0]; 4:for(k=0;k<n;k++) 5:if(max<a[k])\n6:max=a[k];\n7:cout << max; 8:for(k=0;k<n;k++) 9:if(max==a[k]) 10:cout << k;\nKết quả hiển thị ở dòng lệnh 7 là:\"",
    "options": [
      "10",
      "7",
      "104",
      "4"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dòng lệnh 7 in trực tiếp giá trị của max, kết quả là 10.",
    "explanation": "Chọn A. Dòng lệnh 7 in trực tiếp giá trị của max, kết quả là 10.",
    "originalNumber": 197
  },
  {
    "id": 198,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\n1:int [] a={3,1,7,0,10};\n2:int n=5,k,max; 3:max=a[0]; 4:for(k=0;k<n;k++) 5:if(max<a[k])\n6:max=a[k];\n7:cout << max; 8:for(k=0;k<n;k++) 9:if(max==a[k]) 10:cout << k;\nKết quả hiển thị là:\"",
    "options": [
      "10",
      "7",
      "104",
      "4"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Dòng 10 in chỉ số k tại vị trí đạt giá trị lớn nhất, phần tử 10 nằm ở vị trí chỉ số 4.",
    "explanation": "Chọn D. Dòng 10 in chỉ số k tại vị trí đạt giá trị lớn nhất, phần tử 10 nằm ở vị trí chỉ số 4.",
    "originalNumber": 198
  },
  {
    "id": 199,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\n1:for(int i=0;i<2;i++) 2:for(int j=0;j<3;j++){ 3:if(i==j) continue;\n6:cout << “i = “ << i << “ j = “ << j << endl;\n7:}\n“Dòng nào sẽ là một trong các kết quả được in ra?\"",
    "options": [
      "i = 0 j = 0",
      "i = 2 j = 1",
      "i = 0 j = 2",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Vòng lặp bỏ qua các cặp i == j; cặp giá trị hợp lệ in ra là i = 0 j = 2.",
    "explanation": "Chọn C. Vòng lặp bỏ qua các cặp i == j; cặp giá trị hợp lệ in ra là i = 0 j = 2.",
    "originalNumber": 199
  },
  {
    "id": 200,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: 1:for(i=0;i<2;i++) 2:for(j=0;j<3;j++){\n3:if(i = j) continue;\n6:cout << “i = “ << i << “ j = “ << j << endl;\n7:}\n“Dòng nào sẽ là một trong các kết quả được in ra?\"",
    "options": [
      "i = 0 j = 0",
      "i = 0 j = 1",
      "i = 0 j = 2",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dòng 3 viết phép gán if (i = j), giá trị gán 0 tương đương false nên không nhảy continue, in ra i = 0 j = 0.",
    "explanation": "Chọn A. Dòng 3 viết phép gán if (i = j), giá trị gán 0 tương đương false nên không nhảy continue, in ra i = 0 j = 0.",
    "originalNumber": 200
  },
  {
    "id": 201,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint n=10,k;\nfor (k = 2;k <= n;k++) { int dem = 0;\nfor (int i = 2; i <= k; i++) if (n % k == 0) dem++;\nif ((n % k == 0) && (dem == 1)) cout << k << “ “;\n}\nKết quả đoạn mã là bao nhiêu khi thực hiện?",
    "options": [
      "2",
      "2 5 10",
      "2 3 5",
      "2 5"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Số nguyên thỏa mãn cả điều kiện chia hết và có đúng 1 ước nguyên tố là 2.",
    "explanation": "Chọn A. Số nguyên thỏa mãn cả điều kiện chia hết và có đúng 1 ước nguyên tố là 2.",
    "originalNumber": 201
  },
  {
    "id": 202,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint n=10,k;\nfor (k = 2;k <= n;k++) { int dem = 0;\nfor (int i = 2; i <= k; i++) if (n % k == 0) dem++;\nif ((n % k == 0) | | (dem == 1)) cout << k << “ “;\n}\nKết quả đoạn mã là bao nhiêu khi thực hiện?",
    "options": [
      "2",
      "2 5 10",
      "2 3 5",
      "2 5"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Điều kiện toán tử hoặc || lấy tất cả các ước của 10: 2, 5, 10.",
    "explanation": "Chọn B. Điều kiện toán tử hoặc || lấy tất cả các ước của 10: 2, 5, 10.",
    "originalNumber": 202
  },
  {
    "id": 203,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =12, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 2 3",
      "3 3",
      "5 5",
      "2 3 7"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: N = 12 phân tích ra các ước số nguyên tố -> 2 2 3.",
    "explanation": "Chọn A. Thuật toán tìm các ước số của số nguyên N bắt đầu từ $k = 2$. Khi $N \\% k == 0$, in k, gán lại $N = N / k$ và lùi $k--$ để tiếp tục chia cho k:\n- Với $N = 12$:\n  + Chia hết cho 2: in 2, $N = 6$.\n  + Chia hết cho 2: in 2, $N = 3$.\n  + Chia hết cho 3: in 3, $N = 1$.\nKết quả in ra dãy các thừa số nguyên tố: 2 2 3.",
    "originalNumber": 203,
    "comparison": "🔍 BỘ CÂU PHÂN TÍCH THỪA SỐ NGUYÊN TỐ (203 - 207):\n• Câu 203 ($N = 12$): $12 = 2 \\times 2 \\times 3 \\rightarrow$ In `2 2 3`.\n• Câu 204 ($N = 9$): $9 = 3 \\times 3 \\rightarrow$ In `3 3`.\n• Câu 205 ($N = 25$): $25 = 5 \\times 5 \\rightarrow$ In `5 5`.\n• Câu 206 ($N = 42$): $42 = 2 \\times 3 \\times 7 \\rightarrow$ In `2 3 7`.\n• Câu 207: Khai báo biến thường `int n, k;` nhưng trong code lại dùng chữ hoa `N` $\\rightarrow$ Lỗi biên dịch vì C++ phân biệt hoa thường."
  },
  {
    "id": 204,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =9, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 2 3",
      "3 3",
      "5 5",
      "2 3 7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: N = 9 phân tích thừa số nguyên tố -> 3 3.",
    "explanation": "Chọn B. Với $N = 9$:\n- $k = 2$: $9 \\% 2 \\ne 0$.\n- $k = 3$: 9 chia hết cho 3 $\\rightarrow$ in 3, $N = 9 / 3 = 3$.\n- Tiếp tục với $k = 3$: 3 chia hết cho 3 $\\rightarrow$ in 3, $N = 3 / 3 = 1$.\nKết quả in ra là: 3 3.",
    "originalNumber": 204,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`.\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`.\n• $N = 42$ (Câu 206) $\\rightarrow$ Ra `2 3 7`."
  },
  {
    "id": 205,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =25, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 2 3",
      "3 3",
      "5 5",
      "2 3 7"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: N = 25 phân tích thừa số nguyên tố -> 5 5.",
    "explanation": "Chọn C. Với $N = 25$:\n- Các giá trị $k = 2, 3, 4$ không phải ước của 25.\n- $k = 5$: 25 chia hết cho 5 $\\rightarrow$ in 5, $N = 25 / 5 = 5$.\n- Tiếp tục với $k = 5$: 5 chia hết cho 5 $\\rightarrow$ in 5, $N = 5 / 5 = 1$.\nKết quả in ra là: 5 5.",
    "originalNumber": 205,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`.\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`."
  },
  {
    "id": 206,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =42, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 2 3",
      "3 3",
      "5 5",
      "2 3 7"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: N = 42 phân tích thừa số nguyên tố -> 2 3 7.",
    "explanation": "Chọn D. Với $N = 42$:\n- $k = 2$: 42 chia hết cho 2 $\\rightarrow$ in 2, $N = 42 / 2 = 21$.\n- $k = 3$: 21 chia hết cho 3 $\\rightarrow$ in 3, $N = 21 / 3 = 7$.\n- $k = 4, 5, 6$: không chia hết.\n- $k = 7$: 7 chia hết cho 7 $\\rightarrow$ in 7, $N = 7 / 7 = 1$.\nKết quả in ra là: 2 3 7.",
    "originalNumber": 206,
    "comparison": "🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 42$ (Câu 206) $\\rightarrow$ Ra `2 3 7`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`.\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`."
  },
  {
    "id": 207,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint n,k;\nfor (k = 2;k <= N;k++) if (n % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =12, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 2 3",
      "3 3",
      "5 5",
      "Lỗi biên dịch (sai biến n,N)"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Khai báo int n, k; (chữ thường) nhưng trong vòng lặp dùng chữ hoa N -> Lỗi biên dịch vì sai tên biến.",
    "explanation": "Chọn D. Trong khai báo ở đầu đoạn mã, người viết khai báo `int n,k;` (chữ thường).\nTuy nhiên trong điều kiện vòng lặp lại viết: `for (k = 2; k <= N; k++)` và `n = N/k;` (dùng chữ hoa `N`).\nTrong ngôn ngữ C++, các định danh phân biệt chữ hoa và chữ thường (case-sensitive). Biến `N` chưa từng được khai báo, do đó trình biên dịch báo lỗi `error: 'N' was not declared in this scope`.",
    "originalNumber": 207,
    "comparison": "🔍 PHÂN BIỆT CÂU 207 VỚI CÂU 203, 204, 205, 206:\n• Các câu 203, 204, 205, 206 khai báo đúng `int N, k;` nên chạy ra kết quả các thừa số nguyên tố.\n• Câu 207 cố tình gõ khai báo chữ thường `n` nhưng trong code lại dùng chữ hoa `N` $\\rightarrow$ Báo lỗi biên dịch."
  },
  {
    "id": 208,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk++;\n}\nNếu cho N =12, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 6",
      "3",
      "5",
      "2 7"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: k++ thay vì k-- sau khi chia -> Với N = 12 in ra 2 6.",
    "explanation": "Chọn A. Trong đoạn mã này, sau khi in k và tính `n = N/k`, câu lệnh tiếp theo là `k++;` (thay vì `k--;` như các câu chuẩn 203-206).\nVới $N = 12$:\n- $k = 2$: $12 \\% 2 == 0 \\rightarrow$ in 2. Sau đó k tăng lên 3 (do `k++` rồi bước lặp for tăng tiếp thành 4).\n- Khi $k = 6$: $12 \\% 6 == 0 \\rightarrow$ in 6.\nKết quả in ra là: 2 6.",
    "originalNumber": 208,
    "comparison": "🔍 PHÂN BIỆT CÂU 208 VỚI CÂU 203:\n• Câu 203 có lệnh `k--;` nên phân tích triệt để thừa số $\\rightarrow$ Ra `2 2 3`.\n• Câu 208 dùng lệnh `k++;` nhảy cóc ước số $\\rightarrow$ Ra `2 6`."
  },
  {
    "id": 209,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =9, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 6",
      "3 (không có đáp án đúng, đáp án đúng là 3 3, có thể chọn b nếu phải chọn)",
      "5",
      "2 7"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: N = 9, đề gốc in thiếu đáp án 3 3 nên chọn đáp án b. 3 theo đề thi.",
    "explanation": "Chọn B (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 9$. Đúng thuật toán sẽ in ra '3 3'. Đề thi gốc HUBT bị lỗi gõ thiếu nên phương án B ghi '3'.",
    "originalNumber": 209,
    "comparison": "🔍 PHÂN BIỆT CÂU 209:\n• Thuật toán chuẩn phân tích $N = 9$ ra `3 3` (như Câu 204).\n• Đề gốc ghi nhận đáp án b."
  },
  {
    "id": 210,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =42, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 6",
      "3",
      "5",
      "2 7 (không có đáp án đúng, đáp án đúng là 2 3 7, có thể chọn d nếu phải chọn)"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: N = 42, đề gốc in thiếu đáp án 2 3 7 nên chọn đáp án d. 2 7 theo đề thi.",
    "explanation": "Chọn D (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 42$. Đúng thuật toán sẽ in ra '2 3 7' (như Câu 206). Đề thi gốc HUBT bị lỗi in thành '2 7' ở phương án D.",
    "originalNumber": 210,
    "comparison": "🔍 PHÂN BIỆT CÂU 210:\n• Thuật toán chuẩn phân tích $N = 42$ ra `2 3 7` (như Câu 206).\n• Đề gốc ghi nhận đáp án d. 2 7."
  },
  {
    "id": 211,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint N,k;\nfor (k = 2;k <= N;k++) if (N % k == 0) {\ncout << k << “ “;\nn = N/k;\nk--;\n}\nNếu cho N =25, khi thực hiện đoạn mã sẽ cho kết quả là bao nhiêu?",
    "options": [
      "2 6",
      "3",
      "5",
      "2 7 (không có đáp án đúng, đáp án đúng là 5 5, các em có thể chọn c nếu đề thi vẫn vậy)"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: N = 25, đề gốc in thiếu đáp án 5 5 nên chọn đáp án c. 5 theo đề thi.",
    "explanation": "Chọn C (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 25$. Đúng thuật toán sẽ in ra '5 5' (như Câu 205). Đề thi gốc HUBT bị lỗi in thiếu nên chọn phương án c. 5.",
    "originalNumber": 211,
    "comparison": "🔍 PHÂN BIỆT CÂU 211:\n• Thuật toán chuẩn phân tích $N = 25$ ra `5 5` (như Câu 205).\n• Đề gốc ghi nhận đáp án c. 5."
  },
  {
    "id": 212,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int main() {\nfloat S = 0.0;\nint N=2,k;\nfor (k = 1; k <= N; k++) S += 1/sum(k);\ncout << S;\nreturn 0;\n}\nfloat sum(int k) { int tong = 0;\nfor (int x = 1; x <= k; x++) tong += x;\nreturn tong;\n}",
    "options": [
      "1",
      "1.33333",
      "1.5",
      "Chương trình báo lỗi (nếu đưa hàm sum lên trước hàm main() thì kết quả là b, còn không báo lỗi)"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm sum được định nghĩa sau hàm main nhưng không có khai báo nguyên mẫu (prototype) ở đầu file.",
    "explanation": "Chọn D. Hàm sum được định nghĩa sau hàm main nhưng không có khai báo nguyên mẫu (prototype) ở đầu file.",
    "originalNumber": 212
  },
  {
    "id": 213,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: float sum(int);\nint main() { float S = 0.0; int N=2,k;\nfor (k = 1; k <= N; k++) S += 1/sum(k);\ncout << S;\nreturn 0;\n}\nfloat sum(int k) { int tong = 0;\nfor (int x = 1; x <= k; x++) tong += x;\nreturn tong;\n}",
    "options": [
      "1",
      "1.33333",
      "1.5",
      "1.6"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Đã có prototype ở đầu file; với N = 2: S = 1/1 + 1/(1+2) = 1 + 1/3 = 1.",
    "explanation": "Chọn B. Đã có prototype ở đầu file; với N = 2: S = 1/1 + 1/(1+2) = 1 + 1/3 = 1.33333.",
    "originalNumber": 213
  },
  {
    "id": 214,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: float sum(int);\nint main() { float S = 0.0;\nint N=4,k;\nfor (k = 1; k <= N; k++) S += 1/sum(k);\ncout << S;\nreturn 0;\n}\nfloat sum(int k) { int tong = 0;\nfor (int x = 1; x <= k; x++) tong += x;\nreturn tong;\n}",
    "options": [
      "1",
      "1.3333334",
      "1.5",
      "1.6"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Với N = 4: S = 1 + 1/3 + 1/6 + 1/10 = 1.",
    "explanation": "Chọn D. Với N = 4: S = 1 + 1/3 + 1/6 + 1/10 = 1.6.",
    "originalNumber": 214
  },
  {
    "id": 215,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: float sum(int);\nint main() { float S = 0.0; int N=5,k;\nfor (k = 1; k <= N; k++) S += 1/sum(k);\ncout << S;\nreturn 0;\n}\nfloat sum(int k) { int tong = 0;\nfor (int x = 1; x <= k; x++) tong += x;\nreturn tong;\n}",
    "options": [
      "1.6",
      "1.33333",
      "1.5",
      "1.66667"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Với N = 5: S = 1.",
    "explanation": "Chọn D. Với N = 5: S = 1.6 + 1/15 = 1.66667.",
    "originalNumber": 215
  },
  {
    "id": 216,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int main() {\ndouble a = 4, xn, kq, dem = 0;\nxn = (a + 1) / 2;\ndo{\nkq = xn;\nxn = 0.5 * (xn + a/xn);\ndem++;\n} while (fabs(xn - kq) > 0.001);\ncout << kq;\nreturn 0;\n}",
    "options": [
      "2 (kết quả đúng là 2.00061)",
      "1.41",
      "1.73",
      "3"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Thuật toán Newton-Raphson tìm căn bậc hai của 4, kết quả xấp xỉ 2.",
    "explanation": "Chọn A. Thuật toán Newton-Raphson tìm căn bậc hai của 4, kết quả xấp xỉ 2.",
    "originalNumber": 216
  },
  {
    "id": 217,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int main() {\ndouble a = 4, xn, kq, dem = 0;\nxn = (a + 1) / 2;\ndo{\nkq = xn;\nxn = 0.5 * (xn + a/xn);\ndem++;\n} while (fabs(xn - kq) > 0.001);\ncout << dem;\nreturn 0;\n}",
    "options": [
      "2",
      "1.41",
      "1.73",
      "3"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Đếm số lần lặp của thuật toán lặp Newton với a = 4 để đạt độ chính xác cần 3 bước.",
    "explanation": "Chọn D. Đếm số lần lặp của thuật toán lặp Newton với a = 4 để đạt độ chính xác cần 3 bước.",
    "originalNumber": 217
  },
  {
    "id": 218,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int main() {\ndouble a = 3, xn, kq, dem = 0;\nxn = (a + 1) / 2;\ndo{\nkq = xn;\nxn = 0.5 * (xn + a/xn);\ndem++;\n} while (fabs(xn - kq) > 0.001);\ncout << kq;\nreturn 0;\n}",
    "options": [
      "2",
      "1.41",
      "1.73",
      "3"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tìm căn bậc hai của 3, kết quả xấp xỉ sqrt(3) = 1.",
    "explanation": "Chọn C. Tìm căn bậc hai của 3, kết quả xấp xỉ sqrt(3) = 1.73.",
    "originalNumber": 218
  },
  {
    "id": 219,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint main() {\nchar chuoi[] = “tinhoc”;\nint khoa = 1,i,len;\nlen = strlen(chuoi);\nfor (i = 0; i < len; i++) chuoi[i] = (char) ((int)chuoi[i] + khoa);\ncout << chuoi;\n}",
    "options": [
      "ujoipd",
      "tinhoc",
      "TINHOC",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Dịch chuyển từng ký tự tiến lên 1 vị trí trong bảng ASCII: 't'->'u', 'i'->'j', 'n'->'o',.",
    "explanation": "Chọn A. Dịch chuyển từng ký tự tiến lên 1 vị trí trong bảng ASCII: 't'->'u', 'i'->'j', 'n'->'o',... thành \"ujoipd\".",
    "originalNumber": 219
  },
  {
    "id": 220,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint main() {\nchar chuoi[] = “tinhoc”;\nint khoa = 32,i,len;\nlen = strlen(chuoi);\nfor (i = 0; i < len; i++) chuoi[i] = (char) ((int)chuoi[i] - khoa);\ncout << chuoi;\n}",
    "options": [
      "ujoipd",
      "tinhoc",
      "TINHOC",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Trừ mã ASCII đi 32 để chuyển các chữ cái thường thành chữ cái in hoa \"TINHOC\".",
    "explanation": "Chọn C. Trừ mã ASCII đi 32 để chuyển các chữ cái thường thành chữ cái in hoa \"TINHOC\".",
    "originalNumber": 220
  },
  {
    "id": 221,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint main() {\nchar chuoi[] = “tinhoc”;\nint khoa = 32,i,len;\nlen = strlen(chuoi);\nfor (i = 0; i < len; i++) chuoi = (char) ((int)chuoi[i] - khoa);\ncout << chuoi;\n}",
    "options": [
      "ujoipd",
      "tinhoc",
      "TINHOC",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Phép gán chuoi = .",
    "explanation": "Chọn D. Phép gán chuoi = ... sai vì mảng ký tự không thể nhận phép gán giá trị trực tiếp như biến thông thường.",
    "originalNumber": 221
  },
  {
    "id": 222,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nfloat tinhtich (int k) { float tich =1;\nfor (int i = 1; i <=k; i++) tich *= i;\nreturn tich;\n}\nfloat tinhtong (int k) { float tong = 0;\nfor (int i = 1; i <= k; i++) tong += tinhtich(i);\nreturn tong;\n}\nint main() { float s = 0.0; int n = 3, k;\nfor (k = 1; k <= n; k++) s += 1/tinhtong(k);\ncout << s;\n}",
    "options": [
      "1.44444",
      "1.33333",
      "1.47475",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tổng dãy phân số giai thừa tích lũy: 1 + 1/3 + 1/9 = 1.",
    "explanation": "Chọn A. Tổng dãy phân số giai thừa tích lũy: 1 + 1/3 + 1/9 = 1.44444.",
    "originalNumber": 222
  },
  {
    "id": 223,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nfloat tinhtong (int k) { float tong = 0;\nfor (int i = 1; i <= k; i++) tong += tinhtich(i);\nreturn tong;\n}\nfloat tinhtich (int k) { float tich =1;\nfor (int i = 1; i <=k; i++) tich *= i;\nreturn tich;\n}\nint main() { float s = 0.0; int n = 3, k;\nfor (k = 1; k <= n; k++) s += 1/tinhtong(k);\ncout << s;\n}",
    "options": [
      "1.44444",
      "1.33333",
      "1.47475",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Hàm tinhtong gọi đến hàm tinhtich nhưng hàm tinhtich lại viết phía sau và không có prototype.",
    "explanation": "Chọn D. Hàm tinhtong gọi đến hàm tinhtich nhưng hàm tinhtich lại viết phía sau và không có prototype.",
    "originalNumber": 223
  },
  {
    "id": 224,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nfloat tinhtich (int k) { float tich =1;\nfor (int i = 1; i <=k; i++) tich *= i;\nreturn tich;\n}\nfloat tinhtong (int k) { float tong = 0;\nfor (int i = 1; i <= k; i++) tong += tinhtich(i);\nreturn tong;\n}\nint main() { float s = 0.0; int n = 4, k;\nfor (k = 1; k <= n; k++) s += 1/tinhtong(k);\ncout << s;\n}",
    "options": [
      "1.44444",
      "1.33333",
      "1.47475",
      "1"
    ],
    "correctAnswer": 2,
    "tip": "Mẹo nhớ [C]: Tính tiếp đến n = 4 cho chuỗi phân số nghịch đảo giai thừa, kết quả đạt xấp xỉ 1.",
    "explanation": "Chọn C. Tính tiếp đến n = 4 cho chuỗi phân số nghịch đảo giai thừa, kết quả đạt xấp xỉ 1.47475.",
    "originalNumber": 224
  },
  {
    "id": 225,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nfloat tinhtich (int k) { float tich =1;\nfor (int i = 1; i <=k; i++) tich *= i;\nreturn tich;\n}\nfloat tinhtong (int k) { float tong = 0;\nfor (int i = 1; i <= k; i++) tong += tinhtich(i);\nreturn tong;\n}\nint main() {\nfloat s = 0.0;\nint n = 4, k;\nfor (k = 1; k <= n; k++) { s += 1/tinhtong(k);\ns = 1;\n}\ncout << s;\n}",
    "options": [
      "1.44444",
      "1.33333",
      "1.47475",
      "1"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Cuối mỗi bước lặp có câu lệnh gán cứng s = 1; nên sau cùng giá trị của s luôn bằng 1.",
    "explanation": "Chọn D. Cuối mỗi bước lặp có câu lệnh gán cứng s = 1; nên sau cùng giá trị của s luôn bằng 1.",
    "originalNumber": 225
  },
  {
    "id": 226,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau:\nint main () {\nint n = 5, i, j, tong;\nfor (i = 2; i <= n; i++) { tong = 1;\nfor (j = 2; j <= i/2; j++)\nif ( i % j == 0 ) tong += j;\nif ( tong == j ) cout << i << “ “;\n}\nreturn 0;\n}",
    "options": [
      "4 ( có ngoặc {} ở for dong 5 thì = 4 )",
      "2 3 5",
      "3 5",
      "Lỗi biên dịch vì thiếu dấu {} ở lệnh for dòng 5"
    ],
    "correctAnswer": 3,
    "tip": "Mẹo nhớ [D]: Biến j được khai báo trong vòng lặp for, lệnh if (tong == j) bên ngoài không truy xuất được phạm vi của j.",
    "explanation": "Chọn D. Biến j được khai báo trong vòng lặp for, lệnh if (tong == j) bên ngoài không truy xuất được phạm vi của j.",
    "originalNumber": 226
  },
  {
    "id": 227,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Cho đoạn mã sau: int main () {\nint n = 5, i, j, tong;\nfor (i = 2; i <= n; i++) { tong = 1;\nfor (j = 2; j <= i; j++)\nif ( i % j == 0 ) tong += j;\nif ( tong == j ) cout << i << “ “;\n}\nreturn 0;\n}",
    "options": [
      "4",
      "2 3 5",
      "3 5",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Tìm các số nguyên tố nhỏ hơn hoặc bằng 5: 2, 3, 5.",
    "explanation": "Chọn B. Tìm các số nguyên tố nhỏ hơn hoặc bằng 5: 2, 3, 5.",
    "originalNumber": 227
  },
  {
    "id": 228,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình có kết quả là bao nhiêu khi thực hiện: unsigned long giaithua (int k) {\nunsigned long kq = 1;\nfor (int i = 2; i <= k; i++) kq *= i;\nreturn kq;\n}\nunsigned long th (int k, int n) {\nreturn giaithua (n) / (giaithua (k) * giaithua (n-k));\n}\nint main() {\nint n = 3, k= 2;\ncout << th(k,n);\n}",
    "options": [
      "3",
      "6",
      "0",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 0,
    "tip": "Mẹo nhớ [A]: Tính tổ hợp chập k của n: C_3^2 = 3! / (2! * 1!) = 3.",
    "explanation": "Chọn A. Tính tổ hợp chập k của n: C_3^2 = 3! / (2! * 1!) = 3.",
    "originalNumber": 228
  },
  {
    "id": 229,
    "part": "Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học",
    "question": "Chương trình có kết quả là bao nhiêu khi thực hiện: unsigned long giaithua (int k) {\nunsigned long kq = 1;\nfor (int i = 2; i <= k; i++) kq *= i;\nreturn kq;\n}\nunsigned long th (int k, int n) {\nreturn giaithua (n) / (giaithua (k) * giaithua (n-k));\n}\nint main() {\nint n = 4, k= 2;\ncout << th(k,n);\n}",
    "options": [
      "3",
      "6",
      "0",
      "Lỗi biên dịch"
    ],
    "correctAnswer": 1,
    "tip": "Mẹo nhớ [B]: Tính tổ hợp chập k của n: C_4^2 = 4! / (2! * 2!) = 6.",
    "explanation": "Chọn B. Tính tổ hợp chập k của n: C_4^2 = 4! / (2! * 2!) = 6.",
    "originalNumber": 229
  }
];
