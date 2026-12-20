## Current checkpoint • 20 December 2026
Continue from this tree. Content commit ddc727f follows fever commit fe68e04 and restored handoff 6e52650 on 54985fc. The older queue and counts below are historical. Use git log for the latest documentation commit.

| Topic ID | Passages | Mapped fields out of 310 |
|---|---:|---:|
| 4 Leptospirosis | 29 | 61 |
| 2 Chikungunya | 30 | 65 |
| 0 Dengue | 26 | 47 |
| 1 Malaria | 28 | 49 |
| 135 Postpartum haemorrhage | 31 | 92 |

All five have 15 groups. Of 565 entries, 22 have all groups, 45 have partial expansions and 498 are concise. The 310 fields are an inventory. Check PROGRESS.json for actual mappings. No independent clinician sign-off. Static checks found zero errors, 357 warnings and 4,634 missing validation sections across the catalog. Windows Edge tests passed in both builds alongside validation and guarded intake. No new full live URL audit.

Next expand 131 (D&C as a procedure), 133 and 134, then remaining obstetric and paediatric entries. Continue item-level review of all fever chapters and 135. Verify local drug formulations, renal and paediatric limits, institutional haemorrhage protocols and source accessibility before extending regimens. Preserve the India versus US distinction for severe malaria. Images and authenticated exam questions remain open. Keep deferred ID 3 and 5 drafts outside Git. Never import model output as evidence. No parallel chats or subagents. No push.

# Clinical Atlas India | 20 December 2026

## Original handoff history
Uploaded 77-file snapshot labelled 54985fc lacked Git history. This working copy has a synthetic baseline. Never merge its Git history into your actual checkout. The outer patch carries the file changes. Both HTML builds already include selected educational passages. Do not import the original batches again.
- Enteric fever 3 grew from 20 to 32 rows. 68 distinct checklist mappings. Added SEFI and ICMR context, carrier biology, surgery, neonatal exclusions, vaccine policy and original questions. The WHO policy is not evidence of Indian programme adoption.
- Scrub typhus 5 grew from 19 to 28 rows. 60 mappings. Added examination and trial questions, clinical reasoning and prevention. Corrected intake title. INTREST measured a composite endpoint. Mortality alone was similar.
- All original rows retained and assigned reading groups. 17 grouped chapters, 49 other expanded and 499 concise. No independent clinician sign-off. 357 validator warnings and 4640 missing sections remain. Syntax checks do not prove live URL availability. Use quality/link-audit.json and TASKS.md for outstanding audits. No live website deployment.
- Outer Review folder contains only the remaining 26 and 16 candidates. All are drafts, including overlapping material. Keep outside Git. Reconcile by heading and meaning, verify source support and checklist mappings. Do not apply append JSON with apply-chapter. Priorities include child dosing ceilings, pregnancy, organ adjustments, special populations, severity pathways and local guidance. Use the canonical combined content files for chapter application.
- Structural and intake tests passed. Browser test pending because Chromium binary was absent. Run node tests/ui.cjs with Playwright and Edge in Windows or set ATLAS_TEST_BROWSER to an installed compatible executable. Test both builds. Use synthetic records only.

## Local access
For actual PowerShell, open the existing Atlas7 folder in a local Windows Codex session. Run the read-only access check below there. A cloud chat can use the ZIP but cannot acquire Windows access from it. Do not share tokens, vaults, browser profiles or patient records.
~~~powershell
Get-Location
git status --short
git log -1 --oneline
git remote
node --version
node -p "require.resolve('playwright')"
Invoke-RestMethod -Uri http://127.0.0.1:11434/api/tags -TimeoutSec 3
~~~
Only PaperPilot was visible to the GitHub connection. Confirm the correct private Atlas repository exists and grant ChatGPT GitHub connector access to it. Recheck repository identity before any sync. No remote was created or changed. Keep Ollama on loopback. If installed, try qwen2.5-coder:3b first for nonclinical classification and formatting only. Avoid model calls when scripts suffice.
