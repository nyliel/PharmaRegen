@echo off
setlocal
cd /d "%~dp0"
echo 1 - Original PharmaRegen
echo 2 - Skinhouse-inspired PharmaRegen
echo 3 - Both websites
choice /c 123 /n /m "Open version 1, 2 or 3: "
set "version=%errorlevel%"
if not exist node_modules\.bin\tsx.cmd (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
node scripts/compare.mjs %version%
if not errorlevel 1 exit /b
:failed
pause
