@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js 22 is required. & pause & exit /b 1)
echo Clinical Atlas - public literature screening only
set "ATLAS_FREE_ONLY="
set "ATLAS_CLAUDE_FREE="
if /I "%~1"=="all" (
 set "ATLAS_ASK_CLAUDE=YES"
 goto cloud
)
set "ATLAS_ASK_CLAUDE="
if /I "%~1"=="cloud" goto cloud
if /I "%~1"=="packets" goto packets
if /I "%~1"=="local-loop" goto localLoop
echo Running local AI and public literature search. No API keys required.
node tools/local-pipeline.cjs
exit /b %errorlevel%
:packets
node tools/review-packets.cjs
exit /b %errorlevel%
:localLoop
node tools/local-pipeline.cjs --loop
exit /b %errorlevel%
:cloud
echo Gemini and GroqCloud. Claude optional in all mode. Enter skips each key.
choice /C YN /M "Is billing disabled on all selected accounts"
if errorlevel 2 exit /b 0
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $env:ATLAS_FREE_ONLY='YES'; $names=@('GEMINI_API_KEY','GROQ_API_KEY'); if($env:ATLAS_ASK_CLAUDE -eq 'YES'){if((Read-Host 'Claude free API credits available AND paid use blocked? Y to enable, Enter to skip') -eq 'Y'){$env:ATLAS_CLAUDE_FREE='YES'; $names+='ANTHROPIC_API_KEY'}}; foreach($n in $names){ [Environment]::SetEnvironmentVariable($n,$null,'Process'); $s=Read-Host ($n+' (hidden, Enter skips)') -AsSecureString; if($s.Length -ge 20){$c=New-Object System.Management.Automation.PSCredential('atlas',$s); [Environment]::SetEnvironmentVariable($n,$c.GetNetworkCredential().Password,'Process'); $c=$null} elseif($s.Length){Write-Host ($n+' incomplete, skipped')}; $s.Dispose() }; node tools/screen.cjs --check; $screen=$LASTEXITCODE; node tools/review-packets.cjs; if($screen -ne 0){exit $screen}; exit $LASTEXITCODE"
