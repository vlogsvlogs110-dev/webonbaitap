import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

for (const p of dump) {
  for (const l of p.lines) {
    if (l.text.toLowerCase().includes('hình')) {
      console.log(`Page ${p.pageNum}: ${l.text}`);
    }
  }
}
