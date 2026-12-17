@echo off
chcp 65001 > nul
title ระบบแชร์สไลด์การสอน SOLIDWORKS (ปวช.1)
cd /d "%~dp0"
echo กำลังเริ่มต้นระบบเว็บเซิร์ฟเวอร์...
node start_server.js
pause
