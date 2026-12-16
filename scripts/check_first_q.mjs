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
    fullText += strings.join(' ') + '\n';
  }
  return fullText;
}

const docText = fs.readFileSync('C:\\Users\\Trung\\Downloads\\extracted_CauhoiOODB.txt', 'utf8');

async function checkFirstQuestions() {
  const pdfText = await extractPdfText('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  console.log('--- PDF Questions 1 to 6 ---');
  for (let q = 1; q <= 6; q++) {
    const regex = new RegExp(`Câu\\s+${q}[:\\.]?\\s*(?:\\([^)]+\\))?([\\s\\S]*?)(?=Câu\\s+\\d+[:\\.]|$)`, 'i');
    const m = regex.exec(pdfText);
    if (m) {
      console.log(`\n[PDF Câu ${q}]:`);
      console.log(m[1].replace(/\s+/g, ' ').trim().substring(0, 180));
    }
  }

  console.log('\n--- DOC Questions 1 to 6 ---');
  for (let q = 1; q <= 6; q++) {
    const regex = new RegExp(`Câu\\s+${q}[:\\.\\s]([\\s\\S]*?)(?=Câu\\s+\\d+[:\\.\\s]|$)`, 'i');
    const m = regex.exec(docText);
    if (m) {
      console.log(`\n[DOC Câu ${q}]:`);
      console.log(m[1].replace(/\s+/g, ' ').trim().substring(0, 180));
    }
  }
}

checkFirstQuestions().catch(console.error);
