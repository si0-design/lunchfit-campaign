@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
  pause
  exit /b 1
)
if not exist "node_modules\next\package.json" (
  echo Installing packages. This runs only once.
  call npm install
  if errorlevel 1 (
    echo Package installation failed. Check the internet connection and try again.
    pause
    exit /b 1
  )
)
echo Starting the dev server. Open the Local address shown below in your browser.
echo Press Ctrl+C to stop.
call npm run dev
pause
