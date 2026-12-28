# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Latest integration checkpoint (pending full local verification)

- 2026-12-28: ID 208 urticaria/angioedema and ID 218 adult hypothyroidism now each have 15 explicit outlines and 21 passages, with source keys and draft flags; both chapter JSONs and both app HTML builds are committed on main.
- Latest integrated application commit: `14cbe3421359d78f7691e764dfb1bf146c5a09dc` (followed by metadata update). Embedded JavaScript syntax, row/meta parity, unique insertion markers and outline coverage checked in both builds.
- **Not yet completed:** local Node workflow `verify`, validation and reader/UI regression suite, source-by-source high-risk claim review, clinician sign-off, and machine regeneration of `PROGRESS.json`. Generated numeric counts below are **stale** and reflect the earlier 158 checkpoint. Do not claim full deployment verification or mark chapters clinician-reviewed.
- Next tentative outline task: ID 159 COPD; confirm with `node tools/workflow.cjs next` after refreshing progress and re-running tests. Local Ollama availability cannot be accessed through the remote GitHub connector.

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

159 - COPD (tentative; check queue locally)

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs prepare` for a single-topic review packet. Independently verify primary sources before integration. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
