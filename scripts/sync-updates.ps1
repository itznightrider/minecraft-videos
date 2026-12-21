param(
  [switch]$Check,
  [switch]$SkillsAndVaultOnly,
  [string]$Branch = "main"
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path

$DocsAndSkillsPaths = @(
  "START-HERE.md",
  "UPDATES.md",
  "AGENTS.md",
  "GEMINI.md",
  "CLAUDE.md",
  "README.md",
  ".gitignore",
  ".agents/skills",
  "vault"
)

$CoreCodePaths = @(
  "scripts",
  ".mcp.json",
  "src",
  "public/fonts",
  "public/icons",
  "remotion.config.ts",
  "package.json",
  "package-lock.json"
)

$ImportantPaths = if ($SkillsAndVaultOnly) { $DocsAndSkillsPaths } else { $DocsAndSkillsPaths + $CoreCodePaths }

Push-Location $RepoRoot
try {
  Write-Host "Fetching origin/$Branch..." -ForegroundColor Cyan
  & git fetch origin $Branch --quiet
  if ($LASTEXITCODE -ne 0) { throw "git fetch origin $Branch failed" }

  $behindRaw = (& git rev-list --count "HEAD..origin/$Branch" 2>&1)
  if ($LASTEXITCODE -ne 0) { throw "git rev-list failed: $behindRaw" }
  $behindCount = [int]$behindRaw.Trim()

  $changedImportant = @(& git diff --name-only HEAD "origin/$Branch" -- @ImportantPaths | Where-Object { $_ -and $_.Trim().Length -gt 0 })

  Write-Host "`n=== Latest Remote Updates (origin/${Branch}:UPDATES.md) ===" -ForegroundColor Green
  $prevEAP = $ErrorActionPreference
  $ErrorActionPreference = "Continue"
  $remoteUpdates = & git show ("origin/" + $Branch + ":UPDATES.md") 2>$null
  $showExit = $LASTEXITCODE
  $ErrorActionPreference = $prevEAP
  if ($showExit -eq 0 -and $remoteUpdates) {
    $sepCount = 0
    $printed = 0
    foreach ($line in $remoteUpdates) {
      if ($line.Trim() -eq "---") {
        $sepCount++
        if ($sepCount -ge 2) { break }
      }
      Write-Output $line
      $printed++
      if ($printed -ge 50) { break }
    }
  } else {
    Write-Host "(UPDATES.md not present on origin/$Branch yet)" -ForegroundColor Yellow
  }

  Write-Host "`nCommits behind origin/${Branch}: $behindCount" -ForegroundColor Cyan
  if ($changedImportant.Count -eq 0) {
    Write-Host "All important files are already up to date." -ForegroundColor Green
    return
  }

  Write-Host "Changed important files ($($changedImportant.Count)):" -ForegroundColor Yellow
  foreach ($f in $changedImportant) {
    Write-Host "  - $f"
  }

  if ($Check) {
    Write-Host "`n-Check mode: no local files modified." -ForegroundColor Cyan
    return
  }

  # Files removed upstream cannot be checked out, so only take files that still exist there
  $toCheckout = @(& git diff --name-only --diff-filter=d HEAD "origin/$Branch" -- @ImportantPaths | Where-Object { $_ -and $_.Trim().Length -gt 0 })

  # Back up locally edited files before anything is overwritten
  $edited = @(& git diff --name-only HEAD | Where-Object { $toCheckout -contains $_ -and (Test-Path $_) })
  if ($edited.Count -gt 0) {
    $backupDir = Join-Path $RepoRoot ("local\backup-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
    foreach ($f in $edited) {
      $dest = Join-Path $backupDir $f
      New-Item -ItemType Directory -Path (Split-Path $dest) -Force | Out-Null
      Copy-Item $f $dest -Force
    }
    Write-Host "Saved $($edited.Count) locally edited file(s) to $backupDir" -ForegroundColor Yellow
  }

  $dirtyTracked = @(& git status --porcelain --untracked-files=no | Where-Object { $_ -and $_.Trim().Length -gt 0 })
  if ($dirtyTracked.Count -eq 0 -and -not $SkillsAndVaultOnly -and $behindCount -gt 0) {
    Write-Host "`nClean tracked working tree -> fast-forwarding via git pull --ff-only origin $Branch..." -ForegroundColor Yellow
    & git pull --ff-only origin $Branch
    if ($LASTEXITCODE -ne 0) {
      Write-Host "Fast-forward skipped; selectively checking out only important files..." -ForegroundColor Yellow
      & git checkout "origin/$Branch" -- @toCheckout
      if ($LASTEXITCODE -ne 0) { throw "Selective checkout failed" }
    }
  } else {
    Write-Host "`nSelectively updating ONLY important paths from origin/$Branch (local footage/audio/out/mods untouched)..." -ForegroundColor Yellow
    & git checkout "origin/$Branch" -- @toCheckout
    if ($LASTEXITCODE -ne 0) { throw "Selective checkout failed" }
  }

  $skillsRoot = Join-Path $RepoRoot ".agents\skills"
  if (Test-Path $skillsRoot) {
    Get-ChildItem $skillsRoot -Directory | ForEach-Object {
      $localSkill = Join-Path $_.FullName "SKILL.md"
      if (Test-Path $localSkill) {
        $globalSkillDir = Join-Path $env:USERPROFILE (".gemini\config\skills\" + $_.Name)
        New-Item -ItemType Directory -Path $globalSkillDir -Force | Out-Null
        Copy-Item $localSkill (Join-Path $globalSkillDir "SKILL.md") -Force
        Write-Host "Synced global Antigravity skill -> $globalSkillDir\SKILL.md" -ForegroundColor Green
      }
    }
  }

  if (($changedImportant -contains "package.json") -or ($changedImportant -contains "package-lock.json")) {
    if (Test-Path (Join-Path $RepoRoot "node_modules")) {
      Write-Host "package*.json changed -> updating npm packages..." -ForegroundColor Yellow
      & npm.cmd install
      if ($LASTEXITCODE -ne 0) { Write-Warning "npm.cmd install exited with $LASTEXITCODE; run it manually if needed." }
    } else {
      Write-Host "Note: package*.json changed. Run npm.cmd install (or scripts\setup.ps1) when ready." -ForegroundColor Yellow
    }
  }

  Write-Host "`nImportant updates synced cleanly!" -ForegroundColor Green
} finally {
  Pop-Location
}
