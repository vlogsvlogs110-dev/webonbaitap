@echo off
title Cloud Quiz Web Server - Port 3000
cd /d "%~dp0"
echo ========================================================
echo  DANG KHOI CHAY CLOUD QUIZ APP TAI HTTP://LOCALHOST:3000
echo ========================================================
powershell -NoProfile -ExecutionPolicy Bypass -Command "[System.Environment]::SetEnvironmentVariable('ELECTRON_RUN_AS_NODE', '1'); $psi = New-Object System.Diagnostics.ProcessStartInfo; $psi.FileName = 'C:\Users\Trung\AppData\Local\Programs\Antigravity IDE\Antigravity IDE.exe'; $psi.Arguments = 'node_modules\vite\bin\vite.js --host --port 3000'; $psi.UseShellExecute = $false; $p = [System.Diagnostics.Process]::Start($psi); $p.WaitForExit()"
pause
