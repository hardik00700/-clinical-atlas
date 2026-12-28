# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure only)

- topics: 565
- explicit15: 12
- legacyExpanded: 76
- brief: 477
- expanded: 88
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 4902
- missingSectionTags: 4450
- limitedCurrentClaimChecks: 84
- independentClinicianApprovals: 0

## Latest checked topic

Topic 1309; 2026-12-28; selected claims only, not clinician approval.

## Next action

631 - Pre-eclampsia and eclampsia

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs prepare` for a single-topic review packet. Independently verify primary sources before integration. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
