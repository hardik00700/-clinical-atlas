# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure and heuristic depth; not clinical approval)

- topics: 565
- explicit15: 23
- legacyExpanded: 67
- brief: 475
- depthReview: 5
- substantiveCandidates: 18
- expanded: 90
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 5254
- missingSectionTags: 4435
- limitedCurrentClaimChecks: 218
- independentClinicianApprovals: 0

## Latest checked topic

Topic 159; 2026-12-30; selected claims only, not clinician approval.

## Next action

114 - Acute Kidney Injury(AKI)

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs sections` for cached section-specific review packets. Use `prepare` only when the full topic context is needed. Independently verify primary sources before integration. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
