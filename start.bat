@echo off
setlocal enabledelayedexpansion
title Revive Papers - Local Server
cd /d "%~dp0"

:: If inside outer wrapper directory, navigate to nested project if needed
if not exist "package.json" (
    if exist "revive-papers-main\package.json" (
        cd /d "%~dp0revive-papers-main"
    )
)

echo ========================================================
echo       Revive Papers - Handcrafted Paper & Packaging
echo ========================================================
echo.

:: 1. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in system PATH!
    echo.
    echo To view the website:
    echo 1. Download and install Node.js from: https://nodejs.org/
    echo 2. Once installed, double-click start.bat again.
    echo.
    pause
    exit /b
)

:: 2. Check dependencies
if not exist "node_modules\" (
    echo [1/2] Installing required packages (first-time only)...
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install packages. Please check your internet connection.
        pause
        exit /b
    )
    echo.
)

:: 3. Launch Vite Server
echo [2/2] Launching Revive Papers...
echo The website will automatically open in your default browser once ready.
echo (Press Ctrl + C in this window to stop the server)
echo.

:: Run Vite with auto-open
call npm.cmd run dev -- --open

if %errorlevel% neq 0 (
    echo.
    echo Trying production preview server...
    call npm.cmd run preview -- --open
)

pause
