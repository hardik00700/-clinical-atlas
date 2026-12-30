## Resume development without a handover

From the repository root (Node 22+):

- `node tools/workflow.cjs next` — compact live state and next eligible product task (or clinical task after release).
- `node tools/workflow.cjs queue` — active task list; the clinical backlog is preserved but paused during usability work.
- `node tools/workflow.cjs prepare` — one cached, versioned review packet; optional topic ID (blocked during the usability phase).
- `node tools/workflow.cjs local 3` — bounded keyless research preparation (blocked during the usability phase; no medical authorship).
- `node tools/workflow.cjs verify` — deterministic regression suite.
- `node tools/workflow.cjs refresh-state` — update STATE.md after reviewed changes.
- `node tools/workflow.cjs checkpoint "message" FILE...` — explicitly checkpoint verified selected files locally. Review changes and run applicable UI tests before release; push only with authorization.

When the clinical gate has been released, run local mode on the Windows PC with Ollama running; optional `ATLAS_ENABLE_8B=YES` enables the existing memory-gated 8B fallback. Unattended bounded screening uses `node tools/local-pipeline.cjs --loop --batch 3` (up to 60 cycles, stops at idle, hold or failure). No model downloads, API keys or paid providers are required. If Ollama is unavailable after release, keep working offline with the packet command; literature discovery requires Europe PMC access. The local cache survives restart in research-import/inbox/audit and stays out of Git. It never certifies clinical accuracy or auto-imports medical content.

Read STATE.md, AGENTS.md, PRODUCT_ROADMAP.md and PRODUCT_PLAN.json, not the historical handover on every session. The user-approved usability-first gate pauses bulk clinical expansion and automated screening until the milestone is completed and release is approved. No additional setup or model downloads are required to work on UI and tests.

Automatic browser testing: [BROWSER_QA.md](BROWSER_QA.md) describes the standard public GitHub Actions workflow, portable Playwright/Chromium regression and bounded visual captures in job logs. Relevant pushes run the tests automatically; do not require the user to install Playwright or manually test layouts. Smaller preview branches can be tested before merging; only observed successful runs establish browser-test status.

# Clinical Atlas India — Study edition 7.2
18 December 2026

## Start on Windows
1. Extract the complete ZIP to a local folder outside any cloud-synced directory.
2. Start Ollama if you want question answering. The expected local model is qwen2.5-coder:3b.
3. Double-click Launch Atlas.cmd. Requires Node.js 22 or later on PATH and Microsoft Edge. No npm packages, registration or API key. Leave the console open during use. If startup fails, run node desktop.cjs from this folder to inspect the error.
4. The launcher opens an Edge app window with an ephemeral loopback port and per-launch secret. No public site is created. Keep the launch URL private. Close the console when finished. Do not expose the port or use this on a shared Windows account.

## Expanded chapters
Select Expanded chapters for topics with section references; STATE.md and PROGRESS.json give current generated counts and review limits. Underlined clinical terms navigate locally. Related links are automated reading suggestions and may not match the exact context. A mention does not imply causation. Use Back to return. Brief entries remain available as educational summaries. The formulary includes selected adult cards. Product examples include US labels. No hospital approval, live guideline updates or patient-specific calculations. Cross-check current Indian prescribing information.

## Study workflow
Library, Emergency, Learning and (desktop only) Ask AI are primary navigation; More retains the other tools and destinations. Search a condition, test or medicine. Multiple terms narrow results. Use Ward essentials for a curated teaching set, not a ranking of prevalence. Select Save for favourites and Save notes before moving between entries. The notes file and its exports are unencrypted. NEVER include patient information. The standalone standalone.html uses independent browser storage. It has no vault or Ollama interface.

Each topic includes three revision prompts and a randomized matching exercise. Some clues overlap between diagnoses. Heart lab sounds and ECGs are synthetic teaching examples only. The emergency section omits protocol branches. Adult dose cards cover selected indications and exclusions only. Always verify against current Indian prescribing information. Laboratory intervals vary by method. Calculator validation is limited to examples. Recall includes one question per topic and 12 original clinical MCQs. These are not official exam questions. Diagrams are schematic teaching aids and omit branches of full protocols. India data separates population surveys and historical case counts. State selection changes dengue and malaria charts only.

Ask AI defaults to offline deterministic retrieval of existing public-library passages, with scoped matches and their stored sources. The optional Rank with local Ollama button sends only known passage IDs and matched public study terms to the authenticated loopback endpoint, which reconstructs the excerpt from the public catalog and asks the local model for a numeric choice. The original query, notes and vault records are not included in that request. General educational use only; conservative individual-query screening is not a complete privacy detector. Never include patient data. No generated answer or patient-specific prescribing; offline matches remain available if Ollama does not select a passage or is unavailable. The optional background button sends only a catalog title plus normal connection metadata to English Wikipedia. Article extracts remain in memory, outside Ollama. Article availability and accuracy vary. Clinical sections work offline. The study checklist is a syllabus, not evidence of coverage. Comparison pairs illustrate separate entries, not validated differential diagnoses. Source links open external pages. Browser and OS background services are outside this application.

## Encrypted practice register
For fictional data only until clinically, legally and technically reviewed and authorised. Local storage alone does not make real patient processing lawful. This software is not an approved clinical EMR or diagnostic device. It has no institutional authentication, audit log, managed recovery or multiple-user permissions.

Under Records choose a unique passphrase (14 or more characters). Use a case code rather than a name. Choose New patient and enter a date (including an older visit) and presentation. Save, select the code, then Add visit for the next date. Click a column heading to change sort order. Search filters all visits. Select a code to see the full chronological history and edit a visit. Deleting from the active database does not remove copies in backups.

Save before switching tabs. The vault locks when leaving Records, when the document is hidden, or after five minutes without interaction. Unsaved input can be lost. Data is encrypted in the browser with AES-256-GCM and a PBKDF2-SHA256 passphrase-derived key, 600000 iterations, random salt and fresh IV per save. The entire vault is read into memory on unlock and written as one encrypted object, intended for small prototypes. Keep one instance open. There is no passphrase reset. A locked vault does not protect against malicious software, screen capture or privileged access.

The Windows data folder is %LOCALAPPDATA%\ClinicalAtlasIndia. vault.json is encrypted. vault.json.previous holds the previous encrypted state after a change. study.json contains unencrypted study notes and favourites. The application also uses a separate Edge profile. Do not store the data folder in Git, a cloud drive or the app directory.
Export encrypted backup to a local protected destination. To restore, close all Atlas windows and consoles. Preserve the existing vault.json and vault.json.previous separately before changes. Copy the exported JSON into the data folder as vault.json. Restart and unlock with the original passphrase. Check the entries before relying on a backup. Manual restore has not been independently validated.

## Evidence boundaries
565 entries include 315 concise ward reviews plus the original 250 topics covering 160 ICMR workflow topics (conditions, presentations and procedures), 7 fever lessons, 12 WHO-based reviews and 71 additional clinical topics. The library is a static educational compilation. Summaries and exam explanations are original drafts and have not been independently medically signed off. Source links support further reading, not claim-by-claim validation. Publication dates vary. Some official workflows are older or cannot be dated. Four radiology PDF links are identified as unverified. Some topics lack a matched Indian or international guideline. NICE is UK guidance. MSD and WHO fact sheets are reference materials. Look for newer national instructions, local resistance data and current product information before clinical use. Confirm redistribution rights before publishing. No copyrighted PDF collection is bundled.


## Development and coverage
See HANDOFF.md and PROGRESS.json. Automated checklist entries indicate potential material or gaps; no clinical sign-off. Medicine and lab links open local reference views with a return button. Dengue and malaria use categorized, source-linked rows. Fifteen newer chapters (acute paralysis, dementia, epilepsy, headache, neuro-infections, stroke, paediatric AES, paediatric dengue, paediatric diarrhoea, antenatal care, uterine fibroids and polyps, fever in children, paediatric sepsis, severe acute malnutrition and severe pneumonia) use explicit 15-section navigation, chapter-local search and source-linked expanded passages. All 565 catalog entries remain available; 499 are still concise summaries and expanded entries need continued item-level review. Use the existing server and tools; avoid regenerating the entire medical catalog.



## Section-level preparation and review (Business workspace)

The clinical queue, existing import gate and canonical catalog are unchanged. Prefer
compact section packets to full-topic prompts:

```text
node tools/workflow.cjs next
node tools/workflow.cjs sections              # next topic, only missing/shallow headings
node tools/workflow.cjs sections 159 --all    # explicit full heading review (no publishing)
node tools/workflow.cjs section-worker 3     # bounded automatic preparation of up to 3 topics
node tools/workflow.cjs section-worker status
node tools/workflow.cjs section-worker stop
node tools/workflow.cjs section-worker resume
node tools/workflow.cjs benchmark 159 1309 127
```

`resume` clears a local stop request; run the bounded worker again to continue.
`recover` is only for a confirmed stale PID lock on the same machine, never for
a live worker. Do not run independent writers on multiple machines. A cache
manifest is not a clinical completion indicator. Packet hashes invalidate only
changed section context/evidence; topic manifests retain the full review version.
The ignored `research-import/inbox/audit/sections-v1/` directory contains
packets (content-addressed), manifests, current limited-check source/locator
index and a JSONL usage ledger. Missing metadata stays null. Source notes are
existing limited-check scope/finding metadata, not full downloaded documents or
independently verified quotations. Current source review remains required.

The 15-topic reference benchmark in `quality/section-benchmark.json` freezes
structural metrics for the 14 substantive candidates at commit 7921bd0 and the
owner's expanded hypertension benchmark at c81974a. It is a comparative triage
baseline, not a model quality or clinical certification. Review content,
evidence, safety, and usability separately. The section worker does not create
medical prose, approve, apply chapters or push. Local preparation runs entirely
offline without token usage, paid API calls or application writes; request the
actual clinical authoring/review workflow only after primary evidence is checked.
Run the Windows-local Ollama/evidence screening commands described above when
available. This cloud environment cannot operate a PC's separate Ollama instance
or guarantee a worker will survive the chat.

### Study emphasis and visual navigation
Expanded chapters now show automatic contextual sentence emphasis by default, including original negations and qualifiers. **Study highlights** toggles the styling, not the content; emphasis is a study aid rather than manual annotation, an evidence grade or approval. Exam questions and answer explanations are deliberately unmarked. **Diagrams (count)** opens a chapter-local index that jumps to the corresponding educational figure. Diagrams appear at the start of the relevant section. Original, explicitly uncalibrated ECG shapes demonstrate morphology only; externally licensed clinical images remain clearly attributed links. No medical source prose is rewritten by either feature.

### Phase 1 — Core 100
The default Library and Learning collection contains 100 editorial priority topics selected for NEET-PG and internship learning. Switch to **Archive · 465** to browse previously preserved work; direct cross-links can open either collection. No medical content was deleted. The shortlist is not a measured exam-frequency ranking. `quality/focus-100.json` is authoritative; run `node tools/apply-focus-library.cjs` after any approved manifest change. Routine workflow/section screening and review preparation is confined to Core 100. Emergency reference and other tools remain intact; no clinical approval is implied.
