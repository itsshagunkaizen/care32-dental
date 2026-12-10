$ErrorActionPreference = "Stop"

$root = Split-Path $PSScriptRoot -Parent

Set-Location $root

Write-Host "`nCARE 32 - DEPLOYMENT AUDIT" -ForegroundColor Cyan

$required = @(
    "package.json",
    "render.yaml",
    ".gitignore",
    "frontend/package.json",
    "frontend/package-lock.json",
    "frontend/.env.production",
    "backend/package.json",
    "backend/package-lock.json",
    "backend/.env.example"
)

$failed = $false

foreach ($file in $required) {

    if (Test-Path $file) {
        Write-Host "PASS: $file" -ForegroundColor Green
    } else {
        Write-Host "MISSING: $file" -ForegroundColor Red
        $failed = $true
    }
}

if (Get-Command git -ErrorAction SilentlyContinue) {

    git rev-parse --is-inside-work-tree 2>$null | Out-Null

    if ($LASTEXITCODE -eq 0) {

        $tracked = @(git ls-files)

        $sensitive = $tracked | Where-Object {
            (
                $_ -match '(^|/)\.env($|\.)' -and
                $_ -notmatch '(^|/)\.env\.(example|production|development)$'
            ) -or
            $_ -match '\.(pem|key|p12|pfx|bak|log)$' -or
            $_ -match '(^|/)(credentials|secrets)\.json$'
        }

        if ($sensitive) {

            Write-Host "WARNING: Sensitive tracked filenames:" -ForegroundColor Red

            $sensitive | ForEach-Object {
                Write-Host $_
            }

            $failed = $true

        } else {
            Write-Host "PASS: No flagged tracked filenames." -ForegroundColor Green
        }

    } else {
        Write-Host "Git repository not initialized yet." -ForegroundColor Yellow
    }
}

if ($failed) {
    throw "Deployment audit requires attention."
}

Write-Host "`nDEPLOYMENT FILE AUDIT PASSED" -ForegroundColor Green
