import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

// Find lines that mark parts or exams
for (const p of dump) {
  for (const l of p.lines) {
    if (/^mã nguồn mở\s+phần/i.test(l.text) || /^phần\s+\d+/i.test(l.text)) {
      console.log(`Page ${p.pageNum} Header: "${l.text}"`);
    }
  }
}
