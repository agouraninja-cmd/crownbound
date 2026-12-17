@echo off
cd /d "%~dp0"
node play.mjs --open --campus
if errorlevel 1 pause
