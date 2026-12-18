# Clinical Atlas India — development checkpoint 7.1
18 December 2026

## Resume here
This is an incremental update to the exact Version 7 desktop app and companion study page. Repository directory is work/Atlas7. Git includes the previous Version 6 commit 0fb70cd, exact Version 7 baseline 0d117c2, and matching standalone file baseline b3402a6. Keep the existing Node loopback server, offline renderer, vault and features. Do not regenerate the catalog wholesale. No remote repository or publishing has been configured.

## Verified inventory
- 565 catalog topics (conditions, presentations, procedures and lessons; not all distinct diseases).
- 19 expanded chapters: 18 inherited + dengue (ID 0). 546 remain short reviews. None has independent clinician sign-off.
- 32 adult medicine regimen cards, 14 additional medicine notes, 12 laboratory rows, 12 emergency pathways. Existing India data, ECG/sounds, calculators and learning modes retained.
- Knowledge is embedded in the existing desktop and standalone renderers. Patient/practice data is separate: encrypted vault and unencrypted study notes stored locally by the existing server, not part of Git or this ZIP. This work did not read real patient data.
- 916 HTTPS reference syntax checks; no static errors; 357 warnings (340 missing primary-reference dates, 4 legacy PDF alternatives, 10 medicine notes lacking direct citations, 3 emergency pathways using topic-level citations).
- 4,874 missing-section flags (automated review queue). A candidate flag can indicate partial coverage only. Full medical accuracy, live URL status, terminology-level duplicates and completeness are not proven by these checks.

## Workflow
Source data format: quality/schema.json; example content/dengue.json has 14 categorized sections, section-level citations, source check date, related IDs and no clinician-review claim. Existing chapters retain their original text and citations. Where fields are not applicable, record rationale in the review plan rather than inventing facts. The validator lists candidate headings and missing areas.
1. Browse authoritative current Indian and international guidelines for the next topic. Paraphrase in original words and track source dates. Doses or contraindications must be directly supported by appropriate prescribing information; never guess.
2. Create a JSON file following the example in content/. Use stable topic IDs and unique source keys. The source-reviewed label means a source was consulted, not independent clinical approval.
3. Run `node tools/apply-chapter.cjs content/FILE.json`. Updates the existing renderers by marked insertion only. A partial chapter is allowed and its missing fields remain visible.
4. Run `node tools/validate.cjs` to refresh quality/progress.json. Address errors; review warnings and gaps. Run `node tools/apply-navigation.cjs` to refresh the compact in-app checklist and link code. Run validation again. Static syntax/reference checks do not ensure clinical correctness.
5. Run `node tests/validation.cjs`. For UI regression, with Node's playwright available and Microsoft Edge installed, run `node tests/ui.cjs`. Save and commit only project code/content, not test folders, vaults, notes or model output. Both existing renderers must stay aligned.
6. Package tracked files only. The desktop is opened via Launch Atlas.cmd and the standalone via standalone.html.

## Local workers
Ollama loopback tags confirmed qwen-dev:latest and qwen3:4b; qwen-dev model parameters include num_ctx 8192. Both returned schema-valid classifications (8 headings for AF, 7 headings for bradyarrhythmias respectively). Only catalog headings were sent, no patient data, generated clinical guidance or auto-edits. Optional command `node tools/local-worker.cjs qwen-dev:latest 95` or `node tools/local-worker.cjs qwen3:4b 96`; outputs ignored by Git in quality/local-worker-*.json. A schema-valid classification can still be wrong; review manually. User-facing Ask AI still uses tested qwen2.5-coder:3b for passage selection; no change to its clinical scope.

## Tests on this checkpoint
- Both renderer snapshots identical; 565 catalog entries, 19 expanded; static validator positive run and negative controls for duplicate IDs, duplicate normalized names, broken disease targets, missing text, invalid URL and unknown citation.
- New UI smoke test on standalone and desktop: dengue, medicine and lab links with back navigation, modes, calculator and heart lab view, protected desktop routes and register view.
- Existing desktop regression: all 565 topic views, synthetic encrypted record workflow, navigation and live Ollama passage selection passed.
- Reapplying dengue and navigation scripts is hash-idempotent for checked desktop file.

## Outstanding work and exact next step
Start with malaria (catalog ID 1), then enteric fever (3), scrub typhus (5), leptospirosis (4) and chikungunya (2). They form a useful Indian fever differential cluster with dengue. Verify current NCVBDC and WHO guidance and Indian drug schedules for malaria by species, region, pregnancy and severity; avoid treatment claims unsupported by source. Draft malaria.json with the standardized fields, source keys and review dates, run the commands above, then commit and package only after review. Prioritize depth and reliable sources over topic count.
Next audit direct references for the three emergency pathways, add disease-specific medication guidance, and establish a real clinical reviewer workflow. Resolve missing dates, verify live links where permitted and identify overlapping disease concepts manually. Expand other major inpatient/OPD chapters in medically reviewed batches. Existing images/sounds are simulated where labeled. This app remains an educational resource; not approved for independent clinical diagnosis, prescribing or real-patient record processing.
