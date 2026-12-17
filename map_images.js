const fs = require('fs');
const buf = fs.readFileSync('Mara Solidworks.pdf');

// Let's inspect image offsets
let idx = 0;
const jpegs = [];
while ((idx = buf.indexOf(Buffer.from([0xFF, 0xD8, 0xFF]), idx)) !== -1) {
  let end = buf.indexOf(Buffer.from([0xFF, 0xD9]), idx);
  if (end !== -1) {
    jpegs.push({start: idx, end: end + 2, len: end + 2 - idx});
    idx = end + 2;
  } else {
    idx += 3;
  }
}

// Find Page markers in PDF buffer
const pageOffsets = [];
let pIdx = 0;
const pageMarker = Buffer.from('/Type /Page');
const pageMarker2 = Buffer.from('/Type/Page');
while ((pIdx = buf.indexOf(pageMarker, pIdx)) !== -1) {
  pageOffsets.push(pIdx);
  pIdx += 11;
}

console.log('Page markers:', pageOffsets.length);

let savedCount = 0;
jpegs.forEach((j, i) => {
  if (j.len > 2000) {
    savedCount++;
    const filename = 'img_' + (i+1).toString().padStart(3, '0') + '.jpg';
    // find which page offset is closest before j.start
    let pageNum = 1;
    for (let p = 0; p < pageOffsets.length; p++) {
      if (pageOffsets[p] < j.start) {
        pageNum = p + 1;
      } else {
        break;
      }
    }
    console.log(`${filename} -> ~Page ${pageNum} (size: ${(j.len/1024).toFixed(1)} KB)`);
  }
});
