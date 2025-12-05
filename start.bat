@echo off
echo Starting UrbanPulse application...
echo.
echo This script will start both the frontend and backend servers.
echo.
echo Press Ctrl+C to stop the servers.
echo.

start cmd /k "cd frontend && npm run dev"
start cmd /k "cd backend && npm run dev"

echo Servers started successfully!
echo.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5001
echo.
