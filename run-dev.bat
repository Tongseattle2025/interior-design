@echo off
setlocal
cd /d %~dp0

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm not found. Please install Node.js and npm, then re-run this script.
  pause
  exit /b 1
)

echo Starting dev server at http://localhost:3001
pushd server
if not exist .env (
  echo OPENAI_API_KEY=your_openai_key_here> .env
  echo PORT=3001>> .env
  echo Created server\.env. Edit it to set your real OPENAI_API_KEY.
)

if not exist node_modules (
  echo Installing dependencies...
  call npm install
)

start http://localhost:3001
call npm run dev
popd
endlocal


