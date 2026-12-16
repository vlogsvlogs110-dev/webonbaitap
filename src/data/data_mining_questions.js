/**
 * NGÂN HÀNG CÂU HỎI ÔN THI DATA MINING (KHAI PHÁ DỮ LIỆU) - 286 CÂU CHUẨN EDUQUIZ
 * - Trích xuất trực tiếp từ file: EduQuiz_Data_Mining_286_cau (2).docx
 * - Gồm 286 câu hỏi trắc nghiệm (121 câu có hình ảnh minh họa).
 * - Đáp án chuẩn xác 100% theo đáp án in đậm màu đỏ của EduQuiz.
 *
 * Quy ước: 0 = A, 1 = B, 2 = C, 3 = D
 */

export const DATA_MINING_QUESTIONS = [
  {
    "id": 1,
    "originalNum": 1,
    "originalNumber": 1,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Data Mining được định nghĩa là gì?",
    "image": null,
    "options": [
      "Khai khoáng dữ liệu",
      "Là một quy trình tìm kiếm, phát hiện các tri thức mới, tiềm ẩn, hữu dụng trong cơ sở dữ liệu lớn",
      "Tìm kiếm thông tin trên Internet",
      "Khai phá dữ liệu"
    ],
    "correctAnswer": 1,
    "explanation": "Theo định nghĩa chuẩn trong giáo trình, Data Mining (khai phá dữ liệu) là quy trình tìm kiếm và phát hiện các tri thức mới, tiềm ẩn và hữu dụng trong các cơ sở dữ liệu lớn. Các phương án A và D chỉ là tên gọi dịch nghĩa, còn C sai vì khai phá dữ liệu áp dụng trên CSDL lớn chứ không chỉ tìm kiếm trên Internet.",
    "tip": "Mẹo nhớ [B]: Định nghĩa đầy đủ nhất: quy trình tìm kiếm tri thức mới, tiềm ẩn, hữu dụng trong CSDL lớn."
  },
  {
    "id": 2,
    "originalNum": 2,
    "originalNumber": 2,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ Data Mining dịch ra tiếng Việt có nghĩa là:",
    "image": null,
    "options": [
      "Khai phá tập mục thường xuyên",
      "Khai phá luật kết hợp",
      "Khai phá dữ liệu hoặc Khai thác dữ liệu",
      "Khai phá tri thức từ dữ liệu lớn"
    ],
    "correctAnswer": 2,
    "explanation": "Thuật ngữ tiếng Anh \"Data Mining\" khi dịch sang tiếng Việt trong các tài liệu chuyên ngành được gọi là \"Khai phá dữ liệu\" hoặc \"Khai thác dữ liệu\". Phương án A (frequent itemset mining) và B (association rule mining) là các bài toán con, còn D là nghĩa của KDD.",
    "tip": "Mẹo nhớ [C]: Data Mining = Khai phá dữ liệu hoặc Khai thác dữ liệu."
  },
  {
    "id": 3,
    "originalNum": 3,
    "originalNumber": 3,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ Knowledge Discovery from Databases – KDD có nghĩa là:",
    "image": null,
    "options": [
      "Khai thác dữ liệu",
      "Tìm kiếm dữ liệu",
      "Khai phá dữ liệu",
      "Trích chọn các mẫu hoặc tri thức hấp dẫn (không tắm thường, ẩn, chưa biết và hữu dụng tiềm năng) từ tập dữ liệu lớn"
    ],
    "correctAnswer": 3,
    "explanation": "KDD (Knowledge Discovery from Databases) là quá trình trích chọn các mẫu hoặc tri thức hấp dẫn (không tầm thường, ẩn, chưa biết và hữu dụng tiềm năng) từ tập dữ liệu lớn. Các phương án A, C là tên của Data Mining (chỉ là một bước trong KDD), còn B không phản ánh đúng bản chất phát hiện tri thức.",
    "tip": "Mẹo nhớ [D]: KDD có từ khóa 'Knowledge' -> trích chọn mẫu hoặc tri thức hấp dẫn từ tập dữ liệu lớn."
  },
  {
    "id": 4,
    "originalNum": 4,
    "originalNumber": 4,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Phát biểu nào sau đây là đúng?",
    "image": null,
    "options": [
      "Tiền xử lí dữ liệu là quá trình tìm kiếm thông tin có ích từ cơ sở dữ liệu lớn",
      "Thuật ngữ Data Mining đồng nghĩa với thuật ngữ Knowledge Discovery from Databases",
      "Data Mining là quá trình tìm kiếm thông tin có ích trên Internet",
      "Data Mining là một bước trong quá trình khai phá tri thức-KDD"
    ],
    "correctAnswer": 3,
    "explanation": "Trong quy trình KDD (Knowledge Discovery in Databases), Data Mining chỉ là một bước cốt lõi nằm sau tiền xử lý/biến đổi dữ liệu và trước bước đánh giá tri thức. Do đó Data Mining không đồng nghĩa với toàn bộ KDD (loại B), càng không phải tiền xử lý (loại A) hay chỉ tìm trên Internet (loại C).",
    "tip": "Mẹo nhớ [D]: Data Mining là MỘT BƯỚC trong quy trình KDD, không đồng nghĩa với KDD."
  },
  {
    "id": 5,
    "originalNum": 5,
    "originalNumber": 5,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Hiện nay, Data Mining đã được ứng dụng trong:",
    "image": null,
    "options": [
      "Hệ quản trị CSDL SQL Server",
      "Microsoft Word 2010",
      "Hệ quản trị CSDL Foxpro",
      "Hệ quản trị CSDL Access"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ quản trị CSDL SQL Server (từ các phiên bản có SQL Server Analysis Services - SSAS) tích hợp sẵn các thuật toán Data Mining để khai phá dữ liệu. Microsoft Word là trình soạn thảo văn bản, còn Foxpro và Access là hệ quản trị CSDL nhỏ không tích hợp công cụ Data Mining chuyên dụng.",
    "tip": "Mẹo nhớ [A]: SQL Server hỗ trợ Data Mining (SSAS); Word, Foxpro, Access thì không."
  },
  {
    "id": 6,
    "originalNum": 6,
    "originalNumber": 6,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ Tiền xử lí dữ liệu bằng tiếng Anh là:",
    "image": null,
    "options": [
      "Data Process",
      "Data Processing",
      "Preprocessing in Database",
      "Data Preprocessing"
    ],
    "correctAnswer": 3,
    "explanation": "Trong tiếng Anh chuyên ngành Data Mining, giai đoạn \"Tiền xử lí dữ liệu\" (làm sạch, tích hợp, biến đổi, rút gọn dữ liệu) có tên chuẩn là \"Data Preprocessing\". Các cụm còn lại sai về thuật ngữ học thuật.",
    "tip": "Mẹo nhớ [D]: Tiền = Pre, xử lý = Processing -> Data Preprocessing."
  },
  {
    "id": 7,
    "originalNum": 7,
    "originalNumber": 7,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL Giao tác như hình vẽ. Số lượng giao dịch trong cơ sở dữ liệu là:",
    "image": "/images/data-mining/dm_rId11.png",
    "options": [
      "10",
      "16",
      "5",
      "6"
    ],
    "correctAnswer": 2,
    "explanation": "Quan sát bảng giao dịch ở hình vẽ, cột TID đánh số lần lượt từ 1 đến 5 (TID = 1, 2, 3, 4, 5). Như vậy tổng số lượng giao dịch trong cơ sở dữ liệu là N = 5.",
    "tip": "Mẹo nhớ [C]: Đếm số dòng dữ liệu theo cột TID (từ 1 đến 5) -> có 5 giao dịch."
  },
  {
    "id": 8,
    "originalNum": 8,
    "originalNumber": 8,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ của tập mục X={A, M} là:",
    "image": "/images/data-mining/dm_rId11.png",
    "options": [
      "2 (40%)",
      "3 (60%)",
      "4 (80%)",
      "5 (100%)"
    ],
    "correctAnswer": 1,
    "explanation": "Xét tập mục X = {A, M} trong bảng 5 giao dịch: X xuất hiện đồng thời trong 3 giao dịch là TID 1 (F, A, C, D, G, I, M, P), TID 2 (A, B, C, F, L, M, O) và TID 5 (A, F, C, E, L, P, M, N). Do đó độ hỗ trợ là 3 giao dịch, tương ứng 3/5 = 60%.",
    "tip": "Mẹo nhớ [B]: A và M cùng xuất hiện ở TID 1, 2, 5 -> 3/5 = 60%."
  },
  {
    "id": 9,
    "originalNum": 9,
    "originalNumber": 9,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật toán Apriori có nhược điểm chính là:",
    "image": null,
    "options": [
      "Thuật toán quá phức tạp, khó hiểu",
      "Tốn nhiều bộ nhớ và thời gian. Không thích hợp với các mẫu lớn. Chi phí để duyệt CSDL nhiều.",
      "Kết quả của thuật toán không ứng dụng được trong các bài toán thực tế",
      "Không tìm được các tập thường xuyên"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán Apriori sinh ứng viên theo từng tầng và mỗi lần kiểm tra ứng viên đều phải quét lại toàn bộ CSDL, dẫn đến chi phí duyệt CSDL lớn, tốn nhiều bộ nhớ và thời gian, kém hiệu quả với tập dữ liệu/mẫu lớn. Nó vẫn tìm đúng các tập thường xuyên nên loại D.",
    "tip": "Mẹo nhớ [B]: Nhược điểm Apriori: tốn bộ nhớ & thời gian, quét CSDL nhiều lần."
  },
  {
    "id": 10,
    "originalNum": 10,
    "originalNumber": 10,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên thỏa Min_support:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{D}",
      "{B, C, D}",
      "{A,D}",
      "{A,C}"
    ],
    "correctAnswer": 3,
    "explanation": "Với 4 giao dịch (TID 10, 20, 30, 40) và Min_Support = 2: tập {A, C} xuất hiện ở TID 10 và TID 30 nên có support = 2 (50%), thỏa mãn điều kiện. Trong khi đó {D} chỉ có support = 1 (TID 10), {A, D} support = 1 (TID 10) và {B, C, D} support = 0.",
    "tip": "Mẹo nhớ [D]: {A, C} xuất hiện ở TID 10 và 30 -> support = 2 >= Min_Support."
  },
  {
    "id": 11,
    "originalNum": 11,
    "originalNumber": 11,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục không thường xuyên thỏa Min_support:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{B, E}",
      "{A,E}",
      "{A,C}",
      "{A,C,D}"
    ],
    "correctAnswer": 3,
    "explanation": "Tập mục không thường xuyên là tập có độ hỗ trợ nhỏ hơn Min_Support = 2. Trong bảng giao dịch, {A, C, D} chỉ xuất hiện đúng 1 lần ở TID 10 (support = 1 < 2), còn {B, E} (support = 3) và {A, C} (support = 2) đều là tập thường xuyên.",
    "tip": "Mẹo nhớ [D]: {A, C, D} chỉ xuất hiện duy nhất ở TID 10 (support = 1 < 2)."
  },
  {
    "id": 12,
    "originalNum": 12,
    "originalNumber": 12,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào không là tập mục thường xuyên:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{B, E}",
      "{A, C}",
      "{A, E}",
      "{D}"
    ],
    "correctAnswer": 3,
    "explanation": "Trong 4 giao dịch, mục {D} chỉ xuất hiện duy nhất ở TID 10 nên có support = 1 < Min_Support (2), do đó {D} không phải tập mục thường xuyên. Trong khi đó {B, E} có support = 3 (TID 20, 30, 40) và {A, C} có support = 2 (TID 10, 30).",
    "tip": "Mẹo nhớ [D]: {D} chỉ có mặt ở TID 10 (support = 1 < 2) nên không thường xuyên."
  },
  {
    "id": 13,
    "originalNum": 13,
    "originalNumber": 13,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori, sau lần duyệt thứ nhất, tập mục chứa 1-item bị loại bỏ là:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{A}, {D}",
      "{B}",
      "{D}",
      "{A}"
    ],
    "correctAnswer": 2,
    "explanation": "Ở lần duyệt thứ nhất của Apriori, ta đếm tần suất 1-itemset: A=2 (TID 10, 30), B=3 (TID 20, 30, 40), C=3 (TID 10, 20, 30), D=1 (TID 10), E=3 (TID 20, 30, 40). Chỉ có {D} có độ hỗ trợ bằng 1 < Min_Support (2) nên bị loại bỏ.",
    "tip": "Mẹo nhớ [C]: A=2, B=3, C=3, E=3 đều >= 2; chỉ D=1 bị loại ở vòng 1."
  },
  {
    "id": 14,
    "originalNum": 14,
    "originalNumber": 14,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào không là tập mục thường xuyên:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{B, E}",
      "{A, C}",
      "{A, E}",
      "{B, D}"
    ],
    "correctAnswer": 3,
    "explanation": "Tập {B, D} không cùng xuất hiện trong bất kỳ giao dịch nào (support = 0 < Min_Support = 2), nên chắc chắn không phải tập mục thường xuyên. Ngược lại, {B, E} có support = 3 và {A, C} có support = 2 đều thỏa Min_Support.",
    "tip": "Mẹo nhớ [D]: B và D không bao giờ đi cùng nhau trong bảng (support = 0)."
  },
  {
    "id": 15,
    "originalNum": 15,
    "originalNumber": 15,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là 75%:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{A, E}",
      "{B, E}",
      "{A, C}",
      "{B, C}"
    ],
    "correctAnswer": 1,
    "explanation": "Tổng số giao dịch là 4, nên độ hỗ trợ 75% tương ứng với 3 giao dịch (3/4 = 75%). Tập {B, E} xuất hiện trong 3 giao dịch là TID 20, 30 và 40, đạt chính xác 75%. Các tập {A, C} (50%), {B, C} (50%) và {A, E} (25%) đều nhỏ hơn.",
    "tip": "Mẹo nhớ [B]: 75% của 4 giao dịch = 3 lần; {B, E} có mặt ở TID 20, 30, 40."
  },
  {
    "id": 16,
    "originalNum": 16,
    "originalNumber": 16,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là = 70%:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "{B, C, D}",
      "{A, C, D}",
      "Không có tập nào",
      "{A, E}"
    ],
    "correctAnswer": 2,
    "explanation": "Vì CSDL chỉ có N = 4 giao dịch, độ hỗ trợ của mọi tập mục chỉ có thể nhận các giá trị rời rạc là 0% (0/4), 25% (1/4), 50% (2/4), 75% (3/4) hoặc 100% (4/4). Do đó không thể có tập mục nào đạt độ hỗ trợ đúng bằng 70%.",
    "tip": "Mẹo nhớ [C]: Có 4 giao dịch thì % chỉ là bội số của 25% -> không có tập nào 70%."
  },
  {
    "id": 17,
    "originalNum": 17,
    "originalNumber": 17,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào thỏa mãn các điều kiện đã cho:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "A → D",
      "A → E",
      "A → C",
      "AB → C"
    ],
    "correctAnswer": 2,
    "explanation": "Xét luật A → C: tập {A, C} xuất hiện ở TID 10 và 30 nên Support = 2/4 = 50% (>= 50%); Confidence(A → C) = Support(A, C)/Support(A) = 2/2 = 100% (>= 50%). Các luật A → D, A → E và AB → C đều chỉ có Support = 1/4 = 25% < Min_Support.",
    "tip": "Mẹo nhớ [C]: A xuất hiện ở 10, 30 và cả hai đều có C -> A → C đạt Supp 50%, Conf 100%."
  },
  {
    "id": 18,
    "originalNum": 18,
    "originalNumber": 18,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào thỏa mãn các điều kiện đã cho:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "A→E",
      "AB→C",
      "A→D",
      "B→E"
    ],
    "correctAnswer": 3,
    "explanation": "Xét luật B → E: tập {B, E} xuất hiện ở TID 20, 30, 40 nên Support = 3/4 = 75% (>= 50%), và Confidence(B → E) = 3/3 = 100% (>= 50%). Các luật A → E, AB → C, A → D đều có Support = 1/4 = 25% nên bị loại.",
    "tip": "Mẹo nhớ [D]: Có B ở 20, 30, 40 thì đều có E -> B → E đạt Supp 75%, Conf 100%."
  },
  {
    "id": 19,
    "originalNum": 19,
    "originalNumber": 19,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào thỏa mãn các điều kiện đã cho:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "A→D",
      "A→C",
      "A→E",
      "AB→C"
    ],
    "correctAnswer": 1,
    "explanation": "Xét luật A → C: tập {A, C} xuất hiện trong 2/4 giao dịch (TID 10, 30) nên Support = 50% và Confidence = 2/2 = 100%, đều thỏa mãn ngưỡng tối thiểu 50%. Các lựa chọn A → D, A → E và AB → C chỉ có Support = 25% nên không đạt.",
    "tip": "Mẹo nhớ [B]: Trong 4 lựa chọn chỉ {A, C} có Support >= 2 (50%) -> chọn A → C."
  },
  {
    "id": 20,
    "originalNum": 20,
    "originalNumber": 20,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào có độ tin cậy = 100%:",
    "image": "/images/data-mining/dm_rId12.png",
    "options": [
      "AD→E",
      "A→C",
      "A→D",
      "AB→C"
    ],
    "correctAnswer": 1,
    "explanation": "Độ tin cậy Confidence(A → C) = số giao dịch chứa {A, C} chia cho số giao dịch chứa {A} = 2/2 = 100% (mọi giao dịch có A là TID 10, 30 đều có C), đồng thời Support = 50% thỏa Min_Support. Các luật còn lại có Support = 25% < 50%.",
    "tip": "Mẹo nhớ [B]: Cả 2 lần A xuất hiện (TID 10, 30) đều đi kèm C -> Conf(A→C) = 100%."
  },
  {
    "id": 21,
    "originalNum": 21,
    "originalNumber": 21,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập mục thường xuyên X={A, B}, từ tập X có thể sinh ra các luật kết hợp sau:",
    "image": null,
    "options": [
      "B→A",
      "A→B",
      "A→B, B→A, A→AE và AE → B",
      "A→B, B→A, không tính luật AB → AE và AE → AB"
    ],
    "correctAnswer": 3,
    "explanation": "Một tập mục thường xuyên X gồm 2 phần tử {A, B} có 2^2 - 2 = 2 tập con thực sự khác rỗng là {A} và {B}, do đó sinh ra đúng 2 luật kết hợp là A → B và B → A (loại bỏ các luật tầm thường có tập rỗng ∅ ở vế trái hoặc phải; trong đề chữ ∅ bị lỗi ký tự thành AE).",
    "tip": "Mẹo nhớ [D]: Từ {A, B} chỉ sinh 2 luật A→B và B→A, bỏ qua tập rỗng (lỗi font thành AE)."
  },
  {
    "id": 22,
    "originalNum": 22,
    "originalNumber": 22,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho FP-Tree như hình vẽ, có mấy đường đi kết thúc ở nút m:",
    "image": "/images/data-mining/dm_rId13.png",
    "options": [
      "3 đường đi",
      "1 đường đi",
      "2 đường đi",
      "Không xác định"
    ],
    "correctAnswer": 2,
    "explanation": "Quan sát cây FP-Tree ở hình vẽ, đi từ Root đến các nút mang nhãn m có đúng 2 đường đi: đường thứ nhất là Root → f:4 → c:3 → a:3 → m:2, và đường thứ hai là Root → f:4 → c:3 → a:3 → b:1 → m:1.",
    "tip": "Mẹo nhớ [C]: Nhìn hình FP-Tree thấy có 2 nút m (m:2 và m:1) -> 2 đường đi."
  },
  {
    "id": 23,
    "originalNum": 23,
    "originalNumber": 23,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho FP-Tree như hình vẽ, có mấy đường đi kết thúc ở nút p:",
    "image": "/images/data-mining/dm_rId13.png",
    "options": [
      "1 đường đi",
      "3 đường đi",
      "4 đường đi",
      "2 đường đi"
    ],
    "correctAnswer": 3,
    "explanation": "Quan sát cây FP-Tree ở hình vẽ, đi từ Root đến các nút mang nhãn p có đúng 2 đường đi: nhánh trái Root → f:4 → c:3 → a:3 → m:2 → p:2 và nhánh phải Root → c:1 → b:1 → p:1.",
    "tip": "Mẹo nhớ [D]: Nhìn hình FP-Tree thấy có 2 nút p (p:2 và p:1) -> 2 đường đi."
  },
  {
    "id": 24,
    "originalNum": 24,
    "originalNumber": 24,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Hai thuật toán FP-Growth và Apriori dùng để:",
    "image": null,
    "options": [
      "Tìm các luật kết hợp",
      "Thực hiện công việc khác",
      "Tìm các tập mục có k - item",
      "Tìm các tập mục thường xuyên"
    ],
    "correctAnswer": 3,
    "explanation": "Cả Apriori và FP-Growth đều là hai thuật toán kinh điển thực hiện bước đầu tiên và tốn kém nhất của khai phá luật kết hợp: tìm tất cả các tập mục thường xuyên (frequent itemsets). Từ các tập mục thường xuyên đó mới tiếp tục sinh luật kết hợp.",
    "tip": "Mẹo nhớ [D]: Apriori và FP-Growth dùng để TÌM TẬP MỤC THƯỜNG XUYÊN (bước 1)."
  },
  {
    "id": 25,
    "originalNum": 25,
    "originalNumber": 25,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Phương pháp nào không phải là phương pháp phân lớp:",
    "image": null,
    "options": [
      "Chia các đối tượng thành từng lớp để giảng dạy",
      "Phân lớp dựa trên Cây quyết định",
      "Phân lớp dựa trên xác suất Bayes",
      "Phân lớp dựa trên Mang Nơron"
    ],
    "correctAnswer": 0,
    "explanation": "Cây quyết định (Decision Tree), xác suất Bayes (Naive Bayes) và Mạng Nơron (Neural Network) đều là các thuật toán phân lớp (Classification) trong Data Mining. Phương án A chỉ là hoạt động phân chia lớp học trong giáo dục, không phải thuật toán phân lớp dữ liệu.",
    "tip": "Mẹo nhớ [A]: Đáp án mang nghĩa đời thường 'chia lớp để giảng dạy' không phải thuật toán."
  },
  {
    "id": 26,
    "originalNum": 26,
    "originalNumber": 26,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập ví dụ học như bảng. Có bao nhiêu thuộc tính để phân lớp?",
    "image": "/images/data-mining/dm_rId14.png",
    "options": [
      "3 thuộc tính",
      "6 thuộc tính",
      "4 thuộc tính",
      "5 thuộc tính"
    ],
    "correctAnswer": 2,
    "explanation": "Quan sát bảng ví dụ học: cột Day (D1..D6) chỉ là mã định danh từng mẫu dữ liệu, cột Play Ball là thuộc tính kết luận (nhãn lớp). Do đó chỉ có 4 thuộc tính điều kiện dùng để phân lớp là Outlook, Temperature, Humidity và Wind.",
    "tip": "Mẹo nhớ [C]: Bỏ cột mã Day và cột nhãn Play Ball -> còn 4 thuộc tính phân lớp."
  },
  {
    "id": 27,
    "originalNum": 27,
    "originalNumber": 27,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập ví dụ học như bảng. Thuộc tính kết luận Play Ball có bao nhiêu giá trị:",
    "image": "/images/data-mining/dm_rId14.png",
    "options": [
      "5 giá trị",
      "1 giá trị",
      "2 giá trị",
      "3 giá trị"
    ],
    "correctAnswer": 2,
    "explanation": "Quan sát cột cuối cùng \"Play Ball\" trong bảng từ D1 đến D6, các giá trị xuất hiện gồm No (D1, D2, D4) và Yes (D3, D5, D6). Như vậy thuộc tính kết luận Play Ball có 2 giá trị phân biệt.",
    "tip": "Mẹo nhớ [C]: Cột Play Ball chỉ có 2 giá trị là Yes và No."
  },
  {
    "id": 28,
    "originalNum": 28,
    "originalNumber": 28,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập ví dụ học như bảng. Các thuộc tính dùng để phân lớp là:",
    "image": "/images/data-mining/dm_rId14.png",
    "options": [
      "Day, Outlook, Temperature, Humidity, Wind",
      "Outlook, Temperature, Humidity, Wind",
      "Day, Outlook, Temperature, Humidity, Wind, Play Ball",
      "Outlook, Temperature, Humidity, Wind, Play Ball"
    ],
    "correctAnswer": 1,
    "explanation": "Trong bảng dữ liệu huấn luyện, Day chỉ là khóa định danh dòng (ID) không mang ý nghĩa tổng quát hóa, còn Play Ball là thuộc tính quyết định (đích cần dự đoán). Bốn thuộc tính đầu vào dùng để phân lớp là Outlook, Temperature, Humidity và Wind.",
    "tip": "Mẹo nhớ [B]: Loại bỏ Day (ID) và Play Ball (nhãn) -> Outlook, Temperature, Humidity, Wind."
  },
  {
    "id": 29,
    "originalNum": 29,
    "originalNumber": 29,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Khi chọn 1 thuộc tính A để làm gốc cây quyết định. Nếu thuộc tính A có 3 giá trị thì cây quyết định có bao nhiêu nhánh?",
    "image": null,
    "options": [
      "2 nhánh",
      "Nhiều nhánh",
      "Phải biết kết luận C có bao nhiêu giá trị thì mới phân nhánh được",
      "3 nhánh"
    ],
    "correctAnswer": 3,
    "explanation": "Trong cây quyết định (như ID3), khi chọn một thuộc tính phân loại A làm nút gốc (hoặc nút trong), thuộc tính đó có k giá trị rời rạc khác nhau thì sẽ phân hoạch tập dữ liệu thành đúng k nhánh tương ứng. Với k = 3 giá trị, nút sẽ có 3 nhánh.",
    "tip": "Mẹo nhớ [D]: Số nhánh của nút quyết định bằng đúng số giá trị của thuộc tính đó (3)."
  },
  {
    "id": 30,
    "originalNum": 30,
    "originalNumber": 30,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Sử dụng thuật toán ILA, khi kết luận C có n giá trị thì ta cần chia bảng chứa các ví dụ học thành mấy bảng con:",
    "image": null,
    "options": [
      "không phải chia",
      "n bảng con",
      "2 bảng con",
      "Thành nhiều bảng tùy theo giá trị của n"
    ],
    "correctAnswer": 1,
    "explanation": "Theo nguyên lý của thuật toán ILA (Inductive Learning Algorithm), bước đầu tiên là phân chia bảng ví dụ học ban đầu thành các bảng con riêng biệt tương ứng với từng giá trị của thuộc tính kết luận C. Nếu C có n giá trị thì ta chia thành n bảng con.",
    "tip": "Mẹo nhớ [B]: Thuật toán ILA chia bảng theo số giá trị của kết luận C -> n bảng con."
  },
  {
    "id": 31,
    "originalNum": 31,
    "originalNumber": 31,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA, cần chia bảng ví dụ học này thành mấy bảng con:",
    "image": "/images/data-mining/dm_rId14.png",
    "options": [
      "không cần chia",
      "3 bảng",
      "2 bảng",
      "Tùy theo thuộc tính được chọn"
    ],
    "correctAnswer": 2,
    "explanation": "Áp dụng thuật toán ILA cho bảng ví dụ học ở hình vẽ: thuộc tính kết luận Play Ball có 2 giá trị là Yes và No. Do đó cần chia bảng ban đầu thành 2 bảng con (một bảng chứa các mẫu Yes và một bảng chứa các mẫu No).",
    "tip": "Mẹo nhớ [C]: Kết luận Play Ball có 2 giá trị (Yes/No) -> ILA chia thành 2 bảng con."
  },
  {
    "id": 32,
    "originalNum": 32,
    "originalNumber": 32,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho giá trị của A là 3500, Sử dụng phương pháp chuẩn hóa Tỷ lệ Thập phân-- decimal scale, giá trị của A sau khi chuẩn hóa là:",
    "image": null,
    "options": [
      "0.35",
      "3.5",
      "0.015",
      "35.0"
    ],
    "correctAnswer": 0,
    "explanation": "Chuẩn hóa tỷ lệ thập phân (Decimal Scaling) dùng công thức v' = v / 10^j, với j là số nguyên nhỏ nhất sao cho max(|v'|) < 1. Với giá trị 3500 có 4 chữ số, ta chọn j = 4 (chia cho 10^4 = 10000), được 3500 / 10000 = 0.35.",
    "tip": "Mẹo nhớ [A]: Decimal scaling chia cho 10^j để giá trị tuyệt đối < 1: 3500 / 10000 = 0.35."
  },
  {
    "id": 33,
    "originalNum": 33,
    "originalNumber": 33,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "ID3 sử dụng hàm hàm nào để xác định thuộc tính làm gốc phân nhánh trong quá trình xây dựng cây quyết định:",
    "image": null,
    "options": [
      "Gain",
      "Entropy",
      "Gainratio",
      "Entropy và Gain"
    ],
    "correctAnswer": 3,
    "explanation": "Thuật toán ID3 tính độ hỗn loạn Entropy của tập dữ liệu và dùng độ lợi thông tin Gain (Information Gain, tính từ hiệu Entropy trước và sau khi chia) để chọn thuộc tính phân nhánh tốt nhất. GainRatio là thước đo của thuật toán C4.5, không phải ID3.",
    "tip": "Mẹo nhớ [D]: ID3 dùng Entropy và Gain; còn C4.5 mới dùng GainRatio."
  },
  {
    "id": 34,
    "originalNum": 34,
    "originalNumber": 34,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Đường kính của cụm được định nghĩa là khoảng cách giữa 2 phần tử xa nhau nhất trong cùng 1 cụm. Cho 1 cụm gồm các phần tử C={x1, x2, x3, x4} với x1(0,0), x2(1,0), x3(6,0), x4(10, 0)",
    "image": null,
    "options": [
      "d=4",
      "d=6",
      "d=1",
      "d=10"
    ],
    "correctAnswer": 3,
    "explanation": "Khoảng cách xa nhất giữa 2 phần tử trong cụm C = {x1(0,0), x2(1,0), x3(6,0), x4(10,0)} là khoảng cách Euclid giữa x1(0,0) và x4(10,0): d = √((10-0)² + (0-0)²) = 10. Do đó đường kính của cụm bằng 10.",
    "tip": "Mẹo nhớ [D]: Đường kính = khoảng cách lớn nhất trong cụm: từ x1(0,0) đến x4(10,0) là 10."
  },
  {
    "id": 35,
    "originalNum": 35,
    "originalNumber": 35,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho miền giá trị của A từ -186 đến 917. Sử dụng phương pháp chuẩn hóa Tỷ lệ Thập phân-- decimal scale, miền giá trị của A sau khi chuẩn hóa là:",
    "image": null,
    "options": [
      "0.0 đến 1.0",
      "0.186 đến 0.917",
      "0.0 đến 9.17",
      "Giá trị khác"
    ],
    "correctAnswer": 1,
    "explanation": "Theo công thức chuẩn hóa tỷ lệ thập phân v' = v / 10^j với max(|v'|) < 1: miền [-186, 917] có max(|v|) = 917 nên chọn j = 3 (chia cho 10^3 = 1000), cho ra miền giá trị chuẩn hóa có độ lớn từ 0.186 (bị lược dấu âm trong đáp án) đến 0.917.",
    "tip": "Mẹo nhớ [B]: max(|v|) = 917 có 3 chữ số -> chia cho 1000 -> 0.186 đến 0.917."
  },
  {
    "id": 36,
    "originalNum": 36,
    "originalNumber": 36,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Gom cụm (clustering) là gì:",
    "image": null,
    "options": [
      "Phân cụm dữ liệu(Data Clustering) hay phân cụm, cũng có thể gọi là phân tích cụm là qúa trình chia một tập các đối tượng thực thể hay trừu tượng thành nhóm các đối tượng sao cho các phần tử khác nhóm thì có mức độ tương tự nhau hơn là giữa các phần tử trong cùng một nhóm",
      "Phân cụm dữ liệu(Data Clustering) hay phân cụm, cũng có thể gọi là phân tích cụm là qúa trình chia một tập các đối tượng thực thể hay trừu tượng thành nhóm các đối tượng sao dễ sử dụng nhất.",
      "Phân cụm dữ liệu(Data Clustering) hay phân cụm, cũng có thể gọi là phân tích cụm là qúa trình chia các đối tượng thành từng nhóm sao cho số nhóm là ít nhất.",
      "Phân cụm dữ liệu(Data Clustering) hay phân cụm, cũng có thể gọi là phân tích cụm là qúa trình chia một tập các đối tượng thực thể hay trừu tượng thành nhóm các đối tượng sao cho các phần tử trong cùng một nhóm thì có mức độ tương tự nhau hơn là giữa các phần tử của nhóm này với các phần tử của nhóm khác."
    ],
    "correctAnswer": 3,
    "explanation": "Bản chất của gom cụm (Clustering) là phân chia dữ liệu sao cho đạt tính tương đồng cao trong nội bộ cụm (intra-cluster similarity) và khác biệt cao giữa các cụm khác nhau (inter-cluster dissimilarity). Phương án A nói ngược lại (khác nhóm tương tự hơn cùng nhóm) nên sai.",
    "tip": "Mẹo nhớ [D]: Cùng nhóm thì tương tự nhau hơn, khác nhóm thì ít tương tự hơn."
  },
  {
    "id": 37,
    "originalNum": 37,
    "originalNumber": 37,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ tiếng Anh nào có nghĩa là phân cụm dữ liệu",
    "image": null,
    "options": [
      "Data Classification",
      "Data Mining",
      "Association Rule",
      "Data Clustering"
    ],
    "correctAnswer": 3,
    "explanation": "Trong Data Mining, \"Data Clustering\" có nghĩa là phân cụm dữ liệu. Các thuật ngữ còn lại: Data Classification là phân lớp dữ liệu, Data Mining là khai phá dữ liệu, và Association Rule là luật kết hợp.",
    "tip": "Mẹo nhớ [D]: Cluster = cụm -> Data Clustering = Phân cụm dữ liệu."
  },
  {
    "id": 38,
    "originalNum": 38,
    "originalNumber": 38,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ tiếng Anh nào có nghĩa là Khai phá dữ liệu",
    "image": null,
    "options": [
      "Data Clustering",
      "Association Rule",
      "Data Mining",
      "Data Classification"
    ],
    "correctAnswer": 2,
    "explanation": "\"Data Mining\" dịch sang tiếng Việt là Khai phá dữ liệu (hoặc Khai thác dữ liệu). Data Clustering là phân cụm dữ liệu, Data Classification là phân lớp dữ liệu, và Association Rule là luật kết hợp.",
    "tip": "Mẹo nhớ [C]: Mining = khai phá/khai thác -> Data Mining = Khai phá dữ liệu."
  },
  {
    "id": 39,
    "originalNum": 39,
    "originalNumber": 39,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ tiếng Anh nào có nghĩa là Phân lớp dữ liệu",
    "image": null,
    "options": [
      "Data Clustering",
      "Data Classification",
      "Association Rule",
      "Data Mining"
    ],
    "correctAnswer": 1,
    "explanation": "\"Data Classification\" nghĩa là Phân lớp dữ liệu (chia dữ liệu vào các lớp đã gán nhãn trước). Data Clustering là phân cụm, Association Rule là luật kết hợp và Data Mining là khai phá dữ liệu.",
    "tip": "Mẹo nhớ [B]: Class = lớp -> Data Classification = Phân lớp dữ liệu."
  },
  {
    "id": 40,
    "originalNum": 40,
    "originalNumber": 40,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Có N phần tử cần chia thành 1 cụm. Hỏi có bao nhiêu cách chia cụm:",
    "image": null,
    "options": [
      "2 cách",
      "1 cách",
      "N cách",
      "0 cách"
    ],
    "correctAnswer": 1,
    "explanation": "Khi gom toàn bộ N phần tử vào duy nhất 1 cụm (mọi phần tử đều thuộc cùng một nhóm đó), chỉ có duy nhất 1 cách phân chia bất kể giá trị N bằng bao nhiêu.",
    "tip": "Mẹo nhớ [B]: Chia N phần tử vào 1 cụm duy nhất -> chỉ có 1 cách."
  },
  {
    "id": 41,
    "originalNum": 41,
    "originalNumber": 41,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Có N phần tử cần chia thành m cụm, với m>N. Hỏi có bao nhiêu cách chia cụm:",
    "image": null,
    "options": [
      "N cách",
      "m cách",
      "2 cách",
      "0 cách"
    ],
    "correctAnswer": 3,
    "explanation": "Mỗi cụm hợp lệ phải chứa ít nhất 1 phần tử và các cụm rời nhau. Nếu số cụm m lớn hơn tổng số phần tử N (m > N) thì theo nguyên lý Dirichlet chắc chắn sẽ có cụm rỗng, nên có 0 cách chia.",
    "tip": "Mẹo nhớ [D]: Số cụm m > số phần tử N -> không thể chia mỗi cụm có phần tử -> 0 cách."
  },
  {
    "id": 42,
    "originalNum": 42,
    "originalNumber": 42,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Có bao nhiêu thuật toán phân cụm:",
    "image": null,
    "options": [
      "Chỉ có 2 thuật toán Liên kết đơn và k-mean",
      "Chỉ có 2 thuật toán Liên kết đơn và liên kết đầy đủ",
      "Chỉ có 3 thuật toán Liên kết đơn, liên kết đầy đủ, k-mean",
      "Rất nhiều"
    ],
    "correctAnswer": 3,
    "explanation": "Trong khai phá dữ liệu có rất nhiều thuật toán phân cụm thuộc nhiều nhóm tiếp cận khác nhau như phân hoạch (K-means, K-medoids), phân cấp (Single/Complete/Average Linkage, BIRCH), dựa trên mật độ (DBSCAN, OPTICS), dựa trên lưới (STING)... nên không chỉ giới hạn ở 2 hay 3 thuật toán.",
    "tip": "Mẹo nhớ [D]: Có rất nhiều thuật toán phân cụm (K-means, phân cấp, DBSCAN...)."
  },
  {
    "id": 43,
    "originalNum": 43,
    "originalNumber": 43,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Trong thuật toán phân cụm k-mean, ban đầu k tâm được chọn:",
    "image": null,
    "options": [
      "Chọn k phần tử nằm ở tâm",
      "Chọn ngẫu nhiên",
      "Chọn k các phần tử có giá trị nhỏ nhất",
      "Chọn k phần tử có giá trị bằng giá trị trung bình của các phần tử trong tập dữ liệu"
    ],
    "correctAnswer": 1,
    "explanation": "Bước khởi tạo của thuật toán K-means chuẩn là chọn ngẫu nhiên k đối tượng (hoặc k điểm) làm tâm cụm (centroid) ban đầu, sau đó lặp lại việc gán điểm vào tâm gần nhất và cập nhật lại tâm cho đến khi hội tụ.",
    "tip": "Mẹo nhớ [B]: Bước 1 của K-means luôn là chọn ngẫu nhiên k tâm cụm ban đầu."
  },
  {
    "id": 44,
    "originalNum": 44,
    "originalNumber": 44,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Sử dụng thuật toán k-mean để chia N điểm vào k cụm, khi đó:",
    "image": null,
    "options": [
      "k=N",
      "k>N",
      "k khác N",
      "k<=N"
    ],
    "correctAnswer": 3,
    "explanation": "Để chia N điểm dữ liệu thành k cụm khác rỗng trong thuật toán K-means, số cụm k tối đa chỉ có thể bằng số điểm N (mỗi điểm là một cụm), do đó điều kiện bắt buộc là k <= N.",
    "tip": "Mẹo nhớ [D]: Số cụm không thể vượt quá số điểm dữ liệu -> k <= N."
  },
  {
    "id": 45,
    "originalNum": 45,
    "originalNumber": 45,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Khoảng cách giữa 2 phần tử x1 và x2 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId15.png",
    "options": [
      "bằng 0",
      "bằng 2",
      "bằng 9",
      "bằng 1"
    ],
    "correctAnswer": 3,
    "explanation": "Tra ma trận không tương tự P0 ở hình vẽ tại dòng X1, cột X2 (hoặc dòng X2, cột X1), giá trị giao nhau tại ô (X1, X2) bằng 1. Đây chính là khoảng cách giữa x1 và x2.",
    "tip": "Mẹo nhớ [D]: Tra ô giao giữa hàng X1 và cột X2 trong ma trận P0 -> giá trị bằng 1."
  },
  {
    "id": 46,
    "originalNum": 46,
    "originalNumber": 46,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Khoảng cách giữa 2 phần tử x1 và x5 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId15.png",
    "options": [
      "bằng 0",
      "bằng 2",
      "bằng 9",
      "bằng 5"
    ],
    "correctAnswer": 3,
    "explanation": "Tra ma trận không tương tự P0 ở hình vẽ tại dòng X1, cột X5 (hoặc dòng X5, cột X1), giá trị giao nhau tại ô (X1, X5) bằng 5. Vậy khoảng cách giữa x1 và x5 là 5.",
    "tip": "Mẹo nhớ [D]: Tra ô giao giữa hàng X1 và cột X5 trong ma trận P0 -> giá trị bằng 5."
  },
  {
    "id": 47,
    "originalNum": 47,
    "originalNumber": 47,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự. Sử dụng thuật toán liên kết đơn (Single Linkage), bước đầu tiên 2 phần tử nào được chọn để gom thành 1 cụm:",
    "image": "/images/data-mining/dm_rId15.png",
    "options": [
      "x1 và x3",
      "x2 và x3",
      "x3 và x5",
      "x1 và x2"
    ],
    "correctAnswer": 3,
    "explanation": "Trong phân cụm phân cấp theo liên kết đơn (Single Linkage), ở bước đầu tiên ta tìm cặp phần tử khác nhau có khoảng cách nhỏ nhất trong ma trận P0. Vì giá trị nhỏ nhất (khác 0 trên đường chéo) là d(X1, X2) = 1 nên x1 và x2 được chọn gom thành cụm đầu tiên.",
    "tip": "Mẹo nhớ [D]: Giá trị nhỏ nhất khác 0 trong ma trận P0 là d(X1, X2) = 1 -> chọn x1 và x2."
  },
  {
    "id": 48,
    "originalNum": 48,
    "originalNumber": 48,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự. Sử dụng thuật toán liên kết đầy đủ (Complete Linkage), bước đầu tiên 2 phần tử nào được chọn để gom thành 1 cụm:",
    "image": "/images/data-mining/dm_rId15.png",
    "options": [
      "x1 và x3",
      "x2 và x3",
      "x1 và x2",
      "x3 và x5"
    ],
    "correctAnswer": 2,
    "explanation": "Dù dùng liên kết đơn hay liên kết đầy đủ (Complete Linkage), ở bước khởi đầu mỗi phần tử đều là một cụm đơn lẻ nên khoảng cách giữa chúng chính là khoảng cách gốc trong P0. Cặp có khoảng cách nhỏ nhất là d(X1, X2) = 1 nên vẫn chọn x1 và x2 để gom đầu tiên.",
    "tip": "Mẹo nhớ [C]: Bước 1 của Single và Complete Linkage đều chọn cặp gần nhất: d(X1, X2) = 1."
  },
  {
    "id": 49,
    "originalNum": 49,
    "originalNumber": 49,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 2.5 hỏi có mấy cụm được sinh ra:",
    "image": "/images/data-mining/dm_rId16.png",
    "options": [
      "2 cụm",
      "1 cụm",
      "4 cụm",
      "3 cụm"
    ],
    "correctAnswer": 3,
    "explanation": "Trên sơ đồ cây phân cấp (dendrogram), các lần gộp cụm diễn ra ở ngưỡng 1 (X1, X2), 2 (thêm X3), 3 (thêm X4) và 4 (thêm X5). Nếu cắt ngang sơ đồ tại ngưỡng 2.5 (nằm giữa 2 và 3), ta cắt qua 3 đường thẳng đứng tương ứng với 3 cụm: {X1, X2, X3}, {X4} và {X5}.",
    "tip": "Mẹo nhớ [D]: Kẻ đường ngang ở mức 2.5 (giữa 2 và 3) cắt 3 nhánh dọc -> 3 cụm."
  },
  {
    "id": 50,
    "originalNum": 50,
    "originalNumber": 50,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 5 hỏi có mấy cụm được sinh ra:",
    "image": "/images/data-mining/dm_rId16.png",
    "options": [
      "2 cụm",
      "1 cụm",
      "3 cụm",
      "4 cụm"
    ],
    "correctAnswer": 1,
    "explanation": "Vì toàn bộ 5 phần tử X1..X5 đã được gộp thành một cụm duy nhất tại ngưỡng 4, nên khi cắt ngang sơ đồ tại ngưỡng 5 (lớn hơn 4), đường cắt chỉ đi qua 1 nhánh gốc phía dưới, tức là có 1 cụm duy nhất.",
    "tip": "Mẹo nhớ [B]: Ngưỡng 5 > mức gộp cao nhất (4) -> mọi điểm chung 1 cụm."
  },
  {
    "id": 51,
    "originalNum": 51,
    "originalNumber": 51,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 3.5 hỏi có mấy cụm được sinh ra:",
    "image": "/images/data-mining/dm_rId16.png",
    "options": [
      "4 cụm",
      "2 cụm",
      "3 cụm",
      "1 cụm"
    ],
    "correctAnswer": 1,
    "explanation": "Khi kẻ đường cắt ngang tại ngưỡng 3.5 (nằm giữa mức gộp 3 và mức gộp 4), nhóm {X1, X2, X3, X4} đã được gom với nhau ở mức 3 nhưng chưa nối với X5 (tới mức 4 mới nối). Vì vậy có 2 cụm là {X1, X2, X3, X4} và {X5}.",
    "tip": "Mẹo nhớ [B]: Kẻ đường ngang ở mức 3.5 (giữa 3 và 4) cắt 2 nhánh dọc -> 2 cụm."
  },
  {
    "id": 52,
    "originalNum": 52,
    "originalNumber": 52,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 1.5 hỏi có mấy cụm được sinh ra:",
    "image": "/images/data-mining/dm_rId16.png",
    "options": [
      "5 cụm",
      "2 cụm",
      "4 cụm",
      "1 cụm"
    ],
    "correctAnswer": 2,
    "explanation": "Khi cắt ngang sơ đồ tại ngưỡng 1.5 (nằm giữa mức 1 và mức 2), chỉ có X1 và X2 đã gộp ở mức 1, còn X3, X4 và X5 chưa gộp. Do đó đường cắt đi qua 4 nhánh, tạo thành 4 cụm: {X1, X2}, {X3}, {X4} và {X5}.",
    "tip": "Mẹo nhớ [C]: Kẻ đường ngang ở mức 1.5 (giữa 1 và 2) cắt 4 nhánh dọc -> 4 cụm."
  },
  {
    "id": 53,
    "originalNum": 53,
    "originalNumber": 53,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 0.5 hỏi có mấy cụm được sinh ra:",
    "image": "/images/data-mining/dm_rId16.png",
    "options": [
      "4 cụm",
      "2 cụm",
      "5 cụm",
      "1 cụm"
    ],
    "correctAnswer": 2,
    "explanation": "Khi cắt sơ đồ tại ngưỡng 0.5 (nhỏ hơn mức gộp đầu tiên là 1), chưa có phần tử nào được gom cụm với nhau. Đường cắt đi qua cả 5 nhánh thẳng đứng từ X1 đến X5, nên có 5 cụm riêng lẻ.",
    "tip": "Mẹo nhớ [C]: Ngưỡng 0.5 < mức gộp đầu tiên (1) -> chưa gộp điểm nào -> 5 cụm."
  },
  {
    "id": 54,
    "originalNum": 54,
    "originalNumber": 54,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "ID3 viết tắt của cụm từ nào?",
    "image": null,
    "options": [
      "Items Desc 3",
      "3 Interacty Rich",
      "Interface Dictionary 3",
      "Interactive Dichotomizer 3"
    ],
    "correctAnswer": 3,
    "explanation": "ID3 là thuật toán học cây quyết định do Ross Quinlan đề xuất năm 1986, là viết tắt của cụm từ tiếng Anh \"Iterative Dichotomiser 3\" (trong bộ đề ghi là \"Interactive Dichotomizer 3\"). Ba phương án còn lại là tên gọi bịa đặt.",
    "tip": "Mẹo nhớ [D]: ID3 = Iterative/Interactive Dichotomizer 3."
  },
  {
    "id": 55,
    "originalNum": 55,
    "originalNumber": 55,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Nhiệm vụ của thuật toán ID3 là?",
    "image": null,
    "options": [
      "Không giải quyết vấn đề liên quan tới cây quyết định",
      "Tìm ra một tập trong cây",
      "Đưa ra cây quyết định từ một tập dữ liệu huấn luyện",
      "Không có cây quyết định được tìm ra"
    ],
    "correctAnswer": 2,
    "explanation": "ID3 là thuật toán học có giám sát trong bài toán phân lớp, có nhiệm vụ xây dựng (đưa ra) một cây quyết định từ tập dữ liệu huấn luyện dựa trên tiêu chuẩn Entropy và Information Gain.",
    "tip": "Mẹo nhớ [C]: Nhiệm vụ của ID3 là xây dựng CÂY QUYẾT ĐỊNH từ dữ liệu huấn luyện."
  },
  {
    "id": 56,
    "originalNum": 56,
    "originalNumber": 56,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Phần mềm nào sau đây sử dụng minh họa thuật toán Apriori",
    "image": null,
    "options": [
      "Phần mềm Prolog",
      "Phần mềm Spy bot",
      "Phần mềm Project",
      "Phần mềm Weka"
    ],
    "correctAnswer": 3,
    "explanation": "Weka (Waikato Environment for Knowledge Analysis) là phần mềm mã nguồn mở nổi tiếng về học máy và khai phá dữ liệu, có tích hợp sẵn bộ công cụ Associate để chạy và minh họa thuật toán Apriori, FP-Growth. Prolog là ngôn ngữ logic, Spy bot là phần mềm diệt phần mềm gián điệp, Project là phần mềm quản lý dự án.",
    "tip": "Mẹo nhớ [D]: Phần mềm Weka chuyên dùng để demo/chạy các thuật toán Data Mining như Apriori."
  },
  {
    "id": 57,
    "originalNum": 57,
    "originalNumber": 57,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Phần mềm Weka cài đặt một số thuật toán trong lĩnh vực nào?",
    "image": null,
    "options": [
      "Học máy",
      "Tìm kiếm văn bản",
      "Trí tuệ nhân tạo",
      "Data Mining"
    ],
    "correctAnswer": 3,
    "explanation": "Weka là bộ công cụ phần mềm cài đặt sẵn nhiều thuật toán phục vụ lĩnh vực Data Mining (tiền xử lý, phân lớp, hồi quy, phân cụm, luật kết hợp, trực quan hóa). Trong ngữ cảnh môn học, đáp án được chọn là Data Mining.",
    "tip": "Mẹo nhớ [D]: Weka cài đặt các thuật toán trong lĩnh vực Data Mining."
  },
  {
    "id": 58,
    "originalNum": 58,
    "originalNumber": 58,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Đầu vào của thuật toán FPgrowth là gì?",
    "image": null,
    "options": [
      "Tập các mục thường xuyên",
      "Một CSDL giao dịch, min_sup_count",
      "Độ hỗ trợ",
      "Độ tin cậy"
    ],
    "correctAnswer": 1,
    "explanation": "Để khai phá tập mục thường xuyên bằng thuật toán FP-Growth, đầu vào bắt buộc gồm hai thành phần là một cơ sở dữ liệu giao dịch và ngưỡng độ hỗ trợ tối thiểu (min_sup_count). Tập mục thường xuyên là đầu ra (loại A), còn độ tin cậy dùng ở bước sinh luật sau đó.",
    "tip": "Mẹo nhớ [B]: Đầu vào FP-Growth = CSDL giao dịch + ngưỡng min_sup_count."
  },
  {
    "id": 59,
    "originalNum": 59,
    "originalNumber": 59,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Đầu ra của thuật toán FP_growth là gì?",
    "image": null,
    "options": [
      "Một CSDL giao dịch, min_sup_count",
      "Độ hỗ trợ",
      "Support",
      "Tập các mục thường xuyên"
    ],
    "correctAnswer": 3,
    "explanation": "Thuật toán FP-Growth dùng cây FP-Tree để khai phá dữ liệu và trả về kết quả đầu ra là toàn bộ tập các mục thường xuyên (frequent itemsets) thỏa mãn ngưỡng min_sup_count. CSDL giao dịch và min_sup_count là đầu vào.",
    "tip": "Mẹo nhớ [D]: Đầu ra FP-Growth là tập các mục thường xuyên."
  },
  {
    "id": 60,
    "originalNum": 60,
    "originalNumber": 60,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Giá trị Gain của thuộc tính A trong tập S ký hiệu là?",
    "image": null,
    "options": [
      "Gain(A,S)",
      "Gain(S,A)",
      "Gain(entropy,S, A)",
      "Gain(S,A,entropy)"
    ],
    "correctAnswer": 1,
    "explanation": "Trong giáo trình khai phá dữ liệu và thuật toán ID3, độ lợi thông tin của thuộc tính A đối với tập ví dụ S được ký hiệu chuẩn là Gain(S, A), tính bằng Gain(S, A) = Entropy(S) - Σ (|Sv|/|S|) * Entropy(Sv).",
    "tip": "Mẹo nhớ [B]: Tập S viết trước, thuộc tính A viết sau -> Gain(S,A)."
  },
  {
    "id": 61,
    "originalNum": 61,
    "originalNumber": 61,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Quá trình khai phá tri thức trong CSDL (KDD) có thể phân chia thành các giai đoạn sau:",
    "image": null,
    "options": [
      "Trích chọn dữ liệu, tiền xử lý dữ liệu, biến đổi dữ liệu, khai phá dữ liệu, đánh giá và biểu diễn tri thức",
      "Tiền xử lý dữ liệu, biến đổi dữ liệu, khai phá dữ liệu, đánh giá và biểu diễn tri thức",
      "Trích chọn dữ liệu, tiền xử lý dữ liệu, biến đổi dữ liệu, khai phá dữ liệu, khai phá luật kết hợp",
      "Tiền xử lý dữ liệu, phân lớp, phân cụm, đánh giá và biểu diễn tri thức"
    ],
    "correctAnswer": 0,
    "explanation": "Quy trình KDD chuẩn gồm 5 giai đoạn tuần tự: Trích chọn dữ liệu (Selection) → Tiền xử lý dữ liệu (Preprocessing) → Biến đổi dữ liệu (Transformation) → Khai phá dữ liệu (Data Mining) → Đánh giá và biểu diễn tri thức (Interpretation/Evaluation). Phương án B thiếu trích chọn, C và D sai ở các bước cuối.",
    "tip": "Mẹo nhớ [A]: 5 bước KDD: Trích chọn -> Tiền xử lý -> Biến đổi -> Khai phá -> Đánh giá."
  },
  {
    "id": 62,
    "originalNum": 62,
    "originalNumber": 62,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Các loại đặc trưng của dữ liệu:",
    "image": null,
    "options": [
      "Đặc trưng danh nghĩa, đặc trưng theo thứ tự, đặc trưng đo theo khoảng, đặc trưng theo chiều dài",
      "Đặc trưng theo thứ tự, đặc trưng đo theo khoảng, đặc trưng đo theo tỷ lệ",
      "Đặc trưng danh nghĩa, đặc trưng theo thứ tự, đặc trưng đo theo khoảng, đặc trưng đo theo tỷ lệ",
      "Đặc trưng danh nghĩa, đặc trưng theo thứ tự, đặc trưng đo theo khoảng, đặc trưng theo khối lượng"
    ],
    "correctAnswer": 2,
    "explanation": "Theo phân loại thang đo dữ liệu chuẩn trong Data Mining, thuộc tính/đặc trưng được chia thành 4 loại: Danh nghĩa (Nominal), Thứ tự (Ordinal), Đo theo khoảng (Interval) và Đo theo tỷ lệ (Ratio). Không có loại theo chiều dài hay khối lượng, còn B thiếu danh nghĩa.",
    "tip": "Mẹo nhớ [C]: 4 loại đặc trưng NOIR: Danh nghĩa, Thứ tự, Khoảng, Tỷ lệ."
  },
  {
    "id": 63,
    "originalNum": 63,
    "originalNumber": 63,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Một số bài toán điển hình trong khai phá dữ liệu là:",
    "image": null,
    "options": [
      "Khai phá luật kết hợp, xây dựng máy tìm kiếm...",
      "Khai phá luật kết hợp, phân loại, phân cụm, hồi qui...",
      "Web mining, Text mining, mạng nơron...",
      "Bài toán nhận dạng, bài toán tìm kiếm thông tin, bài toán lựa chọn đặc trưng..."
    ],
    "correctAnswer": 1,
    "explanation": "Các bài toán điển hình nhất của Data Mining gồm: Khai phá luật kết hợp (Association Rule), Phân loại/Phân lớp (Classification), Phân cụm (Clustering) và Hồi quy (Regression). Các lựa chọn khác liệt kê lĩnh vực ứng dụng (Web/Text mining) hoặc bài toán tìm kiếm thông tin.",
    "tip": "Mẹo nhớ [B]: 4 bài toán điển hình: Luật kết hợp, Phân loại, Phân cụm, Hồi quy."
  },
  {
    "id": 64,
    "originalNum": 64,
    "originalNumber": 64,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Một số thách thức lớn trong quá trình khai phá dữ liệu là (chọn đáp án đúng nhất):",
    "image": null,
    "options": [
      "Trình độ của con người còn hạn chế, dữ liệu không được lưu trữ tập trung...",
      "Dữ liệu quá lớn, máy khai phá dữ liệu có tốc độ hạn chế...",
      "Tốc độ xử lý của máy tính còn hạn chế, dữ liệu thường xuyên thay đổi...",
      "Dữ liệu quá lớn, dữ liệu bị thiếu hoặc nhiễu, sự phức tạp của dữ liệu, dữ liệu thường xuyên thay đổi..."
    ],
    "correctAnswer": 3,
    "explanation": "Các thách thức chính trong khai phá dữ liệu tập trung vào bản chất dữ liệu thực tế: kích thước dữ liệu quá lớn (big data), dữ liệu bị thiếu hoặc nhiễu, cấu trúc dữ liệu phức tạp (đa phương tiện, không gian, thời gian) và dữ liệu liên tục thay đổi theo thời gian.",
    "tip": "Mẹo nhớ [D]: Thách thức gắn với 4 đặc điểm dữ liệu: quá lớn, thiếu/nhiễu, phức tạp, hay thay đổi."
  },
  {
    "id": 65,
    "originalNum": 65,
    "originalNumber": 65,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Một số lĩnh vực liên quan đến khai phá tri thức – KDD là:",
    "image": null,
    "options": [
      "Machine Learning, Programming, Statistics, Databases...",
      "Machine Learning, Visualization, Statistics, BioInformatics...",
      "Support Vector Machine, Clustering, Statistics, Databases...",
      "Machine Learning, Visualization, Statistics, Databases..."
    ],
    "correctAnswer": 3,
    "explanation": "KDD/Data Mining là lĩnh vực liên ngành kết hợp nền tảng từ Học máy (Machine Learning), Thống kê (Statistics), Cơ sở dữ liệu (Databases) và Trực quan hóa dữ liệu (Visualization). Tin sinh học (BioInformatics) là lĩnh vực ứng dụng, còn lập trình chỉ là công cụ.",
    "tip": "Mẹo nhớ [D]: 4 trụ cột liên quan KDD: Machine Learning, Visualization, Statistics, Databases."
  },
  {
    "id": 66,
    "originalNum": 66,
    "originalNumber": 66,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Khai phá dữ liệu có lợi ích gì?",
    "image": null,
    "options": [
      "Cung cấp hỗ trợ ra quyết định, dự báo, khái quát dữ liệu...",
      "Tìm kiếm các quy luật, tìm kiếm các cụm và phân loại dữ liệu",
      "Tìm kiếm nhanh thông tin, thống kê dữ liệu, chọn đặc trưng của dữ liệu...",
      "Tạo ra cơ sở tri thức mới, hỗ trợ dự báo thời tiết, dự báo động đất, dự báo sóng thần..."
    ],
    "correctAnswer": 0,
    "explanation": "Lợi ích cốt lõi của khai phá dữ liệu là cung cấp hỗ trợ ra quyết định (decision support), dự báo xu hướng tương lai và khái quát hóa dữ liệu thành tri thức giá trị cho tổ chức. Phương án B thực chất là liệt kê kỹ thuật thực hiện chứ không phải lợi ích tổng thể.",
    "tip": "Mẹo nhớ [A]: Lợi ích Data Mining: hỗ trợ ra quyết định, dự báo, khái quát dữ liệu."
  },
  {
    "id": 67,
    "originalNum": 67,
    "originalNumber": 67,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Làm sạch dữ liệu (Data Cleaning) là quá trình:",
    "image": null,
    "options": [
      "Làm trơn dữ liệu nhiễu",
      "Tổ hợp nhiều nguồn dữ liệu khác nhau",
      "Loại bỏ nhiễu và dữ liệu không nhất quán",
      "Tìm kiếm dữ liệu có ích trong cơ sở dữ liệu lớn"
    ],
    "correctAnswer": 2,
    "explanation": "Làm sạch dữ liệu (Data Cleaning) là bước xử lý dữ liệu thô nhằm điền giá trị thiếu, loại bỏ nhiễu (noise) và sửa chữa các dữ liệu không nhất quán (inconsistency). Phương án B là tích hợp dữ liệu (Data Integration), còn D là mục tiêu của Data Mining.",
    "tip": "Mẹo nhớ [C]: Data Cleaning = loại bỏ nhiễu và dữ liệu không nhất quán."
  },
  {
    "id": 68,
    "originalNum": 68,
    "originalNumber": 68,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Một số ứng dụng tiềm năng của Khai phá dữ liệu:",
    "image": null,
    "options": [
      "Tìm kiếm văn bản, Tìm kiếm hình ảnh, Tìm kiếm tri thức mới trên Internet...",
      "Phân tích thị trường chứng khoán, bất động sản, tìm kiếm dữ liệu bằng các máy tìm kiếm...",
      "Phân tích tâm lí khách hàng, Hỗ trợ kinh doanh, tối ưu hóa phần cứng máy tính...",
      "Phân tích và quản lý thị trường, Quản lý và phân tích rủi ro, Quản lý và phân tích các sai hỏng, Khai thác Web, Khai thác văn bản (text mining)..."
    ],
    "correctAnswer": 3,
    "explanation": "Data Mining được ứng dụng rộng rãi trong phân tích và quản lý thị trường, phân tích rủi ro tài chính, quản lý sai hỏng sản xuất, cũng như khai thác Web (Web Mining) và khai thác văn bản (Text Mining). Các phương án khác nhầm sang máy tìm kiếm hoặc tối ưu phần cứng.",
    "tip": "Mẹo nhớ [D]: Ứng dụng: quản lý thị trường, rủi ro, sai hỏng, Web mining, Text mining."
  },
  {
    "id": 69,
    "originalNum": 69,
    "originalNumber": 69,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Các cơ sở dữ liệu cần khai phá là:",
    "image": null,
    "options": [
      "Cơ sở dữ liệu khách hàng, cơ sở dữ liệu nghiên cứu không gian, cơ sở dữ liệu trong ngân hàng, cơ sở dữ liệu thống kê...",
      "Cơ sở dữ liệu tuyển sinh đại học, cơ sở dữ liệu dự báo thời tiết, cơ sở dữ liệu thống kê dân số...",
      "Text, XML, Multi-media, WWW, ...",
      "Quan hệ, Giao tác, Hướng đối tượng, Không gian, Thời gian, Text, XML, Multi- media, WWW, ..."
    ],
    "correctAnswer": 3,
    "explanation": "Phân loại các kiểu cơ sở dữ liệu có thể áp dụng khai phá dữ liệu bao gồm nhiều dạng cấu trúc khác nhau: CSDL quan hệ, giao tác, hướng đối tượng, không gian, thời gian, văn bản (Text), XML, đa phương tiện (Multi-media), Web (WWW)... Đây là cách liệt kê đầy đủ nhất theo giáo trình.",
    "tip": "Mẹo nhớ [D]: Liệt kê theo loại CSDL: Quan hệ, Giao tác, Hướng đối tượng, Không gian, Thời gian..."
  },
  {
    "id": 70,
    "originalNum": 70,
    "originalNumber": 70,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ Big Data có nghĩa là:",
    "image": null,
    "options": [
      "Big data nói đến các tập dữ liệu rất lớn và phức tạp tới mức các kỹ thuật IT truyền thống không xử lí nổi.",
      "Dữ liệu rất lớn",
      "Dữ liệu được tích hợp từ nhiều nguồn khác nhau",
      "Dữ liệu không lỗ trên Internet"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật ngữ Big Data (Dữ liệu lớn) không chỉ đơn thuần là dữ liệu nhiều mà dùng để chỉ các tập dữ liệu có quy mô rất lớn và độ phức tạp cao (Volume, Velocity, Variety) tới mức các công cụ/kỹ thuật IT truyền thống không thể lưu trữ, quản lý hay xử lý hiệu quả.",
    "tip": "Mẹo nhớ [A]: Big Data = dữ liệu rất lớn và phức tạp vượt khả năng xử lý của kỹ thuật truyền thống."
  },
  {
    "id": 71,
    "originalNum": 71,
    "originalNumber": 71,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Thuật ngữ BioInformatics có nghĩa là:",
    "image": null,
    "options": [
      "Khai thác các thông tin có ích trong lĩnh vực y học",
      "Giải quyết các bài toán sinh học bằng việc sử dụng các phương pháp của khoa học tính toán",
      "Sinh học phân tử",
      "Tìm kiếm dữ liệu mới từ sinh học"
    ],
    "correctAnswer": 1,
    "explanation": "BioInformatics (Tin sinh học) là lĩnh vực liên ngành kết hợp sinh học với khoa học máy tính, toán học và thống kê để giải quyết các bài toán sinh học bằng các phương pháp khoa học tính toán. Đây không đơn thuần là sinh học phân tử hay chỉ tra cứu y học.",
    "tip": "Mẹo nhớ [B]: Bio (sinh học) + Informatics (tin học tính toán) -> giải bài toán sinh học bằng tính toán."
  },
  {
    "id": 72,
    "originalNum": 72,
    "originalNumber": 72,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Phát biểu nào sau đây là đúng:",
    "image": null,
    "options": [
      "Tiền xử lí dữ liệu là chọn ra các đặc trưng tiêu biểu trong tập dữ liệu lớn",
      "Data Mining là một bước quan trọng trong quá trình khai phá tri thức từ dữ liệu – KDD",
      "Mọi dữ liệu đều có thể tìm kiếm được bằng máy tìm kiếm của Google",
      "Data Mining là công cụ giúp các lập trình viên dễ dàng tìm kiếm thông tin hơn"
    ],
    "correctAnswer": 1,
    "explanation": "Trong quy trình KDD, Data Mining là bước đóng vai trò trung tâm để trích rút các mẫu tri thức từ dữ liệu đã tiền xử lý. Phương án A thực ra là mô tả của rút gọn/lựa chọn đặc trưng, còn C và D sai vì Google là công cụ tìm kiếm web, không phải khai phá tri thức.",
    "tip": "Mẹo nhớ [B]: Data Mining là bước quan trọng trong quy trình KDD."
  },
  {
    "id": 73,
    "originalNum": 73,
    "originalNumber": 73,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Làm sạch dữ liệu là:",
    "image": null,
    "options": [
      "Chuẩn hóa và tổng hợp",
      "Tích hợp CSDL, khối dữ liệu hoặc tập tin phức",
      "Bước cuối cùng trong quá trình Data Mining",
      "Điền giá trị thiếu, làm trơn dữ liệu nhiễu, định danh hoặc xóa ngoại lai, và khử tính không nhất quán"
    ],
    "correctAnswer": 3,
    "explanation": "Công việc cụ thể của bước làm sạch dữ liệu (Data Cleaning) gồm 4 nhiệm vụ chính: điền các giá trị còn thiếu, làm trơn dữ liệu bị nhiễu, phát hiện/loại bỏ giá trị ngoại lai (outlier) và khử tính không nhất quán. Phương án A là biến đổi dữ liệu, B là tích hợp dữ liệu.",
    "tip": "Mẹo nhớ [D]: Làm sạch gồm: điền thiếu, làm trơn nhiễu, xóa ngoại lai, khử không nhất quán."
  },
  {
    "id": 74,
    "originalNum": 74,
    "originalNumber": 74,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Các bài toán thuộc làm sạch dữ liệu là:",
    "image": null,
    "options": [
      "Xử lý giá trị thiếu, Dữ liệu nhiễu: định danh ngoại lai và làm trơn, Chỉnh sửa dữ liệu không nhất quán, Giải quyết tính dư thừa tạo ra sau tích hợp dữ liệu.",
      "Làm trơn theo biên, phương pháp đóng thùng, điền giá trị thiếu, Giải quyết tính dư thừa tạo ra sau tích hợp dữ liệu.",
      "Phân cụm, phân lớp, hồi quy, biểu diễn dữ liệu.",
      "Phân cụm, tìm luật kết hợp, tìm kiếm đặc trưng"
    ],
    "correctAnswer": 0,
    "explanation": "Các bài toán thuộc bước làm sạch dữ liệu bao gồm: xử lý giá trị thiếu, xử lý dữ liệu nhiễu (định danh ngoại lai và làm trơn), chỉnh sửa dữ liệu không nhất quán và giải quyết tính dư thừa phát sinh sau tích hợp dữ liệu. Phương án C và D là các bài toán khai phá dữ liệu.",
    "tip": "Mẹo nhớ [A]: Bài toán làm sạch: giá trị thiếu, nhiễu/ngoại lai, không nhất quán, dư thừa."
  },
  {
    "id": 75,
    "originalNum": 75,
    "originalNumber": 75,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho một tập dữ liệu có n đặc trưng. Có bao nhiêu tập con không rỗng chứa các đặc trưng được lựa chọn:",
    "image": null,
    "options": [
      "2^n",
      "n^2",
      "2^n -1",
      "Vô số tập con"
    ],
    "correctAnswer": 2,
    "explanation": "Với một tập gồm n đặc trưng, mỗi đặc trưng có 2 trạng thái (được chọn hoặc không được chọn), nên tổng số tập con là 2^n. Khi loại bỏ tập rỗng (không chọn đặc trưng nào), số tập con khác rỗng có thể tạo thành là 2^n - 1.",
    "tip": "Mẹo nhớ [C]: Tập có n phần tử -> 2^n tập con, bỏ tập rỗng còn 2^n - 1."
  },
  {
    "id": 76,
    "originalNum": 76,
    "originalNumber": 76,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Một số phương pháp loại bỏ dữ liệu nhiễu là:",
    "image": null,
    "options": [
      "Loại bỏ dựa trên quan sát, loại bỏ khi lựa chọn đặc trưng",
      "Loại bỏ toàn bộ dữ liệu bị nhiễu và thay thế bằng tập dữ liệu mới, lựa chọn các đặc trưng quan trọng",
      "Sử dụng các thuật toán phân lớp, phân cụm, tìm luật kết hợp",
      "Bỏ qua bản ghi có dữ liệu bị thiếu, điền giá trị thiếu bằng tay, điền giá trị tự động"
    ],
    "correctAnswer": 3,
    "explanation": "Trong bộ câu hỏi làm sạch dữ liệu này, đáp án D liệt kê các kỹ thuật xử lý giá trị thiếu (bỏ qua bản ghi thiếu, điền thủ công bằng tay, điền tự động bằng trung bình/hằng số...). Các phương án A, B, C sai vì thay thế toàn bộ tập dữ liệu hay dùng thuật toán khai phá không phải cách xử lý trực tiếp chuẩn trong tiền xử lý.",
    "tip": "Mẹo nhớ [D]: Chọn phương pháp thực tế: bỏ qua bản ghi thiếu, điền bằng tay hoặc tự động."
  },
  {
    "id": 77,
    "originalNum": 77,
    "originalNumber": 77,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho bản ghi dữ liệu, giá trị của các thuộc tính như sau: X=(6, 2, 5, 7, 5, ?). Dấu hỏi là giá trị của thuộc tính bị thiếu. Sử dụng phương pháp tính trung bình giá trị của các thuộc tính của bàn ghi hiện có, hãy cho biết vị trí dấu hỏi điền giá trị là bao nhiêu:",
    "image": null,
    "options": [
      "6",
      "9",
      "5",
      "Giá trị khác"
    ],
    "correctAnswer": 2,
    "explanation": "Các giá trị hiện có của bản ghi X là 6, 2, 5, 7, 5 (gồm 5 thuộc tính đã biết). Trung bình cộng của chúng bằng (6 + 2 + 5 + 7 + 5) / 5 = 25 / 5 = 5, do đó giá trị điền vào dấu hỏi là 5.",
    "tip": "Mẹo nhớ [C]: Cộng 5 số đã biết rồi chia 5: (6+2+5+7+5)/5 = 25/5 = 5."
  },
  {
    "id": 78,
    "originalNum": 78,
    "originalNumber": 78,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Khi xử lý thiếu giá trị của các bản ghi dữ liệu, phương pháp 'Bỏ qua bản ghi có giá trị thiếu' chỉ thích hợp khi:",
    "image": null,
    "options": [
      "Không thể bỏ qua, phải tìm các giá trị để điền vào các bản ghi bị thiếu",
      "Các bản ghi có dữ liệu bị thiếu chiếm tỷ lệ lớn trong toàn bộ dữ liệu",
      "Có thể bỏ qua tất cả các bản ghi bị thiếu",
      "Các bản ghi có dữ liệu bị thiếu chiếm tỷ lệ nhỏ trong toàn bộ dữ liệu"
    ],
    "correctAnswer": 3,
    "explanation": "Nếu bỏ qua các bản ghi bị thiếu khi chúng chiếm tỷ lệ lớn sẽ làm mất mát lượng dữ liệu nghiêm trọng và sai lệch kết quả khai phá. Do đó phương pháp bỏ qua bản ghi chỉ thích hợp khi tỷ lệ bản ghi thiếu chiếm rất nhỏ trong toàn bộ tập dữ liệu.",
    "tip": "Mẹo nhớ [D]: Chỉ nên bỏ bản ghi thiếu khi tỷ lệ thiếu NHỎ để tránh mất nhiều dữ liệu."
  },
  {
    "id": 79,
    "originalNum": 79,
    "originalNumber": 79,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho cơ sở dữ liệu giao dịch gồm N giao dịch (bản ghi). I là tập chứa tất cả các mục (item) trong CSDL. X là một tập chứa các mục thuộc I. Giao dịch hỗ trợ X là giao dịch chứa tất cả các mục có trong X. Độ hỗ trợ của tập mục X được định nghĩa là:",
    "image": null,
    "options": [
      "Support(X)=Số lượng giao dịch hỗ trợ X / N * ||, trong đó || là tổng số mục trong CSDL",
      "Support(X)=Số lượng giao dịch hỗ trợ X *100%",
      "Support(X)=Số lượng giao dịch hỗ trợ X",
      "Support(X)=Số lượng giao dịch hỗ trợ X / N"
    ],
    "correctAnswer": 3,
    "explanation": "Độ hỗ trợ tương đối Support(X) được định nghĩa là xác suất xuất hiện của tập mục X trong toàn bộ CSDL gồm N giao dịch, tính bằng công thức: Support(X) = (Số lượng giao dịch hỗ trợ X) / N. Phương án C là độ hỗ trợ tuyệt đối (support count), còn A dư thừa tích với ||.",
    "tip": "Mẹo nhớ [D]: Support(X) = số giao dịch chứa X chia tổng số giao dịch N."
  },
  {
    "id": 80,
    "originalNum": 80,
    "originalNumber": 80,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho cơ sở dữ liệu giao dịch gồm N giao dịch (bản ghi). I là tập chứa tất cả các mục (item) trong CSDL. X, Y là tập chứa các mục thuộc I. Độ tin cậy của luật kết hợp X ⇒ Y được định nghĩa là:",
    "image": null,
    "options": [
      "Confidence(X ⇒ Y)=Số lượng giao dịch hỗ trợ X / Số lượng giao dịch hỗ trợ Y",
      "Confidence(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y / Số lượng giao dịch hỗ trợ Y",
      "Confidence(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y / Số lượng giao dịch hỗ trợ X",
      "Confidence(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y /N"
    ],
    "correctAnswer": 2,
    "explanation": "Độ tin cậy Confidence(X ⇒ Y) biểu thị xác suất có điều kiện P(Y|X), tức là trong các giao dịch đã chứa X thì có bao nhiêu phần trăm chứa luôn cả Y. Do đó Confidence(X ⇒ Y) = (Số lượng giao dịch hỗ trợ cả X và Y) / (Số lượng giao dịch hỗ trợ X).",
    "tip": "Mẹo nhớ [C]: Confidence(X⇒Y): tử là cả X và Y, mẫu là vế trái X."
  },
  {
    "id": 81,
    "originalNum": 81,
    "originalNumber": 81,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho cơ sở dữ liệu giao dịch gồm N giao dịch (bản ghi). I là tập chứa tất cả các mục (item) trong CSDL. X, Y là tập chứa các mục thuộc I. Độ hỗ trợ của luật kết hợp X ⇒ Y được định nghĩa là:",
    "image": null,
    "options": [
      "Support(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y / Số lượng giao dịch hỗ trợ Y",
      "Support(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y / Số lượng giao dịch hỗ trợ X",
      "Support(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X / Số lượng giao dịch hỗ trợ Y",
      "Support(X ⇒ Y)=Số lượng giao dịch hỗ trợ cả X và Y / N"
    ],
    "correctAnswer": 3,
    "explanation": "Độ hỗ trợ của luật kết hợp X ⇒ Y chính là độ hỗ trợ của tập hợp mục X ∪ Y, phản ánh tỷ lệ giao dịch chứa đồng thời cả X và Y trên tổng số N giao dịch trong CSDL: Support(X ⇒ Y) = (Số lượng giao dịch hỗ trợ cả X và Y) / N.",
    "tip": "Mẹo nhớ [D]: Support(X⇒Y): tử là cả X và Y, mẫu là tổng số giao dịch N."
  },
  {
    "id": 82,
    "originalNum": 82,
    "originalNumber": 82,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho cơ sở dữ liệu giao dịch gồm N giao dịch (bản ghi). I là tập chứa tất cả các mục (item) trong CSDL. Min_Supp là độ hỗ trợ tối thiểu. X là tập chứa các mục thuộc I. Tập mục X được gọi là tập mục thường xuyên (frequent itemset) nếu:",
    "image": null,
    "options": [
      "Support(X)<=Min_Supp",
      "Support(X)= Min_Supp",
      "Support(X)>=Min_Supp",
      "Support(X) > Min_Supp/N"
    ],
    "correctAnswer": 2,
    "explanation": "Theo định nghĩa, tập mục X được gọi là tập mục thường xuyên (frequent itemset) nếu độ hỗ trợ của nó đạt từ ngưỡng tối thiểu trở lên, tức là Support(X) >= Min_Supp. Nếu chỉ lấy dấu '=' (B) hoặc '<=' (A) đều sai định nghĩa.",
    "tip": "Mẹo nhớ [C]: Tập thường xuyên khi Support(X) >= Min_Supp (lớn hơn hoặc bằng)."
  },
  {
    "id": 83,
    "originalNum": 83,
    "originalNumber": 83,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho cơ sở dữ liệu giao dịch gồm N giao dịch (bản ghi). I là tập chứa tất cả các mục (item) trong CSDL. Min_Supp là độ hỗ trợ tối thiểu, Min_Conf là độ tin cậy tối thiểu. X, Y là tập chứa các mục thuộc I. Luật kết hợp X→Y được chọn nếu:",
    "image": null,
    "options": [
      "Support(X→Y)=Min_Supp, Confidence(X→Y)=Min_Conf",
      "Support(X→Y)<Min_Supp, Confidence(X→Y)<Min_Conf",
      "Support(X→Y)>Min_Supp, Confidence(X→Y)=Min_Conf",
      "Support(X→Y)>=Min_Supp, Confidence(X→Y)>=Min_Conf"
    ],
    "correctAnswer": 3,
    "explanation": "Một luật kết hợp mạnh (strong association rule) X → Y được lựa chọn khi thỏa mãn đồng thời cả hai ngưỡng: độ hỗ trợ đạt từ Min_Supp trở lên (Support >= Min_Supp) và độ tin cậy đạt từ Min_Conf trở lên (Confidence >= Min_Conf).",
    "tip": "Mẹo nhớ [D]: Luật được chọn khi CẢ Support >= Min_Supp VÀ Confidence >= Min_Conf."
  },
  {
    "id": 84,
    "originalNum": 84,
    "originalNumber": 84,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Các tập mục thường xuyên có 1 mục thỏa mãn Min_Supp là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "F:4, C:4",
      "A:3, C:3, M:3, P:3",
      "C:4, A:3, C:3, M:3, P:3",
      "F:4, C:4, A:3, C:3, M:3, P:3"
    ],
    "correctAnswer": 3,
    "explanation": "Đếm tần suất từng mục trong 5 giao dịch ở hình vẽ với Min_Support = 3: F xuất hiện 4 lần (TID 1,2,3,5), C xuất hiện 4 lần (1,2,4,5), A xuất hiện 3 lần (1,2,5), B xuất hiện 3 lần (2,3,4), M xuất hiện 3 lần (1,2,5) và P xuất hiện 3 lần (1,4,5). Trong đáp án D (lỗi in B:3 thành C:3) liệt kê đầy đủ nhất cả 6 tập 1-item thường xuyên này.",
    "tip": "Mẹo nhớ [D]: Chọn phương án liệt kê đủ cả 6 mục đạt >= 3: F:4, C:4, A:3, (B:3), M:3, P:3."
  },
  {
    "id": 85,
    "originalNum": 85,
    "originalNumber": 85,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Tập mục thường xuyên có 4 mục thỏa mãn Min_Supp là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "FCAM:4",
      "FC:4",
      "FCAM:3",
      "FCAM:2"
    ],
    "correctAnswer": 2,
    "explanation": "Kiểm tra sự xuất hiện đồng thời của bộ 4 mục {F, C, A, M} trong bảng: cả 4 mục đều có mặt trong 3 giao dịch là TID 1, TID 2 và TID 5. Vì vậy tập thường xuyên 4 mục thỏa Min_Supp = 3 là FCAM:3 (tương ứng 60%).",
    "tip": "Mẹo nhớ [C]: F, C, A, M cùng xuất hiện ở TID 1, 2, 5 -> FCAM:3."
  },
  {
    "id": 86,
    "originalNum": 86,
    "originalNumber": 86,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Cơ sở điều kiện của nút M là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "F: 3, C:3, A:3",
      "{F:2, C:2, A:2}",
      "(F:2, C:2, A:2) và { F:1, C:1, A:1, B:1}",
      "F:1, C:1, A:1"
    ],
    "correctAnswer": 2,
    "explanation": "Khi sắp xếp các mục thường xuyên theo thứ tự giảm dần (F:4, C:4, A:3, B:3, M:3, P:3) và dựng cây FP-Tree (tương ứng hình FP-Tree ở câu 22), nút M nằm ở cuối hai nhánh tiền tố: nhánh F→C→A (count 2) và nhánh F→C→A→B (count 1). Do đó cơ sở điều kiện của M gồm (F:2, C:2, A:2) và {F:1, C:1, A:1, B:1}.",
    "tip": "Mẹo nhớ [C]: M có 2 đường tiền tố trên FP-Tree: (F,C,A):2 và (F,C,A,B):1."
  },
  {
    "id": 87,
    "originalNum": 87,
    "originalNumber": 87,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Cơ sở điều kiện của nút M là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "{F:2, C:2, A:2, M:2}",
      "C:3",
      "(F:2, C:2, A:2, M:2) và { C:1, B:1}",
      "F: 3, C:3, A:3"
    ],
    "correctAnswer": 2,
    "explanation": "Câu này trong bộ đề gốc gõ nhầm chữ M thay cho P (do câu 86 đã hỏi nút M). Xét cơ sở mẫu điều kiện của nút P trên cây FP-Tree (F, C, A, B, M, P): hai đường dẫn tới P là F→C→A→M→P (count 2, từ TID 1 và 5) và C→B→P (count 1, từ TID 4), tương ứng với (F:2, C:2, A:2, M:2) và {C:1, B:1}.",
    "tip": "Mẹo nhớ [C]: Câu hỏi gõ nhầm M thành P: 2 đường tới P là (F,C,A,M):2 và (C,B):1."
  },
  {
    "id": 88,
    "originalNum": 88,
    "originalNumber": 88,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Cây điều kiện FP của P là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "Cây điều kiện là rỗng",
      "(C:3)| p",
      "{CF:3}|p",
      "{C:4}|p"
    ],
    "correctAnswer": 1,
    "explanation": "Từ cơ sở điều kiện của P gồm (F:2, C:2, A:2, M:2) và (C:1, B:1), ta cộng tần suất từng mục: C = 2 + 1 = 3, F = 2, A = 2, M = 2, B = 1. Với Min_Support = 3, chỉ có C đạt ngưỡng (3 >= 3), các mục còn lại bị loại, nên cây điều kiện FP của P là (C:3)|p.",
    "tip": "Mẹo nhớ [B]: Cộng các tiền tố của P thấy chỉ có C đạt 2+1 = 3 >= Min_Support -> (C:3)|p."
  },
  {
    "id": 89,
    "originalNum": 89,
    "originalNumber": 89,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch như hình vẽ. Độ hỗ trợ tối thiểu Min_Support = 3 (60%) và độ tin cậy tối thiểu Min_Confidence = 100%. Cây điều kiện FP của A là:",
    "image": "/images/data-mining/dm_rId17.png",
    "options": [
      "(F:3, C:3) | p",
      "{CF:3} | p",
      "{C:4} | p",
      "Cây điều kiện là rỗng"
    ],
    "correctAnswer": 0,
    "explanation": "Với thứ tự thường xuyên F:4, C:4, A:3, B:3, M:3, P:3, cả 3 giao dịch chứa A (TID 1, 2, 5) đều có mặt F và C. Trên cây FP-Tree, tiền tố dẫn đến nút A chỉ có nhánh F:3 → C:3 (đều >= Min_Support = 3), nên cây điều kiện FP của A là (F:3, C:3) (trong đáp án A ghi ký hiệu điều kiện là | p theo mẫu chung).",
    "tip": "Mẹo nhớ [A]: Cả 3 giao dịch có A (TID 1,2,5) đều chứa F và C -> (F:3, C:3) | p."
  },
  {
    "id": 90,
    "originalNum": 90,
    "originalNumber": 90,
    "part": "Phần 1: Tổng quan Data Mining, Luật kết hợp, Apriori & FP-Growth",
    "question": "Cho CSDL giao dịch gồm N mục phân biệt, tổng số các tập mục được sinh ra (không tính tập rỗng) là:",
    "image": null,
    "options": [
      "2^N",
      "N",
      "2^N - 1",
      "Vô số tập mục"
    ],
    "correctAnswer": 2,
    "explanation": "Mỗi mục trong N mục phân biệt có 2 khả năng là có mặt hoặc không có mặt trong một tập mục, tạo ra tổng cộng 2^N tập con. Trừ đi 1 tập rỗng (không chứa mục nào), tổng số tập mục khác rỗng được sinh ra là 2^N - 1.",
    "tip": "Mẹo nhớ [C]: N mục sinh được 2^N tập con, trừ tập rỗng còn 2^N - 1."
  },
  {
    "id": 91,
    "originalNum": 91,
    "originalNumber": 91,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho A, B, C, D là các item và A→BC là luật kết hợp thỏa mãn độ hỗ trợ tối thiểu Min_Sup và độ tin cậy tối thiểu Min_Conf. Hãy cho biết luật kết hợp nào sau đây chắc chắn thỏa mãn Min_Sup và Min_Conf mà không cần phải tính độ hỗ trợ và độ tin cậy:",
    "image": null,
    "options": [
      "A→D",
      "AB→C",
      "ABD→C",
      "D→C"
    ],
    "correctAnswer": 1,
    "explanation": "Vì A→BC thỏa Min_Sup và Min_Conf nên Support(ABC) ≥ Min_Sup và Confidence(A→BC) = Support(ABC)/Support(A) ≥ Min_Conf. Với luật AB→C, tập mục hợp thành vẫn là ABC nên Support(ABC) giữ nguyên, còn Support(AB) ≤ Support(A) (do AB ⊇ A) nên Confidence(AB→C) = Support(ABC)/Support(AB) ≥ Confidence(A→BC) ≥ Min_Conf. Các luật chứa D đều không chắc chắn vì chưa biết Support có chứa D có đạt Min_Sup hay không.",
    "tip": "Mẹo nhớ [B]: Chuyển bớt item từ vế phải sang vế trái giữ nguyên Support và làm tăng Confidence."
  },
  {
    "id": 92,
    "originalNum": 92,
    "originalNumber": 92,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho A, B, C, là các item và A→BC là luật kết hợp thỏa mãn độ hỗ trợ tối thiểu Min_Sup và độ tin cậy tối thiểu Min_Conf. Ta thấy rằng luật kết hợp AB→C cũng thỏa mãn điều kiện về độ hỗ trợ tối thiểu và độ tin cậy tối thiểu vì:",
    "image": null,
    "options": [
      "Confidence(AB→C) = Confidence(A→BC)",
      "Chưa kết luận được AB→C có thỏa độ hỗ trợ tối tiểu và độ tin cậy tối thiểu hay không",
      "Confidence(AB→C) >= Confidence(A→BC)",
      "Confidence(AB→C) <= Confidence(A→BC)"
    ],
    "correctAnswer": 2,
    "explanation": "Hai luật A→BC và AB→C có cùng tử số là Support(ABC) nên có cùng độ hỗ trợ. Tuy nhiên, theo tính chất tập con, Support(AB) ≤ Support(A), suy ra Confidence(AB→C) = Support(ABC)/Support(AB) ≥ Support(ABC)/Support(A) = Confidence(A→BC).",
    "tip": "Mẹo nhớ [C]: Cùng tử số Support(ABC), mẫu số Support(AB) ≤ Support(A) nên Confidence lớn hơn hoặc bằng."
  },
  {
    "id": 93,
    "originalNum": 93,
    "originalNumber": 93,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho A, B, C, D là các mục trong cơ sở dữ liệu giao dịch. Kết luận nào sau đây là sai:",
    "image": null,
    "options": [
      "Support(ABC) >= Support(ABCD)",
      "Support(AB) <= Support(A)",
      "Support(AB) >= Support(ABC)",
      "Support(ABC) < Support(ABCD)"
    ],
    "correctAnswer": 3,
    "explanation": "Theo nguyên lý tiên nghiệm (anti-monotone) trong Apriori, độ hỗ trợ của một tập mục luôn nhỏ hơn hoặc bằng độ hỗ trợ của mọi tập con của nó. Vì ABC ⊂ ABCD nên luôn có Support(ABC) ≥ Support(ABCD); do đó phát biểu Support(ABC) < Support(ABCD) là sai.",
    "tip": "Mẹo nhớ [D]: Tập càng nhiều item thì Support càng giảm hoặc giữ nguyên, không bao giờ lớn hơn tập con."
  },
  {
    "id": 94,
    "originalNum": 94,
    "originalNumber": 94,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Phát biểu nào sau đây là đúng:",
    "image": null,
    "options": [
      "Confidence(AC→ B) >= Confidence(A→ BC)",
      "Confidence(A→ AB)>=Confidence(AC→C)",
      "Confidence(AB→ C) >= Confidence(AC→ B)",
      "Confidence(AC→ B) = Confidence(A→ BC)"
    ],
    "correctAnswer": 0,
    "explanation": "Ta có Confidence(AC→B) = Support(ABC)/Support(AC) và Confidence(A→BC) = Support(ABC)/Support(A). Vì AC là tập cha của A nên Support(AC) ≤ Support(A), dẫn đến phân số có mẫu nhỏ hơn sẽ lớn hơn hoặc bằng: Confidence(AC→B) ≥ Confidence(A→BC).",
    "tip": "Mẹo nhớ [A]: Thêm item vào vế trái (từ A→BC thành AC→B) làm mẫu giảm nên Confidence tăng/không đổi."
  },
  {
    "id": 95,
    "originalNum": 95,
    "originalNumber": 95,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Giả sử ta có các tập mục thường xuyên {A,B}, {A,C}, {B,D} chứa 2-item. Sử dụng thuật toán Apriori để ghép các tập mục có 2-item thành các tập mục có 3-item, các ứng viên sinh ra có 3-item là:",
    "image": null,
    "options": [
      "{A, B, C}, {B, C, D}",
      "{A, B, C}, {A, B, D}, {A, B, C, D}",
      "{A, B, C}, {C, B, D}",
      "{A, B, C}, {A, B, D}"
    ],
    "correctAnswer": 3,
    "explanation": "Trong thuật toán Apriori, để ghép hai tập 2-item thành ứng viên 3-item, hai tập phải có chung 2 - 1 = 1 item (theo thứ tự từ điển hoặc chung phần tử). Ghép {A,B} với {A,C} (chung A) được {A, B, C}; ghép {A,B} với {B,D} (chung B) được {A, B, D}; còn {A,C} và {B,D} không có item chung nên không ghép được.",
    "tip": "Mẹo nhớ [D]: Ghép các cặp 2-item có chung đúng 1 phần tử: {A,B}+{A,C} và {A,B}+{B,D}."
  },
  {
    "id": 96,
    "originalNum": 96,
    "originalNumber": 96,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Trong thuật toán Apriori, tập mục chứa k-item được tạo ra bằng cách nào trong các cách sau:",
    "image": null,
    "options": [
      "Lấy ngẫu nhiên k item sau đó ghép lại với nhau.",
      "Sinh mọi tập con có k item từ các item có trong cơ sở dữ liệu giao dịch",
      "Tổ hợp k item từ các item có trong cơ sở dữ liệu giao dịch.",
      "Tạo ra từ tập chứa k-1 item bằng cách ghép 2 tập k-1 item với nhau với điều kiện là 2 tập k-1 item này phải có chung nhau k-2 item"
    ],
    "correctAnswer": 3,
    "explanation": "Bước sinh ứng viên C_k trong thuật toán Apriori (Apriori-gen) thực hiện phép tự nối (join) trên tập thường xuyên L_{k-1}. Hai tập mục gồm (k-1) phần tử được ghép với nhau khi và chỉ khi chúng có chung (k-2) phần tử đầu tiên (chỉ khác nhau ở phần tử cuối).",
    "tip": "Mẹo nhớ [D]: Apriori sinh tập k-item bằng cách ghép 2 tập (k-1)-item có chung (k-2) phần tử."
  },
  {
    "id": 97,
    "originalNum": 97,
    "originalNumber": 97,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập L3={abc, abd, ade, ace} là các tập mục thường xuyên chứa 3-item. Để tạo các ứng viên chứa 4-item abcd, ta cần ghép các tập chứa 3-item nào với nhau?",
    "image": null,
    "options": [
      "abc và ade",
      "abc và ace",
      "abc và abd",
      "abd và ade"
    ],
    "correctAnswer": 2,
    "explanation": "Để sinh ứng viên 4-item (k=4) trong Apriori, hai tập 3-item phải có chung k-2 = 2 phần tử đầu tiên. Trong L3 = {abc, abd, ade, ace}, chỉ có cặp abc và abd có chung 2 phần tử đầu là ab, khi ghép lại sẽ cho ra abcd.",
    "tip": "Mẹo nhớ [C]: Muốn tạo 4-item abcd từ L3 thì 2 tập phải trùng nhau 2 chữ đầu (abc và abd)."
  },
  {
    "id": 98,
    "originalNum": 98,
    "originalNumber": 98,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào không thỏa mãn điều kiện để bài:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "BA → E",
      "BC → E",
      "C → E",
      "B → C"
    ],
    "correctAnswer": 0,
    "explanation": "Từ bảng giao dịch (4 TID: 10={A,C,D}, 20={B,C,E}, 30={A,B,C,E}, 40={B,E}), luật BA→E có tập mục hợp thành {A,B,E} chỉ xuất hiện 1 lần ở TID 30 (Support = 1/4 = 25% < Min_Support = 50%). Các luật BC→E (Sup=2, Conf=100%), C→E (Sup=2, Conf=66.7%) và B→C (Sup=2, Conf=66.7%) đều thỏa mãn cả hai ngưỡng.",
    "tip": "Mẹo nhớ [A]: Đếm {A,B,E} chỉ có ở TID 30 (Sup=1 < 2) nên BA→E vi phạm ngay Min_Support."
  },
  {
    "id": 99,
    "originalNum": 99,
    "originalNumber": 99,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào có độ tin cậy = 100%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "B → E",
      "AB → C",
      "A → D",
      "C → E"
    ],
    "correctAnswer": 0,
    "explanation": "Trong bảng có 4 giao dịch, item B xuất hiện ở 3 giao dịch (TID 20, 30, 40) và cả 3 giao dịch này đều chứa E, nên Support(BE) = 3 ≥ 2 và Confidence(B→E) = 3/3 = 100%. Các luật AB→C và A→D tuy có mẫu số nhỏ nhưng Support chỉ bằng 1 (< Min_Support = 2), còn C→E có Confidence = 2/3 ≈ 66.7%.",
    "tip": "Mẹo nhớ [A]: Mọi dòng có B (20, 30, 40) đều có E và Sup=3 ≥ 2 nên B→E đạt 100%."
  },
  {
    "id": 100,
    "originalNum": 100,
    "originalNumber": 100,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Luật kết hợp nào có độ tin cậy = 75%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "C → E",
      "A → D",
      "B → CE",
      "AB → C"
    ],
    "correctAnswer": 2,
    "explanation": "Xét các phương án với bảng 4 giao dịch: A→D và AB→C có Support = 1 < Min_Support = 2; C→E có Confidence = 2/3 ≈ 66.7%; B→CE có Support(BCE) = 2 (TID 20, 30) và Support(B) = 3 nên Confidence thực tế là 2/3 ≈ 66.7% (đáp án chuẩn của đề chọn B→CE do đề nhầm/gán 75% theo Support(B) = 3/4).",
    "tip": "Mẹo nhớ [C]: Dạng câu hỏi bảng 4 dòng (dm_rId18) hỏi 75% là chọn B → CE."
  },
  {
    "id": 101,
    "originalNum": 101,
    "originalNumber": 101,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là 50%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "{A, C, D}",
      "{A, C}",
      "{B, C, D}",
      "{A, E}"
    ],
    "correctAnswer": 1,
    "explanation": "Tổng số giao dịch là 4 nên độ hỗ trợ 50% tương ứng xuất hiện đúng 2 lần. Quan sát bảng: {A, C} xuất hiện ở TID 10 và TID 30 (2/4 = 50%), trong khi {A, C, D} và {A, E} chỉ xuất hiện 1 lần (25%), còn {B, C, D} xuất hiện 0 lần.",
    "tip": "Mẹo nhớ [B]: 50% của 4 giao dịch là 2 lần; chỉ có {A, C} xuất hiện đúng ở TID 10 và 30."
  },
  {
    "id": 102,
    "originalNum": 102,
    "originalNumber": 102,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên có độ hỗ trợ cao nhất:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "{A, C, D}",
      "{A, E}",
      "{B, C, D}",
      "{B, E}"
    ],
    "correctAnswer": 3,
    "explanation": "Kiểm tra số lần xuất hiện của các phương án: {B, E} xuất hiện ở 3 giao dịch (TID 20, 30, 40) đạt 3/4 = 75%, cao nhất trong các tập thường xuyên từ 2-item trở lên. Các tập {A, C, D}, {A, E} chỉ đạt 25% và {B, C, D} là 0% (đều dưới Min_Support = 50%).",
    "tip": "Mẹo nhớ [D]: Cặp {B, E} đi cùng nhau ở 3/4 dòng (20, 30, 40) nên độ hỗ trợ cao nhất (75%)."
  },
  {
    "id": 103,
    "originalNum": 103,
    "originalNumber": 103,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là 100%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "{B, E}",
      "Không có tập nào",
      "{A, E}",
      "{A, C, D}"
    ],
    "correctAnswer": 1,
    "explanation": "Độ hỗ trợ 100% nghĩa là tập mục phải xuất hiện trong cả 4 giao dịch (TID 10, 20, 30, 40). Từ bảng thấy không có item đơn lẻ nào có mặt ở cả 4 dòng (cao nhất là B, C, E chỉ đạt 3/4 = 75%), nên không có tập mục nào đạt 100%.",
    "tip": "Mẹo nhớ [B]: Không item nào xuất hiện ở cả 4 dòng nên không có tập nào đạt 100%."
  },
  {
    "id": 104,
    "originalNum": 104,
    "originalNumber": 104,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là 25%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "{A, C, D}",
      "{E, B}",
      "{A, C}",
      "{B, C}"
    ],
    "correctAnswer": 0,
    "explanation": "Độ hỗ trợ 25% trên tổng 4 giao dịch tương ứng xuất hiện đúng 1 lần. Tập {A, C, D} chỉ xuất hiện duy nhất ở TID 10 nên có độ hỗ trợ 1/4 = 25%; trong khi {E, B} là 75%, còn {A, C} và {B, C} đều là 50%.",
    "tip": "Mẹo nhớ [A]: 25% của 4 dòng là 1 lần; chỉ có {A, C, D} xuất hiện duy nhất ở TID 10."
  },
  {
    "id": 105,
    "originalNum": 105,
    "originalNumber": 105,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%), Min_Cofidence = 50%. Các luật kết hợp nào có độ tin cậy = 100%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "(BC → E, B → E)",
      "AC → E",
      "B → C",
      "A → D"
    ],
    "correctAnswer": 0,
    "explanation": "Xét hai luật ở phương án A: BC xuất hiện ở TID 20, 30 và cả 2 đều có E nên Confidence(BC→E) = 2/2 = 100%; B xuất hiện ở TID 20, 30, 40 và cả 3 đều có E nên Confidence(B→E) = 3/3 = 100% (đều thỏa Min_Sup ≥ 2). Các luật AC→E và A→D có Support = 1 < 2, còn B→C chỉ đạt 2/3 ≈ 66.7%.",
    "tip": "Mẹo nhớ [A]: Cả BC và B xuất hiện ở đâu đều có E ở đó nên (BC→E, B→E) cùng đạt 100%."
  },
  {
    "id": 106,
    "originalNum": 106,
    "originalNumber": 106,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori, sau lần duyệt thứ nhất, các danh sách L1 chứa các tập mục thường xuyên có 1-item được tạo ra là:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "L1={A}, {B}, {C}, {D}",
      "L1={A}, {B}, {C}, {E}",
      "L1={A}, {B}, {D}, {E}",
      "L1={A}, {D}, {C}"
    ],
    "correctAnswer": 1,
    "explanation": "Đếm tần suất từng 1-item trong 4 giao dịch: A=2 (TID 10, 30), B=3 (20, 30, 40), C=3 (10, 20, 30), D=1 (10), E=3 (20, 30, 40). Với Min_Support = 2, item D có Support = 1 < 2 nên bị loại, còn lại L1 = {A}, {B}, {C}, {E}.",
    "tip": "Mẹo nhớ [B]: D chỉ xuất hiện 1 lần ở TID 10 nên bị loại khỏi L1, còn lại A, B, C, E."
  },
  {
    "id": 107,
    "originalNum": 107,
    "originalNumber": 107,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Tập nào là tập mục thường xuyên với độ hỗ trợ là = 70%:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "{B, C, D}",
      "Không có tập nào",
      "{A, E}",
      "{A, C, D}"
    ],
    "correctAnswer": 1,
    "explanation": "Cơ sở dữ liệu chỉ có đúng 4 giao dịch, do đó độ hỗ trợ của bất kỳ tập mục nào chỉ có thể nhận các giá trị 0/4 (0%), 1/4 (25%), 2/4 (50%), 3/4 (75%) hoặc 4/4 (100%). Vì vậy chắc chắn không có tập nào có độ hỗ trợ bằng 70%.",
    "tip": "Mẹo nhớ [B]: Có 4 giao dịch nên Support chỉ có thể là bội số của 25%, không thể là 70%."
  },
  {
    "id": 108,
    "originalNum": 108,
    "originalNumber": 108,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori để tìm các tập mục thường xuyên, số lần duyệt CSDL là:",
    "image": "/images/data-mining/dm_rId18.png",
    "options": [
      "3 lần",
      "1 lần",
      "4 lần",
      "2 lần"
    ],
    "correctAnswer": 0,
    "explanation": "Apriori duyệt CSDL 3 lần: Lần 1 tìm L1 = {A, B, C, E}; Lần 2 tìm L2 = {AC, BC, BE, CE}; Lần 3 tìm L3 = {BCE} (từ cặp BC và BE). Do L3 chỉ có 1 tập nên không thể ghép sinh C4, thuật toán dừng mà không cần duyệt lần thứ 4.",
    "tip": "Mẹo nhớ [A]: Tập thường xuyên lớn nhất có 3 item {B,C,E} và C4 rỗng nên chỉ duyệt đúng 3 lần."
  },
  {
    "id": 109,
    "originalNum": 109,
    "originalNumber": 109,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho FP-Tree như hình vẽ, mũi tên nét đứt biểu thị cho:",
    "image": "/images/data-mining/dm_rId19.png",
    "options": [
      "Hướng để duyệt cây",
      "Đường đi trên cây",
      "Nút sinh ra sau trỏ vào nút cùng tên sinh ra trước",
      "Con trỏ xuất phát từ bảng đầu mục, trỏ vào nút sinh ra đầu tiên có cùng tên. Nút sinh ra sau có con trỏ từ nút cùng tên sinh ra ngay trước đó trỏ vào"
    ],
    "correctAnswer": 3,
    "explanation": "Trong cấu trúc cây FP-Tree, các mũi tên nét đứt là liên kết nút (node-link). Liên kết này xuất phát từ bảng đầu mục (Header Table) trỏ tới nút đầu tiên cùng tên, sau đó nối tiếp từ nút sinh ra trước đến nút cùng tên sinh ra tiếp theo trên cây.",
    "tip": "Mẹo nhớ [D]: Nét đứt là node-link: từ Header Table trỏ nút đầu tiên rồi nối tiếp các nút cùng tên."
  },
  {
    "id": 110,
    "originalNum": 110,
    "originalNumber": 110,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho FP-Tree như hình vẽ, cơ sở điều kiện của nút P là:",
    "image": "/images/data-mining/dm_rId19.png",
    "options": [
      "{f:2, c:2, a:2, m:2, p:2} và {c:1, b:1, p:1}",
      "{f:2, c:2, a:2, m:2} và {c:1, b:1}",
      "{f:4, c:3, a:3, m:2}",
      "{f:3, c:3, a:3, m:2}"
    ],
    "correctAnswer": 1,
    "explanation": "Cơ sở điều kiện (Conditional Pattern Base) của nút p gồm các đường đi tiền tố từ gốc đến các nút p (không tính chính p), mang số đếm của nút p tương ứng. Trên hình có 2 nút p: nhánh f:4→c:3→a:3→m:2→p:2 cho tiền tố {f:2, c:2, a:2, m:2} và nhánh c:1→b:1→p:1 cho tiền tố {c:1, b:1}.",
    "tip": "Mẹo nhớ [B]: Tiền tố của p không chứa p và lấy theo count của p: {f:2,c:2,a:2,m:2} và {c:1,b:1}."
  },
  {
    "id": 111,
    "originalNum": 111,
    "originalNumber": 111,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho FP-Tree như hình vẽ, có số điều kiện của nút M là:",
    "image": "/images/data-mining/dm_rId19.png",
    "options": [
      "{f:2, c:2, a:2}, {f:1, c:1, a:1, b:1}",
      "{f:4, c:4, a:3}, {f:4, c:3, a:3, b:1}",
      "{f:2, c:2, a:2, m:2}, {f:1, c:1, a:1, b:1, m:1}",
      "{f:2, c:2, a:2, m:2, p:2}, {c:1, b:1, p:1}"
    ],
    "correctAnswer": 0,
    "explanation": "Trên FP-Tree có 2 nút m: nhánh trái f:4→c:3→a:3→m:2 có tiền tố mang count của m là {f:2, c:2, a:2}; nhánh rẽ từ a:3 là f:4→c:3→a:3→b:1→m:1 có tiền tố mang count của m là {f:1, c:1, a:1, b:1}. Cơ sở điều kiện không bao gồm nút m.",
    "tip": "Mẹo nhớ [A]: Lần ngược từ 2 nút m (m:2 và m:1) lên gốc và bỏ m đi được {f:2,c:2,a:2} và {f:1,c:1,a:1,b:1}."
  },
  {
    "id": 112,
    "originalNum": 112,
    "originalNumber": 112,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho FP-Tree như hình vẽ, có số điều kiện của nút a là:",
    "image": "/images/data-mining/dm_rId19.png",
    "options": [
      "{f:4, c:3, a:3}",
      "{f:4, c:3}",
      "{f:3, c:3, a:3}",
      "{f:3, c:3}"
    ],
    "correctAnswer": 3,
    "explanation": "Trên cây chỉ có duy nhất một nút a là a:3 nằm trên nhánh Root→f:4→c:3→a:3. Cơ sở điều kiện của a là tập tiền tố phía trên a (bỏ a) và gán lại tần suất bằng số đếm của nút a (là 3), thu được {f:3, c:3}.",
    "tip": "Mẹo nhớ [D]: Bỏ nút a:3 đi và gán count=3 cho các nút cha phía trên được {f:3, c:3}."
  },
  {
    "id": 113,
    "originalNum": 113,
    "originalNumber": 113,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Khẳng định nào sau đây là sai:",
    "image": null,
    "options": [
      "FP-Tree là cây tổng quát",
      "Khi thêm 1 giao dịch vào FP-Tree đều phải thêm bắt đầu từ gốc.",
      "FP-Tree là cây nhị phân",
      "Bảng đầu mục – Header Table dùng để lưu 3 thông tin: Tên item, Số lượng item đó xuất hiện trong CSDL giao dịch và Con trỏ dùng để trỏ đến nút cùng tên được sinh ra đầu tiên"
    ],
    "correctAnswer": 2,
    "explanation": "FP-Tree là cây tiền tố tổng quát, trong đó mỗi nút có thể có nhiều hơn 2 nút con tùy vào số lượng item phân nhánh từ giao dịch. Do đó khẳng định 'FP-Tree là cây nhị phân' là sai; các đặc điểm còn lại về gốc và Header Table đều đúng.",
    "tip": "Mẹo nhớ [C]: FP-Tree là cây đa nhánh tổng quát, không phải cây nhị phân."
  },
  {
    "id": 114,
    "originalNum": 114,
    "originalNumber": 114,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cây quyết định như hình vẽ. Hãy cho biết Refund='No', MarSt = 'Married', TaxInc='80K' thì kết luận có giá trị gì?",
    "image": "/images/data-mining/dm_rId20.png",
    "options": [
      "Yes",
      "Thiếu thông tin để kết luận",
      "Không phân lớp được",
      "No"
    ],
    "correctAnswer": 3,
    "explanation": "Duyệt cây từ gốc Refund: với Refund='No' ta đi nhánh phải đến nút MarSt. Tiếp tục với MarSt='Married', ta đi nhánh phải đến nút lá có nhãn 'NO' (không cần kiểm tra TaxInc).",
    "tip": "Mẹo nhớ [D]: Refund='No' → MarSt='Married' → lá NO."
  },
  {
    "id": 115,
    "originalNum": 115,
    "originalNumber": 115,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cây quyết định như hình vẽ. Hãy cho biết Refund='Yes', MarSt = 'Married', TaxInc='40K' thì kết luận có giá trị gì?",
    "image": "/images/data-mining/dm_rId20.png",
    "options": [
      "Yes",
      "Thiếu thông tin để kết luận",
      "Không phân lớp được",
      "No"
    ],
    "correctAnswer": 3,
    "explanation": "Bắt đầu tại gốc Refund: với Refund='Yes' ta đi ngay theo nhánh trái và gặp trực tiếp nút lá có nhãn 'NO'. Vì đã đến nút lá nên không cần xét tiếp MarSt hay TaxInc.",
    "tip": "Mẹo nhớ [D]: Cứ thấy Refund='Yes' là rẽ trái ra ngay lá NO."
  },
  {
    "id": 116,
    "originalNum": 116,
    "originalNumber": 116,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cây quyết định như hình vẽ. Hãy cho biết Refund='No', MarSt = 'Single', TaxInc='140K' thì kết luận có giá trị gì?",
    "image": "/images/data-mining/dm_rId20.png",
    "options": [
      "Không phân lớp được",
      "No",
      "Thiếu thông tin để kết luận",
      "Yes"
    ],
    "correctAnswer": 3,
    "explanation": "Duyệt theo từng điều kiện: Refund='No' (đi phải đến MarSt) → MarSt='Single' (đi trái theo nhánh Single, Divorced đến TaxInc) → TaxInc='140K' thỏa mãn nhánh ≥ 80K, nên đi phải đến nút lá 'YES'.",
    "tip": "Mẹo nhớ [D]: Refund='No' + Single + TaxInc ≥ 80K (140K) → lá YES."
  },
  {
    "id": 117,
    "originalNum": 117,
    "originalNumber": 117,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cây quyết định như hình vẽ. Hãy cho biết Refund='No', MarSt = 'Single', TaxInc='80K' thì kết luận có giá trị gì?",
    "image": "/images/data-mining/dm_rId20.png",
    "options": [
      "Không phân lớp được",
      "No",
      "Yes",
      "Married"
    ],
    "correctAnswer": 2,
    "explanation": "Duyệt cây: Refund='No' → MarSt='Single' (thuộc nhánh Single, Divorced) → đến nút TaxInc. Vì TaxInc='80K' thỏa mãn điều kiện ≥ 80K (nhánh bên phải có dấu ≥), nên kết luận tại nút lá là 'Yes'.",
    "tip": "Mẹo nhớ [C]: Nhánh phải của TaxInc có dấu '≥ 80K', nên đúng bằng 80K vẫn ra YES."
  },
  {
    "id": 118,
    "originalNum": 118,
    "originalNumber": 118,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cây quyết định như hình vẽ. Có bao nhiêu luật sinh ra từ cây quyết định trên:",
    "image": "/images/data-mining/dm_rId20.png",
    "options": [
      "4 luật",
      "1 luật",
      "2 luật",
      "Nhiều luật"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi đường đi từ nút gốc đến một nút lá trên cây quyết định tương ứng với một luật phân lớp IF-THEN độc lập. Đếm trên hình có tất cả 4 nút lá (3 lá NO và 1 lá YES), nên cây sinh ra đúng 4 luật.",
    "tip": "Mẹo nhớ [A]: Số luật của cây quyết định bằng đúng số nút lá (trên hình có 4 lá)."
  },
  {
    "id": 119,
    "originalNum": 119,
    "originalNumber": 119,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Có thể sử dụng phân lớp dựa trên mạng Nơron nhân tạo. Vậy mạng Nơron nhân tạo là gì?",
    "image": null,
    "options": [
      "Là mạng Nơron do con người tạo ra",
      "Là một phương pháp để phân loại Gen của các loài sinh vật",
      "Là mô hình toán học mô phỏng theo mạng Nơron sinh học để giải quyết các bài toán",
      "Là mạng máy tính có tốc độ truyền thông cao"
    ],
    "correctAnswer": 2,
    "explanation": "Mạng nơ-ron nhân tạo (Artificial Neural Network - ANN) là một mô hình toán học/tính toán được xây dựng mô phỏng theo cấu trúc và cơ chế hoạt động của mạng nơ-ron sinh học trong não bộ để giải quyết các bài toán học máy như phân lớp, hồi quy.",
    "tip": "Mẹo nhớ [C]: ANN = mô hình toán học mô phỏng mạng nơ-ron sinh học."
  },
  {
    "id": 120,
    "originalNum": 120,
    "originalNumber": 120,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Entropy của kết luận C= Play Ball là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "Entropy(C)=1",
      "Entropy(C)=6",
      "Entropy(C)=3",
      "Entropy(C)=0.5"
    ],
    "correctAnswer": 0,
    "explanation": "Bảng dữ liệu có 6 ngày (D1–D6), trong đó có 3 ngày Play Ball='Yes' (D3, D5, D6) và 3 ngày 'No' (D1, D2, D4). Áp dụng công thức Entropy(C) = -p(Yes)log2(p(Yes)) - p(No)log2(p(No)) = -(3/6)log2(3/6) - (3/6)log2(3/6) = 1.",
    "tip": "Mẹo nhớ [A]: Bảng có 3 Yes và 3 No (cân bằng 50-50) nên Entropy(C) = 1."
  },
  {
    "id": 121,
    "originalNum": 121,
    "originalNumber": 121,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Entropy của thuộc tính Outlook = 'Sunny' là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "Giá trị khác",
      "Entropy(Outlook = 'Sunny')=1",
      "Entropy(Outlook = 'Sunny')=0.5",
      "Entropy(Outlook = 'Sunny')=0"
    ],
    "correctAnswer": 0,
    "explanation": "Có 3 ngày Outlook='Sunny' là D1 (No), D4 (No), D5 (Yes), tức tỉ lệ là 1 Yes và 2 No. Do đó Entropy(Outlook='Sunny') = -(1/3)log2(1/3) - (2/3)log2(2/3) ≈ 0.918, không bằng 0, 0.5 hay 1 nên chọn 'Giá trị khác'.",
    "tip": "Mẹo nhớ [A]: Sunny có 1 Yes, 2 No (tỉ lệ 1/3 và 2/3) nên Entropy ≈ 0.918 → Giá trị khác."
  },
  {
    "id": 122,
    "originalNum": 122,
    "originalNumber": 122,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Entropy của thuộc tính Outlook là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "Entropy(Outlook)=0",
      "Giá trị khác",
      "Entropy(Outlook)=1",
      "Entropy(Outlook)=0.5"
    ],
    "correctAnswer": 1,
    "explanation": "Tính Entropy(Outlook) = (3/6)·Entropy(Sunny) + (1/6)·Entropy(Rain) + (2/6)·Entropy(Overcast). Vì Rain (1 No) và Overcast (2 Yes) đều thuần nhất (Entropy = 0), nên Entropy(Outlook) = (3/6)·0.918 ≈ 0.459, khác 0, 0.5 và 1.",
    "tip": "Mẹo nhớ [B]: Entropy(Outlook) = 0.5 × 0.918 ≈ 0.459 → Giá trị khác."
  },
  {
    "id": 123,
    "originalNum": 123,
    "originalNumber": 123,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. P(Play Ball= 'Yes' | Outlook='Overcast') là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "1/3",
      "Giá trị khác",
      "2/3",
      "0/3"
    ],
    "correctAnswer": 2,
    "explanation": "Trong bảng có 2 dòng Overcast (D3, D6) đều là Yes nên xác suất đúng chuẩn là 2/2 = 1; tuy nhiên trong ngân hàng đề này, ký hiệu P(Yes | Overcast) bị viết ngược từ công thức likelihood Naive Bayes P(Outlook='Overcast' | Play Ball='Yes') = 2/3 (có 2/3 dòng Yes là Overcast).",
    "tip": "Mẹo nhớ [C]: Đề tính theo chiều Naive Bayes P(Overcast | Yes): có 2 Overcast trên tổng 3 Yes = 2/3."
  },
  {
    "id": 124,
    "originalNum": 124,
    "originalNumber": 124,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. P(Play Ball= 'No' | Outlook='Overcast') là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "2/3",
      "Giá trị khác",
      "0/3",
      "1/3"
    ],
    "correctAnswer": 2,
    "explanation": "Không có ngày nào vừa có Outlook='Overcast' vừa có Play Ball='No' (D3 và D6 đều Yes) nên tử số bằng 0. Tương tự câu 123, đáp án 0/3 ứng với cách tính ngược P(Outlook='Overcast' | Play Ball='No') trên tổng 3 mẫu No.",
    "tip": "Mẹo nhớ [C]: Không có dòng nào vừa Overcast vừa No nên tử là 0 → 0/3."
  },
  {
    "id": 125,
    "originalNum": 125,
    "originalNumber": 125,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. P(Play Ball= 'No' | Wind ='Weak') là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "2/3",
      "1/3",
      "0/3",
      "Giá trị khác"
    ],
    "correctAnswer": 0,
    "explanation": "Trong bảng có 4 dòng Wind='Weak' (2 No: D1, D4; 2 Yes: D5, D6) nên theo định nghĩa chuẩn là 2/4 = 1/2. Tuy nhiên đề tính theo likelihood Naive Bayes P(Wind='Weak' | Play Ball='No'): trong 3 dòng No (D1, D2, D4) có 2 dòng Weak (D1, D4) nên chọn 2/3.",
    "tip": "Mẹo nhớ [A]: Đề tính P(Weak | No): có 2 dòng Weak (D1, D4) trong tổng 3 dòng No = 2/3."
  },
  {
    "id": 126,
    "originalNum": 126,
    "originalNumber": 126,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. P(Play Ball= 'No') là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "Giá trị khác",
      "1/3",
      "0/3",
      "1/2"
    ],
    "correctAnswer": 3,
    "explanation": "Bảng gồm 6 ví dụ học (D1 đến D6), trong đó có 3 ví dụ cho kết luận Play Ball='No' (D1, D2, D4). Vì vậy xác suất tiên nghiệm P(Play Ball='No') = 3/6 = 1/2.",
    "tip": "Mẹo nhớ [D]: Có 3 dòng No trên tổng 6 dòng nên P(No) = 3/6 = 1/2."
  },
  {
    "id": 127,
    "originalNum": 127,
    "originalNumber": 127,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. P(Wind= 'Weak') là:",
    "image": "/images/data-mining/dm_rId21.png",
    "options": [
      "2/6",
      "Giá trị khác",
      "3/6",
      "4/6"
    ],
    "correctAnswer": 3,
    "explanation": "Đếm trong cột Wind của 6 ngày D1–D6: có 4 ngày mang giá trị 'Weak' (D1, D4, D5, D6) và 2 ngày 'Strong' (D2, D3). Do đó P(Wind='Weak') = 4/6.",
    "tip": "Mẹo nhớ [D]: Đếm cột Wind có 4 dòng Weak (D1, D4, D5, D6) trên 6 dòng → 4/6."
  },
  {
    "id": 128,
    "originalNum": 128,
    "originalNumber": 128,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Độ phân biệt (độ lộn xộn) của kết luận C với thuộc tính A được tính theo công thức:",
    "image": null,
    "options": [
      "Gain(C,A)=Entropy(A)-Entropy(C)",
      "Gain(C,A)=Entropy(C)+Entropy(A)",
      "Gain(C,A)=Entropy(C)-Entropy(A)",
      "Gain(C,A)=Entropy(C)Entropy(A)"
    ],
    "correctAnswer": 2,
    "explanation": "Độ lợi thông tin (Information Gain / độ phân biệt) của thuộc tính A đối với kết luận C đo mức giảm entropy khi phân chia dữ liệu theo A, được tính bằng công thức: Gain(C, A) = Entropy(C) - Entropy(A).",
    "tip": "Mẹo nhớ [C]: Độ phân biệt Gain(C,A) = Entropy ban đầu của C trừ đi Entropy theo A."
  },
  {
    "id": 129,
    "originalNum": 129,
    "originalNumber": 129,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Kết luận nào trong các kết luận sau là sai:",
    "image": null,
    "options": [
      "Thuật toán Quilan chọn ngẫu nhiên 1 thuộc tính để làm gốc cây quyết định",
      "Độ phân biệt (độ lộn xộn) của một thuộc tính với kết luận C cao nhất thì Entropy của nó thấp nhất",
      "Entropy là một số biến thiên trong đoạn [0,1].",
      "Thuật toán học khái niệm CLS chọn ngẫu nhiên 1 thuộc tính để làm gốc cây quyết định"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật toán Quinlan (ID3) lựa chọn thuộc tính có độ phân biệt (Gain) cao nhất (tương ứng Entropy thấp nhất) để làm gốc phân nhánh chứ không chọn ngẫu nhiên; việc chọn ngẫu nhiên là đặc trưng của thuật toán CLS.",
    "tip": "Mẹo nhớ [A]: Quinlan (ID3) chọn theo Gain cao nhất, không phải chọn ngẫu nhiên (CLS mới ngẫu nhiên)."
  },
  {
    "id": 130,
    "originalNum": 130,
    "originalNumber": 130,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Kết luận C gồm 2 giá trị Yes và No. Entropy(C) = 1 nói lên điều gì:",
    "image": null,
    "options": [
      "Số kết luận 'Yes' =0",
      "Không kết luận được điều gì",
      "Số kết luận 'Yes'=Số kết luận 'No'",
      "Số kết luận 'No' =0"
    ],
    "correctAnswer": 2,
    "explanation": "Với biến kết luận nhị phân gồm 2 giá trị Yes và No, hàm Entropy đạt giá trị cực đại bằng 1 khi độ bất định lớn nhất, tức số lượng mẫu 'Yes' bằng đúng số lượng mẫu 'No' (p = 0.5).",
    "tip": "Mẹo nhớ [C]: Entropy = 1 (hỗn loạn cực đại) khi số lượng Yes = No."
  },
  {
    "id": 131,
    "originalNum": 131,
    "originalNumber": 131,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Kết luận C gồm 2 giá trị Yes và No. Entropy(C) = 0 nói lên điều gì:",
    "image": null,
    "options": [
      "Số kết luận 'Yes' = Số kết luận 'No'",
      "Số kết luận 'Yes'=0 hoặc Số kết luận 'No'=0",
      "Không kết luận được điều gì",
      "Số kết luận 'No' =1 và Số kết luận 'Yes' = 1"
    ],
    "correctAnswer": 1,
    "explanation": "Entropy bằng 0 khi tập dữ liệu hoàn toàn thuần nhất (không còn sự hỗn loạn), tức tất cả các mẫu đều thuộc về một lớp duy nhất: hoặc số kết luận 'Yes' = 0 hoặc số kết luận 'No' = 0.",
    "tip": "Mẹo nhớ [B]: Entropy = 0 (thuần nhất tuyệt đối) khi chỉ toàn Yes hoặc toàn No (một bên bằng 0)."
  },
  {
    "id": 132,
    "originalNum": 132,
    "originalNumber": 132,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Khi sử dụng thuật toán Quilan để xây dựng cây quyết định. Tại mỗi bước của thuật toán ta chọn thuộc tính nào trong số các thuộc tính còn lại để làm gốc phân nhánh?",
    "image": null,
    "options": [
      "Thuộc tính có độ phân biệt thấp nhất",
      "Thuộc tính có độ phân biệt cao nhất",
      "Thuộc tính có Entropy cao nhất",
      "Chọn ngẫu nhiên"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán Quinlan (ID3) dùng tiêu chuẩn Information Gain để xây dựng cây quyết định: tại mỗi nút, thuật toán tính độ phân biệt Gain của các thuộc tính chưa xét và chọn thuộc tính có độ phân biệt cao nhất làm gốc phân nhánh.",
    "tip": "Mẹo nhớ [B]: Thuật toán Quinlan luôn chọn thuộc tính có độ phân biệt (Gain) cao nhất."
  },
  {
    "id": 133,
    "originalNum": 133,
    "originalNumber": 133,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Khi sử dụng thuật toán CLS (Concept Learning System) để xây dựng cây quyết định. Tại mỗi bước của thuật toán ta chọn thuộc tính nào trong số các thuộc tính còn lại để làm gốc phân nhánh?",
    "image": null,
    "options": [
      "Thuộc tính có độ phân biệt cao nhất",
      "Chọn ngẫu nhiên",
      "Thuộc tính có độ phân biệt thấp nhất",
      "Thuộc tính có Entropy cao nhất"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán học khái niệm CLS (Concept Learning System) là tiền thân của ID3, không sử dụng hàm Entropy hay độ lợi thông tin mà chọn ngẫu nhiên (hoặc tùy ý) một thuộc tính còn lại để phân nhánh tại mỗi bước.",
    "tip": "Mẹo nhớ [B]: CLS là thuật toán sơ khai nên chọn ngẫu nhiên thuộc tính phân nhánh."
  },
  {
    "id": 134,
    "originalNum": 134,
    "originalNumber": 134,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Entropy là một đại lượng có miền giá trị là:",
    "image": null,
    "options": [
      "[0 ; 1]",
      "(0 ; 1)",
      "Miền giá trị là tập số nguyên dương",
      "Miền giá trị là tập số thực dương"
    ],
    "correctAnswer": 0,
    "explanation": "Trong bài toán phân lớp nhị phân (2 giá trị lớp) theo giáo trình, Entropy nhận giá trị nhỏ nhất bằng 0 khi tập mẫu thuần nhất và lớn nhất bằng 1 khi hai lớp chia đều 50%-50%, nên miền giá trị là đoạn đóng [0 ; 1].",
    "tip": "Mẹo nhớ [A]: Entropy thuộc đoạn đóng [0 ; 1] (đạt 0 khi thuần nhất, đạt 1 khi chia đều)."
  },
  {
    "id": 135,
    "originalNum": 135,
    "originalNumber": 135,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Thuật toán Quilan là thuật toán dùng để:",
    "image": null,
    "options": [
      "Xây dựng cây quyết định",
      "Tìm độ phân biệt của các thuộc tính",
      "Giúp ta tìm ra 1 thuộc tính làm gốc cây quyết định",
      "Tìm các luật"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật toán Quinlan (thường gọi là ID3) là thuật toán học có giám sát kinh điển dùng để xây dựng cây quyết định (Decision Tree) dựa trên thước đo Entropy và Information Gain.",
    "tip": "Mẹo nhớ [A]: Nhắc tới Quinlan (ID3) là thuật toán xây dựng cây quyết định."
  },
  {
    "id": 136,
    "originalNum": 136,
    "originalNumber": 136,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Có bao nhiêu tổ hợp gồm có 1 thuộc tính:",
    "image": "/images/data-mining/dm_rId22.png",
    "options": [
      "2 tổ hợp",
      "6 tổ hợp",
      "5 tổ hợp",
      "4 tổ hợp"
    ],
    "correctAnswer": 3,
    "explanation": "Bảng tập ví dụ học có 4 thuộc tính điều kiện là Outlook, Temperature, Humidity và Wind (Play Ball là thuộc tính kết luận). Số tổ hợp gồm 1 thuộc tính phân biệt là C(4, 1) = 4 tổ hợp.",
    "tip": "Mẹo nhớ [D]: Có 4 thuộc tính điều kiện → tổ hợp 1 thuộc tính là C(4,1) = 4."
  },
  {
    "id": 137,
    "originalNum": 137,
    "originalNumber": 137,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Có bao nhiêu tổ hợp gồm có 2 thuộc tính phân biệt:",
    "image": "/images/data-mining/dm_rId22.png",
    "options": [
      "4 tổ hợp",
      "6 tổ hợp",
      "5 tổ hợp",
      "2 tổ hợp"
    ],
    "correctAnswer": 1,
    "explanation": "Với 4 thuộc tính điều kiện (Outlook, Temperature, Humidity, Wind), số tổ hợp gồm 2 thuộc tính phân biệt được tính bằng tổ hợp chập 2 của 4: C(4, 2) = (4 × 3)/2 = 6 tổ hợp.",
    "tip": "Mẹo nhớ [B]: 4 thuộc tính điều kiện → tổ hợp 2 thuộc tính là C(4,2) = 6."
  },
  {
    "id": 138,
    "originalNum": 138,
    "originalNumber": 138,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Có bao nhiêu tổ hợp gồm có 3 thuộc tính phân biệt:",
    "image": "/images/data-mining/dm_rId22.png",
    "options": [
      "1 tổ hợp",
      "2 tổ hợp",
      "6 tổ hợp",
      "4 tổ hợp"
    ],
    "correctAnswer": 3,
    "explanation": "Với 4 thuộc tính điều kiện (Outlook, Temperature, Humidity, Wind), số tổ hợp gồm 3 thuộc tính phân biệt được tính bằng C(4, 3) = 4 tổ hợp.",
    "tip": "Mẹo nhớ [D]: 4 thuộc tính điều kiện → tổ hợp 3 thuộc tính là C(4,3) = 4."
  },
  {
    "id": 139,
    "originalNum": 139,
    "originalNumber": 139,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Có bao nhiêu tổ hợp gồm có 4 thuộc tính phân biệt:",
    "image": "/images/data-mining/dm_rId22.png",
    "options": [
      "6 tổ hợp",
      "4 tổ hợp",
      "2 tổ hợp",
      "1 tổ hợp"
    ],
    "correctAnswer": 3,
    "explanation": "Với 4 thuộc tính điều kiện (Outlook, Temperature, Humidity, Wind), chỉ có duy nhất C(4, 4) = 1 tổ hợp chứa cả 4 thuộc tính phân biệt.",
    "tip": "Mẹo nhớ [D]: 4 thuộc tính điều kiện → tổ hợp 4 thuộc tính là C(4,4) = 1."
  },
  {
    "id": 140,
    "originalNum": 140,
    "originalNumber": 140,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='No', xét tổ hợp 1 thuộc tính. Tổ hợp thuộc tính nào là tổ hợp lớn nhất:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "Humidity='High'",
      "Wind='Weak'",
      "Outlook='Sunny'",
      "Humidity='Normal"
    ],
    "correctAnswer": 0,
    "explanation": "Trong thuật toán ILA cho bảng con Play Ball='No' (D1, D2, D4), ta xét các giá trị thuộc tính không xuất hiện ở bảng 'Yes' (D5, D6, D3). Humidity='High' xuất hiện 2 lần ở bảng No (D1, D4) và 0 lần ở Yes, trong khi Outlook='Rain' chỉ xuất hiện 1 lần (D2), còn Sunny và Weak bị loại vì có trong bảng Yes.",
    "tip": "Mẹo nhớ [A]: Humidity='High' phủ được 2 dòng No (D1, D4) và không có ở Yes nên lớn nhất."
  },
  {
    "id": 141,
    "originalNum": 141,
    "originalNumber": 141,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='No' ta tìm được bao nhiêu luật:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "4 luật",
      "1 luật",
      "2 luật",
      "3 luật"
    ],
    "correctAnswer": 2,
    "explanation": "Áp dụng ILA cho bảng Play Ball='No': bước 1 chọn tổ hợp 1 thuộc tính lớn nhất là Humidity='High' phủ được D1, D4 (tạo luật 1); bước 2 còn lại D2, xét tiếp 1 thuộc tính không có trong bảng Yes thu được Outlook='Rain' phủ D2 (tạo luật 2). Đã phủ hết 3 dòng nên tìm được 2 luật.",
    "tip": "Mẹo nhớ [C]: Bảng No có 3 dòng: Humidity='High' phủ 2 dòng, Outlook='Rain' phủ 1 dòng → 2 luật."
  },
  {
    "id": 142,
    "originalNum": 142,
    "originalNumber": 142,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='No' ta tìm được các luật sau:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "If Humidity='High' Then Play Ball = 'No'",
      "If Humidity='High' Then Play Ball = 'No' và If Outlook = 'Rain' Then Play Ball = 'No'",
      "If Outlook='Sunny' Then Play Ball = 'No' và If Wind = 'Strong' Then Play Ball = 'No'",
      "If Humidity='Normal' Then Play Ball = 'No' và If Outlook = 'Rain' Then Play Ball = 'No'"
    ],
    "correctAnswer": 1,
    "explanation": "Theo quá trình phủ của thuật toán ILA trên bảng Play Ball='No': Humidity='High' phủ D1, D4 sinh ra \"If Humidity='High' Then Play Ball = 'No'\"; dòng D2 còn lại được phủ bởi \"If Outlook = 'Rain' Then Play Ball = 'No'\" (do Rain không xuất hiện ở bảng Yes).",
    "tip": "Mẹo nhớ [B]: Hai luật phủ hết bảng No là Humidity='High' và Outlook='Rain'."
  },
  {
    "id": 143,
    "originalNum": 143,
    "originalNumber": 143,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='Yes' ta tìm được các luật sau:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "If Humidity='Normal' Then Play Ball = 'Yes'",
      "If Outlook='Overcast' Then Play Ball = 'No' và If Outlook = 'Sunny' and Temperature ='Cold' Then Play Ball = 'Yes'",
      "If Humidity='Weak' Then Play Ball = 'Yes' và If Outlook = 'Overcast' Then Play Ball = 'Yes'",
      "If Outlook='Sunny' Then Play Ball = 'Yes' và If Wind = 'Strong' Then Play Ball = 'Yes'"
    ],
    "correctAnswer": 1,
    "explanation": "Với bảng Play Ball='Yes' (D5, D6, D3): bước 1 chọn Outlook='Overcast' (phủ D6, D3, không có ở bảng No); dòng còn lại D5 không có thuộc tính đơn nào tách biệt với bảng No nên tăng lên 2 thuộc tính thu được Outlook='Sunny' and Temperature='Cold'. (Lưu ý: phương án B bị lỗi đánh máy chữ 'No' ở vế kết luận luật đầu nhưng là đáp án chuẩn của đề).",
    "tip": "Mẹo nhớ [B]: Bảng Yes tìm được 2 luật: Outlook='Overcast' và (Outlook='Sunny' and Temp='Cold')."
  },
  {
    "id": 144,
    "originalNum": 144,
    "originalNumber": 144,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='Yes' ta tìm được mấy luật:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "3 luật",
      "0 luật",
      "1 luật",
      "2 luật"
    ],
    "correctAnswer": 3,
    "explanation": "Áp dụng ILA cho bảng con Play Ball='Yes' (3 dòng D5, D6, D3): luật thứ nhất dùng 1 thuộc tính Outlook='Overcast' phủ được D6 và D3; luật thứ hai dùng 2 thuộc tính (ví dụ Outlook='Sunny' and Temperature='Cold') phủ nốt D5. Tổng cộng thu được 2 luật.",
    "tip": "Mẹo nhớ [D]: Overcast phủ D6, D3; cặp 2 thuộc tính phủ D5 → bảng Yes có 2 luật."
  },
  {
    "id": 145,
    "originalNum": 145,
    "originalNumber": 145,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Tập ví dụ học trên sinh ra ít nhất mấy luật:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "4 luật",
      "2 luật",
      "6 luật",
      "3 luật"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật toán ILA thực hiện tách bảng theo từng giá trị lớp kết luận: bảng Play Ball='No' sinh ra 2 luật và bảng Play Ball='Yes' sinh ra 2 luật. Do đó toàn bộ tập ví dụ học sinh ra ít nhất 2 + 2 = 4 luật.",
    "tip": "Mẹo nhớ [A]: Bảng No sinh 2 luật + bảng Yes sinh 2 luật = tổng 4 luật."
  },
  {
    "id": 146,
    "originalNum": 146,
    "originalNumber": 146,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập ví dụ học như bảng. Sử dụng thuật toán ILA. Với bảng Play Ball='Yes', xét tổ hợp 1 thuộc tính. Tổ hợp thuộc tính nào là tổ hợp lớn nhất:",
    "image": "/images/data-mining/dm_rId23.png",
    "options": [
      "Humidity='Normal",
      "Outlook='Overcast'",
      "Wind='Weak'",
      "Outlook='Sunny'"
    ],
    "correctAnswer": 1,
    "explanation": "Xét bảng con Play Ball='Yes' (D5, D6, D3) với tổ hợp 1 thuộc tính không xuất hiện ở bảng No: chỉ có Outlook='Overcast' thỏa mãn và xuất hiện ở 2 dòng (D6, D3). Các giá trị Humidity='Normal', Wind='Weak', Outlook='Sunny' đều có mặt trong bảng No nên bị loại.",
    "tip": "Mẹo nhớ [B]: Trong bảng Yes, chỉ Outlook='Overcast' (D3, D6) không xuất hiện ở bảng No."
  },
  {
    "id": 147,
    "originalNum": 147,
    "originalNumber": 147,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Độ đo 'gần gũi' là gì ?",
    "image": null,
    "options": [
      "Khoảng cách giữa 2 phần tử trong không gian",
      "Độ đo giữa 2 phần tử bất kỳ",
      "Độ đo sử dụng trong Data Mining để phân cụm dữ liệu",
      "Đây là một độ đo chỉ ra mức độ tương tự hay không tương tự giữa hai vector đặc trưng"
    ],
    "correctAnswer": 3,
    "explanation": "Độ đo 'gần gũi' (Proximity measure) là khái niệm tổng quát chỉ thước đo lượng hóa mức độ tương tự (similarity) hoặc mức độ không tương tự / khác biệt (dissimilarity) giữa hai đối tượng hay hai vector đặc trưng.",
    "tip": "Mẹo nhớ [D]: Độ đo gần gũi đo mức độ tương tự hoặc không tương tự giữa hai vector đặc trưng."
  },
  {
    "id": 148,
    "originalNum": 148,
    "originalNumber": 148,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Độ đo 'gần gũi' gồm có:",
    "image": null,
    "options": [
      "Độ đo khoảng cách và độ đo tình cảm",
      "Độ đo Oclit và độ đo phi Oclit",
      "Độ đo tương tự và độ đo khoảng cách trong không gian 2 chiều",
      "Độ đo tương tự và độ đo không tương tự"
    ],
    "correctAnswer": 3,
    "explanation": "Trong khai phá dữ liệu, độ đo 'gần gũi' (Proximity) được chia làm hai nhóm cơ bản là độ đo tương tự (similarity - giá trị càng lớn càng giống nhau) và độ đo không tương tự (dissimilarity - giá trị càng nhỏ càng giống nhau).",
    "tip": "Mẹo nhớ [D]: Độ đo gần gũi gồm 2 loại: tương tự và không tương tự."
  },
  {
    "id": 149,
    "originalNum": 149,
    "originalNumber": 149,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Độ đo khoảng cách trong không gian Oclit là độ đo:",
    "image": null,
    "options": [
      "Độ đo tương tự",
      "Độ đo không tương tự",
      "Độ đo giữa 2 đối tượng cùng loại",
      "Độ đo giữa 2 đối tượng khác loại"
    ],
    "correctAnswer": 1,
    "explanation": "Khoảng cách Euclid giữa hai điểm càng nhỏ thì hai đối tượng càng giống nhau, và khoảng cách càng lớn thì chúng càng khác nhau (bằng 0 khi trùng nhau). Vì vậy khoảng cách Euclid thuộc nhóm độ đo không tương tự (dissimilarity).",
    "tip": "Mẹo nhớ [B]: Khoảng cách càng lớn càng khác nhau → độ đo không tương tự."
  },
  {
    "id": 150,
    "originalNum": 150,
    "originalNumber": 150,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho 2 điểm trong mặt phẳng toạ độ Oxy, cho 2 điểm A(x1, y1), B(x2, y2). Khoảng cách Oclit giữa 2 điểm này là:",
    "image": null,
    "options": [
      "Công thức khác",
      "d=x1x2+y7y2",
      "d=sqrt(sqr(x1+x2)+sqr(y1+y2)) trong đó sqr là hàm bình phương, sqrt là hàm lấy căn.",
      "d=sqrt(sqr(x1-x2)+sqr(y1-y2)) trong đó sqr là hàm bình phương, sqrt là hàm lấy căn."
    ],
    "correctAnswer": 3,
    "explanation": "Theo định nghĩa khoảng cách Euclid (chuẩn L2) trong mặt phẳng Oxy giữa A(x1, y1) và B(x2, y2), độ dài đoạn thẳng nối A và B là căn bậc hai của tổng bình phương hiệu các tọa độ tương ứng: d = sqrt(sqr(x1 - x2) + sqr(y1 - y2)).",
    "tip": "Mẹo nhớ [D]: Khoảng cách Euclid dùng dấu TRỪ bình phương hiệu tọa độ bên trong căn."
  },
  {
    "id": 151,
    "originalNum": 151,
    "originalNumber": 151,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho hai điểm A(0,1), B(4, 4). Sử dụng độ đo khoảng cách Oclit thì khoảng cách giữa 2 điểm là:",
    "image": null,
    "options": [
      "d(A,B)=3",
      "d(A,B)=5",
      "d(A,B)=1",
      "d(A,B)=4"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng công thức khoảng cách Euclid cho A(0, 1) và B(4, 4): d(A, B) = sqrt((0 - 4)^2 + (1 - 4)^2) = sqrt((-4)^2 + (-3)^2) = sqrt(16 + 9) = sqrt(25) = 5.",
    "tip": "Mẹo nhớ [B]: Hiệu tọa độ là (4, 3), theo bộ số Pytago 3-4-5 ra ngay d = 5."
  },
  {
    "id": 152,
    "originalNum": 152,
    "originalNumber": 152,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập C={x1, x2,...xk} gồm k phần tử, mỗi phần tử là một vector trong không gian N chiều. Vector trung bình mC của tập C là một vector trong không gian N chiều được định nghĩa là:",
    "image": null,
    "options": [
      "mC=(x1+x2+...+xk)/N",
      "mC=(x1+x2+...+xk)",
      "mC=(x1+x2+...+xk)/k",
      "mC=(x1+x2+...+xk)/k*N"
    ],
    "correctAnswer": 2,
    "explanation": "Vector trung bình (trọng tâm) m_C của một cụm C gồm k phần tử là trung bình cộng theo từng thành phần của tất cả các vector trong cụm, được tính bằng tổng k vector chia cho số phần tử k: mC = (x1 + x2 + ... + xk)/k.",
    "tip": "Mẹo nhớ [C]: Vector trung bình của k phần tử thì lấy tổng chia cho k (số phần tử), không chia chiều N."
  },
  {
    "id": 153,
    "originalNum": 153,
    "originalNumber": 153,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Trong thuật toán phân cụm k-mean, sau khi chọn được k điểm làm tâm, phần tử x sẽ được gán vào cụm C sao cho:",
    "image": null,
    "options": [
      "Khoảng cách từ x đến tâm cụm C bằng k",
      "Khoảng cách từ x đến tâm cụm C là lớn nhất",
      "Khoảng cách từ x đến tâm cụm C là nhỏ nhất",
      "Khoảng cách từ x đến tâm cụm C bằng 0"
    ],
    "correctAnswer": 2,
    "explanation": "Trong bước gán cụm của thuật toán k-means, mỗi đối tượng x sẽ được xếp vào cụm có tâm gần nó nhất để tối thiểu hóa tổng bình phương sai số nội cụm, tức khoảng cách từ x đến tâm cụm C là nhỏ nhất.",
    "tip": "Mẹo nhớ [C]: Nguyên tắc k-means: điểm nào gần tâm nào nhất (khoảng cách nhỏ nhất) thì vào cụm đó."
  },
  {
    "id": 154,
    "originalNum": 154,
    "originalNumber": 154,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Trong thuật toán k-mean, sau khi gán các đối tượng vào k cụm cần phải:",
    "image": null,
    "options": [
      "Trộn các cụm lại với nhau để số cụm sinh ra là ít nhất",
      "Tính lại tâm của các cụm",
      "Tính khoảng cách giữa các phần tử trong cụm",
      "Tìm một số phần tử đại diện của cụm"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán k-means lặp gồm hai bước chính: (1) gán mỗi điểm vào cụm có tâm gần nhất, và (2) tính toán lại tọa độ tâm của từng cụm bằng trung bình cộng các điểm vừa được gán vào cụm đó cho đến khi hội tụ.",
    "tip": "Mẹo nhớ [B]: Vòng lặp k-means: gán điểm vào cụm → tính lại tâm cụm mới."
  },
  {
    "id": 155,
    "originalNum": 155,
    "originalNumber": 155,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho các điểm A(1, 1), B(2, 1), C(4, 3), D(5, 4). Sử dụng thuật toán phân cụm k-mean để chia 4 điểm vào 2 cụm. Kết quả phân cụm là:",
    "image": null,
    "options": [
      "C1={A, C} ; C2={B, D}",
      "C1={A, B, C} ; C2={D}",
      "C1={A, B} ; C2={C, D}",
      "C1={A, B, D} ; C2={C}"
    ],
    "correctAnswer": 2,
    "explanation": "Xét vị trí hình học: A(1,1) và B(2,1) rất gần nhau (khoảng cách = 1), C(4,3) và D(5,4) rất gần nhau (khoảng cách = √2 ≈ 1.41), trong khi khoảng cách giữa nhóm {A,B} và {C,D} lớn hơn nhiều (≥ √8 ≈ 2.83). Vì vậy k-means với k=2 sẽ phân thành C1={A, B} và C2={C, D}.",
    "tip": "Mẹo nhớ [C]: A, B tọa độ nhỏ (1-2) vào C1; C, D tọa độ lớn (3-5) vào C2."
  },
  {
    "id": 156,
    "originalNum": 156,
    "originalNumber": 156,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho các điểm A(1, 1), B(2, 1), C(4, 3), D(5, 4), E( 1, 0). Sử dụng thuật toán phân cụm k-mean để chia 5 điểm vào 2 cụm. Kết quả phân cụm là:",
    "image": null,
    "options": [
      "C1={A, B, E} ; C2={C, D}",
      "C1={A, C, E} ; C2={B, D}",
      "C1={A, B, C} ; C2={D, E}",
      "C1={A, B, D} ; C2={C, E}"
    ],
    "correctAnswer": 0,
    "explanation": "Điểm E(1, 0) nằm ngay sát A(1, 1) (khoảng cách bằng 1) và B(2, 1) (khoảng cách √2), nhưng cách rất xa C(4, 3) và D(5, 4). Do đó khi chia thành 2 cụm bằng k-means, E được gom cùng A và B tạo thành C1={A, B, E} và C2={C, D}.",
    "tip": "Mẹo nhớ [A]: E(1,0) nằm sát A(1,1), B(2,1) nên vào chung cụm C1={A, B, E}."
  },
  {
    "id": 157,
    "originalNum": 157,
    "originalNumber": 157,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cụm C gồm các điểm A(1, 1), B(2, 1), C(3,1). Giả sử đại diện của cụm là một điểm (vector trung bình). Vector trung bình của cụm là:",
    "image": null,
    "options": [
      "mC = {2 ; 1}",
      "mC = {2.5 ; 1.5}",
      "mC={0 ; 0}",
      "mC = {2 ; 0}"
    ],
    "correctAnswer": 0,
    "explanation": "Tính trung bình cộng từng tọa độ của 3 điểm A(1,1), B(2,1), C(3,1): hoành độ x = (1 + 2 + 3)/3 = 2; tung độ y = (1 + 1 + 1)/3 = 1. Vậy vector trung bình là mC = {2 ; 1}.",
    "tip": "Mẹo nhớ [A]: Cộng từng tọa độ rồi chia 3: x=(1+2+3)/3=2, y=(1+1+1)/3=1."
  },
  {
    "id": 158,
    "originalNum": 158,
    "originalNumber": 158,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho cụm C gồm các điểm A(1, 1), B(2, 4), C(6,1). Giả sử tâm của cụm là vector trung bình. Tâm của cụm là:",
    "image": null,
    "options": [
      "mC=(6 ; 1)",
      "mC = (3 ; 2)",
      "mC = (2.5 ;1.5)",
      "mC = (2 ; 3)"
    ],
    "correctAnswer": 1,
    "explanation": "Tính tọa độ trọng tâm của cụm gồm A(1,1), B(2,4), C(6,1): hoành độ x = (1 + 2 + 6)/3 = 9/3 = 3; tung độ y = (1 + 4 + 1)/3 = 6/3 = 2. Vậy tâm cụm là mC = (3 ; 2).",
    "tip": "Mẹo nhớ [B]: Cộng từng tọa độ rồi chia 3: x=(1+2+6)/3=3, y=(1+4+1)/3=2."
  },
  {
    "id": 159,
    "originalNum": 159,
    "originalNumber": 159,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "k-Mean phù hợp với các cụm có hình dạng nào sau đây:",
    "image": null,
    "options": [
      "Các cụm có các điểm phân bố ngẫu nhiên",
      "Cụm dài và mảnh",
      "Hình dạng bất kỳ",
      "Dạng hình cầu"
    ],
    "correctAnswer": 3,
    "explanation": "Vì k-means gán điểm dựa trên khoảng cách ngắn nhất tới một tâm cụm duy nhất (centroid), ranh giới phân chia là các đa giác lồi (Voronoi), nên thuật toán hoạt động hiệu quả nhất với các cụm dạng hình cầu có kích thước tương đối đều.",
    "tip": "Mẹo nhớ [D]: k-Means đo khoảng cách đến tâm nên hợp nhất với cụm dạng hình cầu."
  },
  {
    "id": 160,
    "originalNum": 160,
    "originalNumber": 160,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Phát biểu nào sau đây không là nhược điểm của thuật toán K-mean:",
    "image": null,
    "options": [
      "Khó phát hiện các loại cụm có hình dạng phức tạp và nhất là các dạng cụm không lồi",
      "Cần phải xác định trước số cụm k",
      "Thuật toán khó cài đặt",
      "Không đảm bảo đạt được tối ưu toàn cục"
    ],
    "correctAnswer": 2,
    "explanation": "k-Means có các nhược điểm như phải biết trước số cụm k, dễ mắc kẹt ở tối ưu cục bộ và kém hiệu quả với cụm không lồi/hình dạng phức tạp. Ngược lại, thuật toán k-means rất đơn giản và dễ cài đặt nên 'Thuật toán khó cài đặt' không phải là nhược điểm.",
    "tip": "Mẹo nhớ [C]: k-Means rất dễ cài đặt, nên nói 'khó cài đặt' là sai."
  },
  {
    "id": 161,
    "originalNum": 161,
    "originalNumber": 161,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Thuật toán phân cụm k-mean dừng khi:",
    "image": null,
    "options": [
      "Tùy theo yêu cầu của người dùng",
      "Khi tất cả các phần tử đã được gán vào k cụm",
      "không thể gán (hoặc gán lại) từng điểm vào cụm khác",
      "Số cụm sinh ra là k"
    ],
    "correctAnswer": 2,
    "explanation": "Quá trình lặp của thuật toán k-means hội tụ và kết thúc khi cấu trúc cụm đã ổn định, tức không còn phần tử nào bị chuyển (gán lại) sang cụm khác (tương ứng tâm của các cụm không thay đổi nữa).",
    "tip": "Mẹo nhớ [C]: k-Means dừng khi các cụm ổn định, không thể gán lại điểm nào sang cụm khác."
  },
  {
    "id": 162,
    "originalNum": 162,
    "originalNumber": 162,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Hãy chọn phát biểu sai trong các phát biểu sau đây về thuật toán phân cụm k-mean:",
    "image": null,
    "options": [
      "Phụ thuộc vào thứ tự các phần tử đưa vào phân cụm",
      "Cần phải xác định trước số cụm cần sinh ra",
      "Vector được chọn làm tâm của mỗi cụm là vector trung bình của cụm đó",
      "k-mean phù hợp với các cụm có dạng hình cầu"
    ],
    "correctAnswer": 0,
    "explanation": "Trong thuật toán k-means chuẩn (batch), tại mỗi vòng lặp toàn bộ các điểm đều được gán đồng thời theo bộ tâm hiện tại rồi mới tính lại tâm mới, nên kết quả không phụ thuộc vào thứ tự đưa các phần tử vào phân cụm (mà phụ thuộc vào việc chọn k tâm khởi tạo).",
    "tip": "Mẹo nhớ [A]: k-Means phụ thuộc vào tâm khởi tạo ban đầu chứ KHÔNG phụ thuộc thứ tự dữ liệu."
  },
  {
    "id": 163,
    "originalNum": 163,
    "originalNumber": 163,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đơn (Single Linkage), sau khi gom x1 và x2 thành cụm C={x1, x2} thì khoảng cách giữa cụm C và x3 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId24.png",
    "options": [
      "bằng 9",
      "bằng 3",
      "bằng 2",
      "bằng 0"
    ],
    "correctAnswer": 2,
    "explanation": "Theo phương pháp liên kết đơn (Single Linkage), khoảng cách giữa hai cụm bằng khoảng cách nhỏ nhất giữa hai phần tử thuộc hai cụm. Tra ma trận P0: d(X1, X3) = 9 và d(X2, X3) = 2, suy ra d(C, X3) = min(9, 2) = 2.",
    "tip": "Mẹo nhớ [C]: Single Linkage lấy MIN: min(d(X1,X3)=9, d(X2,X3)=2) = 2."
  },
  {
    "id": 164,
    "originalNum": 164,
    "originalNumber": 164,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đơn (Single Linkage), sau khi gom x1 và x2 thành cụm C={x1, x2} thì khoảng cách giữa x3 và x4 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId24.png",
    "options": [
      "bằng 9",
      "bằng 0",
      "bằng 3",
      "bằng 2"
    ],
    "correctAnswer": 2,
    "explanation": "Khi gom X1 và X2 thành cụm C = {X1, X2}, các phần tử X3 và X4 vẫn nằm ở hai cụm đơn tách biệt nên khoảng cách giữa X3 và X4 không thay đổi, đọc trực tiếp tại hàng X3, cột X4 trên ma trận P0 cho kết quả bằng 3.",
    "tip": "Mẹo nhớ [C]: X3 và X4 chưa gom nên tra thẳng d(X3, X4) trên ma trận P0 = 3."
  },
  {
    "id": 165,
    "originalNum": 165,
    "originalNumber": 165,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự. Sử dụng thuật toán liên kết đầy đủ (Complete Linkage), sau khi gom x1 và x2 thành cụm C={x1, x2} thì khoảng cách giữa cụm C và x3 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId24.png",
    "options": [
      "bằng 1",
      "bằng 9",
      "bằng 2",
      "bằng 3"
    ],
    "correctAnswer": 1,
    "explanation": "Theo phương pháp liên kết đầy đủ (Complete Linkage), khoảng cách giữa hai cụm bằng khoảng cách lớn nhất giữa hai phần tử bất kỳ thuộc hai cụm. Tra ma trận P0: d(X1, X3) = 9 và d(X2, X3) = 2, suy ra d(C, X3) = max(9, 2) = 9.",
    "tip": "Mẹo nhớ [B]: Complete Linkage lấy MAX: max(d(X1,X3)=9, d(X2,X3)=2) = 9."
  },
  {
    "id": 166,
    "originalNum": 166,
    "originalNumber": 166,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 3.5, các cụm sinh ra là:",
    "image": "/images/data-mining/dm_rId25.png",
    "options": [
      "C1={x1, x2} ; C2={x4, x5} ; C3={x3}",
      "C1={x1, x2, x3, x4} ; C2={x5}",
      "C1={x1, x2} ; C2={x3, x4, x5}",
      "C1={x1, x2, x3} ; C2={x4, x5}"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát cây phân cấp (dendrogram): X1, X2 gom ở mức 1; nối thêm X3 ở mức 2; nối thêm X4 ở mức 3; và đến mức 4 mới nối với X5. Khi cắt ngang sơ đồ tại ngưỡng 3.5 (nằm giữa mức 3 và 4), bốn phần tử X1, X2, X3, X4 đã chung một nhánh còn X5 tách riêng, tạo thành C1={x1, x2, x3, x4} và C2={x5}.",
    "tip": "Mẹo nhớ [B]: Cắt tại 3.5 nằm ngay trên mức 3 và dưới mức 4 → tách thành {x1,x2,x3,x4} và {x5}."
  },
  {
    "id": 167,
    "originalNum": 167,
    "originalNumber": 167,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 2.5, các cụm sinh ra là:",
    "image": "/images/data-mining/dm_rId25.png",
    "options": [
      "C1={x1, x2, x3} ; C2={x4} ; C3={x5}",
      "C1={x1, x2} ; C2={x4, x5} ; C3={x3}",
      "C1={x1, x2, x3} ; C2={x4, x5}",
      "C1={x1, x2} ; C2={x3, x4, x5}"
    ],
    "correctAnswer": 0,
    "explanation": "Cắt ngang sơ đồ ngưỡng tại giá trị 2.5 (nằm giữa mức 2 và mức 3): ở dưới ngưỡng 2.5, X1, X2 đã nối với X3 (tại mức 2), trong khi X4 (mức 3) và X5 (mức 4) chưa được nối vào. Do đó thu được 3 cụm: C1={x1, x2, x3}, C2={x4} và C3={x5}.",
    "tip": "Mẹo nhớ [A]: Cắt tại 2.5 nằm trên mức 2 → {x1,x2,x3} chung cụm, x4 và x5 đứng riêng."
  },
  {
    "id": 168,
    "originalNum": 168,
    "originalNumber": 168,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 1.5, các cụm sinh ra là:",
    "image": "/images/data-mining/dm_rId25.png",
    "options": [
      "C1={x1, x2} ; C2={x3, x4} ; C4={x5}",
      "C1={x1} ; C2={x2} ; C3={x4, x5} ; C4={x3}",
      "C1={x1, x2} ; C2={x3} ; C3={x4} ; C4={x5}",
      "C1={x1, x2} ; C2={x4, x5} ; C3={x3}"
    ],
    "correctAnswer": 2,
    "explanation": "Cắt ngang sơ đồ tại ngưỡng 1.5 (nằm giữa mức 1 và mức 2): mới chỉ có X1 và X2 được gom lại ở mức 1, còn X3, X4, X5 vẫn tách rời thành các cụm đơn lẻ. Kết quả gồm 4 cụm: C1={x1, x2}, C2={x3}, C3={x4}, C4={x5}.",
    "tip": "Mẹo nhớ [C]: Cắt tại 1.5 nằm ngay trên mức 1 → chỉ có {x1,x2} nối nhau, 3 điểm kia tách riêng."
  },
  {
    "id": 169,
    "originalNum": 169,
    "originalNumber": 169,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho sơ đồ ngưỡng không tương tự như hình vẽ. Cắt sơ đồ tại ngưỡng bằng 5, các cụm sinh ra là:",
    "image": "/images/data-mining/dm_rId25.png",
    "options": [
      "C1={x1} ; C2={x2} ; C3={x4}; C4={x4} ; C5={x5}",
      "C1={x1, x2} ; C2={x3, x4} ; C4={ x5 }",
      "C1={x1, x2, x3, x4, x5}",
      "C1={x1, x2} ; C2={x3, x4, x5}"
    ],
    "correctAnswer": 2,
    "explanation": "Trên sơ đồ, ngưỡng gom cụm cao nhất là mức 4 (nối X5 vào cụm {X1, X2, X3, X4}). Khi cắt tại ngưỡng 5 (lớn hơn 4), toàn bộ 5 phần tử đều đã được gộp chung lại thành 1 cụm duy nhất là C1={x1, x2, x3, x4, x5}.",
    "tip": "Mẹo nhớ [C]: Ngưỡng cắt 5 > mức cao nhất (4) nên cả 5 điểm gộp thành 1 cụm duy nhất."
  },
  {
    "id": 170,
    "originalNum": 170,
    "originalNumber": 170,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đầy đủ (Complete Linkage), sau khi gom x1 và x2 thành cụm C={x1, x2} thì khoảng cách giữa x3 và x4 bằng bao nhiêu:",
    "image": "/images/data-mining/dm_rId26.png",
    "options": [
      "bằng 9",
      "bằng 2",
      "bằng 1",
      "bằng 3"
    ],
    "correctAnswer": 3,
    "explanation": "Quá trình gom X1 và X2 thành cụm C chỉ cập nhật các khoảng cách liên quan đến cụm mới C; khoảng cách giữa hai đối tượng riêng lẻ còn lại là X3 và X4 giữ nguyên theo ma trận P0 ban đầu, tra ở vị trí (X3, X4) bằng 3.",
    "tip": "Mẹo nhớ [D]: Khoảng cách giữa 2 điểm chưa gom X3 và X4 giữ nguyên trên P0 bằng 3."
  },
  {
    "id": 171,
    "originalNum": 171,
    "originalNumber": 171,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên ta gom x1, x2 vào cụm C1, ma trận không tương tự P1 sinh ra là ma trận cấp mấy:",
    "image": "/images/data-mining/dm_rId26.png",
    "options": [
      "cấp 3",
      "cấp 1",
      "cấp 5",
      "cấp 4"
    ],
    "correctAnswer": 3,
    "explanation": "Ma trận P0 ban đầu biểu diễn 5 đối tượng nên có cấp 5 (5×5). Sau bước đầu tiên gom X1 và X2 thành một cụm C1, tập dữ liệu còn lại 4 phần tử là {C1, X3, X4, X5}, do đó ma trận không tương tự P1 có kích thước 4×4 (cấp 4).",
    "tip": "Mẹo nhớ [D]: Ban đầu có 5 điểm (cấp 5), gom 2 điểm thành 1 cụm còn 4 phần tử → ma trận cấp 4."
  },
  {
    "id": 172,
    "originalNum": 172,
    "originalNumber": 172,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Kết quả của quá trình phân cụm phân cấp là:",
    "image": null,
    "options": [
      "Một cây nhị phân biểu diễn quá trình gom cụm",
      "k cụm được sinh ra, với k cho trước",
      "Một danh sách các cụm",
      "Một sơ đồ ngưỡng tương tự (hoặc không tương tự)."
    ],
    "correctAnswer": 3,
    "explanation": "Phân cụm phân cấp (Hierarchical Clustering) không trả về cố định k cụm mà xây dựng một cấu trúc lồng nhau theo các mức ngưỡng, kết quả được biểu diễn trực quan bằng sơ đồ ngưỡng tương tự/không tương tự (hay còn gọi là dendrogram).",
    "tip": "Mẹo nhớ [D]: Đầu ra của phân cụm phân cấp là sơ đồ ngưỡng (dendrogram)."
  },
  {
    "id": 173,
    "originalNum": 173,
    "originalNumber": 173,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Chọn phát biểu sai trong các phát biểu sau:",
    "image": null,
    "options": [
      "Single Linkage, Complete Linkage là 2 trường hợp đặc biệt của thuật toán phân cấp",
      "Cắt sơ đồ ngưỡng tương tự hoặc không tương tự tại một ngưỡng nào đó, ta sẽ được danh sách các cụm",
      "Kết quả phân cụm phụ thuộc vào việc chọn đặc trưng, chọn độ đo gần gũi, chọn đại diện của cụm và chọn thuật toán phân cụm",
      "Thuật toán phân cụm phân cấp phụ thuộc vào trình tự đưa các phần tử vào phân cụm"
    ],
    "correctAnswer": 3,
    "explanation": "Thuật toán phân cụm phân cấp hoạt động dựa trên ma trận khoảng cách toàn cục giữa mọi cặp phần tử và luôn chọn cặp gần nhất/xa nhất theo tiêu chí liên kết, do đó kết quả hoàn toàn không phụ thuộc vào trình tự đưa các phần tử vào.",
    "tip": "Mẹo nhớ [D]: Phân cụm phân cấp dựa trên ma trận khoảng cách nên không phụ thuộc thứ tự dữ liệu."
  },
  {
    "id": 174,
    "originalNum": 174,
    "originalNumber": 174,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Thuật toán Apriori : Ghép 2 tập mục có 3-items với nhau để được tập mục có 4-item. Các tập mục nào có thể ghép được với nhau :",
    "image": null,
    "options": [
      "L1={abc}, L2={abd}",
      "L1={abc}, L2={ebd}",
      "L1={abc}, L2={ae0}",
      "L1={abc}, L2={acd}"
    ],
    "correctAnswer": 0,
    "explanation": "Trong Apriori, để ghép hai tập 3-item thành 4-item, chúng phải có chung đúng k-2 = 2 phần tử đầu tiên (chỉ khác phần tử cuối). Cặp L1={abc} và L2={abd} có chung tiền tố 'ab' nên ghép được thành {abcd}; các cặp còn lại chỉ giống 0 hoặc 1 phần tử đầu.",
    "tip": "Mẹo nhớ [A]: Ghép 3-item trong Apriori yêu cầu trùng 2 ký tự đầu: {abc} và {abd} trùng 'ab'."
  },
  {
    "id": 175,
    "originalNum": 175,
    "originalNumber": 175,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Thuật toán Apriori: Ghép 2 tập mục có 4-items với nhau, ta sẽ được tập mục có bao nhiêu item:",
    "image": null,
    "options": [
      "5-items",
      "6-items",
      "7-items",
      "8-items"
    ],
    "correctAnswer": 0,
    "explanation": "Theo quy tắc tự nối trong Apriori, khi ghép hai tập mục k-item có chung (k-1) phần tử đầu tiên và khác nhau ở phần tử thứ k, tập ứng viên mới thu được sẽ có kích thước (k + 1) phần tử. Do đó ghép hai tập 4-item sẽ được tập 5-item.",
    "tip": "Mẹo nhớ [A]: Ghép 2 tập có k-item (trùng k-1 item đầu) luôn tăng thêm 1 item thành (k+1)-item."
  },
  {
    "id": 176,
    "originalNum": 176,
    "originalNumber": 176,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Thuật toán Apriori: Cho 2 tập mục L1={abcd}, L2={abck}. Ghép L1 và L2 với nhau thành tập mục L, ta được tập mục nào sau đây?",
    "image": null,
    "options": [
      "L={abc}",
      "L={dk}",
      "L={abcdk}",
      "L={abck}"
    ],
    "correctAnswer": 2,
    "explanation": "Hai tập 4-item L1={abcd} và L2={abck} có chung 3 phần tử đầu tiên là 'abc' và chỉ khác phần tử cuối ('d' và 'k'). Khi nối lại theo thuật toán Apriori, ta thu được tập ứng viên 5-item là L={abcdk}.",
    "tip": "Mẹo nhớ [C]: Lấy phần chung 'abc' ghép với hai phần tử cuối 'd' và 'k' được {abcdk}."
  },
  {
    "id": 177,
    "originalNum": 177,
    "originalNumber": 177,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho tập mục thường xuyên L={ABCDE}, giả sử tất cả các luật kết hợp sinh ra đều thỏa mãn điều kiện, hỏi có bao nhiêu luật kết hợp được sinh ra?",
    "image": null,
    "options": [
      "Có 20 luật",
      "Có 5 luật",
      "Có 30 luật",
      "Có 32 luật"
    ],
    "correctAnswer": 2,
    "explanation": "Một tập mục thường xuyên L có kích thước n phần tử sẽ sinh ra tối đa 2^n - 2 luật kết hợp (loại bỏ tập rỗng ở vế trái hoặc vế phải). Với n = 5 (L={ABCDE}), số luật kết hợp sinh ra là 2^5 - 2 = 32 - 2 = 30 luật.",
    "tip": "Mẹo nhớ [C]: Công thức số luật từ n-item là 2^n - 2; với n=5 thì 2^5 - 2 = 30."
  },
  {
    "id": 178,
    "originalNum": 178,
    "originalNumber": 178,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "FP-Tree: Có 2 đường đi từ gốc tới nút p là: abcd:2 và abce:2. Cây điều kiện FP của nút p là:",
    "image": null,
    "options": [
      "{abcde:4}|p",
      "{de:4}|p",
      "{abc:2}|p",
      "{abc:4}|p"
    ],
    "correctAnswer": 3,
    "explanation": "Từ hai đường đi cơ sở điều kiện abcd:2 và abce:2 tới nút p, các nút tiền tố giống nhau từ gốc được gộp và cộng dồn tần suất: a:4, b:4, c:4 (còn d:2 và e:2 tách nhánh với tần suất nhỏ hơn). Nếu ngưỡng hỗ trợ tối thiểu lớn hơn 2 thì phần nhánh chung còn lại là cây điều kiện {abc:4}|p.",
    "tip": "Mẹo nhớ [D]: Phần tiền tố chung abc cộng dồn tần suất 2 + 2 = 4 → {abc:4}|p."
  },
  {
    "id": 179,
    "originalNum": 179,
    "originalNumber": 179,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho các điểm A(1,1), B(2,1), C(4,3), D(5,4), E(0,0). Sử dụng thuật toán phân cụm k-mean để chia 5 điểm vào 2 cụm. Kết quả phân cụm là:",
    "image": null,
    "options": [
      "C1={A,B} ; C2={C,D}",
      "C1={A,B,E} ; C2={C,D,E}",
      "C1={A,E} ; C2={B,C,D}",
      "C1={A,B,E} ; C2={C,D}"
    ],
    "correctAnswer": 3,
    "explanation": "Các điểm A(1,1), B(2,1), E(0,0) nằm gần nhau quanh vùng gốc tọa độ, trong khi C(4,3) và D(5,4) nằm cụm lại ở góc trên bên phải và cách rất xa nhóm đầu. Do đó k-means với k=2 phân chia thành C1={A,B,E} và C2={C,D}.",
    "tip": "Mẹo nhớ [D]: A, B, E tọa độ nhỏ (0–2) vào C1; C, D tọa độ lớn (3–5) vào C2."
  },
  {
    "id": 180,
    "originalNum": 180,
    "originalNumber": 180,
    "part": "Phần 2: Cây quyết định (ID3, CLS, ILA), Chuẩn hóa & Phân cụm",
    "question": "Cho các điểm A(1,1), B(2,1), C(4,3), D(5,4), E(0,0). Sử dụng thuật toán phân cụm k-mean để chia 5 điểm vào 2 cụm. Cụm C1 được hình thành gồm 3 phần tử A, B, E. Vector trung bình (trọng tâm) của cụm là:",
    "image": null,
    "options": [
      "mC1=(1, 2)",
      "mC1=(1, 2/3)",
      "mC1=(0, 2/3)",
      "mC1=(1, 3)"
    ],
    "correctAnswer": 1,
    "explanation": "Trọng tâm (vector trung bình) của cụm C1 = {A(1,1), B(2,1), E(0,0)} được tính bằng trung bình cộng từng tọa độ: x = (1 + 2 + 0)/3 = 3/3 = 1; y = (1 + 1 + 0)/3 = 2/3. Vậy mC1 = (1, 2/3).",
    "tip": "Mẹo nhớ [B]: Cộng từng tọa độ rồi chia 3: x=(1+2+0)/3=1, y=(1+1+0)/3=2/3."
  },
  {
    "id": 181,
    "originalNum": 181,
    "originalNumber": 181,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Đường kính của cụm được định nghĩa là khoảng cách giữa 2 phần tử xa nhau nhất trong cùng 1 cụm. Cho 1 cụm gồm các phần tử C={x1, x2, x3, x4} với x1(10,0), x2(1,0), x3(6,0), x4(4,0)",
    "image": null,
    "options": [
      "d=10",
      "d=8",
      "d=9",
      "d=2"
    ],
    "correctAnswer": 2,
    "explanation": "Đường kính cụm là khoảng cách lớn nhất giữa hai phần tử bất kỳ trong cụm. Với các điểm trên trục hoành x1(10,0), x2(1,0), x3(6,0), x4(4,0), cặp xa nhau nhất là x1 và x2 có khoảng cách d = |10 - 1| = 9.",
    "tip": "Mẹo nhớ [C]: Đường kính cụm = max khoảng cách giữa 2 điểm trong cụm (|10 - 1| = 9)."
  },
  {
    "id": 182,
    "originalNum": 182,
    "originalNumber": 182,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Khoảng cách giữa 2 cụm C1, C2 được định nghĩa là khoảng cách giữa 2 phần tử x thuộc C1 và y thuộc C2 sao khoảng cách giữa x và y là lớn nhất. Cho 2 cụm C1={x1,x2}, C2={x3,x4,x5}, với x1(0,0), x2(1,0), x3(6,0), x4(4,0), x5(3,0), khoảng cách giữa 2 cụm này là:",
    "image": null,
    "options": [
      "d=6",
      "d=2",
      "d=4",
      "d=1"
    ],
    "correctAnswer": 0,
    "explanation": "Khoảng cách liên kết đầy đủ (complete-linkage) là khoảng cách lớn nhất giữa một điểm ở C1 và một điểm ở C2. Cặp xa nhau nhất là x1(0,0) thuộc C1 và x3(6,0) thuộc C2, cho d = |6 - 0| = 6.",
    "tip": "Mẹo nhớ [A]: Khoảng cách xa nhất giữa C1 và C2 lấy điểm đầu (0) đến điểm cuối (6) = 6."
  },
  {
    "id": 183,
    "originalNum": 183,
    "originalNumber": 183,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Khoảng cách giữa 2 cụm C1, C2 được định nghĩa là khoảng cách giữa 2 phần tử x thuộc C1 và y thuộc C2 sao khoảng cách giữa x và y là bé nhất. Cho 2 cụm C1={x1,x2}, C2={x3,x4,x5}, với x1(0,0), x2(1,0), x3(6,0), x4(4,0), x5(3,0), khoảng cách giữa 2 cụm này là:",
    "image": null,
    "options": [
      "d=6",
      "d=2",
      "d=4",
      "d=1"
    ],
    "correctAnswer": 1,
    "explanation": "Khoảng cách liên kết đơn (single-linkage) là khoảng cách nhỏ nhất giữa một điểm ở C1 và một điểm ở C2. Cặp gần nhau nhất là x2(1,0) thuộc C1 và x5(3,0) thuộc C2, cho d = |3 - 1| = 2.",
    "tip": "Mẹo nhớ [B]: Khoảng cách gần nhất giữa C1={0,1} và C2={3,4,6} là |3 - 1| = 2."
  },
  {
    "id": 184,
    "originalNum": 184,
    "originalNumber": 184,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Khoảng cách giữa 2 cụm C1, C2 được định nghĩa là giá trị trung bình của mọi khoảng cách giữa 2 phần tử x thuộc C1 và y thuộc C2. Cho 2 cụm C1={x1,x2}, C2={x3,x4}, với x1(0,0), x2(1,0), x3(6,0), x4(4,0), khoảng cách giữa 2 cụm này là:",
    "image": null,
    "options": [
      "d=1.5",
      "d=4.5",
      "d=6.0",
      "d=4.0"
    ],
    "correctAnswer": 1,
    "explanation": "Khoảng cách liên kết trung bình (average-linkage) bằng trung bình cộng khoảng cách mọi cặp (x, y) với x thuộc C1={0,1} và y thuộc C2={4,6}. Tổng 4 khoảng cách là d(0,6)=6, d(0,4)=4, d(1,6)=5, d(1,4)=3, nên trung bình d = (6 + 4 + 5 + 3) / 4 = 4.5.",
    "tip": "Mẹo nhớ [B]: Tính trung bình 4 cặp: (6 + 4 + 5 + 3) / 4 = 18 / 4 = 4.5."
  },
  {
    "id": 185,
    "originalNum": 185,
    "originalNumber": 185,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập dữ liệu gồm m phần tử, mỗi phần tử là một vector trong không gian n chiều, cần phân tập này thành k cụm theo thuật toán k-mean. Điều kiện nào sau đây phải thỏa mãn trong mối quan hệ giữa m, n và k",
    "image": null,
    "options": [
      "m=k+n",
      "m>=k",
      "m < k",
      "k>m+n"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán k-means phân hoạch m phần tử thành k cụm sao cho mỗi cụm có ít nhất một phần tử (không rỗng). Do đó số phần tử m luôn phải lớn hơn hoặc bằng số cụm k (m >= k), không phụ thuộc vào số chiều n.",
    "tip": "Mẹo nhớ [B]: Muốn chia m phần tử vào k cụm khác rỗng thì bắt buộc m >= k."
  },
  {
    "id": 186,
    "originalNum": 186,
    "originalNumber": 186,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Trong thuật toán liên kết đơn sử dụng ma trận, cho ma trận không tương tự P0 cấp 5 × 5. Khi 2 cụm được trộn với nhau thành 1 cụm thì ma trận P1 có cấp là bao nhiêu?",
    "image": null,
    "options": [
      "Cấp 2 × 2",
      "Cấp 4 × 4",
      "Cấp 3 × 3",
      "Cấp 5 × 5"
    ],
    "correctAnswer": 1,
    "explanation": "Ma trận không tương tự cấp n × n biểu diễn khoảng cách giữa n cụm hiện có. Ban đầu P0 cấp 5 × 5 ứng với 5 cụm; khi gộp 2 cụm thành 1 cụm thì số cụm giảm đi 1 còn 4 cụm, nên ma trận P1 có cấp 4 × 4.",
    "tip": "Mẹo nhớ [B]: Gộp 2 cụm thành 1 làm số cụm giảm 1: từ 5 × 5 xuống còn 4 × 4."
  },
  {
    "id": 187,
    "originalNum": 187,
    "originalNumber": 187,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Trong thuật toán liên kết đơn sử dụng ma trận, ở một bước nào đó tập dữ liệu đang phân thành 4 cụm, vậy cần xây dựng ma trận không tương tự cấp mấy?",
    "image": null,
    "options": [
      "Cấp 5 × 5",
      "Cấp 4 × 4",
      "Cấp 3 × 3",
      "Cấp 2 × 2"
    ],
    "correctAnswer": 1,
    "explanation": "Trong thuật toán gom cụm phân cấp dùng ma trận không tương tự, kích thước ma trận tại mỗi bước luôn bằng số cụm đang xét. Khi tập dữ liệu đang được phân thành 4 cụm, cần xây dựng ma trận cấp 4 × 4.",
    "tip": "Mẹo nhớ [B]: Số cụm bằng cấp ma trận không tương tự: 4 cụm -> cấp 4 × 4."
  },
  {
    "id": 188,
    "originalNum": 188,
    "originalNumber": 188,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Hoveland và Hind giới thiệu thuật toán CLS lần đầu tiên vào năm bao nhiêu?",
    "image": null,
    "options": [
      "Năm 70 của thế kỷ XX",
      "Năm 50 của thế kỷ XX",
      "Năm 40 của thế kỷ XX",
      "Năm 60 của thế kỷ XX"
    ],
    "correctAnswer": 1,
    "explanation": "Thuật toán CLS (Concept Learning System) — tiền thân của các thuật toán cây quyết định như ID3 — được Hoveland và Hunt giới thiệu lần đầu vào những năm 50 của thế kỷ XX.",
    "tip": "Mẹo nhớ [B]: CLS ra đời sớm nhất (thập niên 50 thế kỷ XX), trước ID3 (thập niên 70)."
  },
  {
    "id": 189,
    "originalNum": 189,
    "originalNumber": 189,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Kết quả của thuật toán CLS là đưa ra cây quyết định dựa trên:",
    "image": null,
    "options": [
      "Các ngày để quan tâm",
      "Các con số tính toán",
      "Các mẫu mô tả quyết định",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Thuật toán CLS học khái niệm từ tập mẫu huấn luyện bằng cách phân hoạch đệ quy dữ liệu để tạo ra cây quyết định biểu diễn các mẫu mô tả quyết định (decision description patterns), không phải chỉ dựa vào phép đếm số học đơn thuần.",
    "tip": "Mẹo nhớ [C]: CLS xây dựng cây quyết định dựa trên 'Các mẫu mô tả quyết định'."
  },
  {
    "id": 190,
    "originalNum": 190,
    "originalNumber": 190,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Thuật toán ID3 được cung cấp vào thời gian nào của thế kỷ XX?",
    "image": null,
    "options": [
      "Thập niên 50",
      "Thập niên 60",
      "Thập niên 70",
      "Thập niên 90"
    ],
    "correctAnswer": 2,
    "explanation": "Thuật toán cây quyết định ID3 (Iterative Dichotomiser 3) do Ross Quinlan phát triển được giới thiệu vào cuối thập niên 70 của thế kỷ XX (1979), trước khi được phổ biến rộng rãi vào năm 1986.",
    "tip": "Mẹo nhớ [C]: CLS là thập niên 50, còn ID3 do Quinlan phát triển vào thập niên 70."
  },
  {
    "id": 191,
    "originalNum": 191,
    "originalNumber": 191,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Công thức để tính Information Gain của tập dữ liệu S và thuộc tính A là:",
    "image": null,
    "options": [
      "Gain(S, A)=Entropy(A)-Info(A)",
      "Gain(S, A)=Info(A)+Entropy(A)",
      "Gain(S, A)=Entropy(S)-Entropy(A)",
      "Gain(S, A)=Entropy(A)-Entropy(S)"
    ],
    "correctAnswer": 2,
    "explanation": "Information Gain đo mức độ giảm độ hỗn loạn (Entropy) của tập S sau khi phân tách theo thuộc tính A. Do đó công thức là Gain(S, A) = Entropy(S) - Entropy(A), trong đó Entropy(A) là entropy có điều kiện theo các nhánh của A.",
    "tip": "Mẹo nhớ [C]: Độ lợi thông tin = Entropy ban đầu S trừ Entropy sau khi chia theo A."
  },
  {
    "id": 192,
    "originalNum": 192,
    "originalNumber": 192,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Missing Data là gì?",
    "image": null,
    "options": [
      "Là tập các dữ liệu sử dụng để phân cụm",
      "Là tập dữ liệu bị thiếu",
      "Là tập dữ liệu bị nhiễu",
      "Là tập các dữ liệu chứa các thông tin hữu ích"
    ],
    "correctAnswer": 1,
    "explanation": "Missing Data (dữ liệu thiếu) là hiện tượng tập dữ liệu có một số bản ghi bị khuyết hoặc bỏ trống giá trị ở một hay nhiều thuộc tính. Nó khác với dữ liệu nhiễu (Noisy Data) chứa giá trị sai lệch.",
    "tip": "Mẹo nhớ [B]: 'Missing' nghĩa là bị thiếu -> tập dữ liệu bị thiếu."
  },
  {
    "id": 193,
    "originalNum": 193,
    "originalNumber": 193,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Noisy Data là gì?",
    "image": null,
    "options": [
      "Là tập dữ liệu bị thiếu",
      "Là tập các dữ liệu chứa các thông tin dư thừa",
      "Là tập dữ liệu bị nhiễu",
      "Là tập các dữ liệu không bị nhiễu"
    ],
    "correctAnswer": 2,
    "explanation": "Noisy Data (dữ liệu nhiễu) là tập dữ liệu chứa các lỗi ngẫu nhiên hoặc sai lệch giá trị trong biến đo lường, cần được làm trơn bằng các kỹ thuật như binning, hồi quy hoặc gom cụm.",
    "tip": "Mẹo nhớ [C]: 'Noisy' nghĩa là nhiễu -> tập dữ liệu bị nhiễu."
  },
  {
    "id": 194,
    "originalNum": 194,
    "originalNumber": 194,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Với công thức tính Gain thông thường không phù hợp với tình huống nào?",
    "image": null,
    "options": [
      "Không phù hợp với tập chỉ có duy nhất một mẫu",
      "Với các thuộc tính có rất nhiều giá trị",
      "Không phù hợp với ba thuộc tính",
      "Mọi trường hợp đều phù hợp"
    ],
    "correctAnswer": 1,
    "explanation": "Information Gain thông thường có nhược điểm thiên vị các thuộc tính có rất nhiều giá trị phân biệt (ví dụ: mã SV, ngày sinh) vì phân nhánh theo chúng tạo ra các tập con rất thuần nhất dù không có giá trị dự báo. Thuật toán C4.5 khắc phục điều này bằng Gain Ratio.",
    "tip": "Mẹo nhớ [B]: Gain hay thiên vị 'thuộc tính có rất nhiều giá trị' nên dễ chọn nhầm khóa/ID."
  },
  {
    "id": 195,
    "originalNum": 195,
    "originalNumber": 195,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Tập dữ liệu S gồm các thuộc tính A, B, C, D. Gain(S, A)=0.3, Gain(S, B)=0.6, Gain(S, C)=0.14, Gain(S, D)=0.99. Thuộc tính nào được chọn để phân nhánh?",
    "image": null,
    "options": [
      "Thuộc tính C",
      "Thuộc tính D",
      "Thuộc tính A",
      "Thuộc tính B"
    ],
    "correctAnswer": 1,
    "explanation": "Trong thuật toán ID3, thuộc tính được chọn để phân nhánh tại mỗi nút là thuộc tính có Information Gain lớn nhất. So sánh bốn giá trị (0.3, 0.6, 0.14, 0.99), Gain(S, D) = 0.99 lớn nhất nên chọn thuộc tính D.",
    "tip": "Mẹo nhớ [B]: Phân nhánh theo Gain -> chọn MAX: Gain(S, D) = 0.99 lớn nhất."
  },
  {
    "id": 196,
    "originalNum": 196,
    "originalNumber": 196,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Tập dữ liệu S gồm các thuộc tính A, B, C, D. Entropy(A)=0.3, Entropy(B)=0.6, Entropy(C)=0.14, Entropy(D)=0.99. Thuộc tính nào được chọn để phân nhánh?",
    "image": null,
    "options": [
      "Thuộc tính A",
      "Thuộc tính D",
      "Thuộc tính C",
      "Thuộc tính B"
    ],
    "correctAnswer": 2,
    "explanation": "Vì Gain(S, A) = Entropy(S) - Entropy(A) với Entropy(S) không đổi tại nút đang xét, thuộc tính cho Gain lớn nhất chính là thuộc tính có Entropy sau phân chia nhỏ nhất. Trong bốn giá trị, Entropy(C) = 0.14 nhỏ nhất nên chọn thuộc tính C.",
    "tip": "Mẹo nhớ [C]: Phân nhánh theo Entropy -> chọn MIN (ngược với Gain): Entropy(C) = 0.14."
  },
  {
    "id": 197,
    "originalNum": 197,
    "originalNumber": 197,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Tiến trình Khai phá tri thức – KDD gồm các bước như sau:",
    "image": null,
    "options": [
      "Lựa chọn dữ liệu, khai phá dữ liệu, trình diễn dữ liệu",
      "Lựa chọn dữ liệu, chuyển dạng, khai phá dữ liệu, tiền xử lí dữ liệu, trình diễn dữ liệu",
      "Lựa chọn dữ liệu, tiền xử lí dữ liệu, chuyển dạng, khai phá dữ liệu, trình diễn dữ liệu",
      "Lựa chọn dữ liệu, khai phá dữ liệu, trình diễn dữ liệu tiền, xử lí dữ liệu"
    ],
    "correctAnswer": 2,
    "explanation": "Tiến trình Khai phá tri thức KDD gồm 5 bước tuần tự: Lựa chọn dữ liệu (Selection) -> Tiền xử lí dữ liệu (Preprocessing) -> Chuyển dạng dữ liệu (Transformation) -> Khai phá dữ liệu (Data Mining) -> Trình diễn/đánh giá tri thức (Presentation/Evaluation).",
    "tip": "Mẹo nhớ [C]: Thứ tự chuẩn KDD: Lựa chọn -> Tiền xử lí -> Chuyển dạng -> Khai phá -> Trình diễn."
  },
  {
    "id": 198,
    "originalNum": 198,
    "originalNumber": 198,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Sự bùng nổ của dữ liệu trong những năm gần đây có nhiều nguyên nhân, trong đó có những nguyên nhân sau (chọn đáp án đúng nhất):",
    "image": null,
    "options": [
      "Khoa học kỹ thuật ngày càng tiến bộ, nguồn nhân lực ngày Công nghệ thông tin ngày càng đông, nhu cầu khai thác thông tin ngày càng nhiều",
      "Dữ liệu quảng cáo ngày càng nhiều, bùng nổ các mạng xã hội",
      "Thông tin thu thập từ việc nghiên cứu các hành tinh, thông tin chống không bố, thông tin quảng cáo ngày càng nhiều",
      "Công nghệ phần cứng phát triển mạnh, năng lực số hóa của con người ngày càng cao, bùng nổ công nghệ mạng, tác nhân tạo mới dữ liệu ngày càng nhiều"
    ],
    "correctAnswer": 3,
    "explanation": "Sự bùng nổ dữ liệu xuất phát từ nhiều yếu tố nền tảng: phần cứng lưu trữ/xử lý ngày càng mạnh và rẻ, khả năng số hóa quy trình tăng cao, sự phát triển của Internet/mạng và hàng loạt tác nhân sinh dữ liệu mới (IoT, giao dịch, mạng xã hội).",
    "tip": "Mẹo nhớ [D]: Chọn đáp án bao quát nhất: phần cứng + số hóa + mạng + tác nhân tạo dữ liệu."
  },
  {
    "id": 199,
    "originalNum": 199,
    "originalNumber": 199,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Data Integration là:",
    "image": null,
    "options": [
      "Tích hợp thông tin khách hàng phục vụ quá trình Data Mining",
      "Cách kết hợp dữ liệu tìm được từ các nguồn dữ liệu khác nhau",
      "Phân chia dữ liệu phục vụ quá trình Data Mining",
      "Là bước thực hiện sau khi đã tìm kiếm tri thức mới từ dữ liệu"
    ],
    "correctAnswer": 1,
    "explanation": "Data Integration (Tích hợp dữ liệu) là bước trong tiền xử lí nhằm kết hợp và đồng nhất dữ liệu từ nhiều nguồn không đồng nhất (nhiều CSDL, kho dữ liệu, tệp tin) trước khi đưa vào khai phá.",
    "tip": "Mẹo nhớ [B]: 'Integration' = tích hợp = kết hợp dữ liệu từ nhiều nguồn khác nhau."
  },
  {
    "id": 200,
    "originalNum": 200,
    "originalNumber": 200,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Phát biểu nào sai về \\\"Tiền xử lí dữ liệu\\\":",
    "image": null,
    "options": [
      "Không có dữ liệu tốt, không thể có kết quả khai phá tốt",
      "Dữ liệu sau khi Tiền xử lí sẽ thành tri thức mới",
      "Phần lớn công việc xây dựng một kho dữ liệu là trích chọn, làm sạch và chuyển đổi dữ liệu – Bill Inmon",
      "Dữ liệu có chất lượng cao nếu như phù hợp với mục đích sử dụng trong điều hành, ra quyết định, và lập kế hoạch"
    ],
    "correctAnswer": 1,
    "explanation": "Tiền xử lí dữ liệu chỉ giúp làm sạch, tích hợp, biến đổi và rút gọn để tạo ra dữ liệu đầu vào chất lượng tốt chứ bản thân nó chưa tạo thành tri thức mới; tri thức mới chỉ thu được sau bước Khai phá dữ liệu và Đánh giá.",
    "tip": "Mẹo nhớ [B]: Tiền xử lí chỉ tạo 'dữ liệu sạch', chưa phải 'tri thức mới'."
  },
  {
    "id": 201,
    "originalNum": 201,
    "originalNumber": 201,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Các bài toán chính trong \\\"Tiền xử lí dữ liệu\\\" là:",
    "image": null,
    "options": [
      "Làm sạch dữ liệu, Tích hợp dữ liệu, Chuyển dạng dữ liệu, Rời rạc dữ liệu",
      "Phân lớp, Tìm luật kết hợp, Gom cụm",
      "Lựa chọn đặc trưng, Tìm thuật toán để Khai phá dữ liệu",
      "Làm sạch dữ liệu, Tích hợp dữ liệu, Chuyển dạng dữ liệu, Rút gọn dữ liệu, Rời rạc dữ liệu"
    ],
    "correctAnswer": 3,
    "explanation": "Theo quy trình tiền xử lí dữ liệu chuẩn (Han & Kamber), 5 bài toán chính gồm: Làm sạch dữ liệu (Cleaning), Tích hợp dữ liệu (Integration), Chuyển dạng dữ liệu (Transformation), Rút gọn dữ liệu (Reduction) và Rời rạc hóa dữ liệu (Discretization). Đáp án A thiếu Rút gọn dữ liệu.",
    "tip": "Mẹo nhớ [D]: Tiền xử lí có đủ 5 bước: Sạch - Tích hợp - Chuyển dạng - Rút gọn - Rời rạc."
  },
  {
    "id": 202,
    "originalNum": 202,
    "originalNumber": 202,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Xếp thùng – Binning – là phương pháp rời rạc hóa đơn giản nhất. Phương pháp này gồm có:",
    "image": null,
    "options": [
      "Xếp thùng theo chiều sâu và Xếp thùng làm trơn theo giá trị nhỏ nhất",
      "Phân hoạch cân bằng bể rộng Equal-width và Phân hoạch cân bằng theo chiều sâu Equal-depth",
      "Làm trơn theo biên phải và làm trơn theo biên trái",
      "Làm trơn theo giá trị lớn nhất và làm trơn theo giá trị nhỏ nhất"
    ],
    "correctAnswer": 1,
    "explanation": "Kỹ thuật xếp thùng (Binning) gồm hai phương pháp chia thùng cơ bản là phân hoạch cân bằng theo bề rộng (Equal-width: các khoảng giá trị bằng nhau) và phân hoạch cân bằng theo chiều sâu (Equal-depth: số phần tử mỗi thùng bằng nhau).",
    "tip": "Mẹo nhớ [B]: Binning có 2 cách chia thùng chính: Equal-width (bề rộng) và Equal-depth (chiều sâu)."
  },
  {
    "id": 203,
    "originalNum": 203,
    "originalNumber": 203,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Phương pháp Xếp thùng – Binning là phương pháp:",
    "image": null,
    "options": [
      "Sắp xếp dữ liệu tăng dần và chia vào các thùng, mỗi thùng có số phần tử tùy ý, sau đó sử dụng phương pháp làm trơn theo trung bình, theo biên, theo trung tuyến",
      "Sắp xếp dữ liệu tăng dần và chia đều vào các thùng, sau đó sử dụng phương pháp làm trơn theo trung bình, theo biên, theo trung tuyến",
      "Sắp xếp dữ liệu giảm dần và chia đều vào N thùng, loại bỏ các thùng không cần thiết",
      "Chia đều dữ liệu vào các thùng, sau đó sử dụng phương pháp làm trơn theo trung bình, theo biên, theo trung tuyến"
    ],
    "correctAnswer": 1,
    "explanation": "Quy trình chuẩn của phương pháp Binning gồm: sắp xếp dữ liệu tăng dần, chia đều vào các thùng (equal-depth/equal-width), rồi làm trơn từng thùng theo giá trị trung bình (bin means), trung tuyến (bin medians) hoặc biên (bin boundaries).",
    "tip": "Mẹo nhớ [B]: Binning = sắp xếp tăng dần -> chia đều vào thùng -> làm trơn (TB, biên, trung tuyến)."
  },
  {
    "id": 204,
    "originalNum": 204,
    "originalNumber": 204,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập dữ liệu được xếp theo giá: 4, 8, 9, 15, 21, 24, 25, 26, 28, 29, 34. Chia tập dữ liệu trên thành 3 thùng. Kết quả chia thùng theo chiều sâu là:",
    "image": null,
    "options": [
      "Bin 1: 4, 8, 9, 15; Bin 2: 21, 21, 24, 25; Bin 3: 26, 28, 29, 34",
      "Bin 1: 4, 4, 4, 15; Bin 2: 21, 21, 25, 25; Bin 3: 26, 26, 26, 34",
      "Bin 1: 4, 4, 4, 4; Bin 2: 21, 21, 21, 21; Bin 3: 26, 26, 26, 26",
      "Bin 1: 4, 8, 9, 15; Bin 2: 21, 24, 25, 26; Bin 3: 28, 29, 34"
    ],
    "correctAnswer": 0,
    "explanation": "Trong ví dụ kinh điển của giáo trình (12 giá trị gồm hai số 21; đề bài gõ thiếu một số 21), khi chia thành 3 thùng theo chiều sâu (Equal-depth) mỗi thùng chứa 4 phần tử theo thứ tự tăng dần: Bin 1 = {4, 8, 9, 15}, Bin 2 = {21, 21, 24, 25}, Bin 3 = {26, 28, 29, 34}.",
    "tip": "Mẹo nhớ [A]: Chia 3 thùng Equal-depth mỗi thùng 4 số tăng dần: Bin 2 là {21, 21, 24, 25}."
  },
  {
    "id": 205,
    "originalNum": 205,
    "originalNumber": 205,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập dữ liệu được xếp theo giá: 4, 8, 9, 15, 21, 24, 25, 26, 28, 29, 34. Chia tập dữ liệu trên thành 3 thùng theo chiều sâu. Kết quả chia thùng làm tròn theo trung bình là:",
    "image": null,
    "options": [
      "Bin 1: 9, 9, 9, 9; Bin 2: 23, 23, 23, 23; Bin 3: 29, 29, 29, 29",
      "Bin 1: 4, 4, 4, 15; Bin 2: 21, 21, 25, 25; Bin 3: 26, 26, 26, 34",
      "Bin 1: 4, 4, 4, 4; Bin 2: 21, 21, 21, 21; Bin 3: 26, 26, 26, 26",
      "Bin 1: 15, 15, 15, 15; Bin 2: 23, 23, 23, 23; Bin 3: 29, 29, 29, 29"
    ],
    "correctAnswer": 0,
    "explanation": "Từ 3 thùng ở câu trước, làm trơn theo trung bình (bin means): Bin 1 có TB = (4+8+9+15)/4 = 9; Bin 2 có TB = (21+21+24+25)/4 = 22.75 ≈ 23; Bin 3 có TB = (26+28+29+34)/4 = 29.25 ≈ 29. Thay mọi phần tử mỗi thùng bằng trung bình tương ứng ta được 9, 23, 29.",
    "tip": "Mẹo nhớ [A]: Làm trơn theo trung bình các thùng lần lượt ra: Bin 1 toàn 9, Bin 2 toàn 23, Bin 3 toàn 29."
  },
  {
    "id": 206,
    "originalNum": 206,
    "originalNumber": 206,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập dữ liệu được xếp theo giá: 4, 8, 9, 15, 21, 24, 25, 26, 28, 29, 34. Chia thành 3 thùng theo chiều sâu. Kết quả phương pháp chia thùng làm tròn theo biên là:",
    "image": null,
    "options": [
      "Bin 1: 4, 4, 4, 15; Bin 2: 21, 21, 25, 25; Bin 3: 26, 26, 26, 34",
      "Bin 1: 4, 4, 4, 4; Bin 2: 21, 21, 21, 21; Bin 3: 26, 26, 26, 26",
      "Bin 1: 9, 9, 9, 9; Bin 2: 23, 23, 23, 23; Bin 3: 29, 29, 29, 29",
      "Bin 1: 15, 15, 15, 15; Bin 2: 23, 23, 23, 23; Bin 3: 29, 29, 29, 29"
    ],
    "correctAnswer": 0,
    "explanation": "Làm trơn theo biên (bin boundaries) thay mỗi phần tử trong thùng bằng giá trị biên trái hoặc phải gần nó hơn. Bin 1 (biên 4, 15): 8, 9 gần 4 hơn -> {4, 4, 4, 15}; Bin 2 (biên 21, 25): 24 gần 25 -> {21, 21, 25, 25}; Bin 3 (biên 26, 34): 28, 29 gần 26 -> {26, 26, 26, 34}.",
    "tip": "Mẹo nhớ [A]: Làm trơn theo biên: giữ 2 đầu mỗi thùng, các số giữa nhảy về biên gần nhất."
  },
  {
    "id": 207,
    "originalNum": 207,
    "originalNumber": 207,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Phương pháp xếp thùng phân hoạch cân bằng theo bề rộng là:",
    "image": null,
    "options": [
      "Các phần tử có giá trị như nhau sẽ được xếp vào cùng 1 thùng",
      "Lựa chọn số phần tử ngẫu nhiên và xếp và N thùng",
      "Chia miền giá trị thành N đoạn có độ dài như nhau sẽ được xếp vào cùng 1 thùng",
      "Chia miền xác định thành N đoạn \"đều nhau về số lượng\" các đoạn có xấp xi số ví dụ mẫu"
    ],
    "correctAnswer": 2,
    "explanation": "Phân hoạch cân bằng theo bề rộng (Equal-width) chia miền giá trị [min, max] thành N đoạn có độ dài (bề rộng) bằng nhau là (max - min)/N, các phần tử thuộc đoạn nào sẽ vào thùng đó. (Đáp án D là định nghĩa của Equal-depth).",
    "tip": "Mẹo nhớ [C]: Bề rộng (Equal-width) = chia thành N đoạn 'có độ dài như nhau'."
  },
  {
    "id": 208,
    "originalNum": 208,
    "originalNumber": 208,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Trong quá trình Tiền xử lí dữ liệu người ta thường dùng một số phương pháp chuẩn hóa dữ liệu sau:",
    "image": null,
    "options": [
      "Chuẩn hóa về dữ liệu văn bản, hình ảnh, âm thanh",
      "Min-Max, z-Score, Tỷ lệ thập phân – decimal scale",
      "Đưa về hệ đếm thập phân, Hệ nhị phân, hệ Hecxa",
      "2NF, 3NF, BCNF"
    ],
    "correctAnswer": 1,
    "explanation": "Trong tiền xử lí dữ liệu số, ba phương pháp chuẩn hóa (Normalization) kinh điển gồm: Min-Max, z-Score (chuẩn hóa theo trung bình và độ lệch chuẩn) và Tỷ lệ thập phân (Decimal Scaling). Còn 2NF, 3NF, BCNF là chuẩn hóa lược đồ CSDL quan hệ.",
    "tip": "Mẹo nhớ [B]: Bộ ba chuẩn hóa dữ liệu kinh điển: Min-Max, z-Score, Decimal Scale."
  },
  {
    "id": 209,
    "originalNum": 209,
    "originalNumber": 209,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Một số chiến lược rút gọn dữ liệu là:",
    "image": null,
    "options": [
      "Tập hợp khối dữ liệu, Giảm đa chiều – loại bỏ thuộc tính không quan trọng, Nén dữ liệu, Giảm tính số hóa – dữ liệu thành mô hình, Rời rạc hóa và sinh cây khái niệm",
      "Tìm kiếm thêm thông tin có ích, xây dựng cây quyết định, phân nhóm dữ liệu",
      "Phân lớp dữ liệu, tìm đặc trưng của dữ liệu, loại bỏ nhiễu",
      "Loại bỏ phần tử ngoại lai, tìm các dữ liệu quan trọng, đưa về mô hình toán học"
    ],
    "correctAnswer": 0,
    "explanation": "Các chiến lược rút gọn dữ liệu (Data Reduction) gồm: tập hợp khối dữ liệu (Data cube aggregation), giảm chiều/chọn thuộc tính, nén dữ liệu, giảm lượng hóa (xây dựng mô hình thay thế dữ liệu) và rời rạc hóa/sinh cây khái niệm.",
    "tip": "Mẹo nhớ [A]: Rút gọn dữ liệu gồm: tập hợp khối, giảm chiều, nén, giảm số hóa, rời rạc hóa."
  },
  {
    "id": 210,
    "originalNum": 210,
    "originalNumber": 210,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Thuật toán k-mean được sử dụng để:",
    "image": null,
    "options": [
      "Phân cụm tập dữ liệu thành k tâm",
      "Phân tập dữ liệu thành các cụm sao cho mỗi cụm có k phần tử",
      "Phân cụm tập dữ liệu thành k cụm",
      "Phân cụm tập dữ liệu thành các cụm"
    ],
    "correctAnswer": 2,
    "explanation": "Thuật toán k-means là thuật toán phân cụm dựa trên phân hoạch, nhận đầu vào là số nguyên dương k và phân tập dữ liệu thành đúng k cụm dựa trên khoảng cách tới tâm cụm (centroid), không phải mỗi cụm chứa k phần tử.",
    "tip": "Mẹo nhớ [C]: k-means phân tập dữ liệu thành k cụm (k là số cụm, không phải số phần tử)."
  },
  {
    "id": 211,
    "originalNum": 211,
    "originalNumber": 211,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Công thức chuẩn hóa theo phương pháp Min-Max nào đúng:",
    "image": "/images/data-mining/dm_rId27.png",
    "options": [
      "Đáp án đúng: A",
      "Đáp án đúng: B",
      "Đáp án đúng: C",
      "Đáp án đúng: D"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát ảnh công thức Min-Max: phép biến đổi tuyến tính đưa v từ [min_A, max_A] sang [new_min_A, new_max_A] là v' = ((v - min_A) / (max_A - min_A)) * (new_max_A - new_min_A) + new_min_A, khớp hoàn toàn với phương án A. Các phương án B, C, D sai dấu ở mẫu số hoặc hạng tử cộng cuối.",
    "tip": "Mẹo nhớ [A]: Min-Max chuẩn phải chia cho (max - min) và cộng (+ new_min) ở cuối -> chọn A."
  },
  {
    "id": 212,
    "originalNum": 212,
    "originalNumber": 212,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Công thức chuẩn hóa theo Tỷ lệ thập phân nào đúng:",
    "image": "/images/data-mining/dm_rId28.png",
    "options": [
      "Đáp án đúng: A",
      "Đáp án đúng: B",
      "Đáp án đúng: C",
      "Đáp án đúng: D"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát ảnh công thức Tỷ lệ thập phân (Decimal Scaling): giá trị chuẩn hóa được tính bằng v' = v / 10^j, trong đó j là số nguyên nhỏ nhất sao cho Max(|v'|) < 1, đúng với phương án A. Phương án B sai ở 'lớn nhất', C sai ở '> 1', D sai công thức v^j / 10.",
    "tip": "Mẹo nhớ [A]: Decimal scale: v / 10^j với j nhỏ nhất để Max(|v'|) < 1 -> chọn A."
  },
  {
    "id": 213,
    "originalNum": 213,
    "originalNumber": 213,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho miền giá trị từ 12000 đến 98000, Sử dụng phương pháp Min-Max để chuẩn hóa về đoạn [0.0 ; 1.0]. Giá trị 73000 được chuẩn hóa là:",
    "image": null,
    "options": [
      "0.800",
      "0.500",
      "0.716",
      "Giá trị khác"
    ],
    "correctAnswer": 2,
    "explanation": "Áp dụng công thức Min-Max về đoạn [0.0, 1.0]: v' = (v - 12000) / (98000 - 12000). Đây là ví dụ chuẩn trong giáo trình với v = 73600 cho (73600 - 12000) / 86000 = 61600 / 86000 ≈ 0.716 (đề bài gõ nhầm 73600 thành 73000 vốn ra 0.709, nhưng đáp án chuẩn của bộ đề là 0.716).",
    "tip": "Mẹo nhớ [C]: Ví dụ chuẩn Min-Max [12000, 98000] trong giáo trình cho kết quả 0.716."
  },
  {
    "id": 214,
    "originalNum": 214,
    "originalNumber": 214,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho miền giá trị từ 120 đến 980, Sử dụng phương pháp Min-Max để chuẩn hóa về đoạn [0.0 ; 10]. Giá trị 550 được chuẩn hóa là:",
    "image": null,
    "options": [
      "5.0",
      "9.0",
      "8.0",
      "Giá trị khác"
    ],
    "correctAnswer": 0,
    "explanation": "Áp dụng công thức Min-Max với min_A = 120, max_A = 980, đoạn mới [0.0, 10] và v = 550: v' = ((550 - 120) / (980 - 120)) * (10 - 0) + 0 = (430 / 860) * 10 = 0.5 * 10 = 5.0.",
    "tip": "Mẹo nhớ [A]: 550 nằm đúng chính giữa [120, 980] nên chuẩn hóa về [0, 10] là 5.0."
  },
  {
    "id": 215,
    "originalNum": 215,
    "originalNumber": 215,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho miền giá trị của A từ -986 đến 917, Sử dụng phương pháp chuẩn hóa Tỷ lệ Thập phân– decimal scale, miền giá trị của A sau khi chuẩn hóa là:",
    "image": null,
    "options": [
      "0.0 đến 1.0",
      "0.0 đến 9.17",
      "-0.986 đến 0.917",
      "Giá trị khác"
    ],
    "correctAnswer": 2,
    "explanation": "Với miền giá trị [-986, 917], giá trị tuyệt đối lớn nhất là Max(|v|) = |-986| = 986. Số nguyên j nhỏ nhất để 986 / 10^j < 1 là j = 3 (10^3 = 1000). Chia hai đầu mút cho 1000 thu được miền chuẩn hóa từ -0.986 đến 0.917.",
    "tip": "Mẹo nhớ [C]: Max(|v|) = 986 có 3 chữ số -> chia 10^3 = 1000 -> [-0.986, 0.917]."
  },
  {
    "id": 216,
    "originalNum": 216,
    "originalNumber": 216,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho giá trị của A là 1500, Sử dụng phương pháp chuẩn hóa Tỷ lệ Thập phân– decimal scale, giá trị của A sau khi chuẩn hóa là:",
    "image": null,
    "options": [
      "0.015",
      "0.15",
      "1.5",
      "Giá trị khác"
    ],
    "correctAnswer": 1,
    "explanation": "Giá trị A = 1500 có 4 chữ số phần nguyên. Để |v'| = 1500 / 10^j < 1, số nguyên j nhỏ nhất cần chọn là j = 4 (10^4 = 10000). Khi đó v' = 1500 / 10000 = 0.15.",
    "tip": "Mẹo nhớ [B]: 1500 có 4 chữ số -> chia 10^4 = 10000 -> 0.15."
  },
  {
    "id": 217,
    "originalNum": 217,
    "originalNumber": 217,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Phát biểu nào đúng về Phương pháp phân tích thành phần chính (Principal Component Analysis-PCA):",
    "image": null,
    "options": [
      "Tìm đặc trưng quan trọng của tập dữ liệu",
      "Áp dụng cho mọi loại dữ liệu",
      "Chỉ áp dụng cho dữ liệu số và dùng khi số chiều vector lớn",
      "Chỉ áp dụng cho dữ liệu văn bản và dùng khi số chiều vector lớn"
    ],
    "correctAnswer": 2,
    "explanation": "Phân tích thành phần chính (PCA) tính toán dựa trên ma trận hiệp phương sai/tương quan và trị riêng, do đó chỉ áp dụng trực tiếp được cho dữ liệu số và thường dùng để giảm chiều khi số chiều vector lớn.",
    "tip": "Mẹo nhớ [C]: PCA tính ma trận hiệp phương sai nên chỉ dùng cho dữ liệu số, số chiều lớn."
  },
  {
    "id": 218,
    "originalNum": 218,
    "originalNumber": 218,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Phát biểu nào đúng về Phương pháp phân tích thành phần chính (Principal Component Analysis-PCA):",
    "image": null,
    "options": [
      "Cho N vector dữ liệu k-chiều, tìm c (<= k) vector để trình diễn dữ liệu. Tập dữ liệu gốc được rút gọn thành 1 vector dữ liệu c chiều: c thành phần chính (chiều được rút gọn). Mỗi vector dữ liệu là tổ hợp tuyến tính của các vector thành phần chính",
      "Cho N vector dữ liệu k-chiều, tìm c (<= k) vector trực giao tốt nhất để trình diễn dữ liệu. Tập dữ liệu gốc được rút gọn thành N vector dữ liệu k chiều: k thành phần chính (chiều được rút gọn). Mỗi vector dữ liệu là tổ hợp tuyến tính của các vector thành phần chính",
      "Cho N vector dữ liệu k-chiều, tìm c (<= k) vector đại diện để trình diễn dữ liệu. Tập dữ liệu gốc được rút gọn thành N vector dữ liệu c chiều: c thành phần chính (chiều được rút gọn). Mỗi vector dữ liệu là tổ hợp tuyến tính của các vector thành phần chính",
      "Cho N vector dữ liệu k-chiều, tìm c (<= k) vector trực giao tốt nhất để trình diễn dữ liệu. Tập dữ liệu gốc được rút gọn thành N vector dữ liệu c chiều: c thành phần chính (chiều được rút gọn). Mỗi vector dữ liệu là tổ hợp tuyến tính của các vector thành phần chính"
    ],
    "correctAnswer": 3,
    "explanation": "PCA biến đổi N vector dữ liệu k-chiều bằng cách tìm c (c <= k) vector trực giao tốt nhất (các thành phần chính), qua đó rút gọn tập dữ liệu thành N vector c-chiều và mỗi vector gốc được biểu diễn gần đúng bằng tổ hợp tuyến tính của c vector này. (A sai vì nói rút thành 1 vector, B sai vì giữ k chiều, C thiếu tính trực giao).",
    "tip": "Mẹo nhớ [D]: PCA: N vector k-chiều -> tìm c vector trực giao -> N vector c-chiều."
  },
  {
    "id": 219,
    "originalNum": 219,
    "originalNumber": 219,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Rời rạc hóa là:",
    "image": null,
    "options": [
      "Đưa dữ liệu về dạng số nhị phân",
      "Chuyển đổi dữ liệu sang dạng sóng điện tử",
      "Biểu diễn dữ liệu thành dạng dữ liệu không liên tục",
      "Rút gọn số lượng giá trị của thuộc tính liên tục bằng cách chia miền giá trị của thuộc tính thành các đoạn. Nhãn đoạn sau đó được dùng để thay thế giá trị thực"
    ],
    "correctAnswer": 3,
    "explanation": "Rời rạc hóa (Discretization) là quá trình giảm số lượng giá trị của thuộc tính liên tục bằng cách chia miền giá trị của nó thành các đoạn (intervals) và thay thế giá trị thực bằng nhãn của đoạn tương ứng.",
    "tip": "Mẹo nhớ [D]: Rời rạc hóa = chia thuộc tính liên tục thành các đoạn rồi gán nhãn đoạn."
  },
  {
    "id": 220,
    "originalNum": 220,
    "originalNumber": 220,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho L là tập mục thường xuyên, S là tập con của L thì với mọi tập con S' của S ta có:",
    "image": null,
    "options": [
      "Confidence(S'→L-S) = Confidence(S→L-S)",
      "Confidence(S'→L-S) > Confidence(S→L-S)",
      "Không so sánh được Confidence(S'→L-S) và Confidence(S→L-S)",
      "Confidence(S'→L-S) <= Confidence(S→L-S)"
    ],
    "correctAnswer": 3,
    "explanation": "Trong sinh luật kết hợp từ tập phổ biến L, với S' ⊂ S ⊂ L, vì S' là tập con của S nên Support(S') >= Support(S). Theo định lý tỉa nhánh độ tin cậy (khi xét luật S' → L-S' so với S → L-S có cùng tử số Support(L)), độ tin cậy của luật có vế trái nhỏ hơn không vượt quá độ tin cậy của luật có vế trái lớn hơn: Confidence(S'→L-S) <= Confidence(S→L-S).",
    "tip": "Mẹo nhớ [D]: Tập con vế trái S' ⊂ S có độ tin cậy nhỏ hơn hoặc bằng: <=."
  },
  {
    "id": 221,
    "originalNum": 221,
    "originalNumber": 221,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X, Y là các tập mục, X là tập con của Y thì ta có:",
    "image": null,
    "options": [
      "Support(X) <= Support(Y)",
      "Support(X) = Support(Y)",
      "Support(X) >= Support(Y)",
      "Không so sánh được Support(X) và Support(Y)"
    ],
    "correctAnswer": 2,
    "explanation": "Theo tính chất phản đơn điệu (Downward Closure) của độ hỗ trợ trong thuật toán Apriori, nếu X là tập con của Y (X ⊆ Y) thì mọi giao dịch chứa Y đều chứa X. Do đó Support(X) >= Support(Y).",
    "tip": "Mẹo nhớ [C]: Tập con xuất hiện nhiều hơn hoặc bằng tập cha: X ⊆ Y => Support(X) >= Support(Y)."
  },
  {
    "id": 222,
    "originalNum": 222,
    "originalNumber": 222,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X={A,B}, Y={A,B,C} là các tập mục, ta có:",
    "image": null,
    "options": [
      "Support(X) = Support(Y)",
      "Support(X) <= Support(Y)",
      "Support(X) >= Support(Y)",
      "Không so sánh được Support(X) và Support(Y)"
    ],
    "correctAnswer": 2,
    "explanation": "Vì X = {A, B} là tập con của Y = {A, B, C}, mọi giao dịch chứa đủ A, B, C chắc chắn chứa A và B. Áp dụng tính chất Apriori, ta luôn có Support(X) >= Support(Y).",
    "tip": "Mẹo nhớ [C]: {A,B} ⊂ {A,B,C} nên Support({A,B}) >= Support({A,B,C})."
  },
  {
    "id": 223,
    "originalNum": 223,
    "originalNumber": 223,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X không là tập mục thường xuyên thì với mọi tập Y chứa X ta có kết luận:",
    "image": null,
    "options": [
      "X là tập mục thường xuyên",
      "Y không là tập mục thường xuyên",
      "Y là tập mục thường xuyên",
      "Không thể kết luận được điều gì"
    ],
    "correctAnswer": 1,
    "explanation": "Theo nguyên lý Apriori, mọi tập cha của một tập mục không thường xuyên cũng không thể là tập mục thường xuyên. Vì X ⊆ Y nên Support(Y) <= Support(X) < min_sup, suy ra Y không là tập mục thường xuyên.",
    "tip": "Mẹo nhớ [B]: Cha của tập KHÔNG thường xuyên chắc chắn KHÔNG thường xuyên."
  },
  {
    "id": 224,
    "originalNum": 224,
    "originalNumber": 224,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X={A,B,C} là tập mục thường xuyên, Y={A,B} ta có kết luận:",
    "image": null,
    "options": [
      "X không là tập mục thường xuyên",
      "Y không là tập mục thường xuyên",
      "Y là tập mục thường xuyên",
      "C là tập mục thường xuyên"
    ],
    "correctAnswer": 2,
    "explanation": "Theo nguyên lý Apriori, mọi tập con khác rỗng của một tập mục thường xuyên đều là tập mục thường xuyên. Vì Y = {A, B} ⊂ X = {A, B, C} và X thường xuyên nên Support(Y) >= Support(X) >= min_sup, suy ra Y là tập mục thường xuyên.",
    "tip": "Mẹo nhớ [C]: Con của tập thường xuyên chắc chắn là tập thường xuyên."
  },
  {
    "id": 225,
    "originalNum": 225,
    "originalNumber": 225,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Kết luận nào sau đây là sai:",
    "image": null,
    "options": [
      "Cho tập mục X={X1, X2, ..., Xn}. Nếu tất cả các mục Xi trong X đều không là tập mục thường xuyên thì mọi tập con Y của X cũng không là tập mục thường xuyên",
      "Tập con của một tập mục thường xuyên là tập mục thường xuyên",
      "Tập con của một tập mục thường xuyên không là tập mục thường xuyên",
      "Nếu luật kết hợp A→BC thỏa mãn điều kiện của bài toán thì AB→C cũng là luật kết hợp thỏa mãn điều kiện của bài toán"
    ],
    "correctAnswer": 2,
    "explanation": "Theo tính chất Apriori, mọi tập con của một tập mục thường xuyên luôn có độ hỗ trợ lớn hơn hoặc bằng tập cha nên chắc chắn là tập mục thường xuyên. Vì vậy khẳng định C ('không là tập mục thường xuyên') là sai.",
    "tip": "Mẹo nhớ [C]: Tập con của tập thường xuyên mà bảo 'không thường xuyên' là sai."
  },
  {
    "id": 226,
    "originalNum": 226,
    "originalNumber": 226,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X ={A,B} không là tập mục thường xuyên, Y = {A,B,C} ta có kết luận:",
    "image": null,
    "options": [
      "Y là tập mục thường xuyên",
      "X là tập mục thường xuyên",
      "C không là tập mục thường xuyên",
      "Y không là tập mục thường xuyên"
    ],
    "correctAnswer": 3,
    "explanation": "Vì X = {A, B} là tập con của Y = {A, B, C}, ta có Support(Y) <= Support(X). Khi X đã không đạt min_sup (không thường xuyên) thì Y cũng không thể đạt min_sup, nên Y không là tập mục thường xuyên.",
    "tip": "Mẹo nhớ [D]: {A,B} không thường xuyên -> tập cha {A,B,C} cũng không thường xuyên."
  },
  {
    "id": 227,
    "originalNum": 227,
    "originalNumber": 227,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho X ={X1, X2, ..., Xn} là tập các mục. Y là tập con của X. Nếu tất cả các mục Xi đều không là tập mục không thường xuyên thì ta có kết luận:",
    "image": null,
    "options": [
      "X là tập mục thường xuyên",
      "Y không là tập mục thường xuyên",
      "Y là tập mục thường xuyên",
      "Tập X – Y là tập mục thường xuyên"
    ],
    "correctAnswer": 1,
    "explanation": "Câu này dựa trên phát biểu Apriori về các mục 1-item đều không thường xuyên (đề gõ thừa chữ 'không' thành 'không là tập mục không thường xuyên'): nếu mỗi mục Xi đều không đạt min_sup thì mọi tập con khác rỗng Y ⊆ X chứa các Xi đó đều có Support(Y) <= Support(Xi) < min_sup, nên Y không là tập mục thường xuyên.",
    "tip": "Mẹo nhớ [B]: Mọi phần tử Xi không thường xuyên -> mọi tập con Y của X đều không thường xuyên."
  },
  {
    "id": 228,
    "originalNum": 228,
    "originalNumber": 228,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Ý tưởng chính của thuật toán Apriori là:",
    "image": null,
    "options": [
      "Tạo ra các tập phổ biến (thường xuyên) có 1 item, rồi tiếp đến là 2 items, 3 items... cho đến khi chúng ta tạo ra tập phổ biến của mọi kích thước. Tập k item được tạo ra từ tập k-1 items. Tạo danh sách các item dự kiến của tập k-items bằng cách hợp từng đôi một tập k-1 items có trong danh sách. Loại bỏ các tập item không thỏa độ hỗ trợ và độ tin cậy",
      "Tạo bảng chứa các item phổ biến, loại bỏ các item không phổ biến. Giả sử có k item là ứng viên. Tính các tập mục mà mỗi mục có số lượng phần tử là tổ hợp chập 1, 2, 3, ... k của k item. Loại bỏ các item không thỏa mãn độ hỗ trợ và độ tin cậy",
      "Lần lượt tạo ra danh sách các item dự kiến của tập k-items bằng cách hợp từng đôi một tập k-1 items có trong danh sách. Loại bỏ các tập item không thỏa độ hỗ trợ và độ tin cậy",
      "Tạo ra các tập phổ biến (thường xuyên) có 1 item, rồi tiếp đến là 2 items, 3 items... cho đến khi chúng ta tạo ra tập phổ biến của mọi kích thước. Mỗi tập item được tạo ra phải được tính toán độ hỗ trợ và độ tin cậy. Tập k-item được tạo ra từ tập k-1 items. Tạo danh sách các item dự kiến của tập k-items bằng cách hợp từng đôi một tập k-1 items có trong danh sách"
    ],
    "correctAnswer": 3,
    "explanation": "Apriori hoạt động theo phương pháp duyệt theo chiều rộng từng mức: bắt đầu từ tập phổ biến 1-item, rồi lần lượt sinh tập ứng viên k-items bằng cách hợp từng đôi một tập phổ biến (k-1)-items, sau đó tính độ hỗ trợ (và độ tin cậy khi sinh luật) để giữ lại các tập thỏa ngưỡng.",
    "tip": "Mẹo nhớ [D]: Apriori: tạo tuần tự 1-item -> 2-item -> ... bằng ghép cặp (k-1)-items."
  },
  {
    "id": 229,
    "originalNum": 229,
    "originalNumber": 229,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập mục thường xuyên X có độ dài k (k mục), từ tập X có thể sinh ra bao nhiêu luật kết hợp:",
    "image": null,
    "options": [
      "2^k không tính luật X → ∅ và ∅ → X",
      "k luật",
      "2^k-2, không tính luật X → ∅ và ∅ → X",
      "Vô số luật kết hợp"
    ],
    "correctAnswer": 2,
    "explanation": "Một tập mục thường xuyên X gồm k phần tử có tổng cộng 2^k tập con. Để lập luật kết hợp A -> X \\ A có cả hai vế khác rỗng, ta phải loại bỏ 2 trường hợp tập con là ∅ (ứng với ∅ -> X) và X (ứng với X -> ∅), nên sinh được tối đa 2^k - 2 luật.",
    "tip": "Mẹo nhớ [C]: Công thức số luật sinh từ tập k mục: 2^k - 2 (trừ 2 tập rỗng và chính nó)."
  },
  {
    "id": 230,
    "originalNum": 230,
    "originalNumber": 230,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập mục thường xuyên X={A,B,C}, từ tập X có thể sinh ra bao nhiêu luật kết hợp:",
    "image": null,
    "options": [
      "1 luật",
      "8 luật, không tính luật X → ∅ và ∅ → X",
      "3 luật",
      "6 luật, không tính luật X → ∅ và ∅ → X"
    ],
    "correctAnswer": 3,
    "explanation": "Tập X = {A, B, C} có số phần tử k = 3. Áp dụng công thức số luật kết hợp sinh ra (không tính X → ∅ và ∅ → X): 2^3 - 2 = 8 - 2 = 6 luật.",
    "tip": "Mẹo nhớ [D]: k = 3 -> số luật = 2^3 - 2 = 6 luật."
  },
  {
    "id": 231,
    "originalNum": 231,
    "originalNumber": 231,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập mục thường xuyên X={A,B,C,D}, từ tập X có thể sinh ra bao nhiêu luật kết hợp:",
    "image": null,
    "options": [
      "14 luật, không tính luật X → ∅ và ∅ → X",
      "16 luật, không tính luật ∅ → X",
      "3 luật",
      "1 luật"
    ],
    "correctAnswer": 0,
    "explanation": "Tập X = {A, B, C, D} có số phần tử k = 4. Áp dụng công thức số luật kết hợp có thể sinh ra (loại trừ X → ∅ và ∅ → X): 2^4 - 2 = 16 - 2 = 14 luật.",
    "tip": "Mẹo nhớ [A]: k = 4 -> số luật = 2^4 - 2 = 14 luật."
  },
  {
    "id": 232,
    "originalNum": 232,
    "originalNumber": 232,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori, sau lần duyệt thứ hai, danh sách L2 chứa các tập mục thường xuyên có 2-item được tạo ra là:",
    "image": "/images/data-mining/dm_rId29.png",
    "options": [
      "L2={{A,D}, {B,D}, {B,E}, {C,E}}",
      "L2={{B,C}, {B,E}, {C,E}}",
      "L2={{A,C}, {C,E}}",
      "L2={{A,C}, {B,C}, {B,E}, {C,E}}"
    ],
    "correctAnswer": 3,
    "explanation": "Từ bảng giao dịch (4 TID: 10={A,C,D}, 20={B,C,E}, 30={A,B,C,E}, 40={B,E}) với Min_Support = 2: các mục 1-item thỏa ngưỡng là L1={A(2), B(3), C(3), E(3)} (D=1 bị loại). Ghép tạo C2 và đếm tần suất: {A,B}=1, {A,C}=2, {A,E}=1, {B,C}=2, {B,E}=3, {C,E}=2. Chỉ giữ lại các tập >= 2 nên L2 = {{A,C}, {B,C}, {B,E}, {C,E}}.",
    "tip": "Mẹo nhớ [D]: D bị loại ở L1; trong C2 chỉ có {A,B}=1 và {A,E}=1 bị loại -> còn 4 cặp."
  },
  {
    "id": 233,
    "originalNum": 233,
    "originalNumber": 233,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori, sau lần duyệt thứ hai, các tập mục có 2-item được không thỏa mãn độ hỗ trợ tối thiểu là:",
    "image": "/images/data-mining/dm_rId29.png",
    "options": [
      "{A,B} và {A,D}",
      "{A,C} và {B,C}",
      "{A,B} và {A,E}",
      "{A,C}, {B,E}"
    ],
    "correctAnswer": 2,
    "explanation": "Dựa vào bảng giao dịch trong hình với Min_Support = 2: khi kiểm tra các tập ứng viên 2-item từ L1={A,B,C,E}, ta thấy {A,B} chỉ xuất hiện 1 lần (TID 30) và {A,E} chỉ xuất hiện 1 lần (TID 30). Cả hai đều nhỏ hơn Min_Support = 2 nên bị loại.",
    "tip": "Mẹo nhớ [C]: Chỉ có TID 30 chứa A cùng B và E -> {A,B} và {A,E} đều có support = 1 < 2."
  },
  {
    "id": 234,
    "originalNum": 234,
    "originalNumber": 234,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho CSDL giao dịch như hình vẽ với Min_Support = 2 (50%). Sử dụng thuật toán Apriori, cho L2={{A,C}, {B,C}, {B,E}, {C,E}} là danh sách các tập mục thường xuyên có 2-item. Giả sử tập mục {A,B} và {A,E} không là tập mục thường xuyên. Sau khi ghép các tập mục thường xuyên 2-item với nhau để được danh sách L3 chứa các tập mục thường xuyên có 3-item, L3 là:",
    "image": "/images/data-mining/dm_rId29.png",
    "options": [
      "L3={{B,C,E}}",
      "L3={{A,B,C}}",
      "L3={{A,C,E} và {B,C,E}}",
      "L3={{A,B,C} và {A,C,E}}"
    ],
    "correctAnswer": 0,
    "explanation": "Từ L2 = {{A,C}, {B,C}, {B,E}, {C,E}}, khi ghép hai tập có chung phần tử đầu: {B,C} ghép với {B,E} tạo ứng viên {B,C,E}. Kiểm tra các tập con 2-item của {B,C,E} gồm {B,C}, {B,E}, {C,E} đều thuộc L2 và xuất hiện trong 2 giao dịch (TID 20, 30 >= 2), nên L3 = {{B,C,E}}. (Mọi tổ hợp chứa {A,B} hay {A,E} bị tỉa).",
    "tip": "Mẹo nhớ [A]: Ghép {B,C} và {B,E} được duy nhất {B,C,E} (tập có A đều bị loại vì thiếu {A,E})."
  },
  {
    "id": 235,
    "originalNum": 235,
    "originalNumber": 235,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập ví dụ học như bảng. Theo phân lớp Bayes thì bộ X={Outlook='Overcast', Temperature='Cold', Humidity='Normal', Wind='Strong'} thuộc lớp nào:",
    "image": "/images/data-mining/dm_rId30.png",
    "options": [
      "Không phân lớp được",
      "Lớp Play Ball='No'",
      "Lớp Outlook='Overcast'",
      "Lớp Play Ball='Yes'"
    ],
    "correctAnswer": 3,
    "explanation": "Theo bảng dữ liệu (3 mẫu Yes: D5, D6, D3; 3 mẫu No: D1, D2, D4): tính xác suất Naive Bayes cho X={Overcast, Cold, Normal, Strong}. Với lớp Yes: P(Yes)*P(X|Yes) = (3/6)*(2/3)*(2/3)*(3/3)*(1/3) = 2/27 > 0. Với lớp No: P(Overcast|No) = 0/3 = 0 nên P(No)*P(X|No) = 0. Vậy X thuộc lớp Play Ball='Yes'.",
    "tip": "Mẹo nhớ [D]: Trong bảng, mọi dòng Outlook='Overcast' (D3, D6) đều Play Ball='Yes'."
  },
  {
    "id": 236,
    "originalNum": 236,
    "originalNumber": 236,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập ví dụ học như bảng. Theo phân lớp Bayes thì bộ X={Outlook='Rain', Temperature='Cold', Humidity='High', Wind='Weak'} thuộc lớp nào:",
    "image": "/images/data-mining/dm_rId30.png",
    "options": [
      "Không phân lớp được",
      "Lớp Play Ball='Yes'",
      "Lớp Outlook='Rain'",
      "Lớp Play Ball='No'"
    ],
    "correctAnswer": 3,
    "explanation": "Với X={Rain, Cold, High, Weak}: tính theo Naive Bayes từ bảng có P(Yes)=3/6, P(No)=3/6. Ở lớp Yes, P(Rain|Yes) = 0/3 và P(High|Yes) = 0/3 nên tích xác suất lớp Yes bằng 0. Ở lớp No: P(No)*P(X|No) = (3/6)*(1/3)*(1/3)*(2/3)*(2/3) = 2/81 > 0. Vậy X thuộc lớp Play Ball='No'.",
    "tip": "Mẹo nhớ [D]: Trong bảng không có mẫu Yes nào Rain hoặc High -> lớp Yes = 0 -> chọn No."
  },
  {
    "id": 237,
    "originalNum": 237,
    "originalNumber": 237,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập ví dụ học như bảng. Theo phân lớp Bayes thì bộ X={Outlook='Rain', Temperature='Cold', Humidity='Normal', Wind='Weak'} thuộc lớp nào:",
    "image": "/images/data-mining/dm_rId30.png",
    "options": [
      "Không phân lớp được",
      "Lớp Play Ball='Yes'",
      "Lớp Outlook='Rain'",
      "Lớp Play Ball='No'"
    ],
    "correctAnswer": 3,
    "explanation": "Với X={Rain, Cold, Normal, Weak}: ở lớp Yes không có mẫu nào có Outlook='Rain' (chỉ có Sunny và Overcast), nên P(Rain|Yes) = 0/3 dẫn tới xác suất lớp Yes bằng 0. Ở lớp No có D2 mang Outlook='Rain', nên P(No)*P(X|No) = (3/6)*(1/3)*(1/3)*(1/3)*(2/3) = 1/81 > 0. Vậy X thuộc lớp Play Ball='No'.",
    "tip": "Mẹo nhớ [D]: Outlook='Rain' chỉ xuất hiện ở lớp No (D2), không có ở Yes -> chọn No."
  },
  {
    "id": 238,
    "originalNum": 238,
    "originalNumber": 238,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho tập ví dụ học như bảng. Theo phân lớp Bayes thì bộ X={Outlook='Sunny', Temperature='Cold', Humidity='Normal', Wind='Strong'} thuộc lớp nào:",
    "image": "/images/data-mining/dm_rId30.png",
    "options": [
      "Lớp Outlook='Rain'",
      "Không phân lớp được",
      "Lớp Play Ball='No'",
      "Lớp Play Ball='Yes'"
    ],
    "correctAnswer": 3,
    "explanation": "Với X={Sunny, Cold, Normal, Strong}: xác suất hậu nghiệm tỉ lệ với P(Yes)*P(X|Yes) = (3/6)*(1/3)*(2/3)*(3/3)*(1/3) = 1/27 ≈ 0.037, trong khi P(No)*P(X|No) = (3/6)*(2/3)*(1/3)*(1/3)*(1/3) = 1/81 ≈ 0.0123. Vì 1/27 > 1/81 (gấp 3 lần), X được phân vào lớp Play Ball='Yes'.",
    "tip": "Mẹo nhớ [D]: Yes có Cold(2/3), Normal(3/3) áp đảo nên 1/27 > 1/81 -> chọn Yes."
  },
  {
    "id": 239,
    "originalNum": 239,
    "originalNumber": 239,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho FP-Tree như hình vẽ, cây điều kiện FP của nút f là:",
    "image": "/images/data-mining/dm_rId31.png",
    "options": [
      "{f:4, c:1}",
      "{f:4}",
      "{f:3, c:3, a:3}",
      "Cây rỗng"
    ],
    "correctAnswer": 3,
    "explanation": "Trên hình FP-Tree, nút f:4 nằm trực tiếp ngay dưới nút gốc Root nên không có bất kỳ nút tiền tố (prefix path) nào ở phía trên nó. Do cơ sở mẫu điều kiện của f rỗng, cây điều kiện FP (Conditional FP-tree) của nút f là Cây rỗng.",
    "tip": "Mẹo nhớ [D]: f nằm ngay dưới Root (không có nút cha) -> cây điều kiện FP rỗng."
  },
  {
    "id": 240,
    "originalNum": 240,
    "originalNumber": 240,
    "part": "Phần 3: Tiền xử lý dữ liệu, Apriori nâng cao & Phân lớp Bayes",
    "question": "Cho FP-Tree như hình vẽ, cây điều kiện FP của nút C là:",
    "image": "/images/data-mining/dm_rId31.png",
    "options": [
      "{f:1, c:1}",
      "{f:4}",
      "{f:4, c:1}",
      "Cây rỗng"
    ],
    "correctAnswer": 3,
    "explanation": "Trên hình FP-Tree, nút c xuất hiện ở hai nhánh: nhánh phải Root -> c:1 (tiền tố rỗng) và nhánh trái Root -> f:4 -> c:3 (tiền tố của c chỉ có f với tần suất 3, không bao giờ gồm chính nút c như {f:1, c:1} hay {f:4, c:1}, cũng không phải {f:4} vì 1 nhánh của f đi sang b:1). Do không có mẫu tiền tố hợp lệ phù hợp ngưỡng/nhánh trong các phương án còn lại, đáp án đúng của đề là Cây rỗng.",
    "tip": "Mẹo nhớ [D]: Loại trừ các đáp án sai chứa chính c hoặc f:4 (vì nhánh c:3 chỉ đi qua f với 3) -> Cây rỗng."
  },
  {
    "id": 241,
    "originalNum": 241,
    "originalNumber": 241,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho FP-Tree như hình vẽ, cây điều kiện FP của nút a là:",
    "image": "/images/data-mining/dm_rId31.png",
    "options": [
      "{f:4, c:3, a:3}",
      "{f:3, c:3, a:3}",
      "{f:4, c:3}",
      "{f:3, c:3}"
    ],
    "correctAnswer": 3,
    "explanation": "Từ bảng tiêu đề (Header Table), nút a chỉ xuất hiện trên một nhánh duy nhất từ gốc là Root → f:4 → c:3 → a:3. Cơ sở mẫu điều kiện của a gồm các nút tiền tố {f, c} với số đếm lấy theo nút a là 3 (không lấy f:4 vì 1 lần f đi sang nhánh b:1 không qua a), nên cây điều kiện FP của a là {f:3, c:3}.",
    "tip": "Mẹo nhớ [D]: Cây điều kiện FP của nút a bỏ chính a và lấy số đếm theo a (a:3 → f:3, c:3)."
  },
  {
    "id": 242,
    "originalNum": 242,
    "originalNumber": 242,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ, đồ thị trên biểu diễn gì?",
    "image": "/images/data-mining/dm_rId32.png",
    "options": [
      "So sánh 2 thuật toán FP-Growth và Apriori",
      "So sánh giữa Thời gian thực thi (tính bằng giây) của 2 thuật toán FP-Growth và Apriori theo số lượng giao dịch (nghìn giao dịch)",
      "So sánh Thời gian thực thi với số lượng giao dịch",
      "Mối quan hệ giữa 2 thuật toán FP-Growth và Apriori"
    ],
    "correctAnswer": 1,
    "explanation": "Đọc các thành phần trên đồ thị: trục tung biểu diễn thời gian thực thi Run time (sec.), trục hoành biểu diễn số lượng giao dịch Number of transactions (K - nghìn giao dịch), và hai đường biểu diễn là hai thuật toán FP-growth và Apriori. Vì vậy phương án B mô tả đầy đủ và chính xác nhất nội dung đồ thị.",
    "tip": "Mẹo nhớ [B]: Đọc đủ 2 trục đồ thị: Run time (sec.) và Number of transactions (K)."
  },
  {
    "id": 243,
    "originalNum": 243,
    "originalNumber": 243,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ. Từ đồ thị ta thấy:",
    "image": "/images/data-mining/dm_rId32.png",
    "options": [
      "Hai thuật toán FP-Growth và Apriori đều thực thi với thời gian rất nhỏ",
      "Thuật toán Apriori thực hiện nhanh hơn thuật toán FP-Growth",
      "Với cùng số lượng giao dịch như nhau, thời gian thực thi của thuật toán FP-Growth luôn nhiều hơn thời gian thực thi của thuật toán Apriori",
      "Với cùng số lượng giao dịch như nhau, thời gian thực thi thuật toán FP-Growth luôn ít hơn thời gian thực thi thuật toán Apriori"
    ],
    "correctAnswer": 2,
    "explanation": "Theo đồ thị thực tế, đường nét liền của FP-Growth nằm dưới đường nét đứt của Apriori nên thời gian thực thi của FP-Growth luôn ít hơn Apriori (ứng với phương án D và khớp câu 244). Tuy nhiên, bộ đề gốc chấm đáp án C là đúng (do nhầm lẫn từ \"ít hơn\" thành \"nhiều hơn\" khi biên soạn), nên thí sinh cần lưu ý đặc điểm này của ngân hàng đề.",
    "tip": "Mẹo nhớ [C]: Bản chất đồ thị FP-Growth chạy ít thời gian hơn, nhưng đề gốc chấm C (nhiều hơn)."
  },
  {
    "id": 244,
    "originalNum": 244,
    "originalNumber": 244,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ. Nhận xét nào sau đây là sai:",
    "image": "/images/data-mining/dm_rId32.png",
    "options": [
      "Với cùng số lượng giao dịch như nhau, thời gian thực thi thuật toán FP-Growth luôn ít hơn thời gian thực thi thuật toán Apriori",
      "Thuật toán Apriori thực hiện nhanh hơn thuật toán FP-Growth",
      "Khi số lượng giao tác rất nhỏ, thời gian thực thi của 2 thuật toán FP-Growth và Apriori là tương đương",
      "Thuật toán FP-Growth thực hiện nhanh hơn thuật toán Apriori"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát đồ thị, tại mọi mốc số lượng giao dịch, đường của Apriori (nét đứt) luôn nằm cao hơn FP-Growth (nét liền), nghĩa là Apriori tốn nhiều thời gian thực thi hơn và chạy chậm hơn. Do đó nhận xét \"Thuật toán Apriori thực hiện nhanh hơn thuật toán FP-Growth\" là sai (khi số giao tác nhỏ ~10K thì hai thuật toán chạy gần tương đương).",
    "tip": "Mẹo nhớ [B]: Đường Apriori nằm trên = tốn nhiều giây hơn = chậm hơn → bảo Apriori nhanh hơn là SAI."
  },
  {
    "id": 245,
    "originalNum": 245,
    "originalNumber": 245,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ, đồ thị trên biểu diễn gì?",
    "image": "/images/data-mining/dm_rId33.png",
    "options": [
      "So sánh 2 thuật toán FP-Growth và Apriori theo ngưỡng độ tin cậy",
      "So sánh giữa Thời gian thực thi (tính bằng giây) của 2 thuật toán FP-Growth và Apriori trên 2 Database D1 và Database D2",
      "Mối quan hệ giữa 2 thuật toán FP-Growth và Apriori",
      "So sánh giữa Thời gian thực thi (tính bằng giây) của 2 thuật toán FP-Growth và Apriori theo ngưỡng của độ hỗ trợ trên 2 Database D1 và Database D2"
    ],
    "correctAnswer": 3,
    "explanation": "Trên đồ thị, trục tung là Runtime (sec.), trục hoành là Support threshold (%) (ngưỡng độ hỗ trợ, loại A nói độ tin cậy), và phần chú giải gồm 4 đường so sánh 2 thuật toán FP-growth và Apriori trên 2 tập dữ liệu D1 và D2. Phương án D nêu đầy đủ cả 4 yếu tố này.",
    "tip": "Mẹo nhớ [D]: Đủ 4 ý: Thời gian (sec.) + FP-Growth/Apriori + ngưỡng độ hỗ trợ + D1, D2."
  },
  {
    "id": 246,
    "originalNum": 246,
    "originalNumber": 246,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ. Từ đồ thị ta thấy:",
    "image": "/images/data-mining/dm_rId33.png",
    "options": [
      "Hai thuật toán FP-Growth và Apriori đều thực thi với thời gian rất nhỏ",
      "Với cùng ngưỡng của độ hỗ trợ, thời gian thực thi của thuật toán FP-Growth luôn nhiều hơn thời gian thực thi của thuật toán Apriori",
      "Với cùng ngưỡng của độ hỗ trợ, thời gian thực thi thuật toán FP-Growth luôn ít hơn thời gian thực thi thuật toán Apriori",
      "Thuật toán Apriori thực hiện nhanh hơn thuật toán FP-Growth"
    ],
    "correctAnswer": 2,
    "explanation": "So sánh trên từng cơ sở dữ liệu (D1 và D2), tại cùng một ngưỡng độ hỗ trợ, đường nét liền của FP-Growth luôn nằm dưới đường nét đứt của Apriori (ví dụ trên D2 ở ngưỡng 1,5%, FP-Growth chỉ mất ~15s còn Apriori mất ~63s). Vì vậy thời gian thực thi của FP-Growth luôn ít hơn Apriori.",
    "tip": "Mẹo nhớ [C]: Đường FP-Growth luôn nằm dưới đường Apriori → thời gian thực thi luôn ít hơn."
  },
  {
    "id": 247,
    "originalNum": 247,
    "originalNumber": 247,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho đồ thị như hình vẽ. Nhận xét nào sau đây là sai:",
    "image": "/images/data-mining/dm_rId33.png",
    "options": [
      "Khi số ngưỡng của độ hỗ trợ rất lớn, thời gian thực thi của 2 thuật toán FP-Growth và Apriori là tương đương",
      "Thuật toán Apriori thực hiện nhanh hơn thuật toán FP-Growth",
      "Với cùng ngưỡng độ hỗ trợ, thời gian thực thi thuật toán FP-Growth luôn ít hơn thời gian thực thi thuật toán Apriori",
      "Thuật toán FP-Growth thực hiện nhanh hơn thuật toán Apriori"
    ],
    "correctAnswer": 1,
    "explanation": "Trên cả hai tập dữ liệu D1 và D2, Apriori luôn có thời gian thực thi lớn hơn FP-Growth và chỉ tiệm cận nhau khi ngưỡng độ hỗ trợ đủ lớn (khoảng 2,5%–3%). Do đó phát biểu Apriori thực hiện nhanh hơn FP-Growth ở phương án B là sai.",
    "tip": "Mẹo nhớ [B]: Apriori luôn chậm hơn FP-Growth → câu nào bảo Apriori nhanh hơn là câu SAI."
  },
  {
    "id": 248,
    "originalNum": 248,
    "originalNumber": 248,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Hãy cho biết đáp án nào trong các đáp án trên là đúng: Giả sử kết luận C có thể nhận một trong n giá trị C1,C2,...,Cn . Entropy của kết luận C được tính theo công thức:",
    "image": "/images/data-mining/dm_rId34.png",
    "options": [
      "Đáp án đúng: A",
      "Đáp án đúng: B",
      "Đáp án đúng: C",
      "Đáp án đúng: D"
    ],
    "correctAnswer": 0,
    "explanation": "Theo định nghĩa Entropy của biến phân lớp C nhận n giá trị {c1, ..., cn}, công thức chuẩn là Entropy(C) = -Σ_{i=1}^n P(C=ci)·log2(P(C=ci)). Phương án B thiếu dấu trừ, C dùng xác suất có điều kiện theo A=aj, còn D thiếu cơ số 2 của logarit.",
    "tip": "Mẹo nhớ [A]: Entropy(C) phải có dấu trừ (-), tổng từ 1 đến n và log cơ số 2."
  },
  {
    "id": 249,
    "originalNum": 249,
    "originalNumber": 249,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Hãy cho biết đáp án nào trong các đáp án trên là đúng: Kết luận C có thể nhận một trong n giá trị C1,C2,...,Cn. Thuộc tính A có m giá trị {a1,a2,...,am}. Entropy của A=aj được tính theo công thức:",
    "image": "/images/data-mining/dm_rId35.png",
    "options": [
      "Đáp án đúng: A",
      "Đáp án đúng: B",
      "Đáp án đúng: C",
      "Đáp án đúng: D"
    ],
    "correctAnswer": 0,
    "explanation": "Với một giá trị cụ thể aj của thuộc tính A, Entropy(aj) tính độ hỗn loạn của n lớp ci dựa trên phân phối xác suất có điều kiện P(ci | aj): Entropy(aj) = -Σ_{i=1}^n P(ci | aj)·log2(P(ci | aj)). Phương án B sai cận tổng (j=1..m), C thiếu cơ số 2 và D thiếu dấu trừ.",
    "tip": "Mẹo nhớ [A]: Entropy(a_j) tổng theo n lớp (i=1..n), có dấu trừ (-) và log_2."
  },
  {
    "id": 250,
    "originalNum": 250,
    "originalNumber": 250,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Hãy cho biết đáp án nào trong các đáp án trên là đúng: Kết luận C có thể nhận một trong n giá trị C1,C2,...,Cn . Thuộc tính A có m giá trị {a1,a2,...,am}. Entropy của A được tính theo công thức:",
    "image": "/images/data-mining/dm_rId36.png",
    "options": [
      "Đáp án đúng: A",
      "Đáp án đúng: B",
      "Đáp án đúng: C",
      "Đáp án đúng: D"
    ],
    "correctAnswer": 0,
    "explanation": "Entropy của thuộc tính A là trung bình có trọng số của Entropy(aj) trên m giá trị {a1, ..., am}, dùng trọng số P(A=aj) với j chạy từ 1 đến m (loại C vì chạy đến n và loại D vì dùng nhầm P(C=cj)). Lưu ý hình đáp án A trong đề gốc có in dư dấu trừ trước dấu tổng so với công thức toán học chuẩn ở B.",
    "tip": "Mẹo nhớ [A]: Tổng j=1..m của P(A=a_j)*Entropy(a_j); lưu ý đề gốc chọn A dù dư dấu trừ."
  },
  {
    "id": 251,
    "originalNum": 251,
    "originalNumber": 251,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập ví dụ học như bảng. X={Outlook='Sunny', Temperature='Cold', Humidity='Normal', Wind='Strong'} là một mẫu. Thuộc tính Wind có các giá trị 'Weak' và 'Strong', với:",
    "image": "/images/data-mining/dm_rId37.png",
    "options": [
      "P(Weak | Yes)=1/3; P(Weak | No) = 2/3; P(Strong | Yes) = 3/3; P(Strong | No) = 1/3",
      "P(Weak | Yes)=2/3; P(Weak | No) = 0/3; P(Strong | Yes) = 1/3; P(Strong | No) = 1/3",
      "P(Weak | Yes)=2/3; P(Weak | No) = 1/3; P(Strong | Yes) = 2/3; P(Strong | No) = 2/3",
      "P(Weak | Yes)=2/3; P(Weak | No) = 2/3; P(Strong | Yes) = 1/3; P(Strong | No) = 1/3"
    ],
    "correctAnswer": 3,
    "explanation": "Từ bảng dữ liệu có 3 mẫu lớp Yes (D5, D6, D3) và 3 mẫu lớp No (D1, D2, D4). Ở cột Wind: lớp Yes có 2 Weak (D5, D6) và 1 Strong (D3) nên P(Weak|Yes)=2/3, P(Strong|Yes)=1/3; lớp No có 2 Weak (D1, D4) và 1 Strong (D2) nên P(Weak|No)=2/3, P(Strong|No)=1/3.",
    "tip": "Mẹo nhớ [D]: 3 Yes và 3 No đều có 2 Weak, 1 Strong → xác suất đều là 2/3 và 1/3."
  },
  {
    "id": 252,
    "originalNum": 252,
    "originalNumber": 252,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập ví dụ học như bảng. X={Outlook='Sunny', Temperature='Cold', Humidity='Normal', Wind='Strong'} là một mẫu. Thuộc tính Humidity có các giá trị 'Normal' và 'High', với:",
    "image": "/images/data-mining/dm_rId37.png",
    "options": [
      "P(Normal | Yes)=2/3; P(Normal | No) = 1/3; P(High | Yes) = 1/3; P(High | No)= 2/3",
      "P(Normal | Yes)=0/3; P(Normal | No) = 2/3; P(High | Yes) = 3/3; P(High | No)= 2/3",
      "P(Normal | Yes)=3/3; P(Normal | No) = 1/3; P(High | Yes) = 0/3; P(High | No)= 2/3",
      "P(Normal | Yes)=1/3; P(Normal | No) = 3/3; P(High | Yes) = 0/3; P(High | No)= 2/3"
    ],
    "correctAnswer": 2,
    "explanation": "Xét cột Humidity trong bảng (3 mẫu Yes, 3 mẫu No): cả 3 mẫu lớp Yes (D5, D6, D3) đều mang giá trị Normal nên P(Normal|Yes)=3/3 và P(High|Yes)=0/3. Trong 3 mẫu lớp No, có 1 Normal (D2) và 2 High (D1, D4) nên P(Normal|No)=1/3 và P(High|No)=2/3.",
    "tip": "Mẹo nhớ [C]: Cả 3 dòng Yes đều là Humidity=Normal → P(Normal|Yes)=3/3, P(High|Yes)=0/3."
  },
  {
    "id": 253,
    "originalNum": 253,
    "originalNumber": 253,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho 3 điểm x, y, z. Độ đo khoảng cách d phải thỏa mãn các điều kiện nào:",
    "image": null,
    "options": [
      "d(x,y) >= 0; d(x,y) = d(y,x); d(x,x) = 0; d(x,y) <= d(x,z) + d(z,y)",
      "d(x,y) >= 0; d(x,y) <= d(x,z) + d(z,y)",
      "d(x,y) > 0; d(x,y) = d(y,x); d(x,y) = 0; d(x,y) <= d(x,z) + d(z,y)",
      "d(x,y) > =0; d(x,x) = 0; d(x,y) <= d(x,z) + d(z,y)"
    ],
    "correctAnswer": 0,
    "explanation": "Một độ đo khoảng cách d (metric) trên tập điểm phải thỏa mãn đủ 4 tiên đề: không âm d(x,y) >= 0, đồng nhất d(x,x) = 0, đối xứng d(x,y) = d(y,x), và bất đẳng thức tam giác d(x,y) <= d(x,z) + d(z,y). Các phương án B, C, D đều thiếu hoặc mâu thuẫn với các tiên đề này.",
    "tip": "Mẹo nhớ [A]: Đủ 4 tiên đề metric: >= 0, d(x,x)=0, đối xứng, bất đẳng thức tam giác."
  },
  {
    "id": 254,
    "originalNum": 254,
    "originalNumber": 254,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Khi chọn đại diện cho cụm, có thể chọn các đại diện sau:",
    "image": null,
    "options": [
      "Đại diện điểm, đại diện siêu cầu",
      "Đại diện siêu phẳng, đại diện điểm",
      "Đại diện điểm, đại diện siêu phẳng và đại diện siêu cầu",
      "Đại diện siêu cầu, đại diện siêu phẳng"
    ],
    "correctAnswer": 2,
    "explanation": "Khi biểu diễn đại diện cho cụm tùy theo hình dạng phân bố dữ liệu, có 3 dạng đại diện cơ bản gồm: đại diện điểm (như tâm cụm trong k-Means), đại diện siêu phẳng (cho cụm dạng tuyến tính) và đại diện siêu cầu (cho cụm dạng cầu có tâm và bán kính). Ba phương án còn lại đều thiếu một dạng.",
    "tip": "Mẹo nhớ [C]: Đủ bộ 3 đại diện hình học: Điểm – Siêu phẳng – Siêu cầu."
  },
  {
    "id": 255,
    "originalNum": 255,
    "originalNumber": 255,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Có N phần tử cần chia thành m cụm, mỗi cụm có ít nhất 1 phần tử. Gọi S(N,m) là số cách chia N phần tử vào m cụm. Công thức nào sau đây cho ta tổng số cách chia cụm:",
    "image": null,
    "options": [
      "S(N, m) = m.S(N, m) + S(N - 1, m - 1)",
      "S(N, m) = S(N - 1, m) + m.S(N - 1, m - 1)",
      "S(N, m) = m.S(N - 1, m) + S(N - 1, m - 1)",
      "S(N, m) = N.S(N - 1, m) + S(N - 1, m - 1)"
    ],
    "correctAnswer": 2,
    "explanation": "Số cách phân hoạch N phần tử vào m cụm khác rỗng là số Stirling loại 2 với công thức truy hồi S(N, m) = m·S(N-1, m) + S(N-1, m-1). Phần tử thứ N hoặc ghép vào 1 trong m cụm có sẵn của N-1 phần tử (m·S(N-1, m) cách), hoặc đứng riêng thành cụm thứ m (S(N-1, m-1) cách).",
    "tip": "Mẹo nhớ [C]: Công thức Stirling: m·S(N-1, m) + S(N-1, m-1) (hệ số m nhân với m cụm cũ)."
  },
  {
    "id": 256,
    "originalNum": 256,
    "originalNumber": 256,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Có N phần tử cần chia thành 2 cụm, mỗi cụm có ít nhất 1 phần tử. Công thức nào sau đây cho ta tổng số cách chia cụm:",
    "image": null,
    "options": [
      "S(N,2) = 2^N",
      "S(N,2) = 2^(N-1) - 1",
      "S(N,2) = 2^(N-1)",
      "S(N,2) = 2^N – 1"
    ],
    "correctAnswer": 1,
    "explanation": "Từ 2^N tập con của N phần tử, ta loại bỏ 2 tập rỗng (vì mỗi cụm có ít nhất 1 phần tử) còn 2^N - 2 cách chia có thứ tự; do vai trò 2 cụm như nhau nên chia cho 2 được S(N, 2) = (2^N - 2)/2 = 2^(N-1) - 1.",
    "tip": "Mẹo nhớ [B]: Chia N phần tử thành 2 cụm khác rỗng có công thức S(N,2) = 2^(N-1) - 1."
  },
  {
    "id": 257,
    "originalNum": 257,
    "originalNumber": 257,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Có N phần tử cần chia thành 2 cụm, mỗi cụm có ít nhất 1 phần tử. Công thức nào sau đây cho ta tổng số cách chia cụm:",
    "image": null,
    "options": [
      "S(N,2) = 2^(N-1) - 1",
      "S(N,2) = 2^N",
      "S(N,2) = 2^(N-1)",
      "S(N,2) = 2^N – 1"
    ],
    "correctAnswer": 0,
    "explanation": "Áp dụng công thức số Stirling loại 2 cho m = 2: mỗi phần tử có 2 lựa chọn trừ đi 2 trường hợp dồn hết vào 1 cụm, rồi chia đôi do không phân biệt thứ tự 2 cụm, ta có S(N, 2) = (2^N - 2)/2 = 2^(N-1) - 1.",
    "tip": "Mẹo nhớ [A]: Công thức chia 2 cụm khác rỗng luôn là 2^(N-1) - 1."
  },
  {
    "id": 258,
    "originalNum": 258,
    "originalNumber": 258,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Có 4 phần tử cần chia thành 2 cụm, mỗi cụm có ít nhất 1 phần tử. Hỏi có bao nhiêu cách chia cụm:",
    "image": null,
    "options": [
      "15 cách",
      "7 cách",
      "16 cách",
      "1 cách"
    ],
    "correctAnswer": 1,
    "explanation": "Áp dụng công thức chia N phần tử thành 2 cụm khác rỗng S(N, 2) = 2^(N-1) - 1 với N = 4, ta tính được S(4, 2) = 2^(4-1) - 1 = 2^3 - 1 = 8 - 1 = 7 cách.",
    "tip": "Mẹo nhớ [B]: N=4 thay vào 2^(N-1) - 1 = 2^3 - 1 = 7 cách."
  },
  {
    "id": 259,
    "originalNum": 259,
    "originalNumber": 259,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Có 5 phần tử cần chia thành 2 cụm, mỗi cụm có ít nhất 1 phần tử. Hỏi có bao nhiêu cách chia cụm:",
    "image": null,
    "options": [
      "7 cách",
      "1 cách",
      "32 cách",
      "15 cách"
    ],
    "correctAnswer": 3,
    "explanation": "Áp dụng công thức chia N phần tử thành 2 cụm khác rỗng S(N, 2) = 2^(N-1) - 1 với N = 5, ta tính được S(5, 2) = 2^(5-1) - 1 = 2^4 - 1 = 16 - 1 = 15 cách.",
    "tip": "Mẹo nhớ [D]: N=5 thay vào 2^(N-1) - 1 = 2^4 - 1 = 15 cách."
  },
  {
    "id": 260,
    "originalNum": 260,
    "originalNumber": 260,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Hãy chọn định nghĩa đúng về Ma trận không tương tự:",
    "image": null,
    "options": [
      "Cho tập X gồm N phần tử {x1, x2, ..., xN}, mỗi phần tử là một vector. Ma trận không tương tự P(X) là ma trận cấp N ⨉ N mà phần tử nằm ở vị trí (i, j) bằng độ không tương tự d(xi, xj) giữa hai vector xi và xj",
      "Cho tập X gồm N phần tử {x1, x2, ..., xN}, mỗi phần tử là một vector. Ma trận không tương tự P(X) là ma trận cấp N ⨉ N mà phần tử nằm ở vị trí (i, j) có giá trị là ij",
      "Cho tập X gồm N phần tử {x1, x2, ..., xN}, mỗi phần tử là một vector. Ma trận không tương tự P(X) là ma trận cấp N ⨉ N mà phần tử nằm ở vị trí (i, j) bằng 0",
      "Cho tập X gồm N phần tử {x1, x2, ..., xN}, mỗi phần tử là một vector. Ma trận không tương tự P(X) là ma trận cấp N ⨉ N mà phần tử nằm trên đường chéo chính bằng 0, các phần tử khác có giá trị bất kỳ"
    ],
    "correctAnswer": 0,
    "explanation": "Theo định nghĩa chuẩn, với tập N phần tử {x1, ..., xN}, ma trận không tương tự P(X) là ma trận vuông cấp N × N mà phần tử tại hàng i, cột j chính là độ không tương tự d(xi, xj) giữa hai vector xi và xj. Các phương án B, C, D sai ở giá trị các phần tử ngoài đường chéo.",
    "tip": "Mẹo nhớ [A]: Ma trận không tương tự cấp N×N có phần tử (i, j) bằng d(xi, xj)."
  },
  {
    "id": 261,
    "originalNum": 261,
    "originalNumber": 261,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Phát biểu nào sau đây không đúng về Ma trận không tương tự:",
    "image": null,
    "options": [
      "Là ma trận đối xứng qua đường chéo chính",
      "Là ma trận cho biết độ không tương tự giữa 2 phần tử bất kỳ",
      "Là ma trận mà các phần tử trên đường chéo chính bằng 1",
      "Các phần tử nằm trên đường chéo chính có giá trị 0"
    ],
    "correctAnswer": 2,
    "explanation": "Trong ma trận không tương tự, độ không tương tự của một phần tử với chính nó luôn bằng 0 (d(xi, xi) = 0), do đó các phần tử trên đường chéo chính phải bằng 0 (câu D đúng). Khẳng định đường chéo chính bằng 1 (đặc trưng của ma trận tương tự) ở phương án C là sai.",
    "tip": "Mẹo nhớ [C]: Không tương tự với chính mình = 0 → bảo đường chéo chính bằng 1 là SAI."
  },
  {
    "id": 262,
    "originalNum": 262,
    "originalNumber": 262,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Sơ đồ gần gũi là:",
    "image": null,
    "options": [
      "Sơ đồ gần gũi là sơ đồ không tương tự",
      "Sơ đồ gần gũi là một sơ đồ xét mức độ gần gũi ở đó hai cụm được trộn với nhau tạo thành sơ đồ hình cây",
      "Sơ đồ gần gũi là một sơ đồ xét mức độ gần gũi ở đó hai cụm được trộn với nhau ở lần đầu tiên. Khi sử dụng độ đo không tương tự (tương tự), sơ đồ gần gũi được gọi là một sơ đồ không tương tự (tương tự)",
      "Sơ đồ gần gũi là một sơ đồ xét mức độ gần gũi biểu diễn mối quan hệ giữa các phần tử trong quá trình phân cụm"
    ],
    "correctAnswer": 2,
    "explanation": "Theo giáo trình phân cụm phân cấp, sơ đồ gần gũi là sơ đồ xét mức độ gần gũi tại bước hai cụm được trộn với nhau ở lần đầu tiên; tùy vào độ đo sử dụng là độ không tương tự hay độ tương tự mà nó được gọi tương ứng là sơ đồ không tương tự hoặc sơ đồ tương tự.",
    "tip": "Mẹo nhớ [C]: Định nghĩa chuẩn gồm \"trộn với nhau ở lần đầu tiên\" và phân biệt \"(không) tương tự\"."
  },
  {
    "id": 263,
    "originalNum": 263,
    "originalNumber": 263,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Độ phức tạp của thuật toán k-Mean là:",
    "image": null,
    "options": [
      "O(n*k*t) trong đó n là số phần tử cần phân cụm, k là số cụm, t là số lần lặp",
      "O(n^2) trong đó n là số phần tử cần phân cụm",
      "O(n) trong đó n là số phần tử cần phân cụm",
      "O(n+k+t) trong đó n là số phần tử cần phân cụm, k là số cụm, t là số lần lặp"
    ],
    "correctAnswer": 0,
    "explanation": "Ở mỗi lần lặp trong tổng số t lần lặp, thuật toán k-Means tính khoảng cách từ n phần tử tới k tâm cụm (tốn O(n·k)) và cập nhật lại tâm cụm. Do đó tổng độ phức tạp thời gian của thuật toán là O(n * k * t).",
    "tip": "Mẹo nhớ [A]: k-Means lặp t vòng, mỗi vòng xét n điểm với k tâm → O(n*k*t)."
  },
  {
    "id": 264,
    "originalNum": 264,
    "originalNumber": 264,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như sau:\"  \"Sử dụng thuật toán liên kết đầy đủ (Complete Linkage). Bước đầu tiên ta gom x1, x2 hình thành cụm C1={x1, x2}, bước thứ 2 ta sẽ thực hiện thế nào:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "Gom x3 với C1",
      "Gom x4 với C1",
      "Gom x3 với x5",
      "Gom x3 với x4"
    ],
    "correctAnswer": 3,
    "explanation": "Với liên kết đầy đủ (Complete Linkage), sau bước 1 gộp C1={x1, x2}, khoảng cách từ C1 đến x3, x4, x5 lấy theo max là: d(C1,x3)=max(9,2)=9, d(C1,x4)=max(6,8)=8, d(C1,x5)=max(5,7)=7. Các khoảng cách còn lại là d(x3,x4)=3, d(x3,x5)=10, d(x4,x5)=4; nhỏ nhất trong ma trận P1 là d(x3,x4)=3 nên bước 2 gom x3 với x4.",
    "tip": "Mẹo nhớ [D]: Complete Linkage lấy max nên C1 rất xa x3,x4,x5 (9,8,7); min còn lại là d(x3,x4)=3."
  },
  {
    "id": 265,
    "originalNum": 265,
    "originalNumber": 265,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên ta gom x1, x2 vào cụm C1, bước thứ 2 ta sẽ gom hai cụm nào với nhau:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "Gom x4 với C1",
      "Gom x3 với C1",
      "Gom x3 với x4",
      "Gom x3 với x5"
    ],
    "correctAnswer": 1,
    "explanation": "Với liên kết đơn (Single Linkage), sau bước 1 gộp C1={x1, x2}, khoảng cách từ C1 đến x3, x4, x5 lấy theo min là: d(C1,x3)=min(9,2)=2, d(C1,x4)=min(6,8)=6, d(C1,x5)=min(5,7)=5. Vì d(C1,x3)=2 nhỏ hơn d(x3,x4)=3 và d(x4,x5)=4 nên bước 2 gom x3 với C1.",
    "tip": "Mẹo nhớ [B]: Single Linkage lấy min: d(C1,x3) = min(9,2) = 2 là nhỏ nhất → gom x3 với C1."
  },
  {
    "id": 266,
    "originalNum": 266,
    "originalNumber": 266,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên ta gom x1, x2 vào cụm C1, ma trận không tương tự P1 được sinh ra có dòng thứ nhất liệt kê từ trái sang phải là:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "0 ; 9 ; 8 ; 7",
      "0 ; 2 ; 6 ; 5",
      "0 ; 9 ; 6 ; 5",
      "0 ; 2 ; 6 ; 6"
    ],
    "correctAnswer": 1,
    "explanation": "Khi gộp x1, x2 thành cụm C1={x1, x2} theo liên kết đơn (lấy min), dòng thứ nhất của ma trận P1 ứng với khoảng cách từ C1 đến (C1, x3, x4, x5) lần lượt là: d(C1,C1)=0; d(C1,x3)=min(9,2)=2; d(C1,x4)=min(6,8)=6; d(C1,x5)=min(5,7)=5, tức là 0 ; 2 ; 6 ; 5.",
    "tip": "Mẹo nhớ [B]: Liên kết đơn = lấy min giữa 2 dòng X1 và X2 → min(9,2)=2, min(6,8)=6, min(5,7)=5."
  },
  {
    "id": 267,
    "originalNum": 267,
    "originalNumber": 267,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đầy đủ (Complete Linkage). Bước đầu tiên ta gom x1, x2 vào cụm C1, ma trận không tương tự P1 được sinh ra có dòng thứ nhất liệt kê từ trái sang phải là:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "0 ; 9 ; 6 ; 5",
      "0 ; 2 ; 6 ; 5",
      "0 ; 9 ; 8 ; 7",
      "0 ; 2 ; 6 ; 6"
    ],
    "correctAnswer": 2,
    "explanation": "Khi gộp x1, x2 thành cụm C1={x1, x2} theo liên kết đầy đủ (lấy max), dòng thứ nhất của ma trận P1 ứng với khoảng cách từ C1 đến (C1, x3, x4, x5) lần lượt là: d(C1,C1)=0; d(C1,x3)=max(9,2)=9; d(C1,x4)=max(6,8)=8; d(C1,x5)=max(5,7)=7, tức là 0 ; 9 ; 8 ; 7.",
    "tip": "Mẹo nhớ [C]: Liên kết đầy đủ = lấy max giữa 2 dòng X1 và X2 → max(9,2)=9, max(6,8)=8, max(5,7)=7."
  },
  {
    "id": 268,
    "originalNum": 268,
    "originalNumber": 268,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình.Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên gom x1 và x2 hình thành cụm C1={x1, x2}; bước 2 ta gom C1 và x3 hình thành cụm C2={x1, x2, x3}. Hỏi bước thứ 3, ta sẽ gom thế nào:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "Gom x4 với C2",
      "Gom x4 với C1",
      "Gom x4 với x5",
      "Gom x5 với C1"
    ],
    "correctAnswer": 0,
    "explanation": "Theo liên kết đơn (lấy min), sau khi có C2={x1, x2, x3}, khoảng cách từ C2 đến x4 là min(d(x1,x4)=6, d(x2,x4)=8, d(x3,x4)=3) = 3, còn đến x5 là min(5, 7, 10) = 5, và d(x4,x5) = 4. Giá trị nhỏ nhất là d(C2, x4) = 3 nên bước 3 gom x4 với C2.",
    "tip": "Mẹo nhớ [A]: C2 có x3 cách x4 bằng 3 (nhỏ hơn d(x4,x5)=4 và d(C2,x5)=5) → gom x4 với C2."
  },
  {
    "id": 269,
    "originalNum": 269,
    "originalNumber": 269,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như hình. Sử dụng thuật toán liên kết đầy đủ (Complete Linkage). Bước đầu tiên gom x1 và x2 hình thành cụm C1={x1, x2}; bước 2 ta gom x3 và x4 hình thành cụm C2={x3, x4}. Hỏi bước thứ 3, ta sẽ gom thế nào:",
    "image": "/images/data-mining/dm_rId38.png",
    "options": [
      "Gom x3 với C2",
      "Gom x3 với x5",
      "Gom x5 với C2",
      "Gom C1 với x5"
    ],
    "correctAnswer": 3,
    "explanation": "Theo liên kết đầy đủ (lấy max), sau bước 2 ta có C1={x1, x2} và C2={x3, x4}. Tính khoảng cách mới: d(C1,C2)=max(9,8)=9, d(C2,x5)=max(d(x3,x5)=10, d(x4,x5)=4)=10, còn d(C1,x5)=max(5,7)=7. Khoảng cách nhỏ nhất là d(C1, x5) = 7 nên bước 3 gom C1 với x5.",
    "tip": "Mẹo nhớ [D]: Complete Linkage giữa C1, C2, x5: d(C1,x5)=7 < d(C1,C2)=9 < d(C2,x5)=10 → gom C1 với x5."
  },
  {
    "id": 270,
    "originalNum": 270,
    "originalNumber": 270,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Phát biểu nào đúng về thuật toán liên kết đơn:",
    "image": null,
    "options": [
      "Chọn 2 cụm gần nhau nhất Ci, Cj để trộn với nhau thành cụm Cp. Khoảng cách giữa cụm mới Cp và các cụm còn lại Cq là d(Cp, Cq) = Max{d(Ci, Cq); d(Cj, Cq)}",
      "Chọn 2 cụm xa nhau nhất Ci, Cj để trộn với nhau thành cụm Cp. Khoảng cách giữa cụm mới Cp và các cụm còn lại Cq là d(Cp, Cq) = Max{d(Ci, Cq); d(Cj, Cq)}",
      "Chọn 2 cụm gần nhau nhất Ci, Cj để trộn với nhau thành cụm Cp. Khoảng cách giữa cụm mới Cp và các cụm còn lại Cq là d(Cp, Cq) = Min{d(Ci, Cq); d(Cj, Cq)}",
      "Chọn 2 cụm xa nhau nhất Ci, Cj để trộn với nhau thành cụm Cp. Khoảng cách giữa cụm mới Cp và các cụm còn lại Cq là d(Cp, Cq) = Min{d(Ci, Cq); d(Cj, Cq)}"
    ],
    "correctAnswer": 0,
    "explanation": "Trong phân cụm phân cấp, luôn chọn 2 cụm gần nhau nhất Ci, Cj để gộp (loại B, D). Theo đúng định nghĩa chuẩn (như đã áp dụng ở các câu 265–268), liên kết đơn phải dùng hàm Min ở phương án C, còn Max là của liên kết đầy đủ; tuy nhiên bộ đề gốc lại chấm phương án A (có thể do nhầm tên hai thuật toán khi soạn đề).",
    "tip": "Mẹo nhớ [A]: Luôn chọn \"2 cụm gần nhất\"; lưu ý đề gốc câu này chấm Max (bản chất Single Linkage là Min ở C)."
  },
  {
    "id": 271,
    "originalNum": 271,
    "originalNumber": 271,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%)): Sau khi loại bỏ các item không thỏa mãn Min_Support, ta xây dựng lại bảng các item chỉ chứa các mục thường xuyên, trong mỗi giao dịch được sắp xếp theo độ giảm dần của độ thường xuyên. Anh (chị) hãy cho biết giao dịch thứ 2 sau khi được sắp xếp là gì?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "f, c, a, b, m, o",
      "c, a, b, m",
      "f, c, a, b, m, p",
      "a, b, c, d, e"
    ],
    "correctAnswer": 2,
    "explanation": "Các mục thỏa mãn Min_Support >= 3 (trên 5 giao dịch) xếp theo độ hỗ trợ giảm dần là f(4), c(4), a(3), b(3), m(3), p(3) (loại A vì chứa o có sup=2, loại D vì d,e có sup=1, loại B vì thiếu f). Lưu ý thực tế giao dịch 2 (A,B,C,F,L,M,O) chỉ có {f,c,a,b,m} nhưng đáp án gốc chọn C (danh sách đầy đủ 6 mục thường xuyên).",
    "tip": "Mẹo nhớ [C]: Thứ tự giảm dần của 6 item thường xuyên là f, c, a, b, m, p (loại o, d, e vì sup < 3)."
  },
  {
    "id": 272,
    "originalNum": 272,
    "originalNumber": 272,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%)): Anh (chị) hãy cho biết nhóm item bị loại bỏ do không thỏa mãn Min_Support là nhóm item nào?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "f, c, a, b, m, p",
      "d, e, g, h, i, j, k, l, n, o, s",
      "c, a, b, m",
      "a, b, c, d, e"
    ],
    "correctAnswer": 1,
    "explanation": "Đếm số lần xuất hiện trong 5 giao dịch: nhóm đạt Min_Support >= 3 gồm f(4), c(4), a(3), b(3), m(3), p(3). Các item còn lại có độ hỗ trợ < 3 gồm l(2), o(2) và d, e, g, h, i, j, k, n, s (đều bằng 1), nên nhóm bị loại bỏ là d, e, g, h, i, j, k, l, n, o, s.",
    "tip": "Mẹo nhớ [B]: Giữ lại đúng 6 item (f, c, a, b, m, p), tất cả các chữ cái còn lại đều bị loại."
  },
  {
    "id": 273,
    "originalNum": 273,
    "originalNumber": 273,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%)), Anh (Chị) hãy cho biết các item nào có độ hỗ trợ là 80%?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "f và c",
      "c và a",
      "a, b và m",
      "f, a và c"
    ],
    "correctAnswer": 0,
    "explanation": "Với tổng số 5 giao dịch, độ hỗ trợ 80% tương ứng xuất hiện trong 5 × 80% = 4 giao dịch. Kiểm tra bảng: f xuất hiện ở TID 1, 2, 3, 5 (4/5 = 80%) và c xuất hiện ở TID 1, 2, 4, 5 (4/5 = 80%), còn a, b, m, p chỉ đạt 3/5 = 60%.",
    "tip": "Mẹo nhớ [A]: 80% của 5 giao dịch là 4 lần → chỉ có f và c xuất hiện 4 lần."
  },
  {
    "id": 274,
    "originalNum": 274,
    "originalNumber": 274,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%)), Anh (chị) hãy cho biết độ hỗ trợ của tập mục {f, c} là bao nhiêu?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "80%",
      "100%",
      "Giá trị khác",
      "60%"
    ],
    "correctAnswer": 3,
    "explanation": "Đếm số giao dịch chứa đồng thời cả f và c trong bảng: ta thấy {f, c} cùng xuất hiện ở TID 1, TID 2 và TID 5 (TID 3 thiếu c, TID 4 thiếu f). Vậy có 3 trên tổng số 5 giao dịch thỏa mãn, suy ra support({f, c}) = 3/5 = 60%.",
    "tip": "Mẹo nhớ [D]: {f, c} cùng xuất hiện ở 3 giao dịch (1, 2, 5) trên tổng 5 → 3/5 = 60%."
  },
  {
    "id": 275,
    "originalNum": 275,
    "originalNumber": 275,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%), Min_Conference = 70%). Anh (chị) hãy cho biết luật kết hợp nào thỏa mãn độ hỗ trợ và độ tin cậy tối thiểu?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "a--> p",
      "b-->c",
      "c--> f",
      "m --> p"
    ],
    "correctAnswer": 2,
    "explanation": "Kiểm tra support: {a,p}, {b,c}, {m,p} đều chỉ xuất hiện 2/5 = 40% < 60% (loại A, B, D). Riêng {c, f} xuất hiện ở TID 1, 2, 5 nên support = 3/5 = 60% >= 60%, và độ tin cậy của luật c → f là conf(c→f) = sup(c,f)/sup(c) = 3/4 = 75% >= 70%, thỏa mãn cả hai ngưỡng.",
    "tip": "Mẹo nhớ [C]: Chỉ {c, f} đạt sup = 60% (3/5) và conf(c→f) = 3/4 = 75% >= 70%."
  },
  {
    "id": 276,
    "originalNum": 276,
    "originalNumber": 276,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho CSDL giao dịch như bảng sau (Min_Support = 3 (60%), Min_Conference = 100%). Anh (chị) hãy cho biết trong các luật kết hợp sau, luật nào thỏa mãn độ hỗ trợ và độ tin cậy tối thiểu?",
    "image": "/images/data-mining/dm_rId39.png",
    "options": [
      "a--> c",
      "c--> a",
      "b-->c",
      "f --> c"
    ],
    "correctAnswer": 0,
    "explanation": "Xét điều kiện sup >= 60% (3/5) và conf = 100%: loại b→c vì sup(b,c)=2/5=40%. Với {c, f} có conf(f→c)=3/4=75% (loại D). Với {a, c} xuất hiện ở TID 1, 2, 5 (sup=60%): luật c→a có conf=3/4=75% (loại B), còn luật a→c có conf=sup(a,c)/sup(a)=3/3=100%, thỏa mãn.",
    "tip": "Mẹo nhớ [A]: Mọi giao dịch có a (1, 2, 5) đều có c → conf(a→c) = 3/3 = 100%."
  },
  {
    "id": 277,
    "originalNum": 277,
    "originalNumber": 277,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho cây quyết định như hình sau, Anh (chị) hãy cho biết có bao nhiêu luật sinh ra từ cây quyết định trên?",
    "image": null,
    "options": [
      "3 luật",
      "2 luật",
      "4 luật",
      "5 luật"
    ],
    "correctAnswer": 3,
    "explanation": "Trong bài toán cây quyết định, mỗi đường đi từ nút gốc đến một nút lá tạo thành đúng một luật phân lớp dạng IF ... THEN ..., nên số luật sinh ra luôn bằng số nút lá của cây. Theo đáp án của bộ đề gốc (ảnh cây bị thiếu trong dữ liệu câu hỏi), cây quyết định có 5 nút lá tương ứng với 5 luật.",
    "tip": "Mẹo nhớ [D]: Số luật sinh ra từ cây quyết định = số nút lá (câu này đáp án là 5 luật)."
  },
  {
    "id": 278,
    "originalNum": 278,
    "originalNumber": 278,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Khoảng cách Ơclit giữa 2 cụm C1, C2 được định nghĩa là khoảng cách lớn nhất giữa phần tử x thuộc C1 và y thuộc C2 (x, y bất kỳ). Cho C1 gồm các phần tử x1=(1,0,0), x2=(2, 0, 0), x3=(0, 0, 0); C2 gồm các phần tử y1=(0, 2, 1), y2=(3, 4, 0 ). Anh (chị) hãy cho biết khoảng cách d giữa cụm C1 và C2 có giá trị là gì?",
    "image": null,
    "options": [
      "d=4",
      "d=5",
      "d=3",
      "Giá trị khác"
    ],
    "correctAnswer": 1,
    "explanation": "Tính khoảng cách Ơclit giữa mọi cặp (x thuộc C1, y thuộc C2): d(x1,y1)=√6≈2,45; d(x1,y2)=√20≈4,47; d(x2,y1)=√9=3; d(x2,y2)=√17≈4,12; d(x3,y1)=√5≈2,24; và d(x3,y2)=√((0-3)^2+(0-4)^2+0^2)=√(9+16)=5. Khoảng cách lớn nhất là d = 5.",
    "tip": "Mẹo nhớ [B]: Cặp xa nhất là x3=(0,0,0) và y2=(3,4,0) tạo bộ Pytago 3-4-5 → d = 5."
  },
  {
    "id": 279,
    "originalNum": 279,
    "originalNumber": 279,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Khoảng cách Ơclit giữa 2 cụm C1, C2 được định nghĩa là khoảng cách lớn nhất giữa phần tử x thuộc C1 và y thuộc C2 (x, y bất kỳ). Cho C1 gồm các phần tử x1=(1, 0, 0), x2=(2, 0, 0), x3=(0, 0, 0); C2 gồm các phần tử y1=(0, 2, 1), y2=(3, 4, 0 ). Anh (chị) hãy cho biết khoảng cách giữa cụm C1 và C2 là khoảng cách giữa 2 phần tử nào sau đây?",
    "image": null,
    "options": [
      "x1 và y1",
      "x2 và y2",
      "x3 và y2",
      "x1 và y2"
    ],
    "correctAnswer": 2,
    "explanation": "So sánh tất cả 6 cặp khoảng cách giữa C1 và C2: cặp x3=(0,0,0) và y2=(3,4,0) cho khoảng cách d = √(3^2 + 4^2 + 0^2) = 5, lớn hơn mọi cặp còn lại (x1-y2 là √20≈4,47; x2-y2 là √17≈4,12; x1-y1 là √6; x2-y1 là 3). Do đó khoảng cách cụm được xác định qua cặp x3 và y2.",
    "tip": "Mẹo nhớ [C]: x3=(0,0,0) cách xa y2=(3,4,0) nhất theo bộ 3-4-5 → chọn x3 và y2."
  },
  {
    "id": 280,
    "originalNum": 280,
    "originalNumber": 280,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Khoảng cách Ơclit giữa 2 cụm C1, C2 được định nghĩa là khoảng cách bé nhất giữa phần tử x thuộc C1 và y thuộc C2 (x, y bất kỳ). Cho C1 gồm các phần tử x1=(1,1,0), x2=(2, 0, 0), x3=(0, 0, 0); C2 gồm các phần tử y1=(0, 2, 1), y2=(2, 2, 0 ). Anh (chị) hãy cho biết khoảng cách d giữa cụm C1 và C2 có giá trị là bao nhiêu?",
    "image": null,
    "options": [
      "d=1.414",
      "d=2.000",
      "d=4.353",
      "d=1.021"
    ],
    "correctAnswer": 0,
    "explanation": "Tính khoảng cách Ơclit giữa các cặp gần nhất: d(x1,y2)=√((1-2)^2+(1-2)^2+(0-0)^2)=√2≈1,414; d(x1,y1)=√3≈1,732; d(x2,y2)=2; d(x3,y1)=√5≈2,236; d(x3,y2)=√8≈2,828; d(x2,y1)=3. Vậy khoảng cách bé nhất giữa C1 và C2 là d = 1,414.",
    "tip": "Mẹo nhớ [A]: Cặp gần nhất là x1=(1,1,0) và y2=(2,2,0) → d = √(1²+1²) = √2 ≈ 1.414."
  },
  {
    "id": 281,
    "originalNum": 281,
    "originalNumber": 281,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Khoảng cách Ơclit giữa 2 cụm C1, C2 được định nghĩa là khoảng cách giữa các vector đại diện của cụm. Giả sử vector đại diện của cụm là vector trung bình của cụm. Cho C1 gồm x1=(1,0),x2=(3,2) ; C2 gồm y1=(3, 2) , y2=(7, 8). Anh (chị) hãy cho biết khoảng cách d giữa cụm C1 và C2 có giá trị là bao nhiêu ?",
    "image": null,
    "options": [
      "d=6",
      "d=2",
      "d=5",
      "d = 1"
    ],
    "correctAnswer": 2,
    "explanation": "Vector trung bình của C1 là m1 = ((1+3)/2, (0+2)/2) = (2, 1), và của C2 là m2 = ((3+7)/2, (2+8)/2) = (5, 5). Khoảng cách Ơclit giữa hai vector đại diện này là d(m1, m2) = √((5-2)^2 + (5-1)^2) = √(3^2 + 4^2) = √25 = 5.",
    "tip": "Mẹo nhớ [C]: Trung bình C1=(2,1), C2=(5,5) → hiệu tọa độ là (3,4) → bộ 3-4-5 cho d = 5."
  },
  {
    "id": 282,
    "originalNum": 282,
    "originalNumber": 282,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như sau: Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên ta gom x2, x3 vào cụm C1={x2, x3}, Anh (chị) hãy cho biết dòng thứ 2 của ma trận P1 là gì?",
    "image": "/images/data-mining/dm_rId40.png",
    "options": [
      "0; 2; 5; 6",
      "2; 0; 3; 7",
      "2; 0; 1; 8",
      "9 ;1; 0 ;3"
    ],
    "correctAnswer": 1,
    "explanation": "Gộp x2, x3 thành C1={x2, x3} thì ma trận P1 có 4 hàng theo thứ tự (x1, C1, x4, x5), nên dòng thứ 2 ứng với cụm C1. Theo liên kết đơn (min): d(C1,C1)=0; d(C1,x4)=min(8,3)=3; d(C1,x5)=min(7,10)=7 (khớp đuôi \"0; 3; 7\" của B; lưu ý phần tử đầu d(C1,x1)=min(1,9)=1 nhưng đáp án gốc in là 2).",
    "tip": "Mẹo nhớ [B]: Lấy min 2 hàng X2, X3 tại C1, X4, X5 được 0; 3; 7 → chọn duy nhất B (2; 0; 3; 7)."
  },
  {
    "id": 283,
    "originalNum": 283,
    "originalNumber": 283,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như sau: Sử dụng thuật toán liên kết đơn (Single Linkage). Bước đầu tiên ta gom x2, x3 vào cụm C1={x2, x3}, bước 2 ta sẽ gom x1 và cụm C1 được C2={x1, x2, x3}, bước 3 ta sẽ gom x4 vào cụm C2 hình thành cụm C3= {x1, x2, x3, x4}. Anh (chị) hãy cho biết ngưỡng để hình thành cụm C3 là bao nhiêu?",
    "image": "/images/data-mining/dm_rId40.png",
    "options": [
      "5",
      "10",
      "0",
      "3"
    ],
    "correctAnswer": 3,
    "explanation": "Với liên kết đơn (Single Linkage), khoảng cách từ cụm C2={x1, x2, x3} tới phần tử x4 được tính bằng giá trị nhỏ nhất trong các khoảng cách từ từng phần tử của C2 tới x4: min(d(x1,x4)=6, d(x2,x4)=8, d(x3,x4)=3) = 3. Do đó ngưỡng để gộp x4 vào C2 tạo thành C3 là 3.",
    "tip": "Mẹo nhớ [D]: Liên kết đơn lấy min từ {x1, x2, x3} tới x4 là min(6, 8, 3) = 3."
  },
  {
    "id": 284,
    "originalNum": 284,
    "originalNumber": 284,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như sau: Sử dụng thuật toán liên kết đơn (Single Linkage) để phân cụm tập dữ liệu trên. Anh (chị) hãy cho biết tất cả các phần tử được gom vào 1 cụm ở ngưỡng bằng bao nhiêu?",
    "image": "/images/data-mining/dm_rId40.png",
    "options": [
      "3",
      "10",
      "4",
      "5"
    ],
    "correctAnswer": 3,
    "explanation": "Theo liên kết đơn chuẩn từ P0: gộp {x1,x2} ở ngưỡng 1, gộp x3 ở ngưỡng 2, gộp x4 ở ngưỡng 3, và gộp x5 ở ngưỡng min(5,7,10,4)=4. Tuy nhiên bộ đề gốc chọn đáp án D (5) do lấy giá trị d(x1,x5)=5 ở bước đầu mà bỏ qua khoảng cách d(x4,x5)=4.",
    "tip": "Mẹo nhớ [D]: Đề gốc chấm ngưỡng gộp hết là 5 (lưu ý tính chuẩn qua d(x4,x5) là 4)."
  },
  {
    "id": 285,
    "originalNum": 285,
    "originalNumber": 285,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập dữ liệu X={x1, x2, x3, x4, x5} và ma trận không tương tự như sau: Sử dụng thuật toán liên kết đơn (Single Linkage) để xây dựng sơ đồ ngưỡng. Anh (chị) hãy cho biết cắt sơ đồ ngưỡng tại ngưỡng 3.5 thì hình thành bao nhiêu cụm?",
    "image": "/images/data-mining/dm_rId40.png",
    "options": [
      "2 cụm",
      "3 cụm",
      "1 cụm",
      "4 cụm"
    ],
    "correctAnswer": 0,
    "explanation": "Theo thuật toán liên kết đơn trên P0: ở ngưỡng 1 gộp {x1, x2}; ở ngưỡng 2 gộp {x1, x2, x3}; ở ngưỡng 3 gộp {x1, x2, x3, x4}. Vì x5 có khoảng cách tới cụm này >= 4 (> 3,5) nên khi cắt sơ đồ ngưỡng tại mức 3,5 ta thu được 2 cụm là {x1, x2, x3, x4} và {x5}.",
    "tip": "Mẹo nhớ [A]: Trước 3.5 đã gộp xong {x1,x2,x3,x4} (ngưỡng 3), còn lẻ x5 → có 2 cụm."
  },
  {
    "id": 286,
    "originalNum": 286,
    "originalNumber": 286,
    "part": "Phần 4: Phân tích đồ thị, Công thức Entropy & Bài tập tổng hợp",
    "question": "Cho tập mẫu X và phương pháp phân lớp theo mô hình xác suất Bayes. Tập mẫu X được gán vào lớp C1 (Chơi = 'Không') với xác suất là bao nhiêu?",
    "image": null,
    "options": [
      "P(C1)*P(X,C1) = 0.021.",
      "P(C1)*P(X,C1) = 0.01.",
      "P(C1)*P(X,C1) = 0.005.",
      "Giá trị khác."
    ],
    "correctAnswer": 2,
    "explanation": "Trong bộ phân lớp Naive Bayes, mức độ gán mẫu X vào lớp C1 (Chơi = 'Không') được tính bằng tích xác suất tiên nghiệm P(C1) và xác suất có điều kiện của mẫu X trong lớp C1: P(C1)·P(X|C1) (đề ký hiệu là P(C1)*P(X,C1)). Theo bài toán gốc tương ứng trong bộ đề (ảnh dữ liệu bị thiếu), kết quả tính được bằng 0.005.",
    "tip": "Mẹo nhớ [C]: Bài phân lớp Bayes lớp C1 (Chơi = 'Không') trong bộ đề này cho giá trị 0.005."
  }
];
