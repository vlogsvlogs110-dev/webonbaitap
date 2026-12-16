import fs from 'fs';

function extractWordDocumentText(docBuffer) {
  const sectorSize = 1 << docBuffer.readUInt16LE(0x1e);
  const numFATSec = docBuffer.readInt32LE(0x2c);
  const dirFirstSec = docBuffer.readInt32LE(0x30);
  
  const fatSecList = [];
  for (let i = 0; i < 109 && i < numFATSec; i++) {
    const sec = docBuffer.readInt32LE(0x4c + i * 4);
    if (sec >= 0) fatSecList.push(sec);
  }
  
  const fat = [];
  for (const fSec of fatSecList) {
    const offset = (fSec + 1) * sectorSize;
    for (let i = 0; i < sectorSize / 4; i++) {
      fat.push(docBuffer.readInt32LE(offset + i * 4));
    }
  }

  function getChain(startSec) {
    const chain = [];
    let curr = startSec;
    while (curr >= 0 && curr < fat.length && curr !== -2) {
      chain.push(curr);
      curr = fat[curr];
    }
    return chain;
  }

  function readStream(startSec, size) {
    const chain = getChain(startSec);
    const streamBuf = Buffer.alloc(size > 0 ? size : chain.length * sectorSize);
    let written = 0;
    for (const sec of chain) {
      const offset = (sec + 1) * sectorSize;
      const toCopy = Math.min(sectorSize, streamBuf.length - written);
      if (toCopy <= 0) break;
      docBuffer.copy(streamBuf, written, offset, offset + toCopy);
      written += toCopy;
    }
    return streamBuf;
  }

  const dirChain = getChain(dirFirstSec);
  const dirBuf = readStream(dirFirstSec, dirChain.length * sectorSize);
  
  const streams = {};
  for (let i = 0; i < dirBuf.length; i += 128) {
    const nameLen = dirBuf.readUInt16LE(i + 64);
    if (nameLen === 0) continue;
    const name = dirBuf.toString('utf16le', i, i + nameLen - 2);
    const type = dirBuf.readUInt8(i + 66);
    const startSec = dirBuf.readInt32LE(i + 116);
    const size = dirBuf.readUInt32LE(i + 120);
    if (type === 2) {
      streams[name] = readStream(startSec, size);
    }
  }

  const wordDoc = streams['WordDocument'];
  if (!wordDoc) throw new Error('No WordDocument stream found');

  const flags = wordDoc.readUInt16LE(0x000a);
  const is1Table = (flags & 0x0200) !== 0;
  const tableStreamName = is1Table ? '1Table' : '0Table';
  const tableStream = streams[tableStreamName];
  if (!tableStream) throw new Error(`Table stream ${tableStreamName} not found`);

  // Read FibRgFcLcb97
  // fcClx is at offset 0x01A2 (418), lcbClx is at 0x01A6 (422)
  const fcClx = wordDoc.readUInt32LE(418);
  const lcbClx = wordDoc.readUInt32LE(422);

  console.log(`Clx pos: ${fcClx}, len: ${lcbClx} in ${tableStreamName}`);

  // In Table stream at fcClx: Clx consists of an array of Prc followed by a Pcdt
  let pos = fcClx;
  while (pos < fcClx + lcbClx) {
    const clxt = tableStream.readUInt8(pos);
    if (clxt === 1) { // clxtGrpprl
      const cb = tableStream.readUInt16LE(pos + 1);
      pos += 3 + cb;
    } else if (clxt === 2) { // clxtPlcfpcd
      pos += 1;
      const lcbPcd = tableStream.readUInt32LE(pos);
      pos += 4;
      const plcfpcd = tableStream.slice(pos, pos + lcbPcd);
      
      // Plcfpcd contains (n+1) CPs (each 4 bytes) followed by n Pcds (each 8 bytes)
      // lcbPcd = (n+1)*4 + n*8 = 12*n + 4 => n = (lcbPcd - 4) / 12
      const n = (lcbPcd - 4) / 12;
      console.log(`Found Plcfpcd with ${n} pieces`);

      const cps = [];
      for (let i = 0; i <= n; i++) {
        cps.push(plcfpcd.readUInt32LE(i * 4));
      }

      let fullText = '';
      const pcdStart = (n + 1) * 4;
      for (let i = 0; i < n; i++) {
        const cpStart = cps[i];
        const cpEnd = cps[i + 1];
        const cpLen = cpEnd - cpStart;

        const pcdOffset = pcdStart + i * 8;
        // Pcd: 2 bytes flags, 4 bytes fc (File Character Position)
        const fc = plcfpcd.readUInt32LE(pcdOffset + 2);
        const fCompressed = (fc & 0x40000000) !== 0;
        const actualFc = (fc & ~0x40000000);

        if (fCompressed) {
          // 8-bit characters, actualFc / 2 is the byte offset in WordDocument
          const byteOffset = Math.floor(actualFc / 2);
          const chunk = wordDoc.slice(byteOffset, byteOffset + cpLen);
          fullText += chunk.toString('latin1'); // or windows-1252/1258
        } else {
          // 16-bit characters (UTF-16LE), actualFc is byte offset in WordDocument
          const chunk = wordDoc.slice(actualFc, actualFc + cpLen * 2);
          fullText += chunk.toString('utf16le');
        }
      }
      return fullText;
    } else {
      break;
    }
  }
  return '';
}

const buf = fs.readFileSync('C:\\Users\\Trung\\Downloads\\CauhoiOODB full.doc');
const text = extractWordDocumentText(buf);
console.log('Extracted text length:', text.length);
fs.writeFileSync('C:\\Users\\Trung\\Downloads\\extracted_CauhoiOODB.txt', text, 'utf8');
console.log('Saved to extracted_CauhoiOODB.txt');
console.log('\n--- First 1500 chars ---');
console.log(text.substring(0, 1500));
