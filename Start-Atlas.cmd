@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js 22 is required. & pause & exit /b 1)
echo Clinical Atlas - public literature screening only
echo You may skip either key. Never enter passwords or patient information.
echo Verify billing is disabled in BOTH provider dashboards before enabling API calls.
echo Keys are held only for this run. Close this window to finish.
set "ATLAS_FREE_ONLY="
choice /C YN /M "Are all keys you will use on free-only accounts with billing disabled"
if errorlevel 2 goto local
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $env:ATLAS_FREE_ONLY='YES'; foreach($n in 'GEMINI_API_KEY','GROQ_API_KEY'){if(-not [Environment]::GetEnvironmentVariable($n)){ $s=Read-Host ($n+' (hidden, Enter skips)') -AsSecureString; if($s.Length){$c=New-Object System.Management.Automation.PSCredential('atlas',$s); [Environment]::SetEnvironmentVariable($n,$c.GetNetworkCredential().Password,'Process'); $c=$null}; $s.Dispose() }}; node tools/screen.cjs --check"
goto end
:local
node tools/screen.cjs
:end
pause
