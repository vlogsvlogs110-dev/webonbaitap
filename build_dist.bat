@echo off
title Build Cloud Quiz App for Netlify
cd /d "%~dp0"
set ELECTRON_RUN_AS_NODE=1
echo ========================================================
echo  DANG DONG GOI BUILD DIST MOI NHAT CHO NETLIFY...
echo ========================================================
"C:\Users\Trung\AppData\Local\Programs\Antigravity IDE\Antigravity IDE.exe" "node_modules\vite\bin\vite.js" build
echo.
echo ========================================================
echo  DA BUILD THANH CONG! THU MUC DIST DA DUOC CAP NHAT MOI!
echo ========================================================
pause
