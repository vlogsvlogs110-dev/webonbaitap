import fs from 'fs';
import crypto from 'crypto';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function checkAllImages() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;

  const imageStats = [];

  for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    const ops = await page.getOperatorList();
    for (let i = 0; i < ops.fnArray.length; i++) {
      if (ops.fnArray[i] === pdfjsLib.OPS.paintImageXObject) {
        const imgName = ops.argsArray[i][0];
        await new Promise((resolve) => {
          page.objs.get(imgName, (img) => {
            if (img && img.data) {
              const hash = crypto.createHash('md5').update(Buffer.from(img.data)).digest('hex');
              imageStats.push({
                page: pageNum,
                imgName,
                width: img.width,
                height: img.height,
                kind: img.kind,
                len: img.data.length,
                hash
              });
            }
            resolve();
          });
        });
      }
    }
  }

  console.log(`Total image instances: ${imageStats.length}`);
  const uniqueHashes = {};
  for (const item of imageStats) {
    if (!uniqueHashes[item.hash]) {
      uniqueHashes[item.hash] = {
        width: item.width,
        height: item.height,
        len: item.len,
        pages: []
      };
    }
    uniqueHashes[item.hash].pages.push(item.page);
  }

  console.log(`Distinct unique images count: ${Object.keys(uniqueHashes).length}`);
  let idx = 1;
  for (const [hash, info] of Object.entries(uniqueHashes)) {
    console.log(`Image #${idx++}: ${info.width}x${info.height}, pages: [${info.pages.join(', ')}]`);
  }
}

checkAllImages().catch(console.error);
