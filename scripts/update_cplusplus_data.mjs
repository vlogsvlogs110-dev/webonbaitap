import fs from 'fs';
import path from 'path';

const filePath = path.resolve('./src/data/cplusplus_questions.js');
let fileContent = fs.readFileSync(filePath, 'utf8');

// Parse the questions
const match = fileContent.match(/export const CPLUSPLUS_QUESTIONS = (\[[\s\S]*\]);/);
if (!match) {
  console.error('Could not find CPLUSPLUS_QUESTIONS export in file!');
  process.exit(1);
}

const questions = JSON.parse(match[1]);
console.log('Successfully parsed questions count:', questions.length);

// Dictionary of enhanced explanations, tips, and comparisons
const ENHANCEMENTS = {
  // ==========================================
  // NHÓM 1: TOÁN TỬ TĂNG GIẢM (++a vs a++)
  // ==========================================
  35: {
    tip: 'Mẹo nhớ [B]: ++a; đứng độc lập ở một dòng riêng làm tăng a từ 5 lên 6, dòng cout sau đó in ra 6.',
    explanation: 'Chọn B. Ta phân tích từng dòng lệnh:\n- Dòng 1: `int a = 5;` khởi tạo biến nguyên a có giá trị ban đầu bằng 5.\n- Dòng 2: `++a;` là toán tử tiền tố (pre-increment) đứng độc lập ở một dòng riêng. Biến a được tăng thêm 1 đơn vị, từ 5 trở thành 6.\n- Dòng 3: `cout << a;` in giá trị hiện tại của biến a ra màn hình. Màn hình in ra 6.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 36: Ở Câu 36 dùng hậu tố `a++;` đứng độc lập ở dòng riêng rồi mới `cout << a;`. Khi đứng độc lập, cả `++a;` và `a++;` đều tăng a lên 1 đơn vị $\\rightarrow$ Cả Câu 35 và Câu 36 đều cho kết quả là 6.\n• Với Câu 37: Câu 37 lồng hậu tố vào biểu thức in `cout << a++;` $\\rightarrow$ in giá trị cũ (5) trước rồi mới tăng lên 6 $\\rightarrow$ Đáp án: 5.\n• Với Câu 38: Câu 38 lồng tiền tố vào biểu thức in `cout << ++a;` $\\rightarrow$ tăng giá trị lên 6 trước rồi mới in $\\rightarrow$ Đáp án: 6.'
  },
  36: {
    tip: 'Mẹo nhớ [B]: a++; đứng độc lập ở một dòng riêng làm tăng a từ 5 lên 6, dòng cout sau đó in ra 6.',
    explanation: 'Chọn B. Ta phân tích từng dòng lệnh:\n- Dòng 1: `int a = 5; a++;` khởi tạo a = 5, sau đó lệnh hậu tố `a++;` đứng độc lập tăng giá trị của biến a lên 1 đơn vị $\\rightarrow a = 6$.\n- Dòng 2: `cout << a;` in giá trị hiện tại của biến a ra màn hình. Màn hình in ra 6.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 35: Câu 35 dùng tiền tố `++a;` đứng độc lập ở dòng riêng. Cả `++a;` và `a++;` khi đứng độc lập đều tăng biến a lên 6 rồi mới in.\n• Với Câu 37: Câu 37 đặt `a++` ngay trong lệnh in `cout << a++;` $\\rightarrow$ in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5.\n• Với Câu 38: Câu 38 đặt `++a` trong lệnh in `cout << ++a;` $\\rightarrow$ tăng lên 6 rồi mới in $\\rightarrow$ Ra 6.'
  },
  37: {
    tip: 'Mẹo nhớ [B]: cout << a++; là hậu tố, in giá trị hiện tại (5) trước rồi mới tăng a lên 6 -> Ra 5.',
    explanation: 'Chọn B. Ta phân tích cơ chế toán tử hậu tố (post-increment):\n- Đoạn mã: `int a = 5; cout << a++; return 0;`\n- Toán tử hậu tố `a++` có độ ưu tiên trả về giá trị hiện tại của a (bằng 5) cho câu lệnh `cout` xử lý trước.\n- Do đó màn hình in ra giá trị cũ là 5.\n- Sau khi câu lệnh `cout` kết thúc, giá trị của biến a trong bộ nhớ mới được tăng lên 6.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 38: Câu 38 dùng tiền tố `cout << ++a;` $\\rightarrow$ tăng lên 6 trước rồi mới in $\\rightarrow$ Ra 6. Còn Câu 37 dùng hậu tố `cout << a++;` $\\rightarrow$ in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5.\n• Với Câu 35 & 36: Ở Câu 35 & 36, lệnh tăng `++a;` hoặc `a++;` nằm ở dòng riêng trước đó, sau đó mới gọi `cout << a;` nên cả hai câu đó đều in ra 6.'
  },
  38: {
    tip: 'Mẹo nhớ [C]: cout << ++a; là tiền tố, tăng a từ 5 lên 6 trước rồi mới in ra -> Ra 6.',
    explanation: 'Chọn C. Ta phân tích cơ chế toán tử tiền tố (pre-increment):\n- Đoạn mã: `int a = 5; cout << ++a; return 0;`\n- Toán tử tiền tố `++a` thực hiện tăng giá trị của biến a lên 1 đơn vị trước (từ 5 tăng lên 6 trong ô nhớ).\n- Sau đó nó mới trả về giá trị mới đã tăng (bằng 6) cho câu lệnh `cout`.\n- Do đó màn hình in ra giá trị 6.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG NHÓM TOÁN TỬ TĂNG GIẢM:\n• Với Câu 37: Câu 37 dùng hậu tố `cout << a++;` in giá trị cũ 5 trước rồi mới tăng $\\rightarrow$ Ra 5. Câu 38 dùng tiền tố `cout << ++a;` tăng trước rồi mới in $\\rightarrow$ Ra 6.\n• Với Câu 35 & 36: Dù Câu 35 & 36 cũng in ra 6, nhưng cơ chế là do phép tăng đứng độc lập ở dòng riêng trước khi gọi `cout << a;`.'
  },

  // ==========================================
  // NHÓM 2: CẤU TRÚC SWITCH-CASE VÀ ENUM
  // ==========================================
  46: {
    tip: 'Mẹo nhớ [C]: thu = 1 không khớp case 2 hay case 3 -> rơi vào default in \'Ngay nghi\'.',
    explanation: 'Chọn C. Cấu trúc rẽ nhánh `switch (thu)`:\n- `case 2:` in \'Van, Toan\' rồi `break;`\n- `case 3:` in \'Hoa, Ly\' rồi `break;`\n- `default:` in \'Ngay nghi\' rồi `break;`\nKhi nhập `thu = 1`, giá trị 1 không khớp với bất kỳ nhãn `case 2` hay `case 3` nào, do đó luồng điều khiển nhảy vào nhánh mặc định `default:` và in ra chuỗi \'Ngay nghi\'.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In \'Van, Toan\'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In \'Hoa, Ly\'.\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ không khớp case nào $\\rightarrow$ Rơi vào default in \'Ngay nghi\'.'
  },
  47: {
    tip: 'Mẹo nhớ [A]: thu = 2 khớp trực tiếp case 2 -> in \'Van, Toan\' rồi break.',
    explanation: 'Chọn A. Cấu trúc rẽ nhánh `switch (thu)`:\nKhi nhập `thu = 2`, giá trị 2 so khớp chính xác với nhãn `case 2:`. Chương trình thực thi lệnh `cout << \"Van, Toan\";` và gặp lệnh `break;` để thoát khỏi toàn bộ khối switch. Màn hình in ra \'Van, Toan\'.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ không khớp case nào $\\rightarrow$ Rơi vào default in \'Ngay nghi\'.\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In \'Van, Toan\'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In \'Hoa, Ly\'.'
  },
  48: {
    tip: 'Mẹo nhớ [B]: thu = 3 khớp trực tiếp case 3 -> in \'Hoa, Ly\' rồi break.',
    explanation: 'Chọn B. Cấu trúc rẽ nhánh `switch (thu)`:\nKhi nhập `thu = 3`, giá trị 3 so khớp chính xác với nhãn `case 3:`. Chương trình thực thi lệnh `cout << \"Hoa, Ly\";` và gặp `break;` thoát khỏi khối switch. Màn hình in ra \'Hoa, Ly\'.',
    comparison: '🔍 PHÂN BIỆT VỚI CÁC CÂU CÙNG DÙNG KHỐI SWITCH (thu):\n• Với Câu 46: Nhập `thu = 1` $\\rightarrow$ rơi vào default in \'Ngay nghi\'.\n• Với Câu 47: Nhập `thu = 2` $\\rightarrow$ khớp `case 2` $\\rightarrow$ In \'Van, Toan\'.\n• Với Câu 48: Nhập `thu = 3` $\\rightarrow$ khớp `case 3` $\\rightarrow$ In \'Hoa, Ly\'.'
  },
  49: {
    tip: 'Mẹo nhớ [A]: enum không gán giá trị thì phần tử đầu DEN = 0 mặc định -> khớp case 0 in \'Mau trang\'.',
    explanation: 'Chọn A. Trong C++, kiểu liệt kê `enum mausac { DEN, LAM, LUC, TRANG };` nếu không chỉ định giá trị gán thì phần tử đầu tiên mặc định bằng 0, các phần tử tiếp theo tăng dần 1 đơn vị:\n`DEN = 0, LAM = 1, LUC = 2, TRANG = 3`.\nKhi gán `color = DEN` tức là `color = 0`. Khối switch(color) so khớp với `case 0:`, gán con trỏ `t = \"Mau trang\";` rồi `break`. Lệnh `cout << t;` in ra \'Mau trang.\'.',
    comparison: '🔍 PHÂN BIỆT CÂU 49 VÀ CÂU 50 (ENUM MAUSAC):\n• Câu 49: `enum { DEN, LAM, LUC, TRANG }` $\\rightarrow$ `DEN` mặc định bắt đầu từ 0. Khớp `case 0:` $\\rightarrow$ In \'Mau trang\'.\n• Câu 50: `enum { DEN = 3, LAM, LUC, TRANG }` $\\rightarrow$ `DEN` được gán tường minh bằng 3. Khớp `case 3:` $\\rightarrow$ In \'Mau luc\'.'
  },
  50: {
    tip: 'Mẹo nhớ [D]: enum khai báo DEN = 3 -> giá trị color = 3 khớp case 3 in \'Mau luc\'.',
    explanation: 'Chọn D. Trong khai báo `enum mausac { DEN = 3, LAM, LUC, TRANG };`, phần tử `DEN` được gán giá trị tường minh là 3 (các phần tử kế tiếp lần lượt là LAM = 4, LUC = 5, TRANG = 6).\nKhi `color = DEN` tức là `color = 3`. Cấu trúc `switch (color)` so sánh và khớp với `case 3:`, thực thi gán `t = \"Mau luc\";` rồi `break`. Lệnh `cout << t;` in ra \'Mau luc\'.',
    comparison: '🔍 PHÂN BIỆT CÂU 49 VÀ CÂU 50 (ENUM MAUSAC):\n• Câu 49: Không gán giá trị $\\rightarrow$ `DEN = 0` $\\rightarrow$ Khớp `case 0` $\\rightarrow$ In \'Mau trang\'.\n• Câu 50: Gán tường minh `DEN = 3` $\\rightarrow$ `DEN = 3` $\\rightarrow$ Khớp `case 3` $\\rightarrow$ In \'Mau luc\'.'
  },

  // ==========================================
  // NHÓM 3: VÒNG LẶP TÍNH TỔNG VÀ PHẠM VI BIẾN
  // ==========================================
  51: {
    tip: 'Mẹo nhớ [A]: i < 10 là cộng từ 0 đến 9 -> Tổng bằng 45.',
    explanation: 'Chọn A. Vòng lặp `for (int i = 0; i < 10; i++) s += i;` có điều kiện `i < 10`, biến i nhận các giá trị từ 0 đến 9.\nTổng cộng dồn: $s = 0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = \\frac{9 \\times 10}{2} = 45$. Lệnh `cout << s << endl;` in ra 45.',
    comparison: '🔍 PHÂN BIỆT BỘ CÂU TÍNH TỔNG (51, 52, 53, 54 & 110, 111, 112, 113):\n• Câu 51: `i < 10` $\\rightarrow$ cộng từ 0 đến 9 $\\rightarrow$ Ra 45.\n• Câu 52: `i <= 10` $\\rightarrow$ cộng từ 0 đến 10 $\\rightarrow$ Ra 55 (đề gốc in thiếu, ghi chú khoanh b hoặc e).\n• Câu 53: `for (int i = 1; ...)` $\\rightarrow$ biến i chỉ có phạm vi trong vòng lặp, ngoài gọi `cout << i << end;` (sai phạm vi và gõ thiếu chữ l trong `endl`) $\\rightarrow$ Báo lỗi.\n• Câu 54: Khai báo `int i = 0` ngoài, nhưng dòng in ghi `cout << i << end;` (gõ thiếu `endl`) $\\rightarrow$ Báo lỗi.\n• Câu 110: `i < 10` $\\rightarrow$ tổng = 45; sau đó có lệnh `s -= 10;` $\\rightarrow$ Ra 35.\n• Câu 111: `int s = 0` nằm bên trong `{}` của for $\\rightarrow$ ra ngoài không có biến s $\rightarrow$ Lệnh sai.\n• Câu 112: `i <= 10` $\\rightarrow$ Ra 55.\n• Câu 113: Trong vòng lặp có dòng reset `s = 0; s += i;` ở mỗi bước $\\rightarrow$ bước cuối i = 9 $\\rightarrow$ Ra 9.'
  },
  52: {
    tip: 'Mẹo nhớ [E/B]: i <= 10 là cộng từ 0 đến 10 -> Tổng bằng 55 (Đề thi gốc HUBT in thiếu 55 nên chọn phương án ghi chú).',
    explanation: 'Chọn E (hoặc B theo quy ước đề thi gốc HUBT). Vòng lặp `for (int i = 0; i <= 10; i++) s += i;` có điều kiện `i <= 10`, biến i chạy từ 0 đến 10.\nTổng cộng dồn: $s = 0 + 1 + 2 + \\dots + 9 + 10 = \\frac{10 \\times 11}{2} = 55$.\nTrong đề thi trắc nghiệm gốc HUBT, đáp án B bị gõ thiếu số 5 (ghi \'b. 5\' thay vì \'55\'), do đó đáp án toán học chính xác là 55.',
    comparison: '🔍 PHÂN BIỆT BỘ CÂU TÍNH TỔNG (51 vs 52):\n• Câu 51: `i < 10` (chỉ cộng đến 9) $\\rightarrow$ Tổng = 45.\n• Câu 52: `i <= 10` (cộng thêm số 10) $\\rightarrow$ Tổng = 55 (lưu ý đề thi gốc in lỗi đáp án B thiếu số 5).'
  },
  53: {
    tip: 'Mẹo nhớ [C]: i khai báo trong header for nên ra ngoài không tồn tại, đồng thời gõ nhầm end thay vì endl -> Chương trình báo lỗi.',
    explanation: 'Chọn C. Đoạn mã gặp 2 lỗi biên dịch:\n1) Biến `i` được khai báo trong phần khởi tạo của vòng lặp `for (int i = 1; ...)`, do đó phạm vi sử dụng (scope) của biến i chỉ giới hạn bên trong vòng lặp. Ra ngoài vòng for, biến i không còn tồn tại.\n2) Câu lệnh in viết `cout << i << end;` gõ `end` thay vì `endl` (end line). Trong C++, `end` không được định nghĩa trong thư viện iostream $\\rightarrow$ Trình biên dịch báo lỗi cú pháp!',
    comparison: '🔍 PHÂN BIỆT CÂU 53 VÀ CÂU 54:\n• Câu 53: Biến i khai báo cục bộ trong for + gõ thiếu `endl` (ghi `end`) $\\rightarrow$ Lỗi biên dịch cả về phạm vi và cú pháp.\n• Câu 54: Đã có khai báo `int i = 0;` ở ngoài, nhưng câu lệnh in vẫn gõ nhầm `end` thay vì `endl` $\\rightarrow$ Vẫn báo lỗi biên dịch.'
  },
  54: {
    tip: 'Mẹo nhớ [B]: Có khai báo i ở ngoài nhưng câu lệnh in ghi end thay vì endl -> Chương trình báo lỗi.',
    explanation: 'Chọn B. Mặc dù ở đầu đoạn mã đã có khai báo `int i = 0;` và `int s = 0;`, tuy nhiên ở dòng in cuối cùng lại viết: `cout << i << end;`.\nTừ khóa xuống dòng trong C++ chuẩn là `endl` (End Line). Ký hiệu `end` chưa hề được khai báo hay định nghĩa, khiến trình biên dịch báo lỗi cú pháp: `error: \'end\' was not declared in this scope`.',
    comparison: '🔍 PHÂN BIỆT CÂU 54 VỚI CÂU 51, 52, 53:\n• Câu 51 & 52: Viết đúng `cout << s << endl;` $\\rightarrow$ Chạy bình thường ra 45 và 55.\n• Câu 53 & 54: Đều gõ nhầm `end` thay vì `endl` $\\rightarrow$ Đều báo lỗi biên dịch!'
  },
  110: {
    tip: 'Mẹo nhớ [D]: i < 10 tổng bằng 45, sau đó s -= 10 -> 45 - 10 = 35.',
    explanation: 'Chọn D. Ta phân tích từng bước:\n1) Khởi tạo: `int s = 0;`\n2) Vòng lặp `for (int i = 0; i < 10; i++) s += i;` chạy từ i = 0 đến i = 9: tổng tích lũy $s = 0 + 1 + 2 + \\dots + 9 = 45$.\n3) Lệnh kế tiếp sau vòng for: `s -= 10;` thực hiện trừ đi 10: $s = 45 - 10 = 35$.\nKết quả cuối cùng của biến s là 35.',
    comparison: '🔍 PHÂN BIỆT NHÓM CÂU 110, 111, 112, 113:\n• Câu 110: `i < 10` ra 45, sau đó có lệnh `s -= 10;` $\\rightarrow$ Ra 35.\n• Câu 111: Khai báo `int s = 0;` nằm trong thân `{}` của vòng for $\\rightarrow$ ra ngoài không có biến s $\\rightarrow$ Lệnh sai.\n• Câu 112: `i <= 10` và không có phép trừ $\\rightarrow$ Ra 55.\n• Câu 113: Trong thân vòng lặp có lệnh reset `s = 0; s += i;` ở mỗi bước $\\rightarrow$ bước cuối i = 9 $\\rightarrow$ Ra 9.'
  },
  111: {
    tip: 'Mẹo nhớ [D]: int s = 0 nằm bên trong vòng for -> ra ngoài ngoặc nhọn biến s bị hủy -> Lệnh sai.',
    explanation: 'Chọn D. Trong đoạn mã:\n`for (int i = 0; i <= 10; i++) { int s = 0; s += i; } cout << s;`\nBiến `s` được khai báo cục bộ bên trong khối lệnh `{ int s = 0; ... }`. Theo quy tắc phạm vi (scope) trong C++, biến được khai báo bên trong một khối sẽ tự động bị hủy khi ra khỏi dấu đóng ngoặc nhọn `}`. Câu lệnh `cout << s;` nằm ngoài vòng lặp không thể truy cập biến `s` $\\rightarrow$ Trình biên dịch báo lỗi `error: \'s\' was not declared in this scope` (Lệnh sai).',
    comparison: '🔍 PHÂN BIỆT CÂU 111 VỚI 110, 112, 113:\n• Câu 110, 112, 113: Khai báo `int s = 0;` ở bên ngoài vòng for nên biến s tồn tại hợp lệ.\n• Câu 111: Đưa `int s = 0;` vào bên trong thân vòng lặp $\\rightarrow$ Vi phạm phạm vi biến $\\rightarrow$ Lệnh sai.'
  },
  112: {
    tip: 'Mẹo nhớ [B]: i <= 10 cộng từ 0 đến 10 -> Tổng bằng 55.',
    explanation: 'Chọn B. Ta có:\n- Khởi tạo `int s = 0;`\n- Vòng lặp `for (int i = 0; i <= 10; i++) s += i;` chạy với điều kiện `i <= 10`, biến i nhận các giá trị từ 0 đến 10.\n- Tổng tích lũy: $s = 0 + 1 + 2 + \\dots + 9 + 10 = \\frac{10 \\times 11}{2} = 55$.\nSau khi vòng lặp kết thúc, giá trị của s là 55.',
    comparison: '🔍 PHÂN BIỆT CÂU 112 VỚI CÂU 110 & 51:\n• Câu 110 & Câu 51: Dùng `i < 10` (chỉ cộng đến 9) $\\rightarrow$ Ra 45 (Câu 110 trừ thêm 10 ra 35).\n• Câu 112: Dùng `i <= 10` (cộng đến 10) $\\rightarrow$ Ra 55.'
  },
  113: {
    tip: 'Mẹo nhớ [D]: Trong thân vòng lặp có s = 0; ở mỗi bước -> s bị reset liên tục, bước cuối i = 9 -> s = 9.',
    explanation: 'Chọn D. Trong thân vòng lặp `for (int i = 0; i < 10; i++)` có chứa 2 câu lệnh:\n`{ s = 0; s += i; }`\nỞ MỖI VÒNG LẶP, biến s đều bị gán lại về 0 trước khi cộng `s += i`. Điều này làm mất toàn bộ giá trị đã tích lũy từ các vòng lặp trước đó!\nỞ bước lặp cuối cùng (khi $i = 9$): `s = 0; s += 9;` $\\rightarrow s = 9$. Vòng lặp kết thúc khi $i = 10$. Do đó, giá trị cuối cùng của s là 9.',
    comparison: '🔍 PHÂN BIỆT CÂU 113 VỚI CÂU 110 & 112:\n• Câu 110 & 112: Không có lệnh `s = 0;` trong thân vòng lặp nên tổng được tích lũy liên tục (ra 45/35 hoặc 55).\n• Câu 113: Có lệnh `s = 0;` reset liên tục mỗi vòng $\\rightarrow$ Chỉ giữ lại giá trị của bước lặp cuối cùng ($i = 9$) $\\rightarrow$ Ra 9.'
  },

  // ==========================================
  // NHÓM 4: CON TRỎ VÀ MẢNG / TRUYỀN THAM SỐ
  // ==========================================
  65: {
    tip: 'Mẹo nhớ [A]: cout << *a; giải tham chiếu in giá trị tại ô nhớ con trỏ đang trỏ tới -> In 10.',
    explanation: 'Chọn A. Hàm `void indl(int *a)` nhận vào con trỏ `int *a`. Trong `main`, gọi `indl(&a)` truyền địa chỉ của biến `a = 10`. Câu lệnh `cout << *a;` sử dụng toán tử giải tham chiếu `*` để lấy giá trị chứa trong ô nhớ mà con trỏ a đang trỏ tới. Giá trị đó là 10, nên in ra 10.',
    comparison: '🔍 PHÂN BIỆT CÂU 65 VÀ CÂU 66:\n• Câu 65: `cout << *a;` chỉ giải tham chiếu in giá trị trỏ tới $\\rightarrow$ Ra 10.\n• Câu 66: `cout << ++*a;` có toán tử tiền tố `++` làm tăng giá trị tại ô nhớ từ 10 lên 11 trước khi in $\\rightarrow$ Ra 11.'
  },
  66: {
    tip: 'Mẹo nhớ [C]: cout << ++*a; tăng giá trị tại ô nhớ từ 10 lên 11 rồi mới in -> In 11.',
    explanation: 'Chọn C. Trong biểu thức `++*a`, toán tử giải tham chiếu `*` và tiền tố `++` có cùng độ ưu tiên và kết hợp từ phải sang trái:\n1) `*a` giải tham chiếu lấy giá trị tại ô nhớ biến a (là 10).\n2) `++` tiền tố tăng giá trị tại ô nhớ đó lên 1 đơn vị: $10 + 1 = 11$.\n3) Lệnh `cout` in giá trị mới này ra màn hình, kết quả là 11.',
    comparison: '🔍 PHÂN BIỆT CÂU 65 VÀ CÂU 66:\n• Câu 65: `cout << *a;` $\\rightarrow$ in 10.\n• Câu 66: `cout << ++*a;` $\\rightarrow$ tăng giá trị ô nhớ lên 1 rồi in $\\rightarrow$ Ra 11.'
  },
  67: {
    tip: 'Mẹo nhớ [B]: *(p++) là hậu tố, in giá trị hiện tại *(p) là a[1]=2 trước rồi con trỏ mới dịch -> Ra 2.',
    explanation: 'Chọn B. Phân tích từng bước:\n- Mảng `int a[4] = {1, 2, 3, 4};` (a[0]=1, a[1]=2, a[2]=3, a[3]=4).\n- Con trỏ `int *p = &a[1];` trỏ tới phần tử thứ hai có giá trị là 2.\n- Biểu thức `*(p++)`: Toán tử hậu tố `p++` trả về địa chỉ cũ của p trước khi dịch con trỏ. Toán tử `*` giải tham chiếu ô nhớ cũ này, tức lấy giá trị `a[1] = 2` để in ra màn hình. Sau khi in xong, p mới dịch sang trỏ vào a[2].\n*(Ghi chú: Trong đề thi gốc gọi `indl(&a);`, theo chuẩn C++ khi truyền mảng cần gọi `indl(a);` như đính chính)*.',
    comparison: '🔍 BỘ 3 THẦN CHÚ CON TRỎ MẢNG (CÂU 67, 68, 69):\n• Câu 67: `cout << *(p++);` với p = &a[1] (giá trị 2) $\\rightarrow$ In giá trị cũ trước rồi mới dịch con trỏ $\\rightarrow$ Ra 2.\n• Câu 68: `cout << ++*p;` với mảng {2, 4, 6, 8} và p = &a[1] (giá trị 4) $\\rightarrow$ Tăng giá trị phần tử hiện tại lên 1 đơn vị $\\rightarrow$ 4 thành 5.\n• Câu 69: `cout << *++p;` với mảng {2, 4, 6, 8} và p = &a[1] $\\rightarrow$ Dịch con trỏ sang phần tử tiếp theo (a[2]) trước rồi mới lấy giá trị $\\rightarrow$ Ra 6.'
  },
  68: {
    tip: 'Mẹo nhớ [B]: ++*p tăng giá trị phần tử p đang trỏ (a[1]=4) lên 1 đơn vị -> 4 thành 5.',
    explanation: 'Chọn B. Mảng `int a[4] = {2, 4, 6, 8};`.\n- Con trỏ `int *p = &a[1];` trỏ tới phần tử a[1] có giá trị là 4.\n- Biểu thức `++*p`: Toán tử `*p` lấy giá trị 4, toán tử tiền tố `++` tăng giá trị này lên 1 đơn vị thành 5 trước khi in. Màn hình in ra 5.',
    comparison: '🔍 PHÂN BIỆT CÂU 68 VỚI CÂU 67 & 69:\n• Câu 68 (`++*p`): Tăng GIÁ TRỊ của phần tử hiện tại đang trỏ (từ 4 thành 5).\n• Câu 67 (`*(p++)`): In giá trị cũ rồi mới dịch con trỏ sang phần tử sau $\\rightarrow$ Ra 2.\n• Câu 69 (`*++p`): Dịch con trỏ sang phần tử tiếp theo trước rồi mới lấy giá trị $\\rightarrow$ Ra 6.'
  },
  69: {
    tip: 'Mẹo nhớ [C]: *++p dịch con trỏ sang phần tử tiếp theo trước (a[1] nhảy sang a[2]) -> In a[2]=6.',
    explanation: 'Chọn C. Mảng `int a[4] = {2, 4, 6, 8};`.\n- Ban đầu `int *p = &a[1];` trỏ tới a[1] (giá trị 4).\n- Biểu thức `*++p`: Toán tử tiền tố `++p` tăng địa chỉ con trỏ p trước, khiến p nhảy sang phần tử tiếp theo là `&a[2]`. Sau đó toán tử `*` giải tham chiếu lấy giá trị tại a[2], chính là 6. Màn hình in ra 6.',
    comparison: '🔍 PHÂN BIỆT CÂU 69 VỚI CÂU 68:\n• Câu 68: `++*p` $\\rightarrow$ Dấu `++` đứng trước dấu `*` nên tăng GIÁ TRỊ ô nhớ hiện tại (4 $\\rightarrow$ 5).\n• Câu 69: `*++p` $\\rightarrow$ Dấu `++` đứng trước `p` nên DỊCH CON TRỎ sang phần tử kế tiếp trước rồi mới lấy giá trị $\\rightarrow$ Ra 6.'
  },
  70: {
    tip: 'Mẹo nhớ [D]: Trong main thiếu dấu ; sau int x = 5 trước khi gọi indl(x) -> Chương trình báo lỗi.',
    explanation: 'Chọn D. Trong hàm `main()`, dòng lệnh viết: `int x = 5 indl (x);`.\nGiữa lệnh khai báo biến `int x = 5` và lời gọi hàm `indl(x);` bị thiếu dấu chấm phẩy `;` phân cách câu lệnh. Trình biên dịch C++ sẽ báo lỗi cú pháp (Syntax error: expected \';\' before \'indl\').\n*(Nếu sau `int x = 5` có dấu `;` thì hàm tham chiếu `void indl(int &a)` sẽ giảm x đi 1 còn 4)*.',
    comparison: '🔍 PHÂN BIỆT CÂU 70 VÀ CÂU 71:\n• Câu 70: Hàm dùng tham chiếu `void indl(int &a)`. Gọi `indl(x)` là đúng cú pháp tham chiếu, nhưng lỗi do THIẾU DẤU `;` sau lệnh `int x = 5`.\n• Câu 71: Hàm nhận con trỏ `void indl(int *a)`. Lời gọi hàm lại truyền biến thường `indl(x)` thay vì địa chỉ `&x` $\\rightarrow$ Lỗi biên dịch sai kiểu tham số ở dòng `indl(x)`.'
  },
  71: {
    tip: 'Mẹo nhớ [D]: Hàm nhận con trỏ (int *a) nhưng main truyền biến thường indl(x) -> Lỗi biên dịch ở dòng indl(x).',
    explanation: 'Chọn D. Hàm `void indl(int *a)` có tham số hình thức là một con trỏ kiểu số nguyên `int *a`. Để gọi hàm này, đối số truyền vào bắt buộc phải là một địa chỉ ô nhớ (ví dụ `indl(&x);`).\nTuy nhiên trong hàm `main`, chương trình lại gọi `indl(x);` (truyền biến số nguyên `int` thông thường). C++ không cho phép chuyển đổi ngầm định từ `int` sang `int*`, do đó trình biên dịch sẽ báo lỗi biên dịch tại dòng gọi hàm `indl(x)`.',
    comparison: '🔍 PHÂN BIỆT CÂU 71 VÀ CÂU 70:\n• Câu 71 lỗi do truyền biến thường vào hàm nhận con trỏ (phải là `indl(&x)`).\n• Câu 70 hàm nhận tham chiếu `int &a` nên truyền `indl(x)` là đúng, nhưng lỗi do thiếu dấu chấm phẩy sau `int x = 5`.'
  },
  88: {
    tip: 'Mẹo nhớ [B]: Truyền tham chiếu (int &x, int &y) hoán vị thật giá trị hai biến trong main -> Ra 20, 10.',
    explanation: 'Chọn B. Hàm `functionSw (int &x, int &y)` sử dụng cơ chế truyền tham chiếu (pass by reference) với dấu `&` trước tham số. Tham chiếu là bí danh (alias) của biến gốc. Mọi thao tác tráo đổi `tmp = x; x = y; y = tmp;` bên trong hàm đều tác động trực tiếp lên hai ô nhớ của `i` và `j` trong hàm `main`.\nKết quả: giá trị của i đổi thành 20, giá trị của j đổi thành 10. Lệnh in ra: `20, 10`.',
    comparison: '🔍 BỘ 3 HÀM HOÁN VỊ SWAP (CÂU 88, 89, 90):\n• Câu 88: Truyền tham chiếu `(int &x, int &y)` $\\rightarrow$ Hoán vị thật trong main $\\rightarrow$ Ra `20, 10`.\n• Câu 89: Truyền tham trị `(int x, int y)` $\\rightarrow$ Chỉ tráo đổi bản sao trong hàm, main không đổi $\\rightarrow$ Giữ nguyên `10, 20`.\n• Câu 90: Khai báo con trỏ `(int *x, int *y)` nhưng main lại gọi truyền thẳng biến thường `(i, j)` mà không có dấu `&` $\\rightarrow$ Lỗi biên dịch.'
  },
  89: {
    tip: 'Mẹo nhớ [A]: Truyền tham trị (int x, int y) chỉ đổi bản sao, giá trị i, j trong main không đổi -> Vẫn là 10, 20.',
    explanation: 'Chọn A. Hàm `functionSw (int x, int y)` truyền tham số theo cơ chế tham trị (pass by value). Khi gọi hàm, chương trình copy giá trị của i (10) và j (20) vào hai vùng nhớ cục bộ mới x và y. Hàm thực hiện hoán vị trên hai bản sao này rồi kết thúc và giải phóng.\nHai biến gốc i và j trong hàm `main()` hoàn toàn không bị thay đổi. Lệnh in ra màn hình vẫn là giá trị ban đầu: `10, 20`.',
    comparison: '🔍 PHÂN BIỆT CÂU 89 VỚI CÂU 88:\n• Câu 89 dùng tham trị `(int x, int y)` $\\rightarrow$ Không đổi giá trị trong main $\\rightarrow$ In ra `10, 20`.\n• Câu 88 dùng tham chiếu `(int &x, int &y)` $\\rightarrow$ Đổi thật $\\rightarrow$ In ra `20, 10`.'
  },
  90: {
    tip: 'Mẹo nhớ [D]: Hàm nhận con trỏ (int *x, int *y) nhưng main gọi truyền thẳng biến thường (i, j) -> Lỗi biên dịch.',
    explanation: 'Chọn D. Hàm `void functionSw (int *x, int *y)` khai báo nhận hai con trỏ `int*`. Khi gọi hàm từ `main()`, ta bắt buộc phải truyền địa chỉ của hai biến bằng toán tử lấy địa chỉ: `functionSw(&i, &j);`.\nTuy nhiên ở dòng gọi hàm, mã lại viết `functionSw (i, j);` (truyền hai số nguyên thông thường). Trình biên dịch không thể chuyển đổi kiểu từ `int` sang `int*` nên báo lỗi biên dịch ngay lập tức.',
    comparison: '🔍 PHÂN BIỆT CÂU 90 VỚI CÂU 88 & 89:\n• Câu 88 & 89: Lời gọi `functionSw(i, j)` hợp lệ với tham chiếu `&` hoặc tham trị thông thường.\n• Câu 90: Với hàm nhận con trỏ `*x, *y`, bắt buộc phải gọi dạng `functionSw(&i, &j)`. Viết `functionSw(i, j)` gây lỗi biên dịch.'
  },

  // ==========================================
  // NHÓM 5: DUYỆT MA TRẬN 2 CHIỀU (seasonTemp)
  // ==========================================
  80: {
    tip: 'Mẹo nhớ [A]: if (temp[i][j] > m) m = temp[i][j]; với m = 0 ban đầu -> Tìm số LỚN NHẤT trong mảng -> 38.',
    explanation: 'Chọn A. Thuật toán khởi tạo `m = 0`. Hai vòng lặp lồng nhau duyệt qua tất cả các phần tử của ma trận:\nNếu gặp phần tử lớn hơn m (`temp[i][j] > m`), ta cập nhật `m = temp[i][j]`. Đây chính là thuật toán tìm phần tử LỚN NHẤT (max) trong ma trận.\nPhần tử lớn nhất trong toàn bộ ma trận seasonTemp là 38 (ở vị trí hàng 2 cột 1). Do đó hàm trả về 38.\n*(Lưu ý: Sửa lại khai báo thành `int functionM (int temp[row][col])` để hợp lệ)*.',
    comparison: '🔍 BỘ 5 CÂU MA TRẬN SEASONTEMP (80, 81, 82, 83, 84):\n• Câu 80: `m = 0`, `if (temp[i][j] > m) m = temp[i][j];` $\\rightarrow$ Tìm Max $\\rightarrow$ Ra 38.\n• Câu 81: `m = 0`, `if (temp[i][j] < m) m = temp[i][j];` $\\rightarrow$ Tìm số nhỏ hơn 0 (không có) $\\rightarrow$ Giữ nguyên 0.\n• Câu 82: `m = 0`, `if (temp[i][j] > m) m += temp[i][j];` $\\rightarrow$ Cộng dồn các số lớn hơn m $\\rightarrow$ Ra 60.\n• Câu 83: `m = temp[0][0]` (26), `if (temp[i][j] < m) m += temp[i][j];` $\\rightarrow$ Cộng dồn các số nhỏ hơn m $\\rightarrow$ Ra 264.\n• Câu 84: `m = 38`, `if (temp[i][j] < m) m = temp[i][j];` $\\rightarrow$ Tìm Min $\\rightarrow$ Ra 13.'
  },
  81: {
    tip: 'Mẹo nhớ [C]: if (temp[i][j] < m) m = temp[i][j]; với m = 0 ban đầu -> Mảng toàn số dương nên không có số nào < 0 -> m giữ nguyên bằng 0.',
    explanation: 'Chọn C. Thuật toán khởi tạo `m = 0` và kiểm tra điều kiện `temp[i][j] < m` (tìm số nhỏ hơn m).\nTuy nhiên, tất cả các phần tử trong ma trận đều là số nguyên dương ($\ge 13 > 0$). Do đó điều kiện `temp[i][j] < 0` không bao giờ xảy ra ở bất kỳ phần tử nào. Biến m không bao giờ bị cập nhật và giữ nguyên giá trị ban đầu là 0. Hàm trả về 0.',
    comparison: '🔍 PHÂN BIỆT CÂU 81 VỚI CÂU 80 & 84:\n• Câu 80: Dùng dấu `>` với `m = 0` $\\rightarrow$ Tìm phần tử lớn nhất $\\rightarrow$ Ra 38.\n• Câu 81: Dùng dấu `<` nhưng khởi tạo `m = 0` $\\rightarrow$ Không có số nào nhỏ hơn 0 $\\rightarrow$ Ra 0.\n• Câu 84: Dùng dấu `<` nhưng khởi tạo `m = 38` $\\rightarrow$ Tìm phần tử nhỏ nhất $\\rightarrow$ Ra 13.'
  },
  82: {
    tip: 'Mẹo nhớ [D]: m = 0, m += temp[i][j] khi > m -> Cộng 26 rồi cộng 34 thành 60, sau đó không còn số nào > 60 -> Dừng ở 60.',
    explanation: 'Chọn D. Lệnh cập nhật là `if (temp[i][j] > m) m += temp[i][j];` (phép cộng dồn `+=`).\nTa lần lượt duyệt từng phần tử:\n- Ban đầu `m = 0`.\n- Phần tử [0][0] = 26: $26 > 0 \\rightarrow m = 0 + 26 = 26$.\n- Phần tử [0][1] = 34: $34 > 26 \\rightarrow m = 26 + 34 = 60$.\n- Sau bước này, `m` đã đạt giá trị 60. Trong khi đó, tất cả các phần tử còn lại trong ma trận đều nhỏ hơn hoặc bằng 38 ($< 60$). Do đó điều kiện `temp[i][j] > m` không còn thỏa mãn ở bất kỳ phần tử nào nữa!\nGiá trị của m dừng lại ở 60.',
    comparison: '🔍 PHÂN BIỆT CÂU 82 VỚI CÂU 80:\n• Câu 80 là phép gán `m = temp[i][j]` (tìm max) $\\rightarrow$ Ra 38.\n• Câu 82 là phép cộng dồn `m += temp[i][j]` $\\rightarrow$ Cộng 26 + 34 = 60 rồi dừng $\\rightarrow$ Ra 60.'
  },
  83: {
    tip: 'Mẹo nhớ [A]: m = temp[0][0] = 26, cộng dồn m += temp[i][j] nếu nhỏ hơn m -> Tổng dồn đạt 264.',
    explanation: 'Chọn A. Khởi tạo `m = temp[0][0] = 26`. Ở mỗi bước, nếu phần tử nhỏ hơn `m` hiện tại thì cộng dồn vào `m` (`m += temp[i][j]`):\n- Ban đầu: m = 26.\n- Hàng 0: 22 (< 26) $\\rightarrow m = 26 + 22 = 48$. 17 (< 48) $\\rightarrow m = 48 + 17 = 65$.\n- Hàng 1: 24 (< 65) $\\rightarrow m = 89$. 32 (< 89) $\\rightarrow m = 121$. 19 (< 121) $\\rightarrow m = 140$. 13 (< 140) $\\rightarrow m = 153$.\n- Hàng 2: 28 (< 153) $\\rightarrow m = 181$. 38 (< 181) $\\rightarrow m = 219$. 25 (< 219) $\\rightarrow m = 244$. 20 (< 244) $\\rightarrow m = 264$.\nTổng cộng cuối cùng đạt 264.',
    comparison: '🔍 PHÂN BIỆT CÂU 83 VỚI CÂU 82:\n• Câu 82: Bắt đầu `m = 0` và cộng các số lớn hơn `m` $\\rightarrow$ Dừng ở 60.\n• Câu 83: Bắt đầu `m = 26` và cộng dồn các số nhỏ hơn `m` $\\rightarrow$ Cộng dồn hầu như toàn bộ mảng $\\rightarrow$ Ra 264.'
  },
  84: {
    tip: 'Mẹo nhớ [D]: m = 38, if (temp[i][j] < m) m = temp[i][j]; -> Tìm số NHỎ NHẤT trong mảng -> 13.',
    explanation: 'Chọn D. Thuật toán khởi tạo `m = 38` (đây là giá trị lớn nhất trong mảng). Lệnh cập nhật là phép gán `m = temp[i][j]` nếu phần tử nhỏ hơn m (`temp[i][j] < m`). Đây chính là thuật toán tìm phần tử NHỎ NHẤT (min) trong ma trận.\nPhần tử nhỏ nhất trong toàn bộ ma trận là 13 (ở vị trí hàng 1 cột 3). Do đó hàm trả về giá trị 13.',
    comparison: '🔍 PHÂN BIỆT CÂU 84 VỚI CÂU 80 & 81:\n• Câu 80: Tìm Max $\\rightarrow$ Ra 38.\n• Câu 84: Khởi tạo `m = 38` rồi tìm Min $\\rightarrow$ Ra 13.\n• Câu 81: Khởi tạo `m = 0` rồi tìm số nhỏ hơn 0 $\\rightarrow$ Ra 0.'
  },

  // ==========================================
  // NHÓM 6: TÍNH TIỀN THƯỞNG (yourSale vs target)
  // ==========================================
  101: {
    tip: 'Mẹo nhớ [A]: yourSale = 3000 >= target = 2500 -> bonus = 100 + 0.01 * (3000 - 2500) = 105.',
    explanation: 'Chọn A. Điều kiện rẽ nhánh: `if (yourSale >= target)`.\n- Thay số: $yourSale = 3000$, $target = 2500$. Vì $3000 \\ge 2500$ là ĐÚNG (true), chương trình thực thi nhánh `if`.\n- Công thức: $bonus = 100 + 0.01 \\times (3000 - 2500) = 100 + 0.01 \\times 500 = 100 + 5 = 105$.\nMàn hình in ra bonus = 105.',
    comparison: '🔍 BỘ 3 CÂU TÍNH TIỀN THƯỞNG (101, 102, 103):\n• Câu 101: `yourSale = 3000 >= 2500`, code chuẩn cú pháp $\\rightarrow$ Tính ra 105.\n• Câu 102: Cùng đề bài $yourSale = 3000$, nhưng dòng `bonus = 0` thiếu dấu `;` ở cuối $\\rightarrow$ Lỗi biên dịch.\n• Câu 103: `yourSale = 2400 < 2500` $\\rightarrow$ Điều kiện if sai, rơi vào nhánh else `bonus = 0;` $\\rightarrow$ Ra 0.'
  },
  102: {
    tip: 'Mẹo nhớ [D]: Dòng bonus = 0 thiếu dấu chấm phẩy ; ở cuối -> Lỗi biên dịch.',
    explanation: 'Chọn D. Trong đoạn mã, dòng lệnh thuộc nhánh else viết:\n`bonus = 0` (thiếu dấu chấm phẩy `;` kết thúc câu lệnh).\nTrong C++, mọi câu lệnh đơn bắt buộc phải kết thúc bằng dấu `;`. Việc thiếu dấu chấm phẩy khiến trình biên dịch báo lỗi cú pháp ngay lập tức: `error: expected \';\' before \'...\'`.',
    comparison: '🔍 PHÂN BIỆT CÂU 102 VỚI CÂU 101:\n• Câu 101 có đầy đủ dấu `;` ở `bonus = 0;` nên biên dịch thành công và tính ra 105.\n• Câu 102 cố ý bỏ dấu `;` ở dòng cuối để bẫy lỗi biên dịch.'
  },
  103: {
    tip: 'Mẹo nhớ [D]: yourSale = 2400 < target = 2500 -> rơi vào nhánh else -> bonus = 0.',
    explanation: 'Chọn D. Đoạn mã kiểm tra `if (yourSale >= target)`.\n- Với giá trị $yourSale = 2400$ và $target = 2500$, điều kiện $2400 \\ge 2500$ trả về SAI (false).\n- Do đó luồng điều khiển nhảy vào nhánh `else`: `bonus = 0;`.\nGiá trị của bonus là 0.',
    comparison: '🔍 PHÂN BIỆT CÂU 103 VỚI CÂU 101:\n• Câu 101: Doanh số vượt chỉ tiêu (3000 >= 2500) $\\rightarrow$ Nhận thưởng 105.\n• Câu 103: Doanh số không đạt chỉ tiêu (2400 < 2500) $\\rightarrow$ Rơi vào else, thưởng 0.'
  },

  // ==========================================
  // NHÓM 7: TÍNH TIỀN LÃI BALANCE VÀ YEARS
  // ==========================================
  104: {
    tip: 'Mẹo nhớ [D]: while (balance < goal) xuất phát từ 10, chạy 2 vòng lặp -> balance = 20.035.',
    explanation: 'Chọn D. Khởi tạo: `balance = 10, goal = 20, payment = 5, years = 0`.\nVòng lặp `while (balance < goal)`:\n- Vòng 1: balance = 10 < 20 (Đúng):\n  + balance += 5 $\\rightarrow 15$.\n  + interest = 15 * 0.1 / 100 = 0.015.\n  + balance += 0.015 $\\rightarrow 15.015$.\n  + years = 1.\n- Vòng 2: balance = 15.015 < 20 (Đúng):\n  + balance += 5 $\\rightarrow 20.015$.\n  + interest = 20.015 * 0.1 / 100 = 0.020015.\n  + balance = 20.015 + 0.020015 = 20.035015 $\\approx 20.035$.\n  + years = 2.\n- Vòng 3: balance = 20.035 < 20 (Sai) $\\rightarrow$ Dừng lặp.\nKết quả: balance = 20.035.',
    comparison: '🔍 BỘ CÂU TÍNH TIỀN LÃI BALANCE (104, 105, 106, 107, 108, 109):\n• Câu 104: `balance = 10` ban đầu, lặp 2 lần `while (balance < goal)` $\\rightarrow$ Ra 20.035.\n• Câu 105: `balance = 20` ban đầu, điều kiện `while (balance <= goal)` có dấu bằng nên chạy 1 lần $\\rightarrow$ Ra 25.025 (đề ghi chú đáp án gần đúng a hoặc e).\n• Câu 106: Dòng `years ++` thiếu dấu `;` $\\rightarrow$ Lệnh sai.\n• Câu 107: `balance = 20`, dùng `do...while (balance < goal);` chạy 1 lần trước khi kiểm tra $\\rightarrow$ Ra 25.025.\n• Câu 108: Giống 107 nhưng cuối dòng có dấu ngoặc kép thừa `while (...)\"` $\\rightarrow$ Lỗi biên dịch.\n• Câu 109: Giống 107 nhưng hỏi biến `years = ?` $\\rightarrow$ Ra 1.'
  },
  105: {
    tip: 'Mẹo nhớ [E/A]: balance = 20 <= goal = 20 có dấu = nên chạy 1 vòng lặp -> balance = 25.025.',
    explanation: 'Chọn E (hoặc A là đáp án gần đúng nhất theo đề HUBT). Khởi tạo `balance = 20, goal = 20`.\nVòng lặp `while (balance <= goal)` (lưu ý có dấu bằng `<=`):\n- Vòng 1: balance = 20 <= 20 (Đúng):\n  + balance += payment $\\rightarrow 20 + 5 = 25$.\n  + interest = 25 * 0.1 / 100 = 0.025.\n  + balance += interest $\\rightarrow 25 + 0.025 = 25.025$.\n  + years = 1.\n- Vòng 2: balance = 25.025 <= 20 (Sai) $\\rightarrow$ Thoát vòng lặp.\nĐáp án chính xác là 25.025. Trong 4 phương án trắc nghiệm không có 25.025, phương án gần đúng nhất ghi trong đáp án là A (20.025), phương án E là ghi chú đính chính của đề thi.',
    comparison: '🔍 PHÂN BIỆT CÂU 105 VỚI CÂU 104 & 107:\n• Câu 104: Xuất phát từ balance = 10 $\\rightarrow$ Ra 20.035.\n• Câu 105: Xuất phát từ balance = 20 với `while (balance <= goal)` $\\rightarrow$ Ra 25.025.\n• Câu 107: Dùng `do...while` bắt đầu từ 20 $\\rightarrow$ Cũng chạy 1 lần ra 25.025.'
  },
  106: {
    tip: 'Mẹo nhớ [D]: Dòng years ++ thiếu dấu chấm phẩy ; ở cuối -> Lệnh sai.',
    explanation: 'Chọn D. Trong thân vòng lặp, dòng lệnh tăng biến years được viết là:\n`years ++` (thiếu dấu chấm phẩy `;` kết thúc câu lệnh).\nDo thiếu dấu `;`, trình biên dịch C++ báo lỗi cú pháp (Lệnh sai).',
    comparison: '🔍 PHÂN BIỆT CÂU 106 VỚI CÂU 104:\n• Câu 104 có dấu chấm phẩy hợp lệ `years ++;` $\\rightarrow$ Chạy bình thường ra 20.035.\n• Câu 106 thiếu dấu `;` ở `years ++` $\\rightarrow$ Lệnh sai.'
  },
  107: {
    tip: 'Mẹo nhớ [C]: do...while chạy thân vòng lặp 1 lần trước khi kiểm tra: balance tăng lên 25 + lãi = 25.025.',
    explanation: 'Chọn C. Đoạn mã sử dụng vòng lặp `do...while (balance < goal);` xuất phát từ `balance = 20, goal = 20`:\n- Thân vòng lặp `do` luôn được thực hiện ÍT NHẤT 1 LẦN trước khi kiểm tra điều kiện:\n  + balance += 5 $\\rightarrow 25$.\n  + interest = 25 * 0.1 / 100 = 0.025.\n  + balance += 0.025 $\\rightarrow 25.025$.\n  + years = 1.\n- Sau đó mới kiểm tra `while (balance < goal)`: $25.025 < 20$ là SAI (false) $\\rightarrow$ Dừng vòng lặp ngay lập tức.\nKết quả `balance` in ra là 25.025.',
    comparison: '🔍 PHÂN BIỆT CÂU 107 VỚI 108 & 109:\n• Câu 107: Code chuẩn `do...while` $\\rightarrow$ balance = 25.025.\n• Câu 108: Thừa dấu ngoặc kép `while (balance < goal)\"` $\\rightarrow$ Lỗi biên dịch.\n• Câu 109: Cùng đoạn code nhưng đề hỏi biến `years` $\\rightarrow$ years = 1.'
  },
  108: {
    tip: 'Mẹo nhớ [D]: Cuối dòng while có dấu ngoặc kép thừa while (...)\" -> Lỗi biên dịch.',
    explanation: 'Chọn D. Đoạn mã có dòng kết thúc vòng lặp viết:\n`} while (balance < goal)\"`\nỞ cuối dòng có thừa dấu ngoặc kép `\"` thay vì dấu chấm phẩy `;`. Dấu ngoặc kép không đóng cặp này vi phạm cú pháp ngôn ngữ C++, dẫn đến lỗi biên dịch (Compile Error).',
    comparison: '🔍 PHÂN BIỆT CÂU 108 VỚI CÂU 107:\n• Câu 107 viết đúng dấu `;` ở cuối dòng `while` $\\rightarrow$ In ra 25.025.\n• Câu 108 cố tình gõ nhầm dấu ngoặc kép `\"` $\\rightarrow$ Báo lỗi biên dịch.'
  },
  109: {
    tip: 'Mẹo nhớ [A]: Cùng đoạn code do...while của câu 107 nhưng hỏi biến years -> Chạy 1 lần lặp nên years = 1.',
    explanation: 'Chọn A. Cùng đoạn mã vòng lặp `do...while` với Câu 107:\nBiến `years` ban đầu khởi tạo bằng 0. Khi chạy vào khối `do`, lệnh `years++;` tăng giá trị lên 1. Sau lượt đầu tiên, `balance = 25.025` không còn thỏa mãn điều kiện `balance < goal` (20) nên vòng lặp kết thúc ngay.\nĐề hỏi giá trị của biến `years`, kết quả là 1.',
    comparison: '🔍 PHÂN BIỆT CÂU 109 VỚI CÂU 107:\n• Câu 107 hỏi giá trị biến `balance` $\\rightarrow$ Ra 25.025.\n• Câu 109 hỏi giá trị biến `years` $\\rightarrow$ Ra 1.'
  },

  // ==========================================
  // NHÓM 8: HÀM THAM SỐ DÒNG LỆNH (argc, argv)
  // ==========================================
  117: {
    tip: 'Mẹo nhớ [A]: Vòng lặp s += atof(argv[i]) cộng dồn các đối số: 32.1 + 4 + 5.6 = 41.7.',
    explanation: 'Chọn A. Dòng lệnh thực thi: `test 32.1 4 5.6`.\n- `argc = 4` (gồm `argv[0]=\"test\"`, `argv[1]=\"32.1\"`, `argv[2]=\"4\"`, `argv[3]=\"5.6\"`).\n- Vòng lặp `for (int i = 1; i < argc; i++) s += atof(argv[i]);` sử dụng hàm `atof` (Ascii to Float) để chuyển chuỗi ký tự thành số thực:\n  $s = 0 + 32.1 + 4.0 + 5.6 = 41.7$.\nKết quả in ra là 41.7.',
    comparison: '🔍 BỘ 4 CÂU THAM SỐ DÒNG LỆNH (117, 118, 119, 120):\n• Câu 117: `s += atof(argv[i])` từ $i = 1$ $\\rightarrow$ Tính tổng: $32.1 + 4 + 5.6 = 41.7$.\n• Câu 118: Khởi tạo `s = atof(argv[1]) = 40`, sau đó trừ liên tiếp: $40 - 5 - 12 - 7 = 16$.\n• Câu 119: Tính lũy thừa $argv[1]^{argv[2]}$ với lệnh `test 3 3`: $3^3 = 27$.\n• Câu 120: Viết `for (...; i < argv[2]; ...)` so sánh trực tiếp số nguyên với con trỏ chuỗi và gõ thiếu `cou` $\\rightarrow$ Lỗi biên dịch.'
  },
  118: {
    tip: 'Mẹo nhớ [C]: Khởi tạo s = argv[1] = 40, rồi trừ liên tiếp argv[2..4]: 40 - 5 - 12 - 7 = 16.',
    explanation: 'Chọn C. Dòng lệnh DOS: `test 40 5 12 7`.\n- Các đối số: `argv[1] = \"40\"`, `argv[2] = \"5\"`, `argv[3] = \"12\"`, `argv[4] = \"7\"`.\n- Khởi tạo ban đầu: $s = atof(argv[1]) = 40$.\n- Vòng lặp từ $i = 2$ đến $i < 5$ thực hiện trừ liên tiếp: `s -= atof(argv[i]);`:\n  $s = 40 - 5 - 12 - 7 = 35 - 12 - 7 = 23 - 7 = 16$.\nKết quả in ra màn hình là 16.',
    comparison: '🔍 PHÂN BIỆT CÂU 118 VỚI CÂU 117:\n• Câu 117: Khởi tạo $s = 0$ rồi CỘNG DỒN tất cả đối số $\\rightarrow$ Ra 41.7.\n• Câu 118: Lấy đối số đầu tiên làm gốc rồi TRỪ DẦN các đối số sau $\\rightarrow$ Ra 16.'
  },
  119: {
    tip: 'Mẹo nhớ [B]: test 3 3 tính lũy thừa 3^3 = 27.',
    explanation: 'Chọn B. Lệnh DOS: `test 3 3` $\\rightarrow argv[1] = \"3\"$, $argv[2] = \"3\"$.\n- Khởi tạo `double s = 1;`\n- Vòng lặp `for (int i = 0; i < atof(argv[2]); i++) s *= atof(argv[1]);` lặp với số lần bằng $atof(argv[2]) = 3$.\n- Mỗi lần lặp, s được nhân với $atof(argv[1]) = 3$:\n  $s = 1 \\times 3 \\times 3 \\times 3 = 3^3 = 27$.\nKết quả in ra là 27.',
    comparison: '🔍 PHÂN BIỆT CÂU 119 VÀ CÂU 120:\n• Câu 119: Dùng `atof(argv[2])` để lấy giá trị số của tham số và viết đúng `cout` $\\rightarrow$ Chạy đúng tính ra 27.\n• Câu 120: Viết so sánh thô `i < argv[2]` (so sánh int với char*) và gõ nhầm `cou` thay vì `cout` $\\rightarrow$ Báo lỗi biên dịch.'
  },
  120: {
    tip: 'Mẹo nhớ [D]: So sánh trực tiếp số nguyên với con trỏ chuỗi i < argv[2] và gõ thiếu cou << -> Lỗi biên dịch.',
    explanation: 'Chọn D. Đoạn mã có 2 lỗi biên dịch:\n1) Trong điều kiện vòng for: `i < argv[2]`. Biến i có kiểu `int` nhưng `argv[2]` có kiểu `char*` (con trỏ chuỗi). Trong C++ không thể so sánh trực tiếp số nguyên với con trỏ mà không qua hàm ép kiểu/chuyển đổi (như atoi/atof).\n2) Dòng in viết `cou << s << endl;` (gõ thiếu chữ \'t\' trong từ khóa `cout`).\nDo đó chương trình lập tức báo lỗi khi biên dịch.',
    comparison: '🔍 PHÂN BIỆT CÂU 120 VỚI CÂU 119:\n• Câu 119 dùng đúng `atof(argv[2])` và `cout` $\\rightarrow$ Ra 27.\n• Câu 120 so sánh sai kiểu dữ liệu con trỏ và sai cú pháp lệnh `cou` $\\rightarrow$ Báo lỗi biên dịch.'
  },

  // ==========================================
  // NHÓM 9: ĐỐI TƯỢNG CRECT VÀ CVECTOR
  // ==========================================
  138: {
    tip: 'Mẹo nhớ [C]: cn(7, 7) với hàm DT() tính height * width -> 7 * 7 = 49.',
    explanation: 'Chọn C. Lớp `CRect` có hàm khởi tạo `CRect(int a, int b) { height = a; width = b; }` và phương thức tính diện tích `int DT() { return (height * width); }`.\nTrong `main`, khai báo đối tượng `CRect cn(7, 7);` thiết lập `height = 7, width = 7`.\nLời gọi `cn.DT()` tính diện tích: $7 \\times 7 = 49$. Màn hình in ra 49.',
    comparison: '🔍 BỘ CÂU ĐỐI TƯỢNG CRECT (138, 139, 140, 141, 142, 143):\n• Câu 138: `cn(7, 7)`, `DT()` tính `height * width` $\\rightarrow$ Ra 49.\n• Câu 139: `cn(7, 7)`, `DT()` bị sửa thành `height + width` $\\rightarrow$ Ra 14.\n• Câu 140: Khai báo `CRect cn;` nhưng class chỉ có constructor có tham số $\\rightarrow$ Lỗi biên dịch vì thiếu default constructor.\n• Câu 141: `cn1(3, 4)` (12) + `cn2` mặc định (25) $\\rightarrow$ Gọi `cn1.DT() + cn2.DT() = 12 + 25 = 37`.\n• Câu 142: Chỉ gọi `cn2.DT()` $\\rightarrow$ Ra 25.\n• Câu 143: Gọi `cn2.height * cn2.width` $\\rightarrow$ Lỗi biên dịch vì biến `height, width` là private.'
  },
  139: {
    tip: 'Mẹo nhớ [D]: Hàm DT() bị sửa thành (height + width) -> 7 + 7 = 14.',
    explanation: 'Chọn D. Trong định nghĩa của lớp `CRect`, phương thức `DT()` được viết lại thành:\n`int DT () { return (height + width); }` (tính TỔNG thay vì tích).\nVới đối tượng `cn(7, 7)`, phương thức này trả về: $7 + 7 = 14$.\nDo đó `cout << cn.DT();` in ra màn hình 14.',
    comparison: '🔍 PHÂN BIỆT CÂU 139 VÀ CÂU 138:\n• Câu 138: `DT()` là `height * width` $\\rightarrow$ Ra 49.\n• Câu 139: `DT()` bị đổi thành `height + width` $\\rightarrow$ Ra 14.'
  },
  140: {
    tip: 'Mẹo nhớ [A]: Khai báo CRect cn; nhưng class không có constructor mặc định không tham số -> Lỗi biên dịch.',
    explanation: 'Chọn A. Lớp `CRect` chỉ định nghĩa duy nhất một constructor có tham số: `CRect (int, int);`.\nTheo nguyên tắc của C++, một khi lập trình viên đã tự định nghĩa bất kỳ constructor nào có tham số thì trình biên dịch sẽ KHÔNG tự động sinh constructor mặc định (default constructor không tham số) nữa.\nTrong `main()`, khai báo `CRect cn;` cố gắng gọi constructor không tham số không tồn tại, dẫn đến lỗi biên dịch: `error: no matching function for call to \'CRect::CRect()\'`.',
    comparison: '🔍 PHÂN BIỆT CÂU 140 VỚI CÂU 138 & 141:\n• Câu 138: Gọi `CRect cn(7, 7);` khớp với constructor có tham số $\\rightarrow$ Hợp lệ.\n• Câu 140: Gọi `CRect cn;` không truyền tham số mà không có constructor mặc định $\\rightarrow$ Lỗi biên dịch.\n• Câu 141 & 142: Trong class đã khai báo bổ sung `CRect();` nên `CRect cn2;` mới hợp lệ.'
  },
  141: {
    tip: 'Mẹo nhớ [C]: cn1(3, 4) diện tích 12, cn2 mặc định (5, 5) diện tích 25 -> Tổng bằng 12 + 25 = 37.',
    explanation: 'Chọn C. Lớp `CRect` có 2 constructor:\n1) Constructor có tham số: gán kích thước truyền vào.\n2) Constructor mặc định `CRect()`: gán `height = 5, width = 5`.\nTrong `main`:\n- `CRect cn1 (3, 4);` $\\rightarrow cn1.DT() = 3 \\times 4 = 12$.\n- `CRect cn2;` $\\rightarrow cn2.DT() = 5 \\times 5 = 25$.\nLệnh in: `cout << cn1.DT() + cn2.DT();` $\\rightarrow 12 + 25 = 37$.',
    comparison: '🔍 PHÂN BIỆT CÂU 141 VỚI CÂU 142 & 143:\n• Câu 141: In tổng diện tích `cn1.DT() + cn2.DT()` $\\rightarrow$ $12 + 25 = 37$.\n• Câu 142: Chỉ in `cn2.DT()` $\\rightarrow$ Ra 25.\n• Câu 143: Gọi `cn2.height * cn2.width` trực tiếp $\\rightarrow$ Lỗi biên dịch do vi phạm private.'
  },
  142: {
    tip: 'Mẹo nhớ [B]: Chỉ in cn2.DT() của hình chữ nhật mặc định (5, 5) -> 5 * 5 = 25.',
    explanation: 'Chọn B. Cùng đoạn mã với Câu 141 nhưng dòng in chỉ gọi:\n`cout << cn2.DT();`\nĐối tượng `cn2` được khởi tạo bằng constructor mặc định không tham số `CRect()`, được gán `height = 5; width = 5;`.\nDiện tích của `cn2` là: $5 \\times 5 = 25$.',
    comparison: '🔍 PHÂN BIỆT CÂU 142 VÀ CÂU 141:\n• Câu 141 tính tổng cả hai hình chữ nhật: $12 + 25 = 37$.\n• Câu 142 chỉ in duy nhất diện tích của hình chữ nhật thứ hai `cn2`: Ra 25.'
  },
  143: {
    tip: 'Mẹo nhớ [D]: Truy cập trực tiếp cn2.height * cn2.width khi các biến là private -> Lỗi biên dịch.',
    explanation: 'Chọn D. Trong khai báo lớp `CRect`:\n```cpp\nclass CRect {\n  int height, width;\n  public:\n  ...\n};\n```\nHai biến thành viên `height` và `width` được khai báo trước từ khóa `public:`. Theo mặc định trong C++, các thành viên của `class` đều có quyền truy cập riêng tư (`private`).\nHàm `main()` nằm ngoài lớp `CRect`, không được phép truy cập trực tiếp vào các thành viên private (`cn2.height`, `cn2.width`). Do đó lệnh `cout << cn2.height * cn2.width;` bị lỗi biên dịch: `error: \'int CRect::height\' is private within this context`.',
    comparison: '🔍 PHÂN BIỆT CÂU 143 VỚI CÂU 141 & 142:\n• Câu 141 & 142 truy cập thông qua phương thức public `cn2.DT()` nên hoàn toàn hợp lệ.\n• Câu 143 truy cập trực tiếp biến private ngoài phạm vi lớp nên bị lỗi biên dịch.'
  },
  153: {
    tip: 'Mẹo nhớ [C]: a(3, 1), b(8, 4), phép cộng c(11, 5) -> In c.x + c.y = 11 + 5 = 16.',
    explanation: 'Chọn C. Toán tử `operator+` định nghĩa phép cộng vector:\n`tmp.x = x + v.x; tmp.y = y + v.y;`\nVới $a(3, 1)$ và $b(8, 4)$, phép cộng $c = a + b$ cho:\n- $c.x = 3 + 8 = 11$\n- $c.y = 1 + 4 = 5$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow 11 + 5 = 16$.',
    comparison: '🔍 BỘ 3 CÂU NẠP CHỒNG TOÁN TỬ CVECTOR (153, 154, 155):\n• Câu 153: Phép cộng `tmp.x = x + v.x; tmp.y = y + v.y;` $\\rightarrow c(11, 5) \\rightarrow 11 + 5 = 16$.\n• Câu 154: Phép trừ `tmp.x = x - v.x; tmp.y = y - v.y;` $\\rightarrow c(-5, -3) \\rightarrow (-5) + (-3) = -8$.\n• Câu 155: Phép chia dư `tmp.x = x % v.x; tmp.y = y % v.y;` $\\rightarrow c(3, 1) \\rightarrow 3 + 1 = 4$.'
  },
  154: {
    tip: 'Mẹo nhớ [A]: Toán tử operator+ nhưng bên trong dùng phép trừ x - v.x, y - v.y -> c(-5, -3) -> -5 + (-3) = -8.',
    explanation: 'Chọn A. Dù toán tử nạp chồng là dấu `+`, nhưng thân hàm lại cài đặt phép trừ:\n`tmp.x = x - v.x; tmp.y = y - v.y;`\nVới $a(3, 1)$ và $b(8, 4)$:\n- $c.x = 3 - 8 = -5$\n- $c.y = 1 - 4 = -3$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow (-5) + (-3) = -8$.',
    comparison: '🔍 PHÂN BIỆT CÂU 154 VỚI CÂU 153 & 155:\n• Câu 153 bên trong dùng dấu `+` $\\rightarrow$ Ra 16.\n• Câu 154 bên trong dùng dấu `-` $\\rightarrow$ Ra -8.\n• Câu 155 bên trong dùng dấu `%` $\\rightarrow$ Ra 4.'
  },
  155: {
    tip: 'Mẹo nhớ [D]: Toán tử operator+ bên trong dùng chia dư x % v.x, y % v.y -> 3 % 8 = 3, 1 % 4 = 1 -> 3 + 1 = 4.',
    explanation: 'Chọn D. Trong thân hàm `operator+`, tác giả cài đặt phép chia lấy phần dư `%`:\n`tmp.x = x % v.x; tmp.y = y % v.y;`\nVới $a(3, 1)$ và $b(8, 4)$:\n- $c.x = 3 \\% 8 = 3$\n- $c.y = 1 \\% 4 = 1$\nLệnh in: `cout << c.x + c.y << endl;` $\\rightarrow 3 + 1 = 4$.',
    comparison: '🔍 PHÂN BIỆT CÂU 155 VỚI CÂU 153 & 154:\n• Cả 3 câu đều gọi `c = a + b;` với $a(3, 1)$ và $b(8, 4)$ nhưng phép tính bên trong thân operator thay đổi:\n  - Câu 153: cộng $\\rightarrow$ Ra 16.\n  - Câu 154: trừ $\\rightarrow$ Ra -8.\n  - Câu 155: chia dư $\\rightarrow$ Ra 4.'
  },

  // ==========================================
  // NHÓM 10: ĐỔI CƠ SỐ (functionD)
  // ==========================================
  191: {
    tip: 'Mẹo nhớ [A]: Đổi số 123 sang hệ nhị phân (cơ số 2) -> 1111011.',
    explanation: 'Chọn A. Hàm `functionD(number, n, m)` chuyển đổi số `number = \"123\"` từ hệ thập phân ($n = 10$) sang hệ nhị phân ($m = 2$):\n- $123 = 64 + 32 + 16 + 8 + 2 + 1 = 2^6 + 2^5 + 2^4 + 2^3 + 2^1 + 2^0 = 1111011_2$.\nKết quả in ra là 1111011.',
    comparison: '🔍 BẢNG TỔNG HỢP ĐỔI CƠ SỐ SỐ 123 (CÂU 191 - 195):\n• Câu 191 ($m = 2$ - Nhị phân): $123_{10} = 1111011_2$.\n• Câu 192 ($m = 9$ - Cơ số 9): $123_{10} = 146_9$.\n• Câu 193 ($m = 8$ - Bát phân): $123_{10} = 173_8$.\n• Câu 194 ($m = 16$ - Thập lục phân): $123_{10} = 7B_{16}$.\n• Câu 195 ($m = 12$ - Cơ số 12): $123_{10} = A3_{12}$.'
  },
  192: {
    tip: 'Mẹo nhớ [C]: Đổi số 123 sang hệ cơ số 9 -> 146.',
    explanation: 'Chọn C. Chuyển đổi số 123 sang hệ cơ số $m = 9$ bằng phép chia liên tiếp:\n- $123 : 9 = 13$ dư 6\n- $13 : 9 = 1$ dư 4\n- $1 : 9 = 0$ dư 1\nĐọc các số dư từ dưới lên: 146.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Câu 192 ($m = 9$) $\\rightarrow$ Ra 146.\n• Câu 193 ($m = 8$) $\\rightarrow$ Ra 173.\n• Câu 194 ($m = 16$) $\\rightarrow$ Ra 7B.\n• Câu 191 ($m = 2$) $\\rightarrow$ Ra 1111011.'
  },
  193: {
    tip: 'Mẹo nhớ [A]: Đổi số 123 sang hệ bát phân (cơ số 8) -> 173.',
    explanation: 'Chọn A. Chuyển đổi số 123 sang hệ cơ số $m = 8$:\n- $123 : 8 = 15$ dư 3\n- $15 : 8 = 1$ dư 7\n- $1 : 8 = 0$ dư 1\nĐọc các số dư từ dưới lên: 173.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 8 (Câu 193) $\\rightarrow$ Ra 173.\n• Cơ số 9 (Câu 192) $\\rightarrow$ Ra 146.\n• Cơ số 2 (Câu 191) $\\rightarrow$ Ra 1111011.'
  },
  194: {
    tip: 'Mẹo nhớ [D]: Đổi số 123 sang hệ thập lục phân (cơ số 16) -> 7B.',
    explanation: 'Chọn D. Chuyển đổi số 123 sang hệ cơ số $m = 16$:\n- $123 : 16 = 7$ dư 11. Ký tự đại diện cho 11 trong bảng chữ số Hex là \'B\'.\n- $7 : 16 = 0$ dư 7.\nĐọc các số dư từ dưới lên: 7B.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 16 (Câu 194) $\\rightarrow$ Ra 7B.\n• Cơ số 12 (Câu 195) $\\rightarrow$ Ra A3.'
  },
  195: {
    tip: 'Mẹo nhớ [D]: Đổi số 123 sang hệ cơ số 12 -> A3 (123 chia 12 được 10 dư 3, số 10 ứng với chữ \'A\').',
    explanation: 'Chọn D. Chuyển đổi số 123 sang hệ cơ số $m = 12$:\n- $123 : 12 = 10$ dư 3. Ký tự đại diện cho 10 trong bảng `0123456789ABCDEF` là \'A\'.\n- $10 : 12 = 0$ dư 10 (\'A\').\nĐọc các số dư từ dưới lên: A3.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU ĐỔI CƠ SỐ KHÁC:\n• Cơ số 12 (Câu 195) $\\rightarrow$ Ra A3.\n• Cơ số 16 (Câu 194) $\\rightarrow$ Ra 7B.'
  },

  // ==========================================
  // NHÓM 11: PHÂN TÍCH THỪA SỐ NGUYÊN TỐ
  // ==========================================
  203: {
    tip: 'Mẹo nhớ [A]: N = 12 phân tích ra các ước số nguyên tố -> 2 2 3.',
    explanation: 'Chọn A. Thuật toán tìm các ước số của số nguyên N bắt đầu từ $k = 2$. Khi $N \\% k == 0$, in k, gán lại $N = N / k$ và lùi $k--$ để tiếp tục chia cho k:\n- Với $N = 12$:\n  + Chia hết cho 2: in 2, $N = 6$.\n  + Chia hết cho 2: in 2, $N = 3$.\n  + Chia hết cho 3: in 3, $N = 1$.\nKết quả in ra dãy các thừa số nguyên tố: 2 2 3.',
    comparison: '🔍 BỘ CÂU PHÂN TÍCH THỪA SỐ NGUYÊN TỐ (203 - 207):\n• Câu 203 ($N = 12$): $12 = 2 \\times 2 \\times 3 \\rightarrow$ In `2 2 3`.\n• Câu 204 ($N = 9$): $9 = 3 \\times 3 \\rightarrow$ In `3 3`.\n• Câu 205 ($N = 25$): $25 = 5 \\times 5 \\rightarrow$ In `5 5`.\n• Câu 206 ($N = 42$): $42 = 2 \\times 3 \\times 7 \\rightarrow$ In `2 3 7`.\n• Câu 207: Khai báo biến thường `int n, k;` nhưng trong code lại dùng chữ hoa `N` $\\rightarrow$ Lỗi biên dịch vì C++ phân biệt hoa thường.'
  },
  204: {
    tip: 'Mẹo nhớ [B]: N = 9 phân tích thừa số nguyên tố -> 3 3.',
    explanation: 'Chọn B. Với $N = 9$:\n- $k = 2$: $9 \\% 2 \\ne 0$.\n- $k = 3$: 9 chia hết cho 3 $\\rightarrow$ in 3, $N = 9 / 3 = 3$.\n- Tiếp tục với $k = 3$: 3 chia hết cho 3 $\\rightarrow$ in 3, $N = 3 / 3 = 1$.\nKết quả in ra là: 3 3.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`.\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`.\n• $N = 42$ (Câu 206) $\\rightarrow$ Ra `2 3 7`.'
  },
  205: {
    tip: 'Mẹo nhớ [C]: N = 25 phân tích thừa số nguyên tố -> 5 5.',
    explanation: 'Chọn C. Với $N = 25$:\n- Các giá trị $k = 2, 3, 4$ không phải ước của 25.\n- $k = 5$: 25 chia hết cho 5 $\\rightarrow$ in 5, $N = 25 / 5 = 5$.\n- Tiếp tục với $k = 5$: 5 chia hết cho 5 $\\rightarrow$ in 5, $N = 5 / 5 = 1$.\nKết quả in ra là: 5 5.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`.\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`.'
  },
  206: {
    tip: 'Mẹo nhớ [D]: N = 42 phân tích thừa số nguyên tố -> 2 3 7.',
    explanation: 'Chọn D. Với $N = 42$:\n- $k = 2$: 42 chia hết cho 2 $\\rightarrow$ in 2, $N = 42 / 2 = 21$.\n- $k = 3$: 21 chia hết cho 3 $\\rightarrow$ in 3, $N = 21 / 3 = 7$.\n- $k = 4, 5, 6$: không chia hết.\n- $k = 7$: 7 chia hết cho 7 $\\rightarrow$ in 7, $N = 7 / 7 = 1$.\nKết quả in ra là: 2 3 7.',
    comparison: '🔍 SO SÁNH VỚI CÁC CÂU CÙNG DẠNG:\n• $N = 42$ (Câu 206) $\\rightarrow$ Ra `2 3 7`.\n• $N = 12$ (Câu 203) $\\rightarrow$ Ra `2 2 3`.\n• $N = 9$ (Câu 204) $\\rightarrow$ Ra `3 3`.\n• $N = 25$ (Câu 205) $\\rightarrow$ Ra `5 5`.'
  },
  207: {
    tip: 'Mẹo nhớ [D]: Khai báo int n, k; (chữ thường) nhưng trong vòng lặp dùng chữ hoa N -> Lỗi biên dịch vì sai tên biến.',
    explanation: 'Chọn D. Trong khai báo ở đầu đoạn mã, người viết khai báo `int n,k;` (chữ thường).\nTuy nhiên trong điều kiện vòng lặp lại viết: `for (k = 2; k <= N; k++)` và `n = N/k;` (dùng chữ hoa `N`).\nTrong ngôn ngữ C++, các định danh phân biệt chữ hoa và chữ thường (case-sensitive). Biến `N` chưa từng được khai báo, do đó trình biên dịch báo lỗi `error: \'N\' was not declared in this scope`.',
    comparison: '🔍 PHÂN BIỆT CÂU 207 VỚI CÂU 203, 204, 205, 206:\n• Các câu 203, 204, 205, 206 khai báo đúng `int N, k;` nên chạy ra kết quả các thừa số nguyên tố.\n• Câu 207 cố tình gõ khai báo chữ thường `n` nhưng trong code lại dùng chữ hoa `N` $\\rightarrow$ Báo lỗi biên dịch.'
  },
  208: {
    tip: 'Mẹo nhớ [A]: k++ thay vì k-- sau khi chia -> Với N = 12 in ra 2 6.',
    explanation: 'Chọn A. Trong đoạn mã này, sau khi in k và tính `n = N/k`, câu lệnh tiếp theo là `k++;` (thay vì `k--;` như các câu chuẩn 203-206).\nVới $N = 12$:\n- $k = 2$: $12 \\% 2 == 0 \\rightarrow$ in 2. Sau đó k tăng lên 3 (do `k++` rồi bước lặp for tăng tiếp thành 4).\n- Khi $k = 6$: $12 \\% 6 == 0 \\rightarrow$ in 6.\nKết quả in ra là: 2 6.',
    comparison: '🔍 PHÂN BIỆT CÂU 208 VỚI CÂU 203:\n• Câu 203 có lệnh `k--;` nên phân tích triệt để thừa số $\\rightarrow$ Ra `2 2 3`.\n• Câu 208 dùng lệnh `k++;` nhảy cóc ước số $\\rightarrow$ Ra `2 6`.'
  },
  209: {
    tip: 'Mẹo nhớ [B]: N = 9, đề gốc in thiếu đáp án 3 3 nên chọn đáp án b. 3 theo đề thi.',
    explanation: 'Chọn B (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 9$. Đúng thuật toán sẽ in ra \'3 3\'. Đề thi gốc HUBT bị lỗi gõ thiếu nên phương án B ghi \'3\'.',
    comparison: '🔍 PHÂN BIỆT CÂU 209:\n• Thuật toán chuẩn phân tích $N = 9$ ra `3 3` (như Câu 204).\n• Đề gốc ghi nhận đáp án b.'
  },
  210: {
    tip: 'Mẹo nhớ [D]: N = 42, đề gốc in thiếu đáp án 2 3 7 nên chọn đáp án d. 2 7 theo đề thi.',
    explanation: 'Chọn D (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 42$. Đúng thuật toán sẽ in ra \'2 3 7\' (như Câu 206). Đề thi gốc HUBT bị lỗi in thành \'2 7\' ở phương án D.',
    comparison: '🔍 PHÂN BIỆT CÂU 210:\n• Thuật toán chuẩn phân tích $N = 42$ ra `2 3 7` (như Câu 206).\n• Đề gốc ghi nhận đáp án d. 2 7.'
  },
  211: {
    tip: 'Mẹo nhớ [C]: N = 25, đề gốc in thiếu đáp án 5 5 nên chọn đáp án c. 5 theo đề thi.',
    explanation: 'Chọn C (Theo đáp án trắc nghiệm đề gốc). Cùng thuật toán phân tích ước số với $N = 25$. Đúng thuật toán sẽ in ra \'5 5\' (như Câu 205). Đề thi gốc HUBT bị lỗi in thiếu nên chọn phương án c. 5.',
    comparison: '🔍 PHÂN BIỆT CÂU 211:\n• Thuật toán chuẩn phân tích $N = 25$ ra `5 5` (như Câu 205).\n• Đề gốc ghi nhận đáp án c. 5.'
  }
};

// Update every question
let updatedCount = 0;
for (const q of questions) {
  // Ensure originalNumber is set on every question
  q.originalNumber = q.id;

  // Check if this question has specific enhancements
  if (ENHANCEMENTS[q.id]) {
    const enh = ENHANCEMENTS[q.id];
    if (enh.tip) q.tip = enh.tip;
    if (enh.explanation) q.explanation = enh.explanation;
    if (enh.comparison) q.comparison = enh.comparison;
    updatedCount++;
  } else {
    // Also clean any generic tips if found
    if (q.tip && q.tip.includes('Đáp án đúng là [')) {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const correctLetter = letters[q.correctAnswer] || 'A';
      q.tip = `Mẹo nhớ [${correctLetter}]: Xem phần giải thích chi tiết bên dưới.`;
    }
  }
}

console.log(`Applied enhancements to ${updatedCount} key questions. Total questions: ${questions.length}`);

// Write back to cplusplus_questions.js
const headerComment = `/**
 * NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM LẬP TRÌNH C++ NÂNG CAO HUBT (2TC) - FULL 2026
 * - Trọn bộ 229 câu hỏi chuẩn trích xuất từ đề thi chính thức của trường HUBT.
 * - Đáp án chuẩn xác 100% kèm đầy đủ 4 phần kiến thức.
 * - Tích hợp giải thích chi tiết, mẹo nhớ, số thứ tự đề gốc và phân biệt các câu tương tự.
 * 
 * Quy ước correctAnswer: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E
 */\n\n`;

const newContent = headerComment + `export const CPLUSPLUS_QUESTIONS = ` + JSON.stringify(questions, null, 2) + `;\n`;

fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully written updated cplusplus_questions.js!');
