# Opens OBS and starts the Minecraft instance directly with the right account. No Python.
# -InstallShortcut only creates the Start menu entry "CPVP Factory" and starts nothing.
param(
  [string]$Instance = "",
  [string]$Account = "",
  [switch]$InstallShortcut
)
$ErrorActionPreference = "Stop"

# Personal defaults live in local/factory.json (not in Git)
$localCfg = Join-Path $PSScriptRoot "..\local\factory.json"
if (Test-Path $localCfg) {
  $cfg = Get-Content $localCfg -Raw | ConvertFrom-Json
  if (-not $Instance) { $Instance = $cfg.instance }
  if (-not $Account) { $Account = $cfg.account }
}
if (-not $Instance) { $Instance = "CPVP-26.3-Fabric" }
$launchArgs = "--launch `"$Instance`""
if ($Account) { $launchArgs += " --profile `"$Account`"" }
$accountText = if ($Account) { "account $Account" } else { "Prism default account" }

$prism = @(
  (Join-Path $env:LOCALAPPDATA "Programs\PrismLauncher\prismlauncher.exe"),
  (Join-Path $env:ProgramFiles "PrismLauncher\prismlauncher.exe")
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $prism) { throw "Prism Launcher not found. Run scripts\setup.ps1 first." }

if ($InstallShortcut) {
  $lnkPath = Join-Path ([Environment]::GetFolderPath("Programs")) "CPVP Factory.lnk"
  $lnk = (New-Object -ComObject WScript.Shell).CreateShortcut($lnkPath)
  $lnk.TargetPath = $prism
  $lnk.Arguments = $launchArgs
  $lnk.WorkingDirectory = Split-Path $prism
  $lnk.IconLocation = "$prism,0"
  $lnk.Save()
  Write-Host "Start menu entry created: CPVP Factory ($Instance, $accountText)" -ForegroundColor Green
  return
}

$obs = Join-Path $env:ProgramFiles "obs-studio\bin\64bit\obs64.exe"
if (Get-Process obs64 -ErrorAction SilentlyContinue) {
  Write-Host "OBS is already running."
} elseif (Test-Path $obs) {
  Start-Process -FilePath $obs -WorkingDirectory (Split-Path $obs)
  Write-Host "OBS started."
} else {
  Write-Warning "OBS not found at $obs"
}

Start-Process -FilePath $prism -WorkingDirectory (Split-Path $prism) -ArgumentList $launchArgs
Write-Host "Minecraft is starting: $Instance, $accountText"
