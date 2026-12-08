@echo off
echo Stopping Group 10 local offline servers on ports 8080 and 8000...
powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort 8080,8000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }"
echo Stopped cleanly.
pause
