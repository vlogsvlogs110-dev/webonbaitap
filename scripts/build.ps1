$env:ELECTRON_RUN_AS_NODE = "1"
$exe = "C:\Users\Trung\AppData\Local\Programs\Antigravity IDE\Antigravity IDE.exe"
$vite = (Resolve-Path "node_modules\vite\bin\vite.js").Path
Write-Host "Running build with exe: $exe, script: $vite"
$p = Start-Process -FilePath $exe -ArgumentList "`"$vite`" build" -NoNewWindow -Wait -PassThru
Write-Host "ExitCode: $($p.ExitCode)"
