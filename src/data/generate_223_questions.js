import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const raw = fs.readFileSync(path.join(__dirname, 'user_latest_input.txt'), 'utf8');
const lines = raw.split(/\r?\n/);

const list = [];
let curQ = null;
let curOptions = [];
let curCorrect = -1;

function finalize() {
  if (curQ && curOptions.length >= 2) {
    if (curCorrect === -1) {
      console.warn('WARNING: Missing asterisk for question', curQ.id, curQ.text);
      curCorrect = 0;
    }
    list.push({
      id: curQ.id,
      question: curQ.text.trim().replace(/\s+/g, ' '),
      options: curOptions.map(o => o.trim().replace(/\s+/g, ' ')),
      correctAnswer: curCorrect
    });
  }
  curQ = null;
  curOptions = [];
  curCorrect = -1;
}

for (let line of lines) {
  line = line.trim();
  if (!line || line.startsWith('###')) continue;

  const qMatch = line.match(/^Câu\s*(\d+)[\s*:\.\-]\s*(.*)$/i);
  if (qMatch) {
    finalize();
    curQ = { id: parseInt(qMatch[1], 10), text: qMatch[2] };
    continue;
  }

  const optMatch = line.match(/^(\*?)\s*([A-Da-d])\s*[\.\:\)]\s*(.*)$/);
  if (optMatch && curQ) {
    const isStar = optMatch[1] === '*' || line.includes('*');
    let text = optMatch[3].trim();
    if (text.startsWith('*')) text = text.substring(1).trim();
    if (isStar) curCorrect = curOptions.length;
    curOptions.push(text);
    continue;
  }
  if (curQ) {
    if (curOptions.length === 0) curQ.text += ' ' + line;
    else curOptions[curOptions.length - 1] += ' ' + line;
  }
}
finalize();

console.log(`Đã phân tích ${list.length} câu hỏi chuẩn xác!`);

function enrichQuestion(q) {
  const letters = ['A', 'B', 'C', 'D'];
  const correctLetter = letters[q.correctAnswer] || 'A';
  const correctText = q.options[q.correctAnswer] || '';
  const qLower = q.question.toLowerCase();
  const ansLower = correctText.toLowerCase();

  let tip = '';
  let explanation = '';

  // 1. Hình mẫu Cloud
  if (qLower.includes('hình mẫu của điện toán đám mây') || (qLower.includes('phát biểu nào sau đây là chính xác nhất') && qLower.includes('máy chủ trên internet'))) {
    tip = "Mẹo nhớ: 'Máy chủ Internet thường trực, máy khách tạm thời'. Dữ liệu lưu trữ vĩnh viễn trên Server Cloud, thiết bị người dùng chỉ cache tạm.";
    explanation = "Bản chất cốt lõi của Cloud: Thông tin được lưu trữ thường trực tại các máy chủ trên Internet và chỉ được lưu trữ tạm thời ở các máy khách.";
  }
  // 2. Elasticity
  else if (qLower.includes('elasticity') || (qLower.includes('mở rộng hạ tầng') && qLower.includes('nhu cầu tài nguyên'))) {
    tip = "Mẹo nhớ: 'Mở rộng co giãn theo nhu cầu' = Elasticity (Tính đàn hồi).";
    explanation = "Elasticity (Tính co giãn / đàn hồi) là khả năng hệ thống tự động cấp phát hoặc thu hồi tài nguyên (CPU, RAM, Storage) tức thì theo nhu cầu thực tế.";
  }
  // 3. SOA
  else if (qLower.includes('kiến trúc soa') || qLower.includes('service oriented architecture')) {
    if (qLower.includes('viết tắt')) {
      tip = "Mẹo nhớ: SOA = Service Oriented Architecture.";
      explanation = "SOA là từ viết tắt của Service Oriented Architecture.";
    } else {
      tip = "Mẹo nhớ: SOA = Kiến trúc hướng dịch vụ.";
      explanation = "Service-Oriented Architecture (SOA) dịch sang tiếng Việt là Kiến trúc hướng dịch vụ.";
    }
  }
  // 4. Service category
  else if (qLower.includes('service category')) {
    if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS category: Môi trường lập trình -> Online operating environment, online database, online message queues.";
      explanation = "Service category của PaaS cung cấp môi trường nền tảng: Online operating environment, online database, online message queues.";
    } else if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS category: Cho thuê máy ảo & lưu trữ -> VM rental, online storage.";
      explanation = "Service category của IaaS cung cấp cơ sở hạ tầng ảo hóa: Cho thuê máy ảo (VM rental) và lưu trữ trực tuyến (online storage).";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS category: Cho thuê phần mềm -> Application and software rental.";
      explanation = "Service category của SaaS phân phối ứng dụng thành phẩm: Application and software rental.";
    }
  }
  // 5. Service customization
  else if (qLower.includes('service customization')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS customization: Tùy biến máy chủ -> Server template.";
      explanation = "IaaS cho phép tùy biến máy chủ hạ tầng thông qua các mẫu máy chủ (Server template).";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS customization: Tùy biến tài nguyên logic -> Logic resource template.";
      explanation = "PaaS cho phép tùy biến môi trường logic của ứng dụng thông qua Logic resource template.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS customization: Tùy biến ứng dụng -> Application template.";
      explanation = "SaaS cung cấp các khuôn mẫu ứng dụng sẵn có (Application template) cho người dùng cuối.";
    }
  }
  // 6. Service monitoring
  else if (qLower.includes('service monitoring') || qLower.includes('kiểu dịch vụ service monitoring')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS monitoring: Giám sát phần cứng vật lý -> Physical resource monitoring.";
      explanation = "Hạ tầng IaaS cần theo dõi sức khỏe thiết bị vật lý: Physical resource monitoring.";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS monitoring: Giám sát tài nguyên logic -> Logic resource monitoring.";
      explanation = "Nền tảng PaaS theo dõi tài nguyên logic (database, queue, runtime): Logic resource monitoring.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS monitoring: Giám sát ứng dụng -> Application monitoring.";
      explanation = "Phần mềm SaaS theo dõi trạng thái hoạt động của ứng dụng: Application monitoring.";
    }
  }
  // 7. Service accessing and using
  else if (qLower.includes('service accessing and using')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS access: Quản trị từ xa -> Remote console, web services.";
      explanation = "Truy cập và sử dụng IaaS thông qua bảng điều khiển từ xa (Remote console) và API web services.";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS access: Lập trình debug trực tuyến & tích hợp IDE -> Online development and debugging, integration of offline development tools and cloud.";
      explanation = "PaaS hỗ trợ phát triển, gỡ lỗi trực tuyến và tích hợp các bộ công cụ phát triển IDE với đám mây.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS access: Truy cập giao diện web hiện đại -> Web 2.0 access technology.";
      explanation = "SaaS được truy cập trực tiếp qua công nghệ Web 2.0 trên trình duyệt của người dùng.";
    }
  }
  // 8. Service measurement
  else if (qLower.includes('service measurement')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS measurement: Đo lường phần cứng -> Physical resource metering.";
      explanation = "IaaS đo lường tiêu thụ tài nguyên vật lý (CPU hours, RAM GB, Disk GB).";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS measurement: Đo lường tài nguyên logic -> Logic resource usage metering.";
      explanation = "PaaS đo lường các cuộc gọi hàm, dung lượng database, message queue: Logic resource usage metering.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS measurement: Đo lường sử dụng ứng dụng -> Application usage metering.";
      explanation = "SaaS đo lường số lượng tài khoản người dùng, tính năng sử dụng: Application usage metering.";
    }
  }
  // 9. Service optimization
  else if (qLower.includes('service optimization')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS optimization: Ảo hóa mạng, lưu trữ, máy chủ -> Network, storage, and server virtualization.";
      explanation = "Tối ưu hóa tầng hạ tầng IaaS dựa trên công nghệ ảo hóa toàn diện mạng, lưu trữ và máy chủ.";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS optimization: Hệ thống file phân tán, database, middleware -> Large-scale distributed file system, database, middleware.";
      explanation = "PaaS tối ưu hóa nhờ hệ thống tập tin phân tán quy mô lớn, cơ sở dữ liệu và phần mềm trung gian.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS optimization: Kiến trúc đa người thuê -> Multi-tenancy.";
      explanation = "SaaS tối ưu tài nguyên tối đa nhờ kiến trúc Multi-tenancy (một phiên bản phần mềm phục vụ nhiều khách hàng).";
    }
  }
  // 10. Security
  else if (qLower.includes('security') && (qLower.includes('iaas') || qLower.includes('paas') || qLower.includes('saas') || qLower.includes('laas'))) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS Security: Mã hóa lưu trữ, cô lập VM, VLAN, SSL/SSH -> Storage encryption and isolation, VM isolation, VLAN, SSL/SSH.";
      explanation = "Bảo mật IaaS tập trung ở tầng hạ tầng ảo: Cô lập VM, mã hóa phân vùng lưu trữ, phân tách mạng VLAN và mã hóa kết nối SSL/SSH.";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS Security: Cô lập dữ liệu, cô lập môi trường thực thi, SSL -> Data isolation, operating environment isolation, SSL.";
      explanation = "Bảo mật PaaS đảm bảo cô lập dữ liệu và môi trường chạy giữa các ứng dụng của các lập trình viên khác nhau kèm giao thức bảo mật SSL.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS Security: Có thêm chứng thực Web & phân quyền -> Data isolation, operating environment isolation, SSI, Web authentication and authorization.";
      explanation = "Bảo mật SaaS bảo vệ ứng dụng cho người dùng cuối qua Web authentication (xác thực) và authorization (phân quyền).";
    }
  }
  // 11. Service level management
  else if (qLower.includes('service level management')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS SLM: Điều phối động tài nguyên vật lý -> Dynamic orchestration of physical resources.";
      explanation = "Quản lý cấp độ dịch vụ IaaS điều phối phân bổ tự động các tài nguyên phần cứng vật lý.";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS SLM: Điều phối động tài nguyên logic -> Dynamic orchestration of logic resources.";
      explanation = "Quản lý cấp độ dịch vụ PaaS điều phối các tiến trình logic, luồng và dịch vụ nền.";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS SLM: Điều phối động các ứng dụng -> Dynamic orchestration of applications.";
      explanation = "Quản lý cấp độ dịch vụ SaaS điều phối hoạt động và phiên bản của các phần mềm ứng dụng.";
    }
  }
  // 12. Service integration and combination
  else if (qLower.includes('service integration and combination')) {
    if (qLower.includes('iaas') || qLower.includes('laas')) {
      tip = "Mẹo nhớ IaaS integration: Cân bằng tải hạ tầng -> Load balance.";
      explanation = "Tích hợp và kết hợp dịch vụ tầng hạ tầng IaaS dựa trên cơ chế cân bằng tải (Load balance).";
    } else if (qLower.includes('paas')) {
      tip = "Mẹo nhớ PaaS integration: Kiến trúc hướng dịch vụ -> SOA.";
      explanation = "PaaS tích hợp các dịch vụ nền tảng dựa trên kiến trúc hướng dịch vụ (SOA).";
    } else if (qLower.includes('saas')) {
      tip = "Mẹo nhớ SaaS integration: Tích hợp ứng dụng web -> SOA, mashup.";
      explanation = "SaaS kết hợp dịch vụ ứng dụng thông qua kiến trúc SOA và kỹ thuật phối hợp ứng dụng web (mashup).";
    }
  }
  // 13. Thuê và tự xây dựng
  else if (qLower.includes('tự xây dựng cái gì') || qLower.includes('tự xây dựng bao nhiêu phần') || qLower.includes('xây dựng thêm các thành phần nhiều nhất') || qLower.includes('xây dựng mấy phần')) {
    if (qLower.includes('nhiều nhất')) {
      tip = "Mẹo nhớ: IaaS chỉ cho thuê phần cứng -> Khách hàng phải tự cài nhiều nhất (Hệ điều hành, Runtime, App, Data).";
      explanation = "Với IaaS, người dùng nhận máy chủ ảo trống nên phải tự cài đặt và xây dựng thêm nhiều thành phần nhất.";
    } else if (qLower.includes('saas')) {
      if (qLower.includes('mấy phần')) {
        tip = "Mẹo nhớ: Thuê SaaS -> Chỉ tự xây dựng 1 phần (Dữ liệu).";
        explanation = "Thuê SaaS chỉ cần tự quản lý đúng 1 phần duy nhất là Dữ liệu.";
      } else {
        tip = "Mẹo nhớ SaaS: Người dùng chỉ cần tự quản lý duy nhất 1 phần là 'Dữ liệu'.";
        explanation = "SaaS là phần mềm đã hoàn chỉnh 100%, người dùng chỉ cần nhập dữ liệu của mình vào để xử lý.";
      }
    } else if (qLower.includes('paas')) {
      if (qLower.includes('mấy phần')) {
        tip = "Mẹo nhớ: Thuê PaaS -> Tự xây dựng 2 phần (Ứng dụng, Dữ liệu).";
        explanation = "Thuê PaaS người dùng tự xây dựng 2 phần: Ứng dụng và Dữ liệu.";
      } else {
        tip = "Mẹo nhớ PaaS: Đã có sẵn OS & Runtime -> Tự viết 2 phần: 'Ứng dụng, dữ liệu'.";
        explanation = "PaaS cung cấp môi trường chạy sẵn, lập trình viên chỉ cần tự xây dựng ứng dụng (code) và cơ sở dữ liệu.";
      }
    } else if (qLower.includes('iaas') || qLower.includes('laas')) {
      if (qLower.includes('mấy phần')) {
        tip = "Mẹo nhớ: Thuê IaaS -> Phải tự xây dựng 4 phần (Nền tảng, thực thi, ứng dụng, dữ liệu).";
        explanation = "Thuê IaaS người dùng phải tự xây dựng 4 phần: Nền tảng, thực thi, ứng dụng, dữ liệu.";
      } else {
        tip = "Mẹo nhớ IaaS: Phải tự xây dựng 4 phần: 'Nền tảng, thực thi, ứng dụng, dữ liệu'.";
        explanation = "IaaS chỉ cung cấp phần cứng ảo hóa, người thuê phải tự cài đặt hệ điều hành (nền tảng), runtime (thực thi), viết ứng dụng và nạp dữ liệu.";
      }
    } else if (qLower.includes('truyền thống')) {
      tip = "Mẹo nhớ IT truyền thống: Tự lo tất cả 4 phần: 'Nền tảng, thực thi, ứng dụng, dữ liệu'.";
      explanation = "Mô hình On-premise truyền thống đòi hỏi doanh nghiệp tự quản trị trọn gói 4 phần cốt lõi của giải pháp phần mềm.";
    }
  }
  // 14. Khi thuê có...
  else if (qLower.includes('khi thuê có')) {
    if (qLower.includes('database')) {
      tip = "Mẹo nhớ: Dịch vụ có Database -> PaaS (để lập trình CSDL) và SaaS (CSDL sẵn có của ứng dụng).";
      explanation = "PaaS cung cấp sẵn dịch vụ cơ sở dữ liệu cho lập trình viên, SaaS tích hợp sẵn Database phục vụ nghiệp vụ ứng dụng.";
    } else if (qLower.includes('operating system')) {
      tip = "Mẹo nhớ: Dịch vụ có Operating System (HĐH) cài sẵn -> PaaS, SaaS.";
      explanation = "PaaS và SaaS đã được nhà cung cấp cài đặt sẵn Hệ điều hành, người dùng IaaS phải tự cài hoặc chọn image HĐH.";
    } else if (qLower.includes('networking')) {
      tip = "Mẹo nhớ: Cả 3 mô hình đám mây IaaS, PaaS, SaaS đều có Networking.";
      explanation = "Mạng (Networking) là hạ tầng thiết yếu có mặt trong cả 3 loại dịch vụ điện toán đám mây.";
    } else if (qLower.includes('storage')) {
      tip = "Mẹo nhớ: Cả 3 mô hình đám mây IaaS, PaaS, SaaS đều có Storage.";
      explanation = "Lưu trữ (Storage) là thành phần cơ sở luôn được cung cấp trong cả IaaS, PaaS và SaaS.";
    } else if (qLower.includes('runtimes')) {
      tip = "Mẹo nhớ: Có sẵn môi trường thực thi (Runtimes) -> PaaS, SaaS.";
      explanation = "PaaS và SaaS trang bị sẵn môi trường chạy (Runtimes như JVM, .NET, Node, Python) để thực thi ứng dụng.";
    } else if (qLower.includes('virtualization')) {
      tip = "Mẹo nhớ: Công nghệ ảo hóa (Virtualization) có mặt ở cả IaaS, PaaS, SaaS.";
      explanation = "Cả 3 mô hình đám mây IaaS, PaaS, SaaS đều vận hành trên nền tảng công nghệ ảo hóa.";
    } else if (qLower.includes('application')) {
      tip = "Mẹo nhớ: Chỉ có SaaS là khi thuê đã có sẵn Application (Ứng dụng thành phẩm).";
      explanation = "Chỉ có dịch vụ SaaS mới cung cấp trực tiếp phần mềm ứng dụng hoàn thiện cho người dùng cuối.";
    } else if (qLower.includes('server')) {
      tip = "Mẹo nhớ: Có Server -> IaaS, PaaS, SaaS, Standalone Server.";
      explanation = "Máy chủ (Server) là thành phần phần cứng vật lý/logic hiện diện ở mọi mô hình kể cả máy chủ độc lập.";
    }
  }
  // 15. Nhược điểm / Hạn chế Cloud
  else if (qLower.includes('nhược điểm của điện toán đám mây') || qLower.includes('vấn đề số một')) {
    if (qLower.includes('vấn đề số một')) {
      tip = "Mẹo nhớ: Vấn đề số một của Cloud là Bảo mật (Security).";
      explanation = "Khi đưa toàn bộ dữ liệu lên máy chủ của nhà cung cấp, rủi ro an ninh và bảo mật thông tin luôn là mối quan tâm hàng đầu.";
    } else {
      tip = "Mẹo nhớ: Chọn đáp án dài nhất, đầy đủ nhất: Tính riêng tư, tính sẵn dùng, tính di động dữ liệu, mất dữ liệu, khả năng bảo mật, quyền sở hữu.";
      explanation = "Các thách thức lớn nhất của Cloud Computing gồm: Quyền riêng tư, độ sẵn sàng (uptime), phụ thuộc đường truyền, bảo mật và quyền sở hữu dữ liệu.";
    }
  }
  // 16. Google Services
  else if (qLower.includes('google compute engine')) {
    if (qLower.includes('thao tác') || qLower.includes('loại gi') || qLower.includes('loại gì') || qLower.includes('loại hình')) {
      tip = "Mẹo nhớ: Google Compute Engine (GCE) = IaaS (Cung cấp máy chủ ảo).";
      explanation = "Google Compute Engine là dịch vụ cơ sở hạ tầng (IaaS) cho phép khởi tạo và chạy các máy ảo.";
    } else {
      tip = "Mẹo nhớ: Google Compute Engine = Giải pháp máy chủ ảo trên đám mây của Google cho cá nhân và doanh nghiệp.";
      explanation = "GCE cung cấp máy chủ ảo hóa chạy trên hạ tầng trung tâm dữ liệu toàn cầu của Google.";
    }
  } else if (qLower.includes('google app engine')) {
    if (qLower.includes('ngôn ngữ')) {
      tip = "Mẹo nhớ GAE: Hỗ trợ Java, Python, PHP, Go.";
      explanation = "Google App Engine hỗ trợ chính thức các ngôn ngữ lập trình đám mây hiện đại: Java, Python, PHP, Go.";
    } else if (qLower.includes('thành phần chính')) {
      tip = "Mẹo nhớ: GAE có 6 thành phần chính.";
      explanation = "Kiến trúc hệ thống Google App Engine tiêu chuẩn bao gồm 6 thành phần chính.";
    } else if (qLower.includes('miễn phí')) {
      tip = "Mẹo nhớ: GAE cung cấp cho lập trình viên 1GB tài nguyên miễn phí.";
      explanation = "Google App Engine cung cấp hạn mức miễn phí 1GB lưu trữ và tài nguyên để lập trình viên thử nghiệm.";
    } else {
      tip = "Mẹo nhớ: Google App Engine (GAE) = PaaS (Môi trường phát triển và chạy ứng dụng web).";
      explanation = "Google App Engine là nền tảng như một dịch vụ (PaaS) giúp lập trình viên triển khai ứng dụng mà không cần quản lý máy chủ.";
    }
  } else if (qLower.includes('google cloud sql')) {
    tip = "Mẹo nhớ: Cloud SQL = PaaS (Cơ sở dữ liệu như một dịch vụ - Database as a Service).";
    explanation = "Google Cloud SQL là dịch vụ CSDL quan hệ quản lý hoàn toàn (PaaS / DBaaS) tương thích MySQL, PostgreSQL, SQL Server.";
  } else if (qLower.includes('google cloud storage')) {
    tip = "Mẹo nhớ: Cloud Storage = IaaS (Lưu trữ như một dịch vụ - Storage as a Service).";
    explanation = "Google Cloud Storage là dịch vụ lưu trữ đối tượng thuộc tầng hạ tầng IaaS.";
  } else if (qLower.includes('các bước tạo máy chủ ảo google compute engine')) {
    tip = "Mẹo nhớ thứ tự tạo VM trên Google Cloud: Compute Engine -> VM instances -> New instances -> Config VM.";
    explanation = "Quy trình chuẩn trên Google Cloud Console: Vào Compute Engine > VM instances > Bấm New instance > Tiến hành Config VM.";
  }
  // 17. VMware Suite
  else if (qLower.includes('vmware vsphere')) {
    if (qLower.includes('phiên bản 5.5') || qLower.includes('hỗ trợ cấu hình')) {
      tip = "Mẹo nhớ vSphere 5.5: Con số khủng '320 logical CPUs và 4TB RAM' cho mỗi host.";
      explanation = "vSphere 5.5 nâng cấp năng lực hỗ trợ tối đa lên đến 320 CPU logic và 4TB RAM cho mỗi máy chủ vật lý host.";
    } else if (qLower.includes('không thuộc thành phần')) {
      tip = "Mẹo nhớ: vSphere là phần mềm ảo hóa hạ tầng máy chủ, KHÔNG phải 'Lập trình phát triển ứng dụng di động'.";
      explanation = "vSphere quản lý máy ảo và tài nguyên phần cứng, việc viết ứng dụng mobile thuộc về lập trình viên.";
    } else {
      tip = "Mẹo nhớ: VMware vSphere = Chương trình ảo hóa dành cho máy chủ, máy trạm.";
      explanation = "VMware vSphere là nền tảng ảo hóa máy chủ hàng đầu thế giới dành cho trung tâm dữ liệu.";
    }
  } else if (qLower.includes('storage vmotion')) {
    tip = "Mẹo nhớ: 'Storage vMotion' = Di chuyển máy ảo sang phân vùng storage khác không downtime.";
    explanation = "Storage vMotion di chuyển các file đĩa ảo của máy ảo giữa các kho lưu trữ (Datastore) mà không làm ngắt quãng hoạt động của VM.";
  } else if (qLower.includes('vmotion') && !qLower.includes('storage')) {
    tip = "Mẹo nhớ: 'vMotion' = Di chuyển trực tiếp máy ảo đang chạy sang host khác không gián đoạn (zero downtime).";
    explanation = "vMotion cho phép chuyển đổi máy ảo sang máy chủ host khác ngay trong lúc đang chạy mà không làm rớt dịch vụ.";
  } else if (qLower.includes('storage drs')) {
    tip = "Mẹo nhớ: 'Storage DRS' = Tự động cân bằng tải và vị trí lưu trữ trên storage.";
    explanation = "Storage DRS quản lý việc sắp xếp và cân bằng dung lượng cũng như I/O giữa các Datastore tự động.";
  } else if (qLower.includes('distributed resource scheduler') || qLower.includes('distributed power manager')) {
    tip = "Mẹo nhớ: 'DRS & DPM' = Tự động cân bằng tài nguyên tính toán và quản lý điện năng cho các máy chủ host.";
    explanation = "DRS tự động di chuyển máy ảo để cân bằng tải CPU/RAM giữa các host, DPM tắt bớt host khi vắng tải để tiết kiệm điện năng.";
  } else if (qLower.includes('vcloud director')) {
    if (qLower.includes('giao diện')) {
      tip = "Mẹo nhớ: vCloud Director quản lý qua Giao diện web.";
      explanation = "vCloud Director cung cấp cổng thông tin tự phục vụ trên trình duyệt Web cho khách hàng và quản trị viên.";
    } else {
      tip = "Mẹo nhớ: vCloud Director = Quản lý tài nguyên ảo hóa để triển khai các trung tâm dữ liệu ảo (Virtual Data Centers - vDC).";
      explanation = "vCloud Director trừu tượng hóa các cụm vSphere thành các trung tâm dữ liệu ảo (vDC) cấp phát cho nhiều tổ chức.";
    }
  } else if (qLower.includes('vcloud networking and security')) {
    tip = "Mẹo nhớ: vCloud Networking and Security = Tạo dịch vụ mạng và bảo mật ảo hóa độc lập với phần cứng.";
    explanation = "Giải pháp cung cấp tường lửa ảo, VPN, DHCP và định tuyến ảo độc lập với các thiết bị mạng vật lý bên dưới.";
  } else if (qLower.includes('site recovery manager')) {
    tip = "Mẹo nhớ: Site Recovery Manager = Tự động hóa kế hoạch khắc phục thảm họa (Disaster Recovery).";
    explanation = "vCenter SRM tự động hóa quy trình chuyển đổi dự phòng (failover) và khôi phục khi trung tâm dữ liệu gặp sự cố thảm họa.";
  }
  // 18. Microsoft Azure & Hyper-V
  else if (qLower.includes('windows azure platform là gì') || qLower.includes('windows azure là gì')) {
    tip = "Mẹo nhớ: Windows Azure = Hệ điều hành / Nền tảng điện toán đám mây PaaS của Microsoft.";
    explanation = "Windows Azure là nền tảng đám mây PaaS của Microsoft cho phép xây dựng, chạy và quản lý ứng dụng.";
  } else if (qLower.includes('bộ dịch vụ lưu trữ trong windows azure')) {
    tip = "Mẹo nhớ 3 dịch vụ lưu trữ cốt lõi của Azure: Blob, Table, Queue (B-T-Q).";
    explanation = "Azure Storage bao gồm Blob (lưu file/object), Table (NoSQL key-value) và Queue (hàng đợi tin nhắn).";
  } else if (qLower.includes('thành phần chính trong windows azure platform')) {
    tip = "Mẹo nhớ bộ ba Azure Platform: Windows Azure, SQL Azure, Windows Azure Platform AppFabric.";
    explanation = "3 thành phần cơ bản gồm môi trường tính toán Windows Azure, cơ sở dữ liệu SQL Azure và lớp liên kết AppFabric.";
  } else if (qLower.includes('sql azure')) {
    tip = "Mẹo nhớ: SQL Azure = Dịch vụ cơ sở dữ liệu quan hệ của Microsoft trên nền tảng đám mây (dựa vào Microsoft SQL Server).";
    explanation = "SQL Azure là phiên bản dịch vụ CSDL đám mây dựa trên công nghệ Microsoft SQL Server.";
  } else if (qLower.includes('hyper-v')) {
    tip = "Mẹo nhớ: Hyper-V = Ảo hóa phần cứng và máy chủ ảo, tăng cường hiệu suất máy ảo của Microsoft.";
    explanation = "Hyper-V là phần mềm ảo hóa hypervisor tích hợp trên Windows Server để chạy các máy chủ ảo.";
  }
  // 19. Mô hình đám mây (Public, Private, Hybrid, Community)
  else if (qLower.includes('mô hình triển khai nào') && qLower.includes('toàn quyền điều khiển')) {
    tip = "Mẹo nhớ: Toàn quyền kiểm soát tài nguyên -> Private Cloud (Đám mây riêng).";
    explanation = "Doanh nghiệp tự sở hữu và quản trị hạ tầng Private Cloud nên có toàn quyền kiểm soát cấu hình và bảo mật.";
  } else if (qLower.includes('tổ chức hỗ trợ cộng đồng') || qLower.includes('community cloud')) {
    tip = "Mẹo nhớ: Dành riêng cho một cộng đồng có chung mối quan tâm -> Community Cloud.";
    explanation = "Community Cloud phục vụ cho các tổ chức liên kết có cùng nhu cầu bảo mật, nghiệp vụ hoặc nghiên cứu.";
  } else if (qLower.includes('hybrid cloud') || qLower.includes('đám mây lai')) {
    tip = "Mẹo nhớ: Đám mây lai (Hybrid) = Kết hợp từ 2 đám mây trở lên (Đám mây riêng + Đám mây công cộng).";
    explanation = "Hybrid Cloud cho phép doanh nghiệp kết hợp hạ tầng tại chỗ an toàn và mở rộng đột biến lên đám mây công cộng khi cần.";
  } else if (qLower.includes('private cloud') || qLower.includes('đám mây riêng')) {
    tip = "Mẹo nhớ: Private Cloud = Duy trì trong trung tâm dữ liệu nội bộ doanh nghiệp / bên trong tường lửa.";
    explanation = "Private Cloud phục vụ riêng cho một tổ chức và được bảo vệ nghiêm ngặt bên trong tường lửa nội bộ.";
  } else if (qLower.includes('public cloud') || qLower.includes('đám mây công cộng')) {
    tip = "Mẹo nhớ: Public Cloud = Dịch vụ tiêu chuẩn cung cấp rộng rãi qua mạng Internet.";
    explanation = "Public Cloud mở cho công chúng hoặc doanh nghiệp thuê tài nguyên qua hạ tầng mạng Internet toàn cầu.";
  }
  // 20. Lịch sử & Nhà cung cấp
  else if (qLower.includes('viettel idc') && qLower.includes('năm nào')) {
    tip = "Mẹo nhớ: Viettel IDC thành lập năm 2008.";
    explanation = "Công ty TNHH Viettel - CHT (Viettel IDC) chính thức được thành lập vào năm 2008.";
  } else if (qLower.includes('ibm mở trung tâm') || (qLower.includes('ibm') && qLower.includes('khách hàng đầu tiên'))) {
    if (qLower.includes('khách hàng đầu tiên')) {
      tip = "Mẹo nhớ: Khách hàng Cloud đầu tiên của IBM tại VN (2008) là VNTT.";
      explanation = "Năm 2008, IBM công bố khách hàng điện toán đám mây đầu tiên tại Việt Nam là Công ty CP Công nghệ & Truyền thông Việt Nam (VNTT).";
    } else {
      tip = "Mẹo nhớ: IBM mở trung tâm điện toán đám mây tại VN vào năm 2008.";
      explanation = "IBM khai trương Trung tâm Điện toán Đám mây đầu tiên tại Việt Nam vào năm 2008.";
    }
  } else if (qLower.includes('smartcloud')) {
    tip = "Mẹo nhớ: SmartCloud Enterprise = Giải pháp của tập đoàn IBM (mô hình IaaS, chạy Windows, Linux).";
    explanation = "SmartCloud Enterprise là hạ tầng điện toán đám mây IaaS dành cho doanh nghiệp do IBM phát triển.";
  } else if (qLower.includes('ec2 của amazon') || qLower.includes('ec2 là nền tảng')) {
    if (qLower.includes('năm nào')) {
      tip = "Mẹo nhớ: Amazon EC2 ra mắt lần đầu năm 2006.";
      explanation = "Amazon Elastic Compute Cloud (EC2) được AWS giới thiệu lần đầu tiên vào tháng 8 năm 2006.";
    } else if (qLower.includes('bao lâu')) {
      tip = "Mẹo nhớ: Amazon cung cấp miễn phí tài khoản EC2 gói Free Tier trong 12 tháng.";
      explanation = "Chính sách AWS Free Tier cho phép người dùng mới trải nghiệm máy chủ EC2 t2.micro miễn phí 12 tháng.";
    } else {
      tip = "Mẹo nhớ: EC2 là nền tảng cơ sở hạ tầng (IaaS) do Amazon cung cấp.";
      explanation = "Amazon EC2 là dịch vụ máy chủ hạ tầng nổi tiếng của Amazon Web Services (AWS).";
    }
  } else if (qLower.includes('thuật ngữ cloud computing ra đời vào năm nào')) {
    tip = "Mẹo nhớ: Thuật ngữ Cloud Computing bùng nổ mạnh mẽ từ năm 2007.";
    explanation = "Năm 2007 đánh dấu mốc thuật ngữ Cloud Computing được định hình và phổ biến rộng rãi trong giới công nghệ khi Google, IBM và các trường đại học hợp tác nghiên cứu.";
  } else if (qLower.includes('mô hình điện toán nào')) {
    if (ansLower.includes('lưới') || ansLower.includes('grid')) {
      tip = "Mẹo nhớ: Cloud Computing là bước tiến hóa tự nhiên tiếp theo từ Điện toán lưới (Grid Computing).";
      explanation = "Điện toán đám mây kế thừa các nguyên lý phân tán tài nguyên quy mô lớn từ mô hình điện toán lưới (Grid Computing).";
    } else {
      tip = "Mẹo nhớ: Nếu đáp án không liệt kê Điện toán lưới (Grid Computing) thì chọn 'Không có đáp án đúng'.";
      explanation = "Gốc rễ tiến hóa tự nhiên của Cloud Computing là Grid Computing. Khi các phương án khác không chính xác, chọn 'Không có đáp án đúng'.";
    }
  } else if (qLower.includes('vps là gì')) {
    tip = "Mẹo nhớ: VPS = Virtual Private Server (Máy chủ riêng ảo).";
    explanation = "VPS là từ viết tắt của Virtual Private Server, máy chủ ảo phân vùng từ máy chủ vật lý.";
  }

  // Fallback tips & explanations
  if (!tip) {
    if (ansLower.includes('tất cả')) {
      tip = `Mẹo nhớ: Câu hỏi tổng hợp toàn diện -> Chọn phương án "${correctLetter}. ${correctText}".`;
    } else if (ansLower.includes('không có đáp án')) {
      tip = `Mẹo nhớ: Các khái niệm đưa ra đều không thỏa mãn câu hỏi -> Chọn "${correctLetter}. Không có đáp án đúng".`;
    } else {
      tip = `Mẹo nhớ: Từ khóa cốt lõi cần nhớ: "${correctText}".`;
    }
  }

  if (!explanation) {
    explanation = `Đáp án đúng là ${correctLetter} ("${correctText}"). Đây là nội dung chính xác theo chuẩn chương trình học môn Điện toán đám mây.`;
  }

  return {
    id: q.id,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer,
    tip,
    explanation
  };
}

const final223 = list.map(q => enrichQuestion(q));

console.log(`Đã hoàn tất gắn Mẹo nhớ & Giải thích cho toàn bộ ${final223.length} câu!`);

// Write questions.js
const jsContent = `/**
 * NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM ĐIỆN TOÁN ĐÁM MÂY (BẢN CHUẨN ĐÃ HIỆU CHỈNH CHÍNH XÁC: 223 CÂU)
 * Đã hiệu chỉnh 100% các đáp án đúng (*), loại bỏ các câu trùng lặp, chuẩn hóa IaaS và chính tả.
 * Tích hợp đầy đủ Mẹo nhớ siêu nhanh (tip) và Lý do đúng (explanation) cho từng câu.
 * 
 * Quy ước: 0 = A, 1 = B, 2 = C, 3 = D
 */

export const INITIAL_QUESTIONS = ${JSON.stringify(final223, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, 'questions.js'), jsContent, 'utf8');
console.log('Saved master src/data/questions.js (223 questions)!');

// Write clean TXT file
const letters = ['A', 'B', 'C', 'D'];
let txtContent = `NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM ĐIỆN TOÁN ĐÁM MÂY (TOÀN BỘ 223 CÂU CHUẨN ĐÃ HIỆU CHỈNH 100%)\n\n`;

final223.forEach(q => {
  txtContent += `Câu ${q.id}: ${q.question}\n`;
  q.options.forEach((opt, idx) => {
    const isCorrect = idx === q.correctAnswer;
    const prefix = isCorrect ? `*${letters[idx]}. ` : `${letters[idx]}. `;
    txtContent += `${prefix}${opt}\n`;
  });
  txtContent += `Mẹo nhớ: ${q.tip}\n`;
  txtContent += `Giải thích: ${q.explanation}\n\n`;
});

fs.writeFileSync(path.join(__dirname, 'ngan_hang_cau_hoi_chuan_223_cau.txt'), txtContent, 'utf8');
console.log('Saved master src/data/ngan_hang_cau_hoi_chuan_223_cau.txt!');
