import fs from 'fs';
import path from 'path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { PNG } from 'pngjs';

const pdfPath = 'C:\\Users\\VoDanh\\Downloads\\Mã nguồn mở.pdf';

async function testSaveImg() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  const page = await doc.getPage(27);

  const ops = await page.getOperatorList();
  for (let i = 0; i < ops.fnArray.length; i++) {
    if (ops.fnArray[i] === pdfjsLib.OPS.paintImageXObject) {
      const imgName = ops.argsArray[i][0];
      await new Promise((resolve) => {
        page.objs.get(imgName, (img) => {
          console.log('Kind:', img.kind, 'Width:', img.width, 'Height:', img.height, 'Data len:', img.data.length);
          const png = new PNG({ width: img.width, height: img.height });
          // img.kind === 2 is RGB (3 bytes per pixel) or 1 is grayscale (1 byte) or 3 is RGBA (4 bytes)
          if (img.kind === 2 || img.data.length === img.width * img.height * 3) {
            let srcIdx = 0;
            let dstIdx = 0;
            for (let y = 0; y < img.height; y++) {
              for (let x = 0; x < img.width; x++) {
                png.data[dstIdx++] = img.data[srcIdx++];
                png.data[dstIdx++] = img.data[srcIdx++];
                png.data[dstIdx++] = img.data[srcIdx++];
                png.data[dstIdx++] = 255; // Alpha
              }
            }
          } else if (img.kind === 3 || img.data.length === img.width * img.height * 4) {
            img.data.copy ? img.data.copy(png.data) : Buffer.from(img.data).copy(png.data);
          } else if (img.data.length === img.width * img.height) {
            // grayscale
            let srcIdx = 0;
            let dstIdx = 0;
            for (let y = 0; y < img.height; y++) {
              for (let x = 0; x < img.width; x++) {
                const val = img.data[srcIdx++];
                png.data[dstIdx++] = val;
                png.data[dstIdx++] = val;
                png.data[dstIdx++] = val;
                png.data[dstIdx++] = 255;
              }
            }
          }

          const outDir = 'public/images/ma-nguon-mo';
          fs.mkdirSync(outDir, { recursive: true });
          const outPath = path.join(outDir, 'test_p27.png');
          const buffer = PNG.sync.write(png);
          fs.writeFileSync(outPath, buffer);
          console.log('Saved test image to:', outPath, 'Bytes:', buffer.length);
          resolve();
        });
      });
    }
  }
}

testSaveImg().catch(console.error);
