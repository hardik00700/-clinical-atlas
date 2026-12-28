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

UX-05 - Improve contextual links, emergency reference and learning

Bulk clinical expansion is paused. Read PRODUCT_ROADMAP.md and PRODUCT_PLAN.json; run `node tools/workflow.cjs next` and execute the next product task. Do not run disease packet or local screening commands until the usability release gate is approved. Preserve existing chapters and the clinical backlog. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.
