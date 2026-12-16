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

function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/g, '');
}

async function runMatch() {
  const pdfText = await extractPdfClean('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  // Extract PDF questions
  const pRegex = /Câu\s+(\d+)\s*(?:\([^)]+\))?[:\.]?([\s\S]*?)(?=Câu\s+\d+\s*(?:\([^)]+\))?[:\.]|$)/gi;
  const pdfList = [];
  let m;
  while ((m = pRegex.exec(pdfText)) !== null) {
    const raw = m[2].replace(/10\/8\/26.*?EduQuiz.*?\n?/g, '').trim();
    pdfList.push({ num: parseInt(m[1]), raw, norm: norm(raw) });
  }

  // Extract DOC questions
  // Skip the header table by finding "Câu 1: Cơ sở dữ liệu là:"
  const startDoc = docText.indexOf('Câu 1: Cơ sở dữ liệu là:');
  const cleanDocText = docText.substring(startDoc);

  const dRegex = /Câu\s+(\d+)[:\.\s]([\s\S]*?)(?=Câu\s+\d+[:\.\s]|$)/gi;
  const docList = [];
  while ((m = dRegex.exec(cleanDocText)) !== null) {
    const raw = m[2].replace(/Khoa CNTT.*?PAGE \d+/g, '').trim();
    docList.push({ num: parseInt(m[1]), raw, norm: norm(raw) });
  }

  console.log(`PDF parsed questions: ${pdfList.length}`);
  console.log(`DOC parsed questions: ${docList.length}`);

  let exactMatches = 0;
  let foundInPdf = 0;
  let notFound = [];

  for (const d of docList) {
    // Check if there is an exact or near exact match in PDF
    const match = pdfList.find(p => {
      const dSub = d.norm.substring(0, 40);
      const pSub = p.norm.substring(0, 40);
      return dSub === pSub || d.norm.includes(pSub) || p.norm.includes(dSub);
    });

    if (match) {
      foundInPdf++;
      if (match.num === d.num) {
        exactMatches++;
      }
    } else {
      notFound.push(d);
    }
  }

  console.log(`Total questions in DOC: ${docList.length}`);
  console.log(`Total questions from DOC that EXIST in PDF: ${foundInPdf} (${((foundInPdf / docList.length) * 100).toFixed(1)}%)`);
  console.log(`Questions having the EXACT SAME number: ${exactMatches}`);
  console.log(`Questions in DOC not found in PDF: ${notFound.length}`);
  if (notFound.length > 0) {
    notFound.forEach(x => console.log(`  NotFound Câu ${x.num}: ${x.raw.substring(0, 70)}`));
  }
}

runMatch().catch(console.error);
