import fs from 'fs';

const imgs = JSON.parse(fs.readFileSync('scripts/csdl_images_exported.json', 'utf8'));
const questions = JSON.parse(fs.readFileSync('scripts/parsed_questions_initial.json', 'utf8'));

// Group by hash
let groups = {};
for (const img of imgs) {
  if (!groups[img.hash]) {
    groups[img.hash] = {
      hash: img.hash,
      width: img.width,
      height: img.height,
      sampleFile: img.filename,
      items: []
    };
  }
  groups[img.hash].items.push(img);
}

const list = Object.values(groups);

for (let i = 0; i < list.length; i++) {
  const g = list[i];
  const pages = g.items.map(x => x.page);
  // Find all questions on these pages
  const qs = questions.filter(q => pages.some(p => q.startPage <= p && q.endPage >= p));
  console.log(`\n======================================================`);
  console.log(`GROUP ${i + 1}: ${g.sampleFile} (${g.width}x${g.height}) - Pages: [${pages.join(', ')}]`);
  console.log(`Questions on these pages: [${qs.map(q => q.num).join(', ')}]`);
  for (const q of qs) {
    const txt = q.textParts.join(' ').replace(/\s+/g, ' ');
    console.log(`  - Q${q.num}: "${txt.substring(0, 100)}"`);
  }
}
