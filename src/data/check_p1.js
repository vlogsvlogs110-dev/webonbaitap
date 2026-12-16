import fs from 'fs';
const raw = fs.readFileSync('src/data/raw_questions.txt', 'utf8');

const p2Index = raw.indexOf('PHẦN 2');
console.log('--- AROUND PHẦN 2 ---');
console.log(raw.substring(p2Index - 300, p2Index + 200));

const p3Index = raw.indexOf('PHẦN 3');
console.log('--- AROUND PHẦN 3 ---');
console.log(raw.substring(p3Index - 300, p3Index + 200));
