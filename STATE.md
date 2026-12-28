# Clinical Atlas - current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure only)

- topics: 565
- explicit15: 13
- legacyExpanded: 75
- brief: 477
- expanded: 88
- structuralErrors: 0
- legacyWarnings: 344
- mappedCurriculumLinks: 4916
- missingSectionTags: 4450
- limitedCurrentClaimChecks: 89
- independentClinicianApprovals: 0

## Latest checked topic

Topic 631; 2026-12-28; selected claims only, not clinician approval.

## Next action

Usability milestones recorded; await user release approval.

Bulk clinical expansion is paused. Review USABILITY_RELEASE.md and the latest GitHub Actions run. All technical usability milestones are recorded; only explicit user release approval can enable the clinical queue. No manual QA or bulk generation is required. Preserve existing content. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
