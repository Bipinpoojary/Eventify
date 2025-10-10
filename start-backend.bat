@echo off
echo Starting Eventify Backend (Spring Boot)...
echo.
cd springapp
echo Current directory: %CD%
echo.
echo Starting Spring Boot application...
echo Backend will be available at: http://localhost:8080
echo API Documentation: http://localhost:8080/swagger-ui.html
echo.
mvnw.cmd spring-boot:run
pause
