import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

// Check for section headings or duplicate question numbers
const headers = [];
for (const p of dump) {
  for (const l of p.lines) {
    if (l.text.toLowerCase().includes('phần') || l.text.toLowerCase().includes('đáp án') || l.text.match(/^câu\s+\d+/i)) {
      headers.push({ page: p.pageNum, text: l.text, y: l.y });
    }
  }
}

// Check counts of each question number
const qMap = {};
for (const h of headers) {
  const m = h.text.match(/^câu\s+(\d+)\s*[:.]/i);
  if (m) {
    const qNum = parseInt(m[1]);
    if (!qMap[qNum]) qMap[qNum] = [];
    qMap[qNum].push(h);
  }
}

const duplicates = Object.entries(qMap).filter(([num, list]) => list.length > 1);
console.log('Duplicated question numbers count:', duplicates.length);
console.log('Sample duplicates:');
for (const [num, list] of duplicates.slice(0, 10)) {
  console.log(`Câu ${num} appears ${list.length} times:`, list.map(x => `p${x.page}: ${x.text.substring(0, 50)}`));
}

// Check "Phần" occurrences
const phanHeaders = headers.filter(h => h.text.toLowerCase().includes('phần'));
console.log('\nPhần occurrences:');
phanHeaders.forEach(p => console.log(`p${p.page}: ${p.text}`));
