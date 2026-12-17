const fs = require('fs');
const files = fs.readdirSync('images').filter(f => f.endsWith('.jpg'));
let html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Preview</title></head><body style="display:flex;flex-wrap:wrap;gap:12px;background:#1e293b;color:#f8fafc;font-family:sans-serif;padding:20px;">';
files.forEach(f => {
  html += `<div style="border:1px solid #475569;background:#0f172a;border-radius:8px;padding:10px;text-align:center;width:220px;">
    <div style="font-size:12px;font-weight:bold;margin-bottom:6px;color:#38bdf8;">${f}</div>
    <img src="images/${f}" style="max-width:200px;max-height:160px;object-fit:contain;background:#fff;border-radius:4px;">
  </div>`;
});
html += '</body></html>';
fs.writeFileSync('preview.html', html, 'utf8');
console.log('preview.html generated successfully with', files.length, 'images');
