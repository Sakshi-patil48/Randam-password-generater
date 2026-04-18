@echo off
ECHO Checking for Node.js...
node -v >nul 2>nul
IF %ERRORLEVEL% EQU 0 (
    ECHO Node.js is already installed.
) ELSE (
    ECHO Node.js not found, installing...
    REM Download and install Node.js
    powershell -Command "Invoke-WebRequest -Uri 'https://nodejs.org/dist/v24.11.1/node-v24.11.1-x64.msi' -OutFile '$env:TEMP\node-installer.msi'"
    msiexec /i "%TEMP%\node-installer.msi" /quiet
    DEL "%TEMP%\node-installer.msi"
    ECHO Node.js installation complete. Please restart your terminal and run this script again to install dependencies.
    pause
    exit /b
)

ECHO Installing project dependencies...
npm install

ECHO Setup complete. You can now run the application using run.bat.
pause

