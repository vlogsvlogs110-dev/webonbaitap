import fs from 'fs';

const buf = fs.readFileSync('C:\\Users\\Trung\\Downloads\\CauhoiOODB full.doc');

// Let's check CFBF Header
// 0x00: Magic D0CF11E0A1B11AE1
// 0x1E: Sector size = 1 << readUInt16LE(0x1E) (typically 512)
const sectorSize = 1 << buf.readUInt16LE(0x1E);
console.log('Sector size:', sectorSize);

// Let's check if we can parse the streams or just find the WordDocument stream
// The directory entries start at sector dirSector
const dirSector = buf.readInt32LE(0x30);
console.log('Directory stream first sector:', dirSector);

// Let's find all text in the file that looks like questions "Câu X:"
// Let's see how many questions are in the file!
const utf16Text = [];
for (let i = 0; i < buf.length - 1; i += 2) {
  const code = buf.readUInt16LE(i);
  if (
    code === 10 || code === 13 || code === 9 ||
    (code >= 32 && code <= 126) ||
    (code >= 0x00A0 && code <= 0x024F) ||
    (code >= 0x1EA0 && code <= 0x1EF9)
  ) {
    utf16Text.push(String.fromCharCode(code));
  } else {
    utf16Text.push('\ufffd');
  }
}
const fullStr = utf16Text.join('');

// Find all matches for "Câu <number>"
const regex = /Câu\s+(\d+)[:\.]/gi;
let match;
const foundQuestions = new Map();

while ((match = regex.exec(fullStr)) !== null) {
  const qNum = parseInt(match[1]);
  if (!foundQuestions.has(qNum)) {
    foundQuestions.set(qNum, []);
  }
  foundQuestions.get(qNum).push(match.index);
}

const qNumbers = Array.from(foundQuestions.keys()).sort((a, b) => a - b);
console.log('Total unique question numbers found in raw scan:', qNumbers.length);
console.log('Min question:', qNumbers[0], 'Max question:', qNumbers[qNumbers.length - 1]);
console.log('Question numbers sample:', qNumbers.slice(0, 30));
console.log('Question numbers end:', qNumbers.slice(-30));
