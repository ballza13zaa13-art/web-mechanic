const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const TEACHER_PASSWORD = process.env.TEACHER_PASSWORD || '16356ball';
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf'
};

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readSubmissions() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Error reading submissions:', err);
    return [];
  }
}

function writeSubmissions(list) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Teacher-Auth'
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString('utf8');
      if (body.length > 2 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function isTeacherAuthorized(req, urlObj) {
  const headerAuth = req.headers['x-teacher-auth'];
  const queryAuth = urlObj.searchParams.get('auth');
  return headerAuth === TEACHER_PASSWORD || queryAuth === TEACHER_PASSWORD;
}

ensureDataFile();

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const reqPath = decodeURI(urlObj.pathname);

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  // API Routes
  if (reqPath === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, mode: 'server', time: new Date().toISOString() });
    return;
  }

  if (reqPath === '/api/verify-teacher' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      if (body.password === TEACHER_PASSWORD) {
        sendJson(res, 200, { ok: true });
      } else {
        sendJson(res, 401, { ok: false, error: 'รหัสผ่านไม่ถูกต้อง' });
      }
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
    }
    return;
  }

  if (reqPath === '/api/submissions' && req.method === 'GET') {
    if (!isTeacherAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized: กรุณาเข้าสู่ระบบโหมดครูผู้สอน' });
      return;
    }
    const submissions = readSubmissions();
    sendJson(res, 200, { ok: true, submissions });
    return;
  }

  if (reqPath === '/api/submissions' && req.method === 'POST') {
    try {
      const payload = await parseBody(req);
      const studentId = String(payload.studentId || '').trim();
      const studentName = String(payload.studentName || '').trim();
      const studentClass = String(payload.studentClass || 'ปวช.1').trim();

      if (!studentId || !studentName) {
        sendJson(res, 400, { ok: false, error: 'กรุณากรอกรหัสนักศึกษาและชื่อ-นามสกุล' });
        return;
      }

      const submissions = readSubmissions();
      const now = new Date().toISOString();
      const existingIdx = submissions.findIndex(
        s => s.studentId.toLowerCase() === studentId.toLowerCase()
      );

      const baseRecord = existingIdx >= 0 ? submissions[existingIdx] : {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        studentId,
        studentName,
        studentClass,
        exerciseAnswers: {},
        exerciseScore: null,
        exerciseMax: 4,
        examAnswers: {},
        examScore: null,
        examMax: 20,
        createdAt: now
      };

      // Update fields cleanly (allow partial update: exercise only or exam only or both)
      baseRecord.studentId = studentId;
      baseRecord.studentName = studentName;
      baseRecord.studentClass = studentClass;
      baseRecord.updatedAt = now;

      if (payload.exerciseAnswers && typeof payload.exerciseAnswers === 'object') {
        baseRecord.exerciseAnswers = payload.exerciseAnswers;
      }
      if (typeof payload.exerciseScore === 'number') {
        baseRecord.exerciseScore = payload.exerciseScore;
      }
      if (typeof payload.exerciseTeacherScores === 'object' && payload.exerciseTeacherScores !== null) {
        baseRecord.exerciseTeacherScores = payload.exerciseTeacherScores;
      }
      if (payload.examAnswers && typeof payload.examAnswers === 'object') {
        baseRecord.examAnswers = payload.examAnswers;
      }
      if (typeof payload.examScore === 'number') {
        baseRecord.examScore = payload.examScore;
      }
      if (typeof payload.examSubmittedAt === 'string') {
        baseRecord.examSubmittedAt = payload.examSubmittedAt;
      }
      if (typeof payload.exerciseSubmittedAt === 'string') {
        baseRecord.exerciseSubmittedAt = payload.exerciseSubmittedAt;
      }

      if (existingIdx >= 0) {
        submissions[existingIdx] = baseRecord;
      } else {
        submissions.push(baseRecord);
      }

      writeSubmissions(submissions);
      sendJson(res, 200, { ok: true, submission: baseRecord });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: err.message });
    }
    return;
  }

  if (reqPath.startsWith('/api/submissions/') && req.method === 'DELETE') {
    if (!isTeacherAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return;
    }
    const targetId = decodeURIComponent(reqPath.replace('/api/submissions/', ''));
    const submissions = readSubmissions();
    const filtered = submissions.filter(s => s.id !== targetId && s.studentId !== targetId);
    writeSubmissions(filtered);
    sendJson(res, 200, { ok: true, remaining: filtered.length });
    return;
  }

  if (reqPath === '/api/submissions' && req.method === 'DELETE') {
    if (!isTeacherAuthorized(req, urlObj)) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return;
    }
    writeSubmissions([]);
    sendJson(res, 200, { ok: true });
    return;
  }

  // Static File Serving
  let staticPath = reqPath;
  if (staticPath === '/' || staticPath === '') staticPath = '/index.html';

  const filePath = path.join(__dirname, staticPath);

  // Security check to avoid directory traversal and protect data directory
  if (!filePath.startsWith(__dirname) || filePath.startsWith(DATA_DIR)) {
    res.writeHead(403);
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('========================================================');
  console.log('  🚀 เว็บเซิร์ฟเวอร์สื่อการสอน SOLIDWORKS สำหรับ ปวช.1 กำลังทำงาน');
  console.log('  📊 ระบบแบบฝึกหัด & แบบทดสอบ 20 ข้อ + โหมดครูผู้สอน พร้อมใช้งาน');
  console.log('========================================================\n');

  console.log('📌 สำหรับเปิดดูบนเครื่องนี้เอง:');
  console.log(`   👉 http://localhost:${PORT}\n`);

  console.log('📱 ให้นักศึกษาเชื่อมต่อ Wi-Fi เดียวกัน แล้วเปิดดูผ่านลิงก์นี้:');
  const nets = os.networkInterfaces();
  let foundIp = false;
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`   👉 http://${net.address}:${PORT}  (${name})`);
        foundIp = true;
      }
    }
  }
  if (!foundIp) {
    console.log(`   👉 http://127.0.0.1:${PORT}`);
  }

  console.log('\nกด Ctrl + C เพื่อหยุดการทำงานของเซิร์ฟเวอร์');
  console.log('========================================================');
});
