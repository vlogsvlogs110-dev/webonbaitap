import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

async function extractPdfText(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  let fullText = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join('') + '\n'; // join with empty string or fix spaces
  }
  return fullText;
}

// Notice in PDF: characters were split like "d ữ li ệ u".
// If we join them or clean spacing, let's see.
// Let's test a cleaner PDF extraction:
async function extractPdfClean(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  let fullText = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // Many PDF font glyphs have individual spaces or placements
    let lastX = null, lastY = null;
    let pageStr = '';
    for (const item of content.items) {
      if (item.str === undefined) continue;
      pageStr += item.str;
    }
    fullText += pageStr + '\n';
  }
  return fullText;
}

const docText = fs.readFileSync('C:\\Users\\Trung\\Downloads\\extracted_CauhoiOODB.txt', 'utf8');

async function testClean() {
  const t = await extractPdfClean('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');
  console.log('PDF Cleaned text length:', t.length);
  console.log(t.substring(0, 1000));
}

testClean().catch(console.error);
