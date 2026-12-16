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

async function checkMapping() {
  const pdfText = await extractPdfText('C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf');

  // Normalize text for comparison (remove spaces, lowercase, remove punctuation)
  function norm(str) {
    return str.toLowerCase().replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/g, '');
  }

  // Extract all questions with text from PDF
  const pdfQuestions = [];
  const pRegex = /Câu\s+(\d+)[:\.]?\s*(?:\([^)]+\))?([\s\S]*?)(?=Câu\s+\d+[:\.]|$)/gi;
  let m;
  while ((m = pRegex.exec(pdfText)) !== null) {
    pdfQuestions.push({ num: parseInt(m[1]), raw: m[2], normText: norm(m[2].substring(0, 100)) });
  }

  // Extract all questions from DOC
  const docQuestions = [];
  const dRegex = /Câu\s+(\d+)[:\.\s]([\s\S]*?)(?=Câu\s+\d+[:\.\s]|$)/gi;
  while ((m = dRegex.exec(docText)) !== null) {
    docQuestions.push({ num: parseInt(m[1]), raw: m[2], normText: norm(m[2].substring(0, 100)) });
  }

  console.log(`Parsed ${pdfQuestions.length} questions from PDF, ${docQuestions.length} from DOC`);

  // Let's compare question by question by number
  let exactSameNum = 0;
  let diffNum = 0;
  const discrepancies = [];

  for (let i = 1; i <= 230; i++) {
    const pQ = pdfQuestions.find(x => x.num === i);
    const dQ = docQuestions.find(x => x.num === i);

    if (pQ && dQ) {
      // Compare beginning of text
      const pHead = pQ.raw.replace(/\s+/g, ' ').trim().substring(0, 70);
      const dHead = dQ.raw.replace(/\s+/g, ' ').trim().substring(0, 70);
      
      const similarity = norm(pHead).includes(norm(dHead).substring(0, 30)) || norm(dHead).includes(norm(pHead).substring(0, 30));
      if (similarity) {
        exactSameNum++;
      } else {
        diffNum++;
        discrepancies.push({
          num: i,
          pdf: pHead,
          doc: dHead
        });
      }
    }
  }

  console.log(`Matching question numbers with same content: ${exactSameNum}`);
  console.log(`Discrepancies at same question number: ${diffNum}`);
  console.log('\n--- First 10 Discrepancies ---');
  discrepancies.slice(0, 10).forEach(d => {
    console.log(`[Câu ${d.num}]`);
    console.log(`  PDF: ${d.pdf}`);
    console.log(`  DOC: ${d.doc}`);
  });
}

checkMapping().catch(console.error);
