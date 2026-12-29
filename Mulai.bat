@echo off
cd /d "%~dp0"
set "PORT=3214"
node server.mjs --open
if errorlevel 1 pause
