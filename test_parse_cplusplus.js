import fs from 'fs';

const rawLines = fs.readFileSync('extracted_lines.txt', 'utf8').split(/\r?\n/);

// Filter out page numbers, headers, footers
const cleanedLines = [];
for (let line of rawLines) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  if (/^=== PAGE \d+ ===$/.test(trimmed)) continue;
  if (/^Lập trình C\+\+ nâng cao HUBT/.test(trimmed)) continue;
  if (/EduQuiz - Lập trình C\+\+/.test(trimmed)) continue;
  if (/https:\/\/eduquiz\.vn\/quiz\//.test(trimmed)) continue;
  if (/^EduQuiz - Nền tảng/.test(trimmed)) continue;
  cleanedLines.push(trimmed);
}

fs.writeFileSync('cleaned_cplusplus_lines.txt', cleanedLines.join('\n'), 'utf8');
console.log('Cleaned lines count:', cleanedLines.length);

// Let's find all occurrences of "Câu X (Một đáp án)" or "Câu X (Nhiều đáp án)"
const questions = [];
let currentQ = null;

const qHeaderRegex = /^Câu\s+(\d+)\s*\((Một|Nhiều)\s+đáp\s+án\)$/i;
const optionRegex = /^(\*)?([a-eA-E])\.\s*(.*)$/;

for (let i = 0; i < cleanedLines.length; i++) {
  const line = cleanedLines[i];
  const m = line.match(qHeaderRegex);
  if (m) {
    if (currentQ) questions.push(currentQ);
    currentQ = {
      rawId: parseInt(m[1]),
      lines: []
    };
  } else if (currentQ) {
    currentQ.lines.push(line);
  }
}
if (currentQ) questions.push(currentQ);

console.log('Total questions found by header:', questions.length);

// Check if any id is missing from 1 to 229
const foundIds = new Set(questions.map(q => q.rawId));
const missing = [];
for (let id = 1; id <= 229; id++) {
  if (!foundIds.has(id)) missing.push(id);
}
console.log('Missing IDs:', missing);
fs.writeFileSync('parse_summary.json', JSON.stringify({ total: questions.length, missing }, null, 2));
