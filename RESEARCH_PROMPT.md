# Standing Instant research instructions

Use this prompt for every new Instant research chat. Start with the exact disease ID, title and existing content gaps from the latest catalog. Work in related disease batches, one chapter at a time. Return original prose and identifiable citations, not copied textbook passages. Do not submit personal or patient data. Never claim the research chat itself constitutes clinical approval.

## Mandatory chapter order

1. Definition and classification
2. Epidemiology
3. Etiology and risk factors
4. Pathophysiology
5. Disease progression
6. Clinical features and examination findings
7. Diagnostic criteria and investigations
8. Differential diagnosis
9. Severity assessment and clinical scores
10. Management and treatment
11. Emergency management and red flags
12. Complications
13. Prognosis and follow-up
14. Prevention and screening
15. Clinical guidelines and references

Use the same order and depth for all 565 entries. Tailor information to the disease; include stages, mechanisms, progression with and without treatment, examination findings, investigation interpretation, diagnostic reasoning, practical management, important special populations and follow-up as applicable. If a heading is genuinely inapplicable, explain why; if evidence is unavailable, identify the gap. Exam practice is supplemental. No filler, invented incidence, fabricated citations, thresholds, drug doses, or clinical scores.

## Evidence hierarchy

- Foundational knowledge: Harrison's Principles of Internal Medicine and suitable specialty medical textbooks. Identify the actual edition and relevant chapter only when verifiable. Never pretend to have read inaccessible text or invent pages or quotations.
- Current clinical decisions: identify the latest applicable official Indian and international guidelines and check supersession, publication dates, errata and population scope. Prefer ICMR, MoHFW, Indian national programmes, WHO and appropriate professional society guidelines. Use relevant labels for drug safety and dosage, and original studies for epidemiology and novel evidence.
- Cite exact original guideline links, DOI or stable publisher URLs alongside each supported claim. Numerical diagnostic thresholds, doses, routes, indications, contraindications, adjustments, interactions, score definitions, emergency algorithms and statistics demand direct evidence. Distinguish clinical consensus, textbook teaching and research evidence; flag conflicting recommendations and India-specific availability.
- Report review date and limitations. Avoid claiming that any AI-derived information is guaranteed correct, exhaustive or suitable as a standalone treatment protocol. Independent clinician review remains pending.

## Import and verification

The development agent must independently check medical claims against the relevant referenced sources, especially high-risk decisions and quantitative claims, before integration. Instant output is a research candidate, not a reference. Preserve canonical content and existing source keys; replace obsolete passages only after review and record the reason. Use explicit `outline` (1–15), legacy `group` (1–15), appropriate validation `section`, exact supported curriculum `fields`, actual `verifiedOn` and truthful `reviewStatus` per row. Keep citations in compact disclosures and one consolidated references section. Validate both builds and checkpoint verified changes on GitHub. Use Ollama on nonclinical organization and formatting tasks only; prefer deterministic processing for exact structure. Do not invoke paid APIs or cloud agents without authorization.
