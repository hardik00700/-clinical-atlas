# Clinical Atlas — current state

Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.

## Current counts (structure only)

- topics: 565
- explicit15: 5
- legacyExpanded: 80
- brief: 480
- independentClinicianApprovals: 0

## Next action

158 — Asthma

Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs prepare` for a single-topic review packet. Independently verify primary sources before integration. No parallel chats/subagents, no paid APIs.

## Blockers and limits

Independent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical state and earlier decisions remain in PROJECT_STATE.md and HANDOFF.md.
