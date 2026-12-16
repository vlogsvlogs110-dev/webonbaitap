import fs from 'fs';

const text = fs.readFileSync('C:\\Users\\Trung\\Downloads\\extracted_CauhoiOODB.txt', 'utf8');

// Parse questions using regex
const regex = /Câu\s+(\d+)[:\.]/gi;
const matches = [];
let m;
while ((m = regex.exec(text)) !== null) {
  matches.push({ qNum: parseInt(m[1]), index: m.index, matchText: m[0] });
}

console.log('Total question markers matched:', matches.length);

// Check if any numbers are skipped or duplicated
const seen = new Set();
const duplicates = [];
const missing = [];

for (const item of matches) {
  if (seen.has(item.qNum)) {
    duplicates.push(item.qNum);
  }
  seen.add(item.qNum);
}

for (let i = 1; i <= 230; i++) {
  if (!seen.has(i)) {
    missing.push(i);
  }
}

console.log('Missing question numbers:', missing);
console.log('Duplicate question numbers:', duplicates);

// Sample questions 1, 50, 100, 150, 200, 230
for (const target of [1, 10, 46, 47, 100, 161, 162, 200, 230]) {
  const item = matches.find(x => x.qNum === target);
  if (item) {
    const nextItem = matches.find(x => x.index > item.index);
    const endIndex = nextItem ? nextItem.index : item.index + 500;
    console.log(`\n================= CÂU ${target} =================`);
    console.log(text.substring(item.index, Math.min(endIndex, item.index + 500)).trim());
  }
}
