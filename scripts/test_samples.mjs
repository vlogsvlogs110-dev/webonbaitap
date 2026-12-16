import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

async function extractPdfClean(pdfPath) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  let fullText = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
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

async function testSampleQuestions() {
  const pdfText = await extractPdfClean('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  // Let's test 10 random questions across the entire document
  const testNums = [2, 15, 30, 55, 75, 110, 140, 175, 205, 225];

  console.log('Comparing 10 sample questions:\n');
  for (const n of testNums) {
    // Find in doc
    const dRegex = new RegExp(`Câu\\s+${n}[:\\.\\s]([\\s\\S]*?)(?=Câu\\s+\\d+[:\\.\\s]|$)`, 'i');
    const dm = dRegex.exec(docText);

    // Find in pdf
    const pRegex = new RegExp(`Câu\\s+${n}:([\\s\\S]*?)(?=Câu\\s+\\d+\\s*\\(|$)`, 'i');
    const pm = pRegex.exec(pdfText);

    console.log(`=================== CÂU ${n} ===================`);
    console.log('--- DOC ---');
    console.log(dm ? dm[1].replace(/Khoa CNTT.*?PAGE \d+/g, '').replace(/\s+/g, ' ').trim().substring(0, 150) : 'NOT FOUND');
    console.log('--- PDF ---');
    console.log(pm ? pm[1].replace(/10\/8\/26.*?EduQuiz.*?\n?/g, '').replace(/\s+/g, ' ').trim().substring(0, 150) : 'NOT FOUND');
  }
}

testSampleQuestions().catch(console.error);
