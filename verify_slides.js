const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sectionMatches = [...html.matchAll(/<section\s+class="slide\b/g)];
console.log('Total <section class="slide"> elements:', sectionMatches.length);

const titleMatches = [...html.matchAll(/data-title="([^"]+)"/g)].map(m => m[1]);
console.log('Slide titles count:', titleMatches.length);
titleMatches.forEach((t, i) => console.log(`${(i+1).toString().padStart(2, '0')}. ${t}`));
