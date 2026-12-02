@echo off
title Portfolio - I Gusti Lanang Gandhi Ananggadhipa
echo =========================================================
echo   Starting Portfolio: I Gusti Lanang Gandhi Ananggadhipa
echo =========================================================

echo.
echo [1/2] Starting Backend (FastAPI - Port 8000)...
pushd "%~dp0backend"
start "Portfolio Backend (FastAPI)" cmd /k "if not exist venv (python -m venv venv) && call venv\Scripts\activate.bat && if not exist venv\Scripts\uvicorn.exe (pip install -r requirements.txt) && uvicorn main:app --reload --port 8000"
popd

echo.
echo [2/2] Starting Frontend (React + Vite - Port 5173)...
pushd "%~dp0frontend"
start "Portfolio Frontend (Vite)" cmd /k "if not exist node_modules (npm install) && npm run dev"
popd

echo.
echo Both servers are starting in separate windows!
echo Open in browser: http://localhost:5173
echo.
pause
