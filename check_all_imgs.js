const fs = require('fs');

const files = fs.readdirSync('images').filter(f => f.endsWith('.jpg'));
console.log('List of all image files:');
files.forEach((f, i) => {
  const s = fs.statSync('images/' + f).size;
  console.log(`${f}: ${(s/1024).toFixed(1)} KB`);
});
