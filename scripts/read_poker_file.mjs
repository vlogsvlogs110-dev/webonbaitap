import fs from 'fs';
import path from 'path';

const POKER_DIR = 'C:\\Users\\Trung\\Downloads\\poker-face-main\\poker-face-main';
const file = process.argv[2];
const startLine = parseInt(process.argv[3] || '1', 10);
const numLines = parseInt(process.argv[4] || '100', 10);

if (!file) {
  console.error('Usage: node read_poker_file.mjs <relPath> [startLine] [numLines]');
  process.exit(1);
}

const fullPath = path.join(POKER_DIR, file);
if (!fs.existsSync(fullPath)) {
  console.error('File not found: ' + fullPath);
  process.exit(1);
}

const lines = fs.readFileSync(fullPath, 'utf8').split('\n');
console.log(`=== ${file} (lines ${startLine} to ${Math.min(lines.length, startLine + numLines - 1)} of ${lines.length}) ===`);
for (let i = startLine - 1; i < Math.min(lines.length, startLine + numLines - 1); i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}
