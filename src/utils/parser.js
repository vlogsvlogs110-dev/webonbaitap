/**
 * Bộ xử lý và phân tích (Parser) ngân hàng câu hỏi trắc nghiệm
 * Hỗ trợ định dạng:
 * Câu xxx: [Nội dung câu hỏi]
 * A. [Đáp án A]
 * B. [Đáp án B]
 * *C. [Đáp án đúng C]
 * D. [Đáp án D]
 */

export function parseQuestionsText(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { success: false, questions: [], errors: ['Nội dung rỗng hoặc không hợp lệ'] };
  }

  const lines = rawText.split(/\r?\n/);
  const questions = [];
  const errors = [];

  let currentQuestion = null;
  let currentOptions = [];
  let currentCorrectAnswer = -1;
  let lineNum = 0;

  function finalizeCurrentQuestion() {
    if (!currentQuestion) return;

    if (currentOptions.length < 2) {
      errors.push(`Câu ${currentQuestion.id || 'không rõ'}: Phải có ít nhất 2 đáp án (tìm thấy ${currentOptions.length}).`);
      return;
    }

    if (currentCorrectAnswer === -1) {
      errors.push(`Câu ${currentQuestion.id || 'không rõ'}: Chưa có đáp án đúng (thiếu dấu '*' trước đáp án đúng).`);
      return;
    }

    questions.push({
      id: currentQuestion.id,
      question: currentQuestion.text.trim(),
      options: currentOptions,
      correctAnswer: currentCorrectAnswer,
      explanation: currentQuestion.explanation || ''
    });
  }

  for (let i = 0; i < lines.length; i++) {
    lineNum = i + 1;
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) continue;

    // Phát hiện bắt đầu câu hỏi mới: "Câu 188: ...", "Câu 188.", "Câu 188 - ..."
    const questionMatch = trimmed.match(/^Câu\s*(\d+)[\s*:\.\-]\s*(.*)$/i);
    if (questionMatch) {
      finalizeCurrentQuestion();

      const qId = parseInt(questionMatch[1], 10);
      const qText = questionMatch[2] ? questionMatch[2].trim() : '';

      currentQuestion = {
        id: qId,
        text: qText,
        explanation: ''
      };
      currentOptions = [];
      currentCorrectAnswer = -1;
      continue;
    }

    // Phát hiện đáp án: A. B. C. D. hoặc *A. *B. *C. *D. hoặc A* B*
    // Cho phép các biến thể như "*C.", "* C.", "C.", "c."
    const optionMatch = trimmed.match(/^(\*?)\s*([A-Da-d])\s*[\.\:\)]\s*(.*)$/);
    if (optionMatch && currentQuestion) {
      const isStar = optionMatch[1] === '*' || trimmed.includes('*');
      const letter = optionMatch[2].toUpperCase();
      let text = optionMatch[3].trim();

      // Nếu dấu sao nằm ở cuối hoặc sau chữ cái: A.* hoặc *A.
      if (text.startsWith('*')) {
        text = text.substring(1).trim();
      }

      const optionIndex = currentOptions.length;
      if (isStar) {
        currentCorrectAnswer = optionIndex;
      }

      currentOptions.push(text);
      continue;
    }

    // Phát hiện phần giải thích: "Giải thích: ..."
    if (currentQuestion && trimmed.toLowerCase().startsWith('giải thích:')) {
      currentQuestion.explanation = trimmed.substring(11).trim();
      continue;
    }

    // Nếu không khớp option hay question header mà đang có câu hỏi: có thể là dòng nối dài
    if (currentQuestion) {
      if (currentOptions.length === 0) {
        // Nối thêm vào nội dung câu hỏi
        currentQuestion.text += (currentQuestion.text ? ' ' : '') + trimmed;
      } else {
        // Nối thêm vào đáp án cuối cùng
        const lastIdx = currentOptions.length - 1;
        currentOptions[lastIdx] += ' ' + trimmed;
      }
    }
  }

  // Kết thúc file, lưu câu cuối cùng
  finalizeCurrentQuestion();

  return {
    success: questions.length > 0,
    questions,
    errors,
    totalParsed: questions.length
  };
}

/**
 * Xuất danh sách câu hỏi ra định dạng file .txt chuẩn
 */
export function exportQuestionsToText(questions) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  return questions.map(q => {
    let out = `Câu ${q.id}: ${q.question}\n`;
    q.options.forEach((opt, idx) => {
      const isCorrect = idx === q.correctAnswer;
      const prefix = isCorrect ? `*${letters[idx]}. ` : `${letters[idx]}. `;
      out += `${prefix}${opt}\n`;
    });
    if (q.explanation) {
      out += `Giải thích: ${q.explanation}\n`;
    }
    return out;
  }).join('\n');
}

/**
 * Tải file về máy tính người dùng
 */
export function downloadFile(content, filename, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
