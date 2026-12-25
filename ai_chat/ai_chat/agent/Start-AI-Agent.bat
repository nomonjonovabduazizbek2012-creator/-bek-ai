@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo AI Agent ishga tushmoqda...
where py >nul 2>nul && (py -3 pc_agent.py) || (python pc_agent.py)
pause
