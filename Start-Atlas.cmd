@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js 22 is required. & pause & exit /b 1)
echo Clinical Atlas - public literature screening only
set "ATLAS_FREE_ONLY="
set "ATLAS_CLAUDE_FREE="
if /I "%~1"=="cloud" goto cloud
echo Running local AI and public literature search. No API keys required.
node tools/screen.cjs
exit /b %errorlevel%
:cloud
echo Optional Gemini and GroqCloud only. Enter skips each key.
choice /C YN /M "Is billing disabled on all selected accounts"
if errorlevel 2 exit /b 0
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $env:ATLAS_FREE_ONLY='YES'; foreach($n in 'GEMINI_API_KEY','GROQ_API_KEY'){ [Environment]::SetEnvironmentVariable($n,$null,'Process'); $s=Read-Host ($n+' (hidden, Enter skips)') -AsSecureString; if($s.Length -ge 20){$c=New-Object System.Management.Automation.PSCredential('atlas',$s); [Environment]::SetEnvironmentVariable($n,$c.GetNetworkCredential().Password,'Process'); $c=$null} elseif($s.Length){Write-Host ($n+' incomplete, skipped')}; $s.Dispose() }; node tools/screen.cjs --check; exit $LASTEXITCODE"
