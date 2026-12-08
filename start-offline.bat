@echo off
setlocal enabledelayedexpansion
title Group 10 Offline Runner - Exact Vercel Site (http://127.0.0.1:8080/)
color 0A

cd /d "%~dp0"

echo ===============================================================================
echo          GROUP 10 - 100%% OFFLINE LOCAL RUNNER (EXACT VERCEL SITE)
echo                   URL: http://127.0.0.1:8080/ (No Internet)
echo ===============================================================================
echo.

REM 1. Locate php.exe (PATH, WinGet PHP 8.3, XAMPP, or C:\php)
set "PHP_EXE="
for /f "delims=" %%P in ('where php 2^>nul') do if not defined PHP_EXE set "PHP_EXE=%%P"
if not defined PHP_EXE if exist "C:\Users\vaibh\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe" (
    set "PHP_EXE=C:\Users\vaibh\AppData\Local\Microsoft\WinGet\Packages\PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe\php.exe"
)
if not defined PHP_EXE if exist "C:\xampp\php\php.exe" set "PHP_EXE=C:\xampp\php\php.exe"
if not defined PHP_EXE if exist "C:\php\php.exe" set "PHP_EXE=C:\php\php.exe"

if not defined PHP_EXE (
    echo [ERROR] Could not locate php.exe! Install PHP 8.2+ or XAMPP and add it to PATH.
    pause
    exit /b 1
)

for %%I in ("%PHP_EXE%") do set "PHP_DIR=%%~dpI"
set "PATH=%PHP_DIR%;%PATH%"
echo [OK] Using PHP: %PHP_EXE%

REM 2. Stop any previously running servers on ports 8080 or 8000 (including old Laravel processes)
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 8080,8000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }" >nul 2>&1

echo.
echo [READY] Launching http://127.0.0.1:8080/ in your browser...
echo   - Exact Vercel Site (Main App + Hub + phpMyAdmin) : http://127.0.0.1:8080/
echo   - Laravel Hub (same as Vercel /laravel)           : http://127.0.0.1:8080/laravel
echo   Keep THIS window open while testing. Close it or press Ctrl+C to stop.
echo ===============================================================================
echo.

REM Open browser after 2 seconds while PHP serves cleanly in this foreground window
start "" /B cmd /c "ping -n 3 127.0.0.1 >nul && start http://127.0.0.1:8080/"
"%PHP_EXE%" -S 0.0.0.0:8080 router.php
pause
