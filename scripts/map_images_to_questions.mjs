import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf';
const dump = JSON.parse(fs.readFileSync('csdl_extracted_pages_clean.json', 'utf8'));
const imgsExported = JSON.parse(fs.readFileSync('scripts/csdl_images_exported.json', 'utf8'));

async function inspectImagePositions() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;

  for (let img of imgsExported) {
    const page = await doc.getPage(img.page);
    const ops = await page.getOperatorList();
    
    // Find transform / matrix for the image
    let imgY = null;
    let imgMatrix = null;
    for (let j = 0; j < ops.fnArray.length; j++) {
      if (ops.fnArray[j] === pdfjsLib.OPS.paintImageXObject && ops.argsArray[j][0] === img.imgName) {
        // Look backwards for transform (OPS.transform is 11)
        for (let k = j - 1; k >= 0; k--) {
          if (ops.fnArray[k] === pdfjsLib.OPS.transform) {
            imgMatrix = ops.argsArray[k];
            imgY = imgMatrix[5]; // Y translation
            break;
          }
        }
        break;
      }
    }

    const pageClean = dump.find(p => p.page === img.page);
    console.log(`\n=== Page ${img.page} | Img: ${img.filename} | Dim: ${img.width}x${img.height} | Y: ${imgY} ===`);
    if (pageClean) {
      for (const l of pageClean.lines) {
        console.log(`  [Y=${Math.round(l.y)}] ${l.text}`);
      }
    }
  }
}

inspectImagePositions();
