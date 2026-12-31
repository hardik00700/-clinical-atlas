# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure and heuristic depth; not clinical approval)

- topics: 565
- coreTopics: 100
- archiveTopics: 465
- coreExpanded: 41
- coreExplicit15: 26
- coreSubstantiveCandidates: 24
- explicit15: 33
- legacyExpanded: 61
- brief: 471
- depthReview: 5
- substantiveCandidates: 28
- expanded: 94
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 5514
- missingSectionTags: 4411
- limitedCurrentClaimChecks: 334
- independentClinicianApprovals: 0

## Latest checked topic

Topic 3; 2026-12-31; selected claims only, not clinician approval.

## Next action

4 - Leptospirosis

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs sections` for cached section-specific review packets. Use `prepare` only when the full topic context is needed. Independently verify primary sources before integration. Only the Core 100 are active for routine expansion; the 465 archived topics remain preserved. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
