# RanubiruAmp Music Player - Local Server Launcher
# PowerShell Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " RanubiruAmp Music Player - Local Server" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting server at http://localhost:8080" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Change to script directory
Set-Location -Path $PSScriptRoot

# Start HTTP server and open browser
npx http-server -p 8080 -o

Read-Host "Press Enter to exit"
