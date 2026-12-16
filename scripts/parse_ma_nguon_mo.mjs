import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

// Filter out header and footer lines
function isHeaderFooter(text) {
  const t = text.trim();
  if (/^\d{1,2}\/\d{1,2}\/\d{2,4},\s*\d{1,2}:\d{2}\s*(AM|PM)\s*EduQuiz/i.test(t)) return true;
  if (/^https:\/\/eduquiz\.vn\/de-thi\//i.test(t)) return true;
  return false;
}

// Reconstruct stream of lines with page information
const cleanedLines = [];
let currentPart = 'Phần 1: Tổng quan và Kiến thức cơ bản Mã nguồn mở';

for (const p of dump) {
  for (const l of p.lines) {
    const text = l.text.trim();
    if (!text) continue;
    if (isHeaderFooter(text)) continue;

    // Check Part change
    if (/^mã nguồn mở\s+phần\s+1$/i.test(text) || /^phần\s+1$/i.test(text)) {
      currentPart = 'Phần 1: Tổng quan và Khái niệm Mã nguồn mở';
      continue;
    }
    if (/^mã nguồn mở\s+phần\s+2$/i.test(text) || /^phần\s+2$/i.test(text)) {
      currentPart = 'Phần 2: Giấy phép, Hệ điều hành & Dịch vụ Mã nguồn mở';
      continue;
    }
    if (/^mã nguồn mở\s+phần\s+3$/i.test(text) || /^phần\s+3$/i.test(text)) {
      currentPart = 'Phần 3: Quản trị Web Server, XAMPP, phpMyAdmin & Moodle';
      continue;
    }

    // Check line like "Câu X (Một đáp án)" or "Câu X (Nhiều đáp án)"
    // We can record this or skip it since "Câu X:" gives the question
    if (/^câu\s+\d+\s*\((một|nhiều)\s+đáp\s+án\)/i.test(text)) {
      continue;
    }

    cleanedLines.push({
      page: p.pageNum,
      part: currentPart,
      text
    });
  }
}

console.log(`Total cleaned lines: ${cleanedLines.length}`);

// Now parse questions from cleanedLines
const questions = [];
let currentQ = null;
let currentOption = null;

function finishOption() {
  if (currentOption && currentQ) {
    currentQ.rawOptions.push(currentOption);
    currentOption = null;
  }
}

function finishQuestion() {
  finishOption();
  if (currentQ) {
    questions.push(currentQ);
    currentQ = null;
  }
}

// Option regex: starts with optional asterisk, letter A-Z, then . or : or )
const OPTION_REGEX = /^(\*)?\s*([A-Z])[\.:\)]\s*(.*)$/;
const QUESTION_START_REGEX = /^câu\s+(\d+)\s*[:.]\s*(.*)$/i;

for (let i = 0; i < cleanedLines.length; i++) {
  const line = cleanedLines[i];
  const text = line.text;

  const qMatch = text.match(QUESTION_START_REGEX);
  const optMatch = text.match(OPTION_REGEX);

  if (qMatch) {
    finishQuestion();
    currentQ = {
      qNum: parseInt(qMatch[1]),
      part: line.part,
      page: line.page,
      questionTextParts: [qMatch[2].trim()],
      rawOptions: []
    };
  } else if (optMatch) {
    finishOption();
    const isCorrect = !!optMatch[1];
    const letter = optMatch[2].toUpperCase();
    const optText = optMatch[3].trim();
    currentOption = {
      letter,
      isCorrect,
      textParts: optText ? [optText] : []
    };
  } else {
    // Continuation line
    if (currentOption) {
      currentOption.textParts.push(text);
    } else if (currentQ) {
      currentQ.questionTextParts.push(text);
    }
  }
}
finishQuestion();

console.log(`Parsed total questions: ${questions.length}`);

// Validation
let validCount = 0;
let errors = [];

const parsedQuestions = questions.map((q, idx) => {
  const fullQText = q.questionTextParts.join(' ').replace(/\s+/g, ' ').trim();
  const options = q.rawOptions.map(o => o.textParts.join(' ').replace(/\s+/g, ' ').trim());
  const correctIdx = q.rawOptions.findIndex(o => o.isCorrect);

  // Check image
  let image = null;
  if (/hình\s*0?1/i.test(fullQText) || (q.part.includes('Phần 3') && q.qNum >= 56 && q.qNum <= 63)) {
    image = '/images/ma-nguon-mo/hinh_01.png';
  } else if (/hình\s*0?2/i.test(fullQText) || (q.part.includes('Phần 3') && q.qNum >= 64 && q.qNum <= 72)) {
    image = '/images/ma-nguon-mo/hinh_02.png';
  } else if (/hình\s*0?3/i.test(fullQText) || (q.part.includes('Phần 3') && q.qNum >= 73 && q.qNum <= 78)) {
    image = '/images/ma-nguon-mo/hinh_03.png';
  } else if (/hình\s*0?5/i.test(fullQText) || (q.part.includes('Phần 3') && q.qNum >= 80 && q.qNum <= 93)) {
    image = '/images/ma-nguon-mo/hinh_05.png';
  } else if (/hình\s*0?6/i.test(fullQText) || (q.part.includes('Phần 3') && q.qNum >= 94 && q.qNum <= 100)) {
    image = '/images/ma-nguon-mo/hinh_06.png';
  }

  if (options.length < 2) {
    errors.push(`Q${idx + 1} (${q.part}, Câu ${q.qNum}, page ${q.page}) has only ${options.length} options: ${JSON.stringify(options)}`);
  }
  if (correctIdx === -1) {
    errors.push(`Q${idx + 1} (${q.part}, Câu ${q.qNum}, page ${q.page}) has NO correct answer marked! Options: ${JSON.stringify(q.rawOptions)}`);
  }

  return {
    id: idx + 1,
    originalNum: q.qNum,
    part: q.part,
    page: q.page,
    question: fullQText,
    image,
    options,
    correctAnswer: correctIdx >= 0 ? correctIdx : 0
  };
});

console.log(`Validation Errors (${errors.length}):`);
errors.forEach(e => console.log(' - ' + e));

fs.writeFileSync('scripts/parsed_ma_nguon_mo.json', JSON.stringify(parsedQuestions, null, 2));
console.log('Saved to scripts/parsed_ma_nguon_mo.json');
