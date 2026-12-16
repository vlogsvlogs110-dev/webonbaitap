import fs from 'fs';
import path from 'path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function parseAllPages() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  console.log(`Document loaded. Num pages: ${doc.numPages}`);

  const pageOutputs = [];

  for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    const tc = await page.getTextContent();
    
    // Group text items by Y coordinate with 2px tolerance
    const lineBuckets = [];
    for (const item of tc.items) {
      if (!item.str && item.str !== ' ') continue;
      const y = Math.round(item.transform[5]);
      let bucket = lineBuckets.find(b => Math.abs(b.y - y) <= 2.5);
      if (!bucket) {
        bucket = { y, items: [] };
        lineBuckets.push(bucket);
      }
      bucket.items.push(item);
    }

    // Sort buckets top-to-bottom (descending Y)
    lineBuckets.sort((a, b) => b.y - a.y);

    const lines = [];
    for (const b of lineBuckets) {
      b.items.sort((a, b) => a.transform[4] - b.transform[4]);
      let lineStr = '';
      let lastXEnd = null;
      for (const it of b.items) {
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
      const trimmed = lineStr.trim();
      if (trimmed) {
        lines.push({ y: b.y, text: trimmed });
      }
    }

    // Check images and their transform positions
    const ops = await page.getOperatorList();
    const images = [];
    // Operator list doesn't give direct bounding box easily, but we can track transform state or look at paintImageXObject
    // In PDF.js operator list, paintImageXObject is preceded by transform / cm
    let currentMatrix = [1, 0, 0, 1, 0, 0];
    const matrixStack = [];

    for (let i = 0; i < ops.fnArray.length; i++) {
      const fn = ops.fnArray[i];
      const args = ops.argsArray[i];
      if (fn === pdfjsLib.OPS.save) {
        matrixStack.push([...currentMatrix]);
      } else if (fn === pdfjsLib.OPS.restore) {
        if (matrixStack.length > 0) currentMatrix = matrixStack.pop();
      } else if (fn === pdfjsLib.OPS.transform) {
        // combine matrix or record
        // args is [a, b, c, d, e, f]
        // y is args[5]
        currentMatrix = args;
      } else if (fn === pdfjsLib.OPS.paintImageXObject) {
        const imgName = args[0];
        images.push({
          name: imgName,
          y: Math.round(currentMatrix[5]),
          x: Math.round(currentMatrix[4]),
          w: Math.round(currentMatrix[0]),
          h: Math.round(currentMatrix[3])
        });
      }
    }

    pageOutputs.push({
      pageNum,
      lines,
      images
    });
  }

  fs.writeFileSync('scripts/pdf_dump.json', JSON.stringify(pageOutputs, null, 2));
  console.log('Saved raw dump to scripts/pdf_dump.json');
}

parseAllPages().catch(console.error);
