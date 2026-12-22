// Ngân hàng 328 câu hỏi Công nghệ Java cho di động (HUBT - EduQuiz)
export const JAVA_MOBILE_QUESTIONS = [
  {
    "id": 1,
    "originalNum": 1,
    "originalNumber": 1,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Lớp cơ sở nào cho tất cả các lớp Android?",
    "image": null,
    "options": [
      "Object",
      "Class",
      "Android",
      "None of these"
    ],
    "correctAnswer": 0,
    "explanation": "Trong ngôn ngữ Java và nền tảng Android, `java.lang.Object` là lớp cha gốc (superclass) của tất cả các lớp. Mọi thành phần trong Android như `Context`, `Activity` hay `View` đều kế thừa trực tiếp hoặc gián tiếp từ `Object`.",
    "tip": "Mẹo nhớ [A]: Mọi class trong Java/Android đều kế thừa gốc từ java.lang.Object."
  },
  {
    "id": 2,
    "originalNum": 2,
    "originalNumber": 2,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Bạn có thể sử dụng trực tiếp nguồn tài nguyên nào sau đây từ những tài nguyên sẵn có?",
    "image": null,
    "options": [
      "style",
      "styleable",
      "string",
      "raw"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Android, tài nguyên `style` (như qua `android.R.style` hoặc `res/values/styles.xml`) cho phép áp dụng trực tiếp kiểu dáng/chủ đề có sẵn cho View và Activity. Ngược lại, `styleable` chỉ dùng để khai báo thuộc tính cho custom View; theo bộ đề trắc nghiệm gốc, `style` là đáp án được chọn.",
    "tip": "Mẹo nhớ [A]: Dùng trực tiếp kiểu giao diện có sẵn qua R.style -> chọn style."
  },
  {
    "id": 3,
    "originalNum": 3,
    "originalNumber": 3,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tệp nào sau đây mô tả ứng dụng đang được xây dựng và những thành phần nào — hoạt động,\ndịch vụ, v.v. — đang được ứng dụng đó cung cấp?",
    "image": null,
    "options": [
      "build.xml",
      "AndroidManifest.xml",
      "Manifest.xml",
      "Android.xml"
    ],
    "correctAnswer": 1,
    "explanation": "`AndroidManifest.xml` là tệp cấu hình bắt buộc ở thư mục gốc của ứng dụng Android. Tệp này mô tả thông tin gói, quyền truy cập và khai báo tất cả thành phần như `Activity`, `Service`, `BroadcastReceiver` và `ContentProvider`.",
    "tip": "Mẹo nhớ [B]: Tệp mô tả ứng dụng và các thành phần luôn là AndroidManifest.xml."
  },
  {
    "id": 4,
    "originalNum": 4,
    "originalNumber": 4,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tập lệnh nào sau đây được sử dụng để xây dựng ứng dụng và cài đặt nó trên thiết bị?",
    "image": null,
    "options": [
      "build.xml",
      "AndroidManifest.xml",
      "Manifest.xml",
      "Android.xml"
    ],
    "correctAnswer": 0,
    "explanation": "Trong dự án Android truyền thống sử dụng công cụ Apache Ant (trước thời Gradle), `build.xml` là tệp tập lệnh quy định quy trình biên dịch, đóng gói `.apk` và cài đặt ứng dụng lên thiết bị hoặc máy ảo.",
    "tip": "Mẹo nhớ [A]: Tập lệnh build và cài đặt kiểu Ant truyền thống là build.xml."
  },
  {
    "id": 5,
    "originalNum": 5,
    "originalNumber": 5,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Điều nào sau đây chứa ứng dụng sau khi nó được biên dịch?",
    "image": null,
    "options": [
      "asses/",
      "src/",
      "bin/",
      "res/"
    ],
    "correctAnswer": 2,
    "explanation": "Trong cấu trúc thư mục dự án Android cổ điển (Eclipse/Ant), thư mục `bin/` (binary) chứa toàn bộ kết quả đầu ra sau khi biên dịch như file `.class`, `classes.dex` và gói cài đặt `.apk`.",
    "tip": "Mẹo nhớ [C]: bin/ (binary) là nơi chứa sản phẩm ứng dụng sau khi biên dịch."
  },
  {
    "id": 6,
    "originalNum": 6,
    "originalNumber": 6,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Câu nào sau đây chứa mã nguồn Java của ứng dụng?",
    "image": null,
    "options": [
      "res/",
      "asses/",
      "src/",
      "bin/"
    ],
    "correctAnswer": 2,
    "explanation": "Thư mục `src/` (source) là nơi lưu trữ mã nguồn Java của ứng dụng Android như các lớp `Activity`, `Service` và logic xử lý. Trong khi đó, `res/` và `assets/` chứa tài nguyên, còn `bin/` chứa mã đã biên dịch.",
    "tip": "Mẹo nhớ [C]: src/ (source) chứa mã nguồn Java của ứng dụng."
  },
  {
    "id": 7,
    "originalNum": 7,
    "originalNumber": 7,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "res/ holds là thành phần nào?",
    "image": null,
    "options": [
      "resources",
      "Java source code",
      "application",
      "static files"
    ],
    "correctAnswer": 0,
    "explanation": "Thư mục `res/` (viết tắt của resources) chứa các tài nguyên chuẩn của ứng dụng như bố cục (`layout/`), hình ảnh (`drawable/`), chuỗi văn bản (`values/`) và được biên dịch tự động vào lớp `R`.",
    "tip": "Mẹo nhớ [A]: res/ là viết tắt của resources (tài nguyên giao diện, chuỗi, ảnh)."
  },
  {
    "id": 8,
    "originalNum": 8,
    "originalNumber": 8,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "assets/ holds là thành phần nào?",
    "image": null,
    "options": [
      "resources",
      "Java source code",
      "application",
      "static files"
    ],
    "correctAnswer": 3,
    "explanation": "Thư mục `assets/` lưu trữ các tệp tĩnh nguyên bản (`static files`) như font chữ, file HTML, JSON hoặc dữ liệu thô. Các tệp này không sinh mã ID trong lớp `R` mà được đọc theo đường dẫn thông qua `AssetManager`.",
    "tip": "Mẹo nhớ [D]: assets/ chứa các tệp tĩnh (static files) đọc qua AssetManager."
  },
  {
    "id": 9,
    "originalNum": 9,
    "originalNumber": 9,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tiện ích đơn giản nhất là label, trong Android được gọi là _____",
    "image": null,
    "options": [
      "TextView",
      "grid view",
      "tableview",
      "none of these"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Android, widget đơn giản nhất dùng để hiển thị văn bản (tương đương khái niệm `Label` trên các nền tảng giao diện khác) là `TextView` (`android.widget.TextView`).",
    "tip": "Mẹo nhớ [A]: Nhãn hiển thị chữ (Label) trong Android là TextView."
  },
  {
    "id": 10,
    "originalNum": 10,
    "originalNumber": 10,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tiện ích nào sau đây giúp bạn nhúng hình ảnh vào hoạt động của mình?",
    "image": null,
    "options": [
      "ImageView",
      "ImageButton",
      "Cả A và B",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Cả `ImageView` (hiển thị hình ảnh tĩnh/động) và `ImageButton` (kế thừa từ `ImageView`, hiển thị ảnh đóng vai trò nút bấm) đều là các widget cho phép nhúng hình ảnh vào giao diện `Activity`.",
    "tip": "Mẹo nhớ [C]: Nhúng ảnh vào Activity dùng được cả ImageView và ImageButton."
  },
  {
    "id": 11,
    "originalNum": 11,
    "originalNumber": 11,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trường _____ cung cấp hỗ trợ chính tả tự động.",
    "image": null,
    "options": [
      "Android:autoText",
      "Android:capitalize",
      "Android:digits",
      "Android:singleLine"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính XML `android:autoText` trên `EditText` (ở các phiên bản API cũ) bật tính năng tự động sửa lỗi chính tả phổ biến khi người dùng nhập liệu. Các thuộc tính còn lại dùng để viết hoa (`capitalize`), giới hạn chữ số (`digits`) hoặc ép một dòng (`singleLine`).",
    "tip": "Mẹo nhớ [A]: autoText = tự động hỗ trợ sửa chính tả khi nhập văn bản."
  },
  {
    "id": 12,
    "originalNum": 12,
    "originalNumber": 12,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trường _____ chỉ chấp nhận một số chữ số nhất định.",
    "image": null,
    "options": [
      "Android:autoText",
      "Android:capitalize",
      "Android:digits",
      "Android:singleLine"
    ],
    "correctAnswer": 2,
    "explanation": "Thuộc tính `android:digits` cho phép lập trình viên chỉ định chính xác tập các chữ số hoặc ký tự được phép nhập vào `EditText` (ví dụ `\"0123456789\"`), các ký tự nằm ngoài danh sách sẽ bị bỏ qua.",
    "tip": "Mẹo nhớ [C]: digits = chỉ chấp nhận các chữ số/ký tự được liệt kê."
  },
  {
    "id": 13,
    "originalNum": 13,
    "originalNumber": 13,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trường _____ được sử dụng cho đầu vào một dòng hoặc đầu vào nhiều dòng.",
    "image": null,
    "options": [
      "Android:autoText",
      "Android:capitalize",
      "Android:digits",
      "Android:singleLine"
    ],
    "correctAnswer": 3,
    "explanation": "Thuộc tính `android:singleLine` nhận giá trị boolean để quy định ô nhập liệu (`EditText`/`TextView`) chỉ hiển thị trên một dòng duy nhất (`true`) hay cho phép xuống nhiều dòng (`false`).",
    "tip": "Mẹo nhớ [D]: singleLine chọn chế độ nhập liệu một dòng hay nhiều dòng."
  },
  {
    "id": 14,
    "originalNum": 14,
    "originalNumber": 14,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Chúng ta sử dụng phương pháp nào sau đây để lấy gốc của cây?",
    "image": null,
    "options": [
      "findViewById()",
      "getParentOfType()",
      "getRootView()",
      "getParent()"
    ],
    "correctAnswer": 2,
    "explanation": "Phương thức `View.getRootView()` trả về `View` gốc nằm ở đỉnh cao nhất của cây phân cấp giao diện (View hierarchy) chứa View hiện tại. Khác với `getParent()` chỉ trả về View cha trực tiếp hoặc `findViewById()` dùng để tìm View con.",
    "tip": "Mẹo nhớ [C]: Lấy gốc cây giao diện (root) gọi phương thức getRootView()."
  },
  {
    "id": 15,
    "originalNum": 15,
    "originalNumber": 15,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Nếu bạn muốn tăng khoảng trắng giữa các widget, bạn sẽ cần sử dụng thuộc tính ______:",
    "image": null,
    "options": [
      "Android:padding",
      "Android:digits",
      "Android:capitalize",
      "Android:autoText"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính `android:padding` tạo khoảng đệm bên trong giữa nội dung của widget và đường viền của nó. Trong bộ đề trắc nghiệm gốc, `Android:padding` được chọn làm đáp án cho câu hỏi tăng khoảng trắng của widget (dù khoảng cách giữa các widget với nhau thực tế dùng `layout_margin`).",
    "tip": "Mẹo nhớ [A]: Câu hỏi tăng khoảng trắng widget trong bộ đề này chọn Android:padding."
  },
  {
    "id": 16,
    "originalNum": 16,
    "originalNumber": 16,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Thuộc tính Android:layout_alignParentTop nhận một giá trị:",
    "image": null,
    "options": [
      "integer",
      "character",
      "float",
      "Boolean"
    ],
    "correctAnswer": 3,
    "explanation": "Trong `RelativeLayout`, thuộc tính `android:layout_alignParentTop` nhận giá trị kiểu `Boolean` (`true` hoặc `false`) để quyết định cạnh trên của widget có căn sát với cạnh trên của container cha hay không.",
    "tip": "Mẹo nhớ [D]: layout_alignParentTop nhận giá trị true/false -> kiểu Boolean."
  },
  {
    "id": 17,
    "originalNum": 17,
    "originalNumber": 17,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Hệ điều hành di động của Android dựa trên phiên bản sửa đổi của:",
    "image": null,
    "options": [
      "Linux kernel",
      "Unix kernel",
      "windows",
      "Mac"
    ],
    "correctAnswer": 0,
    "explanation": "Android được xây dựng dựa trên một phiên bản tùy biến của nhân Linux (`Linux kernel`). Tầng nhân này đảm nhiệm quản lý bộ nhớ, tiến trình, trình điều khiển thiết bị (driver), mạng và bảo mật hệ thống.",
    "tip": "Mẹo nhớ [A]: Tầng nền tảng thấp nhất của kiến trúc Android là Linux kernel."
  },
  {
    "id": 18,
    "originalNum": 18,
    "originalNumber": 18,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Có những lớp gói nào giúp truy cập mạng trong Android?",
    "image": null,
    "options": [
      "java.net",
      "android.net",
      "android.nfc",
      "android.mtp"
    ],
    "correctAnswer": 1,
    "explanation": "Gói `android.net` cung cấp các lớp đặc trưng của Android phục vụ truy cập và quản lý mạng (như `ConnectivityManager`, `Uri`, `NetworkInfo`), bổ sung cho các lớp mạng chuẩn của Java.",
    "tip": "Mẹo nhớ [B]: Truy cập mạng với lớp của Android SDK dùng gói android.net."
  },
  {
    "id": 19,
    "originalNum": 19,
    "originalNumber": 19,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Ứng dụng Android được viết bằng ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "java",
      ".Net",
      "linux",
      "c++"
    ],
    "correctAnswer": 0,
    "explanation": "Theo tài liệu và bộ đề Android truyền thống, ứng dụng Android được phát triển bằng ngôn ngữ lập trình Java, sau đó biên dịch sang bytecode `.dex` chạy trên máy ảo Dalvik/ART.",
    "tip": "Mẹo nhớ [A]: Ngôn ngữ lập trình chính thống truyền thống của Android là Java."
  },
  {
    "id": 20,
    "originalNum": 20,
    "originalNumber": 20,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để thao tác với Ngày/Giờ, gói nào được sử dụng trong android?",
    "image": null,
    "options": [
      "view",
      "test",
      "util",
      "text"
    ],
    "correctAnswer": 2,
    "explanation": "Trong bộ thư viện chuẩn (như `java.util` với `Date`, `Calendar` và các tiện ích liên quan), gói `util` chứa các lớp hỗ trợ xử lý ngày/giờ và cấu trúc dữ liệu, nên bộ đề chọn đáp án `util`.",
    "tip": "Mẹo nhớ [C]: Thao tác ngày/giờ và lớp tiện ích chung nằm trong gói util."
  },
  {
    "id": 21,
    "originalNum": 21,
    "originalNumber": 21,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để tạo giao diện người dùng trên Android, bạn phải sử dụng:",
    "image": null,
    "options": [
      "Eclipse",
      "java and XML",
      "java and SQL",
      "Java và Pusql"
    ],
    "correctAnswer": 1,
    "explanation": "Để xây dựng giao diện người dùng trong Android, lập trình viên kết hợp `XML` (khai báo cấu trúc layout trong `res/layout/`) và `Java` (xử lý logic, nạp giao diện và bắt sự kiện trong `Activity`/`Fragment`).",
    "tip": "Mẹo nhớ [B]: Giao diện Android = thiết kế bằng XML + điều khiển bằng Java."
  },
  {
    "id": 22,
    "originalNum": 22,
    "originalNumber": 22,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Dịch vụ nào sau đây được cung cấp bởi hệ điều hành Android?\n1. Location\n2. sensor reading\n3. WiFi\n4. cloud computing",
    "image": null,
    "options": [
      "1,2,3 và hơn thế nữa",
      "2,3,4 và hơn thế nữa",
      "Tất cả",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ điều hành Android cung cấp sẵn các dịch vụ nền tảng như định vị (`Location`), đọc dữ liệu cảm biến (`sensor reading`) và kết nối `WiFi`. Điện toán đám mây (`cloud computing`) là dịch vụ hạ tầng bên ngoài chứ không phải dịch vụ tích hợp của OS.",
    "tip": "Mẹo nhớ [A]: Location, sensor, WiFi thuộc Android OS; loại cloud computing -> 1,2,3."
  },
  {
    "id": 23,
    "originalNum": 23,
    "originalNumber": 23,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tại thời điểm thực hiện cuộc gọi mạng, giao diện người dùng bị chậm hoặc bị treo do:",
    "image": null,
    "options": [
      "hardware problem (vấn đề phần cứng)",
      "virus",
      "Network latency (độ trễ mạng)",
      "too much load (quá tải)"
    ],
    "correctAnswer": 2,
    "explanation": "Nếu thực hiện lời gọi mạng trực tiếp trên luồng giao diện chính (Main/UI thread), độ trễ mạng (`Network latency`) sẽ khiến luồng chính bị chặn chờ phản hồi, làm giao diện bị chậm, đơ hoặc treo (lỗi ANR).",
    "tip": "Mẹo nhớ [C]: Giao diện treo khi gọi mạng trên UI thread do Network latency (độ trễ mạng)."
  },
  {
    "id": 24,
    "originalNum": 24,
    "originalNumber": 24,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Sự thật buồn cười về sự khởi đầu của Android là...",
    "image": null,
    "options": [
      "it is call as Eureka (nó được gọi là Eureka)",
      "Phiên bản Android đầu tiên được phát hành mà không có điện thoại thực tế trên thị trường",
      "it is close source (nó là nguồn đóng)",
      "it is for desktop (nó dành cho máy tính để bàn)"
    ],
    "correctAnswer": 1,
    "explanation": "Một chi tiết thú vị khi Android mới ra mắt là Google đã phát hành phiên bản SDK đầu tiên (cuối năm 2007) cho lập trình viên thử nghiệm trên máy ảo trước khi chiếc điện thoại Android thương mại đầu tiên (HTC Dream / T-Mobile G1) bán ra vào năm 2008.",
    "tip": "Mẹo nhớ [B]: Android phát hành phiên bản SDK đầu tiên khi chưa có điện thoại thực tế."
  },
  {
    "id": 25,
    "originalNum": 25,
    "originalNumber": 25,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "_____ lập danh sách dữ liệu ứng dụng phù hợp cho các ứng dụng khác.",
    "image": null,
    "options": [
      "service provider (nhà cung cấp dịch vụ)",
      "content provider (nhà cung cấp nội dung)",
      "application provider (nhà cung cấp ứng dụng)",
      "Resource (Nguồn)"
    ],
    "correctAnswer": 1,
    "explanation": "`ContentProvider` là thành phần chịu trách nhiệm đóng gói, quản lý và chia sẻ dữ liệu có cấu trúc của ứng dụng (danh bạ, media, CSDL SQLite) cho các ứng dụng khác truy cập an toàn thông qua URI.",
    "tip": "Mẹo nhớ [B]: Thành phần chia sẻ dữ liệu giữa các ứng dụng là ContentProvider."
  },
  {
    "id": 26,
    "originalNum": 26,
    "originalNumber": 26,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Loại thông báo nào sau đây có sẵn trên Android?\n1. Test notification (Thông báo lớn nhất)\n2. Status bar notification (Thông báo trên thanh trạng thái)\n3. Dialog notification (Thông báo hộp thoại)\n4. alert notification (Thông báo cảnh báo)",
    "image": null,
    "options": [
      "1,2,3",
      "2,3,4",
      "1,3,4",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Theo bộ đề gốc tiếng Anh, Android có ba loại thông báo kinh điển là `Toast notification` (bị dịch nhầm trong đề thành \"Test notification\"), `Status bar notification` và `Dialog notification`; do đó đáp án đúng của đề là `1,2,3`.",
    "tip": "Mẹo nhớ [A]: 3 loại thông báo cổ điển: Toast(Test), Status bar, Dialog -> 1,2,3."
  },
  {
    "id": 27,
    "originalNum": 27,
    "originalNumber": 27,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Android cung cấp một số chủ đề tiêu chuẩn, được liệt kê trong:",
    "image": null,
    "options": [
      "R.style",
      "X.style",
      "manifest.xml",
      "application"
    ],
    "correctAnswer": 0,
    "explanation": "Android cung cấp sẵn nhiều chủ đề (Theme) và kiểu dáng (Style) tiêu chuẩn thông qua lớp tài nguyên hệ thống `android.R.style` (viết gọn trong đề là `R.style`).",
    "tip": "Mẹo nhớ [A]: Chủ đề tiêu chuẩn có sẵn của Android được liệt kê trong R.style."
  },
  {
    "id": 28,
    "originalNum": 28,
    "originalNumber": 28,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Có thể viết mã Android bằng c/c++ không?",
    "image": null,
    "options": [
      "Có",
      "Không"
    ],
    "correctAnswer": 0,
    "explanation": "Có, Android cho phép viết các mô-đun mã nguồn bằng C/C++ (thường dùng cho xử lý đồ họa, game hoặc thuật toán cần hiệu năng cao) và kết nối với mã Java qua cơ chế JNI.",
    "tip": "Mẹo nhớ [A]: Android hỗ trợ viết mã C/C++ thông qua NDK và JNI -> Có."
  },
  {
    "id": 29,
    "originalNum": 29,
    "originalNumber": 29,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để viết mã Android bằng c/c++, bạn cần sử dụng:",
    "image": null,
    "options": [
      "SDK",
      "JDK",
      "NDK",
      "MDK"
    ],
    "correctAnswer": 2,
    "explanation": "Để biên dịch và nhúng mã nguồn C/C++ thành thư viện native (`.so`) dùng trong ứng dụng Android, lập trình viên cần cài đặt và sử dụng bộ công cụ `NDK` (Native Development Kit).",
    "tip": "Mẹo nhớ [C]: Viết code C/C++ trên Android cần bộ NDK (Native Development Kit)."
  },
  {
    "id": 30,
    "originalNum": 30,
    "originalNumber": 30,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Sử dụng nhà cung cấp nội dung, thao tác nào sau đây có thể thực hiện được?\n1. create\n2. read\n3. update\n4. delete",
    "image": null,
    "options": [
      "1,2,3",
      "2,3,4",
      "Tất cả 1,2,3,4",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "`ContentProvider` hỗ trợ đầy đủ cả 4 thao tác dữ liệu cơ bản (CRUD): Tạo (`create` qua `insert()`), Đọc (`read` qua `query()`), Cập nhật (`update` qua `update()`) và Xóa (`delete` qua `delete()`).",
    "tip": "Mẹo nhớ [C]: ContentProvider hỗ trợ đủ 4 thao tác CRUD (1,2,3,4)."
  },
  {
    "id": 31,
    "originalNum": 31,
    "originalNumber": 31,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để cập nhật nội dung của nhà cung cấp nội dung bằng cách sử dụng con trỏ và cam kết, bạn\ncần gọi:",
    "image": null,
    "options": [
      "commitUpdates()",
      "updates()",
      "commit()",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trong các phiên bản Android đời đầu (API thấp), lớp `Cursor` từng cung cấp phương thức `commitUpdates()` để xác nhận và lưu các thay đổi dữ liệu trên con trỏ xuống `ContentProvider`.",
    "tip": "Mẹo nhớ [A]: Câu hỏi cập nhật bằng Cursor trong bộ đề cũ -> gọi commitUpdates()."
  },
  {
    "id": 32,
    "originalNum": 32,
    "originalNumber": 32,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để chèn dữ liệu vào nhà cung cấp nội dung, bạn cần sử dụng:\n1. Insert()\n2. BulkInsert()\n3. getContentProvider()\n4. update()",
    "image": null,
    "options": [
      "1 and 2",
      "3 and 4",
      "Tất cả 1,2,3,4",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Để chèn dữ liệu vào `ContentProvider` thông qua `ContentResolver`, lập trình viên dùng `insert()` (chèn một bản ghi) hoặc `bulkInsert()` (chèn nhiều bản ghi cùng lúc); `update()` dùng để cập nhật còn `getContentProvider()` không phải hàm chèn.",
    "tip": "Mẹo nhớ [A]: Chèn dữ liệu vào ContentProvider dùng insert() và bulkInsert() (1 and 2)."
  },
  {
    "id": 33,
    "originalNum": 33,
    "originalNumber": 33,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "BLOB nghĩa là gì?",
    "image": null,
    "options": [
      "Bytes less object (Đối tượng ít byte hơn)",
      "Binary large objects (Đối tượng lớn nhị phân)",
      "Binary low object (Đối tượng thấp nhị phân)",
      "bit low object (Đối tượng hỏi thấp)"
    ],
    "correctAnswer": 1,
    "explanation": "`BLOB` là viết tắt của `Binary Large Object` (đối tượng nhị phân kích thước lớn), một kiểu dữ liệu trong SQLite dùng để lưu trữ trực tiếp dữ liệu nhị phân như hình ảnh, âm thanh hoặc tệp tin.",
    "tip": "Mẹo nhớ [B]: BLOB = Binary Large Objects (đối tượng lớn nhị phân)."
  },
  {
    "id": 34,
    "originalNum": 34,
    "originalNumber": 34,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Android sử dụng cả nội dung ______ và loại ______ làm cách để xác định nội dung trên thiết\nbị.",
    "image": null,
    "options": [
      "Uri, MIME",
      "MIME, HTTP",
      "Uri, HTTP",
      "uri, FTP"
    ],
    "correctAnswer": 0,
    "explanation": "Android sử dụng `Uri` (như `content://...`) để xác định vị trí nguồn dữ liệu và loại `MIME` (như `image/jpeg`, `text/plain`) để mô tả định dạng dữ liệu trên thiết bị khi làm việc với `Intent` và `ContentProvider`.",
    "tip": "Mẹo nhớ [A]: Xác định nội dung trên Android luôn dùng cặp Uri và MIME."
  },
  {
    "id": 35,
    "originalNum": 35,
    "originalNumber": 35,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Yêu cầu sử dụng dữ liệu hoặc dịch vụ của ứng dụng khác yêu cầu phải thêm thành phần\nquyền của người dùng vào tệp ______ của bạn.",
    "image": null,
    "options": [
      "Manifest.xml",
      "Android.xml",
      "AndroidManifest.xml",
      "Không có đáp đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Khi ứng dụng cần truy cập dữ liệu hoặc dịch vụ được bảo vệ của hệ thống hay ứng dụng khác, bạn phải khai báo thẻ quyền `<uses-permission>` trong tệp `AndroidManifest.xml`.",
    "tip": "Mẹo nhớ [C]: Khai báo quyền (<uses-permission>) luôn đặt trong AndroidManifest.xml."
  },
  {
    "id": 36,
    "originalNum": 36,
    "originalNumber": 36,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Ứng dụng ______ là một ứng dụng giám sát email.",
    "image": null,
    "options": [
      "Mail",
      "Buzz",
      "MailBuzz",
      "MailBox"
    ],
    "correctAnswer": 2,
    "explanation": "Câu hỏi này trích từ bộ giáo trình/ngân hàng trắc nghiệm Android cũ, trong đó `MailBuzz` là tên ứng dụng mẫu được dùng để minh họa chức năng giám sát và thông báo email mới.",
    "tip": "Mẹo nhớ [C]: Ứng dụng ví dụ giám sát email trong tài liệu gốc là MailBuzz."
  },
  {
    "id": 37,
    "originalNum": 37,
    "originalNumber": 37,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "IPC là viết tắt của",
    "image": null,
    "options": [
      "Inter process communication",
      "Intra process communication",
      "Inter process control",
      "Intra process control"
    ],
    "correctAnswer": 0,
    "explanation": "`IPC` là viết tắt của `Inter-Process Communication` (giao tiếp liên tiến trình), cơ chế cho phép các tiến trình tách biệt trên Android trao đổi dữ liệu và tương tác với nhau thông qua Binder, Intent hoặc AIDL.",
    "tip": "Mẹo nhớ [A]: IPC = Inter-Process Communication (giao tiếp giữa các tiến trình)."
  },
  {
    "id": 38,
    "originalNum": 38,
    "originalNumber": 38,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Intent là phương tiện tương tác với các hoạt động hoặc các thành phần Android khác.",
    "image": null,
    "options": [
      "IPB",
      "IPC",
      "PCB",
      "PCI"
    ],
    "correctAnswer": 1,
    "explanation": "Trong Android, mỗi ứng dụng thường chạy trong một tiến trình riêng biệt; `Intent` đóng vai trò là thông điệp giao tiếp liên tiến trình (`IPC`) giúp kích hoạt và truyền dữ liệu giữa các `Activity`, `Service` và `BroadcastReceiver`.",
    "tip": "Mẹo nhớ [B]: Intent là phương tiện giao tiếp liên tiến trình -> IPC."
  },
  {
    "id": 39,
    "originalNum": 39,
    "originalNumber": 39,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trong Android, bạn có thể đưa ra thông báo qua",
    "image": null,
    "options": [
      "Notification",
      "NotificationManager",
      "note",
      "Manager"
    ],
    "correctAnswer": 1,
    "explanation": "Để tạo và hiển thị thông báo trên thanh trạng thái của hệ thống Android, ứng dụng sử dụng lớp `NotificationManager` (lấy qua `getSystemService(NOTIFICATION_SERVICE)`) rồi gọi phương thức `notify()`.",
    "tip": "Mẹo nhớ [B]: Đưa ra thông báo hệ thống thông qua lớp NotificationManager."
  },
  {
    "id": 40,
    "originalNum": 40,
    "originalNumber": 40,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trình quản lý thông báo (NotificationManager) là gì:",
    "image": null,
    "options": [
      "system service (dịch vụ hệ thống)",
      "user service (dịch vụ người dùng)",
      "Interactive service",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "`NotificationManager` là một dịch vụ hệ thống (`system service`) chạy sẵn ở tầng khung ứng dụng của Android, được ứng dụng truy xuất thông qua `getSystemService(Context.NOTIFICATION_SERVICE)`.",
    "tip": "Mẹo nhớ [A]: NotificationManager lấy từ getSystemService() -> là system service."
  },
  {
    "id": 41,
    "originalNum": 41,
    "originalNumber": 41,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Sau khi được cài đặt trên thiết bị, mỗi ứng dụng Android sẽ tồn tại trong?",
    "image": null,
    "options": [
      "device memory (Bộ nhớ thiết bị)",
      "external memory (Bộ nhớ ngoài)",
      "security sandbox (Hộp cát bảo mật)",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Nhờ cơ chế cô lập tiến trình của nhân Linux, mỗi ứng dụng Android sau khi cài đặt được gán một UID riêng và chạy độc lập trong một hộp cát bảo mật (`security sandbox`), không thể tự ý truy cập dữ liệu của ứng dụng khác.",
    "tip": "Mẹo nhớ [C]: Mỗi app Android tồn tại cô lập trong một security sandbox."
  },
  {
    "id": 42,
    "originalNum": 42,
    "originalNumber": 42,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Lớp hoạt động gốc?",
    "image": null,
    "options": [
      "Object",
      "Context",
      "ActivityGroup",
      "ContextThemeWrapper"
    ],
    "correctAnswer": 3,
    "explanation": "Trong cây kế thừa của lớp `Activity` (`Object -> Context -> ContextWrapper -> ContextThemeWrapper -> Activity`), `ContextThemeWrapper` là lớp cha trực tiếp bổ sung khả năng áp dụng giao diện/Theme cho `Activity`.",
    "tip": "Mẹo nhớ [D]: Lớp cha trực tiếp (hỗ trợ Theme) của Activity là ContextThemeWrapper."
  },
  {
    "id": 43,
    "originalNum": 43,
    "originalNumber": 43,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Các lớp con Trực tiếp, gián tiếp của Dịch vụ là gì?",
    "image": null,
    "options": [
      "RecognitionService",
      "RemoteViewsService",
      "SpellCheckerService",
      "InputMethodService"
    ],
    "correctAnswer": 3,
    "explanation": "Trong tài liệu tham chiếu lớp `android.app.Service` được dùng làm nguồn cho bộ đề gốc, `InputMethodService` (lớp nền tảng cho bàn phím ảo) là đáp án được chọn cho lớp con gián tiếp của `Service` (dù thực tế các lớp kia cũng kế thừa `Service`).",
    "tip": "Mẹo nhớ [D]: Câu hỏi lớp con của Service trong bộ đề này chọn InputMethodService."
  },
  {
    "id": 44,
    "originalNum": 44,
    "originalNumber": 44,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Các lớp con Trực tiếp của Hoạt động là gì?",
    "image": null,
    "options": [
      "AccountAuthenticatorActivity",
      "ActivityGroup",
      "ExpandableListActivity",
      "FragmentActivity",
      "ListActivity",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 5,
    "explanation": "Tất cả các lớp được liệt kê (`AccountAuthenticatorActivity`, `ActivityGroup`, `ExpandableListActivity`, `FragmentActivity`, `ListActivity`) đều kế thừa từ `android.app.Activity` nhằm cung cấp thêm hành vi chuyên biệt cho màn hình.",
    "tip": "Mẹo nhớ [F]: Các lớp đều có hậu tố Activity và kế thừa Activity -> Tất cả đáp án trên."
  },
  {
    "id": 45,
    "originalNum": 45,
    "originalNumber": 45,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Các lớp con Trực tiếp, gián tiếp của Hoạt động là gì?",
    "image": null,
    "options": [
      "LauncherActivity",
      "PreferenceActivity",
      "TabActivity",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 3,
    "explanation": "Cả `LauncherActivity`, `PreferenceActivity` và `TabActivity` đều là các lớp con trực tiếp hoặc gián tiếp (thông qua `ListActivity` hoặc `ActivityGroup`) của lớp `Activity` trong Android SDK.",
    "tip": "Mẹo nhớ [D]: LauncherActivity, PreferenceActivity, TabActivity đều kế thừa Activity -> Tất cả."
  },
  {
    "id": 46,
    "originalNum": 46,
    "originalNumber": 46,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Loại dịch vụ gốc?",
    "image": null,
    "options": [
      "Object",
      "Context",
      "ContextWrapper",
      "ContextThemeWrapper"
    ],
    "correctAnswer": 2,
    "explanation": "Theo hệ thống phân cấp lớp của `android.app.Service` (`Object -> Context -> ContextWrapper -> Service`), vì `Service` không có giao diện người dùng nên nó kế thừa trực tiếp từ `ContextWrapper` thay vì `ContextThemeWrapper`.",
    "tip": "Mẹo nhớ [C]: Service không dùng Theme nên kế thừa trực tiếp từ ContextWrapper."
  },
  {
    "id": 47,
    "originalNum": 47,
    "originalNumber": 47,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Thành phần nào không được kích hoạt bởi Intent?",
    "image": null,
    "options": [
      "Activity",
      "Services",
      "ContentProvider",
      "BroadcastReceiver"
    ],
    "correctAnswer": 2,
    "explanation": "Trong 4 thành phần chính của Android, `Activity`, `Service` và `BroadcastReceiver` đều được kích hoạt bằng `Intent`. Riêng `ContentProvider` không dùng `Intent` mà được kích hoạt khi có yêu cầu dữ liệu từ `ContentResolver`.",
    "tip": "Mẹo nhớ [C]: Chỉ ContentProvider không kích hoạt bằng Intent (mà dùng ContentResolver)."
  },
  {
    "id": 48,
    "originalNum": 48,
    "originalNumber": 48,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Khi nào nhà cung cấp nội dung sẽ được kích hoạt?",
    "image": null,
    "options": [
      "Using Intent",
      "Using SQLite",
      "Using ContentResolver",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Ứng dụng khách không gọi trực tiếp lớp `ContentProvider` mà phải gửi yêu cầu thông qua đối tượng `ContentResolver` (lấy bằng `getContentResolver()`); khi đó hệ thống mới tự động kích hoạt `ContentProvider` tương ứng.",
    "tip": "Mẹo nhớ [C]: Muốn kích hoạt/truy vấn ContentProvider phải thông qua ContentResolver."
  },
  {
    "id": 49,
    "originalNum": 49,
    "originalNumber": 49,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Đặc điểm quan trọng nào của thiết bị mà bạn nên xem xét khi thiết kế và phát triển ứng dụng\ncủa mình?",
    "image": null,
    "options": [
      "Screen size and density",
      "Input configurations",
      "Device features",
      "Platform Version",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 4,
    "explanation": "Vì thiết bị Android rất đa dạng, khi thiết kế ứng dụng cần cân nhắc đồng thời kích thước & mật độ màn hình, cấu hình nhập liệu (cảm ứng/bàn phím), tính năng phần cứng và phiên bản hệ điều hành Android.",
    "tip": "Mẹo nhớ [E]: Thiết kế app đa thiết bị Android phải xét đủ 4 yếu tố -> Tất cả."
  },
  {
    "id": 50,
    "originalNum": 50,
    "originalNumber": 50,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Kích thước màn hình trong Android là bao nhiêu?",
    "image": null,
    "options": [
      "Small",
      "Normal",
      "Large",
      "extra large",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 4,
    "explanation": "Android phân loại kích thước màn hình thiết bị thành 4 nhóm tổng quát là `small`, `normal`, `large` và `extra large` (`xlarge`) để lập trình viên tổ chức giao diện thích ứng qua các thư mục layout tương ứng.",
    "tip": "Mẹo nhớ [E]: 4 nhóm kích thước màn hình Android: small, normal, large, extra large -> Tất cả."
  },
  {
    "id": 51,
    "originalNum": 51,
    "originalNumber": 51,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Mật độ màn hình trong Android là bao nhiêu?",
    "image": null,
    "options": [
      "low density",
      "medium density",
      "high density",
      "extra high density",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 4,
    "explanation": "Android định nghĩa các nhóm mật độ điểm ảnh màn hình (DPI) cơ bản gồm `low` (`ldpi`), `medium` (`mdpi`), `high` (`hdpi`) và `extra high` (`xhdpi`) để lựa chọn tài nguyên hình ảnh sắc nét phù hợp.",
    "tip": "Mẹo nhớ [E]: Mật độ màn hình gồm low, medium, high, extra high -> Tất cả đáp án trên."
  },
  {
    "id": 52,
    "originalNum": 52,
    "originalNumber": 52,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Bạn có thể tắt một hoạt động bằng cách gọi phương thức ______ của nó:",
    "image": null,
    "options": [
      "onDestroy()",
      "finishActivity()",
      "finish()- hoàn thành",
      "Không có đáp đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Để chủ động đóng và kết thúc một `Activity` từ mã nguồn, ta gọi phương thức `finish()`. Hệ thống sau đó sẽ tự gọi các phương thức dọn dẹp vòng đời cho tới `onDestroy()` (không được gọi trực tiếp `onDestroy()` để tắt Activity).",
    "tip": "Mẹo nhớ [C]: Kết thúc một Activity bằng cách gọi phương thức finish()."
  },
  {
    "id": 53,
    "originalNum": 53,
    "originalNumber": 53,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Sự khác biệt giữa bối cảnh hoạt động và bối cảnh ứng dụng là gì?",
    "image": null,
    "options": [
      "Phiên bản Hoạt động được gắn với vòng đời của Hoạt động, trong khi phiên bản ứng dụng được gắn với vòng đời của ứng dụng.",
      "Phiên bản Hoạt động được gắn với vòng đời của ứng dụng, trong khi phiên bản ứng dụng được gắn với vòng đời của Hoạt động.",
      "Phiên bản Hoạt động được gắn với vòng đời của Hoạt động, trong khi phiên bản ứng dụng được gắn với vòng đời của ứng dụng",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "`Activity Context` gắn liền với vòng đời của một `Activity` cụ thể (bị hủy khi Activity đóng, dùng để hiển thị UI/Dialog), còn `Application Context` gắn với toàn bộ vòng đời ứng dụng (dùng cho Singleton, Database để tránh rò rỉ bộ nhớ). Theo khóa đáp án của đề, chọn A.",
    "tip": "Mẹo nhớ [A]: Activity Context theo Activity, Application Context theo ứng dụng -> chọn A."
  },
  {
    "id": 54,
    "originalNum": 54,
    "originalNumber": 54,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Cái nào KHÔNG liên quan đến lớp mảnh?",
    "image": null,
    "options": [
      "DialogFragment",
      "ListFragment",
      "PreferenceFragment",
      "CursorFragment"
    ],
    "correctAnswer": 3,
    "explanation": "Trong Android, `DialogFragment`, `ListFragment` và `PreferenceFragment` đều là các lớp con chuẩn kế thừa từ `Fragment`, còn `CursorFragment` không phải là một lớp có sẵn trong thư viện Android.",
    "tip": "Mẹo nhớ [D]: Dialog/List/PreferenceFragment có trong SDK; CursorFragment không tồn tại."
  },
  {
    "id": 55,
    "originalNum": 55,
    "originalNumber": 55,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Định nghĩa của Loader (Trình tải)?",
    "image": null,
    "options": [
      "trình tải giúp dễ dàng tải dữ liệu không đồng bộ trong một hoạt động hoặc đoạn.",
      "trình tải giúp dễ dàng tải dữ liệu đồng bộ trong một hoạt động hoặc đoạn",
      "Trình tải không giúp dễ dàng tải dữ liệu không đồng bộ trong một hoạt động hoặc đoạn.",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "`Loader` là cơ chế được giới thiệu từ Android 3.0 nhằm giúp lập trình viên tải dữ liệu một cách bất đồng bộ (không đồng bộ) trên luồng nền trong `Activity` hoặc `Fragment`, tránh gây đơ giao diện.",
    "tip": "Mẹo nhớ [A]: Loader dùng để tải dữ liệu không đồng bộ (asynchronous) trong Activity/Fragment."
  },
  {
    "id": 56,
    "originalNum": 56,
    "originalNumber": 56,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Đặc điểm của Loaders?",
    "image": null,
    "options": [
      "Chúng có sẵn cho mọi Hoạt động và Phần đoạn.",
      "Chúng cung cấp khả năng tải dữ liệu không đồng bộ.",
      "Họ giám sát nguồn dữ liệu của mình và đưa ra kết quả mới khi nội dung thay đổi.",
      "Chúng tự động kết nối lại với con trỏ của trình tải cuối cùng khi được tạo lại sau khi thay đổi cấu hình.",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 4,
    "explanation": "`Loader` có sẵn cho mọi `Activity` và `Fragment`, hỗ trợ nạp dữ liệu bất đồng bộ, tự động giám sát nguồn dữ liệu để cập nhật kết quả mới và tự kết nối lại con trỏ cũ sau khi thay đổi cấu hình (như xoay màn hình).",
    "tip": "Mẹo nhớ [E]: Loader có đủ cả 4 đặc điểm nêu trên -> Tất cả đáp án trên."
  },
  {
    "id": 57,
    "originalNum": 57,
    "originalNumber": 57,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Có bao nhiêu cách để bắt đầu dịch vụ?",
    "image": null,
    "options": [
      "Started",
      "Bound",
      "a & b",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Một `Service` trong Android có thể được khởi chạy theo hai hình thức: `Started` (bắt đầu qua `startService()`, chạy nền độc lập) và `Bound` (ràng buộc qua `bindService()`, cung cấp giao diện tương tác client-server).",
    "tip": "Mẹo nhớ [C]: Hai cách khởi tạo Service là Started và Bound -> a & b."
  },
  {
    "id": 58,
    "originalNum": 58,
    "originalNumber": 58,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Nếu dịch vụ của bạn là riêng tư đối với ứng dụng của riêng bạn và chạy trong cùng quy trình\nvới ứng dụng khách, bạn nên tạo giao diện của mình bằng cách mở rộng lớp ______?",
    "image": null,
    "options": [
      "Messenger",
      "Binder",
      "AIDL",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Khi `Bound Service` là dịch vụ nội bộ phục vụ riêng ứng dụng của bạn và chạy trong cùng tiến trình với client, cách đơn giản nhất để tạo giao diện giao tiếp là mở rộng lớp `Binder` và trả về từ `onBind()`.",
    "tip": "Mẹo nhớ [B]: Bound Service chạy cùng tiến trình (private) dùng lớp Binder."
  },
  {
    "id": 59,
    "originalNum": 59,
    "originalNumber": 59,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Nếu bạn cần giao diện của mình hoạt động trên nhiều quy trình khác nhau, bạn có thể tạo giao\ndiện cho dịch vụ bằng ______?",
    "image": null,
    "options": [
      "Binder",
      "Messenger",
      "AIDL",
      "b or c"
    ],
    "correctAnswer": 3,
    "explanation": "Khi `Bound Service` cần giao tiếp xuyên qua nhiều tiến trình khác nhau (IPC), bạn phải dùng `Messenger` (gửi thông điệp tuần tự qua Handler) hoặc `AIDL` (định nghĩa giao diện RPC hỗ trợ đa luồng), chứ không dùng `Binder` thuần trực tiếp.",
    "tip": "Mẹo nhớ [D]: Bound Service khác tiến trình dùng Messenger hoặc AIDL -> b or c."
  },
  {
    "id": 60,
    "originalNum": 60,
    "originalNumber": 60,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Async Task cho phép bạn thực hiện công việc không đồng bộ trên giao diện người dùng của\nmình.",
    "image": null,
    "options": [
      "true",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "`AsyncTask` cho phép thực hiện tác vụ nặng bất đồng bộ ở luồng nền (`doInBackground()`) rồi tự động đẩy kết quả về luồng giao diện (`onPostExecute()`) để cập nhật UI an toàn. Theo câu gốc tiếng Anh, khẳng định này là `true`.",
    "tip": "Mẹo nhớ [A]: AsyncTask thực hiện công việc bất đồng bộ gắn với UI -> true."
  },
  {
    "id": 61,
    "originalNum": 61,
    "originalNumber": 61,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Chúng ta cần sử dụng gói nào để viết các trường hợp kiểm thử Android?",
    "image": null,
    "options": [
      "view",
      "test",
      "util",
      "text"
    ],
    "correctAnswer": 1,
    "explanation": "Để viết các bài kiểm thử tự động (unit test, instrumentation test) cho các thành phần Android, SDK cung cấp các lớp kiểm thử chuyên dụng nằm trong gói `android.test`.",
    "tip": "Mẹo nhớ [B]: Gói chứa các lớp viết trường hợp kiểm thử Android là test (android.test)."
  },
  {
    "id": 62,
    "originalNum": 62,
    "originalNumber": 62,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Bạn nhận được phiên bản TabSpec từ máy chủ thông qua:",
    "image": null,
    "options": [
      "newTabSpec()",
      "setContent()",
      "setIndicator()",
      "setup()"
    ],
    "correctAnswer": 0,
    "explanation": "Khi làm việc với `TabHost` (bộ đề dịch \"host\" thành \"máy chủ\"), bạn gọi phương thức `newTabSpec(String tag)` trên `TabHost` để tạo một đối tượng `TabSpec` mới trước khi thiết lập nhãn (`setIndicator()`) và nội dung (`setContent()`).",
    "tip": "Mẹo nhớ [A]: Tạo instance TabSpec từ TabHost bằng hàm newTabSpec()."
  },
  {
    "id": 63,
    "originalNum": 63,
    "originalNumber": 63,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "ExpandableListView được sử dụng cho",
    "image": null,
    "options": [
      "simplified tree representation",
      "Tree generation",
      "Tree creation",
      "Tree deletion"
    ],
    "correctAnswer": 2,
    "explanation": "`ExpandableListView` là widget hiển thị danh sách phân cấp 2 cấp (nhóm cha và các mục con có thể thu gọn/mở rộng). Trong ngân hàng đề gốc (Sanfoundry), đáp án quy ước cho câu hỏi này là `Tree creation`.",
    "tip": "Mẹo nhớ [C]: ExpandableListView trong bộ đề này tương ứng với Tree creation."
  },
  {
    "id": 64,
    "originalNum": 64,
    "originalNumber": 64,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Để nhận một instance của Menu, chúng ta phải sử dụng",
    "image": null,
    "options": [
      "setup()",
      "setIndicator()",
      "onCreate()",
      "onCreateOptionsMenu()"
    ],
    "correctAnswer": 3,
    "explanation": "Để nhận đối tượng `Menu` của `Activity` và thêm các mục chọn vào thanh tùy chọn, lập trình viên phải ghi đè phương thức callback `onCreateOptionsMenu(Menu menu)`.",
    "tip": "Mẹo nhớ [D]: Nhận instance Menu để tạo menu cho Activity dùng onCreateOptionsMenu()."
  },
  {
    "id": 65,
    "originalNum": 65,
    "originalNumber": 65,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Nếu bạn cung cấp _____, mã định danh lựa chọn của bạn (tham số thứ hai) có thể là 0.",
    "image": null,
    "options": [
      "Runnable",
      "Tapas",
      "Includes",
      "Droide"
    ],
    "correctAnswer": 0,
    "explanation": "Câu hỏi này trích từ bộ đề tiếng Anh về việc đăng ký tác vụ hoặc mục menu: khi bạn truyền vào một `Runnable` (tham số xử lý trực tiếp), mã định danh lựa chọn ở tham số thứ hai có thể để là `0`.",
    "tip": "Mẹo nhớ [A]: Câu hỏi cung cấp tham số thứ nhất để tham số thứ hai bằng 0 -> Runnable."
  },
  {
    "id": 66,
    "originalNum": 66,
    "originalNumber": 66,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Menu có thể được đặt ở chế độ phím tắt theo bảng chữ cái bằng cách gọi:",
    "image": null,
    "options": [
      "setup()",
      "setQwertyMode()",
      "setContent()",
      "setIndicator()"
    ],
    "correctAnswer": 1,
    "explanation": "Phương thức `Menu.setQwertyMode(boolean isQwerty)` được gọi để bật chế độ phím tắt theo bảng chữ cái (bàn phím QWERTY) cho các mục trong `Menu` thay vì dùng phím số.",
    "tip": "Mẹo nhớ [B]: Bật phím tắt chữ cái cho Menu gọi setQwertyMode()."
  },
  {
    "id": 67,
    "originalNum": 67,
    "originalNumber": 67,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Thông thường loại MIME sẽ là",
    "image": null,
    "options": [
      "html",
      "text",
      "Text/HTML",
      "Doc"
    ],
    "correctAnswer": 2,
    "explanation": "Trong chuẩn trao đổi dữ liệu web và các thành phần như `WebView` hay `Intent` trên Android, kiểu `MIME` chuẩn dùng để chỉ tài liệu văn bản HTML là `text/html` (`Text/HTML`).",
    "tip": "Mẹo nhớ [C]: Kiểu MIME tiêu chuẩn của tài liệu HTML là Text/HTML."
  },
  {
    "id": 68,
    "originalNum": 68,
    "originalNumber": 68,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Đối với tài liệu MIME Text/Html, mã hóa sẽ ở _____",
    "image": null,
    "options": [
      "UTF-8",
      "ASCIEE",
      "EBCDIC",
      "BCD"
    ],
    "correctAnswer": 0,
    "explanation": "Đối với tài liệu HTML có kiểu MIME `text/html` trên Android (chẳng hạn khi truyền dữ liệu vào `WebView`), bảng mã ký tự chuẩn được sử dụng là `UTF-8` để hiển thị chính xác mọi bộ chữ.",
    "tip": "Mẹo nhớ [A]: Tài liệu MIME Text/HTML sử dụng chuẩn mã hóa UTF-8."
  },
  {
    "id": 69,
    "originalNum": 69,
    "originalNumber": 69,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Cấu hình cổng nối tiếp Bluetooth có được Android hỗ trợ không?",
    "image": null,
    "options": [
      "yes",
      "No"
    ],
    "correctAnswer": 0,
    "explanation": "Android có hỗ trợ cấu hình cổng nối tiếp Bluetooth (`SPP - Serial Port Profile`) thông qua API `BluetoothSocket` (`createRfcommSocketToServiceRecord`) để truyền nhận dữ liệu tuần tự với thiết bị Bluetooth.",
    "tip": "Mẹo nhớ [A]: Android hỗ trợ Bluetooth Serial Port Profile (SPP) -> yes."
  },
  {
    "id": 70,
    "originalNum": 70,
    "originalNumber": 70,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Android là gì?",
    "image": null,
    "options": [
      "mobile operating system",
      "windows operating system",
      "programming language",
      "application software"
    ],
    "correctAnswer": 0,
    "explanation": "Android là một hệ điều hành di động (`mobile operating system`) mã nguồn mở phát triển trên nền nhân Linux, chủ yếu dành cho điện thoại thông minh, máy tính bảng và các thiết bị thông minh.",
    "tip": "Mẹo nhớ [A]: Android là hệ điều hành di động (mobile operating system)."
  },
  {
    "id": 71,
    "originalNum": 71,
    "originalNumber": 71,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Định dạng nào sau đây không được Android hỗ trợ?",
    "image": null,
    "options": [
      "mp4",
      "3gp",
      "AVI",
      "FLV"
    ],
    "correctAnswer": 2,
    "explanation": "Trong bảng định dạng media chuẩn của Android đời đầu, các định dạng video `.mp4` và `.3gp` được hỗ trợ mặc định ở tầng framework, còn `AVI` không nằm trong danh sách hỗ trợ gốc (theo đáp án bộ đề).",
    "tip": "Mẹo nhớ [C]: Định dạng video không được Android hỗ trợ mặc định trong đề là AVI."
  },
  {
    "id": 72,
    "originalNum": 72,
    "originalNumber": 72,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Các trình duyệt có sẵn cho Android đều dựa trên:",
    "image": null,
    "options": [
      "google chrome",
      "firefox",
      "open source webkit",
      "IE"
    ],
    "correctAnswer": 2,
    "explanation": "Trình duyệt web mặc định và thành phần `WebView` trên các phiên bản Android truyền thống được xây dựng dựa trên engine dựng trang mã nguồn mở `WebKit` (`open source webkit`).",
    "tip": "Mẹo nhớ [C]: Trình duyệt Android đời đầu dùng engine open source webkit."
  },
  {
    "id": 73,
    "originalNum": 73,
    "originalNumber": 73,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tập đoàn nào sau đây đã mua Android?",
    "image": null,
    "options": [
      "microsoft",
      "apple",
      "google",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Công ty khởi nghiệp Android Inc. được tập đoàn `Google` mua lại vào năm 2005 và tiếp tục phát triển thành hệ điều hành Android ngày nay.",
    "tip": "Mẹo nhớ [C]: Tập đoàn mua lại Android (năm 2005) là Google."
  },
  {
    "id": 74,
    "originalNum": 74,
    "originalNumber": 74,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Tính năng nào sau đây được Android hỗ trợ?",
    "image": null,
    "options": [
      "Multitasking",
      "Bluetooth",
      "video chatting",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 3,
    "explanation": "Hệ điều hành Android hỗ trợ đầy đủ cả khả năng chạy đa nhiệm nhiều ứng dụng (`Multitasking`), kết nối `Bluetooth` và gọi `video chatting` thông qua camera và API truyền thông.",
    "tip": "Mẹo nhớ [D]: Multitasking, Bluetooth, video chatting đều được Android hỗ trợ -> Tất cả."
  },
  {
    "id": 75,
    "originalNum": 75,
    "originalNumber": 75,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Ý nghĩa của localization là?",
    "image": null,
    "options": [
      "đại diện cho các sản phẩm bằng các ngôn ngữ khác nhau",
      "đại diện cho các sản phẩm ở khu vực khác nhau",
      "đại diện cho người dân bằng các ngôn ngữ khác nhau",
      "đại diện cho các sản phẩm bằng các ngôn ngữ khác nhau với thuộc tính khác nhau"
    ],
    "correctAnswer": 0,
    "explanation": "`Localization` (bản địa hóa) là quá trình thiết kế để ứng dụng có thể hiển thị nội dung và sản phẩm bằng nhiều ngôn ngữ khác nhau phù hợp với từng thị trường (ví dụ qua các thư mục `res/values-vi/`, `res/values-ja/`).",
    "tip": "Mẹo nhớ [A]: Localization = thể hiện sản phẩm bằng các ngôn ngữ khác nhau."
  },
  {
    "id": 76,
    "originalNum": 76,
    "originalNumber": 76,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "APK là gì?",
    "image": null,
    "options": [
      "application package kit",
      "Application package file",
      "Android package kit",
      "Android package file"
    ],
    "correctAnswer": 2,
    "explanation": "`APK` là viết tắt của `Android Package Kit` (còn gọi là Android Application Package), định dạng tệp đóng gói toàn bộ mã bytecode `.dex`, tài nguyên và manifest để cài đặt ứng dụng lên Android.",
    "tip": "Mẹo nhớ [C]: APK = Android Package Kit."
  },
  {
    "id": 77,
    "originalNum": 77,
    "originalNumber": 77,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "ADB là viết tắt của",
    "image": null,
    "options": [
      "Android Debug Bridge",
      "Application Debug Bridge",
      "Android data bridge",
      "Application data bridge"
    ],
    "correctAnswer": 0,
    "explanation": "`ADB` là viết tắt của `Android Debug Bridge`, công cụ dòng lệnh cầu nối giúp máy tính giao tiếp với thiết bị Android hoặc máy ảo để cài APK, truyền tệp, chạy shell và gỡ lỗi.",
    "tip": "Mẹo nhớ [A]: ADB = Android Debug Bridge (cầu nối gỡ lỗi)."
  },
  {
    "id": 78,
    "originalNum": 78,
    "originalNumber": 78,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Android có đưa ra giả định về kích thước màn hình, độ phân giải hoặc chipset của thiết bị\nkhông?",
    "image": null,
    "options": [
      "Yes",
      "no"
    ],
    "correctAnswer": 1,
    "explanation": "Android được thiết kế để chạy trên rất nhiều phần cứng khác nhau, vì vậy hệ điều hành không đặt ra giả định cố định (`no`) về kích thước màn hình, độ phân giải hay loại chipset của thiết bị.",
    "tip": "Mẹo nhớ [B]: Android chạy trên đa dạng phần cứng nên không giả định trước -> no."
  },
  {
    "id": 79,
    "originalNum": 79,
    "originalNumber": 79,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Đối với _____, mã được Android sử dụng không phải là mã nguồn mở.",
    "image": null,
    "options": [
      "Device driver",
      "video driver",
      "WiFi driver",
      "Bluetooth driver"
    ],
    "correctAnswer": 2,
    "explanation": "Theo tài liệu kiến trúc Android trong bộ đề gốc, phần lớn mã nguồn Android là mở, nhưng một số driver/firmware phần cứng độc quyền từ nhà sản xuất không phải mã nguồn mở — đáp án quy định của đề là `WiFi driver`.",
    "tip": "Mẹo nhớ [C]: Trình điều khiển không mở mã nguồn trong câu hỏi này là WiFi driver."
  },
  {
    "id": 80,
    "originalNum": 80,
    "originalNumber": 80,
    "part": "Phần 1: Kiến trúc Android, Manifest, Tài nguyên & Thành phần cơ bản",
    "question": "Trình biên dịch nào được sử dụng để biên dịch mã Android?",
    "image": null,
    "options": [
      "Mobile Interpretive Compiler",
      "Dex compiler",
      "AIC",
      "DIC"
    ],
    "correctAnswer": 1,
    "explanation": "Sau khi trình biên dịch Java (`javac`) tạo ra các file `.class`, trình biên dịch `Dex compiler` (`dx`/`d8`) sẽ biên dịch tiếp chúng thành tệp bytecode `.dex` (Dalvik Executable) tối ưu cho thiết bị di động Android.",
    "tip": "Mẹo nhớ [B]: Biên dịch bytecode Java sang .dex trên Android dùng Dex compiler."
  },
  {
    "id": 81,
    "originalNum": 81,
    "originalNumber": 81,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Thành phần nào sau đây là thành phần của tệp APK?",
    "image": null,
    "options": [
      "Resources",
      "Delvik Executable",
      "Cả A và B",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Một tệp `.apk` là gói lưu trữ chứa đầy đủ cả phần tài nguyên ứng dụng (`Resources` như `res/`, `resources.arsc`, `AndroidManifest.xml`) lẫn tệp mã thực thi `Dalvik Executable` (`classes.dex`, trong đề viết nhầm là \"Delvik Executable\").",
    "tip": "Mẹo nhớ [C]: Cấu trúc file APK gồm cả Resources và Dalvik Executable -> Cả A và B."
  },
  {
    "id": 82,
    "originalNum": 82,
    "originalNumber": 82,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android có hỗ trợ AWT và Swing không?",
    "image": null,
    "options": [
      "YES",
      "No"
    ],
    "correctAnswer": 1,
    "explanation": "Android không hỗ trợ (`No`) các thư viện giao diện đồ họa máy tính để bàn của Java như `AWT` và `Swing`. Thay vào đó, Android xây dựng bộ khung giao diện riêng dựa trên `View`, `ViewGroup` và các bố cục XML.",
    "tip": "Mẹo nhớ [B]: Android dùng hệ thống View riêng, không hỗ trợ AWT và Swing -> No."
  },
  {
    "id": 83,
    "originalNum": 83,
    "originalNumber": 83,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Có thể chạy mã nguồn java trực tiếp trên Android không?",
    "image": null,
    "options": [
      "YES",
      "No"
    ],
    "correctAnswer": 1,
    "explanation": "Mã nguồn Java (.java) không thể chạy trực tiếp trên Android mà phải được biên dịch sang Java bytecode (.class), rồi chuyển đổi thành tệp Dalvik Executable (.dex) để máy ảo Dalvik/ART thực thi.",
    "tip": "Mẹo nhớ [B]: Java phải qua .class rồi .dex mới chạy được trên Android -> No."
  },
  {
    "id": 84,
    "originalNum": 84,
    "originalNumber": 84,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "AVD là viết tắt của",
    "image": null,
    "options": [
      "Android Virtual Device",
      "application virtual device",
      "Android video device",
      "None"
    ],
    "correctAnswer": 0,
    "explanation": "AVD là viết tắt của Android Virtual Device, tức thiết bị ảo Android dùng để cấu hình phần cứng và phiên bản hệ điều hành giả lập trên Emulator khi kiểm thử ứng dụng.",
    "tip": "Mẹo nhớ [A]: AVD = Android Virtual Device (Thiết bị ảo Android)."
  },
  {
    "id": 85,
    "originalNum": 85,
    "originalNumber": 85,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp nào sau đây được sử dụng để cung cấp bố cục cho màn hình của bạn?\n1. Strings XML\n2. R file\n3. Manifest\n4. Layout file",
    "image": null,
    "options": [
      "4",
      "1",
      "Tất cả 1,2,3,4",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp Layout (mục 4, dạng XML trong res/layout/) chịu trách nhiệm định nghĩa bố cục và các thành phần giao diện cho màn hình. Strings XML lưu chuỗi văn bản, R file lưu ID tài nguyên còn Manifest khai báo cấu trúc ứng dụng.",
    "tip": "Mẹo nhớ [A]: Layout file (số 4) quyết định bố cục màn hình -> chọn 4."
  },
  {
    "id": 86,
    "originalNum": 86,
    "originalNumber": 86,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp nào sau đây giải thích ứng dụng bao gồm những gì?",
    "image": null,
    "options": [
      "Strings XML",
      "R file",
      "Manifest",
      "Layout file"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp AndroidManifest.xml là bản mô tả tổng thể ứng dụng gồm những thành phần nào (Activity, Service, BroadcastReceiver, ContentProvider), tên gói, các quyền yêu cầu và thông tin cấu hình hệ thống.",
    "tip": "Mẹo nhớ [C]: Manifest = bản khai báo toàn bộ thành phần và quyền của ứng dụng."
  },
  {
    "id": 87,
    "originalNum": 87,
    "originalNumber": 87,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Ứng dụng Android sử dụng mã nguồn nào sau đây và chuyển đổi nó thành tệp thực thi Delvik?",
    "image": null,
    "options": [
      "the SDK",
      "the JDK",
      "java source code",
      ".NET source code"
    ],
    "correctAnswer": 2,
    "explanation": "Quy trình build Android lấy mã nguồn Java (java source code), biên dịch qua JDK thành các tệp .class rồi dùng công cụ của SDK chuyển đổi thành tệp thực thi Dalvik (.dex).",
    "tip": "Mẹo nhớ [C]: Nguồn đầu vào để chuyển thành file Dalvik (.dex) là java source code."
  },
  {
    "id": 88,
    "originalNum": 88,
    "originalNumber": 88,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Nhà phát triển sử dụng công cụ nào sau đây để kiểm thử ứng dụng?\n1. điện thoại Android vật lý\n2. SDK\n3. Trình mô phỏng bên thứ ba\n4. JDK\n5. winrunner",
    "image": null,
    "options": [
      "1,2,3",
      "3,4,5",
      "Tất cả 1,2,3,4,5",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Để kiểm thử ứng dụng Android, nhà phát triển dùng điện thoại Android thật (1), bộ công cụ SDK/Emulator (2) hoặc trình giả lập bên thứ ba (3); còn JDK chỉ dùng để biên dịch Java và WinRunner là công cụ kiểm thử ứng dụng Windows/Web cũ.",
    "tip": "Mẹo nhớ [A]: Test Android dùng máy thật (1), SDK (2), giả lập thứ ba (3) -> 1,2,3."
  },
  {
    "id": 89,
    "originalNum": 89,
    "originalNumber": 89,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Eclipse là:",
    "image": null,
    "options": [
      "Android tool",
      "IDE",
      "Android interface",
      "Không đáp án đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Eclipse là một môi trường phát triển tích hợp (IDE - Integrated Development Environment) mã nguồn mở từng được sử dụng phổ biến cùng plugin ADT để lập trình Android trước khi Android Studio ra đời.",
    "tip": "Mẹo nhớ [B]: Eclipse là phần mềm viết code tích hợp -> IDE."
  },
  {
    "id": 90,
    "originalNum": 90,
    "originalNumber": 90,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Thư mục con 'values' có ______ xác định giá trị không đổi.",
    "image": null,
    "options": [
      "XML file",
      "Image file",
      "doc file",
      "none of these"
    ],
    "correctAnswer": 0,
    "explanation": "Thư mục con res/values/ trong dự án Android chứa các tệp XML (như strings.xml, colors.xml, dimens.xml) dùng để khai báo các giá trị hằng số và tài nguyên dùng chung.",
    "tip": "Mẹo nhớ [A]: Thư mục values/ chứa các file XML định nghĩa hằng số (chuỗi, màu, kích thước)."
  },
  {
    "id": 91,
    "originalNum": 91,
    "originalNumber": 91,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp R tạo...........",
    "image": null,
    "options": [
      "Automatically",
      "Manually",
      "Emulated",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp R.java được Android SDK tự động tạo ra và cập nhật (Automatically) mỗi khi biên dịch tài nguyên trong thư mục res/, giúp mã Java truy cập tài nguyên qua hằng số ID.",
    "tip": "Mẹo nhớ [A]: File R được SDK sinh ra tự động (Automatically), không tự sửa tay."
  },
  {
    "id": 92,
    "originalNum": 92,
    "originalNumber": 92,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cần có SDK Android để phát triển ứng dụng cho Android.",
    "image": null,
    "options": [
      "Yes",
      "No"
    ],
    "correctAnswer": 0,
    "explanation": "Android SDK là bộ công cụ bắt buộc để phát triển ứng dụng Android vì nó cung cấp thư viện API nền tảng, trình biên dịch tài nguyên, công cụ debug (adb) và trình giả lập.",
    "tip": "Mẹo nhớ [A]: Lập trình Android bắt buộc phải có Android SDK -> Yes."
  },
  {
    "id": 93,
    "originalNum": 93,
    "originalNumber": 93,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp _____ nào sau đây chứa văn bản mà ứng dụng của bạn đã sử dụng?",
    "image": null,
    "options": [
      "web.xml",
      "manifest.xml",
      "string.xml",
      "text.xml"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp strings.xml (trong đề ghi là string.xml) đặt trong res/values/ dùng để lưu trữ tập trung các chuỗi văn bản hiển thị trong ứng dụng, thuận tiện cho việc tái sử dụng và dịch đa ngôn ngữ.",
    "tip": "Mẹo nhớ [C]: Văn bản/chuỗi chữ của ứng dụng lưu trong string.xml."
  },
  {
    "id": 94,
    "originalNum": 94,
    "originalNumber": 94,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cái nào sau đây không có bất kỳ thành phần UI nào và chạy dưới dạng tiến trình nền?",
    "image": null,
    "options": [
      "services",
      "Simulator",
      "Emulator",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Service là thành phần chạy ở chế độ nền (background) để xử lý các tác vụ dài hạn như phát nhạc hay tải dữ liệu mà không cần cung cấp bất kỳ giao diện người dùng (UI) nào.",
    "tip": "Mẹo nhớ [A]: Không có UI + chạy nền = Services."
  },
  {
    "id": 95,
    "originalNum": 95,
    "originalNumber": 95,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Một màn hình duy nhất mà người dùng nhìn thấy trên thiết bị cùng một lúc, được gọi là\n______",
    "image": null,
    "options": [
      "Service",
      "GUI",
      "activity",
      "Application"
    ],
    "correctAnswer": 2,
    "explanation": "Activity đại diện cho một màn hình giao diện đơn lẻ mà người dùng nhìn thấy và tương tác trực tiếp tại một thời điểm trong ứng dụng Android.",
    "tip": "Mẹo nhớ [C]: Một màn hình hiển thị đơn lẻ cho người dùng = Activity."
  },
  {
    "id": 96,
    "originalNum": 96,
    "originalNumber": 96,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Nếu Đoạn và hoạt động đang chạy và hoạt động bị hủy thì ảnh hưởng đến đoạn đó là gì?",
    "image": null,
    "options": [
      "Fragment is destroyed",
      "Fragment runs as it is",
      "Fragment goes in idle state",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Fragment luôn tồn tại phụ thuộc vào vòng đời của Activity chứa nó (host Activity). Do đó, khi Activity đang chạy bị hủy (onDestroy), toàn bộ Fragment gắn trong nó cũng bị hủy theo.",
    "tip": "Mẹo nhớ [A]: Fragment sống bám Activity -> Activity hủy thì Fragment is destroyed."
  },
  {
    "id": 97,
    "originalNum": 97,
    "originalNumber": 97,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Các trạng thái trong vòng đời sử dụng là gì?\n1. bắt đầu - starting\n2. tạm dừng - paused\n3. đang chạy - running\n4. bị hủy - destroyed\n5. chờ - wait\n6. kết thúc - yield",
    "image": null,
    "options": [
      "1,3,4",
      "1,2,3,5",
      "2,5,6",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Theo đáp án của bộ đề gốc, các trạng thái được chọn gồm bắt đầu (starting - 1), đang chạy (running - 3) và bị hủy (destroyed - 4); lưu ý trong vòng đời chuẩn của Activity thực tế còn có trạng thái tạm dừng (paused) và dừng (stopped).",
    "tip": "Mẹo nhớ [A]: Theo bộ đề nguồn chọn 3 mốc chính: starting (1), running (3), destroyed (4)."
  },
  {
    "id": 98,
    "originalNum": 98,
    "originalNumber": 98,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Trong ______, người gửi chỉ định loại người nhận.",
    "image": null,
    "options": [
      "Implicit intent",
      "Explicit intent",
      "a and b",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Implicit Intent (Intent ngầm định), thành phần gửi không chỉ đích danh lớp nhận mà chỉ định loại hành động, kiểu dữ liệu hoặc loại người nhận để hệ thống Android tìm thành phần phù hợp xử lý.",
    "tip": "Mẹo nhớ [A]: Chỉ định loại/hành động thay vì tên lớp cụ thể -> Implicit intent."
  },
  {
    "id": 99,
    "originalNum": 99,
    "originalNumber": 99,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Ở trạng thái tạm dừng - pause",
    "image": null,
    "options": [
      "hoạt động không được chú ý nhưng hiển thị trên màn hình",
      "hoạt động không được chú ý, không hiển thị trên màn hình",
      "hoạt động không được tập trung, không hiển thị trên màn hình",
      "hoạt động tập trung, cũng hiển thị trên màn hình",
      "hoạt động được tập trung, không hiển thị trên màn hình"
    ],
    "correctAnswer": 0,
    "explanation": "Khi Activity ở trạng thái tạm dừng (Paused sau onPause), nó mất quyền điều khiển/tập trung (không còn focus, ví dụ bị hộp thoại che một phần) nhưng giao diện vẫn còn hiển thị trên màn hình.",
    "tip": "Mẹo nhớ [A]: Paused = mất focus (không được chú ý) nhưng vẫn hiển thị trên màn hình."
  },
  {
    "id": 100,
    "originalNum": 100,
    "originalNumber": 100,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "______ có số dữ liệu được Android tự động cung cấp cho bạn.",
    "image": null,
    "options": [
      "Apache",
      "Oracle",
      "SQLite",
      "MySQL"
    ],
    "correctAnswer": 2,
    "explanation": "Android tích hợp sẵn hệ quản trị cơ sở dữ liệu quan hệ gọn nhẹ SQLite ngay trong hệ điều hành, giúp ứng dụng lưu trữ và truy vấn dữ liệu có cấu trúc cục bộ mà không cần cài thêm server ngoài.",
    "tip": "Mẹo nhớ [C]: Database tích hợp sẵn mặc định trong Android là SQLite."
  },
  {
    "id": 101,
    "originalNum": 101,
    "originalNumber": 101,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Bố cục trong android?",
    "image": null,
    "options": [
      "Frame Layout",
      "Linear Layout",
      "Relative Layout",
      "Table Layout",
      "Tất cả đáp án trên"
    ],
    "correctAnswer": 4,
    "explanation": "Android hỗ trợ đầy đủ các lớp bố cục (Layout/ViewGroup) phổ biến như FrameLayout, LinearLayout, RelativeLayout và TableLayout để sắp xếp các thành phần giao diện trên màn hình.",
    "tip": "Mẹo nhớ [E]: Frame, Linear, Relative, Table đều là Layout chuẩn của Android -> Tất cả."
  },
  {
    "id": 102,
    "originalNum": 102,
    "originalNumber": 102,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Các lớp hộp thoại trong Android?",
    "image": null,
    "options": [
      "AlertDialog",
      "ProgressDialog",
      "DatePickerDialog",
      "TimePickerDialog",
      "Tất cả đáp án"
    ],
    "correctAnswer": 4,
    "explanation": "Android cung cấp sẵn nhiều lớp hộp thoại chuyên dụng gồm AlertDialog (cảnh báo/xác nhận), ProgressDialog (tiến trình), DatePickerDialog (chọn ngày) và TimePickerDialog (chọn giờ).",
    "tip": "Mẹo nhớ [E]: Alert, Progress, DatePicker, TimePicker đều là lớp Dialog -> Tất cả."
  },
  {
    "id": 103,
    "originalNum": 103,
    "originalNumber": 103,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Nếu bạn muốn chia sẻ dữ liệu trên tất cả các ứng dụng, bạn nên chọn?",
    "image": null,
    "options": [
      "Shared Preferences",
      "Internal Storage",
      "SQLite Databases",
      "content provider"
    ],
    "correctAnswer": 3,
    "explanation": "ContentProvider là thành phần chuẩn của Android cho phép chia sẻ dữ liệu có cấu trúc giữa nhiều ứng dụng khác nhau thông qua URI và ContentResolver; SharedPreferences hay Internal Storage chỉ phục vụ nội bộ ứng dụng.",
    "tip": "Mẹo nhớ [D]: Chia sẻ dữ liệu xuyên suốt các ứng dụng khác nhau dùng Content Provider."
  },
  {
    "id": 104,
    "originalNum": 104,
    "originalNumber": 104,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Sự khác biệt giữa api android và api google?",
    "image": null,
    "options": [
      "API google bao gồm Google Maps và các thư viện dành riêng cho Google khác. Android chỉ bao gồm các thư viện Android cốt lõi.",
      "API google chỉ bao gồm các thư viện Android cốt lõi. Android bao gồm Google Maps và các thư viện dành riêng cho Google khác.",
      "Không có đáp án"
    ],
    "correctAnswer": 0,
    "explanation": "Android API chỉ bao gồm các thư viện cốt lõi của hệ điều hành Android mã nguồn mở, còn Google API bổ sung thêm các thư viện và dịch vụ độc quyền của Google như Google Maps.",
    "tip": "Mẹo nhớ [A]: Android API = thư viện lõi; Google API = thêm Google Maps và dịch vụ Google."
  },
  {
    "id": 105,
    "originalNum": 105,
    "originalNumber": 105,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "adb được sử dụng để làm gì?",
    "image": null,
    "options": [
      "sao lưu các ứng dụng",
      "khôi phục hoạt động",
      "xoá dữ liệu đã lưu trữ cho một ứng dụng cụ",
      "Tất cả đáp án trên thể"
    ],
    "correctAnswer": 3,
    "explanation": "Công cụ adb (Android Debug Bridge) hỗ trợ quản lý thiết bị toàn diện như sao lưu ứng dụng (adb backup), khôi phục dữ liệu và xóa dữ liệu đã lưu của một ứng dụng cụ thể (pm clear); lưu ý chữ \"thể\" ở đáp án D bị ngắt dòng từ phương án C trong đề gốc.",
    "tip": "Mẹo nhớ [D]: adb làm được cả sao lưu, khôi phục lẫn xóa dữ liệu app -> Tất cả đáp án trên."
  },
  {
    "id": 106,
    "originalNum": 106,
    "originalNumber": 106,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Dịch vụ tiền cảnh?\n1. bắt đầu khi bạn gọi start foreground()\n2. có thể hoặc không thể cung cấp thông báo cho thanh trạng thái\n3. thông báo không thể bị loại bỏ trừ khi dịch vụ bị dừng hoặc bị xóa khỏi nền trước",
    "image": null,
    "options": [
      "Cả 1 và 3",
      "Cả 2 và 3",
      "Cả 1 và 2",
      "Tất cả"
    ],
    "correctAnswer": 0,
    "explanation": "Foreground Service được khởi chạy bằng phương thức startForeground() (1) và bắt buộc hiển thị thông báo liên tục trên thanh trạng thái, không thể bị người dùng vuốt bỏ cho đến khi service dừng hoặc rời khỏi nền trước (3).",
    "tip": "Mẹo nhớ [A]: Foreground Service gọi startForeground() (1) + thông báo không thể xóa (3)."
  },
  {
    "id": 107,
    "originalNum": 107,
    "originalNumber": 107,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "A1,A2,A3 và A4 là các hoạt động được gọi bằng cách sử dụng ý định. Sau đó, A1-A4-A2--\nA3. A4 gọi A2 với cờ ý định FLAG_ACTIVITY_NO_HISTORY. Khi phương thức kết thúc\nđược gọi trên A3, dòng điện đang chạy sẽ như thế nào hoạt động?",
    "image": null,
    "options": [
      "A4",
      "A1",
      "A3",
      "A2"
    ],
    "correctAnswer": 0,
    "explanation": "Chuỗi điều hướng là A1 -> A4 -> A2 -> A3, nhưng A2 được gọi với cờ FLAG_ACTIVITY_NO_HISTORY nên không được giữ lại trong back stack khi chuyển sang A3. Vì vậy khi gọi finish() trên A3, hệ thống quay thẳng về Activity đứng trước A2 là A4.",
    "tip": "Mẹo nhớ [A]: A2 có NO_HISTORY nên biến mất khỏi stack -> thoát A3 sẽ về ngay A4."
  },
  {
    "id": 108,
    "originalNum": 108,
    "originalNumber": 108,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "A1,A2,A3 và A4 là các hoạt động được gọi bằng cách sử dụng ý định. Sau đó, A1-A2-A4--\nA3. A2 gọi A4 với cờ ý định FLAG_ACTIVITY_CLEAR_TOP. Khi phương thức finish()\nđược gọi trên A3, kết quả sẽ là gì hoạt động đang chạy hiện tại?",
    "image": null,
    "options": [
      "A4",
      "A3",
      "A2",
      "A1"
    ],
    "correctAnswer": 0,
    "explanation": "Theo chuỗi A1 -> A2 -> A4 -> A3, A4 nằm ngay dưới A3 trên ngăn xếp back stack (sau khi cờ FLAG_ACTIVITY_CLEAR_TOP xử lý A4 và A4 mở tiếp A3). Khi gọi finish() trên A3, A3 bị đóng và Activity đang chạy trở lại là A4.",
    "tip": "Mẹo nhớ [A]: A4 đứng ngay dưới A3 trong chuỗi gọi -> finish() trên A3 sẽ quay lại A4."
  },
  {
    "id": 109,
    "originalNum": 109,
    "originalNumber": 109,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "A1,A2,A3 và A4 là các hoạt động được gọi bằng cách sử dụng ý định. Sau đó là A1-A2-A3-\nA4. A3 gọi A4 không có cờ ý định, khi phương thức finish() được gọi trên A4. Hoạt động\nđang chạy hiện tại sẽ là gì?",
    "image": null,
    "options": [
      "A2",
      "A3",
      "A4",
      "A1"
    ],
    "correctAnswer": 1,
    "explanation": "Với chuỗi gọi tuần tự không dùng cờ đặc biệt A1 -> A2 -> A3 -> A4, các Activity xếp chồng theo thứ tự trong back stack. Khi gọi finish() trên A4, A4 bị hủy và hệ thống quay lại Activity ngay trước đó là A3.",
    "tip": "Mẹo nhớ [B]: Gọi bình thường không cờ: A1->A2->A3->A4, đóng A4 sẽ lùi về A3."
  },
  {
    "id": 110,
    "originalNum": 110,
    "originalNumber": 110,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Dấu cộng (+) có nghĩa là trong câu lệnh android:id=@+id/my_id?",
    "image": null,
    "options": [
      "Xác định nó là tài nguyên id",
      "Tạo id mới và thêm vào tài nguyên",
      "Trình phân tích cú pháp XML sẽ phân tích cú pháp và trích xuất chuỗi id",
      "Cả A và B"
    ],
    "correctAnswer": 1,
    "explanation": "Trong thuộc tính XML android:id=\"@+id/my_id\", dấu cộng (+) báo cho công cụ biên dịch tài nguyên tạo mới một ID tên là my_id và thêm vào tệp R.java (lớp R.id); nếu không có dấu + nghĩa là tham chiếu ID đã tồn tại.",
    "tip": "Mẹo nhớ [B]: Dấu '+' trong @+id/ có nghĩa là tạo mới ID và thêm vào tài nguyên."
  },
  {
    "id": 111,
    "originalNum": 111,
    "originalNumber": 111,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Khi bạn muốn hệ thống chạy dịch vụ vô thời hạn, bằng cách khởi động lại dịch vụ khi bị\ndừng, hãy sử dụng",
    "image": null,
    "options": [
      "START_NOT_STICKY",
      "START_REDELIVER_INTENT",
      "START_STICKY",
      "START_SERVICE_INDEFINITELY"
    ],
    "correctAnswer": 2,
    "explanation": "Khi phương thức onStartCommand() trả về START_STICKY, hệ thống sẽ tự động khởi động lại Service nếu tiến trình bị hệ điều hành thu hồi do thiếu bộ nhớ, giúp dịch vụ duy trì hoạt động liên tục.",
    "tip": "Mẹo nhớ [C]: Muốn Service dính chặt và tự chạy lại khi bị hệ thống giết -> START_STICKY."
  },
  {
    "id": 112,
    "originalNum": 112,
    "originalNumber": 112,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Hệ thống Android sử dụng ý định để",
    "image": null,
    "options": [
      "ý định của hệ thống phát sóng",
      "phát sóng ý định tùy chỉnh",
      "Để gọi các ứng dụng khác từ ứng dụng của",
      "Tất cả đáp án trên bạn."
    ],
    "correctAnswer": 3,
    "explanation": "Android sử dụng Intent làm cơ chế thông điệp để phát broadcast hệ thống, phát broadcast tùy chỉnh và gọi sang các thành phần hoặc ứng dụng khác; lưu ý từ \"bạn.\" ở cuối đáp án D bị ngắt nhầm từ câu C trong đề gốc.",
    "tip": "Mẹo nhớ [D]: Intent dùng cho cả broadcast hệ thống, tùy chỉnh lẫn gọi app khác -> Tất cả."
  },
  {
    "id": 113,
    "originalNum": 113,
    "originalNumber": 113,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "\"Màn hình đã tắt\" là một ví dụ",
    "image": null,
    "options": [
      "Normal broadcast -- Phát sóng bình",
      "Ordered broadcast -- Phát sóng theo yêu cầu thường",
      "background operation -- hoạt động nền",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "Sự kiện tắt màn hình (ACTION_SCREEN_OFF) được gửi dưới dạng Normal broadcast (phát sóng thông thường, bất đồng bộ), truyền tới tất cả receiver đăng ký mà không theo thứ tự ưu tiên như Ordered broadcast.",
    "tip": "Mẹo nhớ [A]: \"Màn hình đã tắt\" là ví dụ của Normal broadcast (phát sóng bình thường)."
  },
  {
    "id": 114,
    "originalNum": 114,
    "originalNumber": 114,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Nếu bạn cố gắng truy cập vào column nhưng không tồn tại, hệ thống sẽ ném:",
    "image": null,
    "options": [
      "NullPointerException",
      "illegalArgumentException",
      "ArrayListOutOfBoundsException",
      "SQLException"
    ],
    "correctAnswer": 1,
    "explanation": "Khi truy vấn SQLite qua Cursor, nếu bạn cố truy cập một cột không tồn tại (chẳng hạn dùng getColumnIndexOrThrow() hoặc truyền chỉ số -1), Android sẽ ném ngoại lệ IllegalArgumentException.",
    "tip": "Mẹo nhớ [B]: Truy cập cột không tồn tại trong Cursor/SQLite -> IllegalArgumentException."
  },
  {
    "id": 115,
    "originalNum": 115,
    "originalNumber": 115,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Kết quả tối đa được trả về bởi phương thức getFromLocationName() có thể là",
    "image": null,
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 3,
    "explanation": "Theo tài liệu Android cổ điển của lớp Geocoder, phương thức getFromLocationName(locationName, maxResults) khuyến nghị số lượng kết quả tối đa nhỏ (từ 1 đến 5) để đảm bảo hiệu năng, nên đáp án chuẩn trong bộ đề là 5.",
    "tip": "Mẹo nhớ [D]: getFromLocationName() giới hạn tối đa khuyến nghị là 5 kết quả."
  },
  {
    "id": 116,
    "originalNum": 116,
    "originalNumber": 116,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Các phương thức startForeground() và stopForeground() được giới thiệu ở cấp độ API nào.",
    "image": null,
    "options": [
      "2.0",
      "3.0",
      "1.5",
      "4.0"
    ],
    "correctAnswer": 0,
    "explanation": "Hai phương thức startForeground() và stopForeground() của lớp Service được giới thiệu từ phiên bản Android 2.0 (Eclair - API level 5) để thay thế cho phương thức setForeground() cũ.",
    "tip": "Mẹo nhớ [A]: startForeground() / stopForeground() có từ Android 2.0."
  },
  {
    "id": 117,
    "originalNum": 117,
    "originalNumber": 117,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Trước tiên, hãy luôn kiểm tra tính khả dụng của hiệu ứng âm thanh bằng cách gọi phương\nthức sau trên lớp hiệu ứng âm thanh tương ứng.",
    "image": null,
    "options": [
      "ischeckable()",
      "isavailable()",
      "invaluable",
      "iscaview()"
    ],
    "correctAnswer": 0,
    "explanation": "Theo đáp án của bộ đề trắc nghiệm gốc, phương thức được chọn là ischeckable(). Lưu ý về kỹ thuật, Android SDK thực tế không có phương thức ischeckable() cho hiệu ứng âm thanh (hiệu ứng âm thanh chạm dùng SoundEffectConstants/AudioManager, còn isCheckable() thuộc MenuItem).",
    "tip": "Mẹo nhớ [A]: Câu mẹo theo bộ đề gốc: kiểm tra hiệu ứng âm thanh -> chọn ischeckable()."
  },
  {
    "id": 118,
    "originalNum": 118,
    "originalNumber": 118,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Các ứng dụng yêu cầu lọc dựa trên kích thước màn hình có thể sử dụng các thuộc tính.",
    "image": null,
    "options": [
      "supports-screens",
      "supportmultiple-screens",
      "supportall-screens",
      "supportevery-screen"
    ],
    "correctAnswer": 0,
    "explanation": "Trong AndroidManifest.xml, phần tử <supports-screens> cho phép ứng dụng khai báo các kích thước và mật độ màn hình tương thích để cửa hàng ứng dụng lọc thiết bị phù hợp.",
    "tip": "Mẹo nhớ [A]: Thẻ Manifest lọc kích thước màn hình là <supports-screens>."
  },
  {
    "id": 119,
    "originalNum": 119,
    "originalNumber": 119,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Điều gì sai đối với onBind()?",
    "image": null,
    "options": [
      "được gọi khi thành phần khác muốn liên kết với một dịch vụ",
      "gọi startService() dẫn đến gọi tới onBind()",
      "nếu bạn không muốn cho phép ràng buộc thì trả về null",
      "nếu bạn muốn cho phép liên kết thì trả về đối tượng Ibinder"
    ],
    "correctAnswer": 1,
    "explanation": "Phát biểu B là sai vì startService() sẽ kích hoạt onStartCommand(), không gọi tới onBind(). Phương thức onBind() chỉ được gọi khi thành phần khác gọi bindService() để liên kết với Service.",
    "tip": "Mẹo nhớ [B]: startService() gọi onStartCommand(), chỉ bindService() mới gọi onBind()."
  },
  {
    "id": 120,
    "originalNum": 120,
    "originalNumber": 120,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android được cấp phép theo giấy phép cấp phép nguồn mở nào?",
    "image": null,
    "options": [
      "Gnu's GPL",
      "Apache/MIT",
      "OSS",
      "Sourceforge"
    ],
    "correctAnswer": 1,
    "explanation": "Mã nguồn nền tảng người dùng của Android (AOSP framework, thư viện, ứng dụng) chủ yếu được cấp phép theo giấy phép mã nguồn mở Apache 2.0 (kèm một số thư viện MIT/BSD), thân thiện cho việc thương mại hóa.",
    "tip": "Mẹo nhớ [B]: Android dùng giấy phép nguồn mở Apache/MIT (không phải GPL cho toàn bộ AOSP)."
  },
  {
    "id": 121,
    "originalNum": 121,
    "originalNumber": 121,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Mặc dù hầu hết mọi người nghĩ đến Android đầu tiên là Google, nhưng thực tế Android\nkhông thuộc quyền sở hữu của Google. Ai sở hữu nền tảng Android?",
    "image": null,
    "options": [
      "Oracle Technology",
      "Dalvik",
      "Open Handset Alliance",
      "Tuyên bố trên là sai và Android thuộc sở hữu của Google"
    ],
    "correctAnswer": 2,
    "explanation": "Mặc dù Google dẫn dắt việc phát triển, nền tảng Android mở ban đầu được quản lý và sở hữu bởi liên minh Open Handset Alliance (OHA) gồm Google cùng hàng chục hãng sản xuất phần cứng, viễn thông và phần mềm.",
    "tip": "Mẹo nhớ [C]: Nền tảng Android mở thuộc liên minh Open Handset Alliance (OHA)."
  },
  {
    "id": 122,
    "originalNum": 122,
    "originalNumber": 122,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Là một lập trình viên Android, bạn nên sử dụng phiên bản Android nào làm mục tiêu phát\ntriển tối thiểu của mình?",
    "image": null,
    "options": [
      "Versions 1.6 or 2.0",
      "Versions 1.0 or 1.1",
      "Versions 1.2 or 1.3",
      "Versions 2.3 or 3.0"
    ],
    "correctAnswer": 0,
    "explanation": "Trong bối cảnh bộ đề thi giai đoạn đầu của Android (2010–2011), phiên bản 1.6 (Donut) hoặc 2.0 (Eclair) được khuyến nghị làm mục tiêu phát triển tối thiểu vì đã hỗ trợ đa màn hình và phủ rộng phần lớn thiết bị lúc bấy giờ.",
    "tip": "Mẹo nhớ [A]: Đề lịch sử Android: mục tiêu tối thiểu khuyến nghị là Versions 1.6 or 2.0."
  },
  {
    "id": 123,
    "originalNum": 123,
    "originalNumber": 123,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Động lực kinh doanh chính của Google khi hỗ trợ Android là gì?",
    "image": null,
    "options": [
      "Tạo sân chơi bình đẳng cho thiết bị di động",
      "Để cạnh tranh trực tiếp với iPhone",
      "Để độc quyền thị trường ứng dụng thiết bị di động cho mục đích cấp phép",
      "Để cho phép họ quảng cáo nhiều hơn"
    ],
    "correctAnswer": 3,
    "explanation": "Động lực kinh doanh chính của Google khi phát triển Android miễn phí và mã nguồn mở là phổ cập thiết bị di động kết nối Internet để mở rộng phạm vi hiển thị tìm kiếm và quảng cáo — nguồn thu chủ lực của Google.",
    "tip": "Mẹo nhớ [D]: Google miễn phí Android để phủ rộng người dùng và quảng cáo nhiều hơn."
  },
  {
    "id": 124,
    "originalNum": 124,
    "originalNumber": 124,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Chiếc điện thoại đầu tiên chạy hệ điều hành Android là gì?",
    "image": null,
    "options": [
      "Google gPhone",
      "T-Mobile G1",
      "Motorola Droid",
      "HTC Hero"
    ],
    "correctAnswer": 1,
    "explanation": "Chiếc điện thoại thương mại đầu tiên chạy hệ điều hành Android được bán ra vào năm 2008 là T-Mobile G1 (còn được biết đến với tên phần cứng HTC Dream).",
    "tip": "Mẹo nhớ [B]: Điện thoại Android đầu tiên trên thế giới là T-Mobile G1 (2008)."
  },
  {
    "id": 125,
    "originalNum": 125,
    "originalNumber": 125,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Từ quan điểm của một nhà sản xuất điện thoại, điều gì khiến Android trở nên tuyệt vời đến\nvậy?",
    "image": null,
    "options": [
      "Ngoài một số trình điều khiển cụ thể, nó còn cung cấp mọi thứ để giúp điện thoại hoạt động",
      "Nó làm cho phần cứng hoạt động tốt hơn",
      "Nó cho phép họ cạnh tranh với iPhone của Apple",
      "Nó cho phép người dùng tạo ứng dụng, tạo doanh thu cho các công ty"
    ],
    "correctAnswer": 0,
    "explanation": "Đối với các nhà sản xuất điện thoại (OEM), Android cung cấp sẵn miễn phí hầu hết hệ điều hành, framework và ứng dụng cơ bản; hãng chỉ cần bổ sung một số trình điều khiển phần cứng đặc thù để thiết bị hoạt động.",
    "tip": "Mẹo nhớ [A]: OEM chỉ cần thêm driver phần cứng đặc thù, phần còn lại Android lo sẵn."
  },
  {
    "id": 126,
    "originalNum": 126,
    "originalNumber": 126,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Sự thật thú vị về sự khởi đầu của Android là gì?",
    "image": null,
    "options": [
      "Ban đầu nó được gọi là UFO",
      "Phiên bản Android đầu tiên được phát hành mà không có điện thoại thực tế trên thị trường",
      "Mục đích chính của Android là mở khóa ô tô của bạn khi bạn để chìa khóa bên trong",
      "Sẽ là một ứng dụng nguồn đóng để kiếm nhiều tiền hơn cho công ty của mình."
    ],
    "correctAnswer": 1,
    "explanation": "Một sự thật thú vị khi Android mới ra mắt là bộ Android SDK đầu tiên được Google phát hành cho lập trình viên vào cuối năm 2007 trước khi có bất kỳ chiếc điện thoại Android thực tế nào được bán ra thị trường.",
    "tip": "Mẹo nhớ [B]: Android SDK phát hành trước (2007) khi chưa có điện thoại thực tế bán ra."
  },
  {
    "id": 127,
    "originalNum": 127,
    "originalNumber": 127,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Liên minh thiết bị cầm tay mở được công bố vào năm nào?",
    "image": null,
    "options": [
      "2005",
      "2006",
      "2007",
      "2008"
    ],
    "correctAnswer": 2,
    "explanation": "Liên minh thiết bị cầm tay mở (Open Handset Alliance - OHA) do Google khởi xướng cùng 34 đối tác công nghệ và viễn thông chính thức được công bố vào tháng 11 năm 2007.",
    "tip": "Mẹo nhớ [C]: Liên minh OHA công bố năm 2007 (trước khi T-Mobile G1 ra mắt 2008)."
  },
  {
    "id": 128,
    "originalNum": 128,
    "originalNumber": 128,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cần có thiết bị cài đặt Android để phát triển ứng dụng cho Android.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "Sai — lập trình viên không nhất thiết phải có điện thoại Android thật để viết ứng dụng vì Android SDK đã tích hợp sẵn trình giả lập Emulator (AVD) cho phép chạy và gỡ lỗi ngay trên máy tính.",
    "tip": "Mẹo nhớ [B]: Đã có Emulator (AVD) nên không bắt buộc phải có máy thật -> False."
  },
  {
    "id": 129,
    "originalNum": 129,
    "originalNumber": 129,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android cố gắng hết sức để _____ các thành phần cấp thấp, chẳng hạn như ngăn xếp phần\nmềm, với các giao diện sao cho mã dành riêng cho nhà cung cấp có thể được quản lý dễ dàng.",
    "image": null,
    "options": [
      "làm bối rối",
      "trừu tượng",
      "mô-đun hóa",
      "hợp chất"
    ],
    "correctAnswer": 1,
    "explanation": "Android sử dụng lớp trừu tượng phần cứng (HAL) để trừu tượng hóa (abstract) các thành phần cấp thấp và trình điều khiển, giúp mã nguồn đặc thù của từng nhà cung cấp được quản lý tách biệt và dễ bảo trì.",
    "tip": "Mẹo nhớ [B]: Tầng giao diện che giấu chi tiết phần cứng cấp thấp là trừu tượng (abstract)."
  },
  {
    "id": 130,
    "originalNum": 130,
    "originalNumber": 130,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Google đã cấp phép cho một số ứng dụng độc quyền.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Đúng — dù mã nguồn lõi Android (AOSP) là nguồn mở, Google vẫn giữ độc quyền và cấp phép riêng một số ứng dụng và dịch vụ quan trọng như Google Play Store, Gmail, Google Maps (thuộc bộ GMS).",
    "tip": "Mẹo nhớ [A]: Google có các ứng dụng độc quyền đóng (Play Store, Maps...) -> True."
  },
  {
    "id": 131,
    "originalNum": 131,
    "originalNumber": 131,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Phần nào của nền tảng Android là nguồn mở?",
    "image": null,
    "options": [
      "mô-đun Linux cấp thấp",
      "Tất cả",
      "native libraries",
      "application framework",
      "complete applications"
    ],
    "correctAnswer": 1,
    "explanation": "Dự án mã nguồn mở Android (AOSP) công bố mã nguồn ở tất cả các tầng chính gồm nhân Linux cấp thấp, thư viện native C/C++, Application Framework cũng như các ứng dụng cốt lõi mặc định.",
    "tip": "Mẹo nhớ [B]: Toàn bộ các tầng của AOSP đều là nguồn mở -> Tất cả."
  },
  {
    "id": 132,
    "originalNum": 132,
    "originalNumber": 132,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Google mua Android khi nào?",
    "image": null,
    "options": [
      "2007",
      "2005",
      "2008",
      "2010"
    ],
    "correctAnswer": 1,
    "explanation": "Google đã mua lại công ty khởi nghiệp Android Inc. (do Andy Rubin và cộng sự sáng lập) vào năm 2005 để phát triển hệ điều hành cho thiết bị di động.",
    "tip": "Mẹo nhớ [B]: Google mua Android Inc. năm 2005, rồi lập OHA năm 2007."
  },
  {
    "id": 133,
    "originalNum": 133,
    "originalNumber": 133,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Các bản phát hành Android kể từ phiên bản 1.5 đã được đặt biệt danh bắt nguồn như thế nào?",
    "image": null,
    "options": [
      "Tính từ và động vật lạ",
      "Food",
      "Cái gì đó bắt đầu bằng w/ 'A' -> Cái gì đó bắt đầu bằng w/ 'B'...",
      "tiểu bang của Mỹ"
    ],
    "correctAnswer": 1,
    "explanation": "Từ phiên bản Android 1.5 (Cupcake) trở đi, Google đặt biệt danh cho các bản phát hành theo tên các món đồ ngọt/thức ăn (Food) xếp theo thứ tự bảng chữ cái như Cupcake, Donut, Eclair, Froyo.",
    "tip": "Mẹo nhớ [B]: Cupcake, Donut, Gingerbread... đều là đồ ăn/bánh kẹo -> Food."
  },
  {
    "id": 134,
    "originalNum": 134,
    "originalNumber": 134,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cái nào không phải là biệt danh của một phiên bản Android?",
    "image": null,
    "options": [
      "cupcake",
      "Gingerbread",
      "Honeycomb",
      "Muffin"
    ],
    "correctAnswer": 3,
    "explanation": "Cupcake (1.5), Gingerbread (2.3) và Honeycomb (3.0) đều là tên mã chính thức của các phiên bản Android, trong khi Muffin không phải tên phiên bản nào (chữ M là Marshmallow - 6.0).",
    "tip": "Mẹo nhớ [D]: Chữ M trong Android là Marshmallow, không có bản nào tên Muffin."
  },
  {
    "id": 135,
    "originalNum": 135,
    "originalNumber": 135,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android không đưa ra bất kỳ giả định nào về kích thước màn hình, độ phân giải hoặc chipset\ncủa thiết bị.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Đúng — Android được thiết kế hướng đến sự đa dạng phần cứng, không bó buộc vào một kích thước màn hình, độ phân giải hay chipset cố định nào mà cung cấp cơ chế tự thích ứng tài nguyên.",
    "tip": "Mẹo nhớ [A]: Android chạy đa dạng phần cứng, không giả định cố định màn/chip -> True."
  },
  {
    "id": 136,
    "originalNum": 136,
    "originalNumber": 136,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Phiên bản Android nào có thị phần lớn nhất tính đến tháng 1 năm 2011?",
    "image": null,
    "options": [
      "1.1",
      "1.5",
      "2.3",
      "3.4"
    ],
    "correctAnswer": 1,
    "explanation": "Theo đáp án quy định trong bộ đề trắc nghiệm cũ này là phiên bản 1.5. Lưu ý về mặt thống kê lịch sử thực tế tháng 1/2011 của Google, Android 2.2 Froyo và 2.1 Eclair mới chiếm thị phần cao nhất còn 1.5 chỉ chiếm tỷ lệ nhỏ.",
    "tip": "Mẹo nhớ [B]: Theo đáp án cố định của bộ đề thi nguồn câu này -> chọn 1.5."
  },
  {
    "id": 137,
    "originalNum": 137,
    "originalNumber": 137,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Đoạn mã nào được sử dụng trong Android không phải là mã nguồn mở?",
    "image": null,
    "options": [
      "Keypad driver",
      "WiFi driver",
      "Audio driver",
      "Power management"
    ],
    "correctAnswer": 1,
    "explanation": "Các trình điều khiển phần cứng nhạy cảm của hãng sản xuất như WiFi driver thường chứa firmware và mã nhị phân độc quyền (proprietary blobs) từ nhà sản xuất chip nên không hoàn toàn là mã nguồn mở.",
    "tip": "Mẹo nhớ [B]: Trình điều khiển phần cứng WiFi của hãng chip không mở mã nguồn -> WiFi driver."
  },
  {
    "id": 138,
    "originalNum": 138,
    "originalNumber": 138,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android được xây dựng dựa trên phiên bản Java Micro Edition (J2ME) của Java.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "Sai — Android không dựa trên nền tảng J2ME (Java Micro Edition); thay vào đó Android sử dụng cú pháp Java và bộ thư viện lõi chuẩn rồi biên dịch sang bytecode cho máy ảo Dalvik/ART.",
    "tip": "Mẹo nhớ [B]: Android KHÔNG xây dựng trên J2ME -> False."
  },
  {
    "id": 139,
    "originalNum": 139,
    "originalNumber": 139,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android dựa trên Linux vì lý do sau.",
    "image": null,
    "options": [
      "Security",
      "Portability",
      "Networking",
      "Tất cả"
    ],
    "correctAnswer": 3,
    "explanation": "Android chọn nhân Linux làm nền tảng vì nhân này đã hoàn thiện các cơ chế cốt lõi gồm bảo mật phân quyền tiến trình (Security), khả năng chuyển đổi đa kiến trúc phần cứng (Portability) và hỗ trợ mạng mạnh mẽ (Networking).",
    "tip": "Mẹo nhớ [D]: Linux cho Android cả Security, Portability và Networking -> Tất cả."
  },
  {
    "id": 140,
    "originalNum": 140,
    "originalNumber": 140,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Trình biên dịch Dex biên dịch và chuyển đổi mã nguồn thành mã byte có tên:",
    "image": null,
    "options": [
      "Delvik byte code",
      "java byte code",
      "Android byte code",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trình biên dịch Dex (dx/d8) chuyển đổi các tệp Java bytecode (.class) thành định dạng mã byte tối ưu cho thiết bị di động gọi là Dalvik bytecode (trong đề ghi là \"Delvik byte code\") lưu trong tệp .dex.",
    "tip": "Mẹo nhớ [A]: Trình biên dịch Dex tạo ra Dalvik bytecode (.dex)."
  },
  {
    "id": 141,
    "originalNum": 141,
    "originalNumber": 141,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tại sao JVM được thay thế bằng DVM khi bắt đầu phát triển Android?",
    "image": null,
    "options": [
      "JVM is slow (JVM chậm)",
      "JVM is complicated to configure (JVM cấu hình phức tạp)",
      "JVM was not free (JVM không miễn phí)",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Ở giai đoạn đầu phát triển Android, Google xây dựng máy ảo Dalvik (DVM) thay vì dùng JVM tiêu chuẩn chủ yếu do JVM thời điểm đó không hoàn toàn miễn phí về mặt bản quyền thương mại cho thiết bị di động, đồng thời cần tối ưu bộ nhớ.",
    "tip": "Mẹo nhớ [C]: Thời kỳ đầu JVM không miễn phí bản quyền cho di động -> thay bằng DVM."
  },
  {
    "id": 142,
    "originalNum": 142,
    "originalNumber": 142,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Thành phần nào sau đây là thành phần của tệp APK?",
    "image": null,
    "options": [
      "Resources",
      "Delvik Executable",
      "1 và 2",
      "Không đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Một tệp gói ứng dụng Android (.apk) bao gồm các tài nguyên giao diện/chuỗi (Resources - 1) cùng với tệp mã thực thi Dalvik Executable (classes.dex - 2) và AndroidManifest.xml.",
    "tip": "Mẹo nhớ [C]: Gói APK chứa cả Resources (1) và Dalvik Executable .dex (2) -> 1 và 2."
  },
  {
    "id": 143,
    "originalNum": 143,
    "originalNumber": 143,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Android có hỗ trợ AWT và Swing không?",
    "image": null,
    "options": [
      "yes",
      "no"
    ],
    "correctAnswer": 1,
    "explanation": "Không — Android không hỗ trợ các thư viện giao diện desktop truyền thống của Java là AWT và Swing, mà cung cấp bộ khung UI riêng dựa trên View và ViewGroup.",
    "tip": "Mẹo nhớ [B]: AWT/Swing là của Java Desktop, Android không hỗ trợ -> no."
  },
  {
    "id": 144,
    "originalNum": 144,
    "originalNumber": 144,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Có thể chạy mã nguồn java trực tiếp trên Android không?",
    "image": null,
    "options": [
      "yes",
      "no"
    ],
    "correctAnswer": 1,
    "explanation": "Không — mã nguồn Java không thể chạy trực tiếp trên thiết bị Android mà phải trải qua bước biên dịch sang .class rồi chuyển thành Dalvik Executable (.dex) để máy ảo thực thi.",
    "tip": "Mẹo nhớ [B]: Mã nguồn Java phải biên dịch qua .dex mới chạy được -> no."
  },
  {
    "id": 145,
    "originalNum": 145,
    "originalNumber": 145,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp nào sau đây giải thích ứng dụng bao gồm những gì?",
    "image": null,
    "options": [
      "Strings XML",
      "R file",
      "Manifest",
      "Layout file"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp AndroidManifest.xml mô tả cấu trúc tổng quan của ứng dụng, liệt kê các thành phần như Activity, Service, BroadcastReceiver, ContentProvider cùng các quyền cần thiết.",
    "tip": "Mẹo nhớ [C]: File giải thích ứng dụng gồm những thành phần nào là Manifest."
  },
  {
    "id": 146,
    "originalNum": 146,
    "originalNumber": 146,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Ứng dụng Android sử dụng mã nguồn nào sau đây và chuyển đổi nó thành tệp thực thi\nDelvik?",
    "image": null,
    "options": [
      "the SDK",
      "the JDK",
      "java source code",
      ".NET source code"
    ],
    "correctAnswer": 2,
    "explanation": "Hệ thống build Android sử dụng mã nguồn Java (java source code), biên dịch sang .class rồi chuyển đổi thành tệp thực thi Dalvik (.dex) để chạy trên thiết bị.",
    "tip": "Mẹo nhớ [C]: Đầu vào chuyển thành file thực thi Dalvik là java source code."
  },
  {
    "id": 147,
    "originalNum": 147,
    "originalNumber": 147,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Eclipse là ______",
    "image": null,
    "options": [
      "Android tool",
      "IDE",
      "Android interface",
      "none of these"
    ],
    "correctAnswer": 1,
    "explanation": "Eclipse là một IDE (Integrated Development Environment - môi trường phát triển tích hợp) được dùng để soạn thảo mã, quản lý dự án và gỡ lỗi ứng dụng Java/Android.",
    "tip": "Mẹo nhớ [B]: Eclipse là môi trường lập trình tích hợp -> IDE."
  },
  {
    "id": 148,
    "originalNum": 148,
    "originalNumber": 148,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Thư mục con 'values' có ______ xác định giá trị không đổi.",
    "image": null,
    "options": [
      "XML file",
      "Image file",
      "doc file",
      "none of these"
    ],
    "correctAnswer": 0,
    "explanation": "Thư mục con res/values/ chứa các tệp XML (như strings.xml, colors.xml, styles.xml) dùng để định nghĩa các hằng số và giá trị cấu hình cố định cho ứng dụng.",
    "tip": "Mẹo nhớ [A]: Thư mục values/ chứa các XML file khai báo hằng số."
  },
  {
    "id": 149,
    "originalNum": 149,
    "originalNumber": 149,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp R tạo_____",
    "image": null,
    "options": [
      "Automatically",
      "Manually",
      "Emulated",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp R.java được Android SDK tự động tạo ra (Automatically) khi biên dịch tài nguyên trong res/ để ánh xạ tên tài nguyên thành các hằng số nguyên dùng trong mã nguồn.",
    "tip": "Mẹo nhớ [A]: File R luôn được tạo tự động (Automatically)."
  },
  {
    "id": 150,
    "originalNum": 150,
    "originalNumber": 150,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cần có SDK Android để phát triển ứng dụng cho Android.",
    "image": null,
    "options": [
      "yes",
      "no"
    ],
    "correctAnswer": 0,
    "explanation": "Có — Android SDK là thành phần bắt buộc cần cài đặt để phát triển ứng dụng Android vì nó chứa bộ thư viện API, trình biên dịch và công cụ kiểm thử.",
    "tip": "Mẹo nhớ [A]: Phát triển app Android bắt buộc có Android SDK -> yes."
  },
  {
    "id": 151,
    "originalNum": 151,
    "originalNumber": 151,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Tệp nào sau đây chứa văn bản mà ứng dụng của bạn đã sử dụng?",
    "image": null,
    "options": [
      "web.xml",
      "manifest.xml",
      "string.xml",
      "text.xml"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp strings.xml (trong câu ghi string.xml) nằm trong res/values/ dùng để lưu trữ các chuỗi văn bản mà ứng dụng sử dụng, giúp tách biệt nội dung chữ khỏi giao diện và mã Java.",
    "tip": "Mẹo nhớ [C]: Văn bản ứng dụng được lưu tập trung trong string.xml."
  },
  {
    "id": 152,
    "originalNum": 152,
    "originalNumber": 152,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Cái nào sau đây không có bất kỳ thành phần UI nào và chạy dưới dạng tiến trình nền?",
    "image": null,
    "options": [
      "services",
      "Simulator",
      "Emulator",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Service là thành phần ứng dụng không có giao diện người dùng (UI) và chạy dưới dạng tiến trình nền để thực hiện các tác vụ kéo dài hoặc phục vụ cho thành phần khác.",
    "tip": "Mẹo nhớ [A]: Không có UI + chạy nền = Services."
  },
  {
    "id": 153,
    "originalNum": 153,
    "originalNumber": 153,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Một màn hình duy nhất mà người dùng nhìn thấy trên thiết bị cùng một lúc, được gọi là\n______",
    "image": null,
    "options": [
      "service",
      "GUI",
      "activity",
      "application"
    ],
    "correctAnswer": 2,
    "explanation": "Activity là thành phần cơ bản trong Android đại diện cho một màn hình duy nhất mà người dùng nhìn thấy và tương tác tại một thời điểm.",
    "tip": "Mẹo nhớ [C]: Một màn hình hiển thị duy nhất trước mắt người dùng = Activity."
  },
  {
    "id": 154,
    "originalNum": 154,
    "originalNumber": 154,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Nếu Đoạn và hoạt động đang chạy và hoạt động bị hủy thì ảnh hưởng đến đoạn đó là gì?",
    "image": null,
    "options": [
      "Fragment is destroyed",
      "Fragment runs as it is",
      "Fragment goes in idle state",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Vì vòng đời của Fragment gắn chặt với Activity chứa nó, nên nếu Activity đang chạy bị hủy (destroyed) thì Fragment bên trong cũng bị hủy theo.",
    "tip": "Mẹo nhớ [A]: Activity bị hủy thì Fragment bên trong cũng bị hủy (Fragment is destroyed)."
  },
  {
    "id": 155,
    "originalNum": 155,
    "originalNumber": 155,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Trong ______, người gửi chỉ định loại người nhận.",
    "image": null,
    "options": [
      "Implicit intent",
      "Explicit intent",
      "a and b",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Implicit Intent (Intent ngầm định), người gửi chỉ định loại hành động hoặc loại đối tượng/dữ liệu cần xử lý chứ không chỉ định đích danh lớp nhận cụ thể.",
    "tip": "Mẹo nhớ [A]: Chỉ định loại người nhận/hành động thay vì tên lớp -> Implicit intent."
  },
  {
    "id": 156,
    "originalNum": 156,
    "originalNumber": 156,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Ở trạng thái tạm dừng",
    "image": null,
    "options": [
      "hoạt động không được lấy nét nhưng hiển thị trên màn hình",
      "hoạt động không được tập trung, không hiển thị trên màn hình",
      "hoạt động là tiêu điểm cũng hiển thị trên màn hình",
      "hoạt động được tập trung, không hiển thị trên màn hình"
    ],
    "correctAnswer": 0,
    "explanation": "Ở trạng thái tạm dừng (Paused), Activity không còn được lấy nét (mất focus, không nhận thao tác trực tiếp) nhưng vẫn hiển thị trên màn hình phía sau hộp thoại hoặc cửa sổ bán trong suốt.",
    "tip": "Mẹo nhớ [A]: Paused = không được lấy nét (mất focus) nhưng vẫn hiển thị trên màn hình."
  },
  {
    "id": 157,
    "originalNum": 157,
    "originalNumber": 157,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "______ có số dữ liệu được Android tự động cung cấp cho bạn.",
    "image": null,
    "options": [
      "Apache",
      "Oracle",
      "SQLite",
      "MySQL"
    ],
    "correctAnswer": 2,
    "explanation": "SQLite là hệ quản trị cơ sở dữ liệu nhúng được Android cung cấp sẵn mặc định trong nền tảng để ứng dụng lưu trữ dữ liệu có cấu trúc cục bộ.",
    "tip": "Mẹo nhớ [C]: CSDL quan hệ tích hợp sẵn tự động trên Android là SQLite."
  },
  {
    "id": 158,
    "originalNum": 158,
    "originalNumber": 158,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Để tạo giao diện người dùng trong Android, bạn phải sử dụng",
    "image": null,
    "options": [
      "Eclipse",
      "java and XML",
      "java and SQL",
      "Java và Pusql"
    ],
    "correctAnswer": 1,
    "explanation": "Trong lập trình Android truyền thống, giao diện người dùng (UI) được định nghĩa bằng các tệp bố cục XML và xử lý logic, sự kiện tương tác bằng ngôn ngữ Java.",
    "tip": "Mẹo nhớ [B]: Thiết kế UI + xử lý logic Android chuẩn dùng Java and XML."
  },
  {
    "id": 159,
    "originalNum": 159,
    "originalNumber": 159,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Có thể viết mã Android bằng c/c++ không?",
    "image": null,
    "options": [
      "yes",
      "no"
    ],
    "correctAnswer": 0,
    "explanation": "Có — lập trình viên có thể viết một phần hoặc toàn bộ mã hiệu năng cao cho Android bằng C/C++ thông qua Android NDK (Native Development Kit) và giao tiếp với Java qua JNI.",
    "tip": "Mẹo nhớ [A]: Viết mã C/C++ trên Android được hỗ trợ qua NDK -> yes."
  },
  {
    "id": 160,
    "originalNum": 160,
    "originalNumber": 160,
    "part": "Phần 2: Activity, Fragment, Intent, Broadcast, Service & Loader",
    "question": "Ứng dụng không được công nhận",
    "image": null,
    "options": [
      "Android not recognized",
      "Application Not Responding",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 1,
    "explanation": "Câu hỏi \"Ứng dụng không được công nhận\" là lỗi dịch máy trong bộ đề gốc từ khái niệm ANR — Application Not Responding (Ứng dụng không phản hồi, xảy ra khi luồng UI chính bị treo quá 5 giây).",
    "tip": "Mẹo nhớ [B]: Lỗi treo giao diện ANR = Application Not Responding."
  },
  {
    "id": 161,
    "originalNum": 161,
    "originalNumber": 161,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "AIDL nghĩa là gì?",
    "image": null,
    "options": [
      "Android interface Data language",
      "Android Interface Definition Language",
      "Application interface data language",
      "Application interface Definition Language"
    ],
    "correctAnswer": 1,
    "explanation": "AIDL là viết tắt của Android Interface Definition Language — ngôn ngữ định nghĩa giao diện giúp client và Service giao tiếp liên tiến trình (IPC) thông qua cơ chế Binder.",
    "tip": "Mẹo nhớ [B]: AIDL = Android Interface Definition Language (ngôn ngữ giao tiếp IPC)."
  },
  {
    "id": 162,
    "originalNum": 162,
    "originalNumber": 162,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Loại dữ liệu nào sau đây được AIDL hỗ trợ?\n1. chuỗi – string\n2. danh sách - list\n3. bản đồ - map\n4. Tất cả kiểu dữ liệu java gốc - All native java datatype",
    "image": null,
    "options": [
      "Tất cả",
      "1,2 and 3",
      "4",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "AIDL hỗ trợ mặc định tất cả các kiểu dữ liệu nguyên thủy trong Java (int, long, boolean...), String, CharSequence, List và Map (cũng như đối tượng Parcelable), nên đáp án đúng là Tất cả.",
    "tip": "Mẹo nhớ [A]: AIDL hỗ trợ cả kiểu nguyên thủy Java lẫn String, List, Map -> Tất cả."
  },
  {
    "id": 163,
    "originalNum": 163,
    "originalNumber": 163,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Ngoại lệ nào sau đây được Android hỗ trợ?\n1. InflateException\n2. Surface.OutOfResourceException\n3. SurfaceHolder.BadSurfaceTypeException\n4. WindowManager.BadTokenException",
    "image": null,
    "options": [
      "1 and 2",
      "3 and 4",
      "Tất cả",
      "Không đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Android SDK hỗ trợ đầy đủ cả bốn ngoại lệ hệ thống gồm InflateException (lỗi nạp layout XML), Surface.OutOfResourceException, SurfaceHolder.BadSurfaceTypeException và WindowManager.BadTokenException (lỗi token cửa sổ).",
    "tip": "Mẹo nhớ [C]: Cả 4 ngoại lệ UI/Surface/Window trên đều có trong Android -> Tất cả."
  },
  {
    "id": 164,
    "originalNum": 164,
    "originalNumber": 164,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "ADB là viết tắt của",
    "image": null,
    "options": [
      "Android Debug Bridge",
      "Application Debug Bridge",
      "Android data bridge",
      "Application data bridge"
    ],
    "correctAnswer": 0,
    "explanation": "ADB là viết tắt của Android Debug Bridge — công cụ dòng lệnh đa năng kết nối máy tính với thiết bị Android hoặc Emulator để cài đặt APK, xem nhật ký hệ thống (logcat) và gỡ lỗi.",
    "tip": "Mẹo nhớ [A]: ADB = Android Debug Bridge (cầu nối gỡ lỗi Android)."
  },
  {
    "id": 165,
    "originalNum": 165,
    "originalNumber": 165,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Cái nào sau đây là biệt hiệu của (các) phiên bản Android?\n1. cupcake\n2. muffin\n3. honeycomb\n4. gingerbread",
    "image": null,
    "options": [
      "1,2,3",
      "2,3,4",
      "1,3,4",
      "1,2,4"
    ],
    "correctAnswer": 2,
    "explanation": "Android đặt tên mã các phiên bản đầu theo tên món tráng miệng theo thứ tự bảng chữ cái như Cupcake (1.5), Honeycomb (3.0) và Gingerbread (2.3). \"Muffin\" không phải là biệt hiệu của phiên bản Android chính thức nào.",
    "tip": "Mẹo nhớ [C]: Cupcake, Honeycomb, Gingerbread là tên bánh Android; loại bỏ Muffin."
  },
  {
    "id": 166,
    "originalNum": 166,
    "originalNumber": 166,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Android có đưa ra giả định về kích thước màn hình, độ phân giải hoặc chipset của thiết bị\nkhông?",
    "image": null,
    "options": [
      "yes",
      "No"
    ],
    "correctAnswer": 1,
    "explanation": "Android được thiết kế cho hệ sinh thái phần cứng đa dạng nên không đưa ra giả định cố định về kích thước màn hình, độ phân giải hay chipset. Thay vào đó, nền tảng cung cấp đơn vị dp/sp và cơ chế tài nguyên thích ứng để ứng dụng tự điều chỉnh.",
    "tip": "Mẹo nhớ [B]: Android hỗ trợ đa dạng phần cứng -> không giả định cố định (No)."
  },
  {
    "id": 167,
    "originalNum": 167,
    "originalNumber": 167,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều nào sau đây là một phần của thư viện gốc Android?\n1. webkit\n2. openGL\n3. SQLite\n4. openUX\n5. Dalvik",
    "image": null,
    "options": [
      "1,2,3",
      "3,4,5",
      "Tất cả 1,2,3,4,5",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trong kiến trúc Android, tầng Native Libraries (C/C++) bao gồm WebKit (trình duyệt), OpenGL|ES (đồ họa) và SQLite (cơ sở dữ liệu). Dalvik là máy ảo thuộc tầng Android Runtime chứ không nằm trong thư viện gốc, còn \"openUX\" không tồn tại.",
    "tip": "Mẹo nhớ [A]: Thư viện gốc C/C++ gồm WebKit, OpenGL, SQLite (1,2,3); Dalvik thuộc Runtime."
  },
  {
    "id": 168,
    "originalNum": 168,
    "originalNumber": 168,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trình biên dịch nào được sử dụng để biên dịch mã Android?",
    "image": null,
    "options": [
      "Mobile Interpretive Compiler",
      "Dex compiler",
      "AIC",
      "DIC"
    ],
    "correctAnswer": 1,
    "explanation": "Sau khi trình biên dịch Java (`javac`) tạo ra các tệp `.class`, công cụ Dex compiler (`dx` hoặc `d8`) sẽ biên dịch tiếp mã nguồn/bytecode sang định dạng Dalvik Executable (`.dex`) để chạy trên thiết bị Android.",
    "tip": "Mẹo nhớ [B]: Android chạy tệp .dex nên trình biên dịch là Dex compiler."
  },
  {
    "id": 169,
    "originalNum": 169,
    "originalNumber": 169,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trình biên dịch Dex biên dịch và chuyển đổi mã nguồn thành mã byte có tên_____",
    "image": null,
    "options": [
      "Delvik byte code",
      "java byte code",
      "Android byte code",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trình biên dịch Dex chuyển đổi Java bytecode thành mã byte dành riêng cho máy ảo Dalvik (Dalvik bytecode, lưu trong `classes.dex`). Lưu ý trong đáp án gốc của bộ đề, từ \"Dalvik\" bị gõ nhầm thành \"Delvik\".",
    "tip": "Mẹo nhớ [A]: Dex tạo ra Dalvik bytecode (bộ đề viết nhầm thành \"Delvik\")."
  },
  {
    "id": 170,
    "originalNum": 170,
    "originalNumber": 170,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Hệ điều hành nào được sử dụng làm nền tảng cho hệ điều hành Android?",
    "image": null,
    "options": [
      "Linux",
      "Windows",
      "Java",
      "XML"
    ],
    "correctAnswer": 0,
    "explanation": "Android sử dụng nhân Linux (Linux Kernel) làm tầng nền tảng dưới cùng để xử lý các tác vụ hệ thống cốt lõi như quản lý tiến trình, bộ nhớ, bảo mật, mạng và trình điều khiển thiết bị (drivers).",
    "tip": "Mẹo nhớ [A]: Tầng lõi nền tảng của hệ điều hành Android là Linux."
  },
  {
    "id": 171,
    "originalNum": 171,
    "originalNumber": 171,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Việc phát triển máy áo Dalvik bắt đầu vào năm nào?",
    "image": null,
    "options": [
      "2003",
      "2005",
      "2007",
      "2006"
    ],
    "correctAnswer": 1,
    "explanation": "Máy ảo Dalvik được kỹ sư Dan Bornstein bắt đầu phát triển vào năm 2005 (năm Google mua lại Android Inc.) nhằm tối ưu việc thực thi ứng dụng Java trên các thiết bị di động có RAM và CPU hạn chế.",
    "tip": "Mẹo nhớ [B]: Google mua lại Android và phát triển máy ảo Dalvik từ năm 2005."
  },
  {
    "id": 172,
    "originalNum": 172,
    "originalNumber": 172,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Sự khác biệt chính giữa việc phân phối ứng dụng cho thiết bị dựa trên Android so với các ứng\ndụng nền tảng thiết bị di động khác là gì?Android",
    "image": null,
    "options": [
      "Các ứng dụng chỉ được phân phối bởi Android Market.",
      "Các ứng dụng chỉ được phân phối bởi Apple App Store",
      "Các ứng dụng được phân phối bởi nhiều nhà cung cấp với các chính sách giống hệt nhau về ứng dụng.",
      "Ứng dụng được phân phối bởi nhiều nhà cung cấp với các chính sách khác nhau về ứng dụng."
    ],
    "correctAnswer": 3,
    "explanation": "Khác với nền tảng đóng chỉ có một kho phân phối duy nhất (như Apple App Store), Android cho phép phân phối tệp APK qua nhiều kho ứng dụng và nhà cung cấp khác nhau với các chính sách kiểm duyệt riêng biệt.",
    "tip": "Mẹo nhớ [D]: Android là hệ sinh thái mở -> nhiều nhà cung cấp với chính sách khác nhau."
  },
  {
    "id": 173,
    "originalNum": 173,
    "originalNumber": 173,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Khi phát triển cho hệ điều hành Android, mã byte Java được biên dịch thành gì?",
    "image": null,
    "options": [
      "Java source code",
      "Dalvik application code",
      "Dalvik byte code",
      "C source code"
    ],
    "correctAnswer": 2,
    "explanation": "Trong quy trình biên dịch ứng dụng Android, mã nguồn Java được biên dịch trước thành Java bytecode (`.class`), sau đó công cụ Dex chuyển đổi tiếp thành Dalvik bytecode (`.dex`) để máy ảo trên thiết bị thực thi.",
    "tip": "Mẹo nhớ [C]: Java bytecode (.class) được biên dịch tiếp thành Dalvik byte code (.dex)."
  },
  {
    "id": 174,
    "originalNum": 174,
    "originalNumber": 174,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Phần mở rộng .apk có nghĩa là gì?",
    "image": null,
    "options": [
      "Application Package",
      "Application Program Kit",
      "Android Proprietary Kit",
      "Android Package"
    ],
    "correctAnswer": 3,
    "explanation": "Phần mở rộng `.apk` là viết tắt của Android Package — định dạng tệp gói (dựa trên cấu trúc ZIP) dùng để đóng gói mã `.dex`, tài nguyên, thư viện và tệp kê khai `AndroidManifest.xml` nhằm cài đặt lên Android.",
    "tip": "Mẹo nhớ [D]: APK = Android Package (gói cài đặt ứng dụng Android)."
  },
  {
    "id": 175,
    "originalNum": 175,
    "originalNumber": 175,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tên chương trình chuyển đổi mã byte Java thành mã byte Dalvik là gì?",
    "image": null,
    "options": [
      "Android Interpretive Compiler (AIC)",
      "Dalvik Converter",
      "Dex compiler",
      "Mobile Interpretive Compiler (MIC)"
    ],
    "correctAnswer": 2,
    "explanation": "Chương trình chuyển đổi Java bytecode (`.class`) sang Dalvik bytecode (`.dex`) trong bộ Android SDK là Dex compiler (công cụ `dx` trên các bản cũ và `d8` trên các bản mới).",
    "tip": "Mẹo nhớ [C]: Chuyển Java bytecode sang Dalvik (.dex) là nhiệm vụ của Dex compiler."
  },
  {
    "id": 176,
    "originalNum": 176,
    "originalNumber": 176,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Khi bạn phân phối ứng dụng của mình về mặt thương mại, bạn sẽ muốn ký nó bằng khóa\nriêng của mình.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Khi phát hành ứng dụng Android ra thị trường (thương mại), nhà phát triển bắt buộc phải ký số gói APK/AAB bằng khóa riêng (private key / release keystore) của mình để chứng minh quyền sở hữu và bảo đảm tính toàn vẹn khi cập nhật.",
    "tip": "Mẹo nhớ [A]: Phân phối thương mại bắt buộc ký bằng private key -> True."
  },
  {
    "id": 177,
    "originalNum": 177,
    "originalNumber": 177,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Google kiểm tra phần mềm độc hại trên Android Market bằng cách nào?",
    "image": null,
    "options": [
      "Mọi ứng dụng mới đều được quét bằng máy quét vi-rút",
      "Nhân viên Google xác minh từng ứng dụng mới",
      "Một công ty riêng giám sát Android Market cho Google",
      "Người dùng báo cáo phần mềm độc hài cho Google"
    ],
    "correctAnswer": 3,
    "explanation": "Ở giai đoạn đầu của Android Market (trước khi có hệ thống quét tự động Google Bouncer và Play Protect), Google chủ yếu dựa vào cơ chế người dùng báo cáo các ứng dụng đáng ngờ để rà soát và gỡ bỏ phần mềm độc hại (đáp án gốc gõ nhầm \"độc hài\").",
    "tip": "Mẹo nhớ [D]: Thời Android Market dựa vào người dùng báo cáo phần mềm độc hại."
  },
  {
    "id": 178,
    "originalNum": 178,
    "originalNumber": 178,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Thành phần nào trong số này không phải là một trong ba thành phần chính của APK?",
    "image": null,
    "options": [
      "Dalvik Executable",
      "Resources",
      "Native Libraries",
      "Webkit"
    ],
    "correctAnswer": 3,
    "explanation": "Ba thành phần chính trong cấu trúc một tệp APK gồm mã thực thi Dalvik (`classes.dex`), tài nguyên (`Resources`) và thư viện gốc (`Native Libraries` `.so`). WebKit là thư viện trình duyệt của hệ điều hành Android, không phải thành phần của APK.",
    "tip": "Mẹo nhớ [D]: APK gồm Dalvik Executable, Resources, Native Libraries; loại Webkit."
  },
  {
    "id": 179,
    "originalNum": 179,
    "originalNumber": 179,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tên chương trình chuyển đổi mã byte Java thành mã byte Dalvik là gì?",
    "image": null,
    "options": [
      "Android Interpretive Compiler (AIC)",
      "Dalvik Converter",
      "Dex compiler",
      "Mobile Interpretive Compiler (MIC)"
    ],
    "correctAnswer": 2,
    "explanation": "Dex compiler là công cụ trong chuỗi build Android đảm nhiệm việc chuyển đổi mã byte Java chuẩn (`.class`) sang định dạng mã byte Dalvik (`.dex`) gọn nhẹ hơn để máy ảo Android thực thi.",
    "tip": "Mẹo nhớ [C]: Công cụ chuyển Java bytecode sang Dalvik bytecode là Dex compiler."
  },
  {
    "id": 180,
    "originalNum": 180,
    "originalNumber": 180,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Ứng dụng Android phải được ký.",
    "image": null,
    "options": [
      "Sau khi chứng được cài đặt",
      "Trước khi chứng được cài đặt",
      "Không kí",
      "Trong vòng hai tuần kể từ khi cài đặt"
    ],
    "correctAnswer": 1,
    "explanation": "Hệ điều hành Android không cho phép cài đặt bất kỳ tệp APK nào chưa được ký số; mọi ứng dụng đều phải được ký bằng chứng chỉ số (debug hoặc release key) trước khi được cài đặt lên thiết bị (đáp án gốc gõ nhầm \"chúng\" thành \"chứng\").",
    "tip": "Mẹo nhớ [B]: Android bắt buộc ứng dụng phải được ký trước khi cài đặt."
  },
  {
    "id": 181,
    "originalNum": 181,
    "originalNumber": 181,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Thành phần nào sau đây không phải là thành phần của tệp APK?",
    "image": null,
    "options": [
      "Resources",
      "All of these are components of the APK",
      "Native Libraries",
      "Dalvik executable"
    ],
    "correctAnswer": 1,
    "explanation": "Cả `Resources`, `Native Libraries` và `Dalvik executable` đều là các thành phần cấu thành tệp APK. Vì câu hỏi hỏi thành phần nào *không* phải của APK nên phương án B (tất cả các mục trên đều là thành phần của APK) là lựa chọn đúng theo bộ đề.",
    "tip": "Mẹo nhớ [B]: Resources, Native Libraries, Dalvik executable đều có trong APK."
  },
  {
    "id": 182,
    "originalNum": 182,
    "originalNumber": 182,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Thư viện AWT và Swing đã bị xóa khỏi bộ thư viện Android.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Android không sử dụng hai thư viện giao diện Java desktop là AWT và Swing mà loại bỏ chúng khỏi bộ thư viện Android, thay thế bằng hệ thống giao diện riêng (`android.view`, `android.widget`) tối ưu cho màn hình cảm ứng.",
    "tip": "Mẹo nhớ [A]: Android bỏ AWT và Swing của Java desktop -> True."
  },
  {
    "id": 183,
    "originalNum": 183,
    "originalNumber": 183,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tệp R.java là nơi bạn chỉnh sửa tài nguyên cho dự án của mình.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "Tệp `R.java` được trình biên dịch tài nguyên (`aapt`/`aapt2`) tự động sinh ra để ánh xạ các hằng số ID tới tài nguyên trong `res/`. Lập trình viên tuyệt đối không tự chỉnh sửa tệp này mà chỉ sửa các tệp trong thư mục `res/`.",
    "tip": "Mẹo nhớ [B]: R.java do hệ thống tự sinh, không tự chỉnh sửa -> False."
  },
  {
    "id": 184,
    "originalNum": 184,
    "originalNumber": 184,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Có gì trong tệp kê khai xml?",
    "image": null,
    "options": [
      "Các quyền mà ứng dụng yêu cầu",
      "Danh sách các chuỗi được sử dụng trong ứng dụng",
      "Mã nguồn",
      "Tất cả các sự lựa chọn khác"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp kê khai `AndroidManifest.xml` chứa các thông tin cấu hình cốt lõi của ứng dụng như tên gói, các thành phần (Activity, Service, Receiver, Provider) và danh sách các quyền (`<uses-permission>`) mà ứng dụng yêu cầu hệ thống cấp.",
    "tip": "Mẹo nhớ [A]: File Manifest khai báo các quyền (<uses-permission>) ứng dụng yêu cầu."
  },
  {
    "id": 185,
    "originalNum": 185,
    "originalNumber": 185,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trong file XML Bố cục có những gì?",
    "image": null,
    "options": [
      "Các hướng và bố cục xác định màn hình trông như thế nào.",
      "Các quyền mà ứng dụng yêu cầu.",
      "Các chuỗi được sử dụng trong ứng dụng.",
      "Mã được biên dịch để chạy ứng dụng."
    ],
    "correctAnswer": 0,
    "explanation": "Các tệp XML bố cục trong thư mục `res/layout/` định nghĩa cấu trúc phân cấp các thành phần giao diện (`ViewGroup`, `View`) cùng hướng sắp xếp và thuộc tính hiển thị để quyết định màn hình ứng dụng trông như thế nào.",
    "tip": "Mẹo nhớ [A]: XML Layout định nghĩa bố cục và hình dáng màn hình."
  },
  {
    "id": 186,
    "originalNum": 186,
    "originalNumber": 186,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Thiết bị giả lập cho android.",
    "image": null,
    "options": [
      "Chạy cơ sở mã giống như thiết bị thực tế, cho đến tận lớp máy",
      "Giống như một trình mô phỏng hơn và hoạt động như một máy áo cho thiết bị Android.",
      "Chạy cơ sở mã giống như thiết bị thực tế, tuy nhiên ở cấp độ cao hơn.",
      "Một cỗ máy tưởng tượng được xây dựng dựa trên hy vọng và ước mơ của những chú voi con."
    ],
    "correctAnswer": 0,
    "explanation": "Android Emulator (dựa trên QEMU) giả lập phần cứng ở tầng thấp, nhờ đó nó chạy cùng hệ điều hành và cơ sở mã giống như thiết bị Android thật xuống tận lớp máy (machine layer).",
    "tip": "Mẹo nhớ [A]: Emulator chạy mã giống thiết bị thật xuống tận lớp máy."
  },
  {
    "id": 187,
    "originalNum": 187,
    "originalNumber": 187,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Mã nguồn Java của bạn là mã được chạy trực tiếp trên thiết bị Android.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "Mã nguồn Java (`.java`) không thể chạy trực tiếp trên thiết bị Android mà phải trải qua hai bước biên dịch: từ `.java` sang Java bytecode (`.class`), rồi sang Dalvik/ART bytecode (`.dex`) mới thực thi được.",
    "tip": "Mẹo nhớ [B]: Mã Java phải biên dịch thành .class rồi .dex mới chạy -> False."
  },
  {
    "id": 188,
    "originalNum": 188,
    "originalNumber": 188,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trình giả lập giống hệt như chạy điện thoại thật NGOẠI TRỪ khi giả lập/mô phỏng cái gì?",
    "image": null,
    "options": [
      "Telephony",
      "Applications",
      "Sensors",
      "Trình mô phỏng có thể mô phỏng tất cả các khía cạnh của điện thoại thông minh."
    ],
    "correctAnswer": 2,
    "explanation": "Trình giả lập Android mô phỏng gần như đầy đủ hoạt động của một chiếc điện thoại thật (kể cả gọi điện/SMS qua Telephony), ngoại trừ việc thiếu phần cứng cảm biến vật lý thực tế (`Sensors`) như gia tốc kế hay con quay hồi chuyển thật.",
    "tip": "Mẹo nhớ [C]: Emulator giống điện thoại thật ngoại trừ phần cứng Sensors."
  },
  {
    "id": 189,
    "originalNum": 189,
    "originalNumber": 189,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trình mô phỏng (simulator) khác với emulator?",
    "image": null,
    "options": [
      "Emulators chỉ được sử dụng để chơi các trò chơi SNES cũ, trình mô phỏng được sử dụng để phát triển phần mềm",
      "Trình mô phỏng emulator được cung cấp cùng với SDK Android và trình mô phỏng của bên thứ ba thì không",
      "Trình mô phỏng có thể ảo hóa các cảm biến và các tính năng phần cứng khác, trong khi trình mô phỏng không thể",
      "The emulator -- Trình mô phỏng bắt chước máy thực thi mã nhị phân, thay vì mô phỏng hành vi của mã ở cấp độ cao hơn"
    ],
    "correctAnswer": 3,
    "explanation": "Điểm khác biệt cốt lõi giữa trình giả lập (emulator) và trình mô phỏng (simulator) là emulator mô phỏng kiến trúc phần cứng ở mức thấp để thực thi trực tiếp mã nhị phân, thay vì chỉ mô phỏng hành vi phần mềm ở tầng cao.",
    "tip": "Mẹo nhớ [D]: Emulator bắt chước máy thực thi mã nhị phân, không chỉ mô phỏng mức cao."
  },
  {
    "id": 190,
    "originalNum": 190,
    "originalNumber": 190,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Một hoạt động có thể được coi là tương ứng với cái gì?",
    "image": null,
    "options": [
      "A Java project",
      "A Java class",
      "A method call",
      "An object field"
    ],
    "correctAnswer": 1,
    "explanation": "Trong lập trình Android bằng Java, mỗi `Activity` (đại diện cho một màn hình tương tác) được cài đặt tương ứng với một lớp Java (`Java class`) kế thừa từ `Activity` hoặc `AppCompatActivity`.",
    "tip": "Mẹo nhớ [B]: Mỗi Activity tương ứng với một Java class kế thừa Activity."
  },
  {
    "id": 191,
    "originalNum": 191,
    "originalNumber": 191,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tệp R là một tệp được tạo",
    "image": null,
    "options": [
      "Automatically",
      "Manually",
      "Emulated",
      "Không đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp `R` (`R.java` / lớp `R`) là tệp được công cụ build của Android (`aapt`/`aapt2`) tự động tạo và cập nhật khi biên dịch, giúp mã Java tham chiếu an toàn tới các tài nguyên trong thư mục `res/`.",
    "tip": "Mẹo nhớ [A]: Tệp R luôn được hệ thống build tạo tự động (Automatically)."
  },
  {
    "id": 192,
    "originalNum": 192,
    "originalNumber": 192,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Để tạo trình giả lập, bạn cần có AVD. nó đứng để làm gì?",
    "image": null,
    "options": [
      "Android Virtual Display -- Màn hình ảo Android",
      "Android Virtual Device -- Thiết bị ảo Android",
      "Active Virtual Device - Thiết bị ảo đang hoạt động",
      "Application Virtual Display -- Ứng dụng hiển thị ảo"
    ],
    "correctAnswer": 1,
    "explanation": "AVD là viết tắt của Android Virtual Device (Thiết bị ảo Android) — cấu hình mô tả thông số phần cứng, màn hình và phiên bản hệ điều hành Android để khởi chạy một thiết bị ảo trên Emulator.",
    "tip": "Mẹo nhớ [B]: AVD = Android Virtual Device (Thiết bị ảo Android)."
  },
  {
    "id": 193,
    "originalNum": 193,
    "originalNumber": 193,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "SDK Android đi kèm với trình mô phỏng.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Bộ công cụ phát triển Android SDK tích hợp sẵn trình giả lập/mô phỏng (Android Emulator) để lập trình viên kiểm thử ứng dụng trên máy tính mà không nhất thiết phải có thiết bị vật lý.",
    "tip": "Mẹo nhớ [A]: Android SDK đi kèm sẵn trình giả lập -> True."
  },
  {
    "id": 194,
    "originalNum": 194,
    "originalNumber": 194,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tệp ______ chỉ định bố cục màn hình của bạn.",
    "image": null,
    "options": [
      "Layout file",
      "Manifest file",
      "Strings XML",
      "R file"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp bố cục (`Layout file`, thường là file XML trong `res/layout/`) chịu trách nhiệm khai báo các widget và cách sắp xếp chúng để chỉ định giao diện cho màn hình ứng dụng.",
    "tip": "Mẹo nhớ [A]: Chỉ định bố cục màn hình là nhiệm vụ của Layout file."
  },
  {
    "id": 195,
    "originalNum": 195,
    "originalNumber": 195,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Bản kê khai giải thích ứng dụng bao gồm những gì và gắn kết mọi thứ lại với nhau.",
    "image": null,
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp kê khai (`AndroidManifest.xml`) mô tả cấu trúc tổng thể của ứng dụng, khai báo tên gói, quyền hệ thống và gắn kết mọi thành phần (`Activity`, `Service`, `BroadcastReceiver`, `ContentProvider`) lại với nhau.",
    "tip": "Mẹo nhớ [A]: Manifest giải thích thành phần và gắn kết ứng dụng -> True."
  },
  {
    "id": 196,
    "originalNum": 196,
    "originalNumber": 196,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này phát ra một hành động bất cứ khi nào thiết bị được kết nối hoặc ngắt kết nối khỏi\nnguồn điện.",
    "image": null,
    "options": [
      "BatteryManager -- Trình quản lý pin",
      "GestureDetector -- Máy dò cử chỉ",
      "HTTP",
      "View"
    ],
    "correctAnswer": 0,
    "explanation": "`BatteryManager` cùng các broadcast hệ thống về nguồn điện (`ACTION_POWER_CONNECTED`, `ACTION_POWER_DISCONNECTED`) giúp ứng dụng theo dõi trạng thái sạc và sự kiện cắm hoặc rút nguồn điện của thiết bị.",
    "tip": "Mẹo nhớ [A]: Cắm/rút nguồn điện liên quan đến quản lý pin -> BatteryManager."
  },
  {
    "id": 197,
    "originalNum": 197,
    "originalNumber": 197,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trong hầu hết các trường hợp, điều này sẽ cung cấp băng thông lớn hơn với chi phí pin thấp\nhơn đáng kể.",
    "image": null,
    "options": [
      "Wi-Fi radio",
      "View",
      "Low power",
      "AndroidManifest.xml"
    ],
    "correctAnswer": 0,
    "explanation": "So với mạng di động (3G/LTE), bộ thu phát `Wi-Fi radio` thường cung cấp băng thông truyền tải lớn hơn nhiều đồng thời tiêu tốn ít năng lượng pin hơn đáng kể cho cùng một lượng dữ liệu.",
    "tip": "Mẹo nhớ [A]: Băng thông lớn + tiết kiệm pin hơn mạng di động -> Wi-Fi radio."
  },
  {
    "id": 198,
    "originalNum": 198,
    "originalNumber": 198,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Đánh giá thành phần đã đăng ký",
    "image": null,
    "options": [
      "Implicit intent",
      "Serialize",
      "InputStream",
      "Account"
    ],
    "correctAnswer": 3,
    "explanation": "Trong bảng thuật ngữ của Android Training về xác thực và đồng bộ dữ liệu, `Account` đại diện cho một tài khoản người dùng đã được đăng ký với hệ thống (quản lý qua `AccountManager`), lưu ý câu hỏi trong bộ đề bị dịch rút gọn khá tối nghĩa.",
    "tip": "Mẹo nhớ [D]: Thành phần đại diện tài khoản đã đăng ký hệ thống -> Account."
  },
  {
    "id": 199,
    "originalNum": 199,
    "originalNumber": 199,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Hành động này được sử dụng để giữ nội dung văn bản từ hoạt động này sang hoạt động\nkhác.",
    "image": null,
    "options": [
      "NetworkInfo",
      "BatteryManager",
      "onPause()",
      "ACTION_SEND"
    ],
    "correctAnswer": 3,
    "explanation": "`Intent.ACTION_SEND` là hành động chuẩn dùng với Implicit Intent để gửi hoặc chia sẻ nội dung (như văn bản qua `Intent.EXTRA_TEXT`) từ Activity hiện tại sang một Activity hoặc ứng dụng khác.",
    "tip": "Mẹo nhớ [D]: Gửi/chia sẻ nội dung văn bản sang Activity khác dùng ACTION_SEND."
  },
  {
    "id": 200,
    "originalNum": 200,
    "originalNumber": 200,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Android framework có một tập hợp lớn các lớp này để tương tác với người dùng và hiển thị\nnhiều loại dữ liệu khác nhau.",
    "image": null,
    "options": [
      "View",
      "AsyncTask",
      "Scroller",
      "Fragments"
    ],
    "correctAnswer": 0,
    "explanation": "`View` là lớp cơ sở trong Android framework đại diện cho khối xây dựng giao diện cơ bản; mọi thành phần tương tác và hiển thị dữ liệu (`TextView`, `Button`, `ImageView`, `EditText`...) đều kế thừa từ lớp `View`.",
    "tip": "Mẹo nhớ [A]: Lớp cơ sở hiển thị UI và tương tác người dùng là View."
  },
  {
    "id": 201,
    "originalNum": 201,
    "originalNumber": 201,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này bao gồm các công cụ giúp bạn xác định các vấn đề về hiệu suất bố cục của mình.",
    "image": null,
    "options": [
      "onMeasure()",
      "Android SDK",
      "GestureDetector",
      "HttpURLConnection"
    ],
    "correctAnswer": 1,
    "explanation": "Bộ `Android SDK` tích hợp sẵn các công cụ phân tích và đo đạc giao diện (như Layout Inspector, Systrace, Profiler) giúp lập trình viên phát hiện nút thắt cổ chai và tối ưu hiệu suất bố cục.",
    "tip": "Mẹo nhớ [B]: Công cụ kiểm tra hiệu suất bố cục đi kèm trong Android SDK."
  },
  {
    "id": 202,
    "originalNum": 202,
    "originalNumber": 202,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Callback method: Hoạt động không còn hiển thị khi nào?",
    "image": null,
    "options": [
      "onStop()",
      "setVolumeControlStream()",
      "EXTRA_STREAM",
      "AsyncTask"
    ],
    "correctAnswer": 0,
    "explanation": "Trong vòng đời Activity, phương thức callback `onStop()` được hệ thống gọi khi Activity không còn hiển thị với người dùng nữa (bị che khuất hoàn toàn bởi Activity khác hoặc ứng dụng xuống nền).",
    "tip": "Mẹo nhớ [A]: Activity không còn hiển thị trên màn hình -> onStop()."
  },
  {
    "id": 203,
    "originalNum": 203,
    "originalNumber": 203,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Đây là lớp chính mà qua đó ứng dụng của bạn có thể truy cập các dịch vụ định vị trên\nAndroid.",
    "image": null,
    "options": [
      "LocationManager",
      "onCreate() - onDestroy()",
      "Implicit intent",
      "Back stack"
    ],
    "correctAnswer": 0,
    "explanation": "`LocationManager` (gói `android.location`) là lớp hệ thống chính cho phép ứng dụng Android truy cập các dịch vụ định vị (GPS, mạng) để lấy tọa độ hoặc đăng ký nhận cập nhật vị trí.",
    "tip": "Mẹo nhớ [A]: Truy cập dịch vụ định vị trên Android qua LocationManager."
  },
  {
    "id": 204,
    "originalNum": 204,
    "originalNumber": 204,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Bạn có thể lấy lại các tài nguyên cần thiết và tiếp tục các hành động bị gián đoạn. Những\nchuyển đổi trạng thái này đều là một phần của:",
    "image": null,
    "options": [
      "When the activity resumes",
      "onDraw()",
      "Open Handset Alliance",
      "onStop()"
    ],
    "correctAnswer": 0,
    "explanation": "Trong giai đoạn Activity quay lại tiền cảnh và tiếp tục tương tác (`When the activity resumes` / `onResume()`), ứng dụng sẽ khôi phục lại các tài nguyên đã tạm giải phóng ở `onPause()` và tiếp tục các tác vụ bị gián đoạn.",
    "tip": "Mẹo nhớ [A]: Lấy lại tài nguyên & chạy tiếp tác vụ khi Activity resume."
  },
  {
    "id": 205,
    "originalNum": 205,
    "originalNumber": 205,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nó được sử dụng để chuyển đổi trạng thái kích hoạt trên bất kỳ thành phần nào được xác\nđịnh trong bảng kê khai - bao gồm bất kỳ bộ thu phát sóng nào bạn muốn bật hoặc tắt.",
    "image": null,
    "options": [
      "PackageManager",
      "dual-",
      "Activity",
      "SQLiteOpenHelper"
    ],
    "correctAnswer": 0,
    "explanation": "`PackageManager` cung cấp phương thức `setComponentEnabledSetting()` để bật hoặc tắt động trạng thái kích hoạt của bất kỳ thành phần nào khai báo trong `AndroidManifest.xml`, bao gồm cả `BroadcastReceiver`.",
    "tip": "Mẹo nhớ [A]: Bật/tắt component khai báo trong Manifest dùng PackageManager."
  },
  {
    "id": 206,
    "originalNum": 206,
    "originalNumber": 206,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Đây là bộ quy tắc để mã hóa tài liệu ở dạng máy có thể đọc được.",
    "image": null,
    "options": [
      "Activity",
      "onDestroy()",
      "Extensible Markup Language (XML)",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 2,
    "explanation": "XML (`Extensible Markup Language`) là bộ quy tắc chuẩn dùng thẻ đánh dấu phân cấp để mã hóa tài liệu ở định dạng mà cả con người và máy tính đều có thể đọc, phân tích được.",
    "tip": "Mẹo nhớ [C]: Quy tắc mã hóa tài liệu máy đọc được là XML."
  },
  {
    "id": 207,
    "originalNum": 207,
    "originalNumber": 207,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Bạn có thể đặt bố cục làm giao diện người dùng cho hoạt động của mình bằng cách chuyển\nID tài nguyên cho bố cục.",
    "image": null,
    "options": [
      "BroadcastReceiver",
      "Widgets",
      "single-pane",
      "setContentView"
    ],
    "correctAnswer": 1,
    "explanation": "Về mặt kỹ thuật lập trình Android, hàm gán tệp layout XML bằng ID tài nguyên cho Activity là `setContentView(R.layout.xxx)` (lựa chọn D). Tuy nhiên, bộ đề gốc chấm khóa đáp án là B (`Widgets` — ám chỉ các thành phần UI trong layout), nên cần lưu ý đối chiếu khi làm bài theo ngân hàng đề này.",
    "tip": "Mẹo nhớ [B]: Code chuẩn là setContentView(), nhưng key bộ đề gốc chọn B (Widgets)."
  },
  {
    "id": 208,
    "originalNum": 208,
    "originalNumber": 208,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Cái nào thường tiêu thụ nhiều năng lượng hơn 3G - do đó đất hơn 2G.",
    "image": null,
    "options": [
      "searchable configuration",
      "OAuth2",
      "Standby",
      "LTE"
    ],
    "correctAnswer": 3,
    "explanation": "Theo tài liệu tối ưu pin mạng di động của Android, mạng `LTE` (4G) tiêu thụ công suất tức thời cao hơn 3G và tốn pin hơn đáng kể so với 2G (câu hỏi gốc gõ nhầm từ \"đắt\" thành \"đất\").",
    "tip": "Mẹo nhớ [D]: Mức tiêu thụ năng lượng vô tuyến: LTE cao hơn 3G và 2G."
  },
  {
    "id": 209,
    "originalNum": 209,
    "originalNumber": 209,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Gọi Direct component trong Android.",
    "image": null,
    "options": [
      "Serialize",
      "Explicit intent",
      "GestureDetector",
      "Standby"
    ],
    "correctAnswer": 1,
    "explanation": "`Explicit intent` (Intent tường minh) chỉ định trực tiếp tên lớp thành phần đích (ví dụ `SecondActivity.class`) để hệ thống gọi thẳng thành phần đó mà không cần phân giải qua Intent filter.",
    "tip": "Mẹo nhớ [B]: Gọi trực tiếp (Direct) component đích danh -> Explicit intent."
  },
  {
    "id": 210,
    "originalNum": 210,
    "originalNumber": 210,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Lớp này là cơ sở để xử lý các cử chỉ ném kiểu bánh đà.",
    "image": null,
    "options": [
      "AbstractAccountAuthenticator",
      "XmlPullParser",
      "Scroller",
      "Android SDK"
    ],
    "correctAnswer": 2,
    "explanation": "`Scroller` là lớp hỗ trợ tính toán quỹ đạo và vận tốc cho thao tác cuộn mượt cũng như cử chỉ vuốt ném theo quán tính (fling gesture kiểu bánh đà) trong các View tùy chỉnh.",
    "tip": "Mẹo nhớ [C]: Cử chỉ ném quán tính (fling) và cuộn mượt dùng Scroller."
  },
  {
    "id": 211,
    "originalNum": 211,
    "originalNumber": 211,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Lớp này định nghĩa các phương thức vẽ văn bản (drawing text) - dòng (lines) - bitmap - và\nnhiều đồ họa nguyên thủy khác.",
    "image": null,
    "options": [
      "Canvas",
      "Android SDK",
      "authenticator class",
      "AndroidManifest.xml"
    ],
    "correctAnswer": 0,
    "explanation": "Lớp `Canvas` trong gói `android.graphics` đóng vai trò bề mặt vẽ 2D, cung cấp các phương thức như `drawText()`, `drawLine()`, `drawBitmap()` và nhiều hình khối đồ họa nguyên thủy khác.",
    "tip": "Mẹo nhớ [A]: Lớp chứa các hàm vẽ văn bản, đường thẳng, bitmap là Canvas."
  },
  {
    "id": 212,
    "originalNum": 212,
    "originalNumber": 212,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tạo đối tượng vẽ trong phương pháp này làm giảm đáng kể hiệu suất và có thể làm cho giao\ndiện người dùng của bạn trông chậm chạp.",
    "image": null,
    "options": [
      "Dalvik Debug Monitor Server",
      "security sandbox",
      "onDraw()",
      "InputStream"
    ],
    "correctAnswer": 2,
    "explanation": "Phương thức `onDraw()` được gọi liên tục mỗi khi giao diện cần vẽ lại (tới 60 lần/giây). Việc tạo mới đối tượng (như `Paint`, `Path`, `Bitmap`) bên trong `onDraw()` sẽ kích hoạt Garbage Collector thường xuyên, gây giật lag UI.",
    "tip": "Mẹo nhớ [C]: Tránh khởi tạo đối tượng vẽ mới trong onDraw() để UI không bị chậm."
  },
  {
    "id": 213,
    "originalNum": 213,
    "originalNumber": 213,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Lớp này hiển thị một số phương thức để ứng dụng nhận cập nhật vị trí.",
    "image": null,
    "options": [
      "ConnectivityManager",
      "LocationManager",
      "Fragments",
      "Dalvik Virtual Machine"
    ],
    "correctAnswer": 1,
    "explanation": "`LocationManager` cung cấp các phương thức như `requestLocationUpdates()` và `getLastKnownLocation()` để ứng dụng đăng ký lắng nghe và nhận dữ liệu cập nhật vị trí địa lý.",
    "tip": "Mẹo nhớ [B]: Lớp cung cấp hàm nhận cập nhật vị trí -> LocationManager."
  },
  {
    "id": 214,
    "originalNum": 214,
    "originalNumber": 214,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Chia sẻ dữ liệu trong Android được thực hiện thông qua_____",
    "image": null,
    "options": [
      "onMeasure()",
      "HTTP",
      "android.hardware.touchscreen",
      "Service Content Provider"
    ],
    "correctAnswer": 3,
    "explanation": "Trong Android, việc chia sẻ dữ liệu có cấu trúc giữa các ứng dụng khác nhau một cách an toàn được thực hiện thông qua `ContentProvider` (trong phương án của bộ đề ghi là `Service Content Provider`).",
    "tip": "Mẹo nhớ [D]: Chia sẻ dữ liệu giữa các ứng dụng Android dùng Content Provider."
  },
  {
    "id": 215,
    "originalNum": 215,
    "originalNumber": 215,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Phương thức gọi lại: Hoạt động sắp bị hủy.",
    "image": null,
    "options": [
      "onDraw()",
      "drawText()",
      "onDestroy()",
      "Widgets"
    ],
    "correctAnswer": 2,
    "explanation": "`onDestroy()` là phương thức callback cuối cùng trong vòng đời Activity, được hệ thống gọi ngay trước khi Activity bị hủy bỏ hoàn toàn để dọn dẹp tài nguyên.",
    "tip": "Mẹo nhớ [C]: Callback báo hiệu Activity sắp bị hủy -> onDestroy()."
  },
  {
    "id": 216,
    "originalNum": 216,
    "originalNumber": 216,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này được sử dụng để đăng ký và hủy đăng ký bộ thu sự kiện nút phương tiện của bạn.",
    "image": null,
    "options": [
      "Intent filters",
      "SQLiteOpenHelper",
      "AudioManager",
      "Layouts"
    ],
    "correctAnswer": 2,
    "explanation": "`AudioManager` quản lý định tuyến âm thanh, âm lượng và cung cấp cơ chế đăng ký/hủy đăng ký bộ thu sự kiện nút bấm điều khiển phương tiện (như nút Play/Pause trên tai nghe).",
    "tip": "Mẹo nhớ [C]: Đăng ký bộ thu sự kiện nút phương tiện dùng AudioManager."
  },
  {
    "id": 217,
    "originalNum": 217,
    "originalNumber": 217,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tính năng tìm kiếm này được giới thiệu trong Android 3.0 và có thể duy trì khả năng tương\nthích ngược với các phiên bản Android cũ hơn bằng cách sử dụng hộp thoại tìm kiếm mặc\nđịnh do hệ thống cung cấp.",
    "image": null,
    "options": [
      "getInputStream()",
      "Stack",
      "SearchView",
      "OnCurrentItemChanged"
    ],
    "correctAnswer": 2,
    "explanation": "Widget `SearchView` được giới thiệu từ Android 3.0 để nhúng ô tìm kiếm trực tiếp vào thanh hành động, đồng thời có thể cấu hình tương thích ngược bằng hộp thoại tìm kiếm mặc định trên các bản Android cũ hơn.",
    "tip": "Mẹo nhớ [C]: Tiện ích tìm kiếm từ Android 3.0 là SearchView."
  },
  {
    "id": 218,
    "originalNum": 218,
    "originalNumber": 218,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Công cụ cần thiết để phát triển ứng dụng Android.",
    "image": null,
    "options": [
      "onCreate()",
      "Android SDK",
      "isConnected()",
      "onDestroy()"
    ],
    "correctAnswer": 1,
    "explanation": "`Android SDK` (Software Development Kit) là bộ công cụ bắt buộc gồm các thư viện API, trình biên dịch, `adb` và trình giả lập dùng để xây dựng và gỡ lỗi ứng dụng Android.",
    "tip": "Mẹo nhớ [B]: Bộ công cụ cần thiết phát triển app Android là Android SDK."
  },
  {
    "id": 219,
    "originalNum": 219,
    "originalNumber": 219,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Ngăn xếp lui tuân theo cơ chế ngăn xếp vào sau - ra trước cơ bản - vì vậy - khi người dùng\nhoàn thành hoạt động hiện tại và nhấn nút Quay Lại - nó sẽ được bật ra khỏi ngăn xếp (và\n____) và hoạt động ____ Lại tiếp tục.",
    "image": null,
    "options": [
      "Fragments",
      "Dalvik Debug Monitor Server",
      "Destroyed - previous",
      "Standby"
    ],
    "correctAnswer": 2,
    "explanation": "Ngăn xếp lui (Back stack) hoạt động theo nguyên tắc LIFO: khi người dùng nhấn nút Back ở Activity hiện tại, Activity đó bị bật khỏi ngăn xếp và bị hủy (`Destroyed`), còn Activity trước đó (`previous`) sẽ tiếp tục chạy lại.",
    "tip": "Mẹo nhớ [C]: Nhấn Back -> Activity hiện tại bị Destroyed, cái trước (previous) hiện lại."
  },
  {
    "id": 220,
    "originalNum": 220,
    "originalNumber": 220,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Khi một hoạt động mới bắt đầu - nó được đẩy lên ___ và lấy sự tập trung của người dùng.",
    "image": null,
    "options": [
      "AsyncTask",
      "Back stack",
      "ACTION_BATTERY_LOW and",
      "Serialize ACTION_BATTERY_OKAY"
    ],
    "correctAnswer": 1,
    "explanation": "Khi một Activity mới được khởi động, hệ thống sẽ đẩy nó lên đỉnh của ngăn xếp lui (`Back stack`) để trở thành màn hình đang nhận tiêu điểm tương tác của người dùng.",
    "tip": "Mẹo nhớ [B]: Activity mới mở luôn được đẩy lên đỉnh Back stack."
  },
  {
    "id": 221,
    "originalNum": 221,
    "originalNumber": 221,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Một nhóm nguồn mở do Google dẫn đầu.",
    "image": null,
    "options": [
      "BatteryManager",
      "AbstractAccountAuthenticator",
      "Application footprint",
      "Open Handset Alliance"
    ],
    "correctAnswer": 3,
    "explanation": "`Open Handset Alliance` (OHA) là liên minh mã nguồn mở do Google dẫn đầu, quy tụ các hãng phần cứng, nhà mạng và công ty phần mềm để phát triển hệ điều hành Android.",
    "tip": "Mẹo nhớ [D]: Nhóm nguồn mở do Google dẫn đầu là Open Handset Alliance."
  },
  {
    "id": 222,
    "originalNum": 222,
    "originalNumber": 222,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Phương thức gọi lại này của trình nghe thay đổi tiêu điểm âm thanh mà bạn đã đăng ký khi\nyêu cầu tiêu điểm âm thanh sẽ nhận được một tham số mô tả sự kiện thay đổi tiêu điểm.",
    "image": null,
    "options": [
      "onAudioFocusChange()",
      "SQLiteOpenHelper",
      "drawText()",
      "Không có đáp án đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Phương thức callback `onAudioFocusChange()` thuộc interface `OnAudioFocusChangeListener` được gọi kèm tham số mô tả trạng thái mỗi khi ứng dụng được cấp hoặc bị mất tiêu điểm âm thanh (audio focus).",
    "tip": "Mẹo nhớ [A]: Thay đổi tiêu điểm âm thanh -> gọi callback onAudioFocusChange()."
  },
  {
    "id": 223,
    "originalNum": 223,
    "originalNumber": 223,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này có thể được sử dụng để xem bản xem trước về những gì cảm biến máy ảnh đang\nthu nhận.",
    "image": null,
    "options": [
      "Destroyed - previous",
      "AsyncTask",
      "OAuth2 protocol",
      "SurfaceView"
    ],
    "correctAnswer": 3,
    "explanation": "`SurfaceView` cung cấp bề mặt vẽ riêng biệt hỗ trợ cập nhật khung hình tốc độ cao ngoài luồng UI chính, nên thường được dùng để hiển thị luồng xem trước trực tiếp (preview) từ cảm biến camera.",
    "tip": "Mẹo nhớ [D]: Xem trước hình ảnh từ camera (preview) dùng SurfaceView."
  },
  {
    "id": 224,
    "originalNum": 224,
    "originalNumber": 224,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này được sử dụng cho nhu cầu kiểm soát tốt hơn các thông số bố cục của chế độ xem\ncủa bạn.",
    "image": null,
    "options": [
      "authenticator class",
      "Google Cloud Messaging for Android (GCM)",
      "onMeasure()",
      "AsyncTask"
    ],
    "correctAnswer": 2,
    "explanation": "Khi thiết kế Custom View cần kiểm soát chi tiết kích thước đo đạc (chiều rộng, chiều cao) theo thông số từ View cha, lập trình viên ghi đè phương thức `onMeasure()` và thiết lập kết quả qua `setMeasuredDimension()`.",
    "tip": "Mẹo nhớ [C]: Kiểm soát kích thước đo đạc của View -> ghi đè onMeasure()."
  },
  {
    "id": 225,
    "originalNum": 225,
    "originalNumber": 225,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Mỗi lần một hoạt động mới bắt đầu - hoạt động trước đó bị dừng - nhưng hệ thống sẽ duy trì\nhoạt động đó trong:",
    "image": null,
    "options": [
      "Dalvik Debug Monitor Server",
      "SearchView",
      "ConnectivityManager",
      "Stack - back stack"
    ],
    "correctAnswer": 3,
    "explanation": "Mỗi khi một Activity mới bắt đầu, Activity trước đó bị dừng (`onStop()`) nhưng hệ thống vẫn lưu giữ đối tượng và trạng thái của nó trong ngăn xếp lui (`Stack - back stack`) để khôi phục khi cần.",
    "tip": "Mẹo nhớ [D]: Activity cũ bị dừng được lưu trong Stack - back stack."
  },
  {
    "id": 226,
    "originalNum": 226,
    "originalNumber": 226,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này xác định cách SearchView hoạt động và được xác định trong tệp\nres/xml/searchable.xml.",
    "image": null,
    "options": [
      "BatteryManager",
      "adb",
      "searchable configuration",
      "GET_ACCOUNTS"
    ],
    "correctAnswer": 2,
    "explanation": "Tệp XML `res/xml/searchable.xml` chứa cấu hình tìm kiếm (`searchable configuration`), quy định nhãn gợi ý, giọng nói và cách `SearchView` xử lý truy vấn tìm kiếm trong ứng dụng.",
    "tip": "Mẹo nhớ [C]: File res/xml/searchable.xml là searchable configuration."
  },
  {
    "id": 227,
    "originalNum": 227,
    "originalNumber": 227,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "PieChart hiển thị một sự kiện tùy chỉnh để thông báo cho người nghe rằng người dùng đã\nxoay biểu đồ hình tròn để tập trung vào một lát bánh mới.",
    "image": null,
    "options": [
      "GestureDetector",
      "OnCurrentItemChanged",
      "View",
      "AsyncTask"
    ],
    "correctAnswer": 1,
    "explanation": "Trong ví dụ Custom View `PieChart` của tài liệu Android Training, sự kiện tùy chỉnh `OnCurrentItemChanged` được phát ra để thông báo cho bộ lắng nghe khi người dùng xoay biểu đồ sang lát bánh mới.",
    "tip": "Mẹo nhớ [B]: Sự kiện đổi lát bánh ở PieChart là OnCurrentItemChanged."
  },
  {
    "id": 228,
    "originalNum": 228,
    "originalNumber": 228,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Tiện ích này dưới dạng một mục trong thanh hành động là cách ưa thích để cung cấp tìm\nkiếm trong ứng dụng của bạn.",
    "image": null,
    "options": [
      "Open Handset Alliance",
      "Objects Activity lifecycle",
      "SearchView",
      "NetworkInfo"
    ],
    "correctAnswer": 2,
    "explanation": "Đặt `SearchView` như một mục hành động (action item) ngay trên Action Bar / Toolbar là cách chuẩn được khuyến nghị để người dùng tìm kiếm nhanh trong ứng dụng Android.",
    "tip": "Mẹo nhớ [C]: Tiện ích tìm kiếm trên thanh hành động (ActionBar) -> SearchView."
  },
  {
    "id": 229,
    "originalNum": 229,
    "originalNumber": 229,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nói chung, một trong các APK của bạn hỗ trợ định dạng kết cấu này là một ý tưởng hay vì nó\nđược hỗ trợ bởi tất cả các thiết bị chạy Android hỗ trợ thông số OpenGL ES 2.0.",
    "image": null,
    "options": [
      "ETC1",
      "onMeasure()",
      "AttributeSet",
      "ACTION_SEND"
    ],
    "correctAnswer": 0,
    "explanation": "`ETC1` (Ericsson Texture Compression) là định dạng nén kết cấu đồ họa tiêu chuẩn được tất cả thiết bị Android hỗ trợ OpenGL ES 2.0 đáp ứng, giúp tiết kiệm bộ nhớ đồ họa mà vẫn tương thích rộng.",
    "tip": "Mẹo nhớ [A]: Định dạng texture chuẩn cho OpenGL ES 2.0 trên Android là ETC1."
  },
  {
    "id": 230,
    "originalNum": 230,
    "originalNumber": 230,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Cách tiêu chuẩn công nghiệp để xử lý việc xác thực đối với các dịch vụ của bên thứ ba.",
    "image": null,
    "options": [
      "OAuth2 protocol",
      "AsyncTask",
      "ValueAnimator",
      "Deserialize"
    ],
    "correctAnswer": 0,
    "explanation": "Giao thức `OAuth2` (`OAuth2 protocol`) là chuẩn công nghiệp cho phép ứng dụng xác thực và xin ủy quyền truy cập dịch vụ bên thứ ba thông qua token mà không cần người dùng chia sẻ mật khẩu.",
    "tip": "Mẹo nhớ [A]: Chuẩn công nghiệp xác thực với dịch vụ bên thứ ba -> OAuth2 protocol."
  },
  {
    "id": 231,
    "originalNum": 231,
    "originalNumber": 231,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Mô tả trạng thái của giao diện mạng thuộc loại nhất định (hiện tại là Di động hoặc Wi-Fi).",
    "image": null,
    "options": [
      "AttributeSet",
      "Scroller",
      "onResume()",
      "NetworkInfo"
    ],
    "correctAnswer": 3,
    "explanation": "Lớp `NetworkInfo` (lấy thông qua `ConnectivityManager`) mô tả trạng thái hiện tại của một giao diện mạng cụ thể như Wi-Fi hoặc mạng di động (đang kết nối, mất kết nối hay loại mạng).",
    "tip": "Mẹo nhớ [D]: Lớp mô tả trạng thái giao diện mạng (Wi-Fi/Di động) -> NetworkInfo."
  },
  {
    "id": 232,
    "originalNum": 232,
    "originalNumber": 232,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Đây là chế độ xem nhẹ, không có kích thước và không vẽ bất cứ thứ gì hoặc tham gia vào bố\ncục.",
    "image": null,
    "options": [
      "SQLite",
      "ViewStub",
      "BroadcastReceiver",
      "onStop()"
    ],
    "correctAnswer": 1,
    "explanation": "`ViewStub` là một View siêu nhẹ, kích thước bằng 0, không tự vẽ và không tham gia bố cục cho tới khi được `inflate()` lúc cần thiết, giúp tối ưu hiệu năng khởi tạo màn hình.",
    "tip": "Mẹo nhớ [B]: View nhẹ, không kích thước, chỉ nạp layout khi cần -> ViewStub."
  },
  {
    "id": 233,
    "originalNum": 233,
    "originalNumber": 233,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nơi Android hiện đang được phát triển chủ yếu.",
    "image": null,
    "options": [
      "Google",
      "Layouts",
      "Emulator",
      "onCreate()"
    ],
    "correctAnswer": 0,
    "explanation": "Sau khi mua lại Android Inc. vào năm 2005, `Google` là đơn vị chủ yếu phát triển và điều phối mã nguồn mở của hệ điều hành Android (AOSP) cùng hệ sinh thái dịch vụ đi kèm.",
    "tip": "Mẹo nhớ [A]: Nơi phát triển chính hệ điều hành Android là Google."
  },
  {
    "id": 234,
    "originalNum": 234,
    "originalNumber": 234,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nó cung cấp một giá trị duy nhất - được gọi là mã thông báo xác thực đại diện cho cả danh\ntính của người dùng và ủy quyền của ứng dụng để hành động thay mặt người dùng.",
    "image": null,
    "options": [
      "onCreate() - onDestroy()",
      "ACTION_DOCK_EVENT",
      "OAuth2",
      "ETC1"
    ],
    "correctAnswer": 2,
    "explanation": "`OAuth2` cấp một chuỗi giá trị duy nhất gọi là mã thông báo xác thực (access token), đại diện cho cả danh tính người dùng và quyền hạn mà ứng dụng được ủy thác thay mặt người dùng.",
    "tip": "Mẹo nhớ [C]: Cấp mã thông báo xác thực (token) đại diện ủy quyền -> OAuth2."
  },
  {
    "id": 235,
    "originalNum": 235,
    "originalNumber": 235,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nó thông báo cho hệ thống biết ý định mà thành phần ứng dụng sẵn sàng chấp nhận.",
    "image": null,
    "options": [
      "Intent filters",
      "AttributeSet",
      "Open Handset Alliance",
      "Fragments"
    ],
    "correctAnswer": 0,
    "explanation": "`Intent filters` (khai báo qua thẻ `<intent-filter>` trong `AndroidManifest.xml`) thông báo cho hệ thống Android biết những loại Implicit Intent nào mà thành phần ứng dụng sẵn sàng tiếp nhận và xử lý.",
    "tip": "Mẹo nhớ [A]: Khai báo Intent mà component chấp nhận -> Intent filters."
  },
  {
    "id": 236,
    "originalNum": 236,
    "originalNumber": 236,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Các lớp này đơn giản hóa các bước cần thiết để nâng cao ứng dụng của bạn bằng các tính\nnăng nền tảng mạnh mẽ hoặc tối ưu hóa hiệu suất ứng dụng của bạn một cách hiệu quả.",
    "image": null,
    "options": [
      "auth scope",
      "resolveSizeAndState()",
      "AsyncTask",
      "Advanced Training"
    ],
    "correctAnswer": 3,
    "explanation": "Câu hỏi trích từ phần mô tả chuyên mục `Advanced Training` trên cổng tài liệu Android Developers của Google, nơi hướng dẫn tích hợp các tính năng nền tảng mạnh mẽ và tối ưu hiệu năng ứng dụng.",
    "tip": "Mẹo nhớ [D]: Các bài học tối ưu chuyên sâu trong tài liệu gốc -> Advanced Training."
  },
  {
    "id": 237,
    "originalNum": 237,
    "originalNumber": 237,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Trạng thái trung gian sử dụng khoảng 50% năng lượng pin ở trạng thái đầy.",
    "image": null,
    "options": [
      "getInputStream()",
      "Service Content Provider",
      "authenticator class",
      "Low power"
    ],
    "correctAnswer": 3,
    "explanation": "Theo mô hình trạng thái năng lượng sóng di động của Android Training, sau khi truyền dữ liệu ở công suất đầy, bộ thu phát chuyển qua trạng thái trung gian năng lượng thấp (`Low power`) tiêu tốn khoảng 50% pin trước khi về nghỉ hoàn toàn.",
    "tip": "Mẹo nhớ [D]: Trạng thái trung gian tốn ~50% pin so với mức đầy -> Low power."
  },
  {
    "id": 238,
    "originalNum": 238,
    "originalNumber": 238,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Điều này được sử dụng để kiểm tra xem bạn có thực sự kết nối với Internet hay không và\nloại kết nối nào đang được áp dụng.",
    "image": null,
    "options": [
      "View",
      "LocationManager",
      "Extensible Markup Language (XML)",
      "ConnectivityManager"
    ],
    "correctAnswer": 3,
    "explanation": "`ConnectivityManager` là dịch vụ hệ thống dùng để kiểm tra thiết bị có đang kết nối Internet thực sự hay không và xác định loại kết nối hiện hành (Wi-Fi, Mobile Data...).",
    "tip": "Mẹo nhớ [D]: Kiểm tra kết nối Internet và loại mạng đang dùng -> ConnectivityManager."
  },
  {
    "id": 239,
    "originalNum": 239,
    "originalNumber": 239,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Nếu bạn muốn APK của mình hiển thị trên TV là thiết bị không có màn hình cảm ứng, bạn\nnên thêm APK này vào bảng kê khai của mình.",
    "image": null,
    "options": [
      "AndroidManifest.xml",
      "android.hardware.touchscreen",
      "SQLite",
      "resolveSizeAndState()"
    ],
    "correctAnswer": 1,
    "explanation": "Để ứng dụng hiển thị và cài đặt được trên thiết bị không có màn hình cảm ứng như Android TV, bạn cần thêm khai báo `<uses-feature android:name=\"android.hardware.touchscreen\" android:required=\"false\" />` vào `AndroidManifest.xml`.",
    "tip": "Mẹo nhớ [B]: Cho phép TV không cảm ứng cài APK -> khai báo android.hardware.touchscreen."
  },
  {
    "id": 240,
    "originalNum": 240,
    "originalNumber": 240,
    "part": "Phần 3: Dalvik/APK, Emulator, UI/Canvas, Cảm biến & Kết nối",
    "question": "Converts XML Document to XML DOM (1 trong 2 cái :XD)",
    "image": null,
    "options": [
      "Parser",
      "HttpURLConnection",
      "AsyncTask",
      "When the activity resumes"
    ],
    "correctAnswer": 3,
    "explanation": "Về mặt kỹ thuật lập trình, thành phần chuyển đổi tài liệu XML thành cây XML DOM là `Parser` (XML DOM Parser, lựa chọn A). Tuy nhiên, bộ đề nguồn bị ghép nhầm khóa đáp án của câu này sang D (`When the activity resumes`), nên cần lưu ý khi đối chiếu đáp án theo ngân hàng đề.",
    "tip": "Mẹo nhớ [D]: Bản chất kỹ thuật là Parser, nhưng key lỗi của đề gốc chọn D."
  },
  {
    "id": 241,
    "originalNum": 241,
    "originalNumber": 241,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Sử dụng công cụ này để vẽ văn bản.",
    "image": null,
    "options": [
      "ACTION_DOCK_EVENT",
      "SQLite",
      "drawText()",
      "Advanced Training"
    ],
    "correctAnswer": 2,
    "explanation": "Phương thức `drawText()` của lớp `Canvas` được sử dụng để vẽ một chuỗi văn bản lên bề mặt đồ họa 2D theo tọa độ và kiểu chữ/màu sắc định nghĩa bởi đối tượng `Paint`.",
    "tip": "Mẹo nhớ [C]: Vẽ chuỗi văn bản lên Canvas dùng phương thức drawText()."
  },
  {
    "id": 242,
    "originalNum": 242,
    "originalNumber": 242,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi một hoạt động bị dừng do một hoạt động mới bắt đầu - nó được thông báo về sự thay đổi\ntrạng thái này thông qua ______ của hoạt động.",
    "image": null,
    "options": [
      "View",
      "Lifecycle callback methods",
      "Implicit intent",
      "ConnectivityManager"
    ],
    "correctAnswer": 1,
    "explanation": "Khi một Activity bị dừng do Activity mới khởi chạy đè lên, hệ thống sẽ thông báo sự thay đổi trạng thái cho Activity cũ thông qua các phương thức callback vòng đời (`Lifecycle callback methods`) như `onPause()` và `onStop()`.",
    "tip": "Mẹo nhớ [B]: Hệ thống báo đổi trạng thái Activity qua Lifecycle callback methods."
  },
  {
    "id": 243,
    "originalNum": 243,
    "originalNumber": 243,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Nếu ListView không hiển thị dữ liệu, nguyên nhân thường gặp nhất là gì?",
    "image": null,
    "options": [
      "Sai layout",
      "Thiếu file XML",
      "Lỗi SDK",
      "Chưa gán Adapter cho ListView"
    ],
    "correctAnswer": 3,
    "explanation": "`ListView` hoạt động theo mô hình gắn kết dữ liệu qua `Adapter` (`ArrayAdapter`, `BaseAdapter`...). Nếu chưa gọi `setAdapter()` để gán Adapter cho `ListView`, danh sách sẽ không có nguồn dữ liệu để tạo dòng hiển thị.",
    "tip": "Mẹo nhớ [D]: ListView trắng trơn không hiện gì thường do chưa gán Adapter."
  },
  {
    "id": 244,
    "originalNum": 244,
    "originalNumber": 244,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Muốn hiển thị hình ảnh từ URL trong ImageView, cần:",
    "image": null,
    "options": [
      "Dùng BitmapFactory.decode()",
      "Dùng AsyncTask",
      "Dùng thư viện như Glide hoặc Picasso",
      "Copy ảnh vào drawable"
    ],
    "correctAnswer": 2,
    "explanation": "Để tải và hiển thị ảnh từ URL lên `ImageView` một cách an toàn (tránh chặn Main Thread, tự động giải mã và lưu cache), cách tiêu chuẩn là dùng các thư viện chuyên dụng như `Glide` hoặc `Picasso`.",
    "tip": "Mẹo nhớ [C]: Hiển thị ảnh từ URL lên ImageView -> dùng thư viện Glide hoặc Picasso."
  },
  {
    "id": 245,
    "originalNum": 245,
    "originalNumber": 245,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi Menu không hiển thị trên thanh công cụ, cách khắc phục là:",
    "image": null,
    "options": [
      "Gọi setSupportActionBar(toolbar)",
      "Tất cả các đáp án",
      "Thêm onCreateOptionsMenu()",
      "Dùng AppCompatActivity"
    ],
    "correctAnswer": 1,
    "explanation": "Để Menu hiển thị được trên thanh Toolbar, Activity cần kế thừa `AppCompatActivity`, gọi `setSupportActionBar(toolbar)` để đăng ký Toolbar làm thanh hành động và ghi đè `onCreateOptionsMenu()` để nạp tệp menu XML.",
    "tip": "Mẹo nhớ [B]: Hiện Menu trên Toolbar cần đủ AppCompatActivity + setSupportActionBar + onCreateOptionsMenu."
  },
  {
    "id": 246,
    "originalNum": 246,
    "originalNumber": 246,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi sử dụng RadioGroup, lỗi thường gặp nếu không đặt android:id cho từng RadioButton là\ngì?",
    "image": null,
    "options": [
      "Không hiển thị",
      "Trùng id với Radio Group",
      "Không nạp layout",
      "Không thể xác định nút nào được chọn trong code"
    ],
    "correctAnswer": 3,
    "explanation": "`RadioGroup` quản lý việc chọn duy nhất và trả về lựa chọn hiện tại thông qua `getCheckedRadioButtonId()`. Nếu các `RadioButton` không được đặt thuộc tính `android:id`, code Java sẽ không thể phân biệt chính xác nút nào đang được chọn.",
    "tip": "Mẹo nhớ [D]: Không đặt android:id cho RadioButton -> code không xác định được nút đang chọn."
  },
  {
    "id": 247,
    "originalNum": 247,
    "originalNumber": 247,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Trong ImageButton, thuộc tính contentDescription dùng để?",
    "image": null,
    "options": [
      "Hiển thị caption dưới ảnh",
      "Đặt tên file ảnh",
      "Mô tả chức năng cho người khiếm thị (Accessibility)",
      "Hiển thị tooltip"
    ],
    "correctAnswer": 2,
    "explanation": "Thuộc tính android:contentDescription trên ImageButton hoặc ImageView cung cấp mô tả bằng văn bản cho các công cụ hỗ trợ tiếp cận (Accessibility) như TalkBack đọc lên cho người khiếm thị. Nó không hiển thị thành chữ trên giao diện mà phục vụ cho việc đọc màn hình.",
    "tip": "Mẹo nhớ [C]: contentDescription = mô tả cho Accessibility (người khiếm thị)."
  },
  {
    "id": 248,
    "originalNum": 248,
    "originalNumber": 248,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Thuộc tính nào của EditText cho phép hiển thị gợi ý khi người dùng nhập?",
    "image": null,
    "options": [
      "textHint",
      "Input Type",
      "hint",
      "label"
    ],
    "correctAnswer": 2,
    "explanation": "Trong Android XML, thuộc tính android:hint của EditText dùng để hiển thị dòng chữ gợi ý mờ bên trong ô nhập liệu và tự động biến mất khi người dùng gõ ký tự. Các thuộc tính khác như inputType quy định kiểu bàn phím, còn textHint hay label không phải thuộc tính chuẩn cho gợi ý này.",
    "tip": "Mẹo nhớ [C]: Gợi ý trong ô EditText luôn dùng thuộc tính android:hint."
  },
  {
    "id": 249,
    "originalNum": 249,
    "originalNumber": 249,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi DatePickerDialog không hiển thị ngày tháng, cần kiểm tra gì đầu tiên?",
    "image": null,
    "options": [
      "Bộ nhớ máy ảo",
      "Thư viện import",
      "Context truyền vào không hợp lệ",
      "Layout bị lỗi"
    ],
    "correctAnswer": 2,
    "explanation": "DatePickerDialog là một thành phần UI gắn với cửa sổ hiện tại nên bắt buộc phải nhận Context hợp lệ của Activity (như MainActivity.this). Nếu truyền nhầm ApplicationContext hoặc null, dialog sẽ không hiển thị được hoặc gây lỗi WindowManager$BadTokenException.",
    "tip": "Mẹo nhớ [C]: Dialog muốn hiện lên màn hình phải kiểm tra Context truyền vào."
  },
  {
    "id": 250,
    "originalNum": 250,
    "originalNumber": 250,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Nếu GridView hiển thị sai kích thước item, thuộc tính cần chỉnh là:",
    "image": null,
    "options": [
      "android:numColumns",
      "android:wrapContent",
      "android:layout_margin",
      "android:weight"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính android:numColumns quy định số lượng cột của GridView, qua đó hệ thống tính toán và chia chiều rộng cho từng ô item. Nếu GridView hiển thị sai kích thước hoặc bị co dãn bất thường, cần kiểm tra và điều chỉnh lại android:numColumns.",
    "tip": "Mẹo nhớ [A]: Kích thước ô trong GridView phụ thuộc vào số cột android:numColumns."
  },
  {
    "id": 251,
    "originalNum": 251,
    "originalNumber": 251,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi muốn tạo menu phụ trong ứng dụng, bạn nên dùng:",
    "image": null,
    "options": [
      "ContextMenu",
      "FragmentMenu",
      "SubMenu",
      "OptionsMenu"
    ],
    "correctAnswer": 2,
    "explanation": "SubMenu trong Android là một menu lồng bên trong một mục của OptionsMenu hoặc ContextMenu, giúp nhóm các tùy chọn phụ lại với nhau. Ta tạo nó qua phương thức addSubMenu() trong code hoặc lồng thẻ <menu> bên trong <item> trong file XML.",
    "tip": "Mẹo nhớ [C]: Menu phụ = SubMenu (menu con nằm trong menu chính)."
  },
  {
    "id": 252,
    "originalNum": 252,
    "originalNumber": 252,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi CheckBox không phản hồi sự kiện, khả năng cao bạn quên:",
    "image": null,
    "options": [
      "Thêm permission",
      "setOnCheckedChangeListener()",
      "Gán id",
      "Thuộc tính clickable"
    ],
    "correctAnswer": 1,
    "explanation": "CheckBox sử dụng listener riêng là CompoundButton.OnCheckedChangeListener được gắn thông qua phương thức setOnCheckedChangeListener() để lắng nghe sự kiện thay đổi trạng thái tick/bỏ tick. Nếu quên đăng ký listener này, giao diện không thể phản hồi khi người dùng bấm chọn.",
    "tip": "Mẹo nhớ [B]: CheckBox đổi trạng thái -> dùng setOnCheckedChangeListener()."
  },
  {
    "id": 253,
    "originalNum": 253,
    "originalNumber": 253,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Trong file menu XML, phần tử gốc luôn là gì?",
    "image": null,
    "options": [
      "item",
      "view",
      "layout",
      "menu"
    ],
    "correctAnswer": 3,
    "explanation": "Mọi tài nguyên menu đặt trong thư mục res/menu/ đều phải bắt đầu bằng thẻ gốc <menu>. Bên trong thẻ <menu> mới chứa các phần tử <item> hoặc <group> để định nghĩa từng mục chọn.",
    "tip": "Mẹo nhớ [D]: File menu XML luôn có thẻ gốc là <menu>."
  },
  {
    "id": 254,
    "originalNum": 254,
    "originalNumber": 254,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi code giao diện bằng XML, lỗi \"Binary XML file line XX: Error inflating class ...\" thường\ndo:",
    "image": null,
    "options": [
      "Lỗi build.gradle",
      "Sai tên class hoặc layout không tương thích với View trong code",
      "Không khai báo permission",
      "Thiếu SDK 33"
    ],
    "correctAnswer": 1,
    "explanation": "Lỗi 'Binary XML file line XX: Error inflating class ...' xảy ra khi LayoutInflater không thể khởi tạo đối tượng View từ file XML. Nguyên nhân phổ biến nhất là viết sai tên class (ví dụ thiếu tên package đầy đủ cho custom view) hoặc class trong XML không tương thích với View được ánh xạ trong code.",
    "tip": "Mẹo nhớ [B]: Error inflating class = lỗi khởi tạo View do sai tên class hoặc không tương thích."
  },
  {
    "id": 255,
    "originalNum": 255,
    "originalNumber": 255,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "View nào cho phép chọn nhiều lựa chọn cùng lúc?",
    "image": null,
    "options": [
      "CheckBox",
      "Spinner",
      "ToggleButton",
      "RadioGroup"
    ],
    "correctAnswer": 0,
    "explanation": "CheckBox cho phép người dùng chọn hoặc bỏ chọn độc lập nhiều mục cùng lúc (multi-selection). Ngược lại, RadioGroup chỉ cho phép chọn duy nhất một RadioButton tại một thời điểm, còn Spinner chọn một giá trị từ danh sách thả xuống.",
    "tip": "Mẹo nhớ [A]: Chọn nhiều cùng lúc dùng CheckBox; chọn 1 dùng RadioGroup."
  },
  {
    "id": 256,
    "originalNum": 256,
    "originalNumber": 256,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Nếu bạn muốn kết hợp ListView và ImageView trong cùng item, giải pháp tốt nhất là:",
    "image": null,
    "options": [
      "LinearLayout",
      "TableLayout",
      "Custom Adapter với layout riêng",
      "MergeAdapter (CustomListView)"
    ],
    "correctAnswer": 2,
    "explanation": "ListView mặc định với ArrayAdapter đơn giản chỉ hiển thị được một TextView cho mỗi dòng. Để mỗi item trong ListView chứa nhiều thành phần như ImageView kết hợp TextView, giải pháp chuẩn là tạo file layout item riêng và viết một Custom Adapter (kế thừa BaseAdapter hoặc ArrayAdapter) để đổ dữ liệu vào.",
    "tip": "Mẹo nhớ [C]: Item phức tạp (ảnh + chữ) trong ListView -> Custom Adapter + layout riêng."
  },
  {
    "id": 257,
    "originalNum": 257,
    "originalNumber": 257,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Thành phần nào dùng để hiển thị danh sách theo dạng lưới?",
    "image": null,
    "options": [
      "TableLayout",
      "ListView",
      "GridView",
      "RecyclerView"
    ],
    "correctAnswer": 2,
    "explanation": "GridView là ViewGroup kế thừa từ AbsListView, chuyên dùng để hiển thị danh sách dữ liệu từ Adapter theo dạng lưới nhiều hàng, nhiều cột và hỗ trợ cuộn. TableLayout chỉ dùng để dàn layout tĩnh theo bảng chứ không gắn Adapter cuộn danh sách như GridView.",
    "tip": "Mẹo nhớ [C]: Danh sách dạng lưới có Adapter là GridView."
  },
  {
    "id": 258,
    "originalNum": 258,
    "originalNumber": 258,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi ứng dụng hiển thị ảnh quá lớn, bạn nên tối ưu bằng cách nào?",
    "image": null,
    "options": [
      "Chia nhỏ ảnh thành nhiều phần",
      "Giảm DPI máy ảo",
      "Dùng inSampleSize khi decode ảnh để giảm kích thước bộ nhớ",
      "Tăng RAM"
    ],
    "correctAnswer": 2,
    "explanation": "Khi nạp ảnh độ phân giải cao vào bộ nhớ, sử dụng BitmapFactory.Options với thuộc tính inSampleSize (ví dụ 2, 4, 8) giúp giảm kích thước giải mã ảnh theo lũy thừa của 2. Cách này giảm đáng kể lượng RAM tiêu thụ và tránh lỗi tràn bộ nhớ OutOfMemoryError.",
    "tip": "Mẹo nhớ [C]: Giảm dung lượng RAM khi decode ảnh lớn dùng inSampleSize."
  },
  {
    "id": 259,
    "originalNum": 259,
    "originalNumber": 259,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Một sinh viên muốn tạo form đăng ký có nhập tên, chọn giới tính, chọn ngày sinh. View nào\nnên dùng?",
    "image": null,
    "options": [
      "TextView, Button",
      "Spinner, CheckBox",
      "ListView",
      "EditText, RadioButton, DatePicker"
    ],
    "correctAnswer": 3,
    "explanation": "Form đăng ký cần nhập văn bản (tên) dùng EditText, chọn một giới tính (Nam/Nữ) dùng RadioButton (trong RadioGroup), và chọn ngày sinh dùng DatePicker (hoặc DatePickerDialog). Sự kết hợp này đáp ứng đúng từng loại dữ liệu đầu vào.",
    "tip": "Mẹo nhớ [D]: Nhập chữ = EditText, chọn 1 = RadioButton, ngày = DatePicker."
  },
  {
    "id": 260,
    "originalNum": 260,
    "originalNumber": 260,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "AutoCompleteTextView cần đối tượng nào để gợi ý dữ liệu?",
    "image": null,
    "options": [
      "HashMap",
      "Adapter",
      "JSON",
      "ArrayList"
    ],
    "correctAnswer": 1,
    "explanation": "AutoCompleteTextView cần một ListAdapter (thường là ArrayAdapter) được truyền qua hàm setAdapter() để làm nguồn dữ liệu hiển thị các gợi ý khi người dùng gõ. ArrayList hay HashMap chỉ là cấu trúc dữ liệu thô, cần bọc qua Adapter mới gắn vào View được.",
    "tip": "Mẹo nhớ [B]: AutoCompleteTextView đổ dữ liệu gợi ý thông qua Adapter."
  },
  {
    "id": 261,
    "originalNum": 261,
    "originalNumber": 261,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Thành phần nào trong Android dùng để hiển thị hình ảnh?",
    "image": null,
    "options": [
      "ImageButton",
      "ImageView",
      "TextView",
      "Gallery"
    ],
    "correctAnswer": 1,
    "explanation": "ImageView là thành phần cơ bản trong Android dùng để hiển thị tài nguyên hình ảnh (drawable, bitmap). ImageButton dùng cho nút bấm có ảnh, TextView hiển thị chữ, còn Gallery đã bị deprecated.",
    "tip": "Mẹo nhớ [B]: Hiển thị hình ảnh cơ bản dùng ImageView."
  },
  {
    "id": 262,
    "originalNum": 262,
    "originalNumber": 262,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi muốn giới hạn người dùng chỉ nhập số, nên dùng thuộc tính nào trong EditText?",
    "image": null,
    "options": [
      "android:inputType=\"number\"",
      "android:digits",
      "android:filter",
      "android:onlyNumbers"
    ],
    "correctAnswer": 0,
    "explanation": "Thuộc tính android:inputType=\"number\" trên EditText yêu cầu bàn phím ảo chỉ hiển thị bàn phím số và chỉ cho phép nhập các chữ số. Các thuộc tính như filter hay onlyNumbers không tồn tại trong Android XML.",
    "tip": "Mẹo nhớ [A]: Giới hạn chỉ nhập số -> android:inputType=\"number\"."
  },
  {
    "id": 263,
    "originalNum": 263,
    "originalNumber": 263,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao BroadcastReceiver static có thể nhận sự kiện khi app đang tắt?",
    "image": null,
    "options": [
      "Do Cache",
      "Do sử dụng SQLite",
      "Do Manifest định nghĩa receiver để hệ thống quản lý",
      "Do RAM trống"
    ],
    "correctAnswer": 2,
    "explanation": "Static BroadcastReceiver được khai báo trực tiếp trong file AndroidManifest.xml kèm <intent-filter>. Nhờ đó, hệ điều hành Android lưu thông tin đăng ký và có thể tự khởi chạy ứng dụng để gửi sự kiện cho Receiver ngay cả khi app chưa mở (lưu ý từ Android 8.0+ bị hạn chế một số broadcast ngầm định).",
    "tip": "Mẹo nhớ [C]: Static Receiver khai báo trong Manifest nên hệ thống tự quản lý được."
  },
  {
    "id": 264,
    "originalNum": 264,
    "originalNumber": 264,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn thiết kế ứng dụng phát nhạc nền + điều khiển Play/Pause trong Activity. Cấu trúc tối ưu?",
    "image": null,
    "options": [
      "Service + Started Service kết hợp",
      "BroadcastReceiver + SQLite",
      "Chỉ dùng Activity",
      "Implicit Intent"
    ],
    "correctAnswer": 0,
    "explanation": "Để phát nhạc liên tục ngay cả khi thoát Activity mà vẫn điều khiển được Play/Pause từ giao diện, cần kết hợp Service chạy nền (Started Service để giữ nhạc sống độc lập, và thường kết hợp Bound Service để Activity tương tác điều khiển). Đáp án chuẩn của ngân hàng đề chọn A (Service + Started Service kết hợp).",
    "tip": "Mẹo nhớ [A]: Phát nhạc nền + điều khiển -> kết hợp Service + Started Service."
  },
  {
    "id": 265,
    "originalNum": 265,
    "originalNumber": 265,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn muốn mở trình duyệt tới link \"google.com\". Dùng Intent nào?",
    "image": null,
    "options": [
      "Intent(Intent.ACTION_VIEW, Uri.parse(\"https://google.com\"))",
      "Intent(Intent.ACTION_EDIT)",
      "Intent(Intent.ACTION_CALL)",
      "Intent(Intent.ACTION_SEND)"
    ],
    "correctAnswer": 0,
    "explanation": "Để mở một trang web bằng trình duyệt mặc định, ta dùng Implicit Intent với hành động Intent.ACTION_VIEW và truyền đường dẫn URL đã parse thành đối tượng Uri qua Uri.parse(\"https://google.com\"). Hệ thống sẽ tự tìm ứng dụng trình duyệt phù hợp để hiển thị.",
    "tip": "Mẹo nhớ [A]: Mở link web dùng ACTION_VIEW + Uri.parse(\"https://...\")."
  },
  {
    "id": 266,
    "originalNum": 266,
    "originalNumber": 266,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bound Service dùng khi nào?",
    "image": null,
    "options": [
      "Khi cần chơi nhạc offline",
      "Khi Activity cần giao tiếp hai chiều với Service",
      "Khi cần chạy nền không thời hạn",
      "Khi cần chạy nền không thời hạn (lặp đáp án)"
    ],
    "correctAnswer": 1,
    "explanation": "Bound Service được kết nối với Activity (hoặc component khác) thông qua hàm bindService(), trả về đối tượng IBinder. Cơ chế client-server này cho phép Activity gọi trực tiếp các phương thức và giao tiếp hai chiều liên tục với Service.",
    "tip": "Mẹo nhớ [B]: Bound Service = ràng buộc để giao tiếp hai chiều với Activity."
  },
  {
    "id": 267,
    "originalNum": 267,
    "originalNumber": 267,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Mở ứng dụng SMS với nội dung ban đầu dùng:",
    "image": null,
    "options": [
      "ACTION_VIEW + tel:",
      "ACTION_SEND",
      "ACTION_SENDTO + smsto:",
      "ACTION_CALL"
    ],
    "correctAnswer": 2,
    "explanation": "Để mở ứng dụng nhắn tin SMS mặc định kèm số điện thoại hoặc nội dung soạn sẵn, Android dùng Implicit Intent với Intent.ACTION_SENDTO và URI có scheme là \"smsto:\" (kèm extra \"sms_body\" cho nội dung tin nhắn). ACTION_CALL hay tel: dùng cho cuộc gọi điện thoại.",
    "tip": "Mẹo nhớ [C]: Mở app SMS dùng ACTION_SENDTO + URI \"smsto:\"."
  },
  {
    "id": 268,
    "originalNum": 268,
    "originalNumber": 268,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Intent trong Android dùng để làm gì?",
    "image": null,
    "options": [
      "Xây dựng UI",
      "Quản lý thread",
      "Giao tiếp giữa các component",
      "Lưu trữ dữ liệu"
    ],
    "correctAnswer": 2,
    "explanation": "Intent là đối tượng thông điệp dùng để yêu cầu thực hiện một hành động và truyền dữ liệu giữa các thành phần (component) trong Android như Activity, Service và BroadcastReceiver.",
    "tip": "Mẹo nhớ [C]: Intent là cầu nối giao tiếp giữa các component trong Android."
  },
  {
    "id": 269,
    "originalNum": 269,
    "originalNumber": 269,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Started Service được khởi động bằng:",
    "image": null,
    "options": [
      "startService()",
      "bindService()",
      "onRestart()",
      "stopService()"
    ],
    "correctAnswer": 0,
    "explanation": "Started Service được khởi chạy bằng cách gọi phương thức startService(intent) (hoặc startForegroundService() từ Android 8.0+). Sau khi khởi động, nó chạy độc lập ở chế độ nền và gọi vào hàm onStartCommand().",
    "tip": "Mẹo nhớ [A]: Khởi động Started Service bằng hàm startService()."
  },
  {
    "id": 270,
    "originalNum": 270,
    "originalNumber": 270,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Vòng đời Service bắt đầu từ hàm:",
    "image": null,
    "options": [
      "onCreate()",
      "onCreateActivity()",
      "onLaunch()",
      "onStart()"
    ],
    "correctAnswer": 0,
    "explanation": "Trong vòng đời của Service, phương thức onCreate() luôn được hệ thống gọi đầu tiên khi Service được tạo mới lần đầu (trước onStartCommand() hoặc onBind()). Các hàm như onCreateActivity() hay onLaunch() không tồn tại trong Service.",
    "tip": "Mẹo nhớ [A]: Vòng đời Service luôn bắt đầu từ onCreate()."
  },
  {
    "id": 271,
    "originalNum": 271,
    "originalNumber": 271,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "App bị crash khi dùng ACTION_CALL. Nguyên nhân?",
    "image": null,
    "options": [
      "Thiếu Browser",
      "LỖI XML",
      "RAM yếu",
      "Chưa xin quyền CALL_PHONE"
    ],
    "correctAnswer": 3,
    "explanation": "Intent.ACTION_CALL thực hiện cuộc gọi điện thoại trực tiếp ngay lập tức nên Android xếp quyền android.permission.CALL_PHONE vào nhóm quyền nguy hiểm (Dangerous Permission). Nếu chưa khai báo trong Manifest và xin quyền runtime (Android 6.0+), app sẽ bị crash với SecurityException.",
    "tip": "Mẹo nhớ [D]: ACTION_CALL bắt buộc phải xin quyền CALL_PHONE nếu không sẽ crash."
  },
  {
    "id": 272,
    "originalNum": 272,
    "originalNumber": 272,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "BroadcastReceiver hoạt động thế nào khi app bị đóng?",
    "image": null,
    "options": [
      "Luôn nhận",
      "Luôn bị xóa",
      "Không bao giờ nhận",
      "Tùy loại: Static vẫn nhận, Dynamic thì không"
    ],
    "correctAnswer": 3,
    "explanation": "Static BroadcastReceiver đăng ký trong AndroidManifest.xml nên có thể được hệ thống kích hoạt khi app đang đóng (trừ các giới hạn trên Android 8+). Ngược lại, Dynamic BroadcastReceiver đăng ký bằng registerReceiver() trong code và gắn với vòng đời Context nên sẽ ngừng nhận khi app/component bị đóng.",
    "tip": "Mẹo nhớ [D]: Static (Manifest) nhận được khi tắt app, Dynamic (code) thì không."
  },
  {
    "id": 273,
    "originalNum": 273,
    "originalNumber": 273,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Nếu Service thực hiện tải dữ liệu thời gian dài, bạn nên:",
    "image": null,
    "options": [
      "Chuyển sang Foreground Service",
      "Dùng IntentFilter",
      "Đặt vào BroadcastReceiver",
      "Dùng Thread.sleep()"
    ],
    "correctAnswer": 0,
    "explanation": "Với các tác vụ chạy dài như tải dữ liệu hoặc phát nhạc, hệ điều hành Android dễ thu hồi (kill) Background Service để tiết kiệm tài nguyên. Chuyển sang Foreground Service (kèm Notification hiển thị trên thanh trạng thái) giúp hệ thống ưu tiên giữ Service sống lâu dài.",
    "tip": "Mẹo nhớ [A]: Tác vụ Service chạy lâu dài -> dùng Foreground Service."
  },
  {
    "id": 274,
    "originalNum": 274,
    "originalNumber": 274,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn muốn Service luôn hoạt động ngay cả khi Activity bị hủy. Bạn dùng:",
    "image": null,
    "options": [
      "Started Service (startService)",
      "Static Receiver",
      "Bound Service",
      "IntentService"
    ],
    "correctAnswer": 0,
    "explanation": "Started Service (khởi chạy bằng startService()) có vòng đời độc lập với thành phần đã gọi nó, nên vẫn tiếp tục chạy nền ngay cả khi Activity bị hủy (destroy) cho đến khi tự gọi stopSelf() hoặc bị gọi stopService(). Bound Service sẽ bị hủy theo khi mọi client đã unbind.",
    "tip": "Mẹo nhớ [A]: Activity hủy mà Service vẫn chạy -> dùng Started Service."
  },
  {
    "id": 275,
    "originalNum": 275,
    "originalNumber": 275,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "BroadcastReceiver dùng để:",
    "image": null,
    "options": [
      "Kết nối Internet",
      "Xử lý giao diện",
      "Nhận thông điệp broadcast từ hệ",
      "Lưu file thống/app"
    ],
    "correctAnswer": 2,
    "explanation": "BroadcastReceiver là thành phần chuyên lắng nghe và phản hồi các thông điệp quảng bá (broadcast) do hệ thống Android (như pin yếu, có mạng, khởi động máy) hoặc các ứng dụng khác gửi ra. (Lưu ý: phương án C trong file nguồn bị ngắt mất chữ 'thống/app').",
    "tip": "Mẹo nhớ [C]: BroadcastReceiver = bộ thu nhận thông điệp broadcast từ hệ thống."
  },
  {
    "id": 276,
    "originalNum": 276,
    "originalNumber": 276,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao nên dùng ACTION_DIAL thay ACTION_CALL để gọi điện?",
    "image": null,
    "options": [
      "ACTION_DIAL nhanh hơn",
      "ACTION_CALL không dùng cho Android 11+",
      "ACTION_CALL cần quyền nguy hiểm (dangerous permission)",
      "ACTION_DIAL hiển thị quảng cáo"
    ],
    "correctAnswer": 2,
    "explanation": "ACTION_CALL gọi điện trực tiếp nên yêu cầu Dangerous Permission (CALL_PHONE) mà người dùng có thể từ chối. Trong khi đó, ACTION_DIAL chỉ mở sẵn màn hình quay số để người dùng tự bấm gọi nên không cần xin bất kỳ quyền nguy hiểm nào.",
    "tip": "Mẹo nhớ [C]: Dùng ACTION_DIAL vì ACTION_CALL đòi quyền nguy hiểm CALL_PHONE."
  },
  {
    "id": 277,
    "originalNum": 277,
    "originalNumber": 277,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao không nên thực hiện tác vụ nặng trong BroadcastReceiver?",
    "image": null,
    "options": [
      "Gây lỗi layout",
      "Do Receiver chỉ chạy vài giây, dễ bị hệ thống kill",
      "Do không có permission",
      "Gây xung đột với UI thread"
    ],
    "correctAnswer": 1,
    "explanation": "Hàm onReceive() của BroadcastReceiver chạy trên Main Thread và chỉ được hệ thống cho phép thực thi trong thời gian rất ngắn (khoảng vài giây, thường tối đa ~10s). Nếu chạy tác vụ nặng trong đây sẽ gây lỗi ANR (Application Not Responding) hoặc bị hệ thống kill.",
    "tip": "Mẹo nhớ [B]: BroadcastReceiver chỉ sống vài giây, chạy nặng dễ bị kill/ANR."
  },
  {
    "id": 278,
    "originalNum": 278,
    "originalNumber": 278,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Nếu bạn cần hệ thống gửi thông báo \"LOW BATTERY\", bạn dùng gì?",
    "image": null,
    "options": [
      "Activity",
      "BroadcastReceiver",
      "IntentService",
      "Foreground Service"
    ],
    "correctAnswer": 1,
    "explanation": "Hệ thống Android phát ra sự kiện broadcast ACTION_BATTERY_LOW khi pin xuống mức thấp. Để lắng nghe và nhận thông báo hệ thống này, ứng dụng phải sử dụng BroadcastReceiver đăng ký IntentFilter tương ứng.",
    "tip": "Mẹo nhớ [B]: Nhận sự kiện hệ thống (pin yếu, mạng, boot) -> dùng BroadcastReceiver."
  },
  {
    "id": 279,
    "originalNum": 279,
    "originalNumber": 279,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi dùng startActivityForResult(), bạn cần xử lý kết quả ở đâu?",
    "image": null,
    "options": [
      "onActivityResult()",
      "onStart()",
      "onPause()",
      "onCreate()"
    ],
    "correctAnswer": 0,
    "explanation": "Khi khởi chạy một Activity khác bằng startActivityForResult() để chờ dữ liệu trả về, kết quả từ Activity đích (gửi qua setResult()) sẽ được nhận và xử lý tại phương thức callback onActivityResult(requestCode, resultCode, data).",
    "tip": "Mẹo nhớ [A]: startActivityForResult() luôn trả kết quả về onActivityResult()."
  },
  {
    "id": 280,
    "originalNum": 280,
    "originalNumber": 280,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Implicit Intent là gì?",
    "image": null,
    "options": [
      "Intent dùng cho camera",
      "Intent mở file SQL",
      "Intent không chỉ rõ component, hệ thống",
      "Intent chỉ rõ Activity đích tự tìm"
    ],
    "correctAnswer": 2,
    "explanation": "Implicit Intent (Intent ngầm định) không chỉ định tên class component cụ thể mà chỉ khai báo hành động (action) và dữ liệu (data), để hệ thống Android tự tìm component phù hợp. (Lưu ý: phương án C trong file nguồn bị ngắt chữ 'tự tìm' sang phương án D).",
    "tip": "Mẹo nhớ [C]: Implicit Intent không chỉ rõ đích, để hệ thống tự tìm component."
  },
  {
    "id": 281,
    "originalNum": 281,
    "originalNumber": 281,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bound Service bị mất kết nối khi Activity xoay màn hình (rotate). Vì sao?",
    "image": null,
    "options": [
      "Màn hình tối",
      "Thiếu internet",
      "Activity bị destroy → cần bind lại service",
      "Lỗi layout"
    ],
    "correctAnswer": 2,
    "explanation": "Khi xoay màn hình, theo mặc định Android sẽ hủy (destroy) Activity cũ và tạo lại Activity mới, khiến kết nối của Bound Service gắn với Activity đó bị ngắt (onDestroy gọi unbindService). Do đó cần bind lại Service trong vòng đời Activity mới (hoặc dùng ViewModel).",
    "tip": "Mẹo nhớ [C]: Xoay màn hình -> Activity bị destroy -> mất kết nối Bound Service."
  },
  {
    "id": 282,
    "originalNum": 282,
    "originalNumber": 282,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn cần gửi dữ liệu (name, age) từ Activity A sang B. Dùng hàm nào?",
    "image": null,
    "options": [
      "putExtra()",
      "write()",
      "addParam()",
      "sendText()"
    ],
    "correctAnswer": 0,
    "explanation": "Để đính kèm dữ liệu dạng cặp key-value (như name, age) vào đối tượng Intent khi chuyển từ Activity A sang Activity B, ta sử dụng phương thức putExtra(key, value). Bên Activity B sẽ dùng getIntent().getStringExtra() hoặc getIntExtra() để lấy ra.",
    "tip": "Mẹo nhớ [A]: Đóng gói dữ liệu gửi kèm Intent dùng putExtra()."
  },
  {
    "id": 283,
    "originalNum": 283,
    "originalNumber": 283,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn muốn lưu trạng thái đăng nhập (remember me) của người dùng. Nên dùng:",
    "image": null,
    "options": [
      "Cache",
      "Internal Storage",
      "SharedPreferences",
      "External Storage"
    ],
    "correctAnswer": 2,
    "explanation": "SharedPreferences dùng để lưu trữ các cài đặt hoặc dữ liệu nhỏ dạng key-value như trạng thái đăng nhập (boolean isLoggedIn), tên tài khoản hay thiết lập giao diện. Dữ liệu này nhẹ, đọc ghi nhanh và tồn tại bền vững giữa các phiên chạy app.",
    "tip": "Mẹo nhớ [C]: Lưu trạng thái nhỏ (Remember me, setting) -> SharedPreferences."
  },
  {
    "id": 284,
    "originalNum": 284,
    "originalNumber": 284,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Dữ liệu Internal Storage được lưu ở đâu?",
    "image": null,
    "options": [
      "/sdcard/Android/",
      "/Android/appdata/",
      "/system/Internal/",
      "/data/data/<package_name>/files/"
    ],
    "correctAnswer": 3,
    "explanation": "Các tệp tin được lưu trong Internal Storage của một ứng dụng Android nằm trong thư mục riêng tư của ứng dụng tại đường dẫn /data/data/<package_name>/files/. Chỉ ứng dụng tạo ra nó mới có quyền truy cập mặc định.",
    "tip": "Mẹo nhớ [D]: Internal Storage lưu tại /data/data/<package_name>/files/."
  },
  {
    "id": 285,
    "originalNum": 285,
    "originalNumber": 285,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi dùng MODE_APPEND trong openFileOutput(), điều gì xảy ra?",
    "image": null,
    "options": [
      "Xóa file",
      "Báo lỗi nếu file tồn tại",
      "Ghi nối tiếp vào cuối file",
      "Ghi đè toàn bộ file"
    ],
    "correctAnswer": 2,
    "explanation": "Khi mở file bằng openFileOutput(name, Context.MODE_APPEND), nếu file đã tồn tại, dữ liệu mới sẽ được ghi nối tiếp vào cuối file thay vì xóa nội dung cũ. Ngược lại, MODE_PRIVATE mặc định sẽ ghi đè lên nội dung cũ.",
    "tip": "Mẹo nhớ [C]: MODE_APPEND = nối tiếp (append) vào cuối file cũ."
  },
  {
    "id": 286,
    "originalNum": 286,
    "originalNumber": 286,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Hàm dùng để ghi file trong Internal Storage là:",
    "image": null,
    "options": [
      "fileWrite()",
      "saveTointernal",
      "openFileOutput",
      "writeFile()"
    ],
    "correctAnswer": 2,
    "explanation": "Trong Android, Context cung cấp phương thức openFileOutput(fileName, mode) trả về FileOutputStream để ghi dữ liệu vào Internal Storage của ứng dụng. Để đọc lại file, ta dùng phương thức tương ứng là openFileInput(fileName).",
    "tip": "Mẹo nhớ [C]: Ghi file Internal Storage dùng openFileOutput(), đọc dùng openFileInput()."
  },
  {
    "id": 287,
    "originalNum": 287,
    "originalNumber": 287,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Ứng dụng bị crash khi đọc file trong thẻ nhớ. Lý do khả năng cao nhất?",
    "image": null,
    "options": [
      "Thiếu permission hoặc đường dẫn không",
      "File quá nhỏ tồn tại",
      "Không đủ RAM",
      "Bộ nhớ trong đầy"
    ],
    "correctAnswer": 0,
    "explanation": "Đọc file trên thẻ nhớ (External Storage) rất dễ gặp crash (SecurityException hoặc FileNotFoundException) nếu ứng dụng chưa được cấp quyền đọc bộ nhớ ngoài hoặc đường dẫn file không tồn tại/sai cú pháp. (Lưu ý: phương án A trong nguồn bị ngắt chữ 'tồn tại' sang phương án B).",
    "tip": "Mẹo nhớ [A]: Crash khi đọc thẻ nhớ -> kiểm tra permission và đường dẫn file."
  },
  {
    "id": 288,
    "originalNum": 288,
    "originalNumber": 288,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Cache files được lưu bằng phương thức:",
    "image": null,
    "options": [
      "getInternalCache",
      "getCacheDir()",
      "getAppCache",
      "getTempFolder()"
    ],
    "correctAnswer": 1,
    "explanation": "Phương thức getCacheDir() của Context trả về đối tượng File trỏ đến thư mục lưu trữ file tạm (cache) trong Internal Storage của ứng dụng (/data/data/<package>/cache/). Ngoài ra còn có getExternalCacheDir() cho bộ nhớ ngoài.",
    "tip": "Mẹo nhớ [B]: Thư mục cache nội bộ lấy qua phương thức getCacheDir()."
  },
  {
    "id": 289,
    "originalNum": 289,
    "originalNumber": 289,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Vì sao không nên phụ thuộc vào Android để tự dọn cache?",
    "image": null,
    "options": [
      "Vì Android có thể không giải phóng đúng lúc gây đầy bộ nhớ",
      "Android dọn rất chậm",
      "Vì cache không quan trọng",
      "Vì cache bị khoá"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ điều hành Android chỉ xóa file trong thư mục cache khi bộ nhớ thiết bị sắp cạn chứ không xóa ngay lập tức theo lịch định kỳ của app. Nếu ứng dụng tạo quá nhiều cache mà không tự quản lý/dọn dẹp, bộ nhớ có thể bị chiếm dụng đầy trước khi hệ thống can thiệp.",
    "tip": "Mẹo nhớ [A]: Không ỷ lại vào Android dọn cache vì hệ thống có thể chưa xóa kịp gây đầy bộ nhớ."
  },
  {
    "id": 290,
    "originalNum": 290,
    "originalNumber": 290,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Phương thức nào dùng để ghi dữ liệu vào SharedPreferences?",
    "image": null,
    "options": [
      "putString(), putBoolean()...",
      "write",
      "Insert",
      "save()"
    ],
    "correctAnswer": 0,
    "explanation": "Để ghi dữ liệu vào SharedPreferences, ta lấy đối tượng SharedPreferences.Editor qua hàm edit(), sau đó dùng các phương thức putString(), putBoolean(), putInt(),... và cuối cùng gọi apply() hoặc commit() để lưu thay đổi.",
    "tip": "Mẹo nhớ [A]: Ghi vào SharedPreferences dùng Editor với putString(), putBoolean()..."
  },
  {
    "id": 291,
    "originalNum": 291,
    "originalNumber": 291,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "File trong Internal Storage bị mất sau khi gỡ cài đặt app. Nguyên nhân?",
    "image": null,
    "options": [
      "Vì Internal Storage gắn với vòng đời ứng dụng --- gỡ app = xoá dữ liệu",
      "Không đủ permission",
      "Do Android xoá nhầm",
      "Do lỗi code"
    ],
    "correctAnswer": 0,
    "explanation": "Dữ liệu trong Internal Storage nằm trong thư mục riêng /data/data/<package_name>/ gắn liền với vòng đời cài đặt của ứng dụng. Khi người dùng gỡ cài đặt (uninstall) app, hệ thống sẽ tự động xóa sạch toàn bộ thư mục này.",
    "tip": "Mẹo nhớ [A]: Gỡ app -> toàn bộ dữ liệu Internal Storage bị xóa theo."
  },
  {
    "id": 292,
    "originalNum": 292,
    "originalNumber": 292,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Sinh viên cần xây dựng 1 ứng dụng ghi nhật ký (text), yêu cầu: Bảo mật cao, không ai ngoài\napp đọc được, không mất dữ liệu khi tắt app -- Giải pháp tối ưu?",
    "image": null,
    "options": [
      "External Storage",
      "Cache",
      "Internal Storage với MODE_PRIVATE",
      "SharedPreferences"
    ],
    "correctAnswer": 2,
    "explanation": "Internal Storage với chế độ Context.MODE_PRIVATE lưu file trong vùng riêng tư của app mà các ứng dụng khác (trên máy chưa root) không thể đọc được, đồng thời dữ liệu vẫn tồn tại lâu dài khi tắt app (khác với Cache có thể bị hệ thống xóa). Đây là lựa chọn tối ưu cho nhật ký dạng text bảo mật cao.",
    "tip": "Mẹo nhớ [C]: Nhật ký text bảo mật, bền vững -> Internal Storage + MODE_PRIVATE."
  },
  {
    "id": 293,
    "originalNum": 293,
    "originalNumber": 293,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn cần lưu file tạm trong quá trình tải ảnh lớn từ internet. Nên lưu ở đâu?",
    "image": null,
    "options": [
      "SharedPreferences",
      "getCacheDir()",
      "SQLite",
      "Thẻ nhớ"
    ],
    "correctAnswer": 1,
    "explanation": "Các file tải tạm (như ảnh lớn đang tải về hoặc dữ liệu đệm) không cần lưu trữ vĩnh viễn nên đặt trong thư mục cache bằng getCacheDir(). Khi cần dung lượng, cả app lẫn hệ điều hành đều có thể dọn dẹp dễ dàng.",
    "tip": "Mẹo nhớ [B]: Lưu file tạm dùng getCacheDir()."
  },
  {
    "id": 294,
    "originalNum": 294,
    "originalNumber": 294,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao Android có thể tự xoá cache file?",
    "image": null,
    "options": [
      "Vì bộ nhớ trong đầy",
      "Vì file hỏng",
      "Vì cache chỉ là dữ liệu tạm, Android được phép xoá để giải phóng bộ nhớ",
      "Vì lỗi permission"
    ],
    "correctAnswer": 2,
    "explanation": "Thư mục cache được thiết kế chỉ để chứa dữ liệu tạm thời nhằm tăng tốc truy xuất. Khi thiết bị thiếu dung lượng trống, hệ điều hành Android có quyền tự động xóa bớt các file trong thư mục cache để giải phóng bộ nhớ.",
    "tip": "Mẹo nhớ [C]: Cache là dữ liệu tạm nên Android được phép tự xóa khi thiếu bộ nhớ."
  },
  {
    "id": 295,
    "originalNum": 295,
    "originalNumber": 295,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "SharedPreferences dùng để lưu trữ loại dữ liệu nào?",
    "image": null,
    "options": [
      "Key--value dạng nguyên thủy (boolean, int, string...)",
      "File nhị phân",
      "Ảnh JPEG",
      "Video"
    ],
    "correctAnswer": 0,
    "explanation": "SharedPreferences lưu dữ liệu dưới dạng file XML gồm các cặp key-value với kiểu dữ liệu nguyên thủy (boolean, int, float, long, String, Set<String>). Nó không phù hợp để lưu ảnh, video hay file nhị phân dung lượng lớn.",
    "tip": "Mẹo nhớ [A]: SharedPreferences chỉ lưu key-value kiểu nguyên thủy."
  },
  {
    "id": 296,
    "originalNum": 296,
    "originalNumber": 296,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao Internal Storage có tính bảo mật cao hơn External Storage?",
    "image": null,
    "options": [
      "Vì người dùng không đọc được",
      "Vì có một khẩu",
      "Vì có mã hóa mặc định",
      "Vì ứng dụng khác không thể truy cập nếu không root"
    ],
    "correctAnswer": 3,
    "explanation": "Nhờ cơ chế sandbox của Linux/Android, mỗi ứng dụng chạy với một user ID riêng và thư mục Internal Storage (/data/data/<package>/) chỉ cấp quyền cho chính ứng dụng đó. Các app khác không thể đọc được trừ khi thiết bị đã root.",
    "tip": "Mẹo nhớ [D]: Internal Storage an toàn vì app khác không truy cập được (nếu chưa root)."
  },
  {
    "id": 297,
    "originalNum": 297,
    "originalNumber": 297,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn cần ghi file vào thẻ nhớ (SD Card). Bạn phải làm gì trước tiên?",
    "image": null,
    "options": [
      "Khởi tạo cache",
      "Gọi commit()",
      "Gọi openFileOutput",
      "Xin quyền READ/WRITE_EXTERNAL_STORAGE"
    ],
    "correctAnswer": 3,
    "explanation": "Để đọc hoặc ghi dữ liệu lên bộ nhớ ngoài/thẻ nhớ (External Storage), ứng dụng bắt buộc phải khai báo và xin các quyền tương ứng như READ_EXTERNAL_STORAGE / WRITE_EXTERNAL_STORAGE (tùy phiên bản Android có thêm Scoped Storage / MANAGE_EXTERNAL_STORAGE).",
    "tip": "Mẹo nhớ [D]: Đọc/ghi thẻ nhớ trước tiên phải xin quyền READ/WRITE_EXTERNAL_STORAGE."
  },
  {
    "id": 298,
    "originalNum": 298,
    "originalNumber": 298,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn gọi API nhưng server trả lỗi 404. Hành động phù hợp nhất:",
    "image": null,
    "options": [
      "Khởi động lại thiết bị",
      "Tự động bật GPS",
      "Phát nhạc cảnh báo",
      "Hiện Toast + ghi log lỗi"
    ],
    "correctAnswer": 3,
    "explanation": "Mã lỗi HTTP 404 (Not Found) nghĩa là endpoint hoặc tài nguyên yêu cầu không tồn tại trên server. Cách xử lý chuẩn trong app là thông báo thân thiện cho người dùng (ví dụ qua Toast/Snackbar) và ghi log lỗi để lập trình viên kiểm tra lại URL.",
    "tip": "Mẹo nhớ [D]: API trả lỗi 404 -> hiện Toast báo người dùng + ghi log để debug."
  },
  {
    "id": 299,
    "originalNum": 299,
    "originalNumber": 299,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Để hiển thị Google Maps cần sử dụng:",
    "image": null,
    "options": [
      "ListFragment",
      "BroadcastReceiver",
      "RecyclerView",
      "SupportMapFragment"
    ],
    "correctAnswer": 3,
    "explanation": "Để nhúng và hiển thị bản đồ Google Maps trong Activity bằng thư viện Google Play Services Maps, ta sử dụng Fragment chuyên dụng là SupportMapFragment (hoặc MapView) trong layout XML rồi gọi getMapAsync() để lấy đối tượng GoogleMap.",
    "tip": "Mẹo nhớ [D]: Hiển thị Google Maps dùng SupportMapFragment."
  },
  {
    "id": 300,
    "originalNum": 300,
    "originalNumber": 300,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Bạn muốn hiển thị danh sách User từ API. Bạn cần:",
    "image": null,
    "options": [
      "SQLite + Glide",
      "Retrofit + RecyclerView",
      "MapFragment + Marker",
      "MediaPlayer + AudioRecord"
    ],
    "correctAnswer": 1,
    "explanation": "Retrofit là thư viện HTTP client phổ biến dùng để gọi REST API và parse JSON thành danh sách đối tượng User, còn RecyclerView là thành phần tối ưu nhất để hiển thị danh sách dữ liệu lớn lên giao diện. Sự kết hợp Retrofit + RecyclerView là mô hình chuẩn trong Android.",
    "tip": "Mẹo nhớ [B]: Gọi API lấy list -> Retrofit; hiển thị danh sách -> RecyclerView."
  },
  {
    "id": 301,
    "originalNum": 301,
    "originalNumber": 301,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Thư viện Glide dùng để:",
    "image": null,
    "options": [
      "Lấy vị trí GPS",
      "Gọi API",
      "Phát nhạc",
      "Tải và hiển thị hình ảnh"
    ],
    "correctAnswer": 3,
    "explanation": "Glide là thư viện mã nguồn mở nổi tiếng trong Android chuyên dùng để tải ảnh bất đồng bộ (từ URL, file, resource), tự động cache vào RAM/Disk, resize và hiển thị mượt mà vào ImageView.",
    "tip": "Mẹo nhớ [D]: Glide = thư viện tải và cache hình ảnh."
  },
  {
    "id": 302,
    "originalNum": 302,
    "originalNumber": 302,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Lấy vị trí người dùng rồi hiển thị lên Map:",
    "image": null,
    "options": [
      "MediaRecorder → Maps",
      "Glide ImageView",
      "Retrofit JSON",
      "FusedLocationProvider + Google Maps"
    ],
    "correctAnswer": 3,
    "explanation": "Để lấy tọa độ vị trí hiện tại của thiết bị (kinh độ, vĩ độ) một cách chính xác và tối ưu pin, ta dùng FusedLocationProviderClient (thuộc Google Play Services), sau đó truyền tọa độ LatLng thu được lên Google Maps để đặt Marker hoặc di chuyển camera.",
    "tip": "Mẹo nhớ [D]: Lấy vị trí dùng FusedLocationProvider, hiển thị lên dùng Google Maps."
  },
  {
    "id": 303,
    "originalNum": 303,
    "originalNumber": 303,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi người dùng từ chối quyền GPS, app cần:",
    "image": null,
    "options": [
      "Tắt máy ngay",
      "Không làm gì",
      "Hiện thông báo yêu cầu cho phép lại",
      "Tự động cấp quyền"
    ],
    "correctAnswer": 2,
    "explanation": "Khi người dùng từ chối quyền định vị GPS, ứng dụng không thể tự cấp quyền hay bỏ qua chức năng mà nên hiển thị thông báo giải thích lý do cần quyền (rationale) và gợi ý người dùng cấp phép lại (hoặc mở phần Cài đặt ứng dụng).",
    "tip": "Mẹo nhớ [C]: Từ chối quyền GPS -> thông báo giải thích và yêu cầu cấp quyền lại."
  },
  {
    "id": 304,
    "originalNum": 304,
    "originalNumber": 304,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Permission cần thiết để lấy GPS:",
    "image": null,
    "options": [
      "VIBRATE",
      "ACCESS_FINE_LOCATION",
      "INTERNET",
      "SET WALLPAPER"
    ],
    "correctAnswer": 1,
    "explanation": "Để truy cập vị trí chính xác từ GPS trên Android, ứng dụng bắt buộc phải khai báo quyền android.permission.ACCESS_FINE_LOCATION (ngoài ra có thể kèm ACCESS_COARSE_LOCATION cho vị trí tương đối từ Wi-Fi/mạng di động).",
    "tip": "Mẹo nhớ [B]: Lấy GPS chính xác dùng quyền ACCESS_FINE_LOCATION."
  },
  {
    "id": 305,
    "originalNum": 305,
    "originalNumber": 305,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi người dùng bật chế độ tiết kiệm pin, app định vị chậm. Bạn xử lý bằng:",
    "image": null,
    "options": [
      "Chuyển từ getLastLocation() sang requestLocationUpdates()",
      "Tự động gửi SMS",
      "Tắt app",
      "Ép bật wifi"
    ],
    "correctAnswer": 0,
    "explanation": "getLastLocation() chỉ lấy vị trí được cache gần nhất, nên khi ở chế độ tiết kiệm pin (ít ứng dụng nền cập nhật vị trí) nó có thể trả về dữ liệu cũ hoặc null. Chuyển sang requestLocationUpdates() sẽ chủ động yêu cầu hệ thống cập nhật tọa độ mới liên tục.",
    "tip": "Mẹo nhớ [A]: Vị trí chậm/cũ -> dùng requestLocationUpdates() để chủ động cập nhật mới."
  },
  {
    "id": 306,
    "originalNum": 306,
    "originalNumber": 306,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "API nào dùng để lấy vị trí GPS chính xác:",
    "image": null,
    "options": [
      "MediaPlayer",
      "FusedLocationProvider",
      "CameraX",
      "HttpURLConnection"
    ],
    "correctAnswer": 1,
    "explanation": "FusedLocationProvider (FusedLocationProviderClient) là API định vị thuộc Google Play Services, kết hợp thông minh giữa tín hiệu GPS, Wi-Fi, mạng di động và cảm biến để trả về vị trí có độ chính xác cao.",
    "tip": "Mẹo nhớ [B]: API định vị chuẩn và chính xác nhất trên Android là FusedLocationProvider."
  },
  {
    "id": 307,
    "originalNum": 307,
    "originalNumber": 307,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "FusedLocationProvider tốt hơn LocationManager vì:",
    "image": null,
    "options": [
      "Tự tính toán thuế VAT",
      "Chính xác hơn -- tiết kiệm pin hơn",
      "Không cần permission",
      "Chạy trên internet"
    ],
    "correctAnswer": 1,
    "explanation": "So với LocationManager truyền thống, FusedLocationProvider kết hợp nhiều nguồn tín hiệu (GPS, Wi-Fi, Cell Tower) và tối ưu lịch trình quét cảm biến nên cho kết quả chính xác hơn, nhanh hơn và tiết kiệm pin hơn đáng kể.",
    "tip": "Mẹo nhớ [B]: FusedLocationProvider vượt trội LocationManager: chính xác hơn + tiết kiệm pin hơn."
  },
  {
    "id": 308,
    "originalNum": 308,
    "originalNumber": 308,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Retrofit cần ConverterFactory để làm gì?",
    "image": null,
    "options": [
      "Ghi dữ liệu file",
      "Gửi SMS",
      "Gọi camera",
      "Chuyển JSON thành Object"
    ],
    "correctAnswer": 3,
    "explanation": "Mặc định Retrofit chỉ xử lý response thô (ResponseBody), nên cần gắn thêm ConverterFactory (như GsonConverterFactory hoặc MoshiConverterFactory) để tự động chuyển đổi dữ liệu JSON từ server thành các đối tượng Java/Kotlin và ngược lại.",
    "tip": "Mẹo nhớ [D]: ConverterFactory trong Retrofit dùng để chuyển JSON <-> Object."
  },
  {
    "id": 309,
    "originalNum": 309,
    "originalNumber": 309,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Thư viện nào thường dùng nhất để gọi Webservice trong Android?",
    "image": null,
    "options": [
      "Retrofit",
      "MediaPlayer",
      "Canvas",
      "SQLite"
    ],
    "correctAnswer": 0,
    "explanation": "Retrofit (phát triển bởi Square, xây dựng trên nền OkHttp) là thư viện chuẩn và phổ biến nhất trong Android để gọi RESTful Webservice nhờ cú pháp khai báo interface gọn gàng và hỗ trợ chuyển đổi JSON tự động.",
    "tip": "Mẹo nhớ [A]: Gọi Webservice/REST API trong Android phổ biến nhất là Retrofit."
  },
  {
    "id": 310,
    "originalNum": 310,
    "originalNumber": 310,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "MediaPlayer dùng để làm gì?",
    "image": null,
    "options": [
      "Chụp ảnh",
      "Phát nhạc/video",
      "Lưu file",
      "Vẽ đồ họa"
    ],
    "correctAnswer": 1,
    "explanation": "MediaPlayer là lớp tích hợp sẵn trong Android SDK (android.media.MediaPlayer) dùng để điều khiển phát các tệp tin âm thanh và video từ tài nguyên ứng dụng (res/raw), bộ nhớ thiết bị hoặc stream qua mạng.",
    "tip": "Mẹo nhớ [B]: MediaPlayer = phát nhạc và video."
  },
  {
    "id": 311,
    "originalNum": 311,
    "originalNumber": 311,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Phát nhạc nền liên tục dù đổi Activity, bạn cần:",
    "image": null,
    "options": [
      "Retrofit",
      "SharedPreferences",
      "Service + MediaPlayer",
      "BroadcastReceiver"
    ],
    "correctAnswer": 2,
    "explanation": "Nếu đặt MediaPlayer trực tiếp trong Activity, nhạc sẽ bị dừng hoặc mất khi chuyển Activity khác. Đặt MediaPlayer bên trong một Service (đặc biệt là Foreground Service) giúp nhạc phát liên tục ở chế độ nền dù người dùng chuyển màn hình.",
    "tip": "Mẹo nhớ [C]: Nhạc chạy nền xuyên suốt nhiều Activity -> Service + MediaPlayer."
  },
  {
    "id": 312,
    "originalNum": 312,
    "originalNumber": 312,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Vì sao Google Maps cần API Key?",
    "image": null,
    "options": [
      "Để đổi màu bản đồ",
      "Xác thực & giới hạn quyền truy cập",
      "Để bật wifi",
      "Để định dạng JSON"
    ],
    "correctAnswer": 1,
    "explanation": "Google Maps Android SDK yêu cầu API Key (tạo từ Google Cloud Console, gắn với package name và SHA-1) để xác thực danh tính ứng dụng gọi dịch vụ bản đồ, quản lý hạn mức (quota) và kiểm soát quyền truy cập.",
    "tip": "Mẹo nhớ [B]: API Key của Google Maps dùng để xác thực và giới hạn quyền truy cập."
  },
  {
    "id": 313,
    "originalNum": 313,
    "originalNumber": 313,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Dữ liệu API JSON cần được parse bằng thư viện nào?",
    "image": null,
    "options": [
      "ExoPlayer",
      "MediaCodec",
      "Gson",
      "Picasso"
    ],
    "correctAnswer": 2,
    "explanation": "Gson là thư viện của Google chuyên dùng để parse chuỗi JSON thành đối tượng Java/Kotlin (deserialization) và ngược lại (serialization). ExoPlayer và MediaCodec dùng cho media, còn Picasso dùng để tải ảnh.",
    "tip": "Mẹo nhớ [C]: Parse dữ liệu JSON -> dùng Gson."
  },
  {
    "id": 314,
    "originalNum": 314,
    "originalNumber": 314,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Để tải video từ Internet và phát, dùng API nào?",
    "image": null,
    "options": [
      "Glide",
      "MediaPlayer",
      "Retrofit",
      "GraphView"
    ],
    "correctAnswer": 1,
    "explanation": "Trong 4 lựa chọn được đưa ra (Glide tải ảnh, Retrofit gọi API, GraphView vẽ biểu đồ), MediaPlayer là API của Android dùng để phát âm thanh hoặc video trực tiếp từ đường dẫn URL trên Internet (qua setDataSource(url) và prepareAsync()).",
    "tip": "Mẹo nhớ [B]: Phát video/nhạc từ Internet (trong bộ chọn này) dùng MediaPlayer."
  },
  {
    "id": 315,
    "originalNum": 315,
    "originalNumber": 315,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Khi load ảnh lớn trực tiếp vào ImageView, điều gì có thể xảy ra?",
    "image": null,
    "options": [
      "OOM (Out Of Memory)",
      "App tự tăng tốc",
      "Video chạy nhanh",
      "Màu sắc thay đổi"
    ],
    "correctAnswer": 0,
    "explanation": "Ảnh kích thước lớn khi giải mã thành Bitmap không nén sẽ chiếm rất nhiều RAM (chiều rộng x chiều cao x 4 byte cho ARGB_8888). Load trực tiếp vào ImageView mà không resize dễ vượt quá giới hạn heap của app và gây crash OutOfMemoryError (OOM).",
    "tip": "Mẹo nhớ [A]: Nạp ảnh quá lớn trực tiếp -> tràn RAM -> lỗi OOM (Out Of Memory)."
  },
  {
    "id": 316,
    "originalNum": 316,
    "originalNumber": 316,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tại sao không được gọi API trong Main Thread?",
    "image": null,
    "options": [
      "Gây ra lỗi SQL",
      "Gây lỗi NetworkOnMainThreadException",
      "Gây lỗi MediaPlayer",
      "Gây xoay màn hình"
    ],
    "correctAnswer": 1,
    "explanation": "Từ Android 3.0 (Honeycomb) trở đi, hệ thống cấm thực hiện các tác vụ mạng đồng bộ trên Main Thread (UI Thread) vì dễ gây đơ giao diện (ANR). Nếu cố tình gọi API trên Main Thread, Android sẽ ném ra ngoại lệ NetworkOnMainThreadException.",
    "tip": "Mẹo nhớ [B]: Gọi mạng trên Main Thread -> dính NetworkOnMainThreadException."
  },
  {
    "id": 317,
    "originalNum": 317,
    "originalNumber": 317,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Load ảnh đại diện từ URL trong ListView, bạn dùng:",
    "image": null,
    "options": [
      "Intent",
      "SQLite",
      "Glide vào Adapter",
      "SeekBar"
    ],
    "correctAnswer": 2,
    "explanation": "Trong ListView hoặc RecyclerView, ảnh đại diện từ URL nên được tải bất đồng bộ bằng thư viện Glide ngay bên trong phương thức getView() (hoặc onBindViewHolder()) của Adapter. Glide tự quản lý cache và tái sử dụng View giúp cuộn danh sách mượt mà.",
    "tip": "Mẹo nhớ [C]: Tải ảnh URL cho từng dòng danh sách -> gọi Glide trong Adapter."
  },
  {
    "id": 318,
    "originalNum": 318,
    "originalNumber": 318,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Service nào được cung cấp bởi HĐH Android?",
    "image": null,
    "options": [
      "Đinh vị",
      "Thông số",
      "Wifi",
      "Tất cả"
    ],
    "correctAnswer": 3,
    "explanation": "Hệ điều hành Android cung cấp hàng loạt System Service qua getSystemService() để ứng dụng truy cập phần cứng và hệ thống, bao gồm định vị (LOCATION_SERVICE), Wi-Fi (WIFI_SERVICE), thông số/điện thoại (TELEPHONY_SERVICE), thông báo, v.v. Do đó đáp án là Tất cả.",
    "tip": "Mẹo nhớ [D]: Định vị, Wi-Fi, thông số đều là System Service của Android -> Tất cả."
  },
  {
    "id": 319,
    "originalNum": 319,
    "originalNumber": 319,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Muốn sắp xếp các View theo dạng cột và dòng thì t dùng Layout nào?",
    "image": null,
    "options": [
      "Grid View",
      "Linear Layout",
      "Table Layout",
      "List View"
    ],
    "correctAnswer": 2,
    "explanation": "TableLayout là ViewGroup sắp xếp các View con thành các hàng (TableRow) và cột giống như bảng biểu trong HTML. GridView/ListView dùng để đổ danh sách từ Adapter, còn LinearLayout chỉ xếp theo một chiều ngang hoặc dọc.",
    "tip": "Mẹo nhớ [C]: Xếp View theo dòng và cột dạng bảng -> TableLayout."
  },
  {
    "id": 320,
    "originalNum": 320,
    "originalNumber": 320,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Loại Intent nào cho phép các dịch vụ của ứng dụng được yêu cầu thực hiện?",
    "image": null,
    "options": [
      "Implicit intents",
      "Explicit intents",
      "Pending intents",
      "Tất cả"
    ],
    "correctAnswer": 0,
    "explanation": "Implicit Intent (Intent ngầm định) không chỉ đích danh tên lớp cụ thể mà mô tả hành động mong muốn để hệ thống tìm kiếm các ứng dụng/dịch vụ phù hợp thực hiện yêu cầu đó. (Lưu ý: theo đáp án của ngân hàng đề nguồn chọn A; thực tế gọi Service trên Android 5.0+ ưu tiên Explicit Intent vì lý do bảo mật).",
    "tip": "Mẹo nhớ [A]: Đề hỏi loại Intent yêu cầu dịch vụ/hệ thống đáp ứng -> chọn Implicit intents."
  },
  {
    "id": 321,
    "originalNum": 321,
    "originalNumber": 321,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Android là gì?",
    "image": null,
    "options": [
      "Hệ điều hành máy tính",
      "Ngôn ngữ lập trình",
      "Hệ điều hành thiết bị di động",
      "Cơ sở dữ liệu"
    ],
    "correctAnswer": 2,
    "explanation": "Android là hệ điều hành mã nguồn mở dựa trên nhân Linux, được Google phát triển chủ yếu dành cho các thiết bị di động màn hình cảm ứng như điện thoại thông minh và máy tính bảng.",
    "tip": "Mẹo nhớ [C]: Android là hệ điều hành thiết bị di động (dựa trên nhân Linux)."
  },
  {
    "id": 322,
    "originalNum": 322,
    "originalNumber": 322,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Ứng dụng Android sử dụng mã nguồn nào để chuyển đổi thành tệp thực thi Delvik?",
    "image": null,
    "options": [
      "SDK",
      "JDK",
      "Mã nguồn Java",
      "Mã nguồn .NET"
    ],
    "correctAnswer": 2,
    "explanation": "Theo quy trình biên dịch truyền thống của Android, mã nguồn Java (.java) được trình biên dịch javac biên dịch thành bytecode Java (.class), sau đó công cụ dx/d8 chuyển đổi thành tệp thực thi Dalvik (.dex) để chạy trên máy ảo Dalvik/ART. (Trong đề viết nhầm chính tả là 'Delvik').",
    "tip": "Mẹo nhớ [C]: Mã nguồn Java -> bytecode -> file .dex chạy trên máy ảo Dalvik."
  },
  {
    "id": 323,
    "originalNum": 323,
    "originalNumber": 323,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Để mở máy ảo Android Emulator ta chọn mục nào?",
    "image": null,
    "options": [
      "SDK Manager",
      "AVD Manager",
      "JDK Manager",
      "ADV Manager"
    ],
    "correctAnswer": 1,
    "explanation": "AVD Manager (Android Virtual Device Manager) là công cụ trong Android Studio dùng để tạo, cấu hình và khởi chạy các máy ảo giả lập thiết bị Android (Android Emulator). SDK Manager dùng để tải phiên bản SDK, còn JDK là bộ công cụ Java.",
    "tip": "Mẹo nhớ [B]: Mở máy ảo Emulator dùng AVD Manager (Android Virtual Device)."
  },
  {
    "id": 324,
    "originalNum": 324,
    "originalNumber": 324,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Kiểu layout nào quản lý các đối tượng được sắp xếp theo dạng hang cột, trong đó mỗi ô là\nmột đối tượng?",
    "image": null,
    "options": [
      "TableLayout",
      "LinearLayout",
      "FrameLayout",
      "Không có"
    ],
    "correctAnswer": 0,
    "explanation": "TableLayout quản lý các thành phần giao diện theo cấu trúc hàng (TableRow) và cột, trong đó mỗi ô chứa một View hoặc đối tượng giao diện. LinearLayout chỉ xếp 1 chiều, còn FrameLayout xếp chồng các View lên nhau.",
    "tip": "Mẹo nhớ [A]: Quản lý đối tượng theo hàng và cột, mỗi ô 1 đối tượng -> TableLayout."
  },
  {
    "id": 325,
    "originalNum": 325,
    "originalNumber": 325,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Tệp R được tao ra thế nào?",
    "image": null,
    "options": [
      "Tự động",
      "Thủ công",
      "Mô phỏng",
      "Có sẵn"
    ],
    "correctAnswer": 0,
    "explanation": "Tệp R.java (chứa các hằng số ID dạng int trỏ tới toàn bộ tài nguyên trong thư mục res/ như layout, string, drawable) được công cụ biên dịch của Android (AAPT2) tự động tạo ra và cập nhật mỗi khi build dự án, lập trình viên không tự viết hay sửa tay tệp này.",
    "tip": "Mẹo nhớ [A]: Tệp R.java được Android build tool sinh ra hoàn toàn tự động."
  },
  {
    "id": 326,
    "originalNum": 326,
    "originalNumber": 326,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Có mấy cách sử dụng Intent để kích hoạt và thực thi một Activity?",
    "image": null,
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "Có 2 cách sử dụng Intent để kích hoạt và thực thi một Activity: dùng Explicit Intent (Intent tường minh - chỉ rõ tên lớp Activity đích) và Implicit Intent (Intent ngầm định - chỉ định Action/Data để hệ thống tự tìm Activity phù hợp).",
    "tip": "Mẹo nhớ [C]: Kích hoạt Activity bằng Intent có 2 cách: Explicit và Implicit."
  },
  {
    "id": 327,
    "originalNum": 327,
    "originalNumber": 327,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Các thành phần cơ bản nào được sử dụng để xây dựng ứng dụng Android?",
    "image": null,
    "options": [
      "Activities, Services, Broadcast và Intent, Recievers, Content providers",
      "Views, Services, SQLite, Media",
      "Surface Manager, Activities, Content, Providers, Views",
      "Tất cả"
    ],
    "correctAnswer": 0,
    "explanation": "Một ứng dụng Android được xây dựng từ 4 thành phần cơ bản (App Components): Activities (giao diện), Services (chạy nền), BroadcastReceivers (nhận sự kiện phát thanh) và ContentProviders (chia sẻ dữ liệu), được kết nối với nhau thông qua Intent. (Phương án A trong nguồn gộp cả Intent và viết sai nhẹ chính tả 'Recievers').",
    "tip": "Mẹo nhớ [A]: 4 thành phần Android: Activity, Service, BroadcastReceiver, ContentProvider (+ Intent)."
  },
  {
    "id": 328,
    "originalNum": 328,
    "originalNumber": 328,
    "part": "Phần 4: Layout, Adapter, Lưu trữ dữ liệu, Retrofit/API, Maps & Media",
    "question": "Địa chỉ thư mục lưu file vào bộ nhớ thiết bị là?",
    "image": null,
    "options": [
      "data/<package_name>/files/<file_name>.xml",
      "data/data/<package_name>//<file_name>",
      "data/data/{package_name}/files/file_name",
      "SDcard thương mại. Nghiêm cấm mọi hành vi mua bán, thương mại hoá, xoá bỏ dấu nhận diện/mã bản in, hoặc trích xuất, sao chép câu hỏi lên các website và ứng dụng trắc nghiệm khác. Tài khoản vi phạm sẽ bị khoá vĩnh viễn và xử lý theo Chính sách tải đề thi tại eduquiz.vn/chinh-sach/chinh-sach-tai-de-thi."
    ],
    "correctAnswer": 1,
    "explanation": "Theo đường dẫn chuẩn của Internal Storage trong Android, tệp tin được lưu tại /data/data/<package_name>/files/<file_name>. Tuy nhiên trong ngân hàng đề gốc, đáp án B (data/data/<package_name>//<file_name>) được chọn làm đáp án đúng do lỗi đánh máy thiếu chữ 'files' (còn phương án D bị dính watermark).",
    "tip": "Mẹo nhớ [B]: Đề này đáp án nguồn chọn B (data/data/<package_name>//<file_name>)."
  }
];
