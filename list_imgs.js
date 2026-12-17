const fs = require('fs');

// We have 59 images. Let's inspect some of the key files by size and properties.
const files = fs.readdirSync('images').filter(f => f.endsWith('.jpg'));
const info = files.map(f => {
  const stat = fs.statSync('images/' + f);
  return { file: f, size: stat.size };
});
console.log(JSON.stringify(info, null, 2));
