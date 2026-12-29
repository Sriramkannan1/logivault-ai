@echo off
setlocal enabledelayedexpansion
title LogiVaultAI - Setup & Launcher
color 0b

echo ================================================================
echo                   LOGIVAULT AI - SETUP LAUNCHER
echo ================================================================
echo.

:: 1. Check for Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    color 0c
    echo [ERROR] Node.js is NOT installed or not in your PATH!
    echo Please install Node.js (v18 or newer) from: https://nodejs.org
    echo.
    set /p open_node="Do you want to open nodejs.org in your browser? (Y/N): "
    if /i "!open_node!"=="Y" (
        start https://nodejs.org/
    )
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VER=%%i
for /f "tokens=*" %%i in ('npm -v') do set NPM_VER=%%i
echo [OK] Detected Node.js !NODE_VER! and npm !NPM_VER!
echo.

:: 2. Ensure frontend directory exists
if not exist "frontend" (
    color 0c
    echo [ERROR] 'frontend' directory not found!
    echo Please ensure this script is run from the root of LogiVaultAI.
    pause
    exit /b 1
)

:: 3. Ensure frontend/.env exists
if not exist "frontend\.env" (
    if exist "frontend\.env.example" (
        echo [INFO] Restoring frontend/.env from .env.example...
        copy "frontend\.env.example" "frontend\.env" >nul
        echo [OK] Created frontend/.env
    ) else (
        echo [INFO] Generating default frontend/.env...
        echo VITE_LOGIVAULT_API_URL=https://script.google.com/macros/s/AKfycby-dzuW2tBrdIIdNJIe9Jzbt0PnR8ESzLl1S4P-41rDshNrcw2NHmRiPrMp-hWMWqMv/exec > "frontend\.env"
        echo [OK] Generated default frontend/.env
    )
) else (
    echo [OK] frontend/.env configuration verified.
)
echo.

:: 4. Install dependencies if node_modules is missing
if not exist "frontend\node_modules" (
    echo [INFO] Installing frontend dependencies (this may take a minute)...
    pushd frontend
    call npm install
    popd
    if %errorlevel% neq 0 (
        color 0c
        echo.
        echo [ERROR] Failed to install npm dependencies.
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed successfully.
) else (
    echo [OK] Dependencies already installed in frontend\node_modules.
)
echo.

:: 5. Launch Option
echo ================================================================
echo  Select an option:
echo   [1] Start Development Server (Hot Reload, http://localhost:5173)
echo   [2] Build for Production & Preview
echo   [3] Reinstall Clean Dependencies (npm clean install)
echo   [4] Exit
echo ================================================================
set /p choice="Enter your choice (1-4) [Default is 1]: "
if "%choice%"=="" set choice=1

if "%choice%"=="1" (
    echo.
    echo [INFO] Starting Vite Development Server...
    start http://localhost:5173
    pushd frontend
    call npm run dev
    popd
) else if "%choice%"=="2" (
    echo.
    echo [INFO] Building production bundle...
    pushd frontend
    call npm run build
    if %errorlevel% equ 0 (
        echo [OK] Build completed successfully. Starting preview server...
        start http://localhost:4173
        call npm run preview
    ) else (
        color 0c
        echo [ERROR] Build failed.
    )
    popd
) else if "%choice%"=="3" (
    echo.
    echo [INFO] Cleaning node_modules and reinstalling...
    if exist "frontend\node_modules" rmdir /s /q "frontend\node_modules"
    pushd frontend
    call npm install
    popd
    echo [OK] Reinstall completed.
    pause
) else (
    echo Goodbye!
)
