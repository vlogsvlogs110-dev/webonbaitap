import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';
const file = process.argv[2];
const term = process.argv[3];

const fullPath = path.join(POKER_DIR, file);
const lines = fs.readFileSync(fullPath, 'utf8').split('\n');
lines.forEach((l, i) => {
  if (l.toLowerCase().includes(term.toLowerCase())) {
    console.log(`${i + 1}: ${l.trim()}`);
  }
});
