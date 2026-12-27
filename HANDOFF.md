## 27 December 2026 | Local research and reader pilot
Read MASTER.md before development. It supersedes older priorities including the gynaecology queue. Preserve AGENTS safeguards. No parallel chats or subagents. Base main 57696a2. All 12 staged Windows blobs matched GitHub. Leave that checkout untouched. Use this repository's current main.

Run from root with Node 22. One worker at a time. No paid calls. No background service installed.
- node tools/audit-queue.cjs regenerates a risk-ranked queue from the live catalog. 565 topics, 76 expansions, 31 with all groups, 489 concise, 310 fields, 0 sign-offs. 344 warnings, 4554 missing sections, 0 validation errors. 353 rows flagged by heuristics, not confirmed errors. First inspect DKA, PPH, pre-eclampsia/eclampsia and VT against primary Indian and international guidance. 177 legacy source flags outstanding.
- Add --pilot for two CDC teaching passages (IDs 0,3). Existing intake validator checks append candidates. Review files, state and caches remain ignored under research-import/inbox/audit. No automatic publication. --recall suggests sentence indices using loopback only and caches full context. Qwen coder 3B returned usable indices in 8.7 and 7.1 seconds. No semantic reliability assumed. Simple sort benchmark 3B 7.2s, 7B 17.7s, dev 20.1s including Markdown fences. Agent and Qwen3 timed out at 50s.
- --discover attempts three Europe PMC searches per invocation, three requests per job attempt, five-minute failure cooldown, three job attempts. Shell fetch failed for IDs 215,135,631. Check connectivity before retry. No free cloud keys detected in environment. No successful live automated evidence retrieval yet.
- Optional preview only. Run node tools/apply-navigation.cjs then node tools/reader-preview.cjs to generate both builds. Open a topic and select Open study reader. Reapplying navigation removes preview. GitHub keeps original builds until acceptance. Tests passed with node tests/validation.cjs, tests/research-import.cjs, tests/audit-queue.cjs, tests/ui.cjs and tests/reader-preview.cjs (last two need Playwright and Edge). Reader tested on standalone at 390,820,1366. Restart tested in isolation. No medical publication or new completed chapters.
- Next validate online retrieval, source freshness, contradictions, claim review gates and safe import/version rollback. Connect approved free-only APIs only after checking billing. Review full pilot chapters and calculator formulas. Finish reader integration, accessibility, media, bookmarks and progress. Do not scale before MASTER acceptance. Earlier backlog below is historical.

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

**Current batch, 20 Dec 2026.** Read START_HERE.md before older notes below. IDs 3 and 5 have 32 and 28 passages respectively. 17 grouped, 49 partial, 499 concise. Continue at ID 4. Earlier counts and queue positions below are historical.

# Resume Clinical Atlas India after antenatal, gynaecology and paediatrics batch
Open the repository containing this file (originally work/Atlas7). Read AGENTS.md, PROJECT_STATE.md and TASKS.md. Check git status --short and git log -3 --oneline. For a ZIP without .git, use the included source tree as the baseline or clone the separate Git bundle to recover history. Do not restart or rerun old generators.

Use the current Atlas7 clone in new-chat-10. IDs 0 through 6 are integrated. IDs 172 to 181 and 189 to 193 are focused TB reviews. IDs 105 to 111 contain focused ENT reviews and original practice cases. IDs 116 to 119 have focused renal reviews. IDs 122 to 126 have source-reviewed 15-group chapters, 141 passages in total. These are broader than focused reviews but are not full 310-item monographs. Further chapters 127, 138, 139 and 140 add 97 passages, also in all 15 reading groups. New chapters use consolidated reference bundles, with targeted verification of time-sensitive and higher-risk decisions. New: antenatal care (130), fibroids and polyps (132), fever in children (141), paediatric sepsis (142), SAM (143) and severe pneumonia (144), with 200 passages in all 15 groups. Next: IDs 131, 133, 134, 135, then remaining topics as ordered in TASKS.md. 66 expanded, 499 short; 15 explicitly grouped. Do not rerun the completed work. Search and grouping live in tools/navigation.js with listing hooks in both HTML files. Chapter search and bullet rendering are implemented in both. New monographs use explicit group metadata (1–15) and retain exact legacy curriculum field mappings. Verify updated references against quality/link-audit.json. Expand further. Keep counts of focused reviews separate from full coverage. Follow the 15-part reading structure in DISEASE_SCHEMA.md. Restart old desktop servers once for refresh from disk. Deepen fever coverage, address emergency source gaps and expand the remaining catalog as ordered in TASKS.md. Read only the relevant parts of DISEASE_SCHEMA.md, quality/schema.json and content/malaria.json as the format example. PROGRESS.json replaces quality/progress.json. Use node -p "require('./PROGRESS.json').summary" rather than reading the entire file.

Run from the repository root with Node 22+.
1. Inspect topic with node -e "console.log(require('./tools/catalog.cjs').snapshot().topics.find(t=>t.id===5))"
2. After primary-source verification, run node tools/apply-chapter.cjs content/scrub-typhus.json as an example, substituting the changed file. Multiple files may be supplied in the same command; all are preflighted before either renderer is changed. Preserve IDs, source keys and both renderer versions.
3. Run node tools/validate.cjs, node tools/apply-navigation.cjs and node tools/validate.cjs again. Review all changed files. Update expected chapter count and expected explicit group count in tests/validation.cjs after confirming the real counts. The general grouped-record assertions automatically test new explicitly grouped JSON records; keep topic-specific UI tests as appropriate.
4. Run node tests/validation.cjs and node tests/ui.cjs. UI tests need Edge plus Playwright resolvable via NODE_PATH. On this PC use PowerShell $env:NODE_PATH="$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules". Tests use --test and synthetic data only.
5. Optional local workers check connectivity via Invoke-RestMethod http://127.0.0.1:11434/api/tags first. Examples are node tools/local-worker.cjs qwen-dev:latest 95 and node tools/local-worker.cjs qwen3:4b 96. For a nonclinical 15-heading benchmark of the five installed models, run node tools/local-organize.cjs 139, optionally followed by model names to limit the run. This runs sequentially, with no simultaneous model loading. Prefer qwen2.5-coder:3b for simple structural jobs (15/15 on the small benchmark); use deterministic scripts for exact mappings. Never automatically merge outputs. Avoid launching new cloud workers when conserving quota; separate chats have no guaranteed free allowance.
6. Update status, backlog and this handoff. Commit tested tracked changes and deliberately selected new files. Record release hash separately using git rev-parse HEAD. Archive via git archive and preserve history using git bundle create FILE.bundle --all.

Each row may carry fields such as ["1.Definition"] and an explicit integer group (1–15). Use exact keys from tools/framework.cjs. Map only supported passages. Check PROGRESS.json coverage for the active ID. Unmapped does not imply absent or inapplicable. The UI tests visit all 565 standalone entries.

Previous release tag atlas-v7.2; newest work is in the same Git history. Use git log and git status for the live checkpoint. No chat history required.
## External research intake
Run node tools/export-research-handoff.cjs to regenerate RESEARCH_HANDOFF.md from the current catalog and tracker. Share that file with the dedicated medical research session; it includes exact topic IDs, current coverage, full original schema, existing enteric fever content and an actual 15-group example. External submissions go in research-import/inbox; node tools/import-research.cjs FILE.json is dry-run, and --stage creates a separate review copy without overwriting existing content. Append-only submissions preserve existing chapter titles and cannot duplicate headings or change source keys. New submissions require all 15 reading groups and the catalog source. Review clinical support and reconcile manually before applying; no automatic integration or clinician sign-off. Use node tests/research-import.cjs for structural intake regression tests.
