@echo off
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [ClassFlow] Node.js was not found. Install Node.js 18+ and make sure "node" is in PATH.
  echo Download: https://nodejs.org/
  pause
  exit /b 1
)

echo Starting ClassFlow classroom server...
echo Keep this window open while in class. Press Ctrl+C to stop.
echo.
if "%~1"=="" (node server.js) else (node server.js %~1)
echo.
pause
