@echo off
setlocal
set "GAME=http://localtest.me:3214/game#portrait"
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%EDGE%" (
 start "" "%EDGE%" --app="%GAME%" --window-size=480,895
) else if exist "%CHROME%" (
 start "" "%CHROME%" --app="%GAME%" --window-size=480,895
) else (
 start "" "%GAME%"
)
