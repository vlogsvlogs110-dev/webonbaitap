$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $appDir
[System.Environment]::SetEnvironmentVariable('ELECTRON_RUN_AS_NODE', '1')
$electron = 'C:\Users\Trung\AppData\Local\Programs\Antigravity IDE\Antigravity IDE.exe'
$vite = Join-Path $appDir 'node_modules\vite\bin\vite.js'
& $electron $vite --host --port 3000
