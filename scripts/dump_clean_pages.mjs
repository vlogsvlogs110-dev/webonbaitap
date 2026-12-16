import fs from 'fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

async function extractProperPages() {
  const pdfPath = 'C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf';
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await getDocument({ data }).promise;

  let pagesData = [];

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();

    // Sort items by Y descending, then X ascending
    let items = content.items.map(it => ({
      str: it.str,
      x: it.transform[4],
      y: it.transform[5],
      w: it.width,
      h: it.height
    }));

    items.sort((a, b) => {
      if (Math.abs(b.y - a.y) > 3) return b.y - a.y;
      return a.x - b.x;
    });

    let lines = [];
    let curY = null;
    let curXEnd = null;
    let curLine = '';

    for (const it of items) {
      if (curY === null || Math.abs(it.y - curY) > 3) {
        if (curLine.trim()) {
          lines.push({ y: curY, text: curLine.trim() });
        }
        curY = it.y;
        curXEnd = it.x + it.w;
        curLine = it.str;
      } else {
        if (curXEnd !== null && (it.x - curXEnd) > 2.5) {
          curLine += ' ' + it.str;
        } else {
          curLine += it.str;
        }
        curXEnd = it.x + it.w;
      }
    }
    if (curLine.trim()) {
      lines.push({ y: curY, text: curLine.trim() });
    }

    // Check images and their Y position if possible
    const ops = await page.getOperatorList();
    let imageOps = [];
    for (let j = 0; j < ops.fnArray.length; j++) {
      if (ops.fnArray[j] === 85) { // paintImageXObject
        const imgName = ops.argsArray[j][0];
        // find matrix/transform if previous op was transform
        imageOps.push({
          imgName,
          index: j
        });
      }
    }

    pagesData.push({
      page: i,
      lines,
      imageOps
    });
  }

  fs.writeFileSync('csdl_extracted_pages_clean.json', JSON.stringify(pagesData, null, 2), 'utf8');
  console.log('Saved csdl_extracted_pages_clean.json. Total pages:', pagesData.length);
}

extractProperPages();
