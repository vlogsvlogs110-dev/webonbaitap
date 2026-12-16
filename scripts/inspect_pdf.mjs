import fs from 'fs';
import path from 'path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function inspect() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  console.log('Total pages:', doc.numPages);

  // Read first 5 pages text
  for (let i = 1; i <= Math.min(5, doc.numPages); i++) {
    const page = await doc.getPage(i);
    const textContent = await page.getTextContent();
    const text = textContent.items.map(item => item.str).join(' ');
    console.log(`--- PAGE ${i} ---`);
    console.log(text.substring(0, 300));
  }
}

inspect().catch(err => {
  console.error(err);
});
