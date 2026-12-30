# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure and heuristic depth; not clinical approval)

- topics: 565
- coreTopics: 100
- archiveTopics: 465
- coreExpanded: 40
- coreExplicit15: 22
- coreSubstantiveCandidates: 20
- explicit15: 29
- legacyExpanded: 64
- brief: 472
- depthReview: 5
- substantiveCandidates: 24
- expanded: 93
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 5412
- missingSectionTags: 4416
- limitedCurrentClaimChecks: 287
- independentClinicianApprovals: 0

## Latest checked topic

Topic 249; 2026-12-30; selected claims only, not clinician approval.

## Next action

619 - Acute pancreatitis

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs sections` for cached section-specific review packets. Use `prepare` only when the full topic context is needed. Independently verify primary sources before integration. Only the Core 100 are active for routine expansion; the 465 archived topics remain preserved. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
