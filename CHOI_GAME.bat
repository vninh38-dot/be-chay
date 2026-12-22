@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Game Be Chay
node server.mjs
if errorlevel 1 pause
