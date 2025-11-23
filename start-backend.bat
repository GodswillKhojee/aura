@echo off
echo ========================================
echo Starting Aura Backend (Django)
echo ========================================
echo.

cd backend

echo Installing dependencies...
pip install -r requirements.txt

echo.
echo Running migrations...
python manage.py migrate

echo.
echo ========================================
echo Starting Django server on port 8000...
echo ========================================
echo.
python manage.py runserver

pause
