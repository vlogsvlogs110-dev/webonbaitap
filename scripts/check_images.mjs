import fs from 'fs';
import path from 'path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function checkPdf() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  console.log('Total pages:', doc.numPages);

  // Check page 1 items
  const page1 = await doc.getPage(1);
  const tc1 = await page1.getTextContent();
  console.log('Page 1 first 20 items:');
  console.log(tc1.items.slice(0, 20).map(it => ({ str: it.str, x: Math.round(it.transform[4]), y: Math.round(it.transform[5]) })));

  // Check images across all pages
  const pagesWithImages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const ops = await page.getOperatorList();
    // Look for paintImageXObject, paintInlineImageXObject
    const imgOps = ops.fnArray.filter(fn => 
      fn === pdfjsLib.OPS.paintImageXObject || 
      fn === pdfjsLib.OPS.paintInlineImageXObject ||
      fn === pdfjsLib.OPS.paintImageMaskXObject
    );
    if (imgOps.length > 0) {
      pagesWithImages.push({ page: i, count: imgOps.length });
    }
  }
  console.log('Pages with images:', pagesWithImages);
}

checkPdf().catch(console.error);
