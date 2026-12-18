# Project state after 7.2, 18 December 2026
Baseline afa65b4 was clean. Application and tracker checkpoint 7a407d39b1b5f13e5cf1cd2d6e6b986fa633326c was clean before the documentation commit. The release tag atlas-v7.2 identifies the handoff commit. Check git rev-parse HEAD and git status --short for live state.

## Architecture
Node 22+ and Edge on Windows. Launch Atlas.cmd starts desktop.cjs on a random loopback port. index.html contains the desktop renderer, catalog and original in-browser data structures. standalone.html is the offline study companion without vault or Ollama. Browser and server notes are independent. No SQL server or build dependencies required at runtime. The encrypted AES-GCM practice vault and plaintext study notes live outside the repository in %LOCALAPPDATA%/ClinicalAtlasIndia. No real records approved. See README.md for launch and backup.

## Coverage
565 catalog entries across diseases, syndromes, procedures and presentations. 47 with chapter material including 18 legacy chapters, six structured fever topics, the main TB chapter, 15 focused TB reviews and seven focused ENT reviews. 518 short. No clinician-approved monographs. The complete original user framework is preserved in DISEASE_SCHEMA.md, including the 310 checklist items and the final reading modes and source sections. No known missing original text. The searchable checklist reads 310 fields from sections 1 to 18. Across 29 structured chapters, 528 topic and heading pairs link to passages. These links indicate partial coverage only. Applicability, completeness and clinical review remain separate tasks.
Five modes, comparison, recall, original MCQs, charts, India trends, synthetic ECG/audio, 7 calculators, 12 emergency pathways, 12 lab rows, 32 regimen cards, 14 medicine notes, disease/medicine/lab links and encrypted synthetic register remain. Optional Wikipedia background is separate from decision guidance and needs a live network test.

## Validation and limitations
See generated PROGRESS.json for per-ID candidates, warnings and missing sections. 992 URL syntax checks, zero static errors, 4,766 missing-section flags. 357 warnings comprise 340 missing primary dates, four alternative PDF references, ten medicine fallbacks and three emergency fallbacks. These checks cannot establish medical truth, link availability, semantic duplicates or full curriculum coverage. Legacy heading heuristics may misclassify sections. Apply scripts embed trusted project data, so manually inspect all inputs and diffs before running. Older chapters are embedded, not all independently editable JSON. The HTML data extractor depends on current script structure.

## Local AI
Post-7.2 qwen3:4b classified 20 enteric headings and qwen-dev 19 scrub headings. Both misassigned headings. No imports. Earlier tests in 7.1. Loopback port 11434. qwen-dev:latest (Qwen 2.5 Coder 7B, 8192 context) classified 8 AF headings. qwen3:4b (worker requests 2048 context) classified 7 bradyarrhythmia headings. Only JSON format was validated. User-facing Ask AI retains qwen2.5-coder:3b for passage choice. No model runs required for 7.2. Worker JSON is ignored by Git. No cloud fallback.

## Release history
7.1 tested all 565 desktop views, synthetic vault and Ollama passage selection. 7.2 adds sourced malaria, retains dengue and consolidates tracker and migration files. See HANDOFF.md for reproduction.