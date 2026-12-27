@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js 22 is required. & pause & exit /b 1)
echo Clinical Atlas - public literature screening only
echo You may skip any key. Never enter passwords or patient information.
echo Verify billing is disabled in each selected dashboard before enabling API calls.
echo Keys are held only for this run. Close this window to finish.
set "ATLAS_FREE_ONLY="
set "ATLAS_CLAUDE_FREE="
echo GROQ_API_KEY is for GroqCloud, not xAI Grok.
choice /C YN /M "Are all keys you will use on free-only accounts with billing disabled"
if errorlevel 2 goto local
choice /C NY /T 20 /D N /M "Enable Claude ONLY if free API credits are available and paid usage is blocked"
if errorlevel 2 set "ATLAS_CLAUDE_FREE=YES"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $env:ATLAS_FREE_ONLY='YES'; foreach($n in 'GEMINI_API_KEY','GROQ_API_KEY','ANTHROPIC_API_KEY'){if($n -eq 'ANTHROPIC_API_KEY' -and $env:ATLAS_CLAUDE_FREE -ne 'YES'){continue}; if(-not [Environment]::GetEnvironmentVariable($n)){ $s=Read-Host ($n+' (hidden, Enter skips)') -AsSecureString; if($s.Length){$c=New-Object System.Management.Automation.PSCredential('atlas',$s); [Environment]::SetEnvironmentVariable($n,$c.GetNetworkCredential().Password,'Process'); $c=$null}; $s.Dispose() }}; node tools/screen.cjs --check"
goto end
:local
node tools/screen.cjs
:end
pause
