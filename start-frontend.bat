@echo off
echo ========================================
echo Starting Aura Frontend (React + Vite)
echo ========================================
echo.

cd frontend

echo Installing dependencies...
call npm install

echo.
echo ========================================
echo Starting Vite dev server...
echo ========================================
echo.
call npm run dev

pause
