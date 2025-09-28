@echo off
echo Starting Calculator App...

REM Start Flask API in a new window
start cmd /k "cd api && run_api.bat"

REM Wait for Flask API to start
timeout /t 5

REM Start Next.js frontend
npm run dev 