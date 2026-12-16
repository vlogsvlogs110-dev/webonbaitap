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

async function compareDetail() {
  const pdfText = await extractPdfText('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  // Parse questions from PDF
  // Pattern: Câu <num> (Một đáp án|Nhiều đáp án)? ...
  const pdfRegex = /Câu\s+(\d+)[:\.\s]/gi;
  const pdfMatches = [];
  let m;
  while ((m = pdfRegex.exec(pdfText)) !== null) {
    pdfMatches.push({ qNum: parseInt(m[1]), index: m.index });
  }

  // Parse questions from DOC
  const docRegex = /Câu\s+(\d+)[:\.]/gi;
  const docMatches = [];
  while ((m = docRegex.exec(docText)) !== null) {
    docMatches.push({ qNum: parseInt(m[1]), index: m.index });
  }

  console.log(`Found ${pdfMatches.length} markers in PDF, ${docMatches.length} markers in DOC`);

  // Let's examine questions 75-80, 83-88, 119-124, 219-224 in DOC to see why 78, 85, 121, 221 were not matched
  for (const q of [77, 78, 79, 84, 85, 86, 120, 121, 122, 220, 221, 222]) {
    const docIdx = docText.indexOf(`Câu ${q}`);
    const docIdxDot = docText.indexOf(`Câu ${q}.`);
    const docIdxColon = docText.indexOf(`Câu ${q}:`);
    console.log(`DOC check Câu ${q}: idx=${docIdx}, dot=${docIdxDot}, colon=${docIdxColon}`);
  }

  // Let's check what questions 231 to 252 in PDF are
  console.log('\n--- PDF Questions 231 to 252 ---');
  for (let q = 231; q <= 252; q++) {
    const item = pdfMatches.find(x => x.qNum === q);
    if (item) {
      const next = pdfMatches.find(x => x.index > item.index);
      const text = pdfText.substring(item.index, next ? next.index : item.index + 200).replace(/\s+/g, ' ');
      console.log(`[PDF Câu ${q}]: ${text.substring(0, 120)}...`);
    }
  }

  // Check DOC end
  console.log('\n--- DOC End ---');
  console.log(docText.substring(docText.length - 1000));
}

compareDetail().catch(console.error);
