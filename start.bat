@echo off
title LogiVaultAI - Development Server
cd /d "%~dp0frontend"
start http://localhost:5173
npm run dev
