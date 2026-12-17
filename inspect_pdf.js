const fs = require('fs');
const pdf = fs.readFileSync('Mara Solidworks.pdf', 'utf8');

// Find pages and their XObjects
const pageRegex = /\/Type\s*\/Page\b/g;
let match;
let pageCount = 0;
while ((match = pageRegex.exec(pdf)) !== null) {
  pageCount++;
}
console.log('Total pages found:', pageCount);
