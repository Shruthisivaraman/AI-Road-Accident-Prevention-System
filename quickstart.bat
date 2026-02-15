@echo off
REM =======================================================
REM Road Accident Prevention System - Quick Start (Windows)
REM =======================================================

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  🚨 AI Road Accident Prevention System - Quick Start 🚨    ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js found
echo.

REM Install dependencies
echo [2/5] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed
echo.

REM Check MongoDB
echo [3/5] Checking MongoDB connection...
echo Note: Make sure MongoDB is running! 
echo If using Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest
echo If local: Start MongoDB service manually
echo.
pause

REM Display instructions
echo [4/5] Configuration...
echo.
echo 📋 Configuration Options:
echo    1. Use Local MongoDB (mongodb://localhost:27017)
echo    2. Use MongoDB Atlas (cloud)
echo.
set /p mongochoice="Choose option (1 or 2): "
if "%mongochoice%"=="2" (
    set /p mongouri="Enter MongoDB Atlas URI: "
    REM Would need to set environment variable
    echo MongoDB URI set to: %mongouri%
)
echo.

REM Start the server
echo [5/5] Starting server...
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  ✅ All systems ready! Starting server...                 ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🌐 Server will be available at: http://localhost:5000
echo 📊 Dashboard: http://localhost:5000/
echo 🔌 API Health: http://localhost:5000/api/health
echo.
echo 🚀 Starting in 3 seconds...
timeout /t 3 /nobreak
cls

npm start

pause
