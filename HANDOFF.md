# Resume Clinical Atlas India after 7.2
Open the repository containing this file (originally work/Atlas7). Read AGENTS.md, PROJECT_STATE.md and TASKS.md. Check git status --short and git log -3 --oneline. For a ZIP without .git, use the included source tree as the baseline or clone the separate Git bundle to recover history. Do not restart or rerun old generators.

Use the current Atlas7 clone in new-chat-10. IDs 0 through 6 are integrated. IDs 172 to 181 and 189 to 193 are focused TB reviews. IDs 105 to 111 contain focused ENT reviews and original practice cases. Expand further. Keep counts of focused reviews separate from full coverage. Follow the 15-part reading structure in DISEASE_SCHEMA.md. Restart old desktop servers once for refresh from disk. Deepen fever coverage, address emergency source gaps and expand the remaining catalog as ordered in TASKS.md. Read only the relevant parts of DISEASE_SCHEMA.md, quality/schema.json and content/malaria.json as the format example. PROGRESS.json replaces quality/progress.json. Use node -p "require('./PROGRESS.json').summary" rather than reading the entire file.

Run from the repository root with Node 22+.
1. Inspect topic with node -e "console.log(require('./tools/catalog.cjs').snapshot().topics.find(t=>t.id===5))"
2. After primary-source verification, run node tools/apply-chapter.cjs content/scrub-typhus.json as an example, substituting the changed file. Preserve IDs, source keys and both renderer versions.
3. Run node tools/validate.cjs, node tools/apply-navigation.cjs and node tools/validate.cjs again. Review all changed files. Update expected chapter count and add a specific new chapter assertion in tests/validation.cjs after confirming the real count.
4. Run node tests/validation.cjs and node tests/ui.cjs. UI tests need Edge plus Playwright resolvable via NODE_PATH. On this PC use PowerShell $env:NODE_PATH="$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules". Tests use --test and synthetic data only.
5. Optional local workers check connectivity via Invoke-RestMethod http://127.0.0.1:11434/api/tags first. Examples are node tools/local-worker.cjs qwen-dev:latest 95 and node tools/local-worker.cjs qwen3:4b 96. Never automatically merge outputs.
6. Update status, backlog and this handoff. Commit tested tracked changes and deliberately selected new files. Record release hash separately using git rev-parse HEAD. Archive via git archive and preserve history using git bundle create FILE.bundle --all.

Each row may carry fields such as ["1.Definition"]. Use exact keys from tools/framework.cjs. Map only supported passages. Check PROGRESS.json coverage for the active ID. Unmapped does not imply absent or inapplicable. The UI tests visit all 565 standalone entries.

Previous release tag atlas-v7.2. No chat history required.