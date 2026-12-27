## 27 December 2026 | VT and hypoglycaemia priority expansion
Ventricular tachycardia (1043): first explicit chapter, 28 passages, 79/310 mapped fields; hypoglycaemia (1116): 29 passages replacing 7, 88/310 fields. Both cover all 15 reading groups. AHA 2025 pulse and electrical cardioversion algorithms and ALS sections distinguish pulseless, unstable monomorphic, and sustained polymorphic VT; ADA 2026, JBDS 2023 adult inpatient, ICMR 2022 T1DM workflow, Endocrine Society diagnostic guideline and product labels distinguish severity, rescue route, recurrence and critical samples. Seven additional limited evidence checks (23 current, none stale); no independent clinical sign-offs. Catalog 565, 79 expanded, 38 grouped, 41 partial, 486 concise; 4514 missing legacy sections, 344 warnings, zero structural errors. Tests passed: validation, audit, import, local screening/routing, review packets, claim ledger and desktop/standalone UI. Loopback Ollama response from Qwen Coder 3B was incomplete/overlapping; discarded grouping and used deterministic checks. No paid API calls. Parent 2238e30. Next snakebite and septic shock; broader priority queue remains. Adult-focused educational passages need further prescribing, local formulary, paediatric/obstetric and independent clinical verification.

## 27 December 2026 | VF and DKA priority expansion
Adult ventricular fibrillation (1044): 28 passages; DKA (215): 29 passages replacing 9. Both cover all 15 reading groups, 83 and 89 of 310 mapped fields respectively. Primary AHA 2025 adult resuscitation algorithms, ADA 2026 hospital standards, 2024 adult hyperglycemic crises consensus, and older Indian workflows checked through connected web retrieval; explicit ICMR versus updated DKA threshold differences. New ledger entries for adult defibrillation/medication and DKA potassium, resolution and transition; 16 current limited claim checks, no independent clinician approvals. 565 topics, 78 expanded, 36 grouped, 42 partial, 487 concise; 4527 missing legacy sections, 344 warnings, zero structural errors. Tests passed: validation, audit, intake, screening, routing, packets, claim ledger and UI. Product-specific, pediatric/obstetric and remaining medical claims require further independent review. No paid API calls. Managed direct network remains restricted; cached research leads only. Parent 33e4341. Next priority VT, hypoglycaemia, snakebite, septic shock; continue existing queue.

## 27 December 2026 | Claim-specific evidence ledger
Added quality/claim-review.json with ten limited source checks across PPH, pre-eclampsia/eclampsia, bradyarrhythmias, anaphylaxis and STEMI. Each records the checked scope, source URL, exact locator/access type, finding, date, and hash of the current passage plus resolved citation labels/URLs. Two PPH entries rely on indexed WHO guideline excerpts because direct NCBI page retrieval presented a browser challenge; retain that limitation. NICE magnesium regimen and DailyMed myasthenia contraindication verified against retrieved authoritative text. Added tools/check-evidence.cjs (option --strict flags outdated records) and tests/check-evidence.cjs; detects edited passages/citations and rejects clinician sign-off claims. Review packets now include matching or stale claim records; all ten current, independent clinician approvals zero. Structural, validation, import, audit, local routing and evidence tests passed. Parent 1b607f9; medical catalog counts unchanged from STEMI checkpoint. Next VF and DKA expansion, broader obstetric evidence and unresolved clinical checks. Managed direct network still EACCES; connected web retrieval used for checked sources. No paid calls, no consumer ChatGPT automation.

## 27 December 2026 | Local review packet pipeline
After verified STEMI checkpoint 4b25ccd, added tools/review-packets.cjs and tools/local-pipeline.cjs. Packet generation uses deterministic digest/query/selection checks and copies flagged passages, linked regimen and emergency content, missing checklist fields and public bibliography metadata to ignored, content-addressed review JSON. Cached results from changed chapters remain historical leads, never current claim evidence. Live local run: 33 packets (26 current discovery leads, 7 historical), all pending verification. 36 screening jobs (33 ranked by local Qwen, 3 failed discovery). Re-running packets is idempotent. Updated Start-Atlas.cmd: default runs a keyless local batch, 'local-loop' repeats while actual screening progress occurs (up to safety limit), 'packets' refreshes cached packets only; cloud/all modes still require free-only explicit gates and produce packets after screening. Local environment strips all provider credentials. Loop tested with real EACCES on Europe PMC, exited cleanly without consuming attempts or paying for calls. Simulated key removal, query/hash, stale source, bounds, deterministic packet and progress-key tests passed. Current catalog 565, 77 expanded, 34 explicit 15-group records, 43 other partial, 488 concise, 4540 missing legacy sections, 344 warnings, 372 flagged rows, 0 structural errors and 0 independent clinician approvals. Next primary verification and VF/DKA expansion; PPH/pre-eclampsia remain priority audits. Local title rankings and packets are research aids only. Do not automate consumer ChatGPT or assume separate agents are free; no cloud calls or subagents used.

## 27 December 2026 | STEMI priority expansion and safety reconciliation
ID 100 expanded from 8 to 29 teaching passages, all 15 groups, 87 of 310 fields mapped. Checked January 2026 ICMR STEMI STW (including visual PDF), ACC/AHA 2025, ESC 2023, NICE NG185, Fourth MI Definition education and official TNKase, RETAVASE, Activase, nitroglycerin and clopidogrel labels. Added reperfusion/transfer clocks, ECG, post-lysis assessment, shock, pharmacology, risks, rehabilitation and original MCQs. Flagged ICMR incomplete tenecteplase weight list, incorrect/ambiguous reteplase and alteplase units, and ambiguous shock PCI wording; verified current product label and guideline distinctions. Fibrinolytic unit safety is especially important; no clinician sign-off. Full agent-specific anticoagulant, P2Y12, special-population dosing and epidemiology still need review. 565 topics, 77 expanded, 34 grouped, 43 partial, 488 concise; 3803 field links, 4540 missing sections, 344 warnings, 0 structural errors, 0 independent sign-offs. Validation, audit, research intake, screening tests, standalone and desktop UI passed. Parent 108ea198. Next VF, DKA and obstetric emergency source audits. Preserve prior export and ignored cache; current working subset new-chat-6/Atlas. No paid cloud calls.

## 27 December 2026 | Anaphylaxis priority expansion
ID 645 has its first explicit chapter: 28 passages, all 15 reading groups, 91 of 310 curriculum fields mapped. Checked WAO 2020, RCUK 2021, NICE NG258 (2026, including new risk-based observation/admission criteria), Indian MoHFW AEFI 2024, MSD September 2026, AAAAI/ACAAI 2023 practice-parameter guide and DailyMed product label. Adult IM dosing, separate weight-based guidance, differential, tryptase, life-threatening features, refractory escalation, discharge, AEFI and original exam cases. Pediatric/neonatal detailed dosing, infusion preparation, epidemiology and special-population gaps remain for review. 565 catalog topics unchanged; 77 expanded, 33 with 15 groups, 44 partial and 488 concise. 3716 field links, 4543 missing legacy sections, 344 warnings, zero errors and zero independent clinician sign-offs. This is educational content with source checks, not clinician-approved care. Both HTML variants match after regeneration. Intake dry run; structural, import, audit, routing and UI checks. Source-only checkpoint parent 7a31bff. Next STEMI, VF, DKA, plus PPH and pre-eclampsia evidence audits. No paid API use. Local cache remains ignored. Managed shell denied Europe PMC HTTPS; connected web lookup used for primary sources.

## 27 December 2026 | Bradyarrhythmias priority expansion
ID 96 now has 28 teaching passages (was 7), all 15 explicit groups, 89 of 310 checklist fields mapped. Verified ICMR/DHR printed Jan 2025 workflow, AHA 2025 adult pulse algorithm, ACC/AHA/HRS 2018 guidance, ESC pacing guidance and relevant DailyMed product labels through connected web retrieval. Adult stable/unstable distinction, ECG, pacing, individual dose/route units, safety, original MCQs. Product-specific adjustments, detailed pediatric/obstetric management, and independent clinician review remain outstanding. All 565 topics, 76 expanded, 32 grouped, 44 partial, 489 concise, 4549 missing sections, 0 errors and 344 warnings; no independent clinician approvals. Structural validation, research intake, audit queue, routing, standalone and desktop UI passed. Local screening completed 33/33 cached titles; 3 discovery failures remain (managed shell network EACCES). Qwen mechanical coverage result was wrong and discarded; deterministic checks used instead. No paid API calls. The earlier exported HTML contained an uncommitted generated reader preview; isolated it by matching repository baseline, leaving old export untouched. Do not automatically publish the preview. New local working subset new-chat-6/Atlas. Remote parent 55d38d9. Next priorities: STEMI, anaphylaxis, VF, DKA; audit PPH and pre-eclampsia against current recommendations, track claim-specific evidence gaps.

## Current checkpoint | Gynaecology | 24 December 2026
Resume from GitHub main, hardik00700/-clinical-atlas (leading hyphen). Earlier status blocks are historical. Before editing an older Windows checkout compare its HEAD with GitHub main. Read AGENTS.md. No subagents. Never commit patient records, vault data or model responses.

Expanded 628 PCOS / PMOS and 629 endometriosis. Each has 32 passages, 15 reading groups, 109 distinct mapped fields of 310 and two original practice questions. Both pass all 14 structural sections. The terminology update preserves the diagnostic criteria. Indian context, international guidance and US example labels are distinguished. No independent clinical sign-off. Verify Indian product inserts, local fertility and referral pathways before clinical use. Older 177 document availability flags remain unresolved. Static checks are not a live URL audit.

565 topics: 31 with all groups, 45 other expansions, 489 concise. Validation: 0 errors, 344 warnings and 4554 missing sections. Both Edge builds, validation and research intake passed. Local qwen3:4b classified 3/15 test headings correctly on 632; suggestions discarded. Continue with 634 pelvic inflammatory disease, then 1204 placental abruption and 1205 HELLP. Recheck the 630 emergency pathway alongside 634. Keep deferred drafts external.

## Previous checkpoint | 24 December 2026
Continue this Git tree after 46a91a4. See git log and RESEARCH_HANDOFF.md for exact revisions. Earlier status blocks are historical. Read AGENTS.md and HANDOFF.md. No parallel chats or subagents. The local 3B heading classifier failed a simple exam classification check. No model output was integrated.

| ID | Topic | Passages | Mapped fields / 310 |
|---|---|---:|---:|
|631|Pre-eclampsia and eclampsia|27|53|
|633|Placenta praevia|26|53|
|632|Gestational diabetes|27|54|
|130|Antenatal care revised|43|156|

All four have 15 groups and pass the smaller 14-section check. None is independently signed off. Across 565 topics there are 29 with 15 groups, 45 other expanded records and 491 concise entries. Static checks show 344 warnings, 4572 missing validation sections. The checklist now renders the references directly for mapped passages in both builds. Live access remains unconfirmed for 177 previously flagged documents. Syntax checks do not establish live availability.

Next expand 628 PCOS, 629 endometriosis and 634 pelvic inflammatory disease, then prioritise related emergencies 1204 and 1205. Revisit older chapters in each batch. Verify current state protocols, exact product labels, contraindications, organ dose adjustments, evidence quality and emergency follow-up. Distinguish the NHM programme from NICE criteria. Never combine magnesium regimens. Keep Review drafts outside Git.

## Previous checkpoint | 20 December 2026
Continue in this tree from application commit 00b961a. Earlier notes below are historical. Read AGENTS.md and HANDOFF.md. No parallel chats, external publishing or pushes. Use deterministic checks. Local models may only assist with reviewed nonclinical work.

| ID | New chapter | Passages | Explicit fields / 310 |
|---|---|---:|---:|
|131|Dilatation and curettage|26|59|
|133|Heavy menstrual bleeding|28|77|
|134|Benign hysterectomy|29|65|
|630|Ectopic pregnancy|30|76|

All four cover 15 reading groups with original practice cases. Across 565 topics, 26 have all groups, 45 are other expanded records and 494 are concise. No independent clinician sign-off. No claim of field completeness. PROGRESS.json has the item-level record. Validation shows 0 errors, 344 warnings and 4598 missing validation sections. Both Windows Edge suites and intake tests passed.

All 14 medicine cards and 12 emergency cards now have direct sources. Tests check all reciprocal topic edges and rendering parity. Adjacent subject navigation is for browsing only. 233 topics still lack curated or automatically detected topic relationships. Of 183 previously unresolved documents rechecked, six returned titled content and 177 remain unresolved. This recheck excluded newly added links. Track live access separately from clinical verification.

Next emergency priority is 631 pre-eclampsia and eclampsia, then 633 placenta praevia and 632 gestational diabetes. Continue 628, 629, 634 and remaining obstetric and paediatric topics. Revisit local drug labels, anti-D policy, operative prophylaxis, images, authenticated exam questions and item-level review. Retain the deferred ID 3 and 5 drafts outside Git. See TASKS.md for the older backlog, superseded where already addressed.

## Earlier fever and PPH checkpoint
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
