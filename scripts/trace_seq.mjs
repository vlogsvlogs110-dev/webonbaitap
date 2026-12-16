import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

// Track all "Câu X" lines
const questions = [];
for (const p of dump) {
  for (const l of p.lines) {
    const m = l.text.match(/^câu\s+(\d+)\s*[:.]/i);
    if (m) {
      questions.push({ page: p.pageNum, num: parseInt(m[1]), text: l.text });
    }
  }
}

console.log(`Found ${questions.length} questions.`);
// Print sequence
let prevNum = 0;
let prevPage = 1;
for (const q of questions) {
  if (q.num <= prevNum || q.num - prevNum > 1) {
    console.log(`Jump/Reset at Page ${q.page}: prev was ${prevNum} (p${prevPage}), now is ${q.num} -> "${q.text.substring(0, 60)}"`);
  }
  prevNum = q.num;
  prevPage = q.page;
}
