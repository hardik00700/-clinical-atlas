# Resume Clinical Atlas India 7.2
Open the repository containing this file (originally work/Atlas7). Read AGENTS.md, PROJECT_STATE.md and TASKS.md. Check git status --short and git log -3 --oneline. For a ZIP without .git, use the included source tree as the baseline or clone the separate Git bundle to recover history. Do not restart or rerun old generators.

Enteric fever ID 3 added after v7.2. Diagnostic drafts for IDs 5, 4 and 2 are staged in content/ only. Extend and review before applying. Next task is scrub typhus ID 5, then IDs 4 and 2. Read only the relevant parts of DISEASE_SCHEMA.md, quality/schema.json and content/malaria.json as the format example. PROGRESS.json replaces quality/progress.json. Use node -p "require('./PROGRESS.json').summary" rather than reading the entire file.

Run from the repository root with Node 22+.
1. Inspect topic with node -e "console.log(require('./tools/catalog.cjs').snapshot().topics.find(t=>t.id===5))"
2. After primary-source verification, run node tools/apply-chapter.cjs content/scrub-typhus.json on your new file. Preserve IDs, source keys and both renderer versions.
3. Run node tools/validate.cjs, node tools/apply-navigation.cjs and node tools/validate.cjs again. Review all changed files. Update expected chapter count and add a specific new chapter assertion in tests/validation.cjs after confirming the real count.
4. Run node tests/validation.cjs and node tests/ui.cjs. UI tests need Edge plus Playwright resolvable via NODE_PATH. On this PC use PowerShell $env:NODE_PATH="$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules". Tests use --test and synthetic data only.
5. Optional local workers check connectivity via Invoke-RestMethod http://127.0.0.1:11434/api/tags first. Examples are node tools/local-worker.cjs qwen-dev:latest 95 and node tools/local-worker.cjs qwen3:4b 96. Never automatically merge outputs.
6. Update status, backlog and this handoff. Commit tested tracked changes and deliberately selected new files. Record release hash separately using git rev-parse HEAD. Archive via git archive and preserve history using git bundle create FILE.bundle --all.

Current release tag atlas-v7.2. No chat history required.