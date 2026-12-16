import fs from 'fs';

const dump = JSON.parse(fs.readFileSync('scripts/pdf_dump.json', 'utf8'));

// For each page with images, print the questions on that page and the image Y coordinates
for (const p of dump) {
  if (p.images.length > 0) {
    console.log(`\n=== PAGE ${p.pageNum} (Images: ${p.images.length}) ===`);
    console.log('Images:', p.images.map(img => `name: ${img.name}, x: ${img.x}, y: ${img.y}, w: ${img.w}, h: ${img.h}`));
    console.log('Lines on this page:');
    p.lines.forEach(l => {
      if (l.text.startsWith('Câu') || l.text.startsWith('*') || l.text.startsWith('A.') || l.text.startsWith('B.') || l.text.startsWith('C.') || l.text.startsWith('D.') || l.text.toLowerCase().includes('hình')) {
        console.log(`  [y=${l.y}] ${l.text}`);
      }
    });
  }
}
