# Publish project to GitHub (PowerShell)
# Usage: Open PowerShell in this project folder and run: .\publish_to_github.ps1

function Ensure-Command {
    param($Name)
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        Write-Error "$Name is not installed or not on PATH. Install it and re-run this script."
        exit 1
    }
}

# Ensure git is available
Ensure-Command git

# Initialize repo if needed
if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..."
    git init
}

# Add files and commit
git add .
try {
    git commit -m "Initial project upload"
} catch {
    Write-Host "No changes to commit or commit failed; continuing..."
}

# If GitHub CLI is available and authenticated, prefer it
if (Get-Command gh -ErrorAction SilentlyContinue) {
    Write-Host "GitHub CLI detected. Attempting to create repo via gh..."
    try {
        gh repo create CodeAlpha_Language_Translator --public --source . --remote origin --push --confirm
        Write-Host "Repository created and pushed with gh."
        exit 0
    } catch {
        Write-Host "gh create failed or not authenticated. Falling back to manual remote setup."
    }
}

# Fallback: ask for GitHub username and push using HTTPS remote
$username = Read-Host "Enter your GitHub username (or owner for the repo)"
if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Error "Username is required for fallback remote setup. Aborting."
    exit 1
}

$remote = "https://github.com/$username/CodeAlpha_Language_Translator.git"

# Add remote if not present
$existing = git remote
if ($existing -notmatch "origin") {
    git remote add origin $remote
} else {
    Write-Host "Remote 'origin' already exists. Skipping remote add."
}

# Ensure main branch and push
try {
    git branch -M main
} catch {
    # ignore if fails
}

Write-Host "Pushing to $remote ... You may be prompted for credentials (username + PAT)."
& git push -u origin main

Write-Host "Done. If the repo doesn't exist on GitHub, create it manually or use 'gh repo create' and push again."