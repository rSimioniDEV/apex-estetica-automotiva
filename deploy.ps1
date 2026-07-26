param(
  [Parameter(Mandatory=$true)][string]$RepoName,
  [string]$CommitMsg = "deploy"
)
$ErrorActionPreference = "Stop"
function Invoke-Step($cmd) {
  & $cmd[0] @($cmd[1..($cmd.Length-1)])
  if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed: $cmd"
    exit 1
  }
}

Write-Host "🚀 Deploying: $RepoName"
Invoke-Step @("git", "add", ".")
Invoke-Step @("git", "commit", "-m", "$CommitMsg")
Invoke-Step @("gh", "repo", "create", "$RepoName", "--public", "--source=.", "--remote=origin", "--push")
Invoke-Step @("vercel", "--prod")
Write-Host "✅ Live!"
