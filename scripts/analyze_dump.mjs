import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

console.log('Total pages in dump:', dump.length);

// Let's inspect question headers across pages
const questionStarts = [];
const allLines = [];

for (const p of dump) {
  for (const l of p.lines) {
    allLines.push({ page: p.pageNum, ...l });
    const match = l.text.match(/^Câu\s+(\d+)\s*[:.]/i);
    if (match) {
      questionStarts.push({ page: p.pageNum, qNum: parseInt(match[1]), text: l.text, y: l.y });
    }
  }
}

console.log('Total question headers found with "Câu X:":', questionStarts.length);
if (questionStarts.length > 0) {
  console.log('First 5 questions:', questionStarts.slice(0, 5));
  console.log('Last 5 questions:', questionStarts.slice(-5));
  
  // Check for any missing question numbers
  const qNums = questionStarts.map(q => q.qNum);
  const minNum = Math.min(...qNums);
  const maxNum = Math.max(...qNums);
  console.log(`Min question num: ${minNum}, Max question num: ${maxNum}`);
  
  const missing = [];
  for (let i = minNum; i <= maxNum; i++) {
    if (!qNums.includes(i)) missing.push(i);
  }
  console.log('Missing question numbers:', missing);
}

// Let's also check images found
let totalImages = 0;
const pagesWithImgs = [];
for (const p of dump) {
  if (p.images.length > 0) {
    totalImages += p.images.length;
    pagesWithImgs.push({ page: p.pageNum, count: p.images.length, images: p.images });
  }
}
console.log(`Total images found: ${totalImages} across ${pagesWithImgs.length} pages.`);
console.log('Pages with images sample:', pagesWithImgs.slice(0, 5));
