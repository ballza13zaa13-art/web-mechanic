const fs = require('fs');

const testImgs = ['img_022.jpg', 'img_023.jpg', 'img_026.jpg', 'img_034.jpg', 'img_059.jpg', 'img_061.jpg', 'img_062.jpg', 'img_063.jpg', 'img_064.jpg'];
testImgs.forEach(f => {
  const stat = fs.statSync('images/' + f);
  console.log(f, (stat.size/1024).toFixed(1) + 'KB');
});
