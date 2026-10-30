@echo off
echo.
echo ========================================
echo  RanubiruAmp Music Player - Local Server
echo ========================================
echo.
echo Starting server at http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
npx http-server -p 8080 -o

pause
