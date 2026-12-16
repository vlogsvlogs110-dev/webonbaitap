import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';

// 1. src/App.tsx
const appPath = path.join(POKER_DIR, 'src/App.tsx');
let appContent = fs.readFileSync(appPath, 'utf8');

appContent = appContent.replace(
  'MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT CHỊU TRÁCH NHIỆM',
  'MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT VÀ GIA TỘC HỌ VŨ CHỊU TRÁCH NHIỆM'
);

appContent = appContent.replace(
  'do bạn Hằng LT hoàn toàn chịu trách nhiệm theo cam kết',
  'do bạn Hằng LT và gia tộc họ Vũ hoàn toàn chịu trách nhiệm theo cam kết'
);

fs.writeFileSync(appPath, appContent, 'utf8');
console.log('[App.tsx] Updated gia toc ho Vu');

// 2. src/features/lobby/HomePage.tsx
const homePath = path.join(POKER_DIR, 'src/features/lobby/HomePage.tsx');
let homeContent = fs.readFileSync(homePath, 'utf8');

homeContent = homeContent.replace(
  'MỌI PHÁP LÝ DO BẠN HẰNG LT CHỊU TRÁCH NHIỆM',
  'MỌI VẤN ĐỀ PHÁP LÝ DO BẠN HẰNG LT VÀ GIA TỘC HỌ VŨ CHỊU TRÁCH NHIỆM'
);

fs.writeFileSync(homePath, homeContent, 'utf8');
console.log('[HomePage.tsx] Updated gia toc ho Vu');

// 3. src/features/table/TablePage.tsx
const tablePath = path.join(POKER_DIR, 'src/features/table/TablePage.tsx');
let tableContent = fs.readFileSync(tablePath, 'utf8');

tableContent = tableContent.replace(
  'Mọi pháp lý do bạn Hằng LT chịu trách nhiệm',
  'Mọi pháp lý do bạn Hằng LT và gia tộc họ Vũ chịu trách nhiệm'
);

fs.writeFileSync(tablePath, tableContent, 'utf8');
console.log('[TablePage.tsx] Updated gia toc ho Vu');
