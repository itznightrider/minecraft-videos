param(
  [switch]$IncludeVoiceStudio,
  [switch]$SkipObs
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Write-Host "Setting up minecraft-videos factory at $RepoRoot" -ForegroundColor Cyan

# 1. Ensure directories exist
$dirs = @("mods-26.3", "mcp\flashback", "installers", "public\footage", "public\audio", "public\sfx", "out", "local")
foreach ($d in $dirs) {
  New-Item -ItemType Directory -Path (Join-Path $RepoRoot $d) -Force | Out-Null
}

# 2. Install FFmpeg and Prism Launcher via winget if missing
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Host "Installing FFmpeg (Gyan.FFmpeg)..." -ForegroundColor Yellow
  winget install --id Gyan.FFmpeg --exact --silent --accept-package-agreements --accept-source-agreements
} else {
  Write-Host "FFmpeg already installed." -ForegroundColor Green
}

$prismFound = Get-ChildItem -Path "$env:LOCALAPPDATA\Programs\PrismLauncher", "C:\Program Files\PrismLauncher" -Filter "prismlauncher.exe" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $prismFound) {
  Write-Host "Installing Prism Launcher..." -ForegroundColor Yellow
  winget install --id PrismLauncher.PrismLauncher --exact --silent --accept-package-agreements --accept-source-agreements
} else {
  Write-Host "Prism Launcher already installed." -ForegroundColor Green
}

# Refresh PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# 3. Download Minecraft 26.3 Fabric mods from Modrinth
$modsDir = Join-Path $RepoRoot "mods-26.3"
$slugs = @("fabric-api", "flashback", "sodium", "iris")
foreach ($slug in $slugs) {
  $vers = Invoke-RestMethod -Uri "https://api.modrinth.com/v2/project/$slug/version?loaders=%5B%22fabric%22%5D&game_versions=%5B%2226.3%22%5D" -Headers @{"User-Agent"="minecraft-videos-setup/1.0"} -TimeoutSec 20
  $v = $vers | Select-Object -First 1
  if (-not $v) { throw "No Minecraft 26.3 Fabric version found for $slug" }
  $file = $v.files | Where-Object { $_.primary -eq $true } | Select-Object -First 1
  if (-not $file) { $file = $v.files | Select-Object -First 1 }
  $dest = Join-Path $modsDir $file.filename
  if (-not (Test-Path $dest)) {
    Write-Host "Downloading $slug ($($v.version_number))..."
    curl.exe -L --fail --retry 3 -o $dest $file.url
    if ($LASTEXITCODE -ne 0) { throw "Failed downloading $slug" }
  }
}

# 4. Download MCP mods + Flashback MCP server
$ghAssets = @(
  @{ url = "https://github.com/seetch/flashback-director-mcp/releases/download/v0.2.0/flashback-director-mcp-0.2.0%2Bmc26.3.jar"; dest = (Join-Path $modsDir "flashback-director-mcp-0.2.0+mc26.3.jar") },
  @{ url = "https://github.com/denfry/mcpfabric/releases/download/v1.1.0/mcpfabric-1.1.0%2B26.3.jar"; dest = (Join-Path $modsDir "mcpfabric-1.1.0+26.3.jar") },
  @{ url = "https://github.com/seetch/flashback-director-mcp/releases/download/v0.2.0/flashback-director-mcp.mjs"; dest = (Join-Path $RepoRoot "mcp\flashback\flashback-director-mcp.mjs") }
)
foreach ($item in $ghAssets) {
  if (-not (Test-Path $item.dest)) {
    Write-Host "Downloading $($item.url)..."
    curl.exe -L --fail --retry 3 -o $item.dest $item.url
    if ($LASTEXITCODE -ne 0) { throw "Failed downloading $($item.url)" }
  }
}

# Check OBS Studio (for live GUI/gameplay capture)
if (-not $SkipObs) {
  $obsExe = @("$env:ProgramFiles\obs-studio\bin\64bit\obs64.exe", "${env:ProgramFiles(x86)}\obs-studio\bin\64bit\obs64.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
  if (-not $obsExe) {
    if (Get-Command winget -ErrorAction SilentlyContinue) {
      Write-Host "Installing OBS Studio via winget..." -ForegroundColor Yellow
      & winget install --id OBSProject.OBSStudio --accept-package-agreements --accept-source-agreements
    } else {
      Write-Warning "OBS Studio not found and winget unavailable. Install OBS Studio manually for live capture."
    }
  } else {
    Write-Host "OBS Studio found: $obsExe" -ForegroundColor Green
  }
}

# 5. Optional VoiceStudio installer
if ($IncludeVoiceStudio) {
  $vsDest = Join-Path $RepoRoot "installers\VoiceStudio-0.5.9-win-x64.exe"
  if (-not (Test-Path $vsDest)) {
    Write-Host "Downloading VoiceStudio v0.5.9..." -ForegroundColor Yellow
    curl.exe -L --fail --retry 3 -o $vsDest "https://github.com/VoiceStudio-Labs/VoiceStudio/releases/download/v0.5.9/VoiceStudio-0.5.9-win-x64.exe"
  }
}

# 6. Install npm dependencies, global mcpfabric MCP server & synthesize SFX/BGM
Push-Location $RepoRoot
try {
  Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
  & npm.cmd install
  if ($LASTEXITCODE -ne 0) { throw "npm install failed" }

  Write-Host "Installing mcpfabric-mcp-server globally..." -ForegroundColor Yellow
  & npm.cmd install -g mcpfabric-mcp-server
  if ($LASTEXITCODE -ne 0) { Write-Warning "Global mcpfabric-mcp-server install failed; npx fallback may be slower." }

  Write-Host "Generating SFX WAVs..." -ForegroundColor Yellow
  & node scripts/generate-sfx.mjs
  if ($LASTEXITCODE -ne 0) { throw "generate-sfx failed" }

  Write-Host "Extracting vanilla Minecraft SFX (if local MC assets exist)..." -ForegroundColor Yellow
  & node scripts/extract-mc-sfx.mjs
  if ($LASTEXITCODE -ne 0) { throw "extract-mc-sfx failed" }

  Write-Host "Levelling all SFX to the same loudness..." -ForegroundColor Yellow
  & node scripts/level-sfx.mjs
  if ($LASTEXITCODE -ne 0) { throw "level-sfx failed" }

  Write-Host "Generating 128 BPM background music..." -ForegroundColor Yellow
  & node scripts/generate-bgm.mjs
  if ($LASTEXITCODE -ne 0) { throw "generate-bgm failed" }
} finally {
  Pop-Location
}

Write-Host "`nInstalled. Next: API key, Minecraft and OBS, see .claude\skills\minecraft-videos\setup.md" -ForegroundColor Green
