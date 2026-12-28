# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Latest integration checkpoint (pending full local verification)

- 2026-12-28: Urticaria and angioedema (ID 208) now has a 15-outline, 21-row source-linked candidate in `content/derm-208.json`, inserted into `index.html` and `standalone.html` at GitHub main commit `4eb47238cef53a8ce20114bfe5ebbfd45c7d9407`.
- Both embedded JavaScript programs passed syntax compilation; full Node workflow checks, detailed renderer/UI tests, regenerated `PROGRESS.json`, and independent clinical review remain **pending**. The generated counts below predate this integration; do not treat them as refreshed.
- Next tentative outline candidate: 218 (Hypothyroidism); rerun `node tools/workflow.cjs next` locally before writing. Do not call the new chapter clinician-approved or fully verified.

## Current counts (structure only)

- topics: 565
- explicit15: 6
- legacyExpanded: 80
- brief: 479
- expanded: 86
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 4806
- missingSectionTags: 4460
- limitedCurrentClaimChecks: 58
- independentClinicianApprovals: 0

## Latest checked topic

Topic 158; 2026-12-28; selected claims only, not clinician approval.

## Next action

218 - Hypothyroidism (tentative; refresh queue locally)

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs prepare` for a single-topic review packet. Independently verify primary sources before integration. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
