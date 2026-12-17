@echo off
cd /d "%~dp0"
node play.mjs --open
if errorlevel 1 pause
