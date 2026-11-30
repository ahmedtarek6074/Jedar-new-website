<#
.SYNOPSIS
  Build and deploy the Jedar website to production (Vercel via GitHub).

.DESCRIPTION
  Vercel is connected to the GitHub repo, so every push to "main" creates a
  production deployment automatically. This script:
    1. builds the site,
    2. commits any pending changes,
    3. pushes to origin/main,
    4. waits for the Vercel deployment to finish and prints its URL.

.EXAMPLE
  .\deploy.ps1
  .\deploy.ps1 -Message "Add new Egypt projects"
  .\deploy.ps1 -SkipBuild -NoWait
#>
[CmdletBinding()]
param(
  [string]$Message = "",
  [switch]$SkipBuild,
  [switch]$NoWait
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

$Repo   = 'ahmedtarek6074/Jedar-new-website'
$Branch = 'main'
$Live   = 'https://www.jedar-arch.com/'
$Owner  = $Repo.Split('/')[0]
$Name   = $Repo.Split('/')[1]

function Write-Step($n, $total, $text) {
  Write-Host ""
  Write-Host ("[{0}/{1}] {2}" -f $n, $total, $text) -ForegroundColor Cyan
}

function Get-LiveAssetHash {
  try {
    $url = $Live + '?deploycheck=' + [Guid]::NewGuid().ToString('N')
    $html = (Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 20).Content
    $m = [regex]::Match($html, 'assets/(index-[A-Za-z0-9_-]+\.js)')
    if ($m.Success) { return $m.Groups[1].Value }
  } catch { }
  return $null
}

function Get-VercelStatus($sha) {
  try {
    $s = Invoke-RestMethod -Uri ("https://api.github.com/repos/{0}/commits/{1}/status" -f $Repo, $sha) `
      -Headers @{ 'User-Agent' = 'jedar-deploy' } -TimeoutSec 20
    $vercel = $s.statuses | Where-Object { $_.context -eq 'Vercel' } | Select-Object -First 1
    if ($vercel) { return [pscustomobject]@{ State = $vercel.state; Url = $vercel.target_url; Description = $vercel.description } }
    return [pscustomobject]@{ State = $s.state; Url = ''; Description = '' }
  } catch { }
  return $null
}

Write-Host "Jedar deployment" -ForegroundColor Yellow
Write-Host ("Repo: {0}  |  Branch: {1}  |  Site: {2}" -f $Repo, $Branch, $Live)

# 1. Install dependencies on a fresh clone
Write-Step 1 4 "Checking dependencies"
if (-not (Test-Path 'node_modules')) {
  Write-Host "node_modules missing - running npm ci..."
  npm ci
  if ($LASTEXITCODE -ne 0) { throw "npm ci failed." }
} else {
  Write-Host "Dependencies present."
}

# 2. Production build
Write-Step 2 4 "Building production bundle"
if ($SkipBuild) {
  Write-Host "Skipped (-SkipBuild)."
} else {
  npm run build
  if ($LASTEXITCODE -ne 0) { throw "Build failed - nothing was committed or pushed." }
  if (-not (Test-Path 'dist/index.html')) { throw "dist/index.html not found after build." }
  $m = [regex]::Match((Get-Content 'dist/index.html' -Raw), 'assets/(index-[A-Za-z0-9_-]+\.js)')
  $LocalHash = if ($m.Success) { $m.Groups[1].Value } else { 'unknown' }
  Write-Host ("Build OK. Bundle: {0}" -f $LocalHash) -ForegroundColor Green
}

# 3. Commit pending changes
Write-Step 3 4 "Committing changes"
git add -A
$pending = git status --porcelain
if ($pending) {
  $subject = if ($Message) { $Message } else { 'Deploy ' + (Get-Date -Format 'yyyy-MM-dd HH:mm') }
  git commit -m $subject
  if ($LASTEXITCODE -ne 0) { throw "git commit failed." }
  $committed = $true
  Write-Host ("Committed: {0}" -f $subject) -ForegroundColor Green
} else {
  $committed = $false
  Write-Host "Working tree is clean - no new commit."
}

# 4. Push (Vercel deploys every push to main)
Write-Step 4 4 "Pushing to GitHub"
$before = (git rev-parse HEAD).Trim()
git push origin $Branch
if ($LASTEXITCODE -ne 0) { throw "git push failed. Check your GitHub credentials." }
$after = (git rev-parse HEAD).Trim()

if (-not $committed) {
  $remote = (git rev-parse "origin/$Branch").Trim()
  if ($before -eq $remote -and -not $Message) {
    Write-Host "Nothing new to deploy - GitHub and production are already up to date." -ForegroundColor Yellow
    Write-Host ("Live: {0}" -f $Live) -ForegroundColor Green
    if (-not $NoWait) {
      $liveHash = Get-LiveAssetHash
      if ($liveHash) { Write-Host ("Live bundle: {0}" -f $liveHash) }
    }
    exit 0
  }
}

Write-Host ("Pushed {0}" -f $after.Substring(0, 7)) -ForegroundColor Green

if ($NoWait) {
  Write-Host "Not waiting for Vercel (-NoWait). Watch: https://vercel.com/ahmed-tareks-projects-ebdf69df/jedar-new-website" -ForegroundColor Yellow
  exit 0
}

# Wait for Vercel deployment status on the pushed commit
Write-Host ""
Write-Host "Waiting for Vercel to build and deploy (up to ~6 minutes)..." -ForegroundColor Cyan
$deadline = (Get-Date).AddMinutes(6)
$lastState = ''
while ((Get-Date) -lt $deadline) {
  $st = Get-VercelStatus $after
  if ($st) {
    if ($st.State -ne $lastState) {
      Write-Host ("  Vercel: {0} {1}" -f $st.State, $st.Description)
      $lastState = $st.State
    }
    if ($st.State -eq 'success') {
      Write-Host ""
      Write-Host "Deployment complete." -ForegroundColor Green
      if ($st.Url) { Write-Host ("Build log: {0}" -f $st.Url) }
      $liveHash = Get-LiveAssetHash
      if ($liveHash) { Write-Host ("Live bundle: {0}" -f $liveHash) }
      Write-Host ("Live site:  {0}" -f $Live) -ForegroundColor Green
      exit 0
    }
    if ($st.State -eq 'failure' -or $st.State -eq 'error') {
      Write-Host "Deployment failed. Open the build log above." -ForegroundColor Red
      exit 1
    }
  }
  Start-Sleep -Seconds 10
}

Write-Host "Timed out waiting for Vercel. The build usually finishes in 1-2 minutes." -ForegroundColor Yellow
Write-Host "Check: https://vercel.com/ahmed-tareks-projects-ebdf69df/jedar-new-website"
exit 0
