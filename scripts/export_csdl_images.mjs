import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { PNG } from 'pngjs';

const pdfPath = 'C:\\Users\\Trung\\Downloads\\Cơ sở dữ liệu hướng đối tượng.pdf';

async function exportImages() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data }).promise;

  const outDir = 'public/images/csdl-huong-doi-tuong';
  fs.mkdirSync(outDir, { recursive: true });

  const saved = [];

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
              const png = new PNG({ width: img.width, height: img.height });
              if (img.kind === 2 || img.data.length === img.width * img.height * 3) {
                let srcIdx = 0, dstIdx = 0;
                for (let y = 0; y < img.height; y++) {
                  for (let x = 0; x < img.width; x++) {
                    png.data[dstIdx++] = img.data[srcIdx++];
                    png.data[dstIdx++] = img.data[srcIdx++];
                    png.data[dstIdx++] = img.data[srcIdx++];
                    png.data[dstIdx++] = 255;
                  }
                }
              } else if (img.kind === 3 || img.data.length === img.width * img.height * 4) {
                Buffer.from(img.data).copy(png.data);
              } else if (img.data.length === img.width * img.height) {
                let srcIdx = 0, dstIdx = 0;
                for (let y = 0; y < img.height; y++) {
                  for (let x = 0; x < img.width; x++) {
                    const v = img.data[srcIdx++];
                    png.data[dstIdx++] = v;
                    png.data[dstIdx++] = v;
                    png.data[dstIdx++] = v;
                    png.data[dstIdx++] = 255;
                  }
                }
              } else {
                console.log(`Unknown format page ${pageNum}: ${img.width}x${img.height}, len: ${img.data.length}, kind: ${img.kind}`);
              }

              const filename = `p${pageNum}_${imgName}_${img.width}x${img.height}.png`;
              const filePath = path.join(outDir, filename);
              const buf = PNG.sync.write(png);
              fs.writeFileSync(filePath, buf);
              saved.push({
                page: pageNum,
                imgName,
                width: img.width,
                height: img.height,
                filename,
                hash
              });
              console.log(`Saved page ${pageNum}: ${filename}`);
            }
            resolve();
          });
        });
      }
    }
  }
  console.log('Total images exported:', saved.length);
  fs.writeFileSync('scripts/csdl_images_exported.json', JSON.stringify(saved, null, 2));
}

exportImages().catch(console.error);
