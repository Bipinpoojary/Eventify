@echo off
echo Starting Eventify Frontend (Angular)...
echo.
cd angularapp
echo Current directory: %CD%
echo.
echo Installing dependencies (if needed)...
npm install
echo.
echo Starting Angular development server...
echo Frontend will be available at: http://localhost:4200
echo.
npm start
pause
