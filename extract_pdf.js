import fs from 'fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

async function extract() {
  const pdfPath = 'C:\\Users\\Trung\\Downloads\\Lập trình C++ nâng cao HUBT (2TC) - Full 2026.pdf';
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await getDocument({ data }).promise;

  let fullPages = [];

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    
    // Group items by vertical position Y
    let lines = [];
    let currentY = null;
    let currentLine = '';

    for (const item of content.items) {
      const y = Math.round(item.transform[5]);
      if (currentY === null || Math.abs(y - currentY) > 3) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
        }
        currentY = y;
        currentLine = item.str;
      } else {
        currentLine += item.str;
      }
    }
    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }

    fullPages.push(`=== PAGE ${i} ===\n` + lines.join('\n'));
  }

  const result = fullPages.join('\n\n');
  fs.writeFileSync('extracted_lines.txt', result, 'utf8');
  console.log('Done! Wrote extracted_lines.txt with length', result.length);
}

extract();
