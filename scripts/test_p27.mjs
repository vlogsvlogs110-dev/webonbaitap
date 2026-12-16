import fs from 'fs';
import path from 'path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function testPage27() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  const page = await doc.getPage(27);

  // Reconstruct text
  const tc = await page.getTextContent();
  // Group by Y
  const lines = {};
  for (const item of tc.items) {
    if (!item.str && item.str !== ' ') continue;
    const y = Math.round(item.transform[5]);
    // find matching line bucket within 2px
    let foundY = Object.keys(lines).find(ly => Math.abs(ly - y) <= 2);
    if (!foundY) {
      foundY = y;
      lines[foundY] = [];
    }
    lines[foundY].push(item);
  }

  const sortedYs = Object.keys(lines).map(Number).sort((a, b) => b - a);
  console.log('--- RECONSTRUCTED TEXT PAGE 27 ---');
  for (const y of sortedYs) {
    const items = lines[y].sort((a, b) => a.transform[4] - b.transform[4]);
    let lineStr = '';
    let lastXEnd = null;
    for (const it of items) {
      const x = it.transform[4];
      const width = it.width || 0;
      if (lastXEnd !== null) {
        const gap = x - lastXEnd;
        if (gap > 2.5 && !lineStr.endsWith(' ') && !it.str.startsWith(' ')) {
          lineStr += ' ';
        }
      }
      lineStr += it.str;
      lastXEnd = x + width;
    }
    console.log(lineStr.trim());
  }

  // Inspect page 27 images
  const ops = await page.getOperatorList();
  for (let i = 0; i < ops.fnArray.length; i++) {
    if (ops.fnArray[i] === pdfjsLib.OPS.paintImageXObject) {
      const imgName = ops.argsArray[i][0];
      console.log('Image name:', imgName);
      // Let's see how page.objs works
      await new Promise((resolve) => {
        page.objs.get(imgName, (img) => {
          console.log('Image obj details:', {
            width: img?.width,
            height: img?.height,
            kind: img?.kind,
            dataLength: img?.data?.length
          });
          resolve();
        });
      });
    }
  }
}

testPage27().catch(console.error);
