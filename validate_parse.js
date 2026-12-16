import fs from 'fs';

// 1. Read explanations
const expText = fs.readFileSync('src/data/raw_cplusplus_explanations.txt', 'utf8');
const expMap = {};
const partMap = {};

let currentPart = 'Phần 1: Cơ bản về C++, Lớp & Đối tượng, Con trỏ';
for (const line of expText.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  if (trimmed.startsWith('Phần 1:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '');
  else if (trimmed.startsWith('Phần 2:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '');
  else if (trimmed.startsWith('Phần 3:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '');
  else if (trimmed.startsWith('Phần 4:')) currentPart = trimmed.replace(/\s*\(Câu.*$/, '');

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

// 2. Read questions from cleaned lines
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

console.log('Total raw questions:', rawQuestions.length);

const parsedQuestions = [];
const issues = [];

for (const q of rawQuestions) {
  let qLines = [];
  let options = [];
  let correctAnswer = -1;
  let inOptions = false;
  let currentOpt = null;

  for (let line of q.lines) {
    // Ignore stray section headers like "Phần 1", "Phần 2"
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
      // Continuation of current option
      if (currentOpt) {
        currentOpt.text += ' ' + line.trim();
      }
    } else {
      qLines.push(line);
    }
  }
  if (currentOpt) options.push(currentOpt);

  // If correctAnswer wasn't found from asterisk, check explanation
  const expInfo = expMap[q.id];
  if (correctAnswer === -1 && expInfo && expInfo.letter) {
    correctAnswer = expInfo.letter.charCodeAt(0) - 'a'.charCodeAt(0);
  }

  // Format question text
  let qText = qLines.join('\n').trim();
  // Strip leading "Câu X: " if present
  qText = qText.replace(new RegExp(`^Câu\\s+${q.id}\\s*:\\s*`, 'i'), '');

  // Validation checks
  if (options.length < 2) {
    issues.push(`Câu ${q.id}: only ${options.length} options!`);
  }
  if (correctAnswer < 0 || correctAnswer >= options.length) {
    issues.push(`Câu ${q.id}: invalid correctAnswer ${correctAnswer} (options: ${options.length})`);
  }

  parsedQuestions.push({
    id: q.id,
    part: expInfo ? expInfo.part : 'Phần 1',
    question: qText,
    options: options.map(o => o.text),
    correctAnswer: correctAnswer,
    explanation: expInfo ? expInfo.explanation : '',
    userAnswerLetter: expInfo ? expInfo.letter : ''
  });
}

console.log('Issues found:', issues.length);
if (issues.length > 0) {
  console.log('Issues:', issues.slice(0, 10));
}
fs.writeFileSync('parsed_test_result.json', JSON.stringify({ issues, count: parsedQuestions.length, sample: parsedQuestions.slice(0, 3) }, null, 2));
