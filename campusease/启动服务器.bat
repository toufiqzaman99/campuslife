@echo off
chcp 65001 >nul
title CampusEase
cd /d "%~dp0"
echo Starting CampusEase - a free port will be chosen automatically.
echo.

where python >nul 2>nul
if not errorlevel 1 (
    python serve.py
    exit /b
)

where py >nul 2>nul
if not errorlevel 1 (
    py -3 serve.py
    exit /b
)

echo Python was not found.
echo Install Python 3 from https://www.python.org/downloads/
echo or run the server manually with: python -m http.server 8080
pause
