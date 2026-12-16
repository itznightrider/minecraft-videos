$ErrorActionPreference = "Stop"

$repoDir = Split-Path -Parent $PSScriptRoot
$obsDir = "C:\Program Files\obs-studio\bin\64bit"
$obsExe = Join-Path $obsDir "obs64.exe"
$pyExe = "C:\Users\loren\AppData\Local\Programs\Python\Python313\python.exe"
$bridgeScript = Join-Path $PSScriptRoot "mc-desktop-bridge.py"

if (-not (Get-Process obs64 -ErrorAction SilentlyContinue)) {
  if (Test-Path $obsExe) {
    Write-Host "Starting OBS Studio..."
    Start-Process -FilePath $obsExe -WorkingDirectory $obsDir
  } else {
    Write-Warning "OBS Studio not found at $obsExe"
  }
} else {
  Write-Host "OBS Studio is already running."
}

$bridgeUp = $false
try {
  $res = Invoke-RestMethod -Uri "http://127.0.0.1:17492/status" -TimeoutSec 2
  $bridgeUp = $true
  Write-Host "mc-desktop-bridge already running (PID $($res.pid))."
} catch {
  $bridgeUp = $false
}

if (-not $bridgeUp) {
  if (Test-Path $pyExe) {
    Write-Host "Starting mc-desktop-bridge (press F9 anytime for panic-stop)..."
    Start-Process -FilePath "powershell.exe" `
      -WorkingDirectory $repoDir `
      -ArgumentList @("-NoExit", "-Command", "& '$pyExe' '$bridgeScript'")
  } else {
    Write-Warning "Python 3.13 not found at $pyExe"
  }
}

Write-Host ""
Write-Host "Hands-Free Video Factory Ready:"
Write-Host "  1. Open Prism Launcher -> CPVP-26.3-Fabric in windowed mode (F11)."
Write-Host "  2. Select the 'record' scene in OBS Studio."
Write-Host "  3. Press F9 anytime to stop the mouse companion immediately."
