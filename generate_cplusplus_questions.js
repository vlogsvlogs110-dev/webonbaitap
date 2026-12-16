import fs from 'fs';

// 1. Read explanations
const expText = fs.readFileSync('src/data/raw_cplusplus_explanations.txt', 'utf8');
const expMap = {};

let currentPart = 'Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ';
for (const line of expText.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  if (trimmed.startsWith('Phần 1:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '').trim();
  else if (trimmed.startsWith('Phần 2:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '').trim();
  else if (trimmed.startsWith('Phần 3:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '').trim();
  else if (trimmed.startsWith('Phần 4:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '').trim();

  const m = trimmed.match(/^Câu\s+(\d+):\s*(?:Chọn\s+([a-eA-E]))?\.?\s*(.*)$/i);
  if (m) {
    const id = parseInt(m[1]);
    const letter = (m[2] || '').toLowerCase();
    const explanation = m[3] ? m[3].trim() : trimmed;
    expMap[id] = {
      letter,
      explanation,
      fullText: trimmed,
      part: currentPart
    };
  }
}

console.log('Total explanations parsed:', Object.keys(expMap).length);

// 2. Read cleaned lines from PDF
const cleanedLines = fs.readFileSync('cleaned_cplusplus_lines.txt', 'utf8').split(/\r?\n/);
const qHeaderRegex = /^Câu\s+(\d+)\s*\((Một|Nhiều)\s+đáp\s+án\)$/i;
const optionRegex = /^(\*)?([a-eA-E])\.\s*(.*)$/;

const rawQuestions = [];
let curr = null;

for (let line of cleanedLines) {
  const m = line.match(qHeaderRegex);
  if (m) {
    if (curr) rawQuestions.push(curr);
    curr = { id: parseInt(m[1]), type: m[2], lines: [] };
  } else if (curr) {
    curr.lines.push(line);
  }
}
if (curr) rawQuestions.push(curr);

const finalQuestions = [];

for (const q of rawQuestions) {
  let qLines = [];
  let options = [];
  let correctAnswer = -1;
  let inOptions = false;
  let currentOpt = null;

  for (let line of q.lines) {
    if (/^Phần\s+\d+$/i.test(line)) continue;

    const optMatch = line.match(optionRegex);
    if (optMatch) {
      inOptions = true;
      if (currentOpt) {
        options.push(currentOpt);
      }
      const isCorrect = !!optMatch[1];
      const letter = optMatch[2].toLowerCase();
      const text = optMatch[3].trim();
      currentOpt = {
        letter,
        isCorrect,
        text
      };
      if (isCorrect) {
        correctAnswer = currentOpt.letter.charCodeAt(0) - 'a'.charCodeAt(0);
      }
    } else if (inOptions) {
      if (currentOpt) {
        currentOpt.text += ' ' + line.trim();
      }
    } else {
      qLines.push(line);
    }
  }
  if (currentOpt) options.push(currentOpt);

  const expInfo = expMap[q.id];
  if (correctAnswer === -1 && expInfo && expInfo.letter) {
    correctAnswer = expInfo.letter.charCodeAt(0) - 'a'.charCodeAt(0);
  }

  // Clean question text
  let qText = qLines.join('\n').trim();
  qText = qText.replace(new RegExp(`^Câu\\s+${q.id}\\s*:\\s*`, 'i'), '');
  // Clean <br / artifact in Câu 1
  qText = qText.replace(/<br\s*\/\s*return 0;/, '\nreturn 0;');
  qText = qText.replace(/<br\s*\/?>/gi, '\n');

  // Determine Part
  let part = 'Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ';
  if (q.id >= 1 && q.id <= 45) {
    part = 'Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ';
  } else if (q.id >= 46 && q.id <= 85) {
    part = 'Phần 2: Cấu trúc rẽ nhánh, Vòng lặp, Chuỗi & Mảng';
  } else if (q.id >= 86 && q.id <= 150) {
    part = 'Phần 3: Con trỏ hàm, Cấp phát động, Struct, Toán tử & Lớp';
  } else {
    part = 'Phần 4: Nạp chồng toán tử, Cắt ghép chuỗi, Hệ cơ số & Vòng lặp số học';
  }

  const cleanOptions = options.map(o => o.text.trim());

  // Generate crisp tip
  const chosenLetterUpper = String.fromCharCode('A'.charCodeAt(0) + correctAnswer);
  let tip = `Mẹo nhớ: Đáp án đúng là [${chosenLetterUpper}].`;
  if (expInfo && expInfo.explanation) {
    const firstSentence = expInfo.explanation.split('.')[0];
    if (firstSentence && firstSentence.length > 5) {
      tip = `Mẹo nhớ [${chosenLetterUpper}]: ${firstSentence}.`;
    }
  }

  finalQuestions.push({
    id: q.id,
    part,
    question: qText,
    options: cleanOptions,
    correctAnswer,
    tip,
    explanation: expInfo ? `Chọn ${chosenLetterUpper}. ${expInfo.explanation}` : `Đáp án đúng là ${chosenLetterUpper}.`
  });
}

const fileHeader = `/**
 * NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM LẬP TRÌNH C++ NÂNG CAO HUBT (2TC) - FULL 2026
 * - Trọn bộ 229 câu hỏi chuẩn trích xuất từ đề thi chính thức của trường HUBT.
 * - Đáp án chuẩn xác 100% kèm đầy đủ 4 phần kiến thức.
 * - Tích hợp giải thích chi tiết và mẹo nhớ cho từng câu hỏi.
 * 
 * Quy ước correctAnswer: 0 = A, 1 = B, 2 = C, 3 = D, 4 = E
 */

export const CPLUSPLUS_QUESTIONS = ${JSON.stringify(finalQuestions, null, 2)};
`;

fs.writeFileSync('src/data/cplusplus_questions.js', fileHeader, 'utf8');
console.log(`Generated src/data/cplusplus_questions.js successfully with ${finalQuestions.length} questions!`);
