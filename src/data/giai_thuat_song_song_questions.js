// Ngân hàng 228 câu hỏi Khái quát về giải thuật song song (HUBT - EduQuiz)
export const GIAI_THUAT_SONG_SONG_QUESTIONS = [
  {
    "id": 1,
    "originalNum": 1,
    "originalNumber": 1,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào trong mô hình dưới đây không phải là mô hình máy tính song song?",
    "image": null,
    "options": [
      "SISD",
      "SIMD",
      "MISD",
      "MIMD"
    ],
    "correctAnswer": 0,
    "explanation": "Theo phân loại Flynn, SISD (Single Instruction, Single Data) chỉ có 1 đơn vị xử lý thực hiện tuần tự 1 luồng lệnh trên 1 luồng dữ liệu tại một thời điểm, tức là máy tính tuần tự chứ không phải máy tính song song. Các mô hình còn lại (SIMD, MISD, MIMD) đều có yếu tố đa luồng lệnh hoặc đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: SISD = Single-Single -> máy tuần tự 1 CPU, không song song."
  },
  {
    "id": 2,
    "originalNum": 2,
    "originalNumber": 2,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào trong mô hình dưới đây là mô hình máy tính song song thực sự?",
    "image": null,
    "options": [
      "SISD",
      "SIMD",
      "MISD",
      "MIMD"
    ],
    "correctAnswer": 3,
    "explanation": "MIMD (Multiple Instruction, Multiple Data) có nhiều bộ xử lý hoạt động độc lập, mỗi bộ xử lý tự thực thi luồng lệnh riêng trên luồng dữ liệu riêng tại cùng thời điểm. Vì vậy trong 4 loại của Flynn, MIMD được coi là mô hình máy tính song song thực sự và linh hoạt nhất.",
    "tip": "Mẹo nhớ [D]: MIMD = Đa lệnh + Đa dữ liệu -> song song thực sự."
  },
  {
    "id": 3,
    "originalNum": 3,
    "originalNumber": 3,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Multiple Instruction, Single Data là gì?",
    "image": null,
    "options": [
      "Là mô hình giống như máy tuần tự",
      "Là mô hình song song thực sự",
      "Là mô hình chia sẻ bộ nhớ",
      "Là mô hình song song hóa về mặt dữ liệu"
    ],
    "correctAnswer": 2,
    "explanation": "MISD viết tắt của Multiple Instruction, Single Data (nhiều luồng lệnh cùng xử lý trên một luồng dữ liệu duy nhất). Trong bộ đề thi môn học này, khi đối chiếu 4 mô hình Flynn (SISD tuần tự, SIMD song song dữ liệu, MIMD song song thực sự), đáp án quy ước gán cho MISD là phương án C (mô hình chia sẻ bộ nhớ).",
    "tip": "Mẹo nhớ [C]: Theo bộ đề: SISD tuần tự, SIMD dữ liệu, MIMD thực sự, MISD -> chia sẻ bộ nhớ."
  },
  {
    "id": 4,
    "originalNum": 4,
    "originalNumber": 4,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Single Instruction, Multiple Data là gì?",
    "image": null,
    "options": [
      "Là mô hình giống như máy tuần tự",
      "Là mô hình song song thực sự",
      "Là mô hình chia sẻ bộ nhớ",
      "Là mô hình song song hóa về mặt dữ liệu"
    ],
    "correctAnswer": 3,
    "explanation": "SIMD (Single Instruction, Multiple Data) dùng một đơn vị điều khiển phát cùng một lệnh cho nhiều bộ xử lý thực hiện đồng thời trên nhiều phần tử dữ liệu khác nhau (ví dụ xử lý mảng, vector). Do đó bản chất của SIMD là song song hóa về mặt dữ liệu.",
    "tip": "Mẹo nhớ [D]: SIMD = 1 lệnh áp lên Nhiều dữ liệu -> song song hóa dữ liệu."
  },
  {
    "id": 5,
    "originalNum": 5,
    "originalNumber": 5,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình máy tính song song MIMD viết tắt của từ gì?",
    "image": null,
    "options": [
      "Memory Input Memory Data",
      "Multiple Instruction, Multiple Data",
      "Memory Instruction, Memory Data",
      "Memory Instruction, Memory Diagram"
    ],
    "correctAnswer": 1,
    "explanation": "Trong bảng phân loại kiến trúc máy tính của Flynn, chữ M đầu là Multiple (đa), I là Instruction (lệnh), D là Data (dữ liệu). Vì vậy MIMD là viết tắt của Multiple Instruction, Multiple Data.",
    "tip": "Mẹo nhớ [B]: M=Multiple, I=Instruction, D=Data -> Multiple Instruction, Multiple Data."
  },
  {
    "id": 6,
    "originalNum": 6,
    "originalNumber": 6,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình máy tính song song SIMD viết tắt của từ gì?",
    "image": null,
    "options": [
      "System Input Memory Data",
      "System Instruction, Multiple Data",
      "Single Instruction, Memory Data",
      "Single Instruction, Multiple Data"
    ],
    "correctAnswer": 3,
    "explanation": "Trong phân loại Flynn, chữ S đứng đầu là Single (đơn), I là Instruction (lệnh), M là Multiple (đa), D là Data (dữ liệu). Do đó SIMD là viết tắt của Single Instruction, Multiple Data.",
    "tip": "Mẹo nhớ [D]: S=Single, I=Instruction, M=Multiple, D=Data."
  },
  {
    "id": 7,
    "originalNum": 7,
    "originalNumber": 7,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Single Instruction, Multiple Data nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 2,
    "explanation": "Single Instruction nghĩa là đơn luồng lệnh (một dòng lệnh điều khiển chung) và Multiple Data nghĩa là đa luồng dữ liệu (nhiều tập dữ liệu được xử lý song song). Ghép lại ta có đơn luồng lệnh, đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [C]: Single = Đơn, Multiple = Đa -> Đơn lệnh, đa dữ liệu."
  },
  {
    "id": 8,
    "originalNum": 8,
    "originalNumber": 8,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Multiple Instruction, Multiple Data nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 3,
    "explanation": "Multiple Instruction nghĩa là đa luồng lệnh (nhiều bộ xử lý chạy các chỉ thị khác nhau) và Multiple Data nghĩa là đa luồng dữ liệu (xử lý các dữ liệu độc lập nhau). Vì vậy đáp án là đa luồng lệnh, đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [D]: Multiple-Multiple -> Đa luồng lệnh, đa luồng dữ liệu."
  },
  {
    "id": 9,
    "originalNum": 9,
    "originalNumber": 9,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Multiple Instruction, Single Data nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 1,
    "explanation": "Multiple Instruction tương ứng với đa luồng lệnh và Single Data tương ứng với đơn luồng dữ liệu. Đây là mô hình nhiều lệnh khác nhau cùng tác động lên một dòng dữ liệu duy nhất.",
    "tip": "Mẹo nhớ [B]: Multiple Instruction + Single Data -> Đa lệnh, đơn dữ liệu."
  },
  {
    "id": 10,
    "originalNum": 10,
    "originalNumber": 10,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Bài toán nào không thể thực hiện được giải thuật song hóa?",
    "image": null,
    "options": [
      "Nhân ma trận với ma trận",
      "Nhân ma trận với véc tơ",
      "Fibonaci",
      "Tìm số nguyên tố nhỏ hơn N"
    ],
    "correctAnswer": 2,
    "explanation": "Theo công thức truy hồi F(n) = F(n-1) + F(n-2), để tính phần tử thứ n bắt buộc phải có kết quả của hai bước liền trước nên các bước bị phụ thuộc tuần tự chặt chẽ, không thể chia đoạn tính song song trực tiếp như nhân ma trận hay sàng số nguyên tố. Vì vậy trong bài giảng môn học, Fibonacci được xếp vào bài toán không thực hiện giải thuật song song hóa được.",
    "tip": "Mẹo nhớ [C]: Fibonacci phụ thuộc kết quả bước trước -> không song song hóa trực tiếp."
  },
  {
    "id": 11,
    "originalNum": 11,
    "originalNumber": 11,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Trình tự bài toán song song hóa là gì?",
    "image": null,
    "options": [
      "Xác định rõ vấn đề, phân hoạch, truyền thông, gom kết, ánh xạ",
      "Phân hoạch, xác định rõ vấn đề, truyền thông, gom kết, ánh xạ",
      "ánh xạ, gom kết, xác định rõ vấn đề, phân hoạch, truyền thông",
      "Xác định rõ vấn đề, truyền thông, gom kết, ánh xạ"
    ],
    "correctAnswer": 0,
    "explanation": "Quy trình chuẩn để song song hóa một bài toán gồm 5 bước lần lượt: Xác định rõ vấn đề (tìm phần có thể song song) -> Phân hoạch (chia nhỏ tác vụ/dữ liệu) -> Truyền thông (xác định trao đổi dữ liệu giữa các tác vụ) -> Gom kết (kết hợp tác vụ nhỏ để giảm chi phí truyền thông) -> Ánh xạ (gán lên các bộ xử lý vật lý).",
    "tip": "Mẹo nhớ [A]: 5 bước song song: Vấn đề -> Phân hoạch -> Truyền thông -> Gom kết -> Ánh xạ."
  },
  {
    "id": 12,
    "originalNum": 12,
    "originalNumber": 12,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình SISD (Single Instruction, Single Data) nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "SISD (Single Instruction, Single Data) có Single = đơn, Instruction = luồng lệnh, Data = luồng dữ liệu. Vậy SISD có nghĩa là đơn luồng lệnh, đơn luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: SISD = Single + Single -> Đơn luồng lệnh, đơn luồng dữ liệu."
  },
  {
    "id": 13,
    "originalNum": 13,
    "originalNumber": 13,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Xử lý song song là gì?",
    "image": null,
    "options": [
      "Xử lý song song là quá trình xử lý gồm nhiều tiến trình được kích hoạt đồng thời và cùng tham gia giải quyết nhiều vấn đề.",
      "Xử lý song song là quá trình xử lý gồm nhiều tiến trình được kích hoạt đồng thời và cùng tham gia giải quyết một vấn đề.",
      "Xử lý song song là quá trình xử lý gồm 1 tiến trình được kích hoạt giải quyết một vấn đề.",
      "Đơn luồng lệnh, đơn luồng dữ liệu."
    ],
    "correctAnswer": 1,
    "explanation": "Xử lý song song là kỹ thuật kích hoạt nhiều tiến trình/luồng chạy đồng thời trên các đơn vị xử lý để cùng phối hợp giải quyết nhanh một bài toán lớn. Phương án A sai vì nói giải quyết \"nhiều vấn đề\" rời rạc thay vì cùng giải quyết một vấn đề chung.",
    "tip": "Mẹo nhớ [B]: Song song = nhiều tiến trình đồng thời cùng giải quyết MỘT vấn đề."
  },
  {
    "id": 14,
    "originalNum": 14,
    "originalNumber": 14,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Vì sao phải xử lý song song?",
    "image": null,
    "options": [
      "Do một xử lý làm nhiều dễ bị hỏng.",
      "Cần thực hiện khối lượng lớn công việc, không quan trọng về thời gian.",
      "Cần thực hiện khối lượng lớn công việc, thời gian xử lý phải nhanh.",
      "Do đĩa cứng không chứa đủ dữ liệu."
    ],
    "correctAnswer": 2,
    "explanation": "Động lực chính của xử lý song song là đáp ứng nhu cầu tính toán khối lượng dữ liệu/công việc cực lớn trong thời gian ngắn nhất có thể. Nếu không quan trọng thời gian thì một máy tuần tự vẫn giải quyết được, không cần song song hóa.",
    "tip": "Mẹo nhớ [C]: Cần xử lý song song khi khối lượng việc lớn VÀ thời gian phải nhanh."
  },
  {
    "id": 15,
    "originalNum": 15,
    "originalNumber": 15,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Tiêu chí nào không phải là tiêu chí đánh giá thuật giải tuần tự?",
    "image": null,
    "options": [
      "Thời gian thực hiện thuật toán.",
      "Không gian bộ nhớ.",
      "Khả năng lập trình.",
      "Khả năng truyền thông điệp giữa các bộ xử lý."
    ],
    "correctAnswer": 3,
    "explanation": "Thuật giải tuần tự chạy trên một bộ xử lý duy nhất nên được đánh giá qua thời gian thực hiện, không gian bộ nhớ và khả năng lập trình. Khả năng truyền thông điệp giữa các bộ xử lý chỉ xuất hiện ở mô hình tính toán song song nhiều bộ xử lý.",
    "tip": "Mẹo nhớ [D]: Tuần tự chỉ có 1 CPU -> không có truyền thông điệp giữa các bộ xử lý."
  },
  {
    "id": 16,
    "originalNum": 16,
    "originalNumber": 16,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Single Instruction, Single Data nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu.",
      "Đa luồng lệnh, đơn luồng dữ liệu.",
      "Đơn luồng lệnh, đa luồng dữ liệu.",
      "Đa luồng lệnh, đa luồng dữ liệu."
    ],
    "correctAnswer": 0,
    "explanation": "Single Instruction dịch là đơn luồng lệnh, Single Data dịch là đơn luồng dữ liệu. Đây là mô hình máy tính tuần tự truyền thống với một CPU và một dòng dữ liệu.",
    "tip": "Mẹo nhớ [A]: Single Instruction, Single Data -> Đơn lệnh, đơn dữ liệu."
  },
  {
    "id": 17,
    "originalNum": 17,
    "originalNumber": 17,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình Single Instruction, Single Data nghĩa là gì?",
    "image": null,
    "options": [
      "Đơn luồng lệnh, đơn luồng dữ liệu.",
      "Đa luồng lệnh, đơn luồng dữ liệu.",
      "Đơn luồng lệnh, đa luồng dữ liệu.",
      "Đa luồng lệnh, đa luồng dữ liệu."
    ],
    "correctAnswer": 0,
    "explanation": "Theo đúng thuật ngữ tiếng Anh trong phân loại Flynn, Single là đơn, Instruction là luồng lệnh và Data là luồng dữ liệu. Vì thế Single Instruction, Single Data nghĩa là đơn luồng lệnh, đơn luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: Cặp Single-Single luôn là Đơn luồng lệnh, đơn luồng dữ liệu."
  },
  {
    "id": 18,
    "originalNum": 18,
    "originalNumber": 18,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào là mô hình đơn luồng lệnh, đơn luồng dữ liệu?",
    "image": null,
    "options": [
      "Single Instruction, Single Data.",
      "Multiple Instruction, Single Data.",
      "Single Instruction, Multiple Data.",
      "Multiple Instruction, Multiple Data."
    ],
    "correctAnswer": 0,
    "explanation": "Đơn luồng lệnh ứng với Single Instruction và đơn luồng dữ liệu ứng với Single Data. Do đó mô hình cần tìm là Single Instruction, Single Data (SISD).",
    "tip": "Mẹo nhớ [A]: Đơn lệnh + Đơn dữ liệu -> Single Instruction, Single Data."
  },
  {
    "id": 19,
    "originalNum": 19,
    "originalNumber": 19,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào là mô hình đa luồng lệnh, đơn luồng dữ liệu?",
    "image": null,
    "options": [
      "Single Instruction, Single Data.",
      "Multiple Instruction, Single Data.",
      "Single Instruction, Multiple Data.",
      "Multiple Instruction, Multiple Data."
    ],
    "correctAnswer": 1,
    "explanation": "Đa luồng lệnh ứng với Multiple Instruction và đơn luồng dữ liệu ứng với Single Data. Ghép lại ta được mô hình Multiple Instruction, Single Data (MISD).",
    "tip": "Mẹo nhớ [B]: Đa lệnh + Đơn dữ liệu -> Multiple Instruction, Single Data."
  },
  {
    "id": 20,
    "originalNum": 20,
    "originalNumber": 20,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào là mô hình đơn luồng lệnh, đa luồng dữ liệu?",
    "image": null,
    "options": [
      "Single Instruction, Single Data.",
      "Multiple Instruction, Single Data.",
      "Single Instruction, Multiple Data.",
      "Multiple Instruction, Multiple Data."
    ],
    "correctAnswer": 2,
    "explanation": "Đơn luồng lệnh ứng với Single Instruction và đa luồng dữ liệu ứng với Multiple Data. Do đó đây là mô hình Single Instruction, Multiple Data (SIMD).",
    "tip": "Mẹo nhớ [C]: Đơn lệnh + Đa dữ liệu -> Single Instruction, Multiple Data."
  },
  {
    "id": 21,
    "originalNum": 21,
    "originalNumber": 21,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình nào là mô hình đa luồng lệnh, đa luồng dữ liệu?",
    "image": null,
    "options": [
      "Single Instruction, Single Data.",
      "Multiple Instruction, Single Data.",
      "Single Instruction, Multiple Data.",
      "Multiple Instruction, Multiple Data."
    ],
    "correctAnswer": 3,
    "explanation": "Đa luồng lệnh ứng với Multiple Instruction và đa luồng dữ liệu ứng với Multiple Data. Vậy mô hình này là Multiple Instruction, Multiple Data (MIMD).",
    "tip": "Mẹo nhớ [D]: Đa lệnh + Đa dữ liệu -> Multiple Instruction, Multiple Data."
  },
  {
    "id": 22,
    "originalNum": 22,
    "originalNumber": 22,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Cách thực hiện nào tối ưu khi thực hiện tính n! trên đồng thời hai máy?",
    "image": null,
    "options": [
      "Mỗi máy tính nhân n/2 số.",
      "Mỗi máy tính nhân n/3 số.",
      "Mỗi máy tính nhân n/4 số.",
      "Mỗi máy tính nhân n/5 số."
    ],
    "correctAnswer": 0,
    "explanation": "Khi tính n! = 1 × 2 × ... × n đồng thời trên 2 máy, để cân bằng tải và giảm thời gian thực thi xuống mức tối ưu, ta chia đều n thừa số cho 2 máy sao cho mỗi máy nhân n/2 số rồi mới gộp hai tích cục bộ lại.",
    "tip": "Mẹo nhớ [A]: 2 máy tính n! tối ưu -> chia đều mỗi máy nhân n/2 số."
  },
  {
    "id": 23,
    "originalNum": 23,
    "originalNumber": 23,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mỗi máy tính sẽ thực hiện nhân n/4 với n chia hết cho 4 số trong trường hợp nào?",
    "image": null,
    "options": [
      "Tính giai thừa n! với 3 máy tính thực hiện đồng thời.",
      "Tính giai thừa n! với 4 máy tính thực hiện đồng thời.",
      "Tính giai thừa n! với 5 máy tính thực hiện đồng thời.",
      "Tính giai thừa n! với 6 máy tính thực hiện đồng thời."
    ],
    "correctAnswer": 1,
    "explanation": "Bài toán tính n! gồm n thừa số; nếu chia đều cho mỗi máy nhân đúng n/4 số (với n chia hết cho 4) thì tổng số máy cần thiết chạy đồng thời là n / (n/4) = 4 máy tính.",
    "tip": "Mẹo nhớ [B]: Mỗi máy nhân n/4 số -> có tất cả 4 máy chạy đồng thời."
  },
  {
    "id": 24,
    "originalNum": 24,
    "originalNumber": 24,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Sau khi mỗi máy thực thực hiện n/2 phép tính nhân của bài toán tính giai thừa trên cụm máy sẽ\nlàm gì?",
    "image": null,
    "options": [
      "Máy 2 gửi kết quả về máy 1.",
      "Máy 2 thực hiện phép tính nhân tiếp n/2 số.",
      "Máy 1 thực hiện phép tính nhân n/2 số.",
      "Các máy tính không gửi dữ liệu cho nhau."
    ],
    "correctAnswer": 0,
    "explanation": "Khi chia đôi công việc tính n! trên 2 máy (máy 1 nhân n/2 số đầu, máy 2 nhân n/2 số sau), sau khi tính xong tích cục bộ, máy 2 phải gửi kết quả của mình về máy 1 để máy 1 thực hiện phép nhân cuối cùng ra n!.",
    "tip": "Mẹo nhớ [A]: Tính xong phần riêng trên 2 máy -> Máy 2 gửi kết quả về Máy 1 gộp."
  },
  {
    "id": 25,
    "originalNum": 25,
    "originalNumber": 25,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Tìm phần tử x trên mảng A gồm n phần tử, đâu là phương pháp xử lý song song?",
    "image": null,
    "options": [
      "Tìm lần lượt từ đầu đến cuối mảng.",
      "Tìm lần lượt từ cuối đến đầu mảng.",
      "Tìm từ giữa đến cuối mảng.",
      "Giả sử có m bộ xử lý mỗi bộ xử lý tìm kiếm trên n/m phần tử."
    ],
    "correctAnswer": 3,
    "explanation": "Tìm kiếm tuần tự (từ đầu, từ cuối hoặc từ giữa) chỉ dùng 1 luồng xử lý. Phương pháp xử lý song song thực sự là phân hoạch mảng n phần tử đều cho m bộ xử lý, mỗi bộ xử lý tìm kiếm đồng thời trên đoạn n/m phần tử của mình.",
    "tip": "Mẹo nhớ [D]: Tìm kiếm song song với m CPU -> mỗi CPU tìm trên n/m phần tử."
  },
  {
    "id": 26,
    "originalNum": 26,
    "originalNumber": 26,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Giả sử có 5 bộ xử lý tìm phần tử x trên mảng A gồm n phần tử, phương pháp nào tối ưu?",
    "image": null,
    "options": [
      "Chia mảng A làm 1 đoạn.",
      "Chia mảng A làm 5 đoạn.",
      "Chia mảng A làm 11 đoạn.",
      "Chia mảng A làm 8 đoạn."
    ],
    "correctAnswer": 1,
    "explanation": "Để tận dụng tối đa 5 bộ xử lý và đạt cân bằng tải tốt nhất, mảng A gồm n phần tử cần được chia đều thành đúng 5 đoạn, giao mỗi đoạn cho một bộ xử lý tìm kiếm đồng thời.",
    "tip": "Mẹo nhớ [B]: Có 5 bộ xử lý -> chia mảng thành đúng 5 đoạn bằng nhau."
  },
  {
    "id": 27,
    "originalNum": 27,
    "originalNumber": 27,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Song song hóa bài toán tuần tự sẽ làm gì?",
    "image": null,
    "options": [
      "Chia bài toán thành bài toán nhỏ hơn, gán mỗi bài toán nhỏ cho mỗi bộ xử lý khác nhau thực hiện.",
      "Không chia nhỏ bài toán.",
      "Chia bài toán thành bài toán nhỏ hơn, gán mỗi bài toán nhỏ cho chỉ một bộ xử lý thực hiện.",
      "Mỗi bộ xử lý sẽ thực hiện cả bài toán đó."
    ],
    "correctAnswer": 0,
    "explanation": "Bản chất của song song hóa bài toán tuần tự là phân hoạch bài toán lớn thành nhiều bài toán con độc lập (hoặc ít phụ thuộc) rồi phân phối cho các bộ xử lý khác nhau thực hiện đồng thời. Nếu chỉ gán cho một bộ xử lý thì vẫn là tuần tự.",
    "tip": "Mẹo nhớ [A]: Song song hóa = chia nhỏ bài toán, giao cho nhiều CPU khác nhau làm."
  },
  {
    "id": 28,
    "originalNum": 28,
    "originalNumber": 28,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Bài toán Fibonaci sẽ thực hiện theo giải thuật song song như thế nào?",
    "image": null,
    "options": [
      "Chia bài toán thành bài toán nhỏ hơn, gán mỗi bài toán nhỏ cho mỗi bộ xử lý khác nhau thực hiện.",
      "Không xử lý theo giải thuật song song được.",
      "Chia bài toán thành bài toán nhỏ hơn, gán mỗi bài toán nhỏ cho chỉ một bộ xử lý thực hiện.",
      "Thực hiện được theo thuật giải song song."
    ],
    "correctAnswer": 1,
    "explanation": "Dãy Fibonacci xác định theo công thức truy hồi F(n) = F(n-1) + F(n-2), giá trị sau phụ thuộc trực tiếp vào hai giá trị liền trước nên không thể chia đoạn tính độc lập đồng thời. Do đó trong khuôn khổ môn học, bài toán này không xử lý theo giải thuật song song được.",
    "tip": "Mẹo nhớ [B]: Fibonacci có phụ thuộc bước trước -> không xử lý song song được."
  },
  {
    "id": 29,
    "originalNum": 29,
    "originalNumber": 29,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Bài toán tính tổng N phần tử trong mảng một chiều?",
    "image": null,
    "options": [
      "Có thể thực hiện theo thuật giải song song",
      "Không thực hiện theo thuật giải song song được",
      "Chỉ có thể thực hiện theo giải thuật tuần tự",
      "Bài toán không lập trình được"
    ],
    "correctAnswer": 0,
    "explanation": "Phép cộng có tính chất kết hợp và giao hoán nên bài toán tính tổng N phần tử hoàn toàn song song hóa được: chia mảng cho P bộ xử lý tính tổng cục bộ đồng thời, sau đó cộng gộp các tổng cục bộ để ra kết quả cuối.",
    "tip": "Mẹo nhớ [A]: Tính tổng mảng có tính kết hợp -> chia đoạn cộng song song được."
  },
  {
    "id": 30,
    "originalNum": 30,
    "originalNumber": 30,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Chương trình song song theo mô hình bộ nhớ chia sẻ?",
    "image": null,
    "options": [
      "Nhiều bộ xử lý dùng chung 1 bộ nhớ",
      "Mỗi bộ xử lý có một vùng nhớ riêng",
      "Mỗi bộ xử lý có nhiều bộ nhớ",
      "Mỗi bộ xử lý không có bộ nhớ nào cả"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình bộ nhớ chia sẻ (Shared Memory), tất cả các bộ xử lý cùng kết nối và truy xuất vào một không gian địa chỉ bộ nhớ chung duy nhất, thay vì mỗi bộ xử lý sở hữu vùng nhớ tách biệt hoàn toàn.",
    "tip": "Mẹo nhớ [A]: Shared Memory = nhiều bộ xử lý dùng chung 1 bộ nhớ."
  },
  {
    "id": 31,
    "originalNum": 31,
    "originalNumber": 31,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Nhiều bộ xử lý dùng chung 1 bộ nhớ là đặc trưng của mô hình nào?",
    "image": null,
    "options": [
      "Mô hình bộ nhớ chia sẻ",
      "Mô hình truyền thông điệp",
      "Không theo mô hình nào cả",
      "Chương trình xử lý tuần tự"
    ],
    "correctAnswer": 0,
    "explanation": "Việc nhiều bộ xử lý cùng truy cập và trao đổi dữ liệu thông qua một không gian bộ nhớ dùng chung là đặc trưng nhận dạng của mô hình bộ nhớ chia sẻ (Shared Memory), trái ngược với mô hình truyền thông điệp (bộ nhớ phân tán).",
    "tip": "Mẹo nhớ [A]: Dùng chung 1 bộ nhớ -> đặc trưng mô hình bộ nhớ chia sẻ."
  },
  {
    "id": 32,
    "originalNum": 32,
    "originalNumber": 32,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Chương trình song song theo mô hình truyền thông điệp?",
    "image": null,
    "options": [
      "Các bộ xử lý không truyền dữ liệu cho nhau",
      "Các bộ xử lý truyền dữ liệu không cần mạng",
      "Các bộ xử lý truyền dữ liệu truyền dự liệu thông qua mạng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Trong mô hình truyền thông điệp (Message Passing / bộ nhớ phân tán), mỗi bộ xử lý có bộ nhớ cục bộ riêng và không thể đọc trực tiếp bộ nhớ của máy khác, nên chúng phải gửi/nhận thông điệp trao đổi dữ liệu thông qua mạng kết nối.",
    "tip": "Mẹo nhớ [C]: Truyền thông điệp = các bộ xử lý gửi dữ liệu cho nhau qua mạng."
  },
  {
    "id": 33,
    "originalNum": 33,
    "originalNumber": 33,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên phát biểu nào sai?",
    "image": "/images/giai-thuat-song-song/gtss_01.png",
    "options": [
      "Proc1 có thể truy cập vào dữ liệu của mem1",
      "Mỗi bộ xử lý chỉ có thể truy cập vào một vùng bộ nhớ riêng của bộ xử lý đó",
      "Mỗi bộ xử lý đều có thể truy cập vào tất cả các bộ nhớ của bộ xử lý khác",
      "Mỗi bộ xử lý không thể truy cập vào bộ nhớ của bộ xử lý khác"
    ],
    "correctAnswer": 2,
    "explanation": "Quan sát hình gtss_01.png, mỗi bộ xử lý (proc1..procN) chỉ nối trực tiếp với một bộ nhớ riêng (mem1..memN) và nối vào mạng chung (network). Do đó phát biểu sai là cho rằng mỗi bộ xử lý có thể truy cập trực tiếp vào tất cả bộ nhớ của các bộ xử lý khác.",
    "tip": "Mẹo nhớ [C]: Trong sơ đồ proc_i - mem_i, không CPU nào đọc trực tiếp mem của CPU khác."
  },
  {
    "id": 34,
    "originalNum": 34,
    "originalNumber": 34,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên khi thiết kế chương trình song song theo mô hình gì?",
    "image": "/images/giai-thuat-song-song/gtss_01.png",
    "options": [
      "Mô hình truyền thông điệp",
      "Mô hình chia sẻ bộ nhớ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_01.png cho thấy mỗi bộ xử lý proc_i gắn với vùng nhớ cục bộ mem_i riêng và liên kết với các nút khác qua đường truyền network. Đây chính là kiến trúc bộ nhớ phân tán sử dụng mô hình truyền thông điệp.",
    "tip": "Mẹo nhớ [A]: Thấy các cặp mem_i + proc_i nối qua network -> mô hình truyền thông điệp."
  },
  {
    "id": 35,
    "originalNum": 35,
    "originalNumber": 35,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên từ: proc2 có nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_02.png",
    "options": [
      "Ổ đĩa 2",
      "Bộ nhớ 2",
      "Bộ xử lý 2",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Trong sơ đồ gtss_02.png, các khối phía trên là bộ nhớ (mem1, mem2, ..., memN) và các khối phía dưới nối với mạng là bộ xử lý (proc1, proc2, ..., procN). Vậy proc2 nghĩa là bộ xử lý 2.",
    "tip": "Mẹo nhớ [C]: proc2 = Processor 2 = Bộ xử lý 2 (mem2 mới là bộ nhớ 2)."
  },
  {
    "id": 36,
    "originalNum": 36,
    "originalNumber": 36,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên từ: mem2 viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_02.png",
    "options": [
      "Memory 2",
      "Memo 2",
      "Member 2",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ gtss_02.png, các khối mem1, mem2, ..., memN biểu thị vùng nhớ cục bộ gắn với từng bộ xử lý. Từ mem2 là viết tắt của Memory 2.",
    "tip": "Mẹo nhớ [A]: mem2 viết tắt của Memory 2."
  },
  {
    "id": 37,
    "originalNum": 37,
    "originalNumber": 37,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình trên từ: proc2 viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_01.png",
    "options": [
      "Processor 2",
      "Procedure 2",
      "Tất cả đề đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hình gtss_01.png, ký hiệu proc1, proc2, ..., procN đại diện cho các bộ xử lý trong hệ thống phân tán. Từ proc2 là viết tắt của Processor 2.",
    "tip": "Mẹo nhớ [A]: proc2 viết tắt của Processor 2."
  },
  {
    "id": 38,
    "originalNum": 38,
    "originalNumber": 38,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình trên phát biểu nào đúng?",
    "image": "/images/giai-thuat-song-song/gtss_02.png",
    "options": [
      "proc1 có thể truy cập vào dữ liệu của mem1, mem2, mem 3",
      "proc1 có thể truy cập vào dữ liệu của mem2, mem 3",
      "proc1 có thể truy cập vào dữ liệu của mem2",
      "proc1 có thể truy cập vào dữ liệu của mem1"
    ],
    "correctAnswer": 3,
    "explanation": "Theo sơ đồ gtss_02.png, đường nối trực tiếp của proc1 chỉ đi lên mem1 (bộ nhớ cục bộ của nó) và đi xuống network. Vì vậy proc1 chỉ truy cập trực tiếp được vào dữ liệu của mem1 chứ không truy cập trực tiếp vào mem2 hay mem3.",
    "tip": "Mẹo nhớ [D]: proc1 nối thẳng với mem1 -> chỉ truy cập trực tiếp được mem1."
  },
  {
    "id": 39,
    "originalNum": 39,
    "originalNumber": 39,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên là theo mô hình song song nào?",
    "image": "/images/giai-thuat-song-song/gtss_03.png",
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Hình gtss_03.png minh họa Máy A thực hiện Nhiệm vụ 0 truyền dữ liệu qua Mạng sang Máy B thực hiện Nhiệm vụ 1 nhận dữ liệu. Quá trình gửi-nhận gói dữ liệu qua mạng này thể hiện đúng mô hình truyền thông điệp.",
    "tip": "Mẹo nhớ [B]: Máy A Truyền -> Mạng -> Máy B Nhận -> mô hình truyền thông điệp."
  },
  {
    "id": 40,
    "originalNum": 40,
    "originalNumber": 40,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên là theo mô hình song song nào?",
    "image": "/images/giai-thuat-song-song/gtss_04.png",
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_04.png vẽ một vùng nhớ lớn ghi \"Shared memory space\" chứa dữ liệu a, bên dưới là proc1, proc2, proc3, ..., procN cùng trỏ trực tiếp vào a. Đây là sơ đồ của mô hình chia sẻ bộ nhớ.",
    "tip": "Mẹo nhớ [A]: Thấy \"Shared memory space\" nối chung proc1..procN -> chia sẻ bộ nhớ."
  },
  {
    "id": 41,
    "originalNum": 41,
    "originalNumber": 41,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên phát biểu nào đúng?",
    "image": "/images/giai-thuat-song-song/gtss_04.png",
    "options": [
      "Chỉ có bộ xử lý 1 được phép truy cập vào bộ",
      "Chỉ có bộ xử lý 2 được phép truy cập vào bộ nhớ nhớ",
      "Chỉ có bộ xử lý 3 được phép truy cập vào bộ",
      "Tất cả bộ xử lý đều được phép truy cập nhớ vào bộ nhớ"
    ],
    "correctAnswer": 3,
    "explanation": "Trên hình gtss_04.png, có các đường nối từ biến a trong Shared memory space tới cả proc1, proc2, proc3 và procN. Điều đó thể hiện tất cả bộ xử lý đều được phép truy cập vào bộ nhớ dùng chung.",
    "tip": "Mẹo nhớ [D]: Mọi proc1..procN đều có dây nối tới vùng nhớ a -> tất cả cùng truy cập."
  },
  {
    "id": 42,
    "originalNum": 42,
    "originalNumber": 42,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Hình vẽ trên phát biểu nào sai?",
    "image": "/images/giai-thuat-song-song/gtss_05.png",
    "options": [
      "Các bộ xử lý không có không gian nhớ riêng",
      "Các bộ xử lý đều có quyền truy cập vào bộ nhớ như nhau",
      "Các bộ xử lý có không gian nhớ riêng",
      "Tất cả bộ xử lý đều được phép truy cập vào bộ nhớ"
    ],
    "correctAnswer": 2,
    "explanation": "Hình gtss_05.png là sơ đồ mô hình bộ nhớ chia sẻ (Shared memory space) nơi proc1..procN dùng chung một không gian nhớ chứa biến a và có quyền truy cập bình đẳng. Do đó phát biểu sai là \"Các bộ xử lý có không gian nhớ riêng\" (đây là đặc điểm của bộ nhớ phân tán).",
    "tip": "Mẹo nhớ [C]: Shared memory space là dùng chung, KHÔNG có không gian nhớ riêng."
  },
  {
    "id": 43,
    "originalNum": 43,
    "originalNumber": 43,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Tiêu chí nào không dùng để đánh giá thuật giải song song?",
    "image": null,
    "options": [
      "Các thông số về số bộ xử lý",
      "Sơ đồ truyền thông",
      "Thao tác I/O",
      "Cấu trúc ổ đĩa cứng"
    ],
    "correctAnswer": 3,
    "explanation": "Khi đánh giá thuật giải song song, người ta xét đến số lượng bộ xử lý P, thời gian thực thi, sơ đồ truyền thông giữa các CPU và thao tác vào/ra (I/O). Cấu trúc phần cứng ổ đĩa cứng không phải tiêu chí đánh giá thuật giải song song.",
    "tip": "Mẹo nhớ [D]: Đánh giá thuật giải xét CPU, truyền thông, I/O; không xét cấu trúc ổ đĩa."
  },
  {
    "id": 44,
    "originalNum": 44,
    "originalNumber": 44,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Ưu điểm nổi bật của xử lý song song là gì?",
    "image": null,
    "options": [
      "Thời gian xử lý công việc nhanh hơn, khối lượng công việc lớn hơn",
      "Thời gian xử lý công việc chậm, khối lượng công việc nhỏ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Nhờ phân chia công việc cho nhiều bộ xử lý thực hiện đồng thời, xử lý song song rút ngắn đáng kể thời gian hoàn thành và cho phép giải quyết các bài toán có quy mô, khối lượng dữ liệu lớn hơn nhiều so với xử lý tuần tự.",
    "tip": "Mẹo nhớ [A]: Ưu điểm song song: làm nhanh hơn + xử lý khối lượng việc lớn hơn."
  },
  {
    "id": 45,
    "originalNum": 45,
    "originalNumber": 45,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Một thời điểm có thể thực hiện được nhiều phép toán là đặc điểm của loại xử lý nào?",
    "image": null,
    "options": [
      "Xử lý tuần tự",
      "Xử lý song song",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Xử lý tuần tự chỉ làm từng phép toán một theo trình tự thời gian, còn xử lý song song cho phép thực hiện đồng thời nhiều phép toán tại cùng một thời điểm trên nhiều phần tử xử lý.",
    "tip": "Mẹo nhớ [B]: Cùng 1 thời điểm làm nhiều phép toán -> đặc trưng xử lý song song."
  },
  {
    "id": 46,
    "originalNum": 46,
    "originalNumber": 46,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình SISD?",
    "image": null,
    "options": [
      "Có 1 CPU",
      "Có 2 CPU",
      "Có 3 CPU",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "SISD (Single Instruction, Single Data) là kiến trúc máy tính tuần tự kinh điển chỉ sở hữu duy nhất 1 CPU xử lý một dòng lệnh và một dòng dữ liệu tại một thời điểm.",
    "tip": "Mẹo nhớ [A]: SISD = máy tuần tự -> chỉ có 1 CPU."
  },
  {
    "id": 47,
    "originalNum": 47,
    "originalNumber": 47,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình SISD thứ tự thực hiện câu lệnh như thế nào?",
    "image": null,
    "options": [
      "Theo 1 thứ tự nhất định",
      "Không theo thứ tự nào cả",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Vì chỉ có một luồng lệnh và một CPU, mô hình SISD nạp, giải mã và thực thi các câu lệnh lần lượt theo một thứ tự tuần tự nhất định (trừ khi có lệnh rẽ nhánh điều khiển luồng).",
    "tip": "Mẹo nhớ [A]: SISD chạy tuần tự -> thực hiện lệnh theo 1 thứ tự nhất định."
  },
  {
    "id": 48,
    "originalNum": 48,
    "originalNumber": 48,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Phát biểu nào sai?",
    "image": null,
    "options": [
      "Mô hình SISD thực hiện theo 1 thứ tự nhất",
      "Mô hình SISD thực hiện không theo thứ định tự nào cả",
      "Mô hình SISD có một bộ xử lý",
      "Mô hình SISD thực hiện một lệnh tại một thời điểm"
    ],
    "correctAnswer": 1,
    "explanation": "Mô hình SISD chỉ có 1 bộ xử lý, thực thi 1 lệnh tại một thời điểm theo một thứ tự xác định. Vì vậy phát biểu \"Mô hình SISD thực hiện không theo thứ tự nào cả\" là phát biểu sai.",
    "tip": "Mẹo nhớ [B]: SISD luôn có thứ tự thực hiện xác định -> nói \"không theo thứ tự\" là sai."
  },
  {
    "id": 49,
    "originalNum": 49,
    "originalNumber": 49,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên thuộc loại mô hình nào?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Mô hình SISD",
      "Mô hình SIMD",
      "Mô hình MISD",
      "Mô hình MIMD"
    ],
    "correctAnswer": 1,
    "explanation": "Trong hình gtss_06.png, có duy nhất một khối điều khiển CU phát cùng một luồng lệnh IS đến tất cả các bộ xử lý P1, P2, ..., Pn, trong khi mỗi bộ xử lý nhận luồng dữ liệu riêng DS1, DS2, ..., DSn từ bộ nhớ cục bộ LM1..LMn. Đây chính xác là kiến trúc SIMD.",
    "tip": "Mẹo nhớ [B]: 1 CU phát 1 IS cho nhiều P1..Pn với DS1..DSn -> mô hình SIMD."
  },
  {
    "id": 50,
    "originalNum": 50,
    "originalNumber": 50,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ nào là ký hiệu của luồng lệnh?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Từ IS",
      "Từ DS",
      "Từ LM",
      "Từ P1"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ SIMD ở hình gtss_06.png, mũi tên từ Memory đi qua CU (Control Unit) rồi rẽ vào P1, P2, ..., Pn đều được ghi nhãn IS (Instruction Stream - luồng lệnh).",
    "tip": "Mẹo nhớ [A]: Ký hiệu luồng lệnh trong sơ đồ là IS (Instruction Stream)."
  },
  {
    "id": 51,
    "originalNum": 51,
    "originalNumber": 51,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ nào là ký hiệu của luồng dữ liệu?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Từ IS",
      "Từ DS",
      "Từ LM",
      "Từ P1"
    ],
    "correctAnswer": 1,
    "explanation": "Trên hình gtss_06.png, các mũi tên đi từ Memory qua LM1..LMn rồi vào các bộ xử lý P1..Pn được ký hiệu là DS1, DS2, ..., DSn (viết tắt của Data Stream - luồng dữ liệu).",
    "tip": "Mẹo nhớ [B]: Ký hiệu luồng dữ liệu trong sơ đồ là DS (Data Stream)."
  },
  {
    "id": 52,
    "originalNum": 52,
    "originalNumber": 52,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ nào là ký hiệu của bộ nhớ cục bộ?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Từ IS",
      "Từ DS",
      "Từ LM",
      "Từ P1"
    ],
    "correctAnswer": 2,
    "explanation": "Trong hình gtss_06.png, các khối hình chữ nhật LM1, LM2, ..., LMn nằm ngay bên cạnh P1..Pn là viết tắt của Local Memory, tức bộ nhớ cục bộ của từng bộ xử lý.",
    "tip": "Mẹo nhớ [C]: Bộ nhớ cục bộ ký hiệu là LM (Local Memory)."
  },
  {
    "id": 53,
    "originalNum": 53,
    "originalNumber": 53,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ nào là ký hiệu của bộ xử lý?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Từ IS",
      "Từ DS",
      "Từ LM",
      "Từ P1"
    ],
    "correctAnswer": 3,
    "explanation": "Trên sơ đồ gtss_06.png, các khối màu xám nằm ở giữa được ký hiệu P1, P2, ..., Pn đại diện cho các bộ xử lý (Processor) nhận lệnh IS từ CU và dữ liệu DS từ LM.",
    "tip": "Mẹo nhớ [D]: Bộ xử lý ký hiệu là P1, P2, ..., Pn (Processor)."
  },
  {
    "id": 54,
    "originalNum": 54,
    "originalNumber": 54,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ IS là viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Instruction Stream",
      "Input System",
      "Input Stream",
      "Instruction System"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ kiến trúc Flynn gtss_06.png, IS là từ viết tắt của Instruction Stream, dùng để chỉ luồng lệnh điều khiển các bộ xử lý.",
    "tip": "Mẹo nhớ [A]: IS = Instruction Stream (luồng lệnh)."
  },
  {
    "id": 55,
    "originalNum": 55,
    "originalNumber": 55,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ DS là viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Data Stream",
      "Data System",
      "Diagram Stream",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ gtss_06.png, DS là từ viết tắt của Data Stream, biểu thị luồng dữ liệu cấp cho các bộ xử lý tính toán.",
    "tip": "Mẹo nhớ [A]: DS = Data Stream (luồng dữ liệu)."
  },
  {
    "id": 56,
    "originalNum": 56,
    "originalNumber": 56,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ LM là viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Local Memory",
      "Look Multiple",
      "Local Multiple",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hình gtss_06.png, khối LM (LM1..LMn) là viết tắt của Local Memory, chỉ bộ nhớ cục bộ gắn với từng phần tử xử lý P1..Pn.",
    "tip": "Mẹo nhớ [A]: LM = Local Memory (bộ nhớ cục bộ)."
  },
  {
    "id": 57,
    "originalNum": 57,
    "originalNumber": 57,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên từ P1, P2, ..., Pn là viết tắt của từ nào?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Processor",
      "Procedure",
      "Product",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hình gtss_06.png, P1, P2, ..., Pn là viết tắt của Processor, chỉ mảng các bộ xử lý cùng nhận chung một luồng lệnh từ CU.",
    "tip": "Mẹo nhớ [A]: P1, P2, ..., Pn = Processor (bộ xử lý)."
  },
  {
    "id": 58,
    "originalNum": 58,
    "originalNumber": 58,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Căn cứ vào yếu tố nào trong mô hình trên khẳng định đây là mô hình SIMD?",
    "image": "/images/giai-thuat-song-song/gtss_06.png",
    "options": [
      "Ký hiệu IS, DS1, DS2, …, DSn",
      "Ký hiệu CU, IS",
      "Output, Memory",
      "Memory IS"
    ],
    "correctAnswer": 0,
    "explanation": "Để khẳng định sơ đồ gtss_06.png thuộc mô hình SIMD (Single Instruction, Multiple Data), ta căn cứ vào việc chỉ có một luồng lệnh IS duy nhất nhưng có nhiều luồng dữ liệu DS1, DS2, ..., DSn đi vào các bộ xử lý.",
    "tip": "Mẹo nhớ [A]: 1 IS (đơn lệnh) + nhiều DS1..DSn (đa dữ liệu) -> SIMD."
  },
  {
    "id": 59,
    "originalNum": 59,
    "originalNumber": 59,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên thể hiện điều gì?",
    "image": "/images/giai-thuat-song-song/gtss_07.png",
    "options": [
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đơn luồng dữ liệu, đơn luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_07.png minh họa quá trình thực thi theo trục Thời gian của P1, P2, ..., Pn: cả n bộ xử lý đều chạy cùng một trình tự lệnh (load A, load B, C=A+B, store C) nhưng trên các phần tử dữ liệu khác nhau (1, 2, ..., n). Điều này thể hiện đơn luồng lệnh, đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: P1..Pn chạy lệnh y hệt nhau trên A(1)..A(n) -> Đơn lệnh, đa dữ liệu."
  },
  {
    "id": 60,
    "originalNum": 60,
    "originalNumber": 60,
    "part": "Phần 1: Tổng quan Xử lý song song & Phân loại Flynn (SISD, SIMD, MISD, MIMD)",
    "question": "Mô hình trên là mô hình gì?",
    "image": "/images/giai-thuat-song-song/gtss_07.png",
    "options": [
      "Single Instruction, Multiple Data",
      "Multiple Instruction, Single Data",
      "Single Instruction, Single Data",
      "Multiple Instruction, Multiple Data"
    ],
    "correctAnswer": 0,
    "explanation": "Vì hình gtss_07.png mô tả các bộ xử lý P1..Pn thực thi đồng bộ cùng một dãy lệnh load-cộng-store trên các tập dữ liệu A(i), B(i) khác nhau, đây là mô hình Single Instruction, Multiple Data (SIMD).",
    "tip": "Mẹo nhớ [A]: Cùng 1 mẫu lệnh cho mọi P_i với chỉ số dữ liệu khác nhau -> SIMD."
  },
  {
    "id": 61,
    "originalNum": 61,
    "originalNumber": 61,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình trên thuộc loại mô hình nào?",
    "image": "/images/giai-thuat-song-song/gtss_08.png",
    "options": [
      "Single Instruction, Multiple Data",
      "Multiple Instruction, Single Data",
      "Single Instruction, Single Data",
      "Multiple Instruction, Multiple Data"
    ],
    "correctAnswer": 1,
    "explanation": "Trên hình gtss_08.png, bên trái có nhiều khối điều khiển CU1..CUn phát các luồng lệnh riêng biệt IS1, IS2, ..., ISn vào P1..Pn, còn bên phải chỉ có một luồng dữ liệu chung DS rẽ nhánh tới các bộ xử lý. Đây là mô hình Multiple Instruction, Single Data (MISD).",
    "tip": "Mẹo nhớ [B]: Nhiều IS1..ISn + chỉ 1 DS chung -> Multiple Instruction, Single Data."
  },
  {
    "id": 62,
    "originalNum": 62,
    "originalNumber": 62,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình trên có tên gọi là gì?",
    "image": "/images/giai-thuat-song-song/gtss_08.png",
    "options": [
      "MISD",
      "SISD",
      "SIMD",
      "MIMD"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_08.png biểu diễn hệ thống có nhiều luồng lệnh IS1..ISn tác động lên một luồng dữ liệu duy nhất DS, tên gọi viết tắt theo phân loại Flynn là MISD.",
    "tip": "Mẹo nhớ [A]: Nhiều IS + 1 DS -> MISD."
  },
  {
    "id": 63,
    "originalNum": 63,
    "originalNumber": 63,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình trên có nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_09.png",
    "options": [
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đơn luồng dữ liệu",
      "Đa luồng lệnh, đa luồng dữ liệu ﻿",
      "Đa luồng lệnh, đa luồng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_09.png giống gtss_08.png: có nhiều đơn vị điều khiển CU tạo nhiều luồng lệnh IS1, IS2, ..., ISn và chỉ một luồng dữ liệu DS dùng chung cho P1..Pn. Do đó mô hình này có nghĩa là đa luồng lệnh, đơn luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: Nhiều luồng lệnh IS_i, 1 luồng dữ liệu DS -> Đa lệnh, đơn dữ liệu."
  },
  {
    "id": 64,
    "originalNum": 64,
    "originalNumber": 64,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Căn cứ vào yếu tố nào để xác định đây là mô hình đa luồng lệnh?",
    "image": "/images/giai-thuat-song-song/gtss_09.png",
    "options": [
      "IS",
      "CU",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ gtss_09.png, luồng lệnh được ký hiệu là IS (Instruction Stream); việc tồn tại nhiều ký hiệu IS1, IS2, ..., ISn riêng biệt từ các CU đi vào P1..Pn chính là căn cứ xác định mô hình đa luồng lệnh.",
    "tip": "Mẹo nhớ [A]: Xác định luồng lệnh dựa vào ký hiệu IS (IS1, IS2, ..., ISn)."
  },
  {
    "id": 65,
    "originalNum": 65,
    "originalNumber": 65,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Căn cứ vào yếu tố nào để xác định đây là mô hình đơn luồng dữ liệu?",
    "image": "/images/giai-thuat-song-song/gtss_08.png",
    "options": [
      "IS",
      "CU",
      "DS",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Trong sơ đồ gtss_08.png, luồng dữ liệu được ký hiệu là DS (Data Stream); việc chỉ có một nhánh DS duy nhất đi từ ngoài vào chia cho P1..Pn là căn cứ xác định đây là mô hình đơn luồng dữ liệu.",
    "tip": "Mẹo nhớ [C]: Xác định luồng dữ liệu dựa vào ký hiệu DS duy nhất."
  },
  {
    "id": 66,
    "originalNum": 66,
    "originalNumber": 66,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Từ CU trong mô hình viết tắt của từ gì?",
    "image": "/images/giai-thuat-song-song/gtss_09.png",
    "options": [
      "Control Unit",
      "Control University",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ kiến trúc máy tính song song gtss_09.png, các khối CU1..CUn là viết tắt của Control Unit (đơn vị điều khiển) có nhiệm vụ phát các luồng lệnh IS1..ISn tới bộ xử lý.",
    "tip": "Mẹo nhớ [A]: CU = Control Unit (Đơn vị điều khiển)."
  },
  {
    "id": 67,
    "originalNum": 67,
    "originalNumber": 67,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thuộc mô hình gì?",
    "image": "/images/giai-thuat-song-song/gtss_10.png",
    "options": [
      "MISD",
      "SISD",
      "SIMD",
      "MIMD"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_10.png vẽ 3 mũi tên đỏ mang 3 luồng lệnh khác nhau (Instruction Stream A, B, C) đi vào Processor A, B, C, trong khi chỉ có một mũi tên vàng Data Input Stream đi qua cả 3 bộ xử lý để tạo Data Output Stream. Đây là mô hình MISD.",
    "tip": "Mẹo nhớ [A]: 3 mũi tên đỏ (đa lệnh) + 1 dải vàng Data Input Stream -> MISD."
  },
  {
    "id": 68,
    "originalNum": 68,
    "originalNumber": 68,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình ảnh trên diễn tả điều gì?",
    "image": "/images/giai-thuat-song-song/gtss_11.png",
    "options": [
      "Đa dòng lệnh, đơn dòng dữ liệu",
      "Đơn dòng lệnh, đơn dòng dữ liệu",
      "Đơn dòng lệnh, đa dòng dữ liệu",
      "Đa dòng lệnh, đa dòng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_11.png có 3 luồng lệnh độc lập Instruction Stream A, B, C và chỉ 1 luồng dữ liệu Data Input Stream dùng chung giữa Processor A, B, C. Vì vậy hình này diễn tả mô hình đa dòng lệnh, đơn dòng dữ liệu.",
    "tip": "Mẹo nhớ [A]: 3 Instruction Stream + 1 Data Input Stream -> Đa dòng lệnh, đơn dòng dữ liệu."
  },
  {
    "id": 69,
    "originalNum": 69,
    "originalNumber": 69,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình ảnh trên viết tên gọi đầy đủ là gì?",
    "image": "/images/giai-thuat-song-song/gtss_10.png",
    "options": [
      "Multiple Instruction, Multiple Data",
      "Multiple Instruction, Single Data",
      "Single Instruction, Multiple Data",
      "Single Instruction, Single Data"
    ],
    "correctAnswer": 1,
    "explanation": "Vì sơ đồ gtss_10.png biểu diễn kiến trúc có nhiều luồng lệnh (Instruction Stream A, B, C) cùng xử lý một luồng dữ liệu (Data Input Stream), tên gọi đầy đủ của mô hình là Multiple Instruction, Single Data.",
    "tip": "Mẹo nhớ [B]: MISD đầy đủ là Multiple Instruction, Single Data."
  },
  {
    "id": 70,
    "originalNum": 70,
    "originalNumber": 70,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình MISD thực hiện theo nguyên lý gì?",
    "image": null,
    "options": [
      "Nguyên lý Pipeline",
      "Nguyên lý thứ tự",
      "Nguyên lý vét cạn thông minh",
      "Nguyên lý tham lam"
    ],
    "correctAnswer": 0,
    "explanation": "MISD (nhiều lệnh khác nhau cùng thao tác trên một dòng dữ liệu) trong thực tế thường được triển khai theo nguyên lý Pipeline (đường ống): một luồng dữ liệu đi qua chuỗi các tầng xử lý thực hiện các lệnh nối tiếp nhau.",
    "tip": "Mẹo nhớ [A]: MISD gắn liền với nguyên lý Pipeline (đường ống)."
  },
  {
    "id": 71,
    "originalNum": 71,
    "originalNumber": 71,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Nguyên lý Pipeline là nguyên lý gì?",
    "image": null,
    "options": [
      "Là nguyên lý hình ống, dây chuyền",
      "Là nguyên lý chọn một thứ tự hợp lý",
      "Là nguyên lý giới hạn lại không gian tìm kiếm",
      "Là nguyên lý ứng dụng tiêu chuẩn toàn cục theo tiêu chuẩn cục bộ"
    ],
    "correctAnswer": 0,
    "explanation": "Pipeline (đường ống) là nguyên lý hình ống/dây chuyền: chia một tác vụ lớn thành chuỗi công đoạn liên tiếp để dữ liệu chảy qua như dây chuyền sản xuất, nhiều phần tử được xử lý gối đầu tại các công đoạn khác nhau.",
    "tip": "Mẹo nhớ [A]: Pipeline = nguyên lý hình ống, dây chuyền."
  },
  {
    "id": 72,
    "originalNum": 72,
    "originalNumber": 72,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Nguyên lý nào chia quá trình tính toán thành một số công đoạn nhỏ, giao cho nhiều bộ xử lý\nthực hiện trong các pha liên tiếp?",
    "image": null,
    "options": [
      "Nguyên lý pipeline",
      "Nguyên lý vét cạn thông minh",
      "Nguyên lý Greedy",
      "Nguyên lý thứ tự"
    ],
    "correctAnswer": 0,
    "explanation": "Định nghĩa của nguyên lý Pipeline là tách quá trình tính toán thành các công đoạn nhỏ nối tiếp nhau và giao cho nhiều bộ xử lý thực hiện trong các pha liên tiếp (đầu ra bộ xử lý trước làm đầu vào bộ xử lý sau).",
    "tip": "Mẹo nhớ [A]: Chia công đoạn nhỏ cho nhiều CPU thực hiện pha liên tiếp -> Pipeline."
  },
  {
    "id": 73,
    "originalNum": 73,
    "originalNumber": 73,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Nguyên lý nào chia quá trình tính toán thành một số công đoạn nhỏ, giao cho nhiều bộ xử lý\nthực hiện trong các pha liên tiếp?",
    "image": null,
    "options": [
      "Nguyên lý pipeline",
      "Nguyên lý vét cạn thông minh",
      "Nguyên lý Greedy",
      "Nguyên lý thứ tự"
    ],
    "correctAnswer": 0,
    "explanation": "Nguyên lý chia quá trình tính toán thành chuỗi công đoạn nhỏ nối tiếp để các bộ xử lý thực hiện qua từng pha liên tiếp chính là nguyên lý Pipeline (đường ống).",
    "tip": "Mẹo nhớ [A]: Công đoạn nhỏ + pha liên tiếp = nguyên lý Pipeline."
  },
  {
    "id": 74,
    "originalNum": 74,
    "originalNumber": 74,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình nào phức tạp nhất và phổ biến nhất?",
    "image": null,
    "options": [
      "Mô hình MIMD",
      "Mô hình MISD",
      "Mô hình SIMD",
      "Mô hình SISD"
    ],
    "correctAnswer": 0,
    "explanation": "Mô hình MIMD cho phép nhiều bộ xử lý thực thi đồng thời nhiều chương trình/luồng lệnh khác nhau trên các dữ liệu độc lập, đòi hỏi thiết kế phần cứng, điều khiển và đồng bộ phức tạp nhất nhưng lại phổ biến nhất hiện nay (CPU đa nhân, cluster).",
    "tip": "Mẹo nhớ [A]: MIMD phức tạp nhất nhưng cũng phổ biến nhất."
  },
  {
    "id": 75,
    "originalNum": 75,
    "originalNumber": 75,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mô hình MIMD thực hiện theo đặc điểm gì?",
    "image": null,
    "options": [
      "Mỗi bộ xử lý thực hiện một lệnh riêng trên một mục dữ liệu độc lập với các bộ xử lý khác",
      "Mỗi bộ xử lý thực hiện một lệnh chung trên một mục dữ liệu độc lập với các bộ xử lý khác",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Đặc điểm cốt lõi của mô hình MIMD (Multiple Instruction, Multiple Data) là mỗi bộ xử lý có bộ điều khiển riêng để thực thi một lệnh riêng trên một mục dữ liệu độc lập với các bộ xử lý khác.",
    "tip": "Mẹo nhớ [A]: MIMD = mỗi CPU chạy lệnh RIÊNG trên dữ liệu ĐỘC LẬP."
  },
  {
    "id": 76,
    "originalNum": 76,
    "originalNumber": 76,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Trong hình trên căn cứ vào đâu để xác định đa luồng lệnh?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Instruction Stream A, Instruction Stream B, Instruction Stream C",
      "Data Input Stream AData Input Stream B, Data Input Stream C",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát hình gtss_12.png, có 3 mũi tên đỏ riêng biệt đi từ trên xuống vào Processor A, B, C được chú thích là Instruction Stream A, Instruction Stream B, Instruction Stream C. Đây chính là căn cứ xác định tính đa luồng lệnh.",
    "tip": "Mẹo nhớ [A]: Đa luồng lệnh trên hình -> Instruction Stream A, B, C."
  },
  {
    "id": 77,
    "originalNum": 77,
    "originalNumber": 77,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Trong hình trên căn cứ vào đâu để xác định đa luồng dữ liệu?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Instruction Stream A, Instruction Stream B, Instruction Stream C",
      "Data Input Stream A, Data Input Stream B, Data Input Stream C",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Trên hình gtss_12.png, có 3 mũi tên cam độc lập đi từ trái vào Processor A, B, C được ghi nhãn Data Input stream A, Data Input stream B, Data Input stream C. Đây là căn cứ xác định mô hình đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [B]: Đa luồng dữ liệu trên hình -> Data Input Stream A, B, C."
  },
  {
    "id": 78,
    "originalNum": 78,
    "originalNumber": 78,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thuộc mô hình gì?",
    "image": "/images/giai-thuat-song-song/gtss_13.png",
    "options": [
      "Mô hình MIMD",
      "Mô hình MISD",
      "Mô hình SIMD",
      "Mô hình SISD"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_13.png biểu diễn các cột lệnh của P1 (load/store), P2 (call funcD, x=y^z) và Pn (do 10 i=1,N, alpha=w**3) chạy theo trục time hoàn toàn khác nhau trên dữ liệu riêng. Điều này chứng tỏ đây là mô hình MIMD.",
    "tip": "Mẹo nhớ [A]: P1, P2, Pn có nội dung lệnh và dữ liệu khác hẳn nhau -> MIMD."
  },
  {
    "id": 79,
    "originalNum": 79,
    "originalNumber": 79,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên tên gọi là gì?",
    "image": "/images/giai-thuat-song-song/gtss_14.png",
    "options": [
      "Multiple Instruction, Multiple Data",
      "Multiple Instruction, Single Data",
      "Single Instruction, Multiple Data",
      "Single Instruction, Single Data"
    ],
    "correctAnswer": 0,
    "explanation": "Hình gtss_14.png cho thấy P1, P2 và Pn thực thi các chuỗi lệnh khác nhau trên dữ liệu khác nhau theo thời gian, nên tên gọi đầy đủ của mô hình này là Multiple Instruction, Multiple Data (MIMD).",
    "tip": "Mẹo nhớ [A]: P1, P2, Pn chạy chương trình khác nhau -> Multiple Instruction, Multiple Data."
  },
  {
    "id": 80,
    "originalNum": 80,
    "originalNumber": 80,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên có thực hiện theo cách thức nào gì?",
    "image": "/images/giai-thuat-song-song/gtss_13.png",
    "options": [
      "Đa luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đơn luồng lệnh, đơn luồng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát sơ đồ gtss_13.png, mỗi bộ xử lý P1, P2, Pn thực hiện một luồng lệnh riêng biệt trên dữ liệu riêng của mình, tức là hoạt động theo cách thức đa luồng lệnh, đa luồng dữ liệu.",
    "tip": "Mẹo nhớ [A]: Mỗi P_i một dãy lệnh riêng, dữ liệu riêng -> Đa luồng lệnh, đa luồng dữ liệu."
  },
  {
    "id": 81,
    "originalNum": 81,
    "originalNumber": 81,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên tại một thời điểm thực hiện lệnh như thế nào?",
    "image": "/images/giai-thuat-song-song/gtss_14.png",
    "options": [
      "Một mục dữ liệu được xử lý",
      "Nhiều mục dữ liệu được xử lý",
      "Cụm mục dữ liệu được xử lý",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Trong hình (minh họa mô hình MIMD với các bộ xử lý P1, P2, ..., Pn), tại cùng một thời điểm mỗi bộ xử lý làm việc trên các phần tử dữ liệu khác nhau như A(1), B(1), C(1), y, z, w, C(i). Do đó có nhiều mục dữ liệu được xử lý đồng thời.",
    "tip": "Mẹo nhớ [B]: P1, P2, Pn cùng chạy => nhiều mục dữ liệu được xử lý đồng thời."
  },
  {
    "id": 82,
    "originalNum": 82,
    "originalNumber": 82,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên, một thời điểm thực hiện bao nhiêu lệnh?",
    "image": "/images/giai-thuat-song-song/gtss_13.png",
    "options": [
      "Một lệnh",
      "Nhiều lệnh",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát các cột P1, P2, ..., Pn trong hình: theo chiều thời gian từ trên xuống, P1 thực hiện load/tính C(1), P2 thực hiện call funcD/tính x, sum, còn Pn chạy vòng lặp do 10. Như vậy tại một thời điểm có nhiều lệnh khác nhau được thực hiện song song.",
    "tip": "Mẹo nhớ [B]: Mỗi cột Pi chạy chuỗi lệnh riêng (load, call, do) => nhiều lệnh."
  },
  {
    "id": 83,
    "originalNum": 83,
    "originalNumber": 83,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên phát biểu nào sai?",
    "image": "/images/giai-thuat-song-song/gtss_14.png",
    "options": [
      "Một thời điểm các bộ xử lý một mục dữ liệu",
      "Một thời điểm các bộ xử lý nhiều mục dữ liệu",
      "Các bộ xử lý thực hiện các lệnh khác nhau",
      "Mỗi bộ xử lý thực hiện xử lý các dữ liệu khác với bộ xử lý khác"
    ],
    "correctAnswer": 0,
    "explanation": "Hình mô tả mô hình MIMD với nhiều bộ xử lý P1, P2, ..., Pn đồng thời xử lý nhiều dữ liệu khác nhau (A(1), B(1), y, z, w, C(i)). Phát biểu A nói các bộ xử lý chỉ xử lý một mục dữ liệu tại một thời điểm là sai (đó mới là đặc trưng của MISD/SISD).",
    "tip": "Mẹo nhớ [A]: MIMD xử lý nhiều dữ liệu nên câu nói 'một mục dữ liệu' là sai."
  },
  {
    "id": 84,
    "originalNum": 84,
    "originalNumber": 84,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên phát biểu nào đúng?",
    "image": "/images/giai-thuat-song-song/gtss_14.png",
    "options": [
      "Các bộ xử lý thực hiện một lệnh giống nhau tại một thời điểm",
      "Các bộ xử lý thực hiện xử lý một một mục dữ liệu giống nhau tại một thời điểm",
      "Mỗi bộ xử lý thực hiện xử lý các dữ liệu khác với bộ xử lý khác",
      "Các bộ xử lý thực hiện một lệnh và xử lý một mục dữ liệu giống nhau"
    ],
    "correctAnswer": 2,
    "explanation": "Theo hình minh họa P1, P2, ..., Pn, mỗi bộ xử lý vừa thực hiện luồng lệnh riêng vừa thao tác trên tập biến/dữ liệu độc lập (A, B, C ở P1; y, z, sum ở P2; w, C(i) ở Pn). Vì thế phát biểu mỗi bộ xử lý xử lý các dữ liệu khác với bộ xử lý khác là chính xác.",
    "tip": "Mẹo nhớ [C]: MIMD = nhiều lệnh + mỗi BXL xử lý dữ liệu khác nhau."
  },
  {
    "id": 85,
    "originalNum": 85,
    "originalNumber": 85,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là tên gọi là gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Multiple Instruction, Multiple Data",
      "Single Instruction, Multiple Data",
      "Multiple Instruction, Single Data",
      "Single Instruction, Single Data"
    ],
    "correctAnswer": 0,
    "explanation": "Sơ đồ gồm 3 bộ xử lý (Processor A, B, C), mỗi bộ nhận một luồng lệnh riêng (Instruction Stream A, B, C) và một luồng dữ liệu vào/ra riêng (Data Input/Output stream A, B, C). Theo phân loại Flynn, kiến trúc có đa luồng lệnh và đa luồng dữ liệu là Multiple Instruction, Multiple Data (MIMD).",
    "tip": "Mẹo nhớ [A]: 3 Instruction Stream + 3 Data Stream => Multiple Instruction, Multiple Data."
  },
  {
    "id": 86,
    "originalNum": 86,
    "originalNumber": 86,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là mô hình gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Mô hình MIMD",
      "Mô hình MISD",
      "Mô hình SISD",
      "Mô hình SIMD"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ thể hiện nhiều luồng lệnh độc lập (Instruction Stream A, B, C) đi vào các bộ xử lý A, B, C tương ứng với nhiều luồng dữ liệu vào/ra riêng biệt. Đây là sơ đồ kinh điển của mô hình MIMD trong phân loại kiến trúc song song của Flynn.",
    "tip": "Mẹo nhớ [A]: Đa mũi tên lệnh đỏ + đa mũi tên dữ liệu cam => mô hình MIMD."
  },
  {
    "id": 87,
    "originalNum": 87,
    "originalNumber": 87,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thực hiện như thế nào?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Đa luồng lệnh, đa luồng dữ liệu",
      "Đơn luồng lệnh, đa luồng dữ liệu",
      "Đa luồng lệnh, đơn luồng dữ liệu",
      "Đơn luồng lệnh, đơn luồng dữ liệu"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ có 3 mũi tên đỏ biểu diễn 3 luồng lệnh riêng (Instruction Stream A, B, C) và 3 dải mũi tên cam biểu diễn 3 luồng dữ liệu riêng vào/ra các bộ xử lý. Do đó hệ thống thực hiện theo cơ chế đa luồng lệnh, đa luồng dữ liệu (MIMD).",
    "tip": "Mẹo nhớ [A]: MIMD dịch sang tiếng Việt là Đa luồng lệnh, đa luồng dữ liệu."
  },
  {
    "id": 88,
    "originalNum": 88,
    "originalNumber": 88,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên cụm từ: Data Input stream A nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Luồng dữ liệu vào A",
      "Luồng dữ liệu ra A",
      "Luồng lệnh vào A",
      "Luồng lệnh ra A"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hình, 'Data Input stream A' nằm ở phía bên trái với mũi tên hướng vào Processor A. Thuật ngữ này có nghĩa là luồng dữ liệu đầu vào cho bộ xử lý A.",
    "tip": "Mẹo nhớ [A]: Input = vào, stream = luồng => Luồng dữ liệu vào A."
  },
  {
    "id": 89,
    "originalNum": 89,
    "originalNumber": 89,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên cụm từ: Data Output stream A nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Luồng dữ liệu vào A",
      "Luồng dữ liệu ra A",
      "Luồng lệnh vào A",
      "Luồng lệnh ra A"
    ],
    "correctAnswer": 1,
    "explanation": "Trong hình, 'Data Output stream A' nằm ở phía bên phải với mũi tên đi ra từ Processor A. Thuật ngữ này chỉ luồng dữ liệu đầu ra của bộ xử lý A.",
    "tip": "Mẹo nhớ [B]: Output = ra, stream = luồng => Luồng dữ liệu ra A."
  },
  {
    "id": 90,
    "originalNum": 90,
    "originalNumber": 90,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên cụm từ: Instruction Stream A nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Luồng lệnh A",
      "Luồng dữ liệu A",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hình, các mũi tên đỏ từ trên chỉ xuống Processor A, B, C được gắn nhãn 'Instruction Stream A/B/C'. Vì 'Instruction' là lệnh và 'Stream' là luồng nên 'Instruction Stream A' nghĩa là luồng lệnh A.",
    "tip": "Mẹo nhớ [A]: Instruction = lệnh => Instruction Stream A là Luồng lệnh A."
  },
  {
    "id": 91,
    "originalNum": 91,
    "originalNumber": 91,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên cụm từ: Data Output stream A nghĩa là gì?",
    "image": "/images/giai-thuat-song-song/gtss_12.png",
    "options": [
      "Luồng dữ liệu vào A",
      "Luồng dữ liệu ra A",
      "Luồng lệnh vào A",
      "Luồng lệnh ra A"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát phía bên phải sơ đồ MIMD, mũi tên cam đi ra từ Processor A mang nhãn 'Data Output stream A'. Cụm từ này nghĩa là luồng dữ liệu ra A (kết quả sau khi Processor A xử lý).",
    "tip": "Mẹo nhớ [B]: Output = ra => Data Output stream A là Luồng dữ liệu ra A."
  },
  {
    "id": 92,
    "originalNum": 92,
    "originalNumber": 92,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Máy P-RAM là gì?",
    "image": null,
    "options": [
      "Máy tính truy cập ngẫu nhiên song song",
      "Máy tính tuần tự",
      "Máy server",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "P-RAM là mô hình lý thuyết cơ bản trong tính toán song song dùng để thiết kế và phân tích độ phức tạp thuật toán trên kiến trúc bộ nhớ chia sẻ. Tên tiếng Việt của P-RAM là máy tính truy cập ngẫu nhiên song song.",
    "tip": "Mẹo nhớ [A]: P = song song, RAM = truy cập ngẫu nhiên => Máy tính truy cập ngẫu nhiên song song."
  },
  {
    "id": 93,
    "originalNum": 93,
    "originalNumber": 93,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Máy P-RAM viết tắt của từ gì?",
    "image": null,
    "options": [
      "Parallel Random Access Machine",
      "Parallel Read Access Machine",
      "Processor Random Access Machine",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "P-RAM là viết tắt của Parallel Random Access Machine — mô hình mở rộng từ máy RAM tuần tự bằng cách cho phép nhiều bộ xử lý cùng truy cập ngẫu nhiên vào một bộ nhớ dùng chung.",
    "tip": "Mẹo nhớ [A]: P-RAM = Parallel Random Access Machine (P không phải Processor)."
  },
  {
    "id": 94,
    "originalNum": 94,
    "originalNumber": 94,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Thuật ngữ nào là tên gọi của máy tính ngẫu nhiên song song?",
    "image": null,
    "options": [
      "Parallel Random Access Machine",
      "Parallel Read Access Machine",
      "Processor Random Access Machine",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Tên tiếng Anh chuẩn của máy tính truy cập ngẫu nhiên song song là Parallel Random Access Machine (viết tắt P-RAM), trong đó 'Parallel' là song song và 'Random Access Machine' là máy truy cập ngẫu nhiên.",
    "tip": "Mẹo nhớ [A]: Máy tính ngẫu nhiên song song = Parallel Random Access Machine."
  },
  {
    "id": 95,
    "originalNum": 95,
    "originalNumber": 95,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Cụm từ Parallel Random Access Machine là tên gọi của máy nào?",
    "image": null,
    "options": [
      "Máy tính ngẫu nhiên song song",
      "Máy chủ",
      "Máy khách",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Parallel Random Access Machine (P-RAM) là tên gọi tiếng Anh của mô hình máy tính truy cập ngẫu nhiên song song, không phải máy chủ hay máy khách thông thường.",
    "tip": "Mẹo nhớ [A]: Parallel + RAM => Máy tính ngẫu nhiên song song."
  },
  {
    "id": 96,
    "originalNum": 96,
    "originalNumber": 96,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đầu ra của giai đoạn này có thể đầu vào của giai đoạn tiếp theo là đặc điểm của nguyên lý\nnào?",
    "image": null,
    "options": [
      "Nguyên lý hình ống, dây chuyền",
      "Nguyên lý thứ tự",
      "Nguyên lý tham lam",
      "Nguyên lý vét cạn thông minh"
    ],
    "correctAnswer": 0,
    "explanation": "Trong nguyên lý hình ống (pipeline/dây chuyền), một tác vụ được chia thành chuỗi các giai đoạn nối tiếp nhau sao cho đầu ra của giai đoạn trước trở thành đầu vào trực tiếp cho giai đoạn kế tiếp.",
    "tip": "Mẹo nhớ [A]: Ra giai đoạn trước -> vào giai đoạn sau = nguyên lý hình ống, dây chuyền."
  },
  {
    "id": 97,
    "originalNum": 97,
    "originalNumber": 97,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Các giai đoạn thực hiện khác nhau của mỗi câu lệnh có thể thực hiện gối đầu nhau?",
    "image": null,
    "options": [
      "Nguyên lý hình ống, dây chuyền",
      "Nguyên lý thứ tự",
      "Nguyên lý tham lam",
      "Nguyên lý vét cạn thông minh"
    ],
    "correctAnswer": 0,
    "explanation": "Nguyên lý hình ống (pipeline) cho phép thực hiện gối đầu (overlap) các giai đoạn khác nhau của nhiều câu lệnh liên tiếp tại cùng một chu kỳ, giúp tăng thông lượng thực thi mà không cần chờ lệnh trước xong hẳn.",
    "tip": "Mẹo nhớ [A]: Thực hiện gối đầu các giai đoạn lệnh = nguyên lý hình ống, dây chuyền."
  },
  {
    "id": 98,
    "originalNum": 98,
    "originalNumber": 98,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hệ điều hành đa nhiệm thường giải quyết như thế nào?",
    "image": null,
    "options": [
      "Trong cùng một khoảng thời gian, có nhiều tiến trình cùng truy cập vào dữ liệu từ thiết bị vào/ra chung",
      "Trong cùng một khoảng thời gian, có một tiến trình truy cập vào dữ liệu từ thiết bị vào/ra chung",
      "Theo nguyên lý tham lam",
      "Theo nguyên lý vét cạn thông minh"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ điều hành đa nhiệm phân chia thời gian CPU và điều phối để trong cùng một khoảng thời gian, nhiều tiến trình có thể cùng chia sẻ và truy cập vào dữ liệu từ thiết bị vào/ra chung (I/O) một cách luân phiên/đồng thời.",
    "tip": "Mẹo nhớ [A]: Đa nhiệm = nhiều tiến trình cùng truy cập thiết bị vào/ra chung."
  },
  {
    "id": 99,
    "originalNum": 99,
    "originalNumber": 99,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Điều cần lưu ý khi phát triển những thuật toán cho các máy tính song song tổng quát?",
    "image": null,
    "options": [
      "Không bị giới hạn về số lượng bộ xử lý",
      "Bị giới hạn bởi số lượng bộ xử lý",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Khi phát triển thuật toán song song tổng quát (trên mô hình lý thuyết như P-RAM), người ta thường giả định số lượng bộ xử lý không bị giới hạn để tập trung khai thác tối đa tính song song vốn có của bài toán.",
    "tip": "Mẹo nhớ [A]: Thuật toán song song tổng quát (PRAM) giả định không giới hạn số BXL."
  },
  {
    "id": 100,
    "originalNum": 100,
    "originalNumber": 100,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Điều cần lưu ý khi phát triển những thuật toán cho các máy tính song song tổng quát?",
    "image": null,
    "options": [
      "Thực hiện một thuật giải tuần tự tối ưu",
      "Không quan tâm đến thuật giải tuần tự",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Thuật giải tuần tự tối ưu là chuẩn tham chiếu bắt buộc để đánh giá hệ số tăng tốc (Speedup) và tính tối ưu về chi phí (Cost-optimal) của thuật toán song song khi thiết kế trên máy tính song song tổng quát.",
    "tip": "Mẹo nhớ [A]: Thiết kế song song luôn đối chiếu với thuật giải tuần tự tối ưu."
  },
  {
    "id": 101,
    "originalNum": 101,
    "originalNumber": 101,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Điều cần lưu ý khi phát triển những thuật toán cho các máy tính song song tổng quát?",
    "image": null,
    "options": [
      "Mọi vị trí của bộ nhớ đều truy cập được bởi bất kỳ bộ xử lý nào",
      "Mọi vị trí của bộ nhớ đều truy cập được bởi một bộ xử lý",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Mô hình máy tính song song tổng quát (P-RAM) dựa trên không gian bộ nhớ dùng chung toàn cục, nơi mọi vị trí ô nhớ đều có thể được truy cập bởi bất kỳ bộ xử lý nào trong hệ thống.",
    "tip": "Mẹo nhớ [A]: Bộ nhớ dùng chung tổng quát => bất kỳ BXL nào cũng truy cập được."
  },
  {
    "id": 102,
    "originalNum": 102,
    "originalNumber": 102,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Điều cần lưu ý khi phát triển những thuật toán cho các máy tính song song tổng quát?",
    "image": null,
    "options": [
      "Các BXL có thể đọc bất kỳ một vị trí nào của bộ nhớ",
      "Các BXL có thể đọc một vị trí của bộ nhớ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình máy tính song song tổng quát (P-RAM), mọi bộ xử lý đều có khả năng truy cập ngẫu nhiên để đọc bất kỳ vị trí nào trong bộ nhớ dùng chung chỉ trong thời gian hằng số O(1).",
    "tip": "Mẹo nhớ [A]: P-RAM cho phép mọi BXL đọc bất kỳ vị trí nào của bộ nhớ."
  },
  {
    "id": 103,
    "originalNum": 103,
    "originalNumber": 103,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là bộ nhớ song song nào?",
    "image": "/images/giai-thuat-song-song/gtss_15.png",
    "options": [
      "Bộ nhớ kết hợp",
      "Bộ nhớ truy cập ngẫu nhiên song song",
      "Bộ nhớ chia sẻ",
      "Bộ nhớ phân tán"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ mô tả một ô nhớ với 4 tín hiệu vào (Select s, Key k, Argument a, Read/Write R/W) và 2 tín hiệu ra (Output q, Match m). Tín hiệu Key và Match đặc trưng cho bộ nhớ kết hợp (Associative Memory / CAM) cho phép tìm kiếm theo nội dung.",
    "tip": "Mẹo nhớ [A]: Có tín hiệu Key (k) và Match (m) => Bộ nhớ kết hợp."
  },
  {
    "id": 104,
    "originalNum": 104,
    "originalNumber": 104,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mỗi ô nhớ của bộ nhớ kết hợp gồm mấy tín hiệu đầu vào?",
    "image": "/images/giai-thuat-song-song/gtss_15.png",
    "options": [
      "4 tín hiệu",
      "3 tín hiệu",
      "2 tín hiệu",
      "1 tín hiệu"
    ],
    "correctAnswer": 0,
    "explanation": "Nhìn ở phía bên trái sơ đồ ô nhớ kết hợp trong hình, có đúng 4 mũi tên tín hiệu đầu vào đi vào ô nhớ: Select (s), Key (k), Argument (a) và Read/Write (R/W).",
    "tip": "Mẹo nhớ [A]: Trái vào 4 đường: Select, Key, Argument, Read/Write => 4 tín hiệu."
  },
  {
    "id": 105,
    "originalNum": 105,
    "originalNumber": 105,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là loại bộ nhớ nào của máy tính song song?",
    "image": "/images/giai-thuat-song-song/gtss_16.png",
    "options": [
      "Bộ nhớ kết hợp",
      "Bộ nhớ chia sẻ",
      "Bộ nhớ truy cập ngẫu nhiên song song",
      "Bộ nhớ phân tán"
    ],
    "correctAnswer": 1,
    "explanation": "Hình vẽ ghi nhãn 'Share Memory' với 4 khối CPU màu đỏ ở bốn phía cùng kết nối trực tiếp vào một khối MEMORY màu xanh ở chính giữa. Đây là mô hình bộ nhớ chia sẻ (Shared Memory).",
    "tip": "Mẹo nhớ [B]: Nhiều CPU nối chung vào 1 MEMORY giữa (nhãn Share Memory) => Bộ nhớ chia sẻ."
  },
  {
    "id": 106,
    "originalNum": 106,
    "originalNumber": 106,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên xây dựng theo cách thức nào?",
    "image": "/images/giai-thuat-song-song/gtss_17.png",
    "options": [
      "Đầu ra của bộ xử lý này là đầu vào của bộ xử lý kia",
      "Đầu ra của bộ xử lý này không là đầu vào của bộ xử lý kia",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ dãy các bộ xử lý xám bên dưới, mũi tên nối từ đầu ra Sout của bộ xử lý đứng trước đi thẳng vào đầu vào Sin của bộ xử lý kế tiếp trong khi nhận thêm dữ liệu a[i] từ trên. Đây là cách nối tiếp đầu ra BXL này làm đầu vào BXL kia.",
    "tip": "Mẹo nhớ [A]: Sout nối sang Sin kế tiếp => đầu ra BXL này là đầu vào BXL kia."
  },
  {
    "id": 107,
    "originalNum": 107,
    "originalNumber": 107,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên xây dựng theo công thức nào?",
    "image": "/images/giai-thuat-song-song/gtss_18.png",
    "options": [
      "S in =S out + a[i]",
      "S = S + a[i]",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong sơ đồ đường ống tính tổng mảng a[0..4], mỗi phần tử xử lý nhận giá trị tích lũy từ trước và cộng thêm a[i] để truyền sang bước sau (về mặt toán học là Sout = Sin + a[i]; lưu ý trong ngân hàng đề gốc đáp án A ghi 'S in =S out + a[i]').",
    "tip": "Mẹo nhớ [A]: Hình có Sin, Sout và a[i] => công thức chứa S và a[i] (đề chọn A)."
  },
  {
    "id": 108,
    "originalNum": 108,
    "originalNumber": 108,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mỗi ô nhớ của bộ nhớ kết hợp gồm mấy tín hiệu đầu ra vào?",
    "image": "/images/giai-thuat-song-song/gtss_19.png",
    "options": [
      "4 tín hiệu",
      "3 tín hiệu",
      "2 tín hiệu",
      "1 tín hiệu"
    ],
    "correctAnswer": 2,
    "explanation": "Nhìn phía bên phải sơ đồ ô nhớ kết hợp trong hình có 2 đường tín hiệu đầu ra là Output (q) và Match (m) (đề thi ghi 'đầu ra vào' là lỗi gõ của 'đầu ra', đối chiếu với câu hỏi 4 tín hiệu đầu vào bên trái).",
    "tip": "Mẹo nhớ [C]: Phải ra 2 đường: Output (q) và Match (m) => 2 tín hiệu."
  },
  {
    "id": 109,
    "originalNum": 109,
    "originalNumber": 109,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thực hiện theo nguyên lý nào?",
    "image": "/images/giai-thuat-song-song/gtss_17.png",
    "options": [
      "Nguyên lý hình ống",
      "Nguyên lý Greedy",
      "Nguyên lý thứ tự",
      "Nguyên lý vét cạn thông minh"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ minh họa các phần tử xử lý xếp thành một chuỗi nối tiếp, mỗi bước nhận thêm a[i] và đẩy kết quả trung gian Sout sang Sin của bước tiếp theo. Đây chính là cơ chế hoạt động theo nguyên lý hình ống (pipeline).",
    "tip": "Mẹo nhớ [A]: Chuỗi khối Sin->Sout nối tiếp nhận a[0]..a[4] => Nguyên lý hình ống."
  },
  {
    "id": 110,
    "originalNum": 110,
    "originalNumber": 110,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thuộc loại nào?",
    "image": "/images/giai-thuat-song-song/gtss_20.png",
    "options": [
      "Hình ống theo đơn vị số học",
      "Hình ống theo đơn vị câu lệnh",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Hình ống theo đơn vị câu lệnh (Instruction Pipeline) chia quá trình thực thi một câu lệnh dưới sự điều khiển của CU thành nhiều giai đoạn để các lệnh thực hiện gối đầu nhau (ngân hàng đề dùng sơ đồ khối CU, các ALU và Bộ nhớ cho câu phân loại hình ống câu lệnh).",
    "tip": "Mẹo nhớ [B]: Câu 110 trong đề chọn Hình ống theo đơn vị câu lệnh (có CU điều phối)."
  },
  {
    "id": 111,
    "originalNum": 111,
    "originalNumber": 111,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thuộc loại nào?",
    "image": "/images/giai-thuat-song-song/gtss_21.png",
    "options": [
      "Hình ống theo đơn vị số học",
      "Hình ống theo đơn vị câu lệnh",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Hình ống theo đơn vị số học (Arithmetic Pipeline) phân tách các phép tính số học phức tạp thành nhiều tầng ALU nối tiếp nhau hoạt động đồng thời (ngân hàng đề dùng sơ đồ khối CU, các ALU và Bộ nhớ để hỏi cho loại hình ống số học).",
    "tip": "Mẹo nhớ [A]: Câu 111 trong đề chọn Hình ống theo đơn vị số học (nhiều khối ALU)."
  },
  {
    "id": 112,
    "originalNum": 112,
    "originalNumber": 112,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đặc điểm của bộ nhớ chia sẻ của máy tính song song?",
    "image": null,
    "options": [
      "Dung lượng lớn",
      "Dung lượng nhỏ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong kiến trúc bộ nhớ chia sẻ, tất cả các bộ xử lý dùng chung một vùng nhớ chính vật lý tập trung có dung lượng lớn để lưu trữ và trao đổi trực tiếp dữ liệu với nhau.",
    "tip": "Mẹo nhớ [A]: Bộ nhớ chia sẻ dùng chung một kho nhớ tập trung => Dung lượng lớn."
  },
  {
    "id": 113,
    "originalNum": 113,
    "originalNumber": 113,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đặc điểm của bộ nhớ chia sẻ của máy tính song song?",
    "image": null,
    "options": [
      "Những thay đổi nội dung ô nhớ được thực hiện bởi một bộ xử lý nào đó sẽ được nhìn thấy bởi các bộ xử lý khác",
      "Những thay đổi nội dung ô nhớ được thực hiện bởi một bộ xử lý nào đó sẽ không được nhìn thấy bởi các bộ xử lý khác",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Vì mọi bộ xử lý cùng truy cập vào một không gian địa chỉ chung duy nhất, bất kỳ thay đổi nào trên một ô nhớ do một bộ xử lý ghi vào đều được các bộ xử lý khác nhìn thấy thông qua bộ nhớ chia sẻ.",
    "tip": "Mẹo nhớ [A]: Dùng chung không gian nhớ => BXL này sửa thì BXL khác thấy."
  },
  {
    "id": 114,
    "originalNum": 114,
    "originalNumber": 114,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đặc điểm của bộ nhớ chia sẻ của máy tính song song?",
    "image": "/images/giai-thuat-song-song/gtss_22.png",
    "options": [
      "Các bộ xử lý đều có thể truy cập vào bộ nhớ (Share memory)",
      "Chỉ một bộ xử lý được truy cập vào bộ nhớ (Share memory)",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát hình 'Share Memory': cả 4 khối CPU đều có đường kết nối trực tiếp tới khối MEMORY trung tâm. Điều này thể hiện đặc trưng mọi bộ xử lý đều có thể truy cập vào bộ nhớ dùng chung.",
    "tip": "Mẹo nhớ [A]: Mọi CPU đều nối tới khối MEMORY chung => tất cả đều truy cập được."
  },
  {
    "id": 115,
    "originalNum": 115,
    "originalNumber": 115,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là loại bộ nhớ nào của máy tính song song?",
    "image": "/images/giai-thuat-song-song/gtss_23.png",
    "options": [
      "Bô nhớ kết hợp",
      "Bộ nhớ chia sẻ",
      "Bộ nhớ phân tán",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Hình vẽ gồm 4 cụm tách biệt, mỗi cụm có một khối MEMORY gắn riêng với một CPU và các cụm giao tiếp qua đường truyền 'network' ở giữa. Đây là kiến trúc bộ nhớ phân tán (Distributed Memory).",
    "tip": "Mẹo nhớ [C]: Mỗi CPU cặp với 1 MEMORY riêng nối qua network => Bộ nhớ phân tán."
  },
  {
    "id": 116,
    "originalNum": 116,
    "originalNumber": 116,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đặc điểm bộ nhớ phân tán?",
    "image": null,
    "options": [
      "Các bộ xử lý đều có bộ nhớ riêng",
      "Các bộ xử lý đều có bộ nhớ chung",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Đặc điểm cốt lõi của kiến trúc bộ nhớ phân tán là mỗi bộ xử lý sở hữu vùng nhớ cục bộ riêng (không có bộ nhớ chung toàn cục) và trao đổi dữ liệu với nhau qua mạng truyền thông điệp.",
    "tip": "Mẹo nhớ [A]: Phân tán = chia riêng cho từng nút => các BXL đều có bộ nhớ riêng."
  },
  {
    "id": 117,
    "originalNum": 117,
    "originalNumber": 117,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Đặc điểm bộ nhớ phân tán?",
    "image": null,
    "options": [
      "Địa chỉ bộ nhớ của một BXL nào đó không được biết bởi BXL khác",
      "Địa chỉ bộ nhớ của một BXL nào đó được biết bởi BXL khác",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 3,
    "explanation": "Trong mô hình bộ nhớ phân tán chuẩn, không gian địa chỉ là cục bộ (BXL này không truy cập trực tiếp địa chỉ bộ nhớ của BXL khác mà phải gửi thông điệp). Tuy nhiên lưu ý theo bộ đáp án gốc của ngân hàng đề, câu này được chấm chọn D ('Tất cả đều sai').",
    "tip": "Mẹo nhớ [D]: Câu đặc biệt trong ngân hàng đề về địa chỉ bộ nhớ phân tán => chọn D."
  },
  {
    "id": 118,
    "originalNum": 118,
    "originalNumber": 118,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Trong bộ nhớ lai của máy tính song song?",
    "image": "/images/giai-thuat-song-song/gtss_24.png",
    "options": [
      "Các bộ xử lý có một vùng nhớ chung",
      "Mỗi bộ xử lý có một vùng nhớ riêng",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Hình vẽ minh họa kiến trúc bộ nhớ lai (Hybrid Distributed-Shared Memory), trong đó hệ thống gồm nhiều nút tách biệt nối qua 'network' và mỗi nút/cụm xử lý nắm giữ một vùng nhớ cục bộ riêng biệt so với các nút khác (ngân hàng đề chấm chọn B).",
    "tip": "Mẹo nhớ [B]: Câu bộ nhớ lai (hình gtss_24) trong đề chọn 'Mỗi bộ xử lý có một vùng nhớ riêng'."
  },
  {
    "id": 119,
    "originalNum": 119,
    "originalNumber": 119,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên thuộc loại bộ nhớ nào của máy tính song song?",
    "image": "/images/giai-thuat-song-song/gtss_25.png",
    "options": [
      "Bộ nhớ lai",
      "Bộ nhớ phân tán",
      "Bộ nhớ chia sẻ",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ có chú thích rõ 'Hybrid Distributed-Shared Memory': bên trong mỗi nút có 4 CPU dùng chung một MEMORY, còn giữa các nút kết nối qua 'network'. Đây chính là mô hình bộ nhớ lai.",
    "tip": "Mẹo nhớ [A]: Chú thích dưới hình là Hybrid Distributed-Shared Memory => Bộ nhớ lai."
  },
  {
    "id": 120,
    "originalNum": 120,
    "originalNumber": 120,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Trong bộ nhớ lai của máy tính song song?",
    "image": null,
    "options": [
      "Có đường mạng kết nối giữa các bộ xử lý",
      "Không có đường mạng kết nối giữa các bộ xử lý",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Kiến trúc bộ nhớ lai kết nối các nút bộ nhớ chia sẻ cục bộ lại với nhau thông qua mạng liên kết (đường 'network' trong sơ đồ) để các bộ xử lý ở các nút khác nhau có thể truyền thông điệp.",
    "tip": "Mẹo nhớ [A]: Bộ nhớ lai luôn có đường mạng (network) kết nối các nút/BXL."
  },
  {
    "id": 121,
    "originalNum": 121,
    "originalNumber": 121,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Trong bộ nhớ lai của máy tính song song?",
    "image": null,
    "options": [
      "Kết hợp giữa kiến trúc chia sẻ bộ nhớ chung và bộ nhớ phân tán.",
      "Không kết hợp giữa kiến trúc chia sẻ bộ nhớ chung và bộ nhớ phân tán.",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Đúng như tên gọi Hybrid Distributed-Shared Memory, mô hình bộ nhớ lai kết hợp ưu điểm của bộ nhớ chia sẻ (trong từng nút đa nhân) và bộ nhớ phân tán (giữa các nút kết nối qua mạng).",
    "tip": "Mẹo nhớ [A]: Lai (Hybrid) = chia sẻ bộ nhớ chung + bộ nhớ phân tán."
  },
  {
    "id": 122,
    "originalNum": 122,
    "originalNumber": 122,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mạng liên kết tĩnh là gì?",
    "image": null,
    "options": [
      "Là mạng các thành phần của hệ thống máy tính, trong đó các BXL, bộ nhớ được liên kết với nhau một cách cố định, không thay đổi được",
      "Là mạng các thành phần của hệ thống máy tính, trong đó các BXL, bộ nhớ được liên kết với nhau một cách cố định, có thể thay đổi được",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Mạng liên kết tĩnh (Static Interconnection Network) sử dụng các kết nối vật lý trực tiếp giữa các bộ xử lý và bộ nhớ một cách cố định từ khi thiết kế, không thể thay đổi cấu trúc liên kết khi chạy.",
    "tip": "Mẹo nhớ [A]: Tĩnh = cố định, không thay đổi được."
  },
  {
    "id": 123,
    "originalNum": 123,
    "originalNumber": 123,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mạng liên kết động là gì?",
    "image": null,
    "options": [
      "Là mạng các thành phần của hệ thống máy tính, trong đó các BXL, bộ nhớ được liên kết với nhau một cách cố định, không thay đổi được",
      "Là mạng các thành phần của hệ thống máy tính, trong đó các BXL, bộ nhớ được liên kết với nhau một cách cố định, có thể thay đổi được",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Khác với mạng tĩnh, mạng liên kết động (Dynamic Interconnection Network) sử dụng các phần tử chuyển mạch (switch) nên cấu hình đường nối giữa các BXL và bộ nhớ có thể thay đổi linh hoạt theo nhu cầu truyền dữ liệu.",
    "tip": "Mẹo nhớ [B]: Động = có thể thay đổi được đường liên kết."
  },
  {
    "id": 124,
    "originalNum": 124,
    "originalNumber": 124,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Mạng các thành phần của hệ thống máy tính, trong đó các BXL, bộ nhớ được liên kết với\nnhau một cách cố định, không thay đổi được?",
    "image": null,
    "options": [
      "Mạng liên kết động",
      "Mạng liên kết tĩnh",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Khi các thành phần BXL và bộ nhớ được liên kết cố định bằng các đường nối trực tiếp và không thể tái cấu hình/thay đổi được trong quá trình hoạt động thì đó là mạng liên kết tĩnh.",
    "tip": "Mẹo nhớ [B]: Cố định, không thay đổi được => Mạng liên kết tĩnh."
  },
  {
    "id": 125,
    "originalNum": 125,
    "originalNumber": 125,
    "part": "Phần 2: Pipeline, Máy P-RAM & Mô hình Bộ nhớ (Chia sẻ, Phân tán, Lai)",
    "question": "Hình trên là mô hình nào?",
    "image": "/images/giai-thuat-song-song/gtss_26.png",
    "options": [
      "Mô hình mạng liên kết tuyến tính",
      "Mô hình mạng kết vòng",
      "Mô hình mạng liên kết lưới 2 chiều",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ biểu diễn các bộ xử lý P0, P1, P2, ..., Pn xếp thành một hàng thẳng nối tiếp nhau, đầu P0 và cuối Pn không nối vòng lại. Đây là mô hình mạng liên kết tuyến tính (Linear Array).",
    "tip": "Mẹo nhớ [A]: P0-P1-P2-...-Pn xếp thành đường thẳng hở hai đầu => Mạng tuyến tính."
  },
  {
    "id": 126,
    "originalNum": 126,
    "originalNumber": 126,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mỗi bộ xử lý Pi 0<i<n có hai láng giềng là Pi-1 và Pi+1, các bộ xử lý đầu và cuối chỉ có một\nláng giềng là đặc điểm mô hình nào?",
    "image": null,
    "options": [
      "Mô hình mạng liên kết tuyến tính",
      "Mô hình mạng kết vòng",
      "Mô hình mạng liên kết lưới 2 chiều",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mạng liên kết tuyến tính gồm n+1 bộ xử lý từ P0 đến Pn, các nút ở giữa (0 < i < n) có đúng 2 láng giềng là Pi-1 và Pi+1, còn hai nút biên P0 và Pn chỉ có 1 láng giềng kề cạnh.",
    "tip": "Mẹo nhớ [A]: Nút đầu và cuối chỉ có 1 láng giềng => Mạng tuyến tính."
  },
  {
    "id": 127,
    "originalNum": 127,
    "originalNumber": 127,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết tuyến tính có đặc điểm gì?",
    "image": null,
    "options": [
      "Mỗi bộ xử lý Pi 0<i<n có hai láng giềng là Pi-1 và Pi+1, các bộ xử lý đầu và cuối chỉ có một láng giềng",
      "Mỗi bộ xử lý Pi 0<i<n có một láng giềng",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Vì các bộ xử lý nối nối tiếp thành một đường thẳng từ P0 đến Pn, mọi nút nằm giữa (0 < i < n) đều nối với hai nút liền kề Pi-1 và Pi+1, còn P0 chỉ nối P1 và Pn chỉ nối Pn-1 nên chỉ có 1 láng giềng.",
    "tip": "Mẹo nhớ [A]: Tuyến tính = ở giữa 2 láng giềng, đầu và cuối 1 láng giềng."
  },
  {
    "id": 128,
    "originalNum": 128,
    "originalNumber": 128,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết tuyến tính có đặc điểm gì?",
    "image": null,
    "options": [
      "Một đường truyền lần lượt chạy qua các",
      "Không có đường truyền chạy qua các bộ xử lý bộ xử lý",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Cấu trúc vật lý của mạng liên kết tuyến tính chỉ dùng một đường truyền nối nối tiếp lần lượt qua các bộ xử lý từ đầu này đến đầu kia (trong đề bị tách chữ 'bộ xử lý' sang cuối phương án B).",
    "tip": "Mẹo nhớ [A]: Tuyến tính = một đường truyền lần lượt chạy qua các BXL."
  },
  {
    "id": 129,
    "originalNum": 129,
    "originalNumber": 129,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết tuyến tính có đặc điểm gì?",
    "image": null,
    "options": [
      "Dữ liệu gửi từ bộ xử lý này tới bộ xử lý kia phải lần lượt đi qua các bộ xử lý trung gian",
      "Dữ liệu gửi từ bộ xử lý này tới bộ xử lý kia không qua các bộ xử lý trung gian",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Vì không có kết nối trực tiếp giữa các bộ xử lý ở xa nhau trong mạng tuyến tính, gói tin từ BXL nguồn đến BXL đích bắt buộc phải chuyển tiếp qua từng BXL trung gian nằm trên đường thẳng.",
    "tip": "Mẹo nhớ [A]: Tuyến tính không nối tắt => phải đi qua các BXL trung gian."
  },
  {
    "id": 130,
    "originalNum": 130,
    "originalNumber": 130,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết tuyến tính mạng đơn có đặc điểm gì?",
    "image": null,
    "options": [
      "Thông tin có thể chạy trên đường truyền theo một chiều",
      "Thông tin có thể chạy trên đường truyền theo hai chiều",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mạng liên kết tuyến tính dạng mạng đơn (unidirectional/simplex), các kênh truyền chỉ cho phép thông tin di chuyển theo một chiều xác định dọc theo dãy bộ xử lý.",
    "tip": "Mẹo nhớ [A]: Mạng đơn = thông tin chạy một chiều."
  },
  {
    "id": 131,
    "originalNum": 131,
    "originalNumber": 131,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết tuyến tính mạng kép có đặc điểm gì?",
    "image": null,
    "options": [
      "Thông tin có thể chạy trên đường truyền theo một chiều",
      "Thông tin có thể chạy trên đường truyền theo hai chiều",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Trong mạng liên kết tuyến tính dạng mạng kép (bidirectional/duplex), đường liên kết cho phép các bộ xử lý trao đổi thông tin theo cả hai chiều ngược xuôi.",
    "tip": "Mẹo nhớ [B]: Mạng kép = thông tin chạy hai chiều."
  },
  {
    "id": 132,
    "originalNum": 132,
    "originalNumber": 132,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình trên là mô hình nào?",
    "image": "/images/giai-thuat-song-song/gtss_27.png",
    "options": [
      "Mô hình mạng liên kết tuyến tính",
      "Mô hình mạng liên kết vòng",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Hình vẽ thể hiện các nút P0, P2, P3, P4, P5, P6 nằm trên một đường tròn khép kín. Việc nối hai đầu tuyến tính lại với nhau tạo thành mô hình mạng liên kết vòng (Ring).",
    "tip": "Mẹo nhớ [B]: Các nút Pi nối thành đường tròn khép kín => Mạng vòng."
  },
  {
    "id": 133,
    "originalNum": 133,
    "originalNumber": 133,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết vòng có đặc điểm gì?",
    "image": null,
    "options": [
      "Một đường truyền lần lượt chạy qua các bộ xử lý",
      "Không có đường truyền lần lượt chạy qua các bộ xử lý",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Tương tự tuyến tính nhưng khép kín hai đầu, mạng liên kết vòng sử dụng một đường truyền chạy nối tiếp lần lượt qua tất cả các bộ xử lý trên vòng tròn.",
    "tip": "Mẹo nhớ [A]: Vòng = đường truyền chạy lần lượt qua các BXL khép kín."
  },
  {
    "id": 134,
    "originalNum": 134,
    "originalNumber": 134,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết vòng có đặc điểm gì?",
    "image": null,
    "options": [
      "Mỗi bộ xử lý Pi 0<i<n có hai láng giềng",
      "Mỗi bộ xử lý Pi 0<i<n có một láng giềng",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trên vòng khép kín, mỗi bộ xử lý Pi (với 0 < i < n, và thực tế là mọi nút trên vòng) đều kết nối với hai bộ xử lý láng giềng đứng ngay trước và ngay sau nó.",
    "tip": "Mẹo nhớ [A]: Trên vòng mỗi BXL nối với 2 nút kề => 2 láng giềng."
  },
  {
    "id": 135,
    "originalNum": 135,
    "originalNumber": 135,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết vòng có đặc điểm gì?",
    "image": null,
    "options": [
      "Sự truyền thông trong mạng liên kết vòng, nhất là giữa những BXL ở xa nhau thì cũng vẫn bị trễ",
      "Sự truyền thông trong mạng liên kết vòng, nhất là giữa những BXL ở xa nhau thì cũng không bị trễ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Do dữ liệu phải đi tuần tự qua các nút trung gian dọc theo vòng, đường kính mạng tỉ lệ với số nút (n/2 với mạng kép), nên truyền thông giữa các BXL ở xa nhau trên vòng vẫn chịu độ trễ lớn.",
    "tip": "Mẹo nhớ [A]: Mạng vòng đi qua nhiều chặng => các BXL xa nhau vẫn bị trễ."
  },
  {
    "id": 136,
    "originalNum": 136,
    "originalNumber": 136,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình mạng liên kết vòng có đặc điểm gì?",
    "image": null,
    "options": [
      "Tất cả đều đúng",
      "Sự truyền thông trong mạng liên kết vòng, nhất là giữa những BXL ở xa nhau thì cũng vẫn bị trễ",
      "Sự trao đổi giữa các bộ xử lý có thể thực hiện theo một chiều gọi là mạng đơn",
      "Sự trao đổi giữa các bộ xử lý có thể thực hiện theo Cõui chiều gọi là mạng kép"
    ],
    "correctAnswer": 0,
    "explanation": "Cả ba đặc điểm đều đúng với mạng liên kết vòng: truyền thông giữa các BXL xa nhau bị trễ, truyền một chiều gọi là mạng đơn và truyền hai chiều gọi là mạng kép (phương án D trong đề bị lỗi gõ 'Cõui chiều' tức 'hai chiều').",
    "tip": "Mẹo nhớ [A]: Cả 3 ý về độ trễ, mạng đơn, mạng kép của mạng vòng đều đúng."
  },
  {
    "id": 137,
    "originalNum": 137,
    "originalNumber": 137,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Đặc điểm của mạng liên kết nhị phân?",
    "image": "/images/giai-thuat-song-song/gtss_28.png",
    "options": [
      "Mỗi BXL là một node của cây, có N=2k-1",
      "Cụm BXL là một node của cây, có N=2k-1 nodes nodes",
      "Ba BXL là một node của cây, có N=2k-1 nodes",
      "Bốn BXL là một node của cây, có N=2k-1 nodes"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ minh họa cây nhị phân đầy đủ gồm 4 mức (Level 3 ở gốc đến Level 0 ở lá), trong đó mỗi nút của cây tương ứng với một bộ xử lý đơn lẻ và tổng số nút của cây có k mức là N = 2^k - 1 (trong đề viết là N=2k-1).",
    "tip": "Mẹo nhớ [A]: Mỗi BXL là 1 node của cây nhị phân, tổng N = 2^k - 1."
  },
  {
    "id": 138,
    "originalNum": 138,
    "originalNumber": 138,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình trên thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_29.png",
    "options": [
      "Mạng liên kết xáo trộn hoàn hảo quay vòng",
      "Mạng liên kết hình hộp",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 1,
    "explanation": "Hình vẽ mô tả 8 nút nằm tại 8 đỉnh của một khối lập phương (hypercube bậc 3), mỗi nút nối với 3 nút láng giềng theo 3 chiều không gian. Đây là mạng liên kết hình hộp (Hypercube).",
    "tip": "Mẹo nhớ [B]: 8 đỉnh nối thành khối lập phương => Mạng liên kết hình hộp."
  },
  {
    "id": 139,
    "originalNum": 139,
    "originalNumber": 139,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình 2 thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_30.png",
    "options": [
      "Mạng liên kết lưới không quay vòng",
      "Mạng liên kết lưới quay vòng",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát Hình 2 trong ảnh: lưới 4x4 không chỉ nối các nút kề nhau mà mỗi hàng và mỗi cột đều có dây vòng nối nút đầu với nút cuối (torus 2D). Đây là mạng liên kết lưới quay vòng.",
    "tip": "Mẹo nhớ [B]: Hình 2 có dây vòng nối đầu-cuối các hàng và cột => Lưới quay vòng."
  },
  {
    "id": 140,
    "originalNum": 140,
    "originalNumber": 140,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình 3 thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_31.png",
    "options": [
      "Mạng liên kết lưới không quay vòng",
      "Mạng liên kết lưới quay vòng",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 1,
    "explanation": "Quan sát Hình 3 trong ảnh: lưới 4x4 có các đường dây bao bên ngoài nối vòng các phần tử biên đối diện/chéo hàng-cột lại với nhau (dạng lưới Illiac/quay vòng). Đây cũng là mạng liên kết lưới quay vòng.",
    "tip": "Mẹo nhớ [B]: Hình 3 có các dây vòng bọc ngoài nối biên => Lưới quay vòng."
  },
  {
    "id": 141,
    "originalNum": 141,
    "originalNumber": 141,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình trên thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_32.png",
    "options": [
      "Mạng liên kết xáo trộn hoàn hảo quay",
      "Mạng liên kết hình hộp vòng",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 0,
    "explanation": "Hình vẽ gồm 8 bộ xử lý P0..P7 với các liên kết đối xứng/xáo trộn chỉ số nhị phân kết hợp vòng lặp ở biên P0 và P7. Đây là mô hình mạng liên kết xáo trộn hoàn hảo quay vòng (trong đề chữ 'vòng' bị rớt sang đáp án B).",
    "tip": "Mẹo nhớ [A]: P0..P7 nối chéo kiểu hoán vị + vòng tự nối ở biên => Xáo trộn hoàn hảo quay."
  },
  {
    "id": 142,
    "originalNum": 142,
    "originalNumber": 142,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình trên thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_28.png",
    "options": [
      "Mạng liên kết xáo trộn hoàn hảo quay vòng",
      "Mạng liên kết hình hộp",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 3,
    "explanation": "Hình vẽ mô tả cấu trúc phân cấp dạng cây gồm 4 tầng (Level 3 ở đỉnh, mỗi nút cha tách thành 2 nút con xuống đến Level 0 gồm 8 nút lá). Đây chính là mạng liên kết nhị phân (cây nhị phân).",
    "tip": "Mẹo nhớ [D]: Sơ đồ cây phân nhánh đôi từ Level 3 xuống Level 0 => Mạng nhị phân."
  },
  {
    "id": 143,
    "originalNum": 143,
    "originalNumber": 143,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình trên thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_30.png",
    "options": [
      "Mạng liên kết lưới hai chiều",
      "Mạng liên kết vòng",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 0,
    "explanation": "Cả 3 hình minh họa trong ảnh đều bố trí 16 nút thành ma trận 4x4 (4 hàng × 4 cột) đại diện cho các biến thể của mạng liên kết lưới hai chiều (2D Mesh).",
    "tip": "Mẹo nhớ [A]: Ma trận nút 4x4 => Mạng liên kết lưới hai chiều."
  },
  {
    "id": 144,
    "originalNum": 144,
    "originalNumber": 144,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hình 1 thuộc mô hình mạng liên kết gì?",
    "image": "/images/giai-thuat-song-song/gtss_31.png",
    "options": [
      "Mạng liên kết lưới không quay vòng",
      "Mạng liên kết lưới quay vòng",
      "Mạng liên kết tuyến tính",
      "Mạng liên kết nhị phân"
    ],
    "correctAnswer": 0,
    "explanation": "Quan sát Hình 1 ở bên trái ảnh: các nút trong lưới 4x4 chỉ kết nối với láng giềng ngang dọc liền kề và không có bất kỳ dây nối vòng nào ở biên. Đó là mạng liên kết lưới không quay vòng.",
    "tip": "Mẹo nhớ [A]: Hình 1 là lưới 4x4 trơn không có dây vòng ngoài => Lưới không quay vòng."
  },
  {
    "id": 145,
    "originalNum": 145,
    "originalNumber": 145,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song thuật ngữ Speedup là?",
    "image": null,
    "options": [
      "Hệ số tăng tốc",
      "Hiệu quả",
      "Tính quy mô",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Trong đánh giá hiệu năng tính toán song song, Speedup (S) đo mức độ nhanh hơn của chương trình song song so với chương trình tuần tự tốt nhất, dịch sang tiếng Việt là hệ số tăng tốc.",
    "tip": "Mẹo nhớ [A]: Speed = tốc độ, up = tăng => Speedup là Hệ số tăng tốc."
  },
  {
    "id": 146,
    "originalNum": 146,
    "originalNumber": 146,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song thuật ngữ Efficiency là?",
    "image": null,
    "options": [
      "Hệ số tăng tốc",
      "Hiệu quả",
      "Tính quy mô",
      "giá"
    ],
    "correctAnswer": 1,
    "explanation": "Efficiency (E = S / P) biểu thị mức độ tận dụng hiệu quả các bộ xử lý tham gia tính toán song song, được dịch sang tiếng Việt là hiệu quả.",
    "tip": "Mẹo nhớ [B]: Efficiency = Hiệu quả (E = Speedup / số BXL)."
  },
  {
    "id": 147,
    "originalNum": 147,
    "originalNumber": 147,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song Speedup được tính thế nào?",
    "image": null,
    "options": [
      "Là tỷ số giữa thời gian thực hiện trong tình huống xấu nhất của thuật toán tuần tự tốt nhất và thời gian thực hiện cũng công việc đó của thuật toán song song",
      "Là tỷ số giữa thời gian thực hiện cũng công việc đó của thuật toán song song và thời gian thực hiện trong tình huống xấu nhất của thuật toán tuần tự tốt nhất",
      "Tất cả đều sai",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Hệ số tăng tốc Speedup được định nghĩa là S = Ts / Tp, trong đó tử số Ts là thời gian thực hiện (tình huống xấu nhất) của thuật toán tuần tự tốt nhất và mẫu số Tp là thời gian thực hiện của thuật toán song song.",
    "tip": "Mẹo nhớ [A]: Speedup = T_tuần_tự / T_song_song (tuần tự nằm trên, song song nằm dưới)."
  },
  {
    "id": 148,
    "originalNum": 148,
    "originalNumber": 148,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song thuật ngữ Flop là?",
    "image": null,
    "options": [
      "Là đơn vị đo tốc độ cua máy tính song song",
      "Là tỷ số giữa thời gian thực hiện cũng công việc đó của thuật toán song song và thời gian thực hiện trong tình huống xấu nhất của thuật toán tuần tự tốt nhất",
      "Tất cả đều sai",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "FLOP / FLOPS (Floating-point Operations Per Second) là số phép tính dấu phẩy động thực hiện được trong một giây, được dùng làm đơn vị đo tốc độ tính toán của siêu máy tính và máy tính song song.",
    "tip": "Mẹo nhớ [A]: Flop = đơn vị đo tốc độ của máy tính song song."
  },
  {
    "id": 149,
    "originalNum": 149,
    "originalNumber": 149,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song thuật ngữ Scalability là gì?",
    "image": null,
    "options": [
      "Tính quy mô",
      "Tính hiệu quả",
      "Tất cả đều sai",
      "Đơn vị đo tốc độ máy tính song song"
    ],
    "correctAnswer": 0,
    "explanation": "Scalability trong hệ thống song song chỉ khả năng duy trì hiệu quả khi tăng đồng thời quy mô bài toán và số lượng bộ xử lý, dịch là tính quy mô (hoặc khả năng mở rộng).",
    "tip": "Mẹo nhớ [A]: Scale = quy mô => Scalability là Tính quy mô."
  },
  {
    "id": 150,
    "originalNum": 150,
    "originalNumber": 150,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song: Giá cost của quá trình tính toán trên PRAM là gì?",
    "image": null,
    "options": [
      "Giá = Độ phức tạp tính toán x Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán + Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán - Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán * Số lượng bộ xử lý tham gia tính"
    ],
    "correctAnswer": 0,
    "explanation": "Giá (Cost) của một thuật toán song song trên mô hình P-RAM bằng tích giữa thời gian tính toán (độ phức tạp T) và tổng số bộ xử lý tham gia (P): Cost = T × P.",
    "tip": "Mẹo nhớ [A]: Giá (Cost) = Độ phức tạp tính toán x Số lượng bộ xử lý."
  },
  {
    "id": 151,
    "originalNum": 151,
    "originalNumber": 151,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Trong thuật giải song song: Giá cost của quá trình tính toán trên PRAM là gì?",
    "image": null,
    "options": [
      "Giá = Độ phức tạp tính toán x Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán / Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán + Số lượng bộ xử lý tham gia tính",
      "Giá = Độ phức tạp tính toán * Số lượng bộ xử lý tham gia tính"
    ],
    "correctAnswer": 0,
    "explanation": "Theo định nghĩa chi phí tính toán song song trên mô hình P-RAM, Cost = T × P (Độ phức tạp tính toán nhân với số lượng bộ xử lý tham gia tính; ngân hàng đề ưu tiên ký hiệu dấu nhân 'x' ở phương án A).",
    "tip": "Mẹo nhớ [A]: Công thức Cost trên PRAM là phép nhân ký hiệu 'x' ở đáp án A."
  },
  {
    "id": 152,
    "originalNum": 152,
    "originalNumber": 152,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Giả sử có 3 bộ xử lý tham gia chương trình song song, trong đó: bộ xử lý P1 thực hiện 5 thao\ntác, P2 thực hiện 4 thao tác, P3 thực hiện 8 thao tác, giá bằng bao nhiêu?",
    "image": null,
    "options": [
      "17",
      "5",
      "8",
      "24"
    ],
    "correctAnswer": 3,
    "explanation": "Vì 3 bộ xử lý chạy song song nên thời gian tính toán của toàn chương trình phụ thuộc vào bộ xử lý làm nhiều việc nhất: T = max(5, 4, 8) = 8. Áp dụng công thức Giá = T × P với P = 3 ta được 8 × 3 = 24.",
    "tip": "Mẹo nhớ [D]: Giá = max(thao tác) x số BXL = 8 x 3 = 24 (không cộng 5+4+8)."
  },
  {
    "id": 153,
    "originalNum": 153,
    "originalNumber": 153,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Độ phức tạp tính toán hay thời gian tính toán là gì ?",
    "image": null,
    "options": [
      "Số bước cần thực hiện các thao tác",
      "Số lượng bộ xử lý tham gia tính toán",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Độ phức tạp tính toán (hay thời gian tính toán T) của một thuật toán song song được đo bằng số bước thời gian (step) cần thiết để thực hiện xong các thao tác, tính từ lúc bắt đầu đến khi BXL cuối cùng hoàn tất.",
    "tip": "Mẹo nhớ [A]: Thời gian tính toán = Số bước cần thực hiện các thao tác."
  },
  {
    "id": 154,
    "originalNum": 154,
    "originalNumber": 154,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Thuật toán song song tối ưu về chi phí là gì ?",
    "image": null,
    "options": [
      "Là thuật toán có chi phí độ phức tạp, thời gian tính tương đương với thuật toán tuần tự tốt nhất.",
      "Là thuật toán có chi phí độ phức tạp, thời gian tính tương đương với thuật toán tuần tự xấu nhất.",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Một thuật toán song song được gọi là tối ưu về chi phí (cost-optimal) nếu tổng chi phí C = T × P của nó cùng bậc tiệm cận với thời gian thực hiện của thuật toán tuần tự tốt nhất.",
    "tip": "Mẹo nhớ [A]: Tối ưu chi phí = chi phí tương đương thuật toán tuần tự tốt nhất."
  },
  {
    "id": 155,
    "originalNum": 155,
    "originalNumber": 155,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Cơ chế dữ liệu song song là gì?",
    "image": null,
    "options": [
      "Nhiều bộ xử lý đồng thời áp dụng cùng một thao tác lên nhiều mục dữ liệu khác nhau",
      "Nhiều bộ xử lý đồng thời áp dụng nhiều thao tác lên nhiều mục dữ liệu khác nhau",
      "Nhiều bộ xử lý đồng thời áp dụng nhiều thao tác khác nhau lên các thành phần khác nhau của một mục dữ liệu",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Cơ chế dữ liệu song song (Data Parallelism, gắn với SIMD) phân chia dữ liệu thành nhiều phần và cho nhiều bộ xử lý đồng thời thực thi cùng một phép toán trên các mục dữ liệu khác nhau.",
    "tip": "Mẹo nhớ [A]: Dữ liệu song song = CÙNG một thao tác lên NHIỀU mục dữ liệu."
  },
  {
    "id": 156,
    "originalNum": 156,
    "originalNumber": 156,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Cơ chế dây chuyền là gì?",
    "image": null,
    "options": [
      "Nhiều bộ xử lý đồng thời áp dụng cùng một thao tác lên nhiều mục dữ liệu khác nhau",
      "Nhiều bộ xử lý đồng thời áp dụng nhiều thao tác lên nhiều mục dữ liệu khác nhau",
      "Nhiều bộ xử lý đồng thời áp dụng nhiều thao tác khác nhau lên các thành phần khác nhau của một mục dữ liệu",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 2,
    "explanation": "Cơ chế dây chuyền (Pipeline) chia luồng xử lý của một đối tượng dữ liệu qua nhiều công đoạn nối tiếp, trong đó các bộ xử lý khác nhau đồng thời thực hiện các thao tác khác nhau trên từng thành phần của mục dữ liệu đó.",
    "tip": "Mẹo nhớ [C]: Dây chuyền = NHIỀU thao tác khác nhau lên các phần của MỘT mục dữ liệu."
  },
  {
    "id": 157,
    "originalNum": 157,
    "originalNumber": 157,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Một kiến trúc máy tính song song như thế nào gọi là có tính quy mô?",
    "image": null,
    "options": [
      "Khi kích thước bài toán tăng lên như bằng cách tăng số bộ xử lý.",
      "Khi kích thước bài toán tăng lên như không tăng số bộ xử lý.",
      "Khi kích thước bài toán tăng lên như bằng cách giảm số bộ xử lý.",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Tính quy mô (Scalability) thể hiện khả năng của kiến trúc song song trong việc đáp ứng bài toán có kích thước tăng lên bằng cách mở rộng tăng thêm số lượng bộ xử lý mà vẫn giữ được hiệu quả tính toán.",
    "tip": "Mẹo nhớ [A]: Có tính quy mô = bài toán tăng thì tăng số BXL tương ứng."
  },
  {
    "id": 158,
    "originalNum": 158,
    "originalNumber": 158,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Một kiến trúc máy tính song song như thế nào gọi là có tính quy mô?",
    "image": null,
    "options": [
      "Có thể làm cho phần việc của mỗi bộ xử lý không thay đổi.",
      "Có thể làm cho phần việc của mỗi bộ xử lý thay đổi.",
      "Có thể làm cho phần việc của mỗi bộ xử lý nhiều lên.",
      "Có thể làm cho phần việc của mỗi bộ xử lý ít đi."
    ],
    "correctAnswer": 0,
    "explanation": "Một hệ thống song song có tính quy mô (scalable) khi tăng kích thước bài toán đi kèm với tăng số bộ xử lý sao cho khối lượng công việc (hoặc hiệu suất) trên mỗi bộ xử lý giữ nguyên không đổi.",
    "tip": "Mẹo nhớ [A]: Có tính quy mô => phần việc của mỗi BXL không thay đổi."
  },
  {
    "id": 159,
    "originalNum": 159,
    "originalNumber": 159,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Để chương trình xử lý song song chạy đạt hiệu quả cao nhất cần bao nhiêu CPU là đủ?",
    "image": null,
    "options": [
      "Cần có một số lượng CPU nhất định",
      "Cần có số lượng CPU càng nhiều chương trình càng hiệu quả",
      "Chỉ cần một CPU",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Mỗi bài toán chỉ có một mức độ song song giới hạn; nếu tăng số CPU vượt quá ngưỡng cần thiết thì chi phí giao tiếp, đồng bộ hóa và phân phối dữ liệu sẽ lấn át lợi ích tính toán, làm hiệu quả giảm xuống.",
    "tip": "Mẹo nhớ [A]: Quá nhiều CPU sẽ tăng trễ giao tiếp => chỉ cần số CPU nhất định."
  },
  {
    "id": 160,
    "originalNum": 160,
    "originalNumber": 160,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Người dùng thường ngày tìm kiếm thông tin trên mạng internet thông qua Google Search sử\ndụng công nghệ gì?",
    "image": null,
    "options": [
      "Cloud computing",
      "Grid computing",
      "Điện toán mạng lưới",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Các dịch vụ tìm kiếm web quy mô lớn như Google Search vận hành trên hạ tầng điện toán đám mây (Cloud computing), cung cấp tài nguyên tính toán và lưu trữ phân tán theo nhu cầu qua Internet.",
    "tip": "Mẹo nhớ [A]: Google Search chạy trên hạ tầng Cloud computing."
  },
  {
    "id": 161,
    "originalNum": 161,
    "originalNumber": 161,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Grid computing thực hiện xử lý song song như thế nào?",
    "image": null,
    "options": [
      "Một nhóm máy chủ mà trên đó nhiệm vụ lớn có thể được chia thành những nhiệm vụ nhỏ để chạy song song.",
      "Chỉ có một máy chủ mà trên đó nhiệm vụ lớn có thể được chia thành những nhiệm vụ nhỏ để chạy song song.",
      "Một nhóm máy chủ mà trên đó nhiệm vụ lớn không chia thành những nhiệm vụ nhỏ.",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Grid computing (tính toán lưới) kết nối một nhóm nhiều máy chủ/máy tính phân tán để cùng xử lý một bài toán lớn. Nhiệm vụ lớn được chia nhỏ thành các tác vụ con và phân phối chạy song song trên các máy trong nhóm.",
    "tip": "Mẹo nhớ [A]: Grid = lưới gồm nhiều máy chủ chia nhỏ bài toán chạy song song."
  },
  {
    "id": 162,
    "originalNum": 162,
    "originalNumber": 162,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Chương trình tìm phần tử lớn nhất trên ma trận viết bằng ngôn ngữ lập trình MPI thực hiện\nnhư thế nào?",
    "image": null,
    "options": [
      "Có sử dụng truyền thông điệp giữa các bộ",
      "Không sử dụng truyền thông điệp giữa các bộ xử lý xử lý",
      "Sử dụng bộ nhớ chia sẻ",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "MPI (Message Passing Interface) hoạt động trên kiến trúc bộ nhớ phân tán, mỗi bộ xử lý có không gian nhớ riêng. Do đó, để trao đổi giá trị cực đại cục bộ tìm phần tử lớn nhất toàn cục trên ma trận, các bộ xử lý bắt buộc phải sử dụng truyền thông điệp.",
    "tip": "Mẹo nhớ [A]: MPI là chuẩn truyền thông điệp (Message Passing) giữa các tiến trình."
  },
  {
    "id": 163,
    "originalNum": 163,
    "originalNumber": 163,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình Pthread thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "Pthread (POSIX Threads) tạo ra nhiều luồng chạy trong cùng một tiến trình và cùng truy cập chung một không gian bộ nhớ. Vì vậy, Pthread thuộc mô hình bộ nhớ chia sẻ (Shared Memory Model).",
    "tip": "Mẹo nhớ [A]: Pthread (đa luồng) dùng chung bộ nhớ -> Shared Memory Model."
  },
  {
    "id": 164,
    "originalNum": 164,
    "originalNumber": 164,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình OpenMP thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "OpenMP sử dụng các chỉ thị biên dịch (pragma) để tạo các luồng song song trên hệ thống đa nhân dùng chung bộ nhớ vật lý. Vì vậy, OpenMP thuộc mô hình bộ nhớ chia sẻ (Shared Memory Model).",
    "tip": "Mẹo nhớ [A]: OpenMP + Pthread đều là mô hình bộ nhớ chia sẻ (Shared Memory)."
  },
  {
    "id": 165,
    "originalNum": 165,
    "originalNumber": 165,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình MPI thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 1,
    "explanation": "MPI (Message Passing Interface) được thiết kế cho hệ thống bộ nhớ phân tán, nơi các tiến trình giao tiếp với nhau bằng cách gửi và nhận thông điệp. Do đó, MPI thuộc Message Passing Model.",
    "tip": "Mẹo nhớ [B]: MPI (Message Passing Interface) -> Message Passing Model."
  },
  {
    "id": 166,
    "originalNum": 166,
    "originalNumber": 166,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình PVM thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 1,
    "explanation": "PVM (Parallel Virtual Machine) kết nối một mạng các máy tính không đồng nhất thành một máy song song ảo và trao đổi dữ liệu qua thông điệp. Vì vậy, PVM thuộc Message Passing Model.",
    "tip": "Mẹo nhớ [B]: PVM và MPI đều là mô hình truyền thông điệp (Message Passing)."
  },
  {
    "id": 167,
    "originalNum": 167,
    "originalNumber": 167,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình Pthead thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Mô hình kết hợp",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 0,
    "explanation": "Pthread (viết là Pthead trong đề) là thư viện lập trình đa luồng chuẩn POSIX cho phép các luồng dùng chung biến toàn cục trong bộ nhớ. Do đó nó thuộc mô hình chia sẻ bộ nhớ.",
    "tip": "Mẹo nhớ [A]: Pthread -> luồng dùng chung địa chỉ -> Mô hình chia sẻ bộ nhớ."
  },
  {
    "id": 168,
    "originalNum": 168,
    "originalNumber": 168,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình OpenMP thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Mô hình kết hợp",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 0,
    "explanation": "OpenMP là API lập trình song song theo mô hình đa luồng trên kiến trúc nhiều nhân dùng chung RAM. Do đó OpenMP thuộc mô hình chia sẻ bộ nhớ.",
    "tip": "Mẹo nhớ [A]: OpenMP chạy trên đa nhân chung RAM -> Mô hình chia sẻ bộ nhớ."
  },
  {
    "id": 169,
    "originalNum": 169,
    "originalNumber": 169,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình PVM thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Mô hình kết hợp",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 1,
    "explanation": "PVM (Parallel Virtual Machine) cho phép các tác vụ chạy trên nhiều máy khác nhau giao tiếp qua mạng bằng cơ chế gửi/nhận gói tin. Do đó PVM thuộc mô hình truyền thông điệp.",
    "tip": "Mẹo nhớ [B]: PVM chạy trên cụm máy phân tán -> Mô hình truyền thông điệp."
  },
  {
    "id": 170,
    "originalNum": 170,
    "originalNumber": 170,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Lập trình MPI thuộc loại kiến trúc bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình chia sẻ bộ nhớ",
      "Mô hình truyền thông điệp",
      "Mô hình kết hợp",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 1,
    "explanation": "MPI là chuẩn giao diện truyền thông điệp, trong đó mỗi tiến trình có vùng nhớ riêng và phối hợp với nhau bằng các hàm như MPI_Send/MPI_Recv. Vì vậy MPI thuộc mô hình truyền thông điệp.",
    "tip": "Mẹo nhớ [B]: MPI = truyền thông điệp giữa các tiến trình có bộ nhớ riêng."
  },
  {
    "id": 171,
    "originalNum": 171,
    "originalNumber": 171,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Shared Memory Model gồm có ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình MPI, lập trình Pthread",
      "Lập trình OpenMP, lập trình PVM"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình bộ nhớ chia sẻ (Shared Memory Model), các luồng truy cập chung một không gian địa chỉ, tiêu biểu với hai công cụ lập trình phổ biến là Pthread và OpenMP. MPI và PVM thuộc mô hình truyền thông điệp.",
    "tip": "Mẹo nhớ [A]: Shared Memory = Pthread + OpenMP."
  },
  {
    "id": 172,
    "originalNum": 172,
    "originalNumber": 172,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Message Passing Model gồm có ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình MPI, lập trình Pthread",
      "Lập trình OpenMP, lập trình PVM"
    ],
    "correctAnswer": 1,
    "explanation": "Mô hình truyền thông điệp (Message Passing Model) dùng cho hệ thống bộ nhớ phân tán, với hai thư viện/môi trường kinh điển là MPI và PVM. Pthread và OpenMP dùng cho bộ nhớ chia sẻ.",
    "tip": "Mẹo nhớ [B]: Message Passing = MPI + PVM."
  },
  {
    "id": 173,
    "originalNum": 173,
    "originalNumber": 173,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Hybrid Model gồm có các ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình OpenMP, lập trình MPI",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Mô hình lai (Hybrid Model) kết hợp ưu điểm của cả bộ nhớ chia sẻ (trong từng nút đa nhân bằng OpenMP) và truyền thông điệp (giữa các nút trong cụm bằng MPI). Vì vậy cặp công cụ đặc trưng là OpenMP và MPI.",
    "tip": "Mẹo nhớ [C]: Hybrid (lai) = OpenMP (nội bộ node) + MPI (giữa các node)."
  },
  {
    "id": 174,
    "originalNum": 174,
    "originalNumber": 174,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình bộ nhớ chia sẻ gồm có các ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình OpenMP, lập trình MPI",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Mô hình bộ nhớ chia sẻ cho phép các luồng đọc/ghi chung vùng nhớ chính, được hỗ trợ trực tiếp bởi thư viện Pthread và chuẩn OpenMP.",
    "tip": "Mẹo nhớ [A]: Bộ nhớ chia sẻ = Pthread + OpenMP."
  },
  {
    "id": 175,
    "originalNum": 175,
    "originalNumber": 175,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình truyền thông điệp gồm có các ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình OpenMP, lập trình MPI",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Mô hình truyền thông điệp đòi hỏi các tiến trình trao đổi dữ liệu tường minh qua các hàm gửi/nhận tin nhắn, tiêu biểu là MPI và PVM.",
    "tip": "Mẹo nhớ [B]: Truyền thông điệp = MPI + PVM."
  },
  {
    "id": 176,
    "originalNum": 176,
    "originalNumber": 176,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Mô hình bộ nhớ lai gồm có các ngôn ngữ lập trình nào?",
    "image": null,
    "options": [
      "Lập trình Pthread, lập trình OpenMP",
      "Lập trình MPI, lập trình PVM",
      "Lập trình OpenMP, lập trình MPI",
      "Tất cả đều sai"
    ],
    "correctAnswer": 2,
    "explanation": "Mô hình bộ nhớ lai kết hợp hệ thống đa xử lý bộ nhớ chia sẻ và cụm máy bộ nhớ phân tán, nên sử dụng song song OpenMP (cho chia sẻ) và MPI (cho truyền thông điệp).",
    "tip": "Mẹo nhớ [C]: Bộ nhớ lai = OpenMP + MPI."
  },
  {
    "id": 177,
    "originalNum": 177,
    "originalNumber": 177,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "UMA Uniform Memory Access thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "UMA (Uniform Memory Access) là kiến trúc mà mọi bộ xử lý cùng truy cập vào một bộ nhớ dùng chung tập trung với thời gian truy cập như nhau. Do đó UMA thuộc Shared Memory Model.",
    "tip": "Mẹo nhớ [A]: UMA (truy cập đồng nhất) thuộc Shared Memory Model."
  },
  {
    "id": 178,
    "originalNum": 178,
    "originalNumber": 178,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Non Uniform Memory Access NUMA thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "NUMA (Non-Uniform Memory Access) vẫn duy trì một không gian địa chỉ chung duy nhất cho toàn hệ thống dù bộ nhớ vật lý gắn cục bộ tại từng nút. Vì vậy NUMA vẫn thuộc Shared Memory Model.",
    "tip": "Mẹo nhớ [A]: Cả UMA và NUMA đều thuộc Shared Memory Model."
  },
  {
    "id": 179,
    "originalNum": 179,
    "originalNumber": 179,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Bộ nhớ chia sẻ tập trung thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "Bộ nhớ chia sẻ tập trung (chính là kiến trúc UMA) đặt toàn bộ RAM ở trung tâm để các CPU truy cập đồng đều thông qua bus hoặc switch, thuộc Shared Memory Model.",
    "tip": "Mẹo nhớ [A]: Bộ nhớ chia sẻ tập trung (UMA) -> Shared Memory Model."
  },
  {
    "id": 180,
    "originalNum": 180,
    "originalNumber": 180,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Bộ nhớ chia sẻ phân tán thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Shared Memory Model",
      "Message Passing Model",
      "Hybrid Model",
      "Object and Service Oriented Models"
    ],
    "correctAnswer": 0,
    "explanation": "Bộ nhớ chia sẻ phân tán (hay bộ nhớ chia sẻ không tập trung như NUMA/DSM) tuy phân chia RAM về các node nhưng vẫn cung cấp không gian địa chỉ chung, nên thuộc Shared Memory Model.",
    "tip": "Mẹo nhớ [A]: Đã là \"bộ nhớ chia sẻ\" (tập trung hay phân tán) -> Shared Memory."
  },
  {
    "id": 181,
    "originalNum": 181,
    "originalNumber": 181,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "UMA Uniform Memory Access thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình bộ nhớ chia sẻ",
      "Mô hình truyền thông điệp",
      "Mô hình lai",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 0,
    "explanation": "UMA (Uniform Memory Access) là một dạng triển khai của mô hình bộ nhớ chia sẻ, trong đó mọi CPU có khoảng cách và độ trễ truy cập đến mọi ô nhớ là như nhau.",
    "tip": "Mẹo nhớ [A]: UMA -> Mô hình bộ nhớ chia sẻ (truy cập đồng nhất)."
  },
  {
    "id": 182,
    "originalNum": 182,
    "originalNumber": 182,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Non Uniform Memory Access NUMA thuộc loại bộ nhớ nào của máy tính song song?",
    "image": null,
    "options": [
      "Mô hình bộ nhớ chia sẻ",
      "Mô hình truyền thông điệp",
      "Mô hình lai",
      "Mô hình hướng đối tượng trên máy chủ"
    ],
    "correctAnswer": 0,
    "explanation": "NUMA (Non-Uniform Memory Access) cho phép mọi CPU nhìn thấy một không gian bộ nhớ chung duy nhất nhưng tốc độ truy cập bộ nhớ cục bộ nhanh hơn bộ nhớ ở node khác, thuộc mô hình bộ nhớ chia sẻ.",
    "tip": "Mẹo nhớ [A]: NUMA -> Mô hình bộ nhớ chia sẻ (tốc độ truy cập không đồng nhất)."
  },
  {
    "id": 183,
    "originalNum": 183,
    "originalNumber": 183,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Non Uniform Memory Access NUMA là gì?",
    "image": null,
    "options": [
      "Bộ nhớ chia sẻ tập trung",
      "Bộ nhớ chia sẻ không tập trung",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "NUMA (Non-Uniform Memory Access) chia bộ nhớ vật lý gắn riêng vào các node CPU thay vì gom vào một khối trung tâm duy nhất, nên được gọi là bộ nhớ chia sẻ không tập trung (thời gian truy cập bộ nhớ cục bộ và từ xa khác nhau).",
    "tip": "Mẹo nhớ [B]: NUMA (Non-Uniform) = không đồng nhất = bộ nhớ chia sẻ không tập trung."
  },
  {
    "id": 184,
    "originalNum": 184,
    "originalNumber": 184,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "UMA Uniform Memory Access là gì?",
    "image": null,
    "options": [
      "Bộ nhớ chia sẻ tập trung",
      "Bộ nhớ chia sẻ không tập trung",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "UMA (Uniform Memory Access) sử dụng một vùng bộ nhớ vật lý đặt tập trung để mọi CPU truy cập với cùng băng thông và độ trễ, nên gọi là bộ nhớ chia sẻ tập trung.",
    "tip": "Mẹo nhớ [A]: UMA (Uniform) = đồng nhất = bộ nhớ chia sẻ tập trung."
  },
  {
    "id": 185,
    "originalNum": 185,
    "originalNumber": 185,
    "part": "Phần 3: Mạng liên kết (Tuyến tính, Vòng, Lưới, Hình hộp) & Đánh giá hiệu năng",
    "question": "Nhược điểm của bộ nhớ chia sẻ là gì?",
    "image": null,
    "options": [
      "Khó mở rộng bộ nhớ và CPU",
      "Không gian địa chỉ toàn cục cho phép việc sử dụng bộ nhớ trở nên thân thiện, dễ dàng hơn",
      "Việc chia sẻ dữ liệu giữa các tác vụ nhanh và dễ dàng hơn",
      "Tất cả đều đúng"
    ],
    "correctAnswer": 0,
    "explanation": "Nhược điểm lớn nhất của kiến trúc bộ nhớ chia sẻ là khả năng mở rộng kém (khó tăng thêm nhiều CPU và RAM) do nghẽn cổ chai ở bus dùng chung và chi phí duy trì tính nhất quán cache. Hai phương án B và C đều là ưu điểm của mô hình này.",
    "tip": "Mẹo nhớ [A]: Nhược điểm bộ nhớ chia sẻ = Khó mở rộng CPU và bộ nhớ."
  },
  {
    "id": 186,
    "originalNum": 186,
    "originalNumber": 186,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, Exclusive Read + Exclusive Write là\ngì?",
    "image": null,
    "options": [
      "Loại trừ vấn đề xung đột đọc/ghi",
      "Cho phép đọc đồng thời, nhưng không cho phép xung đột khi ghi",
      "Cho phép đọc, ghi đồng thời",
      "Cho phép ghi đồng thời, nhưng không cho phép xung đột khi đọc"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình P-RAM, EREW (Exclusive Read + Exclusive Write) quy định tại một thời điểm chỉ một bộ xử lý được đọc hoặc ghi vào một ô nhớ xác định, giúp loại trừ hoàn toàn xung đột đọc và ghi.",
    "tip": "Mẹo nhớ [A]: Exclusive = độc quyền -> EREW loại trừ hoàn toàn xung đột đọc/ghi."
  },
  {
    "id": 187,
    "originalNum": 187,
    "originalNumber": 187,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, Concurrent Read + Exclusive Write\nlà gì?",
    "image": null,
    "options": [
      "Loại trừ vấn đề xung đột đọc/ghi",
      "Cho phép đọc đồng thời, nhưng không cho phép xung đột khi ghi",
      "Cho phép đọc, ghi đồng thời",
      "Cho phép ghi đồng thời, nhưng không cho phép xung đột khi đọc"
    ],
    "correctAnswer": 1,
    "explanation": "CREW (Concurrent Read + Exclusive Write) cho phép nhiều bộ xử lý đọc đồng thời từ cùng một ô nhớ (Concurrent Read), nhưng không cho phép nhiều bộ xử lý ghi đồng thời vào cùng ô nhớ đó (Exclusive Write).",
    "tip": "Mẹo nhớ [B]: CREW = Concurrent Read (đọc đồng thời) + Exclusive Write (cấm ghi đụng)."
  },
  {
    "id": 188,
    "originalNum": 188,
    "originalNumber": 188,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, Concurrent Read + Concurrent Write\nlà gì?",
    "image": null,
    "options": [
      "Loại trừ vấn đề xung đột đọc/ghi",
      "Cho phép đọc đồng thời, nhưng không cho phép xung đột khi ghi",
      "Cho phép đọc, ghi đồng thời",
      "Cho phép ghi đồng thời, nhưng không cho phép xung đột khi đọc"
    ],
    "correctAnswer": 2,
    "explanation": "CRCW (Concurrent Read + Concurrent Write) là mô hình linh hoạt nhất trong P-RAM, cho phép nhiều bộ xử lý vừa đọc đồng thời vừa ghi đồng thời vào cùng một ô nhớ (với quy tắc phân giải ghi như Common/Arbitrary/Priority).",
    "tip": "Mẹo nhớ [C]: CRCW = cả 2 chữ Concurrent -> cho phép đọc và ghi đồng thời."
  },
  {
    "id": 189,
    "originalNum": 189,
    "originalNumber": 189,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, điều kiện nào loại trừ vấn đề xung\nđột đọc/ghi",
    "image": null,
    "options": [
      "Exclusive Read + Exclusive Write",
      "Concurrent Read + Exclusive Write",
      "Concurrent Read + Concurrent Write",
      "Exclusive Read + Concurrent Write"
    ],
    "correctAnswer": 0,
    "explanation": "Để loại trừ hoàn toàn xung đột cả khi đọc lẫn khi ghi trong mô hình máy tính song song P-RAM, cả thao tác đọc và ghi đều phải ở chế độ độc quyền: Exclusive Read + Exclusive Write (EREW).",
    "tip": "Mẹo nhớ [A]: Loại trừ xung đột đọc/ghi = Exclusive Read + Exclusive Write."
  },
  {
    "id": 190,
    "originalNum": 190,
    "originalNumber": 190,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, điều kiện nào cho phép đọc đồng\nthời, nhưng không cho phép xung đột khi ghi",
    "image": null,
    "options": [
      "Exclusive Read + Exclusive Write",
      "Concurrent Read + Exclusive Write",
      "Concurrent Read + Concurrent Write",
      "Exclusive Read + Concurrent Write"
    ],
    "correctAnswer": 1,
    "explanation": "Yêu cầu cho phép nhiều bộ xử lý đọc cùng lúc nhưng cấm ghi đồng thời tương ứng với Concurrent Read (đọc đồng thời) và Exclusive Write (ghi độc quyền).",
    "tip": "Mẹo nhớ [B]: Đọc đồng thời (Concurrent Read) + Không xung đột ghi (Exclusive Write)."
  },
  {
    "id": 191,
    "originalNum": 191,
    "originalNumber": 191,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Khi phát triển những thuật toán cho các MTSS tổng quát, điều kiện nào cho phép đọc, ghi\nđồng thời",
    "image": null,
    "options": [
      "Exclusive Read + Exclusive Write",
      "Concurrent Read + Exclusive Write",
      "Concurrent Read + Concurrent Write",
      "Exclusive Read + Concurrent Write"
    ],
    "correctAnswer": 2,
    "explanation": "Yêu cầu cho phép cả đọc lẫn ghi diễn ra đồng thời trên cùng ô nhớ tương ứng với Concurrent Read + Concurrent Write (CRCW).",
    "tip": "Mẹo nhớ [C]: Đọc, ghi đồng thời = Concurrent Read + Concurrent Write."
  },
  {
    "id": 192,
    "originalNum": 192,
    "originalNumber": 192,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Bài toán sàng Eratosthenes sàng số nguyên tố tìm số nguyên tố <n thực hiện thế nào?",
    "image": null,
    "options": [
      "Loại khỏi dãy các bội < n của số nguyên tố a hiện có, bắt đầu từ a=2, số nguyên tố tiếp theo sau a thực hiện giống như trên.",
      "Xây dựng hàm kiểm tra số nguyên tố, sau đó kiểm tra từng số từ 2 đến n-1 theo hàm đã xây dựng",
      "Xây dựng hàm kiểm tra số nguyên tố, sau đó kiểm tra từng số từ 2 đến n/2 theo hàm đã xây dựng",
      "Xây dựng hàm kiểm tra số nguyên tố, sau đó kiểm tra từng số từ 2 đến căn bậc hai của n theo hàm đã xây dựng"
    ],
    "correctAnswer": 0,
    "explanation": "Nguyên lý sàng Eratosthenes: khởi tạo dãy số từ 2 đến n-1, bắt đầu từ số nguyên tố a = 2 rồi gạch bỏ mọi bội của a nhỏ hơn n; sau đó lấy số chưa bị gạch kế tiếp làm số nguyên tố a mới và lặp lại.",
    "tip": "Mẹo nhớ [A]: Sàng Eratosthenes = bắt đầu a=2, loại bội số của số nguyên tố hiện có."
  },
  {
    "id": 193,
    "originalNum": 193,
    "originalNumber": 193,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Bài toán sàng Eratosthenes sàng số nguyên tố tìm số nguyên tố <n thực hiện song song hóa thế\nnào?",
    "image": null,
    "options": [
      "Bộ xử lý P1 xóa bội số của 2, P2 xóa bội của 3, P3 xóa bội của 5 …",
      "Chia thành nhiều đoạn, mỗi bộ xử lý tìm trên một đoạn bằng hàm kiểm tra",
      "Một bộ xử lý tìm từ đầu xuống, một bộ xử lý tìm từ dưới lên",
      "Một bộ xử lý tìm từ đầu xuống, một bộ bộ xử lý tìm từ giữa đến cuối"
    ],
    "correctAnswer": 0,
    "explanation": "Theo cách song song hóa sàng Eratosthenes trong bài giảng, công việc sàng bội số được phân cho các bộ xử lý theo từng số nguyên tố: P1 xóa bội của 2, P2 xóa bội của 3, P3 xóa bội của 5,... (hoặc chia đoạn cho mỗi bộ xử lý gạch bội).",
    "tip": "Mẹo nhớ [A]: Song song sàng Eratosthenes: P1 xóa bội 2, P2 xóa bội 3, P3 xóa bội 5..."
  },
  {
    "id": 194,
    "originalNum": 194,
    "originalNumber": 194,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Bài toán sàng Eratosthenes sàng số nguyên tố tìm số nguyên tố <n thực hiện song song hóa thế\nnào?",
    "image": null,
    "options": [
      "Bộ xử lý P1 xóa bội số của 2, P2 xóa bội của 3, P3 xóa bội của 5 …",
      "Chia thành nhiều đoạn, mỗi bộ xử lý tìm trên một đoạn bằng hàm kiểm tra",
      "Một bộ xử lý tìm từ đầu xuống, một bộ xử lý tìm từ dưới lên",
      "Một bộ xử lý tìm từ đầu xuống, một bộ bộ xử lý tìm từ giữa đến cuối SC 36 = 4"
    ],
    "correctAnswer": 0,
    "explanation": "Tương tự nguyên lý song song hóa sàng Eratosthenes: mỗi bộ xử lý đảm nhận việc loại bỏ các bội số của một số nguyên tố cụ thể (P1 xóa bội của 2, P2 xóa bội của 3, P3 xóa bội của 5...) để lọc đồng thời hợp số.",
    "tip": "Mẹo nhớ [A]: P1 xóa bội 2, P2 xóa bội 3, P3 xóa bội 5..."
  },
  {
    "id": 195,
    "originalNum": 195,
    "originalNumber": 195,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Thuật toán song song nào tối ưu khi tìm số nguyên tố <n?",
    "image": null,
    "options": [
      "Bộ xử lý P1 xóa bội số của 2, P2 xóa bội của 3, P3 xóa bội của 5 …",
      "Chia thành nhiều đoạn, mỗi bộ xử lý tìm trên một đoạn bằng hàm kiểm tra",
      "Tất cả bộ xử lý xóa bội số của 2, sau đó tất cả bộ xử lý tập trung xóa bội của 3, …",
      "Bộ xử lý P1, P2 xóa bội số của 2, P3, P5 xóa bội của 3, …"
    ],
    "correctAnswer": 0,
    "explanation": "Theo ngân hàng đề, thuật toán tối ưu dựa trên sàng Eratosthenes là phân công P1 xóa bội của 2, P2 xóa bội của 3, P3 xóa bội của 5... vì tránh phải kiểm tra chia thử từng số như cách dùng hàm kiểm tra nguyên tố.",
    "tip": "Mẹo nhớ [A]: Tìm nguyên tố < n tối ưu theo sàng: P1 xóa bội 2, P2 xóa bội 3..."
  },
  {
    "id": 196,
    "originalNum": 196,
    "originalNumber": 196,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Thuật giải tuần tự nào có thể thực hiện song hóa khi tìm số nguyên tố <n?",
    "image": null,
    "options": [
      "Loại khỏi dãy các bội < n của số nguyên tố a hiện có, bắt đầu từ a=2, số nguyên tố tiếp theo sau a thực hiện giống như trên.",
      "Xây dựng hàm kiểm tra số nguyên tố, sau đó kiểm tra từng số từ 2 đến n-1 theo hàm đã xây dựng",
      "Cả hai thuật giải đã đưa ra đều thiết kế được thuật giải song song",
      "Cả hai thuật giải đã đưa ra đều không thiết kế được thuật giải song song"
    ],
    "correctAnswer": 2,
    "explanation": "Cả thuật toán sàng Eratosthenes (song song hóa việc gạch bội hoặc chia đoạn sàng) lẫn thuật toán dùng hàm kiểm tra từng số từ 2 đến n-1 (mỗi bộ xử lý kiểm tra một đoạn số độc lập) đều có thể thiết kế thành thuật giải song song.",
    "tip": "Mẹo nhớ [C]: Cả sàng Eratosthenes và kiểm tra từng số đều song song hóa được."
  },
  {
    "id": 197,
    "originalNum": 197,
    "originalNumber": 197,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình Pthread Posix theo hình thức nào",
    "image": null,
    "options": [
      "Lập trình theo luồng",
      "Lập trình truyền thông điệp",
      "Lập trình theo luồng và truyền thông điệp",
      "Không theo lập trình luồng và không theo hình thức truyền thông điệp"
    ],
    "correctAnswer": 0,
    "explanation": "POSIX Threads (Pthread) là chuẩn thư viện hỗ trợ tạo, đồng bộ và quản lý các luồng thực thi song song dùng chung bộ nhớ tiến trình, nên thuộc hình thức lập trình theo luồng.",
    "tip": "Mẹo nhớ [A]: Pthread (Thread = luồng) -> Lập trình theo luồng."
  },
  {
    "id": 198,
    "originalNum": 198,
    "originalNumber": 198,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình OpenMP theo hình thức nào",
    "image": null,
    "options": [
      "Lập trình theo luồng",
      "Lập trình truyền thông điệp",
      "Lập trình theo luồng và truyền thông điệp",
      "Câu Không theo lập trình luồng và không truyền thông điệp"
    ],
    "correctAnswer": 0,
    "explanation": "OpenMP dùng các chỉ thị biên dịch để phân chia vòng lặp và khối lệnh cho nhiều luồng cùng chạy trên bộ nhớ chia sẻ, nên thuộc hình thức lập trình theo luồng.",
    "tip": "Mẹo nhớ [A]: OpenMP -> Lập trình theo luồng (trên bộ nhớ chia sẻ)."
  },
  {
    "id": 199,
    "originalNum": 199,
    "originalNumber": 199,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình MPI theo hình thức nào",
    "image": null,
    "options": [
      "Lập trình theo luồng",
      "Lập trình truyền thông điệp",
      "Lập trình theo luồng và truyền thông điệp",
      "Không theo lập trình luồng và không truyền thông điệp"
    ],
    "correctAnswer": 1,
    "explanation": "MPI (Message Passing Interface) tổ chức các tiến trình giao tiếp qua việc gửi và nhận thông điệp thay vì dùng chung bộ nhớ luồng, nên thuộc hình thức lập trình truyền thông điệp.",
    "tip": "Mẹo nhớ [B]: MPI -> Lập trình truyền thông điệp."
  },
  {
    "id": 200,
    "originalNum": 200,
    "originalNumber": 200,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình PVM theo hình thức nào",
    "image": null,
    "options": [
      "Lập trình theo luồng",
      "Z*Lập trình truyền thông điệp",
      "Lập trình theo luồng và truyền thông điệp",
      "Không theo lập trình luồng và không truyền thông điệp"
    ],
    "correctAnswer": 0,
    "explanation": "Về chuẩn lý thuyết, PVM (Parallel Virtual Machine) thuộc hình thức lập trình truyền thông điệp (như câu 166 và 169). Tuy nhiên, trong ngân hàng đề thi gốc, câu này đánh dấu đáp án A (\"Lập trình theo luồng\") và phương án B bị lỗi ký tự \"Z*\" nên cần lưu ý đáp án gốc chọn A.",
    "tip": "Mẹo nhớ [A]: Đề gốc chọn A (theo luồng), nhưng chuẩn lý thuyết PVM là truyền thông điệp (B)!"
  },
  {
    "id": 201,
    "originalNum": 201,
    "originalNumber": 201,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Đâu không phải lập trình song song",
    "image": null,
    "options": [
      "Lập trình Pthread Posix",
      "Lập trình MPI",
      "Lập trình OpenMP",
      "Cshasp"
    ],
    "correctAnswer": 3,
    "explanation": "Pthread Posix, MPI và OpenMP đều là các chuẩn/thư viện lập trình song song chuyên dụng. Còn Cshasp (viết lỗi chính tả của C#) là ngôn ngữ lập trình đa dụng nói chung, không phải công nghệ lập trình song song chuyên biệt trong nhóm này.",
    "tip": "Mẹo nhớ [D]: Pthread, MPI, OpenMP là song song; Cshasp (C#) không phải."
  },
  {
    "id": 202,
    "originalNum": 202,
    "originalNumber": 202,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình Pthread Posix có thể chạy trên môi trường nào",
    "image": null,
    "options": [
      "VC++6.0",
      "Pascal",
      "Turbo C++",
      "Prolog"
    ],
    "correctAnswer": 0,
    "explanation": "Trong giáo trình lập trình song song trên Windows, thư viện Pthread Posix (Pthreads-win32) được cấu hình và biên dịch chạy trên môi trường Visual C++ 6.0 (VC++6.0). Pascal, Turbo C++ và Prolog không hỗ trợ.",
    "tip": "Mẹo nhớ [A]: Pthread Posix trong bài giảng chạy trên VC++6.0."
  },
  {
    "id": 203,
    "originalNum": 203,
    "originalNumber": 203,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình Pthread Posix có thể chạy trên môi trường nào",
    "image": null,
    "options": [
      "VC++6.0",
      "Pascal",
      "Turbo C++",
      "Prolog"
    ],
    "correctAnswer": 0,
    "explanation": "Pthread Posix dùng cho ngôn ngữ C/C++ và được triển khai thực hành trong bài giảng trên môi trường VC++6.0 thông qua liên kết thư viện Pthread.lib.",
    "tip": "Mẹo nhớ [A]: Pthread Posix chạy trên VC++6.0."
  },
  {
    "id": 204,
    "originalNum": 204,
    "originalNumber": 204,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình Pthread Posix, sau khi viết xong chương trình muốn chạy chương trình cần cấu hình\ntrong Project trong VC++, gõ nội dung gì vào Object/library modules",
    "image": null,
    "options": [
      "Pthread.lib",
      "Pthread.h",
      "PthreadVC.h",
      "PthreadVC.lib"
    ],
    "correctAnswer": 0,
    "explanation": "Trong VC++ 6.0, mục Object/library modules của trình liên kết (Linker) yêu cầu điền tên file thư viện tĩnh (.lib), cụ thể là Pthread.lib (còn file .h chỉ là header dùng để #include trong mã nguồn).",
    "tip": "Mẹo nhớ [A]: Object/library modules điền file .lib -> Pthread.lib."
  },
  {
    "id": 205,
    "originalNum": 205,
    "originalNumber": 205,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lập trình Pthread Posix, sau khi viết xong chương trình muốn chạy chương trình cần cấu hình\ntrong Project trong VC++ như thế nào?",
    "image": null,
    "options": [
      "Chọn Project → Settings → Link",
      "Chọn Project → Link",
      "Settings → Link",
      "Project → Option"
    ],
    "correctAnswer": 0,
    "explanation": "Để khai báo thư viện Pthread.lib trong VC++ 6.0, ta mở hộp thoại cấu hình liên kết theo đúng đường dẫn menu: Project → Settings → thẻ Link (rồi nhập vào ô Object/library modules).",
    "tip": "Mẹo nhớ [A]: Cấu hình thư viện trong VC++: Project -> Settings -> Link."
  },
  {
    "id": 206,
    "originalNum": 206,
    "originalNumber": 206,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Tên gọi nào dưới đây dùng để lập trình song song?",
    "image": null,
    "options": [
      "Prolog",
      "VB.Net",
      "Cshasp",
      "Pthread Posix"
    ],
    "correctAnswer": 3,
    "explanation": "Trong 4 lựa chọn, Prolog (lập trình logic), VB.Net và C# (ngôn ngữ lập trình ứng dụng thông thường) không phải công cụ lập trình song song chuyên biệt; chỉ có Pthread Posix là thư viện chuẩn cho lập trình song song đa luồng.",
    "tip": "Mẹo nhớ [D]: Pthread Posix dùng để lập trình song song."
  },
  {
    "id": 207,
    "originalNum": 207,
    "originalNumber": 207,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh sau:\nfor i = 0; i < nthreads; i++\npthread_join threads[i], NULL;\nHàm pthread_join threads[i], NULL dùng để làm gì?",
    "image": null,
    "options": [
      "Thu hồi và kết thúc Thread",
      "Kết nối Thread",
      "Khởi tạo Thread",
      "Khai báo Thread"
    ],
    "correctAnswer": 0,
    "explanation": "Hàm pthread_join(threads[i], NULL) khiến luồng gọi (thường là main) chờ cho đến khi thread thứ i thực thi xong, sau đó thu hồi tài nguyên và kết thúc thread đó.",
    "tip": "Mẹo nhớ [A]: pthread_join = chờ xong rồi thu hồi và kết thúc Thread."
  },
  {
    "id": 208,
    "originalNum": 208,
    "originalNumber": 208,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nĐâu là một định danh ID duy nhất cho thread mới?",
    "image": null,
    "options": [
      "Thread",
      "attr",
      "start_routine",
      "arg"
    ],
    "correctAnswer": 0,
    "explanation": "Trong hàm pthread_create(pthread_t *thread, const pthread_attr_t *attr, void *(*start_routine)(void *), void *arg), tham số đầu tiên `thread` là con trỏ trỏ tới biến kiểu pthread_t dùng để lưu định danh ID duy nhất cho thread mới tạo.",
    "tip": "Mẹo nhớ [A]: Tham số 1 `thread` = định danh ID của thread mới."
  },
  {
    "id": 209,
    "originalNum": 209,
    "originalNumber": 209,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nĐâu là địa chỉ của chương trình con mà chúng ra cần chạy trong thread mới?",
    "image": null,
    "options": [
      "Thread",
      "attr",
      "start_routine",
      "arg"
    ],
    "correctAnswer": 2,
    "explanation": "Tham số thứ 3 `start_routine` trong hàm pthread_create là con trỏ hàm, trỏ tới địa chỉ của chương trình con (hàm worker) mà thread mới sẽ bắt đầu thực thi.",
    "tip": "Mẹo nhớ [C]: `start_routine` = hàm/chương trình con cần chạy trong thread."
  },
  {
    "id": 210,
    "originalNum": 210,
    "originalNumber": 210,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nĐâu là một tham số của chương trình con?",
    "image": null,
    "options": [
      "Thread",
      "attr",
      "start_routine",
      "arg"
    ],
    "correctAnswer": 3,
    "explanation": "Tham số thứ 4 `arg` trong hàm pthread_create là con trỏ kiểu void* dùng để truyền dữ liệu/tham số đầu vào cho hàm `start_routine` khi thread chạy.",
    "tip": "Mẹo nhớ [D]: `arg` (argument) = tham số truyền cho chương trình con."
  },
  {
    "id": 211,
    "originalNum": 211,
    "originalNumber": 211,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nGiá trị nào là tham số của Thread mới?",
    "image": null,
    "options": [
      "Thread",
      "attr",
      "start_routine",
      "arg"
    ],
    "correctAnswer": 1,
    "explanation": "Tham số thứ 2 `attr` (attributes) trong pthread_create chứa các thuộc tính/tham số cấu hình cho thread mới (như kích thước stack, chính sách lập lịch; truyền NULL nếu dùng mặc định).",
    "tip": "Mẹo nhớ [B]: `attr` (attributes) = tham số/thuộc tính của Thread mới."
  },
  {
    "id": 212,
    "originalNum": 212,
    "originalNumber": 212,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nKhai báo Thread để làm gì",
    "image": null,
    "options": [
      "Một định danh ID duy nhất cho thread mới?",
      "Lưu trữ các tham số của thread mới",
      "Địa chỉ của chương trình con mà chúng ra cần chạy trong thread mới",
      "Tham số của chương trình con"
    ],
    "correctAnswer": 0,
    "explanation": "Biến `thread` (kiểu pthread_t*) khai báo ở tham số đầu tiên của pthread_create dùng để nhận một định danh ID duy nhất cho thread mới được tạo ra.",
    "tip": "Mẹo nhớ [A]: `thread` = định danh ID duy nhất cho thread mới."
  },
  {
    "id": 213,
    "originalNum": 213,
    "originalNumber": 213,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nKhai báo start_routine để làm gì",
    "image": null,
    "options": [
      "Một định danh ID duy nhất cho thread mới?",
      "Lưu trữ các tham số của thread mới",
      "Địa chỉ của chương trình con mà chúng ra cần chạy trong thread mới",
      "Tham số của chương trình con"
    ],
    "correctAnswer": 2,
    "explanation": "Tham số `start_routine` khai báo con trỏ trỏ đến địa chỉ của chương trình con (hàm thực thi) mà chúng ta muốn chạy bên trong thread mới.",
    "tip": "Mẹo nhớ [C]: `start_routine` = địa chỉ chương trình con chạy trong thread."
  },
  {
    "id": 214,
    "originalNum": 214,
    "originalNumber": 214,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nKhai báo arg để làm gì",
    "image": null,
    "options": [
      "Một định danh ID duy nhất cho thread mới?",
      "Lưu trữ các tham số của thread mới",
      "Địa chỉ của chương trình con mà chúng ra cần chạy trong thread mới",
      "Tham số của chương trình con"
    ],
    "correctAnswer": 3,
    "explanation": "Tham số `arg` dùng để truyền tham số đầu vào cho chương trình con `start_routine` khi thread bắt đầu thực thi.",
    "tip": "Mẹo nhớ [D]: `arg` = tham số của chương trình con."
  },
  {
    "id": 215,
    "originalNum": 215,
    "originalNumber": 215,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong cú pháp hàm như sau:\nint pthread_create pthread_t *thread, const pthread_attr_t attr, void *start_routine void * , void\n*arg;\nKhai báo attr để làm gì?",
    "image": null,
    "options": [
      "Một định danh ID duy nhất cho thread mới",
      "Lưu trữ các tham số của thread mới",
      "Địa chỉ của chương trình con mà chúng ra cần chạy trong thread mới",
      "Tham số của chương trình con"
    ],
    "correctAnswer": 1,
    "explanation": "Tham số `attr` (pthread_attr_t) dùng để lưu trữ các tham số/thuộc tính cấu hình của thread mới được khởi tạo.",
    "tip": "Mẹo nhớ [B]: `attr` = lưu trữ các tham số của thread mới."
  },
  {
    "id": 216,
    "originalNum": 216,
    "originalNumber": 216,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lệnh nào để tạo ra Thread mới?",
    "image": null,
    "options": [
      "threads = new pthread_t[nthreads];",
      "pthread_create threads + i, NULL, worker, NULL ;",
      "pthread_join threads[i], NULL ;",
      "pthread_mutex_destroy &mut ;"
    ],
    "correctAnswer": 1,
    "explanation": "Hàm `pthread_create(threads + i, NULL, worker, NULL);` thực hiện khởi tạo một thread mới chạy hàm `worker`. Dòng `new pthread_t[...]` chỉ cấp phát mảng lưu ID, `pthread_join` để đợi/thu hồi, còn `pthread_mutex_destroy` để hủy mutex.",
    "tip": "Mẹo nhớ [B]: Tạo thread mới dùng `pthread_create(...)`."
  },
  {
    "id": 217,
    "originalNum": 217,
    "originalNumber": 217,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Lệnh nào để thu hồi và kết thúc Thread?",
    "image": null,
    "options": [
      "threads = new pthread_t[nthreads];",
      "pthread_create threads + i, NULL, worker, NULL ;",
      "pthread_join threads[i], NULL ;",
      "pthread_mutex_destroy &mut ;"
    ],
    "correctAnswer": 2,
    "explanation": "Hàm `pthread_join(threads[i], NULL);` dùng để đợi thread thứ i hoàn tất công việc, thu hồi tài nguyên và kết thúc thread đó một cách an toàn.",
    "tip": "Mẹo nhớ [C]: Thu hồi và kết thúc thread dùng `pthread_join(...)`."
  },
  {
    "id": 218,
    "originalNum": 218,
    "originalNumber": 218,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Trong lập trình đa luồng?",
    "image": null,
    "options": [
      "Các thread có thể được tạo ra hoặc hủy bỏ, nhưng chương trình chính sẽ vẫn hiện diện để cung cấp các tài nguyên chia sẻ cần thiết cho đến khi ứng dụng kết thúc.",
      "Các thread có thể được tạo ra không thể hủy bỏ.",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 0,
    "explanation": "Trong mô hình lập trình đa luồng, các thread con có thể được tạo mới hoặc hủy bỏ linh hoạt trong quá trình chạy, nhưng tiến trình/chương trình chính phải luôn duy trì tồn tại để giữ các tài nguyên chia sẻ (bộ nhớ, biến toàn cục) cho đến khi ứng dụng kết thúc.",
    "tip": "Mẹo nhớ [A]: Thread có thể tạo/hủy, nhưng chương trình chính luôn giữ tài nguyên chia sẻ."
  },
  {
    "id": 219,
    "originalNum": 219,
    "originalNumber": 219,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\nnrow=0;\nwhile nrow < P\n{\nint oldrow;\nfor oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n{\nint j; int t=0;\nfor j=0;j<N ; j++\nt += A[oldrow * N + j] * B[j];\nC[oldrow] = t;\n}\nnrow++;\n}\nBiến nào chạy từ tiến trình đầu đến tiến trình cuối",
    "image": null,
    "options": [
      "nrow",
      "oldrow",
      "j",
      "t"
    ],
    "correctAnswer": 0,
    "explanation": "Vòng lặp `while (nrow < P)` cho biến `nrow` chạy từ 0 đến P - 1 (với P là tổng số tiến trình/luồng). Do đó `nrow` đại diện cho chỉ số chạy từ tiến trình đầu đến tiến trình cuối.",
    "tip": "Mẹo nhớ [A]: `while nrow < P` -> `nrow` chạy qua các tiến trình từ 0 đến P-1."
  },
  {
    "id": 220,
    "originalNum": 220,
    "originalNumber": 220,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\nnrow=0;\nwhile nrow < P\n{\nint oldrow;\nfor oldrow = nrow*N/P; oldrow < nrow+1 * N/P;\noldrow++\n{\nint j;\nint t=0;\nfor j=0;j<N ; j++\nt += A[oldrow * N + j] * B[j];\nC[oldrow] = t;\n}\nnrow++;\n}\nBiến nào chạy từ phần tử đầu đến phần tử cuối trong mỗi tiến trình",
    "image": null,
    "options": [
      "nrow",
      "oldrow",
      "j",
      "t"
    ],
    "correctAnswer": 1,
    "explanation": "Trong mỗi tiến trình `nrow`, vòng lặp `for (oldrow = nrow*N/P; oldrow < (nrow+1)*N/P; oldrow++)` cho biến `oldrow` duyệt từ chỉ số hàng đầu tiên đến hàng cuối cùng (tức các phần tử kết quả đầu đến cuối) thuộc phạm vi của tiến trình đó.",
    "tip": "Mẹo nhớ [B]: `oldrow` chạy trong đoạn `nrow*N/P` đến `(nrow+1)*N/P` của mỗi tiến trình."
  },
  {
    "id": 221,
    "originalNum": 221,
    "originalNumber": 221,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\nnrow=0;\nwhile nrow < P\n{\nint oldrow;\nfor oldrow = nrow*N/P; oldrow < nrow+1 * N/P;\noldrow++\n{\nint j;\nint t=0;\nfor j=0;j<N ; j++\nt += A[oldrow * N + j] * B[j];\nC[oldrow] = t;\n}\nnrow++;\n}\nĐoạn lệnh trên thực hiện song song hóa như thế nào ?",
    "image": null,
    "options": [
      "Đồng thời từng dòng của ma trận nhân với véc tơ",
      "Đồng thời từng đoạn của dòng ma trận nhân với các tọa độ của véc tơ",
      "Tất cả đều đúng",
      "Tất cả đều sai"
    ],
    "correctAnswer": 1,
    "explanation": "Mỗi tiến trình `nrow` được phân công xử lý một đoạn gồm N/P dòng liên tiếp của ma trận A (từ `nrow*N/P` đến `(nrow+1)*N/P - 1`) để nhân với các tọa độ của vector B. Vì vậy đoạn lệnh song song hóa bằng cách thực hiện đồng thời từng đoạn dòng ma trận nhân với vector.",
    "tip": "Mẹo nhớ [B]: Chia N dòng cho P tiến trình -> đồng thời từng đoạn của dòng ma trận."
  },
  {
    "id": 222,
    "originalNum": 222,
    "originalNumber": 222,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\nnrow=0;\nwhile nrow < P\n{\nint oldrow;\nfor oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n{\nint j; int t=0;\nfor j=0;j<N ; j++\nt += A[oldrow * N + j] * B[j];\nC[oldrow] = t;\n}\nnrow++;\n}\nBiến nào dùng để lưu tọa độ vecto kết quả ?",
    "image": null,
    "options": [
      "Biến t",
      "Biến j",
      "Biến P",
      "Biến nrow"
    ],
    "correctAnswer": 0,
    "explanation": "Biến `t` được khởi tạo bằng 0 trước vòng `for j`, tích lũy tổng tích `A[oldrow * N + j] * B[j]`, rồi gán cho `C[oldrow] = t`. Như vậy `t` dùng để lưu giá trị tọa độ của vector kết quả C tại vị trí `oldrow`.",
    "tip": "Mẹo nhớ [A]: `C[oldrow] = t` -> biến `t` lưu tọa độ vector kết quả."
  },
  {
    "id": 223,
    "originalNum": 223,
    "originalNumber": 223,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Thuật toán sắp xếp theo kiểu đếm, sắp xếp mảng a[N] tăng dần thực hiện thế nào?",
    "image": null,
    "options": [
      "Với mỗi phần tử của mảng A, đếm số phần tử nhỏ hơn nó, sau đó đặt đúng vị trí ở mảng B",
      "Phân làm các đoạn nhỏ sau đó sắp xếp trong từng đoạn",
      "Đổi chỗ 2 phần tử kế cận",
      "Đếm số phần tử sau đó đổi chỗ giữa phần tử đầu và phần tử cuối"
    ],
    "correctAnswer": 2,
    "explanation": "Theo chuẩn lý thuyết thuật toán, sắp xếp đếm (Rank/Counting Sort) sẽ đếm số phần tử nhỏ hơn từng phần tử ở mảng A để đặt vào đúng vị trí trong mảng B (phương án A), còn \"đổi chỗ 2 phần tử kế cận\" là đặc trưng của sắp xếp nổi bọt/chẵn-lẻ. Tuy nhiên, đáp án gốc của ngân hàng đề thi chọn C.",
    "tip": "Mẹo nhớ [C]: Đề gốc chọn C (đổi chỗ 2 phần tử kế cận), lý thuyết chuẩn đếm là A."
  },
  {
    "id": 224,
    "originalNum": 224,
    "originalNumber": 224,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Thuật toán sắp xếp theo kiểu đếm, sắp xếp mảng a[N] tăng dần thực hiện, có n bộ xử lý thực\nhiện song song hóa thế nào?",
    "image": null,
    "options": [
      "Mỗi bộ xử lý được giao một phần tử trong mảng A và tìm số phần tử nhỏ hơn nó và đặt vào mảng B",
      "Mỗi bộ xử lý so sánh với 2 kết quả lân cận và đổi chỗ",
      "Mỗi bộ xử lý làm nhiệm vụ đi tìm các phần tử nhỏ hơn và đổi chỗ",
      "Đếm số phần tử sau đó đổi chỗ giữa phần tử đầu và phần tử cuối"
    ],
    "correctAnswer": 2,
    "explanation": "Theo chuẩn song song hóa sắp xếp đếm (Parallel Rank Sort), mỗi bộ xử lý phụ trách một phần tử của mảng A, đếm số phần tử nhỏ hơn nó rồi đặt vào mảng B (phương án A). Tuy nhiên, ngân hàng đề gốc đánh dấu đáp án là C (\"Mỗi bộ xử lý làm nhiệm vụ đi tìm các phần tử nhỏ hơn và đổi chỗ\").",
    "tip": "Mẹo nhớ [C]: Đề gốc chọn C (tìm phần tử nhỏ hơn và đổi chỗ), chuẩn Rank Sort là A."
  },
  {
    "id": 225,
    "originalNum": 225,
    "originalNumber": 225,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\n1.nrow=0;\n2.while nrow < P\n3.{ int oldrow;\n4.for oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n5.{\n6.int j; int t=0;\n7.for j=0;j<N ; j++\n8.t += A[oldrow * N + j] * B[j];\n9.C[oldrow] = t;\n10.}\n11.nrow++;\n12.}\nMuốn sửa đoạn lệnh trên thành cộng cuối ma trận thì sửa dòng lệnh nào ?",
    "image": null,
    "options": [
      "Dòng 4",
      "Dòng 2",
      "Dòng 8",
      "Dòng 9"
    ],
    "correctAnswer": 2,
    "explanation": "Dòng 8 (`t += A[oldrow * N + j] * B[j];`) là câu lệnh thực hiện công thức tính toán chính trên các phần tử ma trận A và vector B. Do đó muốn chuyển đoạn lệnh sang bài toán cộng ma trận/cộng cuối ma trận thì phải sửa biểu thức tính toán ở dòng 8.",
    "tip": "Mẹo nhớ [C]: Đổi phép tính nhân thành phép cộng -> sửa dòng 8 (`t += ...`)."
  },
  {
    "id": 226,
    "originalNum": 226,
    "originalNumber": 226,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\n1.nrow=0;\n2.while nrow < P\n3.{ int oldrow;\n4.for oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n5.{\n6.int j; int t=0;\n7.for j=0;j<N ; j++\n8.t += A[oldrow * N + j] * B[j];\n9.C[oldrow] = t;\n10.}\n11.nrow++;\n12.}\nMuốn tìm phần tử lớn nhất trên ma trận A thì thêm dòng lệnh ở vị trí nào ?",
    "image": null,
    "options": [
      "Trước dòng 4",
      "Sau dòng 10",
      "Sau dòng 7",
      "Trước dòng 7"
    ],
    "correctAnswer": 2,
    "explanation": "Vòng lặp `for j=0; j<N; j++` ở dòng 7 duyệt qua từng cột `j` của từng hàng `oldrow`, giúp truy cập đủ mọi phần tử `A[oldrow * N + j]` của ma trận A. Vì vậy lệnh kiểm tra tìm Max trên ma trận A phải đặt bên trong vòng lặp `for j`, tức là ngay sau dòng 7.",
    "tip": "Mẹo nhớ [C]: Duyệt hết phần tử ma trận A ở vòng `for j` (dòng 7) -> thêm sau dòng 7."
  },
  {
    "id": 227,
    "originalNum": 227,
    "originalNumber": 227,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\n1.nrow=0;\n2.while nrow < P\n3.{ int oldrow;\n4.for oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n5.{\n6.int j; int t=0;\n7.for j=0;j<N ; j++\n8.t += A[oldrow * N + j] * B[j];\n9.C[oldrow] = t;\n10.}\n11.nrow++;\n12.}\nMuốn tìm phần tử lớn nhất trên ma trận A thì thêm dòng lệnh nào ?",
    "image": null,
    "options": [
      "if Max< A[oldrow * N + j] Max= A[oldrow",
      "if Max> A[oldrow * N + j] Max= A[oldrow * * N + j] N + j]",
      "if Max< A[oldrow, j] Max= A[oldrow,j]",
      "if Max< A[nrow, j] Max= A[nrow,j]"
    ],
    "correctAnswer": 0,
    "explanation": "Ma trận A được lưu dạng mảng một chiều theo hàng nên phần tử tại hàng `oldrow`, cột `j` là `A[oldrow * N + j]`. Để tìm Max, ta so sánh `if (Max < A[oldrow * N + j]) Max = A[oldrow * N + j];` (trong đề gốc phương án A bị ngắt dòng nhầm phần `* N + j]` sang B).",
    "tip": "Mẹo nhớ [A]: Tìm Max trên mảng 1D `A[oldrow * N + j]` dùng dấu `<` (`Max < A[...]`)."
  },
  {
    "id": 228,
    "originalNum": 228,
    "originalNumber": 228,
    "part": "Phần 4: Xung đột đọc/ghi, Lập trình song song (Pthread, OpenMP, MPI) & Thuật toán",
    "question": "Cho đoạn lệnh nhân véc tơ với ma trận cấp N\n1.nrow=0;\n2.while nrow < P\n3.{ int oldrow;\n4.for oldrow = nrow*N/P; oldrow < nrow+1 * N/P; oldrow++\n5.{\n6.int j; int t=0;\n7.for j=0;j<N ; j++\n8.t += A[oldrow * N + j] * B[j];\n9.C[oldrow] = t;\n10.}\n11.nrow++;\n12.}\nMuốn tìm tọa độ lớn nhất của vec tơ kết quả thì thêm 1 dòng lệnh ở vị trí nào ?",
    "image": null,
    "options": [
      "Trước dòng 4",
      "Trước dòng 7",
      "Sau dòng 8",
      "Sau dòng10"
    ],
    "correctAnswer": 2,
    "explanation": "Trong đoạn code, dòng 8 tính tích lũy tọa độ vector kết quả vào biến `t` trước khi gán `C[oldrow] = t` ở dòng 9. Theo đáp án của đề thi, cần chèn câu lệnh kiểm tra/cập nhật tọa độ lớn nhất ngay sau dòng 8 (lưu ý về mặt lập trình tối ưu có thể đặt sau dòng 9 khi đã tính xong hoàn toàn `t`).",
    "tip": "Mẹo nhớ [C]: Tìm tọa độ lớn nhất vector kết quả -> theo đề chọn Sau dòng 8."
  }
];
