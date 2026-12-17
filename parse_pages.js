const fs = require('fs');
const pdf = fs.readFileSync('Mara Solidworks.pdf');

// Look for /XObject << /Im...
// Or grep for names in the PDF
const str = pdf.toString('latin1');
const re = /\/Type\s*\/Page\b[\s\S]*?(?=\/Type\s*\/Page\b|$)/g;
let m;
let p = 0;
while ((m = re.exec(str)) !== null) {
  p++;
  const pageContent = m[0];
  const images = [];
  const imgRe = /\/([A-Za-z0-9_]+)\s+Do\b/g;
  let im;
  while ((im = imgRe.exec(pageContent)) !== null) {
    images.push(im[1]);
  }
  if (images.length > 0) {
    console.log(`Page ${p}: images: ${images.join(', ')}`);
  }
}
