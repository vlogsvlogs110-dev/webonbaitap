import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf';

function multiplyMatrices(m1, m2) {
  return [
    m1[0] * m2[0] + m1[1] * m2[2],
    m1[0] * m2[1] + m1[1] * m2[3],
    m1[2] * m2[0] + m1[3] * m2[2],
    m1[2] * m2[1] + m1[3] * m2[3],
    m1[4] * m2[0] + m1[5] * m2[2] + m2[4],
    m1[4] * m2[1] + m1[5] * m2[3] + m2[5]
  ];
}

async function traceAllImages() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;

  let imagePlacements = [];

  for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    const ops = await page.getOperatorList();
    
    let matrixStack = [];
    let currentMatrix = [1, 0, 0, 1, 0, 0];

    for (let i = 0; i < ops.fnArray.length; i++) {
      const fn = ops.fnArray[i];
      const args = ops.argsArray[i];

      if (fn === pdfjsLib.OPS.save) {
        matrixStack.push([...currentMatrix]);
      } else if (fn === pdfjsLib.OPS.restore) {
        if (matrixStack.length > 0) {
          currentMatrix = matrixStack.pop();
        }
      } else if (fn === pdfjsLib.OPS.transform) {
        currentMatrix = multiplyMatrices(args, currentMatrix);
      } else if (fn === pdfjsLib.OPS.paintImageXObject) {
        const imgName = args[0];
        // In PDF, an image has natural bounds [0, 0, 1, 1] transformed by currentMatrix
        // So corners are:
        // (0,0) -> (currentMatrix[4], currentMatrix[5])
        // (1,1) -> (currentMatrix[0] + currentMatrix[4], currentMatrix[3] + currentMatrix[5])
        const x = currentMatrix[4];
        const y = currentMatrix[5];
        const w = currentMatrix[0];
        const h = currentMatrix[3];

        imagePlacements.push({
          page: pageNum,
          imgName,
          x: Math.round(x * 10) / 10,
          y: Math.round(y * 10) / 10,
          w: Math.round(w * 10) / 10,
          h: Math.round(h * 10) / 10,
          visibleYTop: Math.round((y + h) * 10) / 10,
          visibleYBottom: Math.round(y * 10) / 10
        });
      }
    }
  }

  console.log('Total image placements found:', imagePlacements.length);
  fs.writeFileSync('scripts/image_placements.json', JSON.stringify(imagePlacements, null, 2));
}

traceAllImages();
