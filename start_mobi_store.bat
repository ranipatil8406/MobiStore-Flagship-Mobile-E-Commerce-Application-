@echo off
title MobiStore E-Commerce Launcher
color 0A
echo =====================================================================
echo          Launching MobiStore Flagship Mobile E-Commerce
echo          MySQL Database: ecommerce_auth_db (Indian Rupees - INR)
echo =====================================================================
echo.

:: 1. Check MySQL Service
echo [1/3] Checking MySQL Service...
net start MySQL84 >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo   - MySQL Service MySQL84 is RUNNING.
) else (
    echo   - MySQL Service MySQL84 is already active or started.
)
echo.

:: 2. Launch Spring Boot Backend
echo [2/3] Starting Spring Boot Backend (Port 8080)...
start "MobiStore Backend (Spring Boot)" cmd /k "cd /d %~dp0RegLogBackendApp && gradlew.bat bootRun || .\mvnw.cmd spring-boot:run"
echo   - Backend server process launched.
echo.

:: 3. Launch React Vite Frontend
echo [3/3] Starting React 19 Frontend (Port 5173)...
start "MobiStore Frontend (Vite)" cmd /k "cd /d %~dp0RegLogFrontendApp && npm run dev"
echo   - Frontend dev server launched.
echo.

echo =====================================================================
echo   Waiting 4 seconds for servers to initialize...
echo =====================================================================
timeout /t 4 /nobreak >nul

echo.
echo Opening browser at http://localhost:5173 ...
start http://localhost:5173

echo.
echo =====================================================================
echo   MobiStore is now running!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:8080
echo.
echo   Demo Login:
echo     Username: demouser
echo     Password: Password123
echo =====================================================================
pause
