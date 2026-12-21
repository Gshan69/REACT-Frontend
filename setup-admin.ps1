$ErrorActionPreference = 'Stop'
$adminEmail = Read-Host 'Administrator email'
$adminName = Read-Host 'Administrator name (leave blank for Alderbrook Administrator)'
if ([string]::IsNullOrWhiteSpace($adminName)) { $adminName = 'Alderbrook Administrator' }
$securePassword = Read-Host 'Password: 12–128 chars, uppercase + lowercase + number + symbol' -AsSecureString
$pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try {
  $env:ALDERBROOK_ADMIN_EMAIL = $adminEmail
  $env:ALDERBROOK_ADMIN_NAME = $adminName
  $env:ALDERBROOK_ADMIN_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
  Push-Location $PSScriptRoot
  node server.mjs --create-admin
  if ($LASTEXITCODE -ne 0) { throw 'Administrator account setup failed.' }
  Write-Host 'Setup complete. Run start.bat to start the website.'
} finally {
  if ($pointer -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer) }
  Remove-Item Env:ALDERBROOK_ADMIN_EMAIL,Env:ALDERBROOK_ADMIN_NAME,Env:ALDERBROOK_ADMIN_PASSWORD -ErrorAction SilentlyContinue
  Pop-Location
}
