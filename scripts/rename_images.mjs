import fs from 'fs';
import path from 'path';

const srcDir = 'public/images/ma-nguon-mo';
fs.copyFileSync(path.join(srcDir, 'image_1_1680x936.png'), path.join(srcDir, 'hinh_01.png'));
fs.copyFileSync(path.join(srcDir, 'image_2_445x384.png'), path.join(srcDir, 'hinh_02.png'));
fs.copyFileSync(path.join(srcDir, 'image_3_901x344.png'), path.join(srcDir, 'hinh_03.png'));
fs.copyFileSync(path.join(srcDir, 'image_4_1446x1087.png'), path.join(srcDir, 'hinh_05.png'));
fs.copyFileSync(path.join(srcDir, 'image_5_1598x984.png'), path.join(srcDir, 'hinh_06.png'));

console.log('Images renamed and copied successfully: hinh_01.png to hinh_06.png');
