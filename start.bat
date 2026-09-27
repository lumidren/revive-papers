@echo off
title Revive Papers - Local Server
cd /d "%~dp0"

:: If inside wrapper folder, move into project directory
if not exist "package.json" if exist "revive-papers-main\package.json" cd /d "%~dp0revive-papers-main"

echo ========================================================
echo       Revive Papers - Handcrafted Paper and Packaging
echo ========================================================
echo.

:: 1. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in system PATH!
    echo.
    echo Please install Node.js from https://nodejs.org/ to run the site.
    echo.
    pause
    exit /b
)

:: 2. Check dependencies
if not exist "node_modules\" (
    echo [1/2] Installing required packages...
    call npm.cmd install
    echo.
)

:: 3. Launch Vite Server
echo [2/2] Launching Revive Papers local server...
echo The website will automatically open in your default browser once ready.
echo To stop the server, press Ctrl + C in this window.
echo.

:: Run Vite with auto-open
call npm.cmd run dev -- --open

pause
