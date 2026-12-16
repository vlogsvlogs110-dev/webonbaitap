import fs from 'fs';

const buf = fs.readFileSync('C:\\Users\\Trung\\Downloads\\CauhoiOODB full.doc');

// Let's decode the text properly
// Let's build a clean CFBF extractor or stream reader
// In CFBF:
// Header is 512 bytes
// Sector size 512
// DIFAT is at header or sectors
// Let's implement full CFBF stream extraction so we get the exact WordDocument and Table streams
function extractCFBFStreams(buffer) {
  const sectorSize = 1 << buffer.readUInt16LE(0x1e);
  const numFATSec = buffer.readInt32LE(0x2c);
  const dirFirstSec = buffer.readInt32LE(0x30);
  
  // Read FAT sectors
  const fatSecList = [];
  for (let i = 0; i < 109 && i < numFATSec; i++) {
    const sec = buffer.readInt32LE(0x4c + i * 4);
    if (sec >= 0) fatSecList.push(sec);
  }
  
  const fat = [];
  for (const fSec of fatSecList) {
    const offset = (fSec + 1) * sectorSize;
    for (let i = 0; i < sectorSize / 4; i++) {
      fat.push(buffer.readInt32LE(offset + i * 4));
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
      buffer.copy(streamBuf, written, offset, offset + toCopy);
      written += toCopy;
    }
    return streamBuf;
  }

  // Read Directory Entries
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
    if (type === 2) { // Stream
      streams[name] = { startSec, size, buffer: readStream(startSec, size) };
    }
  }

  return streams;
}

const streams = extractCFBFStreams(buf);
console.log('Streams found in CFBF:', Object.keys(streams));

if (streams['WordDocument']) {
  console.log('WordDocument size:', streams['WordDocument'].size);
}
if (streams['1Table']) {
  console.log('1Table size:', streams['1Table'].size);
}
if (streams['0Table']) {
  console.log('0Table size:', streams['0Table'].size);
}
