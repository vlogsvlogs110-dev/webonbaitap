import fs from 'fs';

const buf = fs.readFileSync('C:\\Users\\Trung\\Downloads\\CauhoiOODB full.doc');
console.log('File size:', buf.length);

// Let's search for UTF-16LE text patterns
// In Word doc, body text is usually a large contiguous block of UTF-16LE or Windows-1252/1258
// Let's scan for strings
let utf16Strings = [];
let current = [];

for (let i = 0; i < buf.length - 1; i += 2) {
  const code = buf.readUInt16LE(i);
  // Printable ASCII or Vietnamese Unicode characters
  // Vietnamese characters in Unicode: 0x0020-0x007E, 0x00A0-0x024F, 0x1EA0-0x1EF9, 0x000A, 0x000D
  if (
    code === 10 || code === 13 || code === 9 ||
    (code >= 32 && code <= 126) ||
    (code >= 0x00A0 && code <= 0x024F) ||
    (code >= 0x1EA0 && code <= 0x1EF9)
  ) {
    current.push(String.fromCharCode(code));
  } else {
    if (current.length > 10) {
      utf16Strings.push({ offset: i - current.length * 2, text: current.join('') });
    }
    current = [];
  }
}
if (current.length > 10) {
  utf16Strings.push({ offset: buf.length - current.length * 2, text: current.join('') });
}

console.log('Found UTF-16 chunks:', utf16Strings.length);
// Find the largest chunks
utf16Strings.sort((a, b) => b.text.length - a.text.length);

for (let i = 0; i < Math.min(5, utf16Strings.length); i++) {
  console.log(`\n--- Chunk ${i + 1} (length: ${utf16Strings[i].text.length}) ---`);
  console.log(utf16Strings[i].text.substring(0, 500));
}
