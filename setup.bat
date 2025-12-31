@echo off
REM Real-time Messaging App Setup Script for Windows
REM This script installs all dependencies and sets up the project

echo.
echo 🚀 Setting up Real-time Messaging Application...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed
node --version
npm --version
echo.

REM Install root dependencies
echo 📦 Installing root dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install root dependencies
    pause
    exit /b 1
)
echo.

REM Install server dependencies
echo 📦 Installing server dependencies...
cd server
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install server dependencies
    pause
    exit /b 1
)
cd ..
echo.

REM Install client dependencies
echo 📦 Installing client dependencies...
cd client
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install client dependencies
    pause
    exit /b 1
)
cd ..
echo.

echo ✅ Setup complete!
echo.
echo 🎉 You're ready to start the application!
echo.
echo To run the app:
echo   npm run dev        # Run both client and server
echo.
echo Or run separately:
echo   npm run server     # Start backend (http://localhost:5000)
echo   npm run client     # Start frontend (http://localhost:3000)
echo.
echo 📖 Check README.md for more information
echo.
pause
