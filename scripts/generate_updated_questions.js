import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read current ma_nguon_mo_questions.js
const currentFilePath = path.join(__dirname, '../src/data/ma_nguon_mo_questions.js');
const currentFileContent = fs.readFileSync(currentFilePath, 'utf-8');

// Parse MA_NGUON_MO_QUESTIONS from the file
const jsonMatch = currentFileContent.match(/export const MA_NGUON_MO_QUESTIONS = (\[[\s\S]*\]);/);
if (!jsonMatch) {
  console.error("Could not find MA_NGUON_MO_QUESTIONS array in file");
  process.exit(1);
}

const questions = JSON.parse(jsonMatch[1]);
console.log(`Loaded ${questions.length} questions from current file.`);

// Map of explanation by Dataset Question ID
const explanationsMap = {
  // --- PHẦN I: BẢN QUYỀN, GIẤY PHÉP, NỀN TẢNG CĂN BẢN (Câu 1 – Câu 55) ---
  1: {
    exp: "Bản quyền truyền thống (Copyright) hạn chế sao chép và phân phối. Phong trào Copyleft ra đời ngược lại: sử dụng luật bản quyền để bảo vệ quyền tự do sử dụng, chỉnh sửa và phân phối lại. Do đó, quan niệm nói Copyleft cấm sao chép, chỉnh sửa là hoàn toàn trái ngược với bản chất của nó.",
    tip: "Mẹo nhớ: Copyleft dùng Copyright để bảo vệ quyền tự do chia sẻ & mã nguồn mở."
  },
  2: {
    exp: "Biểu tượng chính thức của phong trào Copyleft là ký hiệu chữ C quay ngược đặt bên trong một vòng tròn (🄯), mang hàm ý đảo ngược lại bản quyền thông thường.",
    tip: "Mẹo nhớ: Copyleft = chữ C quay ngược 🄯 trong vòng tròn."
  },
  3: {
    exp: "Bản quyền tác giả truyền thống (Copyright) theo chuẩn quốc tế dùng biểu tượng chữ C in hoa xuôi đặt trong vòng tròn (©).",
    tip: "Mẹo nhớ: Copyright truyền thống = ký hiệu ©."
  },
  4: {
    exp: "Trong bộ OpenOffice, ứng dụng đảm nhiệm soạn thảo văn bản thô và định dạng văn bản là OpenOffice Writer, đảm đương vai trò giống như Microsoft Word.",
    tip: "Mẹo nhớ: OpenOffice Writer tương đương Microsoft Word (soạn thảo văn bản)."
  },
  5: {
    exp: "OpenOffice Impress chứa các công cụ thiết kế slide, trình diễn trực quan và hiệu ứng chuyển cảnh, tương đương tính năng của Microsoft PowerPoint.",
    tip: "Mẹo nhớ: OpenOffice Impress tương đương PowerPoint (trình chiếu/slide)."
  },
  6: {
    exp: "OpenOffice Calc thiết kế theo dạng trang tính bảng ô lưới để xử lý dữ liệu và tính toán công thức toán học, đóng vai trò như Microsoft Excel.",
    tip: "Mẹo nhớ: OpenOffice Calc tương đương Microsoft Excel (bảng tính)."
  },
  7: {
    exp: "OpenOffice Draw là trình vẽ sơ đồ và xử lý đồ họa vector độc lập. Bộ ứng dụng văn phòng cơ bản của Microsoft Office không có một thành phần tách rời hoàn toàn tương đương (chỉ có MS Visio là phần mềm mua thêm ngoài gói tiêu chuẩn).",
    tip: "Mẹo nhớ: OpenOffice Draw vẽ vector/sơ đồ, MS Office chuẩn không có thành phần tương đương."
  },
  8: {
    exp: "OpenOffice Base là giao diện đồ họa quản trị cơ sở dữ liệu quan hệ, bảng biểu và báo cáo dữ liệu, tương ứng với Microsoft Access.",
    tip: "Mẹo nhớ: OpenOffice Base tương đương Microsoft Access (CSDL)."
  },
  9: {
    exp: "OpenOffice Math là trình tạo và biên tập công thức toán học độc lập, có thể nhúng vào các tài liệu khác. Trong MS Office không phát hành phần mềm độc lập như vậy mà chỉ có công cụ Equation Editor tích hợp ngầm bên trong.",
    tip: "Mẹo nhớ: OpenOffice Math là trình soạn công thức toán học độc lập."
  },
  10: {
    exp: "Mail server Zimbra phát hành mã nguồn mở hoàn toàn, có phiên bản cộng đồng miễn phí tải về tự triển khai. Ngược lại, Exchange là của Microsoft và MDaemon thuộc Alt-N Technologies đều là phần mềm đóng tính phí.",
    tip: "Mẹo nhớ: Zimbra là Mail Server mã nguồn mở miễn phí; Exchange & MDaemon là phần mềm đóng trả phí."
  },
  11: {
    exp: "Microsoft Exchange Server đắt nhất vì đòi hỏi phải mua bản quyền hệ điều hành Windows Server, phí bản quyền máy chủ Exchange Server và giấy phép truy cập người dùng (Client Access License - CAL) cho từng tài khoản.",
    tip: "Mẹo nhớ: MS Exchange Server đắt nhất do phí bản quyền Windows Server + Exchange + CAL."
  },
  12: {
    exp: "Khái niệm MUA (Mail User Agent) dùng để chỉ phần mềm máy trạm tương tác trực tiếp với người dùng (như Thunderbird, Outlook), chịu trách nhiệm soạn thảo văn bản, gửi mail lên máy chủ và lấy mail về hiển thị.",
    tip: "Mẹo nhớ: MUA (Mail User Agent) = Client gửi/nhận mail (Thunderbird, Outlook)."
  },
  13: {
    exp: "Giao thức chuẩn mạng Internet dùng để gửi thư điện tử đi giữa client với server và giữa server với server gọi là Simple Mail Transfer Protocol (SMTP).",
    tip: "Mẹo nhớ: Gửi thư = SMTP (Simple Mail Transfer Protocol)."
  },
  14: {
    exp: "Gói phần mềm XAMPP thiết lập cấu hình mặc định thư mục gốc để nạp và biên dịch mã nguồn chạy trang web localhost tại đường dẫn thư mục htdocs.",
    tip: "Mẹo nhớ: Thư mục gốc web của XAMPP là htdocs."
  },
  15: {
    exp: "Gói phần mềm máy chủ ảo AppServ khi cài đặt sẽ định tuyến thư mục gốc chứa các file mã nguồn web cục bộ vào thư mục www.",
    tip: "Mẹo nhớ: Thư mục gốc web của AppServ là www (khác với XAMPP là htdocs)."
  },
  16: {
    exp: "phpMyAdmin là giao diện web viết bằng ngôn ngữ PHP, mục đích giúp quản trị viên quản lý, truy vấn, import/export cơ sở dữ liệu MySQL mà không cần gõ lệnh console.",
    tip: "Mẹo nhớ: phpMyAdmin = Giao diện web quản trị MySQL viết bằng PHP."
  },
  17: {
    exp: "Theo chuẩn giao thức mạng của IANA, dịch vụ truyền tải siêu văn bản web không mã hóa HTTP chạy trên cổng mạng mặc định là cổng 80.",
    tip: "Mẹo nhớ: Cổng chuẩn HTTP = 80 (HTTPS = 443)."
  },
  18: {
    exp: "Máy chủ nhận thư điện tử đến hoạt động dựa trên 2 giao thức cốt lõi là POP3 (tải thư về rồi xóa trên server) và IMAP (đồng bộ hóa trạng thái thư trên server).",
    tip: "Mẹo nhớ: Giao thức nhận thư = POP3 & IMAP."
  },
  19: {
    exp: "Hai giao thức chuẩn mực dùng để nhận và truy xuất thư từ hộp thư người dùng là POP3 cùng với IMAP.",
    tip: "Mẹo nhớ: Nhận thư = POP3 và IMAP (còn SMTP dùng để gửi)."
  },
  20: {
    exp: "Trên thực tế, Apache, IIS (Internet Information Services) và Sun Java System Web Server đều là những phần mềm web server có thật và từng được phát hành rộng rãi.",
    tip: "Mẹo nhớ: Apache, IIS, Sun Java System Web Server đều là web server có thật."
  },
  21: {
    exp: "Máy chủ IIS do Microsoft phát triển chạy trên nền Windows Server, hỗ trợ tốt nhất và nguyên bản cho ngôn ngữ kịch bản ASP và nền tảng ASP.NET (.asp, .aspx).",
    tip: "Mẹo nhớ: IIS của Microsoft chuyên chạy ASP/ASP.NET."
  },
  22: {
    exp: "Máy chủ web Apache HTTP Server thường được tích hợp phổ biến nhất để phân tích và thông dịch các trang web viết bằng ngôn ngữ kịch bản mã nguồn mở PHP.",
    tip: "Mẹo nhớ: Apache kết hợp phổ biến nhất với ngôn ngữ PHP."
  },
  23: {
    exp: "Sun Java System Web Server được hãng Sun Microsystems xây dựng để chạy các ứng dụng Java phía máy chủ, cụ thể là công nghệ kịch bản Java Server Pages (.jsp).",
    tip: "Mẹo nhớ: Sun Java Web Server chuyên chạy ứng dụng Java/JSP."
  },
  24: {
    exp: "Slackware là một trong những bản phân phối Linux mã nguồn mở đầu tiên còn duy trì đến nay. Các hệ điều hành AIX (IBM), HP-UX (HP) và Solaris (Sun) đều là hệ điều hành UNIX độc quyền thương mại.",
    tip: "Mẹo nhớ: Slackware là bản phân phối Linux nguồn mở; AIX, HP-UX, Solaris là Unix thương mại."
  },
  25: {
    exp: "Trọng tâm cấu trúc kiến trúc hệ điều hành Linux chia làm các tầng: tầng cốt lõi nằm ở mức thấp nhất điều khiển phần cứng, quản lý bộ nhớ và tiến trình được gọi là Kernel (nhân hệ điều hành).",
    tip: "Mẹo nhớ: Tầng cốt lõi thấp nhất của Linux là Kernel (Nhân)."
  },
  26: {
    exp: "Mọi giấy phép mã nguồn mở chuẩn đều có điều khoản miễn trừ trách nhiệm (phần mềm được chia sẻ \"như nguyên trạng\" - AS IS), nghĩa là tác giả không chịu trách nhiệm hay nghĩa vụ bảo hành cho rủi ro khi vận hành.",
    tip: "Mẹo nhớ: Giấy phép nguồn mở luôn có điều khoản miễn trừ trách nhiệm (AS IS, không bảo hành)."
  },
  27: {
    exp: "LibreOffice phân nhánh từ OpenOffice và được The Document Foundation phát hành hoàn toàn dưới giấy phép mã nguồn mở. Microsoft Office là phần mềm độc quyền.",
    tip: "Mẹo nhớ: LibreOffice là bộ ứng dụng văn phòng mã nguồn mở miễn phí."
  },
  28: {
    exp: "Dự án hệ thống cửa sổ đồ họa XFree86 (nền tảng giao diện cho các hệ điều hành dạng Unix) ban đầu sử dụng giấy phép dạng BSD phóng khoáng.",
    tip: "Mẹo nhớ: XFree86 sử dụng giấy phép kiểu BSD."
  },
  29: {
    exp: "Trình chỉnh sửa ảnh GIMP (GNU Image Manipulation Program) là một phần quan trọng thuộc dự án GNU, do đó nó bắt buộc sử dụng giấy phép GNU GPL.",
    tip: "Mẹo nhớ: GIMP thuộc dự án GNU -> Giấy phép GNU GPL."
  },
  30: {
    exp: "Trình duyệt Mozilla Firefox do tổ chức Mozilla Foundation phát triển và sử dụng giấy phép do chính họ xây dựng là MPL (Mozilla Public License).",
    tip: "Mẹo nhớ: Firefox dùng giấy phép MPL (Mozilla Public License)."
  },
  31: {
    exp: "Tổ chức Apache Software Foundation quản lý và phát hành máy chủ Apache Web Server dưới giấy phép riêng của tổ chức là Apache License.",
    tip: "Mẹo nhớ: Apache HTTP Server dùng giấy phép Apache License."
  },
  32: {
    exp: "Hệ quản trị nội dung NukeViet được cộng đồng lập trình viên Việt Nam xây dựng toàn bộ mã nguồn bằng ngôn ngữ PHP và lưu trữ dữ liệu trên hệ CSDL MySQL.",
    tip: "Mẹo nhớ: NukeViet viết bằng PHP, CSDL MySQL."
  },
  33: {
    exp: "NukeViet là phần mềm thuần nguồn mở được đóng gói và phát hành dựa trên bộ giấy phép tự do GNU/GPL.",
    tip: "Mẹo nhớ: NukeViet phát hành theo giấy phép GNU/GPL."
  },
  34: {
    exp: "Joomla là một hệ quản trị nội dung mã nguồn mở (CMS) hoàn toàn miễn phí, cho phép người dùng tự do tải về xây dựng website mà không phải trả phí bản quyền phần mềm.",
    tip: "Mẹo nhớ: Joomla là CMS mã nguồn mở miễn phí."
  },
  35: {
    exp: "Quy trình chuẩn để triển khai một hệ thống Moodle hoàn chỉnh thường chia làm 4 công đoạn logic: chuẩn bị hạ tầng → cài đặt cấu hình → tạo dữ liệu/phân quyền → duy trì và hỗ trợ.",
    tip: "Mẹo nhớ: 4 bước Moodle: Chuẩn bị hạ tầng -> Cài đặt -> Phân quyền người dùng -> Vận hành/Hỗ trợ."
  },
  36: {
    exp: "Khâu khởi đầu của việc triển khai Moodle (Bước 1) là chuẩn bị không gian lưu trữ và máy chủ, bao gồm việc mua tên miền, đăng ký web hosting hoặc thiết lập môi trường máy chủ cục bộ.",
    tip: "Mẹo nhớ: Bước 1 Moodle: Chuẩn bị máy chủ/hosting và tên miền."
  },
  37: {
    exp: "Thông tư 20/2014/TT-BTTTT quy định các bản phân phối Linux nguồn mở ưu tiên dùng trong cơ quan nhà nước gồm có CentOS, Debian, Ubuntu và Fedora nhờ tính ổn định và cộng đồng lớn.",
    tip: "Mẹo nhớ: Linux ưu tiên theo TT 20/2014: CentOS, Debian, Ubuntu, Fedora."
  },
  38: {
    exp: "Cũng theo Thông tư 20/2014, danh mục các phần mềm quản trị nội dung web (CMS) ưu tiên triển khai gồm có Drupal, Joomla và NukeViet (hệ thống do người Việt phát triển).",
    tip: "Mẹo nhớ: CMS ưu tiên theo TT 20/2014: Drupal, Joomla, NukeViet."
  },
  39: {
    exp: "Trình duyệt web nguồn mở đáp ứng tiêu chí trong thông tư nhà nước là Mozilla Firefox và Chromium (mã nguồn nền tảng của nhiều trình duyệt).",
    tip: "Mẹo nhớ: Trình duyệt mở ưu tiên theo thông tư: Firefox & Chromium."
  },
  40: {
    exp: "Bước 2 trong quy trình triển khai Moodle là sau khi có máy chủ thì tiến hành giải nén mã nguồn, chạy bộ cài đặt và cấu hình các thông số hệ thống ban đầu.",
    tip: "Mẹo nhớ: Bước 2 Moodle: Cài đặt và cấu hình hệ thống."
  },
  41: {
    exp: "Bước 3 trong quy trình triển khai Moodle tập trung vào khâu quản trị con người: tạo lập danh sách tài khoản học viên, giảng viên và phân chia quyền hạn tương ứng.",
    tip: "Mẹo nhớ: Bước 3 Moodle: Quản lý người dùng, phân quyền học viên và giảng viên."
  },
  42: {
    exp: "Bước 4 của quy trình Moodle là bước vận hành thực tế: hỗ trợ giải đáp kỹ thuật, sao lưu và xử lý phát sinh trong quá trình dạy học trực tuyến.",
    tip: "Mẹo nhớ: Bước 4 Moodle: Vận hành, bảo trì, hỗ trợ kỹ thuật và sao lưu."
  },
  43: {
    exp: "Ưu điểm lớn nhất của Moodle là khả năng can thiệp sửa đổi trực tiếp vào code theo ý muốn, cộng đồng quốc tế hỗ trợ đông đảo và tính tương thích cao với nhiều chuẩn bài giảng trực tuyến.",
    tip: "Mẹo nhớ: Ưu điểm Moodle: Tùy biến mã nguồn, cộng đồng lớn, chuẩn hóa e-learning."
  },
  44: {
    exp: "Thông tư 20/2014/TT-BTTTT xác định danh sách các hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở ưu tiên là PostgreSQL, MySQL và MariaDB.",
    tip: "Mẹo nhớ: Hệ CSDL mở ưu tiên theo TT 20/2014: PostgreSQL, MySQL, MariaDB."
  },
  45: {
    exp: "Hai hệ thống giấy phép phổ biến nhất dùng riêng cho việc phát hành sách, tài liệu giáo dục và tư liệu mở là Creative Commons (CC) và GNU Free Documentation License (GFDL).",
    tip: "Mẹo nhớ: Giấy phép tư liệu mở: Creative Commons (CC) & GNU FDL."
  },
  46: {
    exp: "Trong Linux, thành phần có chức năng nhận các dòng lệnh văn bản người dùng gõ vào, phân tích cú pháp rồi chuyển tiếp xuống Kernel thực thi được gọi là Shell.",
    tip: "Mẹo nhớ: Shell nhận lệnh từ người dùng và chuyển tiếp đến Kernel thực thi."
  },
  47: {
    exp: "Microsoft Exchange, MDaemon và Zimbra đều đóng vai trò là các giải pháp Mail Server (máy chủ quản lý thư tín), không có phần mềm nào khác loại chức năng so với các phần mềm còn lại.",
    tip: "Mẹo nhớ: Exchange, MDaemon, Zimbra đều là hệ thống Mail Server."
  },
  48: {
    exp: "Tính năng lọc thư rác (Anti-Spam) là tính năng an toàn bắt buộc cơ bản, và cả 3 hệ thống mail thương mại/nguồn mở trên đều có sẵn cơ chế này.",
    tip: "Mẹo nhớ: Cả Exchange, MDaemon và Zimbra đều tích hợp sẵn tính năng lọc Spam."
  },
  49: {
    exp: "Bộ OpenOffice nguyên gốc vốn được hãng Sun Microsystems phát triển trên cơ sở mua lại StarOffice, sau đó cùng cộng đồng mã nguồn mở duy trì.",
    tip: "Mẹo nhớ: OpenOffice tiền thân phát triển từ StarOffice của Sun Microsystems."
  },
  50: {
    exp: "Moodle là chữ viết tắt gắn liền với khái niệm LMS (Learning Management System - Hệ thống quản lý học tập trực tuyến).",
    tip: "Mẹo nhớ: Moodle là hệ thống LMS (Learning Management System)."
  },
  51: {
    exp: "Moodle được khởi xướng và phát triển lần đầu tiên vào năm 1999 bởi nhà nghiên cứu giáo dục Martin Dougiamas.",
    tip: "Mẹo nhớ: Người sáng lập Moodle là Martin Dougiamas (1999)."
  },
  52: {
    exp: "CentOS được tạo ra bằng cách lấy chính mã nguồn mở của hệ điều hành Red Hat Enterprise Linux (RHEL), loại bỏ toàn bộ logo và thương hiệu độc quyền của Red Hat rồi biên dịch lại miễn phí.",
    tip: "Mẹo nhớ: CentOS biên dịch lại từ mã nguồn RHEL (Red Hat Enterprise Linux)."
  },
  53: {
    exp: "Để chạy ứng dụng Windows (.exe) trên Ubuntu mà không cần cài máy ảo, người dùng sử dụng lớp dịch tương thích mã nguồn mở miễn phí là Wine kết hợp cùng công cụ quản lý cấu hình PlayOnLinux.",
    tip: "Mẹo nhớ: Chạy file .exe trên Ubuntu dùng Wine và PlayOnLinux."
  },
  54: {
    exp: "Red Hat, Fedora và Debian đều là các hệ điều hành nhân Linux nguồn mở chính thống.",
    tip: "Mẹo nhớ: Red Hat, Fedora, Debian đều là hệ điều hành Linux."
  },
  55: {
    exp: "BIND (Berkeley Internet Name Domain) là phần mềm nguồn mở tiêu chuẩn mạng Internet dùng để triển khai và quản trị máy chủ tên miền (DNS Server).",
    tip: "Mẹo nhớ: BIND là phần mềm máy chủ DNS (Domain Name System) phổ biến nhất."
  },

  // --- PHẦN II: THAO TÁC CẤU HÌNH XAMPP & PHẦN CỨNG MỞ (Câu 56 – Câu 79) ---
  146: { // User Câu 56
    exp: "Khi chạy tệp cấu hình setup của XAMPP qua giao diện dòng lệnh DOS (Hình 01), mục số 1 ghi rõ chức năng \"BMPF Control Panel\" dùng để mở bảng điều khiển.",
    tip: "Mẹo nhớ Hình 01: Mục [1] = BMPF Control Panel (mở bảng điều khiển)."
  },
  147: { // User Câu 57
    exp: "Trong menu Hình 01, tùy chọn số 2 liên quan đến việc tìm kiếm và định vị lại đường dẫn thư mục cài đặt gốc của XAMPP.",
    tip: "Mẹo nhớ Hình 01: Mục [2] = relocate / tìm lại đường dẫn thư mục cài đặt."
  },
  148: { // User Câu 58
    exp: "Trong menu Hình 01, tùy chọn số 3 dùng để bật/tắt (vô hiệu hóa) tính năng bảo mật SSL/HTTPS.",
    tip: "Mẹo nhớ Hình 01: Mục [3] = bật/tắt (vô hiệu hóa) SSL."
  },
  149: { // User Câu 59
    exp: "Tùy chọn số 4 trong menu lệnh cấu hình DOS dùng để can thiệp vào tiến trình tắt/vô hiệu hóa dịch vụ web server.",
    tip: "Mẹo nhớ Hình 01: Mục [4] = can thiệp tắt/vô hiệu hóa Web Server."
  },
  150: { // User Câu 60
    exp: "Tùy chọn số 5 trong thiết lập môi trường mạng của XAMPP dùng để chuyển đổi và cho phép chạy trên địa chỉ mạng chuẩn IPv4.",
    tip: "Mẹo nhớ Hình 01: Mục [5] = chuyển đổi/bật hỗ trợ IPv4."
  },
  151: { // User Câu 61
    exp: "Tùy chọn số 6 trên màn hình dòng lệnh của bộ cài đặt liên quan đến việc thiết lập vô hiệu hóa hoặc bật mô-đun kịch bản Perl (mod_perl) của máy chủ Apache.",
    tip: "Mẹo nhớ Hình 01: Mục [6] = bật/tắt mod_perl của Apache."
  },
  152: { // User Câu 62
    exp: "Tùy chọn số 7 quản lý phần khôi phục hoặc vô hiệu hóa cấu hình môi trường web tổng thể.",
    tip: "Mẹo nhớ Hình 01: Mục [7] = khôi phục/vô hiệu hóa cấu hình môi trường web."
  },
  153: { // User Câu 63
    exp: "Trên giao diện dòng lệnh DOS (Hình 01), mục cuối ghi \"X. Exit\", nhập ký tự x để thoát khỏi trình cấu hình.",
    tip: "Mẹo nhớ Hình 01: Nhập [x] để Exit (thoát cài đặt)."
  },
  154: { // User Câu 64
    exp: "Trên giao diện XAMPP Control Panel (Hình 02), muốn dựng môi trường web cần khởi động máy chủ web Apache (nút Start số 9) và hệ cơ sở dữ liệu MySQL (nút Start số 10).",
    tip: "Mẹo nhớ Hình 02: Bật Web + CSDL = bấm nút Start số [9] (Apache) và [10] (MySQL)."
  },
  155: { // User Câu 65
    exp: "Nút số 3 trên bảng điều khiển mang nhãn Port-Check dùng để rà soát xem các cổng mạng như 80, 443, 3306 có bị dịch vụ khác chiếm dụng hay không.",
    tip: "Mẹo nhớ Hình 02: Nút [3] = Port-Check (kiểm tra cổng kết nối bị xung đột)."
  },
  156: { // User Câu 66
    exp: "Nút số 6 có nhãn Refresh dùng để làm mới lại trạng thái hoạt động thực tế của các dịch vụ và cổng trên hệ thống.",
    tip: "Mẹo nhớ Hình 02: Nút [6] = Refresh (làm mới trạng thái)."
  },
  157: { // User Câu 67
    exp: "Nút số 7 có nhãn Help là trung tâm tài liệu hỗ trợ hướng dẫn người dùng cấu hình các tính năng.",
    tip: "Mẹo nhớ Hình 02: Nút [7] = Help (trợ giúp/tài liệu)."
  },
  158: { // User Câu 68
    exp: "Nút số 8 ở góc dưới bên phải mang nhãn Exit dùng để đóng và thoát hoàn toàn ứng dụng XAMPP Control Panel.",
    tip: "Mẹo nhớ Hình 02: Nút [8] = Exit (thoát bảng điều khiển XAMPP)."
  },
  159: { // User Câu 69
    exp: "Nút số 1 mang tên Shell dùng để bật ngay cửa sổ dòng lệnh DOS (Command Prompt) đã tích hợp sẵn biến môi trường của PHP, MySQL.",
    tip: "Mẹo nhớ Hình 02: Nút [1] = Shell (mở Command Prompt tích hợp môi trường XAMPP)."
  },
  160: { // User Câu 70
    exp: "Ở khung nhật ký màu trắng bên dưới giao diện Hình 02 hiển thị thông số dòng thứ hai: XAMPP for Windows Version 1.7.2.",
    tip: "Mẹo nhớ Hình 02: Đọc dòng thứ 2 trong log -> Phiên bản XAMPP là 1.7.2."
  },
  161: { // User Câu 71
    exp: "Ở khung nhật ký màu trắng bên dưới giao diện Hình 02 hiển thị thông số dòng thứ hai: XAMPP for Windows Version 1.7.2.",
    tip: "Mẹo nhớ Hình 02: Phiên bản XAMPP ghi rõ trong khung log là 1.7.2."
  },
  162: { // User Câu 72
    exp: "Dòng thông tin Current Directory: C:\\xampp hiển thị rõ thư mục cài đặt gốc của XAMPP nằm ở phân vùng ổ C.",
    tip: "Mẹo nhớ Hình 02: Current Directory: C:\\xampp -> Nằm ở ổ đĩa C."
  },
  163: { // User Câu 73
    exp: "Trên thanh menu điều hướng phpMyAdmin (Hình 03), tab số 9 mang tên Export dùng để xuất dữ liệu ra tệp .sql phục vụ sao lưu (backup).",
    tip: "Mẹo nhớ Hình 03: Tab [9] Export = Xuất dữ liệu / Sao lưu (Backup)."
  },
  164: { // User Câu 74
    exp: "Tab số 10 mang nhãn Import cho phép tải tệp .sql lên máy chủ nhằm phục hồi (restore) lại cấu trúc và dữ liệu của cơ sở dữ liệu.",
    tip: "Mẹo nhớ Hình 03: Tab [10] Import = Nhập tệp .sql / Phục hồi (Restore)."
  },
  165: { // User Câu 75
    exp: "Tab đầu tiên số 1 mang tên Databases liệt kê toàn bộ các cơ sở dữ liệu hiện có trong hệ thống và cho biết số lượng cụ thể.",
    tip: "Mẹo nhớ Hình 03: Tab [1] Databases = Liệt kê danh sách tất cả các CSDL."
  },
  166: { // User Câu 76
    exp: "Tab số 2 mang tên SQL mở ra khung soạn thảo lệnh giúp quản trị viên gõ trực tiếp các câu truy vấn cơ sở dữ liệu.",
    tip: "Mẹo nhớ Hình 03: Tab [2] SQL = Khung soạn thảo và thực thi câu truy vấn SQL."
  },
  167: { // User Câu 77
    exp: "Tab số 3 mang tên Status cung cấp các thông số theo dõi hiệu năng, phiên kết nối và trạng thái vận hành của MySQL.",
    tip: "Mẹo nhớ Hình 03: Tab [3] Status = Theo dõi trạng thái, hiệu năng & kết nối MySQL."
  },
  168: { // User Câu 78
    exp: "Khung chọn số 11 tại mục Language bên dưới bảng điều khiển giao diện dùng để chuyển đổi ngôn ngữ hiển thị của phpMyAdmin.",
    tip: "Mẹo nhớ Hình 03: Mục [11] Language = Đổi ngôn ngữ hiển thị giao diện phpMyAdmin."
  },
  169: { // User Câu 79
    exp: "Để tạo mới cơ sở dữ liệu, thao tác chuẩn là truy cập localhost/phpmyadmin, vào phần Database và nhập tên vào trường \"Create new database\" rồi chọn Collation phù hợp.",
    tip: "Mẹo nhớ: Tạo DB = Vào Databases -> Nhập tên tại \"Create new database\" -> Create."
  },

  // --- PHẦN III: QUẢN TRỊ MOODLE QUA HÌNH ẢNH (Câu 80 – Câu 100) ---
  170: { // User Câu 80
    exp: "Trong khối Navigation của Moodle (Hình 05), mục số 1 ghi nhãn My home dẫn về bảng điều khiển và trang thông tin tổng quan của người dùng.",
    tip: "Mẹo nhớ Hình 05: Mục [1] My home = Bảng điều khiển / tổng quan tài khoản."
  },
  171: { // User Câu 81
    exp: "Mục số 2 có tên Site pages liên kết đến toàn bộ các trang nội dung tĩnh hoặc danh mục chung của toàn hệ thống.",
    tip: "Mẹo nhớ Hình 05: Mục [2] Site pages = Xem các trang nội dung tĩnh của hệ thống."
  },
  172: { // User Câu 82
    exp: "Mục số 3 mang nhãn My profile là nơi người dùng bấm vào để xem thông tin chi tiết hồ sơ cá nhân của chính mình.",
    tip: "Mẹo nhớ Hình 05: Mục [3] My profile = Xem thông tin hồ sơ cá nhân."
  },
  173: { // User Câu 83
    exp: "Trong khối quản trị nhanh, mục số 4 ghi dòng chữ \"bookmark this page\" cho phép đánh dấu lưu nhanh trang quản trị hiện thời.",
    tip: "Mẹo nhớ Hình 05: Mục [4] Bookmark this page = Đánh dấu lưu trang quản trị."
  },
  174: { // User Câu 84
    exp: "Khối số 5 có ô chọn đổ xuống \"Add a block\" dùng để chèn thêm các khối tính năng phụ trợ ra các cột giao diện.",
    tip: "Mẹo nhớ Hình 05: Khối [5] Add a block = Thêm khối tính năng phụ trợ vào giao diện."
  },
  175: { // User Câu 85
    exp: "Trong mục Site administration, nhánh số 9 ghi nhãn Users là trung tâm quản lý thành viên, tài khoản, thêm mới, phân quyền và khóa tài khoản.",
    tip: "Mẹo nhớ Hình 05: Nhánh [9] Users = Quản lý người dùng, tài khoản và phân quyền."
  },
  176: { // User Câu 86
    exp: "Nhánh số 10 ghi nhãn Courses chứa toàn bộ chức năng quản trị khóa học, tạo lớp học mới, sửa danh mục và gán giảng viên.",
    tip: "Mẹo nhớ Hình 05: Nhánh [10] Courses = Quản trị khóa học và danh mục đào tạo."
  },
  177: { // User Câu 87
    exp: "Nhánh số 11 ghi nhãn Grades quản lý toàn bộ hệ thống điểm, bảng điểm, thang điểm và cách tính kết quả học tập.",
    tip: "Mẹo nhớ Hình 05: Nhánh [11] Grades = Quản lý bảng điểm, thang điểm học tập."
  },
  178: { // User Câu 88
    exp: "Nhánh số 12 ghi nhãn Location dùng để thiết lập múi giờ mặc định (timezone), mã quốc gia và vị trí địa lý của máy chủ web.",
    tip: "Mẹo nhớ Hình 05: Nhánh [12] Location = Cấu hình vị trí, múi giờ (timezone), quốc gia."
  },
  179: { // User Câu 89
    exp: "Nhánh số 13 ghi nhãn Language quản lý các gói ngôn ngữ cài đặt trên Moodle và thiết lập ngôn ngữ mặc định.",
    tip: "Mẹo nhớ Hình 05: Nhánh [13] Language = Cài đặt ngôn ngữ hiển thị và gói dịch."
  },
  180: { // User Câu 90
    exp: "Nhánh số 18 ghi nhãn Security cho phép thiết lập các quy tắc an toàn bảo mật, chống spam, giới hạn mật khẩu và chống tấn công web.",
    tip: "Mẹo nhớ Hình 05: Nhánh [18] Security = Thiết lập an toàn bảo mật và mật khẩu."
  },
  181: { // User Câu 91
    exp: "Nhánh số 19 ghi nhãn Appearance cho phép cấu hình giao diện hiển thị, logo, bố cục và màu sắc của trang web.",
    tip: "Mẹo nhớ Hình 05: Nhánh [19] Appearance = Cấu hình giao diện, theme, bố cục website."
  },
  182: { // User Câu 92
    exp: "Nhánh số 15 ghi nhãn Server cấu hình các đường dẫn hệ thống, cấu hình máy chủ gửi mail SMTP và quản lý phiên làm việc.",
    tip: "Mẹo nhớ Hình 05: Nhánh [15] Server = Cấu hình máy chủ, đường dẫn hệ thống, mail SMTP."
  },
  183: { // User Câu 93
    exp: "Nhánh số 16 ghi nhãn Reports quản trị các bản ghi nhật ký vận hành (logs), thống kê tương tác và báo cáo phân tích hệ thống.",
    tip: "Mẹo nhớ Hình 05: Nhánh [16] Reports = Nhật ký hệ thống (logs) và thống kê báo cáo."
  },
  184: { // User Câu 94
    exp: "Khi cấu hình một khóa học Moodle (Hình 06), trường số 1 mang nhãn Category dùng để xếp khóa học đó vào một phân mục/chủ đề cụ thể.",
    tip: "Mẹo nhớ Hình 06: Trường [1] Category = Chọn chuyên mục / phân loại khóa học."
  },
  185: { // User Câu 95
    exp: "Trường số 4 mang nhãn Course ID number dùng để nhập mã số quản lý định danh riêng của khóa học đó trong cơ sở dữ liệu.",
    tip: "Mẹo nhớ Hình 06: Trường [4] Course ID number = Mã số định danh khóa học."
  },
  186: { // User Câu 96
    exp: "Khung soạn thảo văn bản số 5 có nhãn Course summary dùng để trình bày nội dung tóm tắt giới thiệu chung về môn học.",
    tip: "Mẹo nhớ Hình 06: Khung [5] Course summary = Viết tóm tắt giới thiệu môn học."
  },
  187: { // User Câu 97
    exp: "Mục số 7 mang tên Format cho phép lựa chọn định dạng tổ chức bài giảng theo tuần, theo chủ đề hoặc gói chuẩn chuẩn hóa như SCORM.",
    tip: "Mẹo nhớ Hình 06: Mục [7] Format = Định dạng tổ chức bài học (tuần, chủ đề, SCORM)."
  },
  188: { // User Câu 98
    exp: "Trường số 13 mang tên Maximum upload size dùng để giới hạn kích thước dung lượng tối đa của một tệp tin khi người dùng tải lên.",
    tip: "Mẹo nhớ Hình 06: Trường [13] Maximum upload size = Giới hạn dung lượng tải tệp lên."
  },
  189: { // User Câu 99
    exp: "Trường số 12 có tên Show gradebook to students thiết lập cho phép hoặc không cho phép học viên tự xem sổ điểm và tiến trình học.",
    tip: "Mẹo nhớ Hình 06: Trường [12] Show gradebook to students = Cho phép học viên xem sổ điểm."
  },
  190: { // User Câu 100
    exp: "Khung số 9 ghi Course start date dùng để đặt ngày bắt đầu học. (Lưu ý: trong đề thi trắc nghiệm gốc in ấn đánh nhầm vào số 8 vốn là số tuần).",
    tip: "Mẹo nhớ Hình 06: Khung [9] Course start date = Ngày bắt đầu khóa học (đề chọn 8/9)."
  },

  // --- PHẦN IV: CỘNG ĐỒNG VÀ MÔ HÌNH DỰ ÁN NGUỒN MỞ (Câu 101 – Câu 140) ---
  191: { // User Câu 101
    exp: "Một dự án nguồn mở thực thụ mang tính bình đẳng: bất kỳ ai cũng có quyền tải mã nguồn, tải tài liệu, đề xuất bản vá hoặc tự tham gia viết tài liệu.",
    tip: "Mẹo nhớ: Tính mở = Bất kỳ ai cũng có quyền tải mã nguồn, đọc tài liệu và gửi đóng góp."
  },
  192: { // User Câu 102
    exp: "Tài liệu trong dự án nguồn mở rất đa dạng về giấy phép (GFDL, BSD docs, Apache docs...), nhận định ép buộc \"tất cả phải dùng CC-BY hoặc CC-BY-SA\" là sai.",
    tip: "Mẹo nhớ: Dự án nguồn mở không bắt buộc tất cả tài liệu phải dùng CC-BY/CC-BY-SA."
  },
  193: { // User Câu 103
    exp: "Triết lý cốt lõi của phần mềm tự do nguồn mở là loại bỏ các rào cản độc quyền, giải phóng tư duy sáng tạo và thúc đẩy chia sẻ tri thức công nghệ.",
    tip: "Mẹo nhớ: Mục đích nguồn mở = Xóa bỏ độc quyền, giải phóng sáng tạo & chia sẻ tri thức."
  },
  194: { // User Câu 104
    exp: "Thuật ngữ Copyleft không chỉ ra một sản phẩm cụ thể mà là một cơ chế cấp phép; do đó các định nghĩa quy kết thành phần mềm miễn phí hay BSD/MIT là không đúng.",
    tip: "Mẹo nhớ: Copyleft là cơ chế cấp phép bản quyền đảm bảo tác phẩm phái sinh giữ tính tự do."
  },
  195: { // User Câu 105
    exp: "Contributor (người đóng góp) là người ngoài tham gia viết mã hoặc sửa tài liệu gửi vào dự án; họ không có quyền ghi/truy cập trực tiếp (commit right) vào kho mã nguồn chính.",
    tip: "Mẹo nhớ: Contributor = Người đóng góp (chưa có quyền commit trực tiếp vào repo chính)."
  },
  196: { // User Câu 106
    exp: "Committer (người đề xuất/thành viên chính thức) là lập trình viên đã khẳng định được uy tín, được trao quyền ghi trực tiếp mã nguồn vào kho lưu trữ của dự án.",
    tip: "Mẹo nhớ: Committer = Thành viên chính thức có quyền commit trực tiếp code vào kho lưu trữ."
  },
  197: { // User Câu 107
    exp: "Reviewer (người đánh giá/duyệt mã) chịu trách nhiệm kiểm tra chất lượng code, phê duyệt các bản vá đóng góp và đảm bảo tính tương thích trước khi merge vào dự án.",
    tip: "Mẹo nhớ: Reviewer = Người kiểm tra chất lượng code và duyệt các bản vá đóng góp."
  },
  198: { // User Câu 108
    exp: "Theo định nghĩa của Richard Stallman, quyền tự do cơ bản ban đầu là Quyền 0: tự do chạy chương trình phục vụ bất kỳ mục đích nào.",
    tip: "Mẹo nhớ: Quyền 0 = Tự do chạy chương trình vì bất kỳ mục đích nào."
  },
  199: { // User Câu 109
    exp: "Quyền tự do 1: tự do tìm hiểu, nghiên cứu cấu trúc hoạt động của phần mềm và biến đổi nó theo nhu cầu riêng.",
    tip: "Mẹo nhớ: Quyền 1 = Nghiên cứu mã nguồn và sửa đổi theo nhu cầu."
  },
  200: { // User Câu 110
    exp: "Quyền tự do 2: tự do sao chép và phân phối bản sao cho cộng đồng và những người xung quanh.",
    tip: "Mẹo nhớ: Quyền 2 = Sao chép và phân phối bản sao cho người khác."
  },
  201: { // User Câu 111
    exp: "Quyền tự do 3: tự do cải tiến chương trình và công bố các cải tiến đó ra ngoài để toàn bộ cộng đồng cùng thụ hưởng.",
    tip: "Mẹo nhớ: Quyền 3 = Cải tiến chương trình và phát hành rộng rãi cho cộng đồng."
  },
  202: { // User Câu 112
    exp: "Tính tương thích (License Compatibility) giữa 2 giấy phép nghĩa là mã nguồn mang giấy phép này có thể ghép chung với mã nguồn của giấy phép kia để tạo thành phần mềm hợp lệ.",
    tip: "Mẹo nhớ: Tính tương thích giấy phép = Có thể ghép chung code hợp lệ thành một sản phẩm."
  },
  203: { // User Câu 113
    exp: "Định nghĩa chuẩn mực của phần mềm nguồn mở (Open Source Software) là phần mềm sử dụng giấy phép được thẩm định và phê duyệt bởi tổ chức OSI.",
    tip: "Mẹo nhớ: Open Source Software = Sử dụng giấy phép được phê duyệt bởi tổ chức OSI."
  },
  204: { // User Câu 114
    exp: "Định nghĩa chuẩn mực của phần mềm tự do (Free Software) là phần mềm đáp ứng đủ 4 quyền tự do do tổ chức FSF ban hành.",
    tip: "Mẹo nhớ: Free Software = Đảm bảo 4 quyền tự do (0, 1, 2, 3) theo tổ chức FSF."
  },
  205: { // User Câu 115
    exp: "Phần mềm miễn phí (Freeware) thường chỉ cho dùng miễn phí nhưng đóng kín mã nguồn, không cho chỉnh sửa, khác biệt hoàn toàn với Open Source và Free Software.",
    tip: "Mẹo nhớ: Freeware = Dùng miễn phí nhưng đóng mã nguồn (không thể sửa đổi)."
  },
  206: { // User Câu 116
    exp: "Theo định nghĩa chuẩn mực của OSI, phần mềm nguồn mở không đơn thuần chỉ là \"miễn phí tài chính\" mà phải đáp ứng đầy đủ 10 tiêu chuẩn phân phối mã nguồn tự do. Trong đề thi này, các định nghĩa nêu ở các phương án chưa bao quát đủ nên đáp án chính xác là \"Không có đáp án\".",
    tip: "Mẹo nhớ: Khái niệm nguồn mở không chỉ là miễn phí giá tiền -> Chọn \"Không có đáp án\"."
  },
  207: { // User Câu 117
    exp: "Phần mềm tự do (Free Software) theo định nghĩa của FSF tập trung vào tự do bản quyền của người dùng (4 quyền tự do 0-3), không đồng nghĩa với phần mềm chỉ miễn phí về mặt tài chính. Vì các phương án không nêu đúng định nghĩa nên đáp án chính xác là \"Không có đáp án\".",
    tip: "Mẹo nhớ: Phần mềm tự do gắn liền 4 quyền tự do FSF -> Chọn \"Không có đáp án\"."
  },
  208: { // User Câu 118
    exp: "Trong các dự án cộng đồng phân tán, đóng góp đến từ rất nhiều vị trí khác nhau (lập trình, dịch thuật, viết tài liệu, báo lỗi) nên không có một nhóm cố định nào là tuyệt đối.",
    tip: "Mẹo nhớ: Trong dự án mở phân tán, không có nhóm duy nhất nào đóng góp tuyệt đối."
  },
  209: { // User Câu 119
    exp: "Thành viên mới chưa quen thuộc kiến trúc code có thể đóng góp hiệu quả nhất bằng cách hỗ trợ người dùng mới trên diễn đàn, kiểm thử và phản hồi lỗi.",
    tip: "Mẹo nhớ: Người mới đóng góp tốt nhất qua hỗ trợ diễn đàn, kiểm thử và báo lỗi."
  },
  210: { // User Câu 120
    exp: "Giấy phép GNU GPLv2 là đại diện tiêu biểu và chuẩn mực nhất của hình thức cấp phép dạng Copyleft.",
    tip: "Mẹo nhớ: GNU GPLv2 là đại diện tiêu biểu nhất của hình thức cấp phép Copyleft."
  },
  211: { // User Câu 121
    exp: "Trình tự ra quyết định chuẩn mực trong cộng đồng mở diễn ra dân chủ: Đưa ra đề xuất (Proposal) → Thảo luận (Discussion) → Biểu quyết (Vote) → Đưa ra quyết định cuối cùng.",
    tip: "Mẹo nhớ: Trình tự quyết định: Đề xuất -> Thảo luận -> Biểu quyết -> Quyết định."
  },
  212: { // User Câu 122
    exp: "Hai hệ thống cấp phép tài liệu tài liệu mở rộng khắp thế giới là Creative Commons (CC) và GNU Free Documentation License (GFDL).",
    tip: "Mẹo nhớ: 2 hệ thống cấp phép tư liệu mở: Creative Commons (CC) & GNU FDL."
  },
  213: { // User Câu 123
    exp: "Ký hiệu BY trong Creative Commons bắt buộc người tái sử dụng phải ghi nhận công trạng, tên tác giả gốc (Attribution).",
    tip: "Mẹo nhớ: BY = Ghi nhận công trạng / Tên tác giả gốc."
  },
  214: { // User Câu 124
    exp: "Ký hiệu NC (Non-Commercial) quy định tác phẩm chỉ được sử dụng cho mục đích phi thương mại.",
    tip: "Mẹo nhớ: NC (Non-Commercial) = Sử dụng cho mục đích phi thương mại."
  },
  215: { // User Câu 125
    exp: "Ký hiệu SA (Share-Alike) yêu cầu sản phẩm dẫn xuất từ tác phẩm này phải được chia sẻ theo cùng điều khoản tương tự.",
    tip: "Mẹo nhớ: SA (Share-Alike) = Chia sẻ sản phẩm phái sinh theo giấy phép tương tự."
  },
  216: { // User Câu 126
    exp: "Ký hiệu ND (No-Derivatives) cấm tạo ra tác phẩm phái sinh hoặc thay đổi nội dung gốc.",
    tip: "Mẹo nhớ: ND (No-Derivatives) = Không được làm tác phẩm phái sinh/sửa đổi."
  },
  217: { // User Câu 127
    exp: "Ký hiệu CC-BY-NC-SA là tổ hợp: Bắt buộc ghi công tác giả – Chỉ dùng phi thương mại – Chia sẻ sản phẩm phái sinh theo giấy phép tương tự.",
    tip: "Mẹo nhớ: CC-BY-NC-SA = Ghi công + Phi thương mại + Chia sẻ tương tự."
  },
  218: { // User Câu 128
    exp: "Ký hiệu CC-BY-NC-ND là tổ hợp: Bắt buộc ghi công – Chỉ dùng phi thương mại – Không được tạo tác phẩm phái sinh.",
    tip: "Mẹo nhớ: CC-BY-NC-ND = Ghi công + Phi thương mại + Không làm phái sinh."
  },
  219: { // User Câu 129
    exp: "Public Domain (No Rights Reserved) nghĩa là tác phẩm thuộc về miền công cộng, tác giả không giữ lại quyền hạn chế nào.",
    tip: "Mẹo nhớ: Public Domain = Miền công cộng (No Rights Reserved, không giữ lại quyền nào)."
  },
  220: { // User Câu 130
    exp: "Some Rights Reserved phản ánh triết lý của Creative Commons: tác giả chỉ giữ lại một số quyền nhất định tùy theo nhãn cấp phép.",
    tip: "Mẹo nhớ: Some Rights Reserved = Triết lý của Creative Commons (chỉ giữ lại một số quyền)."
  },
  221: { // User Câu 131
    exp: "All Rights Reserved là tuyên bố bảo hộ bản quyền đầy đủ và khép kín tuyệt đối theo luật bản quyền truyền thống (Copyright).",
    tip: "Mẹo nhớ: All Rights Reserved = Giữ toàn bộ bản quyền theo luật truyền thống."
  },
  222: { // User Câu 132
    exp: "Phiên bản giấy phép tài liệu GNU FDL 1.3 được ban hành với điều khoản đặc biệt cho phép các dự án như Wikipedia chuyển tiếp sang giấy phép CC-BY-SA 3.0.",
    tip: "Mẹo nhớ: GFDL 1.3 có điều khoản cho phép Wikipedia chuyển sang CC-BY-SA 3.0."
  },
  223: { // User Câu 133
    exp: "Bản định nghĩa nguồn mở (Open Source Definition) của tổ chức OSI xây dựng dựa trên đúng 10 tiêu chuẩn bắt buộc.",
    tip: "Mẹo nhớ: OSD của tổ chức OSI gồm đúng 10 tiêu chuẩn bắt buộc."
  },
  224: { // User Câu 134
    exp: "Phần mềm mã nguồn mở hoàn toàn tôn trọng quyền sở hữu trí tuệ; việc chia sẻ mã nguồn dựa trên chính sự cho phép hợp pháp của tác giả thông qua giấy phép.",
    tip: "Mẹo nhớ: Nguồn mở hoàn toàn tôn trọng bản quyền, chia sẻ dựa trên sự cho phép của tác giả."
  },
  225: { // User Câu 135
    exp: "Khái niệm \"cộng đồng\" trong nguồn mở chỉ tập hợp các cá nhân có cùng mối quan tâm, mục tiêu hoặc chia sẻ những lợi ích chung trong việc phát triển phần mềm.",
    tip: "Mẹo nhớ: Cộng đồng = Những người có chung mối quan tâm, mục tiêu hoặc lợi ích."
  },
  226: { // User Câu 136
    exp: "Một giấy phép được gọi là Copyfree khi nó hoàn toàn phù hợp với tiêu chuẩn Copyfree Standard Definition (loại bỏ mọi ràng buộc kể cả tính lan truyền của Copyleft).",
    tip: "Mẹo nhớ: Giấy phép Copyfree phù hợp định nghĩa Copyfree Standard Definition."
  },
  227: { // User Câu 137
    exp: "Tiêu chuẩn Copyfree yêu cầu miễn phí sử dụng, tự do phân phối, sửa đổi, kết hợp và không giới hạn phạm vi ứng dụng.",
    tip: "Mẹo nhớ: Copyfree = Miễn phí, tự do sửa đổi, chia sẻ và không hạn chế ứng dụng."
  },
  228: { // User Câu 138
    exp: "Điểm mấu chốt mang tính pháp lý để xác định một phần mềm có phải là nguồn mở hay không chính là giấy phép phần mềm (License) đi kèm với nó.",
    tip: "Mẹo nhớ: Giấy phép (License) là căn cứ pháp lý quyết định phần mềm có phải nguồn mở hay không."
  },
  229: { // User Câu 139
    exp: "Phần mềm nguồn mở và phần mềm tự do chia sẻ nhiều giá trị chung nhưng khác biệt về mặt triết lý tiếp cận (đạo đức tự do của FSF đối lập với tính thực dụng kinh tế của OSI).",
    tip: "Mẹo nhớ: Nguồn mở và Phần mềm tự do khác nhau chủ yếu ở triết lý tiếp cận (FSF vs OSI)."
  },
  230: { // User Câu 140
    exp: "Không có mã nguồn thì người dùng không thể phân tích cấu trúc phần mềm (mất Quyền 1) và không thể lập trình tạo ra các bản cải tiến (mất Quyền 3).",
    tip: "Mẹo nhớ: Không có mã nguồn thì mất Quyền 1 (nghiên cứu) và Quyền 3 (cải tiến)."
  },

  // --- PHẦN V: QUY TRÌNH XÉT DUYỆT GIẤY PHÉP VÀ ĐIỀU HÀNH DỰ ÁN (Câu 141 – Câu 171) ---
  231: { // User Câu 141
    exp: "Trong quy trình đệ trình giấy phép nguồn mở lên OSI, không tồn tại bước bắt buộc thời gian thẩm định cộng đồng phải là con số 30 ngày (thực tế quy trình OSI yêu cầu tối thiểu 60 ngày).",
    tip: "Mẹo nhớ: Quy trình OSI không có bước xét duyệt cộng đồng ít nhất 30 ngày (chuẩn là 60 ngày)."
  },
  232: { // User Câu 142
    exp: "Quá trình xét duyệt giấy phép của OSI nhằm đảm bảo tính tuân thủ 10 tiêu chí nguồn mở, phân loại rõ ràng và hạn chế sự gia tăng của các giấy phép rác, trùng lặp.",
    tip: "Mẹo nhớ: Xét duyệt của OSI nhằm tuân thủ 10 tiêu chí, phân loại và hạn chế giấy phép trùng lặp -> Chọn \"Tất cả các đáp án\"."
  },
  233: { // User Câu 143
    exp: "Khi một tổ chức muốn OSI phê duyệt một giấy phép hoàn toàn mới, dạng đệ trình được gọi là đệ trình \"Để phê chuẩn (For Approval)\".",
    tip: "Mẹo nhớ: Xin phê duyệt giấy phép mới hoàn toàn = Đệ trình \"Để phê chuẩn\"."
  },
  234: { // User Câu 144
    exp: "Trong cộng đồng mã nguồn mở, việc vá lỗi và sửa đổi phần mềm được đóng gói và gửi đi dưới dạng các bản vá (patch).",
    tip: "Mẹo nhớ: Báo cáo lỗi và sửa đổi mã nguồn thực hiện thông qua Bản vá (Patch)."
  },
  235: { // User Câu 145
    exp: "Các bước nêu ở các phương án A, B, C, D đều là các bước hợp lệ theo tài liệu hướng dẫn đệ trình cấp phép của tổ chức OSI, do đó đáp án chính xác là \"Không có đáp án\".",
    tip: "Mẹo nhớ: Các bước liệt kê đều là bước hợp lệ của OSI -> Chọn \"Không có đáp án\"."
  },
  236: { // User Câu 146
    exp: "Các bước được đưa ra đều thuộc quy trình chuẩn được OSI quy định trong thủ tục đệ trình giấy phép, nên không có bước nào là sai. Đáp án chính xác là \"Không có đáp án\".",
    tip: "Mẹo nhớ: Tất cả các bước trong đề đều đúng theo OSI -> Chọn \"Không có đáp án\"."
  },
  237: { // User Câu 147
    exp: "Trong quy trình đệ trình giấy phép nguồn mở lên OSI, không tồn tại bước bắt buộc thời gian thẩm định cộng đồng phải là con số 30 ngày.",
    tip: "Mẹo nhớ: OSI không yêu cầu 30 ngày (chuẩn là 60 ngày) -> Đáp án chọn 30 ngày."
  },
  238: { // User Câu 148
    exp: "Bước tiên quyết đầu tiên khi xin phê chuẩn giấy phép là phải tự đọc kỹ bản Open Source Definition để đảm bảo điều khoản của mình không vi phạm.",
    tip: "Mẹo nhớ: Bước đầu tiên: Đọc OSD và đảm bảo giấy phép của bạn phù hợp."
  },
  239: { // User Câu 149
    exp: "Theo tài liệu đề thi trắc nghiệm này, đáp án đánh dấu thời gian xét duyệt giấy phép là ít nhất 30 ngày (lưu ý trên thực tế quy trình License Review của OSI thường yêu cầu rà soát công khai tối thiểu 60 ngày).",
    tip: "Mẹo nhớ theo đề: Thời gian xét duyệt giấy phép nguồn mở chọn \"ít nhất 30 ngày\"."
  },
  240: { // User Câu 150
    exp: "Khái niệm \"giấy phép không sử dụng lại được\" là các giấy phép mang tính cục bộ chỉ viết riêng cho tác giả/tổ chức đó sử dụng, người khác không thể đem dùng lại cho dự án của mình.",
    tip: "Mẹo nhớ: Giấy phép không dùng lại được = Chỉ viết riêng cho tổ chức/tác giả đó dùng."
  },
  241: { // User Câu 151
    exp: "\"Giấy phép chưa được xếp loại\" là giấy phép đang trong quá trình được cộng đồng xem xét, tìm kiếm sự chấp thuận.",
    tip: "Mẹo nhớ: Giấy phép chưa xếp loại = Đang chờ cộng đồng xem xét, xin chấp thuận."
  },
  242: { // User Câu 152
    exp: "Apache, BSD, MIT và Eclipse đều là các giấy phép nguồn mở chuẩn mực được OSI công nhận.",
    tip: "Mẹo nhớ: Apache, BSD, MIT, Eclipse đều là giấy phép nguồn mở chính thống."
  },
  243: { // User Câu 153
    exp: "Không tồn tại giấy phép nào tên là XAMPP Public License vì XAMPP là gói phần mềm kết hợp nhiều thành phần với các giấy phép khác nhau.",
    tip: "Mẹo nhớ: Không có giấy phép \"XAMPP Public License\"."
  },
  244: { // User Câu 154
    exp: "Không có loại giấy phép nào tên là GNU Open Software License; tổ chức GNU chỉ có GPL, LGPL và AGPL.",
    tip: "Mẹo nhớ: Không có giấy phép \"GNU Open Software License\"."
  },
  245: { // User Câu 155
    exp: "Toàn bộ các phiên bản GNU GPL (GPLv1, GPLv2, GPLv3) đều mang bản chất của giấy phép Copyleft.",
    tip: "Mẹo nhớ: Tất cả phiên bản GNU GPL đều là giấy phép Copyleft."
  },
  246: { // User Câu 156
    exp: "Phần mềm nguồn mở luôn đảm bảo quyền tự do chia sẻ mã nguồn với bạn bè, cộng đồng.",
    tip: "Mẹo nhớ: Nguồn mở luôn đảm bảo quyền tự do chia sẻ mã nguồn với người khác."
  },
  247: { // User Câu 157
    exp: "Thành viên có đóng góp lớn và được cấp quyền đẩy code trực tiếp vào kho lưu trữ được gọi là Committer.",
    tip: "Mẹo nhớ: Đóng góp nhiều và có quyền commit trực tiếp = Committer."
  },
  248: { // User Câu 158
    exp: "Người thường xuyên đóng góp mã nguồn nhưng chưa được cấp quyền commit trực tiếp mà phải thông qua người khác duyệt gọi là Contributor.",
    tip: "Mẹo nhớ: Đóng góp mã nguồn nhưng chưa có quyền commit trực tiếp = Contributor."
  },
  249: { // User Câu 159
    exp: "Giấy phép tư liệu mở không chỉ giới hạn ở một vài cái tên mà có rất nhiều loại giấy phép khác nhau.",
    tip: "Mẹo nhớ: Giấy phép tư liệu mở rất đa dạng, không chỉ giới hạn một vài loại."
  },
  250: { // User Câu 160
    exp: "Tài liệu điều hành (Governance Document) có vai trò định hướng: thiết lập các quy tắc tham gia, phân định thẩm quyền và xác định mức độ gắn bó của thành viên.",
    tip: "Mẹo nhớ: Tài liệu điều hành định hướng quy tắc, phân định thẩm quyền và quyền hạn."
  },
  251: { // User Câu 161
    exp: "Hai mô hình quản trị phổ biến trong các dự án nguồn mở là mô hình Nhà độc tài nhân từ (Benevolent Dictator For Life - BDFL) và mô hình Chế độ nhân tài/người tài lãnh đạo (Meritocracy).",
    tip: "Mẹo nhớ: 2 mô hình quản trị nguồn mở: Nhà độc tài nhân từ (BDFL) và Chế độ người tài (Meritocracy)."
  },
  252: { // User Câu 162
    exp: "Các dự án phần mềm tự do thường chia mô hình quản trị theo cách kiểm soát tập trung (nhà thờ lớn - Cathedral), phi tập trung (cái chợ - Bazaar) hoặc kiểm soát theo hội đồng.",
    tip: "Mẹo nhớ: Mô hình điều hành phần mềm tự do: Nhà thờ lớn (Cathedral) và Cái chợ (Bazaar)."
  },
  253: { // User Câu 163
    exp: "Mô hình \"Nhà độc tài nhân từ\" vận hành dưới sự định hướng và lãnh đạo tối cao của một cá nhân duy nhất (ví dụ Linus Torvalds với Linux).",
    tip: "Mẹo nhớ: BDFL = Quyền lãnh đạo định hướng tối cao thuộc về một cá nhân duy nhất."
  },
  254: { // User Câu 164
    exp: "Trong mô hình BDFL, khi xảy ra tranh luận bất đồng, quyền đưa ra phán quyết cuối cùng luôn thuộc về người lãnh đạo dự án.",
    tip: "Mẹo nhớ: Trong BDFL, bất đồng thì phán quyết cuối cùng thuộc về người lãnh đạo dự án."
  },
  255: { // User Câu 165
    exp: "Trong mô hình Meritocracy (chế độ nhân tài), quyết định cuối cùng được đưa ra dựa trên sự thống nhất của ban quản trị dự án (Project Management Committee).",
    tip: "Mẹo nhớ: Trong Meritocracy, quyết định cuối cùng dựa trên sự thống nhất ban quản trị."
  },
  256: { // User Câu 166
    exp: "Tính mở của các dự án cho phép bất kỳ ai cũng có thể tham gia và trở thành người đóng góp (Contributor).",
    tip: "Mẹo nhớ: Bất kỳ ai cũng có thể tham gia và trở thành người đóng góp (Contributor)."
  },
  257: { // User Câu 167
    exp: "Trong mô hình BDFL quyền tập trung vào cá nhân người sáng lập, do đó không tồn tại chức danh Chủ tịch ban quản lý.",
    tip: "Mẹo nhớ: Mô hình BDFL không có vai trò \"Chủ tịch ban quản lý\"."
  },
  258: { // User Câu 168
    exp: "Ngược lại, trong mô hình Meritocracy không tồn tại vị trí một thủ lĩnh độc tài duy nhất (Project Lead độc quyền) mà chia sẻ quyền lực tập thể.",
    tip: "Mẹo nhớ: Mô hình Meritocracy không có vị trí \"Thủ lĩnh độc tài duy nhất\"."
  },
  259: { // User Câu 169
    exp: "Thuật ngữ \"đồng thuận lười\" (Lazy Consensus) trong cộng đồng quy định: một đề xuất sau khi gửi lên danh sách thư điện tử, nếu sau ít nhất 72 giờ không ai có ý kiến phản đối thì coi như đề xuất đó đương nhiên được thông qua.",
    tip: "Mẹo nhớ: Lazy Consensus có hiệu lực khi sau ít nhất 72 giờ không ai phản đối."
  },
  260: { // User Câu 170
    exp: "Tài liệu điều hành phiên bản đầu tiên của dự án cần ngắn gọn, súc tích và đề xuất một cấu trúc quản lý đơn giản, dễ vận hành thay vì phức tạp hóa kịch bản tương lai.",
    tip: "Mẹo nhớ: Tài liệu điều hành phiên bản đầu cần ngắn gọn, súc tích và đề xuất cơ cấu đơn giản."
  },
  261: { // User Câu 171
    exp: "Bộ công cụ nền tảng thiết yếu để bắt đầu một dự án nguồn mở gồm: Website giới thiệu, Danh sách thư trao đổi (Mailing List), Hệ thống quản lý mã nguồn (VCS) và Trình theo dõi lỗi/vấn đề (Issue Tracker).",
    tip: "Mẹo nhớ: 4 công cụ cốt lõi: Website, Mailing List, Quản lý mã nguồn (VCS), Quản lý lỗi (Issue Tracker)."
  },

  // --- PHẦN VI: CMS JOOMLA, WORDPRESS VÀ THỰC HÀNH CÀI ĐẶT (Câu 172 – Câu 182) ---
  262: { // User Câu 172
    exp: "Cấu hình VirtualHost mặc định cho kết nối mã hóa SSL/HTTPS trong máy chủ Apache lắng nghe tại cổng mạng chuẩn 443.",
    tip: "Mẹo nhớ: VirtualHost SSL mặc định lắng nghe tại cổng 443."
  },
  263: { // User Câu 173
    exp: "Đường dẫn mặc định truy cập vào trang quản trị của hệ thống CMS WordPress là thêm đuôi /wp-admin vào sau tên miền.",
    tip: "Mẹo nhớ: Trang quản trị WordPress = domain.com/wp-admin."
  },
  264: { // User Câu 174
    exp: "Cổng thông tin điện tử nguồn mở phục vụ khối hành chính công NukeViet eGovernment chính thức được công bố vào năm 2017.",
    tip: "Mẹo nhớ: NukeViet eGovernment công bố chính thức vào năm 2017."
  },
  265: { // User Câu 175
    exp: "Trong WordPress, plugin phổ biến và nhẹ nhất chuyên dùng để xây dựng các biểu mẫu liên hệ là Contact Form 7.",
    tip: "Mẹo nhớ: Plugin tạo form liên hệ WordPress phổ biến nhất là Contact Form 7."
  },
  266: { // User Câu 176
    exp: "Thuật ngữ Template trong Joomla được định nghĩa là tập hợp các tệp mã nguồn PHP, HTML, CSS, JavaScript kèm hình ảnh đóng gói nhằm định hình phong cách giao diện của trang web.",
    tip: "Mẹo nhớ: Template trong Joomla định hình giao diện và phong cách hiển thị website."
  },
  267: { // User Câu 177
    exp: "Khi khởi tạo cơ sở dữ liệu MySQL để cài đặt NukeViet, lựa chọn bảng mã utf8_unicode_ci đảm bảo sắp xếp và hiển thị tiếng Việt có dấu chính xác nhất.",
    tip: "Mẹo nhớ: Cài NukeViet chọn collation utf8_unicode_ci để hiển thị tiếng Việt chuẩn."
  },
  268: { // User Câu 178
    exp: "Tệp tin cấu hình văn bản trung tâm dùng để chỉnh sửa cổng web chuẩn HTTP (cổng 80) của máy chủ Apache trong XAMPP là tệp httpd.conf.",
    tip: "Mẹo nhớ: Đổi cổng Apache (cổng 80) sửa trong file httpd.conf."
  },
  269: { // User Câu 179
    exp: "Module trong kiến trúc Joomla là một tiện ích mở rộng gọn nhẹ, chuyên đảm nhận chức năng lấy dữ liệu và hiển thị nội dung tại các vị trí định sẵn trên trang.",
    tip: "Mẹo nhớ: Module trong Joomla là tiện ích gọn nhẹ hiển thị nội dung ở vị trí cụ thể."
  },
  270: { // User Câu 180
    exp: "Khi cấu hình cơ sở dữ liệu nhận diện tốt tiếng Việt, cả hai bảng mã utf8_unicode_ci và utf8_general_ci đều có thể sử dụng được.",
    tip: "Mẹo nhớ: Tiếng Việt trong MySQL dùng được cả utf8_unicode_ci và utf8_general_ci."
  },
  271: { // User Câu 181
    exp: "Các cổng của XAMPP được cấu hình qua các tệp của Apache và PHP; tệp mang tên mv.ini là tên giả định, không có chức năng quy định cổng kết nối nào.",
    tip: "Mẹo nhớ: Không có file cấu hình nào tên là mv.ini quy định cổng trong XAMPP."
  },
  272: { // User Câu 182
    exp: "Khi cài đặt NukeViet gặp thông báo thiếu thư viện xử lý đồ họa ảnh GD, cần mở file php.ini và kích hoạt dòng nạp mô-đun mở rộng extension=gd.",
    tip: "Mẹo nhớ: Bật thư viện ảnh GD trong php.ini: tìm và kích hoạt extension=gd."
  }
};

let updatedCount = 0;
for (const q of questions) {
  const custom = explanationsMap[q.id];
  if (custom) {
    const correctOpt = q.options[q.correctAnswer];
    // Build full high-value explanation
    q.explanation = `${custom.exp} Đáp án chính xác: "${correctOpt}".`;
    if (custom.tip) {
      q.tip = custom.tip;
    }
    updatedCount++;
  }
}

console.log(`Updated ${updatedCount} questions with user-provided explanations & tips.`);

// Generate the new file content
const outputHeader = `/**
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

export const MA_NGUON_MO_QUESTIONS = ${JSON.stringify(questions, null, 2)};
`;

fs.writeFileSync(currentFilePath, outputHeader, 'utf-8');
console.log(`Successfully wrote updated file to ${currentFilePath}`);
