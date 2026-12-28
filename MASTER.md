> Full project scope and acceptance criteria. AGENTS.md and STATE.md define the current execution protocol; later user instructions (canonical 15-section outline, no parallel chats/subagents and no paid APIs) supersede historical workflow preferences here.

## Current priority override (28 December 2026)

Redo all disease chapters in the exact uniform 15-section outline at the top of DISEASE_SCHEMA.md. Keep the uncluttered reader and existing content; do not mark legacy chapters complete based on inferred headings. Follow RESEARCH_PROMPT.md for every Instant research session and require independently checked primary-source claims before integration. Keep per-disease gaps and source review dates visible.

# CLINICAL ATLAS — MASTER DEVELOPMENT INSTRUCTIONS

## 1. Objective and project continuity

Continue developing my existing Clinical Atlas application from its latest verified GitHub checkpoint.

Repository: https://github.com/hardik00700/-clinical-atlas

Do not restart the project, discard useful existing work or unnecessarily replace its architecture.

Inspect the actual repository, current branch, latest commits, local changes, project documentation, disease schema, database, existing automation scripts and application functionality before making changes.

Read existing AGENTS.md, HANDOFF.md, PROJECT_STATE.md, PROGRESS.json, DISEASE_SCHEMA.md and equivalent project files. Treat the actual repository as the authoritative source of project state.

My objective is to build a comprehensive, accurate, interconnected and professionally designed medical knowledge platform for MBBS students, NEET-PG and INI-CET aspirants, interns and practicing doctors.

Target examination cycle: NEET-PG 2028.

I am dissatisfied with the existing medical content because much of it is superficial, inconsistently organized, insufficiently detailed and potentially inaccurate.

I want textbook-quality medical education, not generic AI-generated summaries.

These instructions supersede conflicting previous development instructions.

## 2. Comprehensive medical content and accuracy

Audit and progressively improve every existing disease, including previously completed and newly added topics. The catalog previously contained approximately 565 topics; verify the actual count.

Preserve the original comprehensive disease schema, including its approximately 310 fields and all clinically applicable headings.

Every disease should include detailed, properly organized information covering:

### Overview and epidemiology
- Definition, terminology, synonyms and classification.
- Staging, severity grading and natural history.
- Global and Indian epidemiology.
- Incidence, prevalence, demographic distribution and high-risk populations.

### Etiology and integrated basic sciences
- Causes, risk factors and transmission where applicable.
- Relevant anatomy, physiology, biochemistry, pathology, microbiology, immunology, genetics and pharmacology.
- Molecular mechanisms, receptors, enzymes, virulence factors and histopathology.

### Pathogenesis and pathophysiology
- Sequential mechanisms of disease development.
- Cellular and molecular abnormalities.
- Organ dysfunction.
- Mechanisms behind clinical findings, laboratory abnormalities and complications.
- Pathophysiological basis of treatment.
- Relevant diagrams and flowcharts.

### Clinical presentation
- Typical and atypical presentations.
- Early and late manifestations.
- Symptoms, signs and physical examination.
- Classical triads, eponyms and clinical associations.
- Red flags and important negative findings.
- Presentation in special populations.

### Investigations and diagnosis
- Initial, screening, preferred and confirmatory investigations.
- Gold-standard investigations where applicable.
- Laboratory, microbiological, molecular, radiological and histopathological findings.
- ECG and specialized investigations where relevant.
- Diagnostic criteria, thresholds, units and interpretation.
- Appropriate timing, limitations and diagnostic pitfalls.
- Differential diagnosis with meaningful comparison tables and clinical reasoning.

### Management and pharmacology
- Initial assessment, stabilization and emergency management.
- First-line, second-line, alternative and definitive treatments.
- Supportive, nonpharmacological, surgical and interventional management.
- Severity-based treatment.
- Admission, ICU, referral and discharge criteria.
- Treatment monitoring, escalation and follow-up.
- Drug mechanisms, indications, doses, routes, frequency, duration, contraindications, adverse effects, interactions and monitoring.
- Renal and hepatic adjustments.
- Pediatric, pregnancy and lactation considerations.
- Relevant Indian and international guideline differences.

### Complications, prognosis and prevention
- Acute and chronic complications, mechanisms, recognition and management.
- Prognostic factors, recurrence and long-term outcomes.
- Prevention, vaccination, prophylaxis, screening and infection control.
- Relevant Indian national health programmes.
- Patient education and follow-up.

### NEET-PG and INI-CET preparation
- High-yield examination concepts.
- Important one-liners, buzzwords, eponyms and associations.
- Classical clinical presentations.
- Important diagnostic criteria and numerical values.
- Investigation-of-choice and drug-of-choice concepts with appropriate context.
- Integrated basic science concepts.
- Image-based questions and interpretation.
- Common examination traps and frequently confused diseases.
- Rapid revision tables and useful mnemonics.
- Active recall flashcards.
- Original clinical vignette-based MCQs with explanations of correct and incorrect options.
- Representative educational clinical cases.

Aim for 10–20 meaningful original MCQs for major diseases where justified.

Never falsely label generated questions as previous-year examination questions.

### References
- Authoritative medical guidelines, textbooks and research.
- Clickable official URLs and accurate publication information.
- Claim-level evidence for important clinical recommendations.
- Guideline versions and review dates.

Use detailed explanations that teach WHY, HOW and WHEN, rather than merely listing facts.

Content depth should reflect disease complexity and examination importance. Do not artificially pad chapters or force identical section lengths.

Distinguish traditional examination teaching from current clinical guidelines when they differ.

Do not fabricate medical facts, references, statistics, drug doses, diagnostic thresholds or treatment recommendations.

Use reliable sources such as WHO, ICMR, MoHFW, NCDC, CDC, NICE, relevant specialty societies, national health programmes, PubMed-indexed research and official prescribing information.

Prioritize correcting potentially harmful existing inaccuracies.

## 3. Autonomous research and content development

I do not want to manually generate disease chapters, create separate research chats or copy and paste hundreds of disease descriptions.

Build a standalone, persistent and largely autonomous medical research and processing pipeline.

The pipeline should automatically:

1. Select the next incomplete or inadequate disease.
2. Identify missing or weak sections.
3. Retrieve relevant authoritative medical evidence through authorized sources and APIs.
4. Cache evidence, references and guideline versions.
5. Generate comprehensive educational content using available free cloud models and suitable local models.
6. Organize the content into the existing disease schema.
7. Preserve detailed explanations and source provenance.
8. Identify missing, contradictory, duplicated or unsupported information.
9. Validate the structured content.
10. Generate a disease-page preview.
11. Import content that passes applicable quality gates.
12. Queue unresolved clinical issues for further review.
13. Save progress and continue with the next disease.

Use PubMed, Europe PMC and other suitable authorized research sources where practical.

Support optional imports from ChatGPT Instant, Markdown, JSON and externally supplied research, but do not make manual transfer my primary workflow.

Do not automate unsupported consumer AI interfaces or circumvent usage limits.

Preserve raw research and previous disease versions. Do not silently overwrite validated medical content.

Implement resumable queues, caching, retry limits, duplicate prevention, error handling, provider fallback and persistent progress.

The local pipeline should continue suitable work independently when my ChatGPT allowance is exhausted, provided my computer is running.

## 4. Local models, free APIs and resource optimization

My ChatGPT Plus allowance is limited. Minimize unnecessary use of advanced cloud models.

Inspect the actual Windows environment, PowerShell, Ollama, installed models, available RAM, VRAM, storage, Python, Node.js, Git and existing API integrations.

Previously reported hardware includes 16 GB RAM and 4 GB NVIDIA VRAM. Verify actual specifications.

Previously reported local models include Qwen Coder 3B, Qwen Coder 7B, Qwen3 4B, Qwen Agent and Qwen Dev. Verify which are actually installed and functional.

Benchmark existing models before downloading additional ones.

I am willing to install a stronger local model, such as Qwen3 8B or a more suitable available alternative, if testing demonstrates a meaningful improvement on my hardware.

Use deterministic Python or JavaScript for tasks that do not require AI.

Use local models for:

- Content organization and restructuring.
- Evidence extraction from supplied documents.
- Schema mapping.
- JSON generation and repair.
- Metadata and terminology normalization.
- Coding, debugging and refactoring.
- Test generation.
- Internal link suggestions.
- Identifying missing information.
- Flashcards and MCQs derived from supplied medical content.

Use my existing Gemini and Groq free API integrations where available and appropriate.

Implement automatic provider selection, quota tracking, rate-limit handling, caching, retries and local fallback.

Never activate paid billing or incur API charges without my permission.

Reserve advanced ChatGPT models for:

- Complex medical reasoning.
- Difficult evidence interpretation.
- Resolving conflicting clinical recommendations.
- High-risk medical accuracy checks.
- Complex architectural decisions.
- Difficult debugging.
- Quality reviews that require stronger reasoning.

Use the lowest-cost reliable model for each task.

Avoid repeatedly loading the entire repository, medical database or previous conversation.

Process individual disease sections where appropriate, reuse verified medical concepts, cache outputs and maintain concise persistent project memory.

Run local workloads according to available hardware resources. Do not use parallel cloud subagents.

If direct local access is unavailable, provide executable PowerShell scripts or commands. Never claim local execution without confirming it.

## 5. Disease-page redesign and application functionality

I dislike the existing disease-page presentation because information is unevenly distributed, inconsistently arranged and difficult to study.

Redesign one universal disease renderer instead of manually redesigning hundreds of individual pages.

Create a professional medical textbook-style interface with:

- Consistent medical heading order.
- Persistent collapsible chapter navigation.
- Comfortable reading width.
- Consistent typography, spacing and margins.
- Properly organized paragraphs and subsections.
- Responsive comparison tables.
- Relevant clinical images and diagrams.
- Anchor navigation.
- Section search.
- Bookmarks and reading progress.
- Clickable internal and external references.
- Responsive desktop, mobile and iPad layouts.
- Professional light and dark themes.

Avoid excessive cards, badges, decorative elements, unnecessary whitespace and inconsistent layouts.

Organize the existing disease schema under logical primary sections:

1. Overview and epidemiology.
2. Etiology and basic sciences.
3. Pathophysiology.
4. Clinical presentation.
5. Investigations and diagnosis.
6. Differential diagnosis.
7. Management and pharmacology.
8. Complications, prognosis and prevention.
9. NEET-PG preparation.
10. References.

Preserve all applicable detailed subheadings.

Provide three synchronized reading modes:

- Detailed Study: comprehensive textbook-style medical explanations.
- Rapid Revision: high-yield facts, tables, flashcards and examination traps.
- Clinical Reference: appropriately verified diagnostic criteria, management algorithms, medication information and monitoring.

Use one canonical medical dataset rather than maintaining three conflicting copies.

Include accurate, appropriately licensed clinical images, pathology illustrations, radiology, ECGs, diagrams, charts and clinical sounds where applicable. Do not present inaccurate AI-generated images as authentic clinical findings.

Make the application interconnected like Wikipedia, linking diseases, drugs, investigations, symptoms, anatomy, complications, diagnostic criteria and related medical concepts.

Create reusable drug and medical concept monographs where appropriate, while preserving disease-specific clinical context.

Audit and repair existing functionality, including:

- Global and disease search.
- Subject-wise and system-wise navigation.
- Synonyms and abbreviations.
- Internal and external links.
- Emergency medicine sections.
- Drug references.
- Clinical calculators and scoring systems.
- Laboratory reference ranges.
- Medical images.
- MCQs and flashcards.
- Bookmarks and study progress.
- Local AI integration.
- Offline functionality where supported.
- Data storage.
- Loading performance and error handling.

Verify calculator formulas, units, interpretation and test cases.

Use efficient indexing, progressive loading and reusable components.

Protect private patient information. Never send identifiable patient data to external AI providers or GitHub.

Prioritize fixing existing functionality before introducing unnecessary new features.

## 6. Medical quality gates and testing

Separate structural validation from medical evidence verification.

A disease is not complete merely because every heading contains text.

Establish persistent quality states distinguishing:

- Research collected.
- Drafted.
- Structurally validated.
- Evidence checked.
- Medical review pending.
- Clinician reviewed.
- Published.

Track these at disease and, where necessary, individual claim level.

Never claim clinician review unless a qualified human clinician has actually reviewed the content.

Agreement between AI models is not proof of medical accuracy.

Verify clinically important claims against actual source material, not just the existence of a reference URL.

Pay particular attention to drug dosages, emergency management, diagnostic thresholds, pediatric treatment, pregnancy, critical care and contraindications.

Do not publish unverified high-risk recommendations as validated clinical guidance. Keep them appropriately restricted or flagged for review.

Use automated tests to verify:

- Schema integrity.
- Disease IDs.
- Missing fields.
- Duplicate content.
- Internal links.
- External reference validity.
- Search behavior.
- Import correctness.
- Calculator functionality.
- Rendering and responsiveness.
- Database integrity.
- Application regressions.

Before mass generation, demonstrate the complete research-to-publication pipeline on representative diseases.

Use examples such as enteric fever, dengue, diabetes mellitus or myocardial infarction, depending on existing content quality.

The demonstration must confirm that:

- Detailed medical explanations are preserved.
- Content is correctly organized.
- Important claims have supporting evidence.
- Unverified clinical information is flagged.
- The disease page renders correctly in all reading modes.
- The pipeline can resume after interruption.
- Existing validated content is not lost.
- Local processing can operate without continuous advanced ChatGPT supervision.

Do not begin uncontrolled mass generation until these acceptance criteria are satisfied.

## 7. Persistent progress and GitHub

Maintain and reuse existing project documentation, including equivalents of:

- AGENTS.md
- PROJECT_STATE.md
- PROGRESS.json
- DISEASE_SCHEMA.md
- TASKS.md
- HANDOFF.md
- RESEARCH_HANDOFF.md

Add persistent medical audit, disease queue, content quality standards and model-routing configuration where necessary.

Avoid redundant files.

Record actual disease counts, completion levels, medical review status, source provenance, failed tasks, validation results, model usage, known issues and next actions.

Ensure that a new development conversation can resume without reading the entire previous conversation history.

Use GitHub for safe, meaningful checkpoints.

Verify repository state before editing. Run relevant tests before committing. Preserve previous versions and avoid destructive operations.

Never commit API keys, credentials, private patient data or unnecessary sensitive files.

Push verified checkpoints when access is available.

Provide concise checkpoint reports containing actual progress, tests, medical issues, local models used, processing performance, latest commit and blockers.

Do not fabricate progress, token savings or completed medical reviews.

## 8. Execution priorities — begin immediately

Do not spend the available allowance producing another extensive plan.

Execute in the following order, adapting to the actual repository state:

**Priority 1 — Inspect and stabilize**

Verify the repository, preserve a checkpoint, inspect existing functionality and identify medical quality problems. Perform an automated structural audit of the database and prioritize potentially harmful medical inaccuracies.

**Priority 2 — Build the independent local-first pipeline**

Implement or improve automated research, model routing, evidence caching, disease queues, validation and imports.

Ensure that routine processing can continue without an active advanced ChatGPT session.

**Priority 3 — Fix the universal disease-page layout**

Create a consistent reading experience and repair important existing application functionality.

**Priority 4 — Establish exemplary disease chapters**

Produce and test several genuinely comprehensive, evidence-supported chapters that demonstrate the expected medical and educational quality.

**Priority 5 — Systematic database expansion**

Once the pipeline and representative chapters satisfy acceptance criteria, progressively audit, correct and expand all existing diseases.

Prioritize high-yield NEET-PG topics, common diseases, clinically important conditions and dangerous existing inaccuracies.

Build comprehensive educational coverage first, while progressively strengthening verified clinical-reference content.

**Priority 6 — Continuous improvement**

Continue expanding the database, correcting deficiencies, maintaining evidence, improving functionality and saving checkpoints.

Work in manageable batches. Do not sacrifice medical accuracy for completion statistics.

If a genuine blocker requires my involvement, explain exactly what I need to do. Otherwise, make reasonable implementation decisions independently.

My goal is to minimize manual involvement and advanced-model consumption while maximizing medical accuracy, educational depth, application quality and sustainable development.

Begin actual implementation now from the latest verified project state.
