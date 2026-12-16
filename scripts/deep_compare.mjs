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

function clean(str) {
  return str
    .replace(/\s+/g, ' ')
    .replace(/10\/8\/26.*?EduQuiz.*?\n?/g, '')
    .replace(/Khoa CNTT.*?PAGE \d+/g, '')
    .replace(/[\*]/g, '')
    .trim();
}

function normalize(str) {
  return clean(str).toLowerCase().replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/g, '');
}

async function deepCompare() {
  const pdfText = await extractPdfText('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  // Parse questions from PDF
  const pRegex = /Câu\s+(\d+)[:\.]?\s*(?:\([^)]+\))?([\s\S]*?)(?=Câu\s+\d+[:\.]|$)/gi;
  const pdfList = [];
  let m;
  while ((m = pRegex.exec(pdfText)) !== null) {
    pdfList.push({ num: parseInt(m[1]), text: clean(m[2]) });
  }

  // Parse questions from DOC
  const dRegex = /Câu\s+(\d+)[:\.\s]([\s\S]*?)(?=Câu\s+\d+[:\.\s]|$)/gi;
  const docList = [];
  while ((m = dRegex.exec(docText)) !== null) {
    docList.push({ num: parseInt(m[1]), text: clean(m[2]) });
  }

  console.log(`PDF parsed questions: ${pdfList.length}, DOC parsed questions: ${docList.length}`);

  // Let's compare matched pairs by semantic/text similarity
  let identicalMatches = 0;
  let slightDiffMatches = 0;
  let notFoundInPdf = [];

  for (const docQ of docList) {
    if (docQ.num > 230) continue;
    const docNorm = normalize(docQ.text);
    if (docNorm.length < 10) continue;

    // Find best match in PDF
    let bestPdf = null;
    let bestScore = 0;

    for (const pdfQ of pdfList) {
      const pdfNorm = normalize(pdfQ.text);
      // Check prefix overlap
      const checkLen = Math.min(60, docNorm.length, pdfNorm.length);
      if (checkLen > 15) {
        if (docNorm.substring(0, checkLen) === pdfNorm.substring(0, checkLen)) {
          bestPdf = pdfQ;
          bestScore = 1.0;
          break;
        } else if (docNorm.includes(pdfNorm.substring(0, checkLen)) || pdfNorm.includes(docNorm.substring(0, checkLen))) {
          bestPdf = pdfQ;
          bestScore = 0.9;
          break;
        }
      }
    }

    if (bestScore === 1.0) {
      identicalMatches++;
    } else if (bestScore > 0) {
      slightDiffMatches++;
    } else {
      notFoundInPdf.push(docQ);
    }
  }

  console.log(`\nResults:`);
  console.log(`- Exact content match: ${identicalMatches} questions`);
  console.log(`- Minor variation match: ${slightDiffMatches} questions`);
  console.log(`- Unmatched questions from DOC: ${notFoundInPdf.length}`);
  if (notFoundInPdf.length > 0) {
    console.log('Unmatched samples:');
    notFoundInPdf.slice(0, 5).forEach(x => console.log(`  Câu ${x.num}: ${x.text.substring(0, 80)}`));
  }
}

deepCompare().catch(console.error);
