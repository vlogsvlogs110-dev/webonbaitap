import fs from 'fs';

const pages = JSON.parse(fs.readFileSync('csdl_extracted_pages_clean.json', 'utf8'));
const imgsExported = JSON.parse(fs.readFileSync('scripts/csdl_images_exported.json', 'utf8'));

// Build questions list
let questions = [];
let curQ = null;
let curOpt = null;

// Option regex: starts with optional asterisk, letter A-Z, then . or : or )
const OPTION_REGEX = /^(\*)?\s*([A-Z])[\.:\)]\s*(.*)$/;
const QUESTION_START_REGEX = /^câu\s+(\d+)\s*[:.]\s*(.*)$/i;

for (let pIdx = 0; pIdx < pages.length; pIdx++) {
  const p = pages[pIdx];
  const pageNum = p.page;
  
  for (let lIdx = 0; lIdx < p.lines.length; lIdx++) {
    const lineObj = p.lines[lIdx];
    const text = lineObj.text.trim();
    if (!text) continue;

    // Skip EduQuiz header & footer
    if (/^\d{1,2}\/\d{1,2}\/\d{2,4},\s*\d{1,2}:\d{2}\s*(AM|PM)\s*EduQuiz/i.test(text)) continue;
    if (/^https:\/\/eduquiz\.vn\/de-thi\//i.test(text)) continue;
    if (/^câu\s+\d+\s*\((một|nhiều)\s+đáp\s+án\)/i.test(text)) continue;
    if (/^cơ sở dữ liệu hướng đối tượng/i.test(text)) continue;
    if (/^phần\s+\d+/i.test(text)) continue;

    const qMatch = text.match(QUESTION_START_REGEX);
    const optMatch = text.match(OPTION_REGEX);

    if (qMatch) {
      if (curOpt && curQ) {
        curQ.options.push(curOpt);
        curOpt = null;
      }
      if (curQ) {
        questions.push(curQ);
      }
      curQ = {
        num: parseInt(qMatch[1]),
        startPage: pageNum,
        startY: lineObj.y,
        textParts: [qMatch[2].trim()],
        options: [],
        endPage: pageNum
      };
    } else if (optMatch) {
      if (curOpt && curQ) {
        curQ.options.push(curOpt);
        curOpt = null;
      }
      if (curQ) {
        curQ.endPage = pageNum;
        curOpt = {
          letter: optMatch[2].toUpperCase(),
          isCorrect: !!optMatch[1],
          textParts: [optMatch[3].trim()],
          y: lineObj.y,
          page: pageNum
        };
      }
    } else {
      if (curOpt) {
        curOpt.textParts.push(text);
        if (curQ) curQ.endPage = pageNum;
      } else if (curQ) {
        curQ.textParts.push(text);
        curQ.endPage = pageNum;
      }
    }
  }
}

if (curOpt && curQ) {
  curQ.options.push(curOpt);
}
if (curQ) {
  questions.push(curQ);
}

console.log('Total parsed questions:', questions.length);

fs.writeFileSync('scripts/parsed_questions_initial.json', JSON.stringify(questions, null, 2));

// Check each question options count and correct answer
let noCorrect = [];
let multiCorrect = [];
for (const q of questions) {
  const correct = q.options.filter(o => o.isCorrect);
  if (correct.length === 0) noCorrect.push(q.num);
  if (correct.length > 1) multiCorrect.push(q.num);
}
console.log('Questions without marked correct answer:', noCorrect);
console.log('Questions with multiple marked correct answers:', multiCorrect);
