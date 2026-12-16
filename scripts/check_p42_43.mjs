import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));
const p42 = dump.find(p => p.pageNum === 42);
const p43 = dump.find(p => p.pageNum === 43);

console.log('Page 42:');
p42.lines.forEach(l => console.log(`  ${l.text}`));
console.log('\nPage 43:');
p43.lines.forEach(l => console.log(`  ${l.text}`));
