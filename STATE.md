# Clinical Atlas state

- Baseline parent: 1283225ed53621db698d5125cb3b6a3b99206a94 (GitHub main). Latest checkpoint is the verified commit containing this file; obtain its SHA from GitHub main/Git HEAD.
- Completed: persistent five-file protocol, deterministic Python priority selector and generated explicit-outline/review-stage tracking. Adult asthma 158: 32 passages, all 15 headings, five original MCQs, GINA 2026/ICMR 2019/WHO 2026; six limited numeric/safety claim checks, three passages remain draft.
- Next action: COPD (159), then highest-priority incomplete task returned by tools/next_task.py. Keep legacy and evidence review backlog in TASKS.md.
- Inventory: 565 topics; 86 expanded (6 explicitly authored 15-heading outlines, 80 legacy expanded), 479 brief; 48 legacy/current grouped records, 4,806 curriculum links, 4,460 missing section tags. 0 structural errors, 344 legacy/reference warnings; 58 matching limited claim checks, zero independent clinician approvals.
- Checks: both builds matched, schema and grouped chapters, navigation, outline, evidence identity, import negative controls, Python queue self-test, desktop/standalone UI, reader 390/820/1366 px passed.
- Blockers: independent specialist review, Indian epidemiology/product-level details, legacy references and missing fields. External API failures not retried; no paid API, local model outputs or parallel chat used this checkpoint. Runtime Python available outside PATH; use established Node build scripts.
- Resume: read AGENTS.md + TASKS.md, use DISEASE_SCHEMA.md for relevant exact headings, run python tools/next_task.py (runtime Python if PATH absent). See AGENTS checkpoint gate; do not create a new handoff.
