@echo off
title Revive Papers - Local Server
cd /d "%~dp0"

echo ===================================================
echo     Revive Papers - Sustainable Handcrafted Paper
echo ===================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed on this system!
    echo Please download and install Node.js from: https://nodejs.org/
    echo Once installed, double-click this start.bat again.
    echo.
    pause
    exit /b
)

:: Install dependencies if node_modules is missing
if not exist "node_modules\" (
    echo [1/2] First time setup: Installing packages...
    call npm install
    echo.
)

echo [2/2] Launching Revive Papers local server...
echo The website will open in your default browser at http://localhost:3000
echo.

:: Launch browser after 2 seconds
start "" http://localhost:3000

:: Run Vite Dev Server
call npm run dev

pause
