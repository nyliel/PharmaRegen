@echo off
setlocal
cd /d "%~dp0"
set "PORT=4371"
set "CLINIC_TEST="
set "CLINIC_DATABASE_URL="
set "CLINIC_KEY="
if not exist "node_modules\.bin\tsx.cmd" (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
if not exist "dist-ssr\ssr.js" (
  call npm.cmd run build
  if errorlevel 1 goto failed
)
echo Private preview. Keep this window open while showing the clinic.
echo Open http://127.0.0.1:4371/portal
node --import tsx index.ts
if not errorlevel 1 exit /b
:failed
echo Check whether the preview is already open on port 4371.
pause
