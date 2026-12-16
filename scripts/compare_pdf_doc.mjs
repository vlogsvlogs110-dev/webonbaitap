import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

// 1. Read PDF text
async function extractPdfText(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  let fullText = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join(' ') + '\n';
  }
  return fullText;
}

// 2. Read DOC text (from our already extracted text or directly)
const docText = fs.readFileSync('C:\\Users\\Trung\\Downloads\\extracted_CauhoiOODB.txt', 'utf8');

async function main() {
  const pdfText = await extractPdfText('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');
  
  // Find questions in PDF
  const regex = /Câu\s+(\d+)[:\.]/gi;
  const pdfQuestions = [];
  let m;
  while ((m = regex.exec(pdfText)) !== null) {
    pdfQuestions.push({ qNum: parseInt(m[1]), index: m.index });
  }

  // Find questions in DOC
  const docQuestions = [];
  while ((m = regex.exec(docText)) !== null) {
    docQuestions.push({ qNum: parseInt(m[1]), index: m.index });
  }

  const pdfUnique = Array.from(new Set(pdfQuestions.map(x => x.qNum))).sort((a, b) => a - b);
  const docUnique = Array.from(new Set(docQuestions.map(x => x.qNum))).sort((a, b) => a - b);

  console.log(`PDF: ${pdfUnique.length} unique questions (Min: ${pdfUnique[0]}, Max: ${pdfUnique[pdfUnique.length - 1]})`);
  console.log(`DOC: ${docUnique.length} unique questions (Min: ${docUnique[0]}, Max: ${docUnique[docUnique.length - 1]})`);

  const inPdfOnly = pdfUnique.filter(x => !docUnique.includes(x));
  const inDocOnly = docUnique.filter(x => !pdfUnique.includes(x));

  console.log('In PDF only:', inPdfOnly);
  console.log('In DOC only:', inDocOnly);

  // Compare some question texts
  console.log('\n--- Sample Comparisons ---');
  for (const qNum of [1, 5, 46, 50, 100, 150, 200, 220, 230]) {
    const pIdx = pdfQuestions.find(x => x.qNum === qNum)?.index;
    const dIdx = docQuestions.find(x => x.qNum === qNum)?.index;

    const pSnippet = pIdx !== undefined ? pdfText.substring(pIdx, pIdx + 150).replace(/\s+/g, ' ') : 'N/A';
    const dSnippet = dIdx !== undefined ? docText.substring(dIdx, dIdx + 150).replace(/\s+/g, ' ') : 'N/A';

    console.log(`\n[Câu ${qNum}]`);
    console.log(`  PDF: ${pSnippet}`);
    console.log(`  DOC: ${dSnippet}`);
  }
}

main().catch(console.error);
