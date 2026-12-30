param(
  [Parameter(Mandatory)][string]$KeyFile,
  [ValidateRange(1, 99)][int]$MinPercent = 20,
  [switch]$Report
)

$ErrorActionPreference = 'Stop'
$AlertExit = 0
$OkExit = 1
$FailureExit = 2
$SubscriptionUrl = 'https://api.elevenlabs.io/v1/user/subscription'

function Stop-WithFailure([string]$Message) {
  [Console]::Error.WriteLine($Message)
  exit $FailureExit
}

trap { Stop-WithFailure "erro inesperado: $_" }

if (-not (Test-Path -LiteralPath $KeyFile -PathType Leaf)) { Stop-WithFailure 'arquivo da chave nao encontrado' }
$key = "$(Get-Content -Raw -LiteralPath $KeyFile)".Trim().TrimStart([char]0xFEFF)
if (-not $key) { Stop-WithFailure 'arquivo da chave vazio' }

try {
  $subscription = Invoke-RestMethod -Uri $SubscriptionUrl -Headers @{ 'xi-api-key' = $key } -TimeoutSec 30
} catch {
  $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
  if ($status -in 401, 403) {
    if ($Report) { "chave recusada (HTTP $status)" }
    exit $AlertExit
  }
  Stop-WithFailure "falha ao ler o saldo: $($_.Exception.Message)"
}

if (-not ($subscription.character_limit -gt 0)) { Stop-WithFailure 'resposta sem limite de creditos' }

$remaining = $subscription.character_limit - $subscription.character_count
$percent = [math]::Round(100 * $remaining / $subscription.character_limit, 1)

if ($Report) {
  $renewal = [DateTimeOffset]::FromUnixTimeSeconds($subscription.next_character_count_reset_unix).ToLocalTime().ToString('dd/MM/yyyy')
  "plano $($subscription.tier): $remaining de $($subscription.character_limit) creditos restantes ($percent%), renova em $renewal"
}

if ($percent -lt $MinPercent) { exit $AlertExit }
exit $OkExit
