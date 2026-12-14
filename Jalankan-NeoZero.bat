@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title NeoZero - Zero Latency, Zero Problem
cd /d "%~dp0"
set PORT=8080
set PY=
where py >nul 2>nul && set PY=py
if not defined PY ( where python >nul 2>nul && set PY=python )
echo.
echo  =====================================================
echo    NeoZero - Zero Latency, Zero Problem
echo  =====================================================
if not defined PY (
  echo  Python tidak ditemukan, membuka index.html langsung...
  start "" "%~dp0index.html"
  echo  Tip: install Python dari python.org agar bisa dibuka juga dari HP.
  pause
  exit /b
)
echo.
echo  Laptop / PC  : http://localhost:%PORT%
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  set "IP=%%a"
  set "IP=!IP: =!"
  echo  HP (satu Wi-Fi): http://!IP!:%PORT%
)
echo.
echo  Tekan Ctrl+C untuk menghentikan server.
echo.
start "" http://localhost:%PORT%
%PY% -m http.server %PORT%
