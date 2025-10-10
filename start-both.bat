@echo off
echo Starting Eventify Full-Stack Application...
echo.
echo This will start both backend and frontend applications.
echo.
echo Backend (Spring Boot): http://localhost:8080
echo Frontend (Angular): http://localhost:4200
echo.
echo Starting backend in a new window...
start "Eventify Backend" cmd /k "cd springapp && mvnw.cmd spring-boot:run"
echo.
echo Waiting 10 seconds for backend to start...
timeout /t 10 /nobreak
echo.
echo Starting frontend in a new window...
start "Eventify Frontend" cmd /k "cd angularapp && npm install && npm start"
echo.
echo Both applications are starting...
echo Check the opened windows for any errors.
echo.
pause
