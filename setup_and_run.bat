@echo off
title SynaxLab Launcher
echo ==========================================
echo   SynaxLab PC Builder - Full Stack Setup
echo ==========================================

REM Check Node
call npm -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed.
    pause
    exit /b
)

echo [1/4] Installing Client Dependencies...
call npm install
if %errorlevel% neq 0 exit /b

echo.
echo [2/4] Installing Server Dependencies...
cd server
call npm install
cd ..

echo.
echo [3/4] Initializing Database (SQLite)...
cd server
call npx prisma db push
echo Seeding data...
call npm run seed
cd ..

echo.
echo [4/4] Starting Services...
echo.
echo Client: http://localhost:5173
echo Server: http://localhost:3000
echo.

REM Start Server in Background
start "SynaxLab Backend" cmd /c "cd server && npm start"

REM Start Client
call npm run dev

pause
