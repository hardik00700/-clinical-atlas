# Clinical Atlas India – research handoff

Catalog snapshot: application-content checkpoint **archive without Git metadata**. Generated from the repository catalog and PROGRESS.json, not an estimated disease count. This file is intended for a separate ChatGPT research session. It contains no patient data.

## 1. Scope and status

- 565 catalog topics (including diseases, syndromes, clinical presentations and procedures).
- 47 expanded records with all 15 explicit reading groups, **not** fully completed checklist or clinician-approved monographs.
- 38 other expanded / partial records.
- 480 concise-only records; these are not empty, but detailed chapters have not yet been expanded.
- Clinician-signed-off topics: 0.
- Current checklist: 310 fields; 4742 linked topic-field pairs. Mapped is not equivalent to fully verified or complete.

## 2. Instructions for the research session

Follow the current canonical outline and source-verification policy, which supersede historical group-order guidance in this handoff.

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

Work in small batches. Continue with leptospirosis ID 4 as an **additive expansion**; then use the queue below or coordinate with the main development chat before claiming an ID. Do not rewrite earlier clinical material unnecessarily. For concise-only topics, produce substantive, disease-specific coverage across all 15 reading groups, with multiple entries per group when clinically appropriate. For existing chapters, return new passages only and identify any proposed corrections separately; the importing agent will reconcile them against the existing chapter. Adapt procedural and presentation topics to their relevant scope.

Use ChatGPT for original medical writing and source verification. Use current authoritative Indian guidelines (ICMR, NCDC, MoHFW/NHM, relevant Indian specialty bodies), WHO and appropriate international specialty guidelines, official drug labels, systematic reviews, and primary trials. Avoid repeated searches of identical sources: build source bundles and verify high-risk or changing decisions against exact guidance. Verify every dosage, formulation, route, interval, duration, maximum, organ adjustment, contraindication, interaction, population threshold, diagnostic accuracy number, epidemiological statistic and resuscitation recommendation. Distinguish regional/state practice, local antimicrobial resistance, adult/child/pregnancy and inpatient/outpatient populations. Never fabricate a source, PYQ, statistic, or dose. Never treat an inaccessible reference or a model recollection as verified. If information is uncertain, mark the row draft and explain the unresolved issue; provide a separate concise verification note. Do not add stock generic filler, falsely claim a gold standard, or present invented PYQs as genuine. Cite original MCQs as original. Preserve educational framing pending independent clinician review.

## 3. Import-ready contract

Return one UTF-8 JSON file per topic, named by ID (e.g. research-3.json). No Markdown fences within the file. A record is the same chapter schema already used by the application, plus intake-only mode. Use the exact catalog ID and title; the chapter title may be descriptive. For new topics mode is "new"; for existing expanded topics use "append". Related IDs must exist in the catalog. Include the exact applicable catalog primary guideline URL if relevant and additional authoritative source keys in refs. The key should be unique, e.g. r3NCDC2025. Each value is [descriptive source label including version/date if known, exact HTTPS URL]. Sources in each row must resolve in refs (or existing refs for additive material). Avoid changing existing keys. A row contains exactly the fields section, heading, text, sources, verifiedOn, reviewStatus, fields, group. group is an integer 1–15 (the final reading groups in the original schema); section is a legacy validation ID (below). fields uses exact checklist keys [table number].[heading] from the original schema; do not invent keys. For each new record, cover all 15 groups; at least 24 substantive rows is the existing grouped-chapter regression minimum. For additions, map only the genuine new content; use a different heading from existing rows. All externally supplied content is staged only until reviewed. Use source-reviewed only for claims actually checked against a source; draft where unresolved. Do not use clinician-reviewed without independent clinician approval. Use actual date checked, YYYY-MM-DD. Each text may contain short paragraphs and newline-delimited bullets. Keep original specific source references beside every row.

Example structure (illustrative placeholders only; do not submit these):
```json
{
  "mode": "append",
  "id": 3,
  "title": "Enteric fever in India — culture, severity and resistance",
  "related": [],
  "refs": {
    "r3Example": [
      "Source description and date",
      "https://example.invalid/guideline"
    ]
  },
  "rows": [
    {
      "section": "management",
      "heading": "A new unique heading",
      "text": "Original, verified clinical passage",
      "sources": [
        "r3Example"
      ],
      "verifiedOn": "YYYY-MM-DD",
      "reviewStatus": "draft",
      "fields": [
        "1.Definition"
      ],
      "group": 6
    }
  ]
}
```

The existing application-content JSON sample in section 9 omits intake-only mode. The main workspace will inspect research-import/inbox, run node tools/import-research.cjs <file paths> for dry-run validation, and may add --stage to save structurally valid submissions into research-import/review. This is not clinical acceptance and does not update the app. The main developer must review evidence and integrate via the established chapter tools, preserve existing work, run validation and UI tests, update progress and commit. Proposed corrections to existing passages should be kept separate instead of silently overwriting.

## 4. Priority queue

Review remaining ID 3 and 5 gaps per START_HERE.md. Next IDs 4 (leptospirosis), 2 (chikungunya), 0 (dengue), 1 (malaria); new priority queue from TASKS.md includes IDs 135 (postpartum haemorrhage), 131 (D&C), 133 (heavy menstrual bleeding) and 134 (hysterectomy). Coordinate all assignments with the main developer so two sessions do not draft the same topic. Then continue the remaining short-topic list below in clinically related batches. The catalog includes procedures and presentations: do not invent disease-specific headings if they do not apply.

### Expanded chapters with all 15 groups (still require item-level review)
| ID | Catalog name | Subject | Explicit groups | Mapped checklist fields | Catalog primary source URL |
|---:|---|---|---:|---:|---|
| 0 | Dengue | Fever series | 15/15 | 47/310 | https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue |
| 1 | Malaria | Fever series | 15/15 | 49/310 | https://www.who.int/news-room/fact-sheets/detail/malaria |
| 2 | Chikungunya | Fever series | 15/15 | 65/310 | https://www.who.int/news-room/questions-and-answers/item/chikungunya |
| 3 | Enteric fever | Fever series | 15/15 | 68/310 | https://www.cdc.gov/typhoid-fever/hcp/clinical-guidance/index.html |
| 4 | Leptospirosis | Fever series | 15/15 | 61/310 | https://www.cdc.gov/leptospirosis/hcp/clinical-overview/ |
| 5 | Scrub typhus | Fever series | 15/15 | 60/310 | https://www.cdc.gov/typhus/hcp/clinical-overview/clinical-overview-of-scrub-typhus.html |
| 96 | Bradyarrhythmias | Cardiology | 15/15 | 89/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1771492063_bradyarrthymia13_2_2.pdf |
| 100 | STEMI | Cardiology | 15/15 | 87/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768823342_cardiology_1-5.pdf |
| 115 | Chronic Kidney Disease(CKD) | Nephrology | 15/15 | 25/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807344_chronickidneydisease-updated.pdf |
| 117 | Urinary Tract Infection(UTI) | Nephrology | 15/15 | 81/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807340_uti.pdf |
| 122 | Acute paralysis | Neurology | 15/15 | 89/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952346_neurology_acute_paralysis.pdf |
| 123 | Dementia | Neurology | 15/15 | 89/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952345_neurology_dementia.pdf |
| 124 | Epilepsy | Neurology | 15/15 | 92/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952345_neurology_epilepsy.pdf |
| 125 | Headache | Neurology | 15/15 | 81/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952344_neurology_headache.pdf |
| 126 | Neuro-infections | Neurology | 15/15 | 96/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952343_neurology_neuroinfections.pdf |
| 127 | Stroke | Neurology | 15/15 | 119/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952342_neurology_stroke.pdf |
| 130 | Antenatal Diagnosis and Management | Obstetrics & Gynecology | 15/15 | 156/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1771568619_ante-natalmanagementofnormalpregnancy-7.pdf |
| 131 | Dilatation & Curettage(D&C) | Obstetrics & Gynecology | 15/15 | 59/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382529_updateddc.pdf |
| 132 | Fibroids and polyps | Obstetrics & Gynecology | 15/15 | 150/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382529_updateduterinefibroidsandpolyps.pdf |
| 133 | Heavy menstrual bleeding | Obstetrics & Gynecology | 15/15 | 77/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382529_updatedheavymenstrualbleeding.pdf |
| 134 | Hysterectomy | Obstetrics & Gynecology | 15/15 | 65/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382528_updatedhysterectomyforbenigngynaecologicalconditions.pdf |
| 135 | Post partum haemorrhage(PPH) | Obstetrics & Gynecology | 15/15 | 92/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382528_updatedpostpartumhaemorrhage.pdf |
| 138 | Acute Encephalitis Syndrome(AES) | Paediatrics | 15/15 | 118/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725959608_paediatrics_acute_encephalitis_syndrome.pdf |
| 139 | Dengue in children | Paediatrics | 15/15 | 118/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_dengue_fever.pdf |
| 140 | Diarrhoea in children | Paediatrics | 15/15 | 119/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_diarrhea.pdf |
| 141 | Fever in Children | Paediatrics | 15/15 | 136/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_fever_in_children.pdf |
| 142 | Paediatric sepsis | Paediatrics | 15/15 | 201/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_sepsis_and_septic_shock_in_children.pdf |
| 143 | Severe Acute Malnutrition(SAM) | Paediatrics | 15/15 | 201/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952337_paediatrics_severe_acute_malnutrition.pdf |
| 144 | Severe pneumonia in children | Paediatrics | 15/15 | 266/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952336_paediatrics_severe_pneumonia.pdf |
| 214 | Type 2 diabetes mellitus | Endocrinology | 15/15 | 78/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567245_diabetes_mellitus_type_2.pdf |
| 215 | Diabetic Ketoacidosis | Endocrinology | 15/15 | 89/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567244_diabetic_ketoacidosis.pdf |
| 618 | Gastro-oesophageal reflux disease (GERD) | Gastroenterology | 15/15 | 94/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/gastroesophageal-reflux-disease-gerd |
| 628 | Polycystic ovary syndrome (PCOS) | Obstetrics & Gynecology | 15/15 | 109/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/abnormal-uterine-bleeding/polyendocrine-metabolic-ovarian-syndrome-pmos |
| 629 | Endometriosis | Obstetrics & Gynecology | 15/15 | 109/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/endometriosis/endometriosis |
| 630 | Ectopic pregnancy | Obstetrics & Gynecology | 15/15 | 76/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/ectopic-pregnancy |
| 631 | Pre-eclampsia and eclampsia | Obstetrics & Gynecology | 15/15 | 53/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/preeclampsia-and-eclampsia |
| 632 | Gestational diabetes | Obstetrics & Gynecology | 15/15 | 54/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/diabetes-mellitus-in-pregnancy |
| 633 | Placenta praevia | Obstetrics & Gynecology | 15/15 | 53/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placenta-previa |
| 645 | Anaphylaxis | Emergency medicine | 15/15 | 91/310 | https://www.msdmanuals.com/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/anaphylaxis |
| 1043 | Ventricular tachycardia | Cardiology | 15/15 | 79/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ventricular-tachycardia-vt |
| 1044 | Ventricular fibrillation | Cardiology | 15/15 | 83/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/ventricular-fibrillation-vf |
| 1047 | Sick sinus syndrome | Cardiology | 15/15 | 77/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/sick-sinus-syndrome |
| 1048 | Complete heart block | Cardiology | 15/15 | 48/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block |
| 1066 | Barrett oesophagus | Gastroenterology | 15/15 | 43/310 | https://www.guidelinecentral.com/guideline/13268/ |
| 1116 | Hypoglycaemia | Endocrinology | 15/15 | 88/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/hypoglycemia |
| 1305 | Snakebite envenomation | Emergency medicine | 15/15 | 85/310 | https://ncdc.mohfw.gov.in/wp-content/uploads/2024/07/NATIONAL-ACTION-PLAN-FOR-PREVENTION-AND-CONTROL-OF-SNAKEBITE-ENVENOMING-NAPSE.pdf |
| 1309 | Septic shock | Emergency medicine | 15/15 | 89/310 | https://www.msdmanuals.com/professional/critical-care-medicine/sepsis-and-septic-shock/sepsis-and-septic-shock |

### Expanded but partial or legacy chapters (preserve and deepen)
| ID | Catalog name | Subject | Explicit groups | Mapped checklist fields | Catalog primary source URL |
|---:|---|---|---:|---:|---|
| 6 | Tuberculosis | Fever series | 0/15 | 95/310 | https://www.who.int/news-room/fact-sheets/detail/tuberculosis |
| 95 | Atrial Fibrillation | Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768823343_cardiology_1-1.pdf |
| 97 | Heart failure | Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768823345_cardiology_1-3.pdf |
| 98 | NSTEMI | Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768823342_cardiology_1-4.pdf |
| 99 | Stable angina | Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768823342_cardiology_1-6.pdf |
| 101 | Hypertension in Adults | Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1778941063_hypertensioninadults_final.pdf |
| 105 | Acute Rhinosinusitis | ENT | 0/15 | 18/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952292_ent_acute_rhinosinusitis.pdf |
| 106 | Chronic Rhinosinusitis | ENT | 0/15 | 18/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952351_ent_chronic_rhinosinusitis.pdf |
| 107 | Epistaxis | ENT | 0/15 | 16/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952351_ent_epistaxis.pdf |
| 108 | Hearing Impairment | ENT | 0/15 | 17/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952350_ent_hearing_impairment.pdf |
| 109 | Neck Space Infection | ENT | 0/15 | 17/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952350_ent_neck_space_infection.pdf |
| 110 | Otorrhoea | ENT | 0/15 | 17/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952350_ent_otorrhoea.pdf |
| 111 | Pharyngitis and Sore Throat | ENT | 0/15 | 20/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952349_ent_pharyngitis_and_sore_throat.pdf |
| 114 | Acute Kidney Injury(AKI) | Nephrology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807239_acutekidneyinjury-updated.pdf |
| 116 | Glomerular Diseases | Nephrology | 0/15 | 16/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807344_glomerulardiseases-updated.pdf |
| 118 | Hemodialysis | Nephrology | 0/15 | 15/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807343_hemodialysis-new2.pdf |
| 119 | Peritoneal Dialysis | Nephrology | 0/15 | 17/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1784807341_peritonealdialysis-new1.pdf |
| 172 | Adult Abdominal Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964690_1_adult_abdominal_tb_18032022.pdf |
| 173 | Adult Lymph Node Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964690_2_adult_lymphadenopathy_18032022.pdf |
| 174 | Adult Musculoskeletal Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964689_3_eptb-musculoskeletal_18032022.pdf |
| 175 | Adult Pericardial Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964689_4_pericardial_tb_15032022.pdf |
| 176 | Adult Pleural Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 10/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964689_5_plural_tb_18032022.pdf |
| 177 | Adult Tubercular Meningitis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964688_6_adult_tbm_21032022.pdf |
| 178 | Cutaneous Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964688_7_skin_tuberculosis_18032022.pdf |
| 179 | Female Genital Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964688_8_fgtm_15032022.pdf |
| 180 | Genitourinary Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964688_9_genitourinary_tuberculosis_16032022.pdf |
| 181 | Intraocular Tuberculosis | Adult Extrapulmonary Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964687_10_intraocular_tuberculosis_15032022.pdf |
| 189 | Paediatric Abdominal Tuberculosis | Paediatric Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964684_1_paediatric_abdominal_tb.pdf |
| 190 | Paediatric Intrathoracic Tuberculosis | Paediatric Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964684_2_paediatric_intrathoracis_tb.pdf |
| 191 | Paediatric Lymph node Tuberculosis | Paediatric Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964682_3_paediatric_ln_tb.pdf |
| 192 | Paediatric Osteoarticular Tuberculosis | Paediatric Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964681_4_paediatric_osteoarticular_tb.pdf |
| 193 | Paediatric Tubercular Meningitis | Paediatric Tuberculosis | 0/15 | 8/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964680_5_paediatric_tubercular_meningitis.pdf |
| 213 | Type 1 diabetes mellitus | Endocrinology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567249_diabetes_mellitus_type_1.pdf |
| 229 | Diabetic Foot | General Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567742_diabetic_foot.pdf |
| 369 | Diabetic Retinopathy | Ophthalmology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569102_diabetic_retinopathy.pdf |
| 1113 | Diabetic kidney disease | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/diabetic-nephropathy |
| 1115 | Hyperosmolar hyperglycaemic state | Endocrinology | 0/15 | 0/310 | https://diabetesjournals.org/care/article/47/8/1257/156750/Hyperglycemic-Crises-in-Adults-With-Diabetes-A |
| 1117 | Diabetic neuropathy | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/long-term-complications-of-diabetes-mellitus |

### Concise-only topics (detailed expansion queue)
| ID | Catalog name | Subject | Explicit groups | Mapped checklist fields | Catalog primary source URL |
|---:|---|---|---:|---:|---|
| 147 | Alcohol Use Disorder | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952335_psychiatry_alcohol_use_disorders.pdf |
| 148 | Anxiety and OCD | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952333_psychiatry_anxiety_disorder.pdf |
| 149 | Child and Adolescent Behavioral Disorders | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952332_psychiatry_child_behavioral_disorder.pdf |
| 150 | Child and Adolescent Developmental Disorders | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952333_psychiatry_developmental_problems.pdf |
| 151 | Child and Adolescent Emotional Disorders | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952332_psychiatry_childhood_emotional_disorders.pdf |
| 152 | Depression | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952332_psychiatry_depression.pdf |
| 153 | Psychotic Disorders | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952331_psychiatry_psychosis.pdf |
| 154 | Somatoform Disorders | Psychiatry | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952330_psychiatry_somatoform_disorder.pdf |
| 157 | Acute respiratory infections(ARI) | Pulmonology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725963734_pulmonology_acute_respiratory_infections.pdf |
| 158 | Asthma | Pulmonology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952329_pulmonology_asthma.pdf |
| 159 | Chronic Obstructive Pulmonary Disease(COPD) | Pulmonology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952329_pulmonology_chronic_obstructive_pulmonary_disease.pdf |
| 160 | Respiratory failure | Pulmonology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952328_pulmonology_respiratory_failure.pdf |
| 163 | Acute Urinary Retention | Urology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768800257_acuteurinaryretentioninmen3.pdf |
| 164 | Gross hematuria | Urology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768800256_grosshaematuria-2.pdf |
| 165 | Male infertility | Urology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1765885318_maleinfertility2.pdf |
| 166 | Renal & Ureteric Stones | Urology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768800256_renalanduretericstones3.pdf |
| 167 | Scrotal swelling | Urology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1768800255_scrotalswelling3.pdf |
| 184 | ATT Drug Dosages | Investigations Treatment | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964686_2_ntep_18032022.pdf |
| 185 | ATT Hepatitis | Investigations Treatment | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964686_3_antitubercular_therapy_hepatitis_18032022.pdf |
| 186 | Microbiological Workup for Adult Extrapulmonary TB | Investigations Treatment | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964685_1_microbiological_18032022.pdf |
| 197 | Acne and rosacea | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967368_acne_roseacea.pdf |
| 198 | Alopecia | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967368_alopecia.pdf |
| 199 | Bacterial skin Infections | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967368_bacterial_skin_infections.pdf |
| 200 | Cutaneous adverse drug reactions Part A | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967367_cutaneous_part_a.pdf |
| 201 | Cutaneous adverse drug reactions Part B | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967367_cutaneous_part_b.pdf |
| 202 | Dermatophytosis | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967367_dermatophytoses.pdf |
| 203 | Eczema/Dermatitis | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967367_eczema.pdf |
| 204 | Immunobullous dermatoses | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967366_immunobullous.pdf |
| 205 | Psoriasis | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967366_psoriasis.pdf |
| 206 | Rationale use of Topical Steroids | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967365_rational_use_of_topical_medications.pdf |
| 207 | Scabies | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967365_scabies.pdf |
| 208 | Urticaria and angioedema | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967365_urticaria_and_angioedema.pdf |
| 209 | Varicella and herpes zoster | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967364_varicella__herpes_zoster.pdf |
| 210 | Vitiligo | Dermatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1725967363_vitiligo.pdf |
| 216 | Fragility Fractures | Endocrinology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567244_fragility_fractures.pdf |
| 217 | Hyponatremia | Endocrinology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567243_approach_to_hyponatremia.pdf |
| 218 | Hypothyroidism | Endocrinology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567243_hypothyroidism.pdf |
| 221 | Gastrointestinal Bleed Part A | Gastroenterology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567564_gastrointestinal_bleed_part_a.pdf |
| 222 | Gastrointestinal Bleed Part B | Gastroenterology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567564_gastrointestinal_bleed_part_b.pdf |
| 223 | Jaundice | Gastroenterology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567564_jaundice.pdf |
| 224 | Liver failure | Gastroenterology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567562_liver_failure.pdf |
| 227 | Appendicitis | General Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567743_appendicitis.pdf |
| 228 | Common Bile Duct Stone | General Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567743_common_bile_duct_stone.pdf |
| 230 | Gall Stone Disease | General Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567742_gall_stone_disease.pdf |
| 231 | Ventral Hernia | General Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726567741_ventral_hernia.pdf |
| 234 | Sickle Cell Disease | Haemolytic Anaemia | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568229_sickle_cell_disease.pdf |
| 237 | Female Infertility | Infertility | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568410_female_infertility.pdf |
| 240 | Feeds and Fluids | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568622_feeds_fluids_in_neonates.pdf |
| 241 | Thermal Care | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568617_thermal_care_newborn.pdf |
| 242 | Neonatal Triage | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568620_neonatal_emergency_triage.pdf |
| 243 | Neonatal Hypoglycemia | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568620_neonatal_hypoglycemia.pdf |
| 244 | Neonatal Jaundice | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568620_neonatal_jaundice.pdf |
| 245 | Neonatal Seizures | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568620_neonatal_seizures.pdf |
| 246 | Neonatal Transport | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568619_neonatal_transport.pdf |
| 247 | Post Asphyxial Management of Neonates | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568619_post_asphyxial.pdf |
| 248 | Respiratory Distress in Neonates | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568619_respiratory_distress.pdf |
| 249 | Neonatal Sepsis | Neonatology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568618_sepsis_neonates.pdf |
| 252 | Breast Cancer | Oncology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568905_breast_cancer.pdf |
| 253 | Oral and Lip Cancer | Oncology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568903_lip_and_oral_cancer.pdf |
| 254 | Lung Cancer | Oncology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726568902_lung_cancer.pdf |
| 368 | Cataract | Ophthalmology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569103_cataract.pdf |
| 370 | Glaucoma | Ophthalmology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569102_glaucoma.pdf |
| 377 | Septic arthritis | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1728474671_septic.pdf |
| 378 | Supracondylar fracture of Humerus in Children | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1728474669_supracondylar_fracture.pdf |
| 385 | Acute Scrotum | Paediatric Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569369_acute_scrotum_in_children.pdf |
| 386 | Hernia in children/ Congenital Hernia | Paediatric Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569368_congenital_inguinal_hernias.pdf |
| 387 | Constipation | Paediatric Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569368_constipation.pdf |
| 388 | Empyema | Paediatric Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569368_empyema_thoracis.pdf |
| 389 | Undescended Testes | Paediatric Surgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726569367_undescended_testis.pdf |
| 399 | Acute Aortic Syndrome | Cardiothoracic and Vascular Surgery(CTVS) | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726643579_1_acute_aortic_syndrome.pdf |
| 400 | Acute Limb Ischemia | Cardiothoracic and Vascular Surgery(CTVS) | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726643577_2_acute_limb_ischemia.pdf |
| 401 | Chest Trauma | Cardiothoracic and Vascular Surgery(CTVS) | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726643578_3_chest_trauma.pdf |
| 402 | Chronic Lower Limb Ischemia (CLLI) | Cardiothoracic and Vascular Surgery(CTVS) | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726643577_4_chronic_lower_limb_ischemia.pdf |
| 403 | Surgical Management of Coronary Artery Disease | Cardiothoracic and Vascular Surgery(CTVS) | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726643576_5_surgery_for_cad.pdf |
| 409 | Image Guided Drainage of Intra Abdominal Abscess | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644030_1_image_guided_drainage_of_intra_abdominal_abscess.pdf |
| 410 | Image Guided Management of Haemoptysis | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644027_2_image_guided_management_of_haemoptysis.pdf |
| 411 | Image Guided Therapies for Primary Liver Tumors | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644027_3_therapies_for_primary_liver_tumors.pdf |
| 412 | Image Guided Management of Obstructive Jaundice | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644019_4_image_guided_management_of_obstructive_jaundice.pdf |
| 413 | Image Guided Management of Stroke | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644021_5_image_guided_management_of_stroke.pdf |
| 414 | Image Guided Management of Vaginal Bleeding | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644012_6_image_guided_management_of_vaginal_bleeding.pdf |
| 415 | Image Guided Management of Varicose Veins (Chronic Venous Insufficiency) | Interventional Radiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726644017_7_image_guided_management_of_varicose_veins.pdf |
| 422 | Suspected Brain Tumor | Neurosurgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645069_1_brain_tumors.pdf |
| 423 | Head Injury | Neurosurgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645069_2_head_injury.pdf |
| 424 | Spinal Injury | Neurosurgery | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645068_3_spinal_injury.pdf |
| 431 | Ankle Fractures | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645316_1_ankle_fractures.pdf |
| 432 | Distal Femur Fractures | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645316_2_distal_femur_fractures.pdf |
| 433 | Fracture Distal End Radius | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645316_3_fracture_distal_end_radius.pdf |
| 434 | Fracture Neck of Femur | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645315_4_fracture_neck_of_femur.pdf |
| 435 | Hip Osteoarthritis | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645315_5_hip_oa.pdf |
| 436 | Intertrochanteric Femoral Fractures | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645314_6_intertrochanteric_femoral_fractures.pdf |
| 437 | Lower Back Pain | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645314_7_low_back_pain.pdf |
| 438 | Neck Pain | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645314_8_neck_pain.pdf |
| 439 | Open Fractures | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645314_9_open_fracture.pdf |
| 440 | Osteoarthritis of Knee Joint | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726645313_10_osteoarthritis.pdf |
| 441 | Tibial Plateau Fractures | Orthopaedics | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1742815718_tibialplateaufractures.pdf |
| 447 | Acute Rheumatic Fever | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651147_1_acute_rheumatic_fever.pdf |
| 448 | Critical Heart Disease in the Newborn | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651147_2_critical_heart_disease_in_the_newborn.pdf |
| 449 | Pediatric Heart Failure | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651147_3_pediatric_heart_failure.pdf |
| 450 | Kawasaki Disease | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651146_4_kawasaki_disease_new.pdf |
| 451 | Left to Right Shunt Lesions | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651145_5_left_to_right_shunt_lesions.pdf |
| 452 | Tachyarrhythmias | Pediatric Cardiology | 0/15 | 0/310 | https://www.icmr.gov.in/icmrobject/uploads/STWs/1726651144_6_tachyarrhythmia.pdf |
| 501 | Anaemia | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/anaemia |
| 502 | Obesity | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight |
| 503 | Hepatitis B | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/hepatitis-b |
| 504 | Hepatitis C | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/hepatitis-c |
| 505 | Rabies exposure | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/rabies |
| 506 | Acute diarrhoeal disease | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease |
| 507 | Seasonal influenza | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal) |
| 508 | Cervical cancer | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/cervical-cancer |
| 509 | Measles | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/measles |
| 510 | HIV infection | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/hiv-aids |
| 511 | Cholera | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/cholera |
| 512 | Leprosy | Public health | 0/15 | 0/310 | https://www.who.int/news-room/fact-sheets/detail/leprosy |
| 600 | Iron deficiency anaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia |
| 601 | Vitamin B12 deficiency | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-b12-deficiency |
| 602 | Thalassaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/thalassemias |
| 603 | Haemophilia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology-and-oncology/coagulation-disorders/hemophilia |
| 604 | Multiple myeloma | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/plasma-cell-disorders/multiple-myeloma |
| 605 | Acute myeloid leukaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/leukemias/acute-myeloid-leukemia-aml |
| 606 | Hodgkin lymphoma | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/lymphomas/hodgkin-lymphoma |
| 607 | Deep vein thrombosis (DVT) | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-venous-disorders/deep-venous-thrombosis-dvt |
| 608 | Pulmonary embolism (PE) | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/pulmonary-embolism/pulmonary-embolism-pe |
| 609 | Infective endocarditis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/endocarditis/infective-endocarditis |
| 610 | Aortic stenosis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-stenosis |
| 611 | Mitral stenosis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/mitral-stenosis |
| 612 | Acute pericarditis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/myocarditis-and-pericarditis/pericarditis |
| 613 | Community-acquired pneumonia in adults | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/pneumonia/community-acquired-pneumonia |
| 614 | Pneumothorax | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pneumothorax |
| 615 | Bronchiectasis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/bronchiectasis-and-atelectasis/bronchiectasis |
| 616 | Obstructive sleep apnoea | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/sleep-apnea/obstructive-sleep-apnea-osa |
| 617 | Peptic ulcer disease | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/peptic-ulcer-disease |
| 619 | Acute pancreatitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/pancreatitis/acute-pancreatitis |
| 620 | Ulcerative colitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/inflammatory-bowel-disease-ibd/ulcerative-colitis |
| 621 | Crohn disease | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/inflammatory-bowel-disease-ibd/crohn-disease |
| 622 | Coeliac disease | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/celiac-disease |
| 623 | Cirrhosis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/fibrosis-and-cirrhosis/cirrhosis |
| 624 | Graves disease | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism |
| 625 | Addison disease | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-adrenal-insufficiency-addison-disease |
| 626 | Cushing syndrome | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/cushing-syndrome |
| 627 | Primary hyperparathyroidism | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/parathyroid-disorders/hyperparathyroidism |
| 634 | Pelvic inflammatory disease | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/pelvic-inflammatory-disease-pid |
| 635 | Rheumatoid arthritis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/rheumatoid-arthritis-ra |
| 636 | Systemic lupus erythematosus | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/systemic-lupus-erythematosus-sle |
| 637 | Gout | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/crystal-induced-arthritides/gout |
| 638 | Ankylosing spondylitis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/joint-disorders/ankylosing-spondylitis |
| 639 | Myasthenia gravis | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis |
| 640 | Guillain–Barré syndrome (GBS) | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/guillain-barr%C3%A9-syndrome-gbs |
| 641 | Multiple sclerosis | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/demyelinating-disorders/multiple-sclerosis-ms |
| 642 | Parkinson disease | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/parkinson-disease |
| 643 | Migraine | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/headache/migraine |
| 644 | Bipolar disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/mood-disorders/bipolar-disorders |
| 646 | Bacterial meningitis | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/meningitis/acute-bacterial-meningitis |
| 647 | Acute otitis media | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otitis-media-acute |
| 648 | Congenital rubella syndrome | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/infections-in-neonates/congenital-rubella |
| 649 | Pertussis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/pertussis |
| 650 | Folate deficiency | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency%2C-dependency%2C-and-toxicity/folate-deficiency |
| 651 | Immune thrombocytopenia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/immune-thrombocytopenia-itp |
| 652 | Disseminated intravascular coagulation | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/coagulation-disorders/disseminated-intravascular-coagulation-dic |
| 653 | Chronic myeloid leukemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/leukemias/chronic-myeloid-leukemia-cml |
| 654 | Acute lymphoblastic leukemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/leukemias/acute-lymphoblastic-leukemia-all |
| 655 | Nephrotic syndrome | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/overview-of-nephrotic-syndrome |
| 656 | IgA nephropathy | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/immunoglobulin-a-nephropathy |
| 657 | Postinfectious glomerulonephritis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/postinfectious-glomerulonephritis-pign |
| 658 | Renal cell carcinoma | Urology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/genitourinary-cancers/renal-cell-carcinoma |
| 659 | Benign prostatic hyperplasia | Urology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/benign-prostate-disease/benign-prostatic-hyperplasia |
| 660 | Prostate cancer | Urology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/genitourinary-cancers/prostate-cancer |
| 661 | Colorectal cancer | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/colorectal-cancer |
| 662 | Gastric cancer | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/stomach-cancer |
| 663 | Wilson disease | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease |
| 664 | Hemochromatosis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology-and-oncology/iron-overload/hereditary-hemochromatosis |
| 665 | Central diabetes insipidus (AVP deficiency) | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/arginine-vasopressin-deficiency-central-diabetes-insipidus |
| 666 | SIADH | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/syndrome-of-inappropriate-adh-secretion-siadh |
| 667 | Pheochromocytoma | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/pheochromocytoma |
| 668 | Osteosarcoma | Oncology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-bones-and-joints/primary-malignant-bone-tumors |
| 669 | Ewing sarcoma | Oncology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-bones-and-joints/primary-malignant-bone-tumors |
| 670 | Retinoblastoma | Oncology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/pediatric-cancers/retinoblastoma |
| 1000 | Hepatitis A | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/hepatitis/hepatitis-a |
| 1001 | Hepatitis E | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/hepatitis/hepatitis-e |
| 1002 | Amoebiasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/amebiasis |
| 1003 | Giardiasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/giardiasis |
| 1004 | Ascariasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/ascariasis |
| 1005 | Hookworm infection | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/hookworm-infection |
| 1006 | Strongyloidiasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/strongyloidiasis |
| 1007 | Enterobiasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/pinworm-infestation |
| 1008 | Neurocysticercosis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/helminthic-brain-infections |
| 1009 | Hydatid disease | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/cestodes-tapeworms/echinococcosis |
| 1010 | Visceral leishmaniasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/extraintestinal-protozoa/leishmaniasis |
| 1011 | Lymphatic filariasis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/bancroftian-lymphatic-filariasis-and-brugian-lymphatic-filariasis |
| 1012 | Japanese encephalitis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/encephalitis |
| 1013 | West Nile fever | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/arboviruses-arenaviridae-and-filoviridae/west-nile-virus |
| 1014 | Zika virus infection | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/arboviruses-arenaviridae-and-filoviridae/zika-virus-zv-infections |
| 1015 | Tetanus | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/tetanus |
| 1016 | Diphtheria | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-positive-bacilli/diphtheria |
| 1017 | Mumps | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/viral-exanthems-in-infants-and-children/mumps |
| 1018 | Chickenpox | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/herpesviruses/chickenpox |
| 1019 | COVID-19 | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/covid-19/covid-19 |
| 1020 | Rotavirus enteritis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastroenteritis/rotavirus-gastroenteritis |
| 1021 | Shigellosis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/shigellosis |
| 1022 | Nontyphoidal salmonellosis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/nontyphoidal-salmonella-infections |
| 1023 | Campylobacter enteritis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/campylobacter-infections |
| 1024 | Clostridioides difficile infection | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/anaerobic-bacteria/clostridioides-difficile-infection |
| 1025 | Brucellosis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/brucellosis |
| 1026 | Melioidosis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/gram-negative-bacilli/melioidosis |
| 1027 | Chancroid | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/chancroid |
| 1028 | Syphilis | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis |
| 1029 | Gonorrhoea | Infectious diseases | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/gonorrhea |
| 1030 | Hypertrophic cardiomyopathy | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/hypertrophic-cardiomyopathy |
| 1031 | Dilated cardiomyopathy | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/dilated-cardiomyopathy |
| 1032 | Restrictive cardiomyopathy | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/cardiomyopathies/restrictive-cardiomyopathy |
| 1033 | Myocarditis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/myocarditis-and-pericarditis/myocarditis |
| 1034 | Cardiac tamponade | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/thoracic-trauma/cardiac-tamponade |
| 1035 | Constrictive pericarditis | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/myocarditis-and-pericarditis/pericarditis |
| 1036 | Mitral regurgitation | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/mitral-regurgitation |
| 1037 | Aortic regurgitation | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-regurgitation |
| 1038 | Tricuspid regurgitation | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/tricuspid-regurgitation |
| 1039 | Mitral valve prolapse | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/mitral-valve-prolapse-mvp |
| 1040 | Atrial flutter | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-flutter |
| 1041 | AV nodal reentrant tachycardia | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/reentrant-paroxysmal-supraventricular-tachycardias-psvt |
| 1042 | Wolff Parkinson White syndrome | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/wolff-parkinson-white-wpw-syndrome |
| 1045 | Long QT syndrome | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/arrhythmogenic-cardiac-disorders/long-qt-interval-syndromes |
| 1046 | Brugada syndrome | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/arrhythmogenic-cardiac-disorders/brugada-syndrome |
| 1049 | Hypertensive emergency | Cardiology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/hypertension/hypertensive-emergencies |
| 1050 | Acute respiratory distress syndrome | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/critical-care-medicine/respiratory-failure-and-mechanical-ventilation/acute-hypoxemic-respiratory-failure-ahrf%2C-ards |
| 1051 | Aspiration pneumonia | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/pneumonia/aspiration-pneumonitis-and-pneumonia |
| 1052 | Lung abscess | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/lung-abscess/lung-abscess |
| 1053 | Pleural effusion | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/mediastinal-and-pleural-disorders/pleural-effusion |
| 1054 | Idiopathic pulmonary fibrosis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/idiopathic-pulmonary-fibrosis-ipf |
| 1055 | Sarcoidosis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/sarcoidosis/sarcoidosis |
| 1056 | Silicosis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/silicosis |
| 1057 | Asbestosis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/asbestosis |
| 1058 | Hypersensitivity pneumonitis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/hypersensitivity-pneumonitis |
| 1059 | Pulmonary hypertension | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/pulmonary-hypertension/pulmonary-hypertension |
| 1060 | Cor pulmonale | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/cardiovascular-disorders/heart-failure/right-heart-failure-and-cor-pulmonale |
| 1061 | Acute bronchitis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/acute-bronchitis/acute-bronchitis |
| 1062 | Allergic bronchopulmonary aspergillosis | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/asthma-and-related-disorders/allergic-bronchopulmonary-aspergillosis-abpa |
| 1063 | Pneumocystis pneumonia | Pulmonology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pulmonary-disorders/pneumonia/pneumocystis-jirovecii-pneumonia |
| 1064 | Obesity hypoventilation syndrome | Pulmonology | 0/15 | 0/310 | https://academic.oup.com/ajrccm/article/200/3/e6/8497160 |
| 1065 | Achalasia | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/achalasia |
| 1067 | Oesophageal cancer | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/esophageal-cancer |
| 1068 | Mallory Weiss syndrome | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/mallory-weiss-syndrome |
| 1069 | Oesophageal rupture | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/esophageal-rupture |
| 1070 | Eosinophilic oesophagitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/eosinophilic-esophagitis |
| 1071 | Gastritis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/overview-of-gastritis |
| 1072 | Helicobacter pylori infection | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/helicobacter-pylori-infection |
| 1073 | Gastroparesis | Gastroenterology | 0/15 | 0/310 | https://gi.org/guidelines/gastroparesis/ |
| 1074 | Norovirus gastroenteritis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/gastroenteritis/norovirus-gastroenteritis |
| 1075 | Lactose intolerance | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/carbohydrate-intolerance |
| 1076 | Irritable bowel syndrome | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/irritable-bowel-syndrome-ibs/irritable-bowel-syndrome-ibs |
| 1077 | Diverticulitis | Gastroenterology | 0/15 | 0/310 | https://www.nice.org.uk/guidance/ng147/resources/diverticular-disease-diagnosis-and-management-pdf-66141784856005 |
| 1078 | Small bowel obstruction | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/intestinal-obstruction |
| 1079 | Ileus | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/ileus |
| 1080 | Sigmoid volvulus | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/intestinal-obstruction |
| 1081 | Acute mesenteric ischaemia | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/acute-mesenteric-ischemia |
| 1082 | Haemorrhoids | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/hemorrhoids |
| 1083 | Anal fissure | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/anal-fissure |
| 1084 | Anorectal abscess | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/anorectal-abscess |
| 1085 | Anal fistula | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/anorectal-fistula |
| 1086 | Rectal prolapse | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/rectal-prolapse-and-procidentia |
| 1087 | Acute cholecystitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/acute-cholecystitis |
| 1088 | Acute cholangitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/choledocholithiasis-and-cholangitis |
| 1089 | Chronic pancreatitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gastrointestinal-disorders/pancreatitis/chronic-pancreatitis |
| 1090 | Pancreatic cancer | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-the-gastrointestinal-tract/pancreatic-cancer |
| 1091 | Alcohol associated hepatitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/alcohol-related-liver-disease/alcohol-related-liver-disease |
| 1092 | Metabolic dysfunction-associated steatotic liver disease | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/metabolic-dysfunction-associated-steatotic-liver-disease-masld |
| 1093 | Hepatic encephalopathy | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/portosystemic-encephalopathy |
| 1094 | Spontaneous bacterial peritonitis | Gastroenterology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/spontaneous-bacterial-peritonitis-sbp |
| 1095 | Pyelonephritis | Nephrology | 0/15 | 0/310 | https://www.nice.org.uk/guidance/NG111/chapter/recommendations |
| 1096 | Acute cystitis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/urinary-tract-infections/bacterial-urinary-tract-infections |
| 1097 | Acute bacterial prostatitis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/benign-prostate-disease/prostatitis |
| 1098 | Urethritis | Nephrology | 0/15 | 0/310 | https://www.cdc.gov/std/treatment-guidelines/urethritis-and-cervicitis.htm |
| 1099 | Epididymitis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/epididymitis |
| 1100 | Varicocele | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/painless-scrotal-mass |
| 1101 | Hydrocele | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/painless-scrotal-mass |
| 1102 | Testicular cancer | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/genitourinary-cancers/testicular-cancer |
| 1103 | Bladder cancer | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/genitourinary-cancers/bladder-cancer |
| 1104 | Urethral stricture | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/urethral-stricture |
| 1105 | Polycystic kidney disease | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/cystic-kidney-disease/autosomal-dominant-polycystic-kidney-disease-adpkd |
| 1106 | Minimal change disease | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/minimal-change-disease |
| 1107 | Focal segmental glomerulosclerosis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/focal-segmental-glomerulosclerosis |
| 1108 | Membranous nephropathy | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/glomerular-disorders/membranous-nephropathy |
| 1109 | Acute tubular necrosis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/tubulointerstitial-diseases/acute-tubular-necrosis-atn |
| 1110 | Acute interstitial nephritis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/tubulointerstitial-diseases/tubulointerstitial-nephritis |
| 1111 | Renal tubular acidosis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/renal-transport-abnormalities/renal-tubular-acidosis |
| 1112 | Renal artery stenosis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/renovascular-disorders/renal-artery-stenosis-and-occlusion |
| 1114 | Rhabdomyolysis | Nephrology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/acute-kidney-injury/rhabdomyolysis |
| 1118 | Metabolic syndrome | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/obesity-and-the-metabolic-syndrome/metabolic-syndrome |
| 1119 | Hypertriglyceridaemia | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/lipid-disorders/dyslipidemia |
| 1120 | Familial hypercholesterolaemia | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/lipid-disorders/dyslipidemia |
| 1121 | Thyroid storm | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hyperthyroidism |
| 1122 | Myxoedema coma | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hypothyroidism |
| 1123 | Hashimoto thyroiditis | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/hashimoto-thyroiditis |
| 1124 | Subacute thyroiditis | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/subacute-thyroiditis |
| 1125 | Papillary thyroid cancer | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/thyroid-cancers |
| 1126 | Medullary thyroid cancer | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/thyroid-cancers |
| 1127 | Hypoparathyroidism | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/parathyroid-disorders/hypoparathyroidism |
| 1128 | Osteoporosis | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/osteoporosis/osteoporosis |
| 1129 | Osteomalacia | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-d-deficiency-and-dependency |
| 1130 | Acromegaly | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/gigantism-and-acromegaly |
| 1131 | Prolactinoma | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/prolactinoma |
| 1132 | Hypopituitarism | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/pituitary-disorders/generalized-hypopituitarism |
| 1133 | Primary aldosteronism | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/adrenal-disorders/primary-aldosteronism |
| 1134 | Congenital adrenal hyperplasia | Endocrinology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/endocrine-disorders-in-children/congenital-adrenal-hyperplasia-caused-by-11beta-hydroxylase-deficiency |
| 1135 | Subarachnoid haemorrhage | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/stroke/subarachnoid-hemorrhage |
| 1136 | Intracerebral haemorrhage | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/stroke/intracerebral-hemorrhage |
| 1137 | Subdural haematoma | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/traumatic-brain-injury-tbi/traumatic-brain-injury-tbi |
| 1138 | Epidural haematoma | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/home/injuries-and-poisoning/head-injuries/intracranial-hematomas |
| 1139 | Transient ischaemic attack | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/stroke/transient-ischemic-attack |
| 1140 | Cerebral venous thrombosis | Neurology | 0/15 | 0/310 | https://professional.heart.org/en/science-news/diagnosis-and-management-of-cerebral-venous-thrombosis/top-things-to-know |
| 1141 | Brain abscess | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/brain-infections/brain-abscess |
| 1142 | Herpes simplex encephalitis | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/herpesviruses/overview-of-herpesvirus-infections |
| 1143 | Neuroleptic malignant syndrome | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome |
| 1144 | Status epilepticus | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders |
| 1145 | Absence epilepsy | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/seizure-disorders/seizure-disorders |
| 1146 | Tension type headache | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/headache/tension-type-headache |
| 1147 | Cluster headache | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/headache/cluster-headache |
| 1148 | Trigeminal neuralgia | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/trigeminal-neuralgia |
| 1149 | Bell palsy | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/facial-nerve-palsy |
| 1150 | Carpal tunnel syndrome | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/carpal-tunnel-syndrome |
| 1151 | Amyotrophic lateral sclerosis | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/amyotrophic-lateral-sclerosis-als-and-other-motor-neuron-diseases-mnds |
| 1152 | Essential tremor | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor |
| 1153 | Huntington disease | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease |
| 1154 | Alzheimer disease | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/alzheimer-disease |
| 1155 | Vascular dementia | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/vascular-cognitive-impairment-and-dementia |
| 1156 | Lewy body dementia | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/dementia-with-lewy-bodies-and-parkinson-disease-dementia |
| 1157 | Normal pressure hydrocephalus | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/normal-pressure-hydrocephalus |
| 1158 | Delirium | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/neurologic-disorders/delirium-and-dementia/delirium |
| 1159 | Wernicke encephalopathy | Neurology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/wernicke-encephalopathy |
| 1160 | Aplastic anaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology-and-oncology/anemias-caused-by-deficient-erythropoiesis/aplastic-anemia |
| 1161 | Autoimmune haemolytic anaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/autoimmune-hemolytic-anemia |
| 1162 | Hereditary spherocytosis | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/hereditary-spherocytosis-and-hereditary-elliptocytosis |
| 1163 | G6PD deficiency | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/glucose-6-phosphate-dehydrogenase-g6pd-deficiency |
| 1164 | Von Willebrand disease | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/von-willebrand-disease |
| 1165 | Thrombotic thrombocytopenic purpura | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/thrombotic-thrombocytopenic-purpura-ttp |
| 1166 | Haemolytic uraemic syndrome | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/hemolytic-uremic-syndrome-hus |
| 1167 | Heparin induced thrombocytopenia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/thrombocytopenia-other-causes |
| 1168 | Polycythaemia vera | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/myeloproliferative-disorders/polycythemia-vera |
| 1169 | Essential thrombocythaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/myeloproliferative-disorders/essential-thrombocythemia |
| 1170 | Myelofibrosis | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/myeloproliferative-disorders/primary-myelofibrosis-pmf |
| 1171 | Chronic lymphocytic leukaemia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/leukemias/chronic-lymphocytic-leukemia-cll |
| 1172 | Non Hodgkin lymphoma | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/lymphomas/non-hodgkin-lymphomas |
| 1173 | Tumour lysis syndrome | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/principles-of-cancer-therapy/management-of-adverse-effects-of-cancer-therapy |
| 1174 | Febrile neutropenia | Haematology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology-and-oncology/leukopenias/neutropenia |
| 1175 | Bronchiolitis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/respiratory-disorders-in-young-children/bronchiolitis |
| 1176 | Croup | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/respiratory-disorders-in-young-children/croup |
| 1177 | Epiglottitis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/epiglottitis |
| 1178 | Cystic fibrosis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/cystic-fibrosis-cf/cystic-fibrosis |
| 1179 | Neonatal respiratory distress syndrome | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/respiratory-problems-in-neonates/respiratory-distress-syndrome-in-neonates |
| 1180 | Transient tachypnoea of newborn | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/respiratory-problems-in-neonates/transient-tachypnea-of-the-newborn |
| 1181 | Meconium aspiration syndrome | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/respiratory-problems-in-neonates/meconium-aspiration-syndrome |
| 1182 | Necrotising enterocolitis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/necrotizing-enterocolitis |
| 1183 | Pyloric stenosis | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/hypertrophic-pyloric-stenosis |
| 1184 | Intussusception | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/intussusception |
| 1185 | Hirschsprung disease | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-gastrointestinal-anomalies/hirschsprung-disease |
| 1186 | Biliary atresia | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-gastrointestinal-anomalies/biliary-atresia |
| 1187 | Infantile colic | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/symptoms-in-infants-and-children/colic |
| 1188 | Rickets | Paediatrics | 0/15 | 0/310 | https://www.nhs.uk/conditions/rickets-and-osteomalacia/ |
| 1189 | Scurvy | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency-dependency-and-toxicity/vitamin-c-deficiency |
| 1190 | Vitamin A deficiency | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nutritional-disorders/vitamin-deficiency%2C-dependency%2C-and-toxicity/vitamin-a-deficiency |
| 1191 | Cerebral palsy | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/neurologic-disorders-in-children/cerebral-palsy-cp |
| 1192 | Febrile seizures | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/neurologic-disorders-in-children/febrile-seizures |
| 1193 | Down syndrome | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/down-syndrome-trisomy-21 |
| 1194 | Turner syndrome | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/turner-syndrome |
| 1195 | Tetralogy of Fallot | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/tetralogy-of-fallot |
| 1196 | Ventricular septal defect | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/ventricular-septal-defect-vsd |
| 1197 | Atrial septal defect | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/atrial-septal-defect-asd |
| 1198 | Patent ductus arteriosus | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/patent-ductus-arteriosus-pda |
| 1199 | Coarctation of aorta | Paediatrics | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/coarctation-of-the-aorta |
| 1200 | Spontaneous abortion | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/spontaneous-abortion |
| 1201 | Septic abortion | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/septic-abortion |
| 1202 | Hydatidiform mole | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/gynecologic-tumors/gestational-trophoblastic-disease |
| 1203 | Hyperemesis gravidarum | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/hyperemesis-gravidarum |
| 1204 | Placental abruption | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/placental-abruption-abruptio-placentae |
| 1205 | HELLP syndrome | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/preeclampsia-and-eclampsia |
| 1206 | Acute fatty liver of pregnancy | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/hepatic-disorders-in-pregnancy |
| 1207 | Preterm labour | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/preterm-labor |
| 1208 | Prelabour rupture of membranes | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/antenatal-complications/prelabor-rupture-of-membranes-prom |
| 1209 | Chorioamnionitis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/intraamniotic-infection |
| 1210 | Postpartum endometritis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/postpartum-care-and-associated-disorders/postpartum-endometritis |
| 1211 | Mastitis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/postpartum-care-and-associated-disorders/mastitis |
| 1212 | Bacterial vaginosis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/bacterial-vaginosis-bv |
| 1213 | Vulvovaginal candidiasis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/candidal-vaginitis |
| 1214 | Trichomoniasis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/trichomoniasis |
| 1215 | Genital herpes | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/herpesviruses/genital-herpes |
| 1216 | Chlamydial infection | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/urogenital-chlamydial-infections |
| 1217 | Bartholin abscess | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/miscellaneous-gynecologic-disorders/bartholin-gland-cyst-and-bartholin-gland-abscess |
| 1218 | Adenomyosis | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/miscellaneous-gynecologic-disorders/uterine-adenomyosis |
| 1219 | Ovarian torsion | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/miscellaneous-gynecologic-disorders/adnexal-torsion |
| 1220 | Ovarian cysts | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/miscellaneous-gynecologic-disorders/benign-adnexal-masses |
| 1221 | Ovarian cancer | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/gynecologic-tumors/ovarian-fallopian-tube-and-peritoneal-cancer |
| 1222 | Endometrial cancer | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/gynecologic-tumors/endometrial-cancer |
| 1223 | Uterine prolapse | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pelvic-organ-prolapse-pop/uterine-and-apical-prolapse |
| 1224 | Stress urinary incontinence | Obstetrics & Gynecology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/genitourinary-disorders/voiding-disorders/urinary-incontinence-in-adults |
| 1225 | Impetigo | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/impetigo-and-ecthyma |
| 1226 | Cellulitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/cellulitis |
| 1227 | Erysipelas | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/erysipelas |
| 1228 | Necrotising fasciitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/necrotizing-soft-tissue-infection |
| 1229 | Folliculitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/bacterial-skin-infections/folliculitis |
| 1230 | Hidradenitis suppurativa | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/acne-and-related-disorders/hidradenitis-suppurativa |
| 1231 | Pityriasis versicolor | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/tinea-versicolor |
| 1232 | Tinea capitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/tinea-capitis-scalp-ringworm |
| 1233 | Onychomycosis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/nail-disorders/onychomycosis |
| 1234 | Molluscum contagiosum | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/viral-skin-diseases/molluscum-contagiosum |
| 1235 | Viral warts | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/viral-skin-diseases/warts |
| 1236 | Herpes labialis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/infectious-diseases/herpesviruses/herpes-simplex-virus-hsv-infections |
| 1237 | Pityriasis rosea | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/pityriasis-rosea |
| 1238 | Lichen planus | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/lichen-planus |
| 1239 | Seborrhoeic dermatitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/dermatitis/seborrheic-dermatitis |
| 1240 | Allergic contact dermatitis | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/dermatitis/contact-dermatitis |
| 1241 | Alopecia areata | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/hair-disorders/alopecia-areata |
| 1242 | Pemphigus vulgaris | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/pemphigus-vulgaris |
| 1243 | Bullous pemphigoid | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/bullous-pemphigoid |
| 1244 | Melanoma | Dermatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/cancers-of-the-skin/melanoma |
| 1245 | Allergic rhinitis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/immunology-allergic-disorders/allergic%2C-autoimmune%2C-and-other-hypersensitivity-disorders/allergic-rhinitis |
| 1246 | Nasal polyps | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/nose-and-paranasal-sinus-disorders/nasal-polyps |
| 1247 | Otitis externa | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/external-ear-disorders/external-otitis-acute |
| 1248 | Cholesteatoma | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/cholesteatoma |
| 1249 | Mastoiditis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/mastoiditis |
| 1250 | Otosclerosis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otosclerosis |
| 1251 | Meniere disease | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/meniere-disease |
| 1252 | Benign paroxysmal positional vertigo | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear%2C-nose%2C-and-throat-disorders/inner-ear-disorders/benign-paroxysmal-positional-vertigo |
| 1253 | Vestibular neuritis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-neuronitis |
| 1254 | Peritonsillar abscess | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/peritonsillar-abscess-and-cellulitis |
| 1255 | Tonsillitis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/tonsillopharyngitis |
| 1256 | Laryngitis | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/laryngeal-disorders/laryngitis |
| 1257 | Laryngeal cancer | ENT | 0/15 | 0/310 | https://www.msdmanuals.com/professional/oncology/tumors-of-the-head-and-neck/laryngeal-cancer |
| 1258 | Oral candidiasis | ENT | 0/15 | 0/310 | https://www.nhs.uk/conditions/oral-thrush-mouth-thrush/ |
| 1259 | Dental abscess | ENT | 0/15 | 0/310 | https://www.nhs.uk/conditions/dental-abscess/ |
| 1260 | Bacterial conjunctivitis | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/acute-bacterial-conjunctivitis |
| 1261 | Viral conjunctivitis | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/viral-conjunctivitis |
| 1262 | Allergic conjunctivitis | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/allergic-conjunctivitis |
| 1263 | Microbial keratitis | Ophthalmology | 0/15 | 0/310 | https://www.college-optometrists.org/clinical-guidance/clinical-management-guidelines/microbialkeratitis_bacterial_fungal |
| 1264 | Corneal abrasion | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/eye-trauma/corneal-abrasions-and-corneal-foreign-bodies |
| 1265 | Anterior uveitis | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/uveitis-and-related-disorders/overview-of-uveitis |
| 1266 | Retinal detachment | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/retinal-disorders/retinal-detachment |
| 1267 | Central retinal artery occlusion | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/retinal-disorders/central-retinal-artery-occlusion-and-branch-retinal-artery-occlusion |
| 1268 | Central retinal vein occlusion | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/retinal-disorders/central-retinal-vein-occlusion-and-branch-retinal-vein-occlusion |
| 1269 | Age related macular degeneration | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/retinal-disorders/age-related-macular-degeneration-amd-or-armd |
| 1270 | Dry eye disease | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/corneal-disorders/keratoconjunctivitis-sicca |
| 1271 | Pterygium | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/pinguecula-and-pterygium |
| 1272 | Chalazion | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/eyelid-and-lacrimal-disorders/chalazion-and-hordeolum-stye |
| 1273 | Hordeolum | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/eyelid-and-lacrimal-disorders/chalazion-and-hordeolum-stye |
| 1274 | Orbital cellulitis | Ophthalmology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/eye-disorders/orbital-diseases/preseptal-and-orbital-cellulitis |
| 1275 | Osteomyelitis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/infections-of-joints-and-bones/osteomyelitis |
| 1276 | Adhesive capsulitis | Rheumatology | 0/15 | 0/310 | https://www.nhs.uk/conditions/frozen-shoulder/ |
| 1277 | Rotator cuff tendinopathy | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/sports-injury/rotator-cuff-injury-subacromial-bursitis |
| 1278 | Lateral epicondylitis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/sports-injury/lateral-epicondylitis |
| 1279 | Plantar fasciitis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/plantar-fasciitis |
| 1280 | Lumbar disc herniation | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-disc-herniation |
| 1281 | Lumbar spinal stenosis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/neck-and-back-pain/lumbar-spinal-stenosis |
| 1282 | Compartment syndrome | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/fractures/compartment-syndrome |
| 1283 | Systemic sclerosis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/systemic-sclerosis |
| 1284 | Sjogren syndrome | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/sj%C3%B6gren-disease |
| 1285 | Dermatomyositis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/systemic-rheumatic-diseases/idiopathic-inflammatory-myopathies |
| 1286 | Polymyalgia rheumatica | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/polymyalgia-rheumatica |
| 1287 | Giant cell arteritis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/giant-cell-arteritis |
| 1288 | Granulomatosis with polyangiitis | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/vasculitis/granulomatosis-with-polyangiitis-gpa |
| 1289 | Antiphospholipid syndrome | Rheumatology | 0/15 | 0/310 | https://www.msdmanuals.com/professional/hematology/thrombotic-disorders/antiphospholipid-syndrome-aps |
| 1290 | Generalised anxiety disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/anxiety-and-trauma-and-stressor-related-disorders/generalized-anxiety-disorder |
| 1291 | Panic disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/anxiety-and-trauma-and-stressor-related-disorders/panic-attacks-and-panic-disorder |
| 1292 | Obsessive compulsive disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/obsessive-compulsive-and-related-disorders/obsessive-compulsive-disorder-ocd |
| 1293 | Post traumatic stress disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/anxiety-and-trauma-and-stressor-related-disorders/posttraumatic-stress-disorder-ptsd |
| 1294 | Schizophrenia | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/schizophrenia-and-related-disorders/schizophrenia |
| 1295 | Attention deficit hyperactivity disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/learning-and-developmental-disorders/attention-deficit-hyperactivity-disorder-adhd |
| 1296 | Autism spectrum disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/pediatrics/learning-and-developmental-disorders/autism-spectrum-disorder |
| 1297 | Anorexia nervosa | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/feeding-and-eating-disorders/anorexia-nervosa |
| 1298 | Bulimia nervosa | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/feeding-and-eating-disorders/bulimia-nervosa |
| 1299 | Opioid use disorder | Psychiatry | 0/15 | 0/310 | https://www.msdmanuals.com/professional/psychiatric-disorders/opioid-use-disorder/opioid-use-disorder |
| 1300 | Heatstroke | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/heatstroke |
| 1301 | Hypothermia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/cold-injury/hypothermia |
| 1302 | Carbon monoxide poisoning | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning |
| 1303 | Organophosphate poisoning | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/organophosphate-poisoning-and-carbamate-poisoning |
| 1304 | Paracetamol poisoning | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/acetaminophen-poisoning |
| 1306 | Burns | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/burns/burns |
| 1307 | Drowning | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/injuries-poisoning/drowning/drowning |
| 1308 | Hypovolaemic shock | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock |
| 1310 | Hyperkalaemia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyperkalemia |
| 1311 | Hypokalaemia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypokalemia |
| 1312 | Hypernatraemia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypernatremia |
| 1313 | Hypocalcaemia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia |
| 1314 | Hypercalcaemia | Emergency medicine | 0/15 | 0/310 | https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypercalcemia |

## 5. Enteric fever: current record and next research

Existing record: 32 rows, 68/310 explicitly mapped fields; 15 explicit reading groups. Initial small validation sections are covered but this is not full monograph completeness. Prioritize special-population management, complications, indications and details of surgical referral/intervention, carrier management, prevention and public health, and genuinely missing Indian epidemiology, resistance-specific dosing and safety details. Keep exact current headings distinct; flag conflicting recommendations separately. Existing headings:
- Typhoid and paratyphoid
- Reconstruct the timeline
- Triage before assigning a label
- Link histology to the acute abdomen
- What does one negative culture mean?
- Positive Widal, uncertain diagnosis
- Avoid anchoring on a fever pattern
- Uncomplicated adult • Indian pathway
- Why the WHO dose looks different
- Complicated adult • inpatient care
- MDR, XDR and travel
- Two distinct targets
- Before the first dose
- Limits of the adult examples
- Medication and infusion checks
- Deterioration in weeks two and three
- Read the temperature curve
- Recurrence and public health
- Original NEET PG practice • day six
- Evidence boundaries
- Indian burden: interpreting incidence rather than prevalence
- Resistance surveillance: ICMR 2025 blood isolates
- Biliary persistence and recurrent shedding
- Examination clues beyond the fever pattern
- Bedside examination and reassessment
- Intestinal perforation: source control options
- Neonatal ceftriaxone exclusions
- Carrier evaluation and eradication strategy
- TCV and updated WHO routine and booster policy (2026)
- Original NEET PG cases: vaccine and intestinal pathology
- Active recall: organism, tissue and therapy
- Cross-links for integrated study and clinical review

Current enteric fever JSON (for gap review; do not simply return it unchanged):
```json
{
  "id": 3,
  "title": "Enteric fever in India — culture, severity and resistance",
  "related": [
    0,
    1,
    5,
    4,
    2,
    387,
    114,
    172
  ],
  "refs": {
    "efIN": [
      "NCDC India §3.2, printed p.28",
      "https://ncdc.mohfw.gov.in/uploads/pdf/amr17.pdf#page=35"
    ],
    "efIC": [
      "ICMR syndromes §3.2",
      "https://amrtg.icmr.org.in/section-info/3/2"
    ],
    "efWHO": [
      "WHO AWaRe adult and child tables pp.48–49",
      "https://iris.who.int/bitstream/handle/10665/365135/WHO-MHP-HPS-EML-2022.02-eng.pdf#page=53"
    ],
    "efCDC": [
      "CDC Yellow Book • Typhoid and paratyphoid",
      "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/typhoid-and-paratyphoid-fever.html"
    ],
    "efAZ": [
      "DailyMed • azithromycin tablets",
      "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7711e846-0bb3-486c-8511-f445e264cd98"
    ],
    "efCT": [
      "DailyMed • ceftriaxone injection",
      "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8351aa37-552d-471d-b293-c564dcb6ec29&type=display"
    ],
    "efGI": [
      "Tropical GI pathology • enteric fever",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7087759/"
    ],
    "r3SEFI": [
      "Burden of Typhoid and Paratyphoid Fever in India, NEJM 2023;388:1491–1500",
      "https://www.nejm.org/doi/full/10.1056/NEJMoa2209449"
    ],
    "r3ICMR2025": [
      "ICMR AMRSN annual report 2025, table 4.3, p.136",
      "https://www.icmr.gov.in/icmrobject/uploads/Report/1795081223_amrsnannualreport2025_c.pdf#page=137"
    ],
    "r3Carrier": [
      "Antimicrobial agents for treatment of enteric fever chronic carriage: systematic review, 2022",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9337697/"
    ],
    "r3Path": [
      "Salmonella biofilm formation, chronic infection and immunity within intestine and hepatobiliary tract, 2021",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7885405/"
    ],
    "r3Micro": [
      "The Brief Case: Salmonella enterica serovar Typhi in a Central American refugee, J Clin Microbiol 2021",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8091846/"
    ],
    "r3BMJ": [
      "Basnyat et al., Enteric fever, BMJ 2021;372:n437",
      "https://www.bmj.com/content/372/bmj.n437"
    ],
    "r3WSES": [
      "2017 WSES guidelines, intra-abdominal infections; small bowel perforations",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5504840/"
    ],
    "r3MSF": [
      "MSF Medical Guidelines, enteric (typhoid and paratyphoid) fevers",
      "https://medicalguidelines.msf.org/en/viewport/CG/english/enteric-typhoid-and-paratyphoid-fevers-16689926.html"
    ],
    "r3WHO2026": [
      "WHO position paper on typhoid vaccines, August 2026, WER 101(32)",
      "https://www.who.int/publications/journals/weekly-epidemiological-record/wer101-32/"
    ],
    "r3CDCClinical": [
      "CDC clinical guidance for typhoid and paratyphoid fever",
      "https://www.cdc.gov/typhoid-fever/hcp/clinical-guidance/index.html"
    ]
  },
  "rows": [
    {
      "section": "definition",
      "heading": "Typhoid and paratyphoid",
      "text": "Salmonella enterica serovar Typhi causes typhoid. Paratyphi A, B and C cause a clinically similar systemic infection. Humans transmit these organisms through faecal contamination of food or water, including during asymptomatic carriage. Ask about shared meals, water supply, clusters and travel even without diarrhoea.",
      "sources": [
        "efCDC",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "1.Definition",
        "1.Etiology"
      ],
      "group": 1
    },
    {
      "section": "presentation",
      "heading": "Reconstruct the timeline",
      "text": "Count days from first fever separately from days on effective therapy. Typical incubation is 6–30 days for typhoid and 1–10 for paratyphoid. Gradually increasing fever, headache, anorexia and abdominal discomfort fit either. Constipation is possible. Children often have diarrhoea. Record prior antibiotics and the last dose before interpreting cultures.",
      "sources": [
        "efCDC",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "3.Incubation period"
      ],
      "group": 3
    },
    {
      "section": "presentation",
      "heading": "Triage before assigning a label",
      "text": "Assess circulation, hydration, alertness and oral intake. Ask about blood in stools and examine for diffuse tenderness and guarding. Severe dehydration, profound weakness, bleeding, confusion or persistent high fever warrant hospital assessment. Shock or suspected perforation requires emergency care irrespective of test results.",
      "sources": [
        "efIN",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "3.Red flags"
      ],
      "group": 9
    },
    {
      "section": "pathophysiology",
      "heading": "Link histology to the acute abdomen",
      "text": "The bacteremic phase explains why blood is a useful early specimen. In the ileum, necrosis over Peyer patches produces longitudinal ulcers. Look for abundant histiocytes containing engulfed cells and bacilli. Deep injury can lead to haemorrhage or full-thickness perforation. Biopsy is not a routine diagnostic step.",
      "sources": [
        "efGI",
        "efCDC",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "2.Microscopic pathology"
      ],
      "group": 2
    },
    {
      "section": "investigations",
      "heading": "What does one negative culture mean?",
      "text": "Obtain blood cultures before antibiotics when feasible without delaying urgent treatment. A single culture detects roughly half of cases. Additional cultures improve yield. Request identification and susceptibility testing. Stool culture is often negative in week one. Marrow culture yields about 80% and is less affected by antibiotics, but sampling is invasive and rarely first line.",
      "sources": [
        "efCDC",
        "efWHO",
        "efIN"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "5.Initial investigation",
        "5.Sensitivity and specificity"
      ],
      "group": 5
    },
    {
      "section": "investigations",
      "heading": "Positive Widal, uncertain diagnosis",
      "text": "Antibody titres can reflect past infection or vaccination. A positive Widal cannot establish current bacteremia or indicate antibiotic susceptibility. In severe illness assess blood counts, glucose, creatinine and electrolytes for complications. WHO allows limited testing in mild illness. Indian guidance emphasises culture because treatment choices depend on resistance.",
      "sources": [
        "efWHO",
        "efCDC",
        "efIC"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "5.Serology"
      ],
      "group": 5
    },
    {
      "section": "differential",
      "heading": "Avoid anchoring on a fever pattern",
      "text": "Reopen the undifferentiated fever pathway if the exposure history or course is atypical. Consider malaria and dengue alongside scrub typhus and leptospirosis according to local exposure. Check for urinary, respiratory or CNS localisation. Guarding demands assessment for a surgical abdomen even with culture-confirmed Typhi.",
      "sources": [
        "efIN",
        "efWHO",
        "efCDC"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "6.Common differential diagnoses"
      ],
      "group": 5
    },
    {
      "section": "management",
      "heading": "Uncomplicated adult • Indian pathway",
      "text": "For a stable nonpregnant adult with normal organ function who can take oral therapy and return for review, an Indian first-line option is oral azithromycin 20 mg/kg/day for 7 days, maximum 1 g/day. Check local susceptibility and safety first. At 60 kg the calculated 1,200 mg exceeds the cap, so the daily amount is 1,000 mg. Avoid empirical fluoroquinolones.",
      "sources": [
        "efIN",
        "efIC",
        "efWHO",
        "efAZ"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "9.Adult dosage"
      ],
      "group": 6
    },
    {
      "section": "management",
      "heading": "Why the WHO dose looks different",
      "text": "WHO AWaRe gives a separate adult option for mild illness where fluoroquinolone resistance is likely and renal function is normal. Oral azithromycin 1 g once on day 1 then 500 mg every 24 hours, 7 days total if improving and afebrile for 48 hours. Do not add this loading dose to the Indian schedule. Use one locally approved protocol.",
      "sources": [
        "efWHO",
        "efIN"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "18.Guideline comparison"
      ],
      "group": 14
    },
    {
      "section": "management",
      "heading": "Complicated adult • inpatient care",
      "text": "For a nonpregnant adult with normal organ function and expected susceptibility, the Indian ceftriaxone option is 2 g IV every 24 hours for 10–14 days. Review cultures promptly. Once improved, afebrile and tolerating oral medication, consider susceptible oral cefixime or co-trimoxazole to finish the same total course. WHO lists 10 days for severe disease if improving and afebrile for 48 hours. Perforation needs separate emergency management.",
      "sources": [
        "efIN",
        "efWHO",
        "efCT"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "8.Treatment de-escalation"
      ],
      "group": 6
    },
    {
      "section": "management",
      "heading": "MDR, XDR and travel",
      "text": "Classic MDR Typhi resists ampicillin, chloramphenicol and co-trimoxazole. XDR typically adds ciprofloxacin and ceftriaxone resistance. Ceftriaxone resistance has been recorded after travel to India and azithromycin resistance in Indian isolates. Indian guidance discourages routine empirical carbapenems. CDC guidance for complicated illness after Pakistan or Iraq exposure addresses a different risk population. Escalate suspected XDR promptly to microbiology and infectious diseases.",
      "sources": [
        "efCDC",
        "efIN"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "2.Microbiology"
      ],
      "group": 6
    },
    {
      "section": "pharmacology",
      "heading": "Two distinct targets",
      "text": "Azithromycin inhibits protein synthesis at the bacterial 50S ribosome. Review nausea and diarrhoea, and urgently evaluate jaundice or palpitations. Ceftriaxone inhibits bacterial cell wall synthesis. New abdominal symptoms during treatment may reflect biliary precipitation, but first exclude dangerous intestinal complications.",
      "sources": [
        "efAZ",
        "efCT",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "9.Mechanism of action"
      ],
      "group": 7
    },
    {
      "section": "contraindications",
      "heading": "Before the first dose",
      "text": "Avoid azithromycin after macrolide or ketolide hypersensitivity or prior azithromycin-associated cholestatic jaundice or hepatic dysfunction. Check QT history, bradyarrhythmia and electrolyte disturbances. Avoid ceftriaxone in known cephalosporin hypersensitivity. Clarify previous severe beta-lactam reactions before selection.",
      "sources": [
        "efAZ",
        "efCT"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "9.Contraindications"
      ],
      "group": 7
    },
    {
      "section": "dose_adjustments",
      "heading": "Limits of the adult examples",
      "text": "Isolated renal or hepatic impairment generally requires no ceftriaxone adjustment at up to 2 g/day. With significant renal and hepatic impairment together, monitor closely and do not exceed 2 g/day. Azithromycin exposure increases at GFR below 10 mL/min. Seek individual dosing review. These examples exclude children, neonates, pregnancy and dialysis. Use dedicated protocols.",
      "sources": [
        "efCT",
        "efAZ",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "9.Renal dose adjustment"
      ],
      "group": 8
    },
    {
      "section": "interactions",
      "heading": "Medication and infusion checks",
      "text": "Review other QT-prolonging drugs before azithromycin and monitor anticoagulation if taking warfarin. Never mix ceftriaxone with IV calcium or infuse simultaneously through a Y-site. In adults sequential use requires thorough flushing with compatible fluid. Neonates requiring IV calcium must not receive ceftriaxone.",
      "sources": [
        "efAZ",
        "efCT"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "9.Drug interactions"
      ],
      "group": 7
    },
    {
      "section": "complications",
      "heading": "Deterioration in weeks two and three",
      "text": "Intestinal bleeding, perforation and encephalopathy can appear late. Sudden severe pain with rigidity, gastrointestinal bleeding, new confusion or circulatory collapse overrides routine follow-up. Activate emergency assessment for sepsis and bleeding, with immediate surgical evaluation for suspected perforation. Do not await repeat serology.",
      "sources": [
        "efCDC",
        "efWHO",
        "efIN"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "12.Acute complications"
      ],
      "group": 10
    },
    {
      "section": "prognosis",
      "heading": "Read the temperature curve",
      "text": "Effective therapy reduces complications and mortality. Fever can persist for 3–5 days as daily peaks fall. If fever persists at day five, reassess susceptibility, diagnosis and possible deep foci such as abscess or bone and joint infection. Deterioration requires earlier review.",
      "sources": [
        "efCDC",
        "efIC"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "8.Treatment failure"
      ],
      "group": 11
    },
    {
      "section": "follow_up",
      "heading": "Recurrence and public health",
      "text": "Up to 10% relapse 1–3 weeks after recovery. Reassess recurrent fever and obtain cultures to guide retreatment. About 1–4% of treated patients shed organisms for at least 12 months. Follow local clearance rules for food handlers. Discuss safe water, handwashing, sanitation and typhoid vaccination. Typhoid vaccines do not reliably prevent paratyphoid.",
      "sources": [
        "efCDC",
        "efWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "14.Recurrence risk"
      ],
      "group": 11
    },
    {
      "section": "investigations",
      "heading": "Original NEET PG practice • day six",
      "text": "A stable adult has six days of fever, a positive Widal and one negative blood culture. Which best guides antibiotic choice? A Repeat Widal. B Additional blood cultures with susceptibility testing. C Stool microscopy. D Assume ciprofloxacin sensitivity. Answer B. One negative specimen misses many cases. Only isolation among these options allows direct susceptibility testing. This is an original question.",
      "sources": [
        "efCDC",
        "efIC"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "15.Practice MCQs"
      ],
      "group": 13
    },
    {
      "section": "references",
      "heading": "Evidence boundaries",
      "text": "Use Indian syndrome tables for local treatment decisions, WHO for severity and comparison, CDC for travel and culture interpretation, and product labels for safety. US labels do not establish Indian enteric fever indications. Local resistance rates, paediatric and obstetric regimens, operative protocols and carrier eradication dosing remain outside this review. Educational draft pending clinician review.",
      "sources": [
        "efIN",
        "efIC",
        "efWHO",
        "efCDC",
        "efAZ",
        "efCT"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed",
      "fields": [
        "18.Clinical limitations"
      ],
      "group": 14
    },
    {
      "section": "definition",
      "heading": "Indian burden: interpreting incidence rather than prevalence",
      "text": "SEFI community surveillance in 2017–2020 followed 24,062 children aged 6 months–14 years. In its three urban cohorts, culture-confirmed typhoid incidence ranged from 576 to 1,173 per 100,000 child-years; the rural Pune cohort recorded 35 per 100,000 child-years. These are site- and age-specific incidence rates, not current national prevalence.",
      "sources": [
        "r3SEFI"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "1.Epidemiology",
        "1.Indian epidemiology",
        "1.Demographics"
      ],
      "group": 1
    },
    {
      "section": "definition",
      "heading": "Resistance surveillance: ICMR 2025 blood isolates",
      "text": "In ICMR AMRSN table 4.3, S. Typhi blood-isolate susceptibility in 2025 was ceftriaxone 1013/1049 (96.6%), azithromycin 1048/1054 (99.4%), ciprofloxacin 21/1055 (2.0%), cefixime 302/317 (95.3%), and TMP-SMX 1012/1042 (97.1%). These are observed susceptibility proportions among tested network isolates, not estimates of the probability of treatment success or uniform district-level resistance. The denominator differs by antimicrobial. Use the local antibiogram and individual isolate result, and avoid routine empirical fluoroquinolones in India.",
      "sources": [
        "r3ICMR2025",
        "efIC"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "1.Indian epidemiology"
      ],
      "group": 1
    },
    {
      "section": "pathophysiology",
      "heading": "Biliary persistence and recurrent shedding",
      "text": "The gallbladder is an important anatomical reservoir in prolonged carriage. Experimental evidence links colonization of biliary epithelium and cholesterol-rich gallstones with biofilm formation; the biofilm may protect organisms against eradication. Persistent organisms can also occupy other biliary or extra-biliary sites. This helps explain why treatment that clears acute bacteremia may not eradicate carriage and why gallbladder removal is not a guaranteed cure.",
      "sources": [
        "r3Carrier",
        "r3Path"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "2.Mechanism of complications",
        "2.Pathogenesis"
      ],
      "group": 2
    },
    {
      "section": "presentation",
      "heading": "Examination clues beyond the fever pattern",
      "text": "Headache, profound malaise, anorexia, abdominal discomfort and variable bowel habits are typical but overlap with other infections. Dry cough, myalgia or sore throat can occur. Hepatosplenomegaly may be found; a fleeting pink maculopapular truncal eruption (rose spots) is possible. The absence of rose spots, diarrhoea or a textbook temperature pattern does not rule out infection. Clinical features alone do not reliably distinguish Typhi from Paratyphi.",
      "sources": [
        "efCDC",
        "r3Micro"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "3.Chief complaints",
        "3.Classical presentation",
        "3.Atypical presentation",
        "3.Signs",
        "3.Systemic manifestations",
        "3.Early manifestations"
      ],
      "group": 3
    },
    {
      "section": "presentation",
      "heading": "Bedside examination and reassessment",
      "text": "Assess temperature, pulse, blood pressure, breathing, oxygenation, perfusion, mental status and hydration. Examine conjunctiva and skin for pallor, jaundice, rashes or bleeding; palpate the abdomen gently for hepatosplenomegaly, focal or generalized tenderness, distension and guarding. Assess respiratory and neurologic findings when indicated. Recheck changing vital signs and abdominal findings rather than using a single normal exam to exclude complications.",
      "sources": [
        "efCDC",
        "r3BMJ"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "4.General physical examination",
        "4.Vital signs",
        "4.Systemic examination",
        "4.Positive findings",
        "4.Relevant negative findings",
        "4.Clinical assessment"
      ],
      "group": 4
    },
    {
      "section": "management",
      "heading": "Intestinal perforation: source control options",
      "text": "Suspected perforation with peritonitis demands early surgical and anaesthetic involvement and resuscitation. Manage as complicated intra-abdominal infection, with appropriate antibacterial coverage including anaerobes. A small isolated defect in relatively healthy bowel with limited contamination may be repaired primarily; unhealthy or multiple perforated segments may require resection. Anastomosis versus diversion depends on perfusion, tissue friability, fecal contamination and physiology. An ileostomy can be necessary when restoration of continuity is unsafe. No single operation is suitable for every patient.",
      "sources": [
        "r3WSES",
        "r3MSF"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "8.Surgical management",
        "13.Indications",
        "13.Surgical options",
        "13.Procedural principles"
      ],
      "group": 6
    },
    {
      "section": "contraindications",
      "heading": "Neonatal ceftriaxone exclusions",
      "text": "Suspected invasive Salmonella infection in a neonate requires neonatal sepsis management and specialist assessment rather than the enteric-fever adult or older-child pathway. Ceftriaxone is contraindicated in premature neonates until postmenstrual age 41 weeks, in hyperbilirubinemic neonates, and in neonates aged 28 days or less who need or are expected to need IV calcium-containing solutions. Bilirubin displacement and calcium precipitation are distinct hazards. Use the neonatal service's age-specific regimen.",
      "sources": [
        "efCT"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "10.Neonates",
        "9.Contraindications",
        "10.Pediatric patients"
      ],
      "group": 8
    },
    {
      "section": "follow_up",
      "heading": "Carrier evaluation and eradication strategy",
      "text": "Prolonged asymptomatic excretion has implications for food handling and close-contact transmission. Discuss stool-culture clearance and occupational restrictions with public-health services; the number and timing of specimens depend on local public-health guidance. For persistent shedding, obtain susceptibility results and specialist evaluation for a biliary reservoir or gallstones. Older trials support prolonged susceptible-agent therapy, but evidence is sparse for contemporary resistant strains. Cholecystectomy in selected patients is not uniformly curative. Avoid empirically reusing standard short-course acute-fever regimens for chronic carriage.",
      "sources": [
        "r3Carrier",
        "efCDC"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "14.Secondary prevention",
        "8.Chronic disease management",
        "8.Recurrent disease",
        "14.Screening recommendations"
      ],
      "group": 12
    },
    {
      "section": "follow_up",
      "heading": "TCV and updated WHO routine and booster policy (2026)",
      "text": "WHO's August 2026 position paper replaces its 2018 guidance. It prioritizes TCV introduction in high/very-high-incidence settings, settings with high fatality or resistant Typhi burden, with primary programme vaccination at 9–24 months in these settings. Medium-incidence settings may consider later administration based on local evidence. Catch-up targeting commonly includes children younger than 15 years; in very-high-incidence settings a booster around age 5 can be considered after primary vaccination at 9–24 months. Other settings require evidence of waning protection and local programme decisions. These are WHO programme recommendations, not proof of universal Indian UIP implementation or an individual prescription. Check the locally applicable Indian schedule and product licence.",
      "sources": [
        "r3WHO2026"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "14.Vaccination",
        "14.Primary prevention",
        "18.Recent advances",
        "18.Guideline publication date"
      ],
      "group": 12
    },
    {
      "section": "investigations",
      "heading": "Original NEET PG cases: vaccine and intestinal pathology",
      "text": "Original MCQ 1: What capsular component forms the antigen in a typhoid conjugate vaccine? A O lipopolysaccharide, B Vi capsular polysaccharide, C H flagellin, D bacterial peptidoglycan. Answer B. Conjugation links the Vi antigen to a carrier protein. Original MCQ 2: A patient with treated enteric fever develops diffuse abdominal rigidity. A repeat Widal, B await fever clearance, C urgent surgical assessment, D routine discharge. Answer C; terminal ileal ulceration can perforate, and the acute abdomen overrides routine febrile reassessment. Neither question is a genuine PYQ.",
      "sources": [
        "r3Micro",
        "r3WHO2026",
        "r3WSES"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "15.Integrated questions",
        "15.Practice MCQs",
        "15.Clinical case scenarios",
        "15.Common examination traps"
      ],
      "group": 13
    },
    {
      "section": "pathophysiology",
      "heading": "Active recall: organism, tissue and therapy",
      "text": "Flashcards: What structure is affected in terminal ileum? Peyer patches. Which antigen is capsular? Vi. What distinguishes relapse from carriage? Recurrent symptomatic disease versus persistent shedding without necessary symptoms. Why is ciprofloxacin not a reliable default in India? Very low susceptibility in contemporary ICMR Typhi data. What distinguishes a severe presentation requiring urgent assessment? Organ dysfunction, circulatory instability or major complications, not a positive antibody titre.",
      "sources": [
        "r3Path",
        "r3Micro",
        "r3ICMR2025",
        "efCDC"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "15.Flashcards",
        "15.High-yield facts",
        "15.Rapid revision notes",
        "15.Important exceptions"
      ],
      "group": 13
    },
    {
      "section": "differential",
      "heading": "Cross-links for integrated study and clinical review",
      "text": "Fever syndromes: malaria, dengue, scrub typhus, leptospirosis and chikungunya are linked from the current record. Organ complications: review acute kidney injury (catalog 114) for relevant renal assessment; adult abdominal tuberculosis (catalog 172) is a separate ileocecal pathology that may mimic chronic abdominal disease and requires its own evaluation. Microbiology: blood culture, susceptibility testing and Salmonella antigen structure. Pharmacology: azithromycin, ceftriaxone, cefixime and co-trimoxazole. Surgery: ileal perforation, peritonitis and source control; PSM: water, sanitation and TCV.",
      "sources": [
        "r3BMJ",
        "r3WSES",
        "r3MSF",
        "r3WHO2026",
        "r3CDCClinical"
      ],
      "verifiedOn": "2026-12-20",
      "reviewStatus": "source-reviewed",
      "fields": [
        "17.Related diseases",
        "17.Differential diagnoses",
        "17.Associated medications",
        "17.Relevant investigations",
        "17.Relevant procedures",
        "16.Microbiology",
        "16.Surgery",
        "16.PSM"
      ],
      "group": 15
    }
  ]
}
```

## 6. Full original disease framework and all 310 checklist keys

The following is DISEASE_SCHEMA.md verbatim. The first 18 numbered tables define the checklist fields (key: table number + period + exact item heading); the final standard framework defines the 15 reading groups. These two numbering systems are distinct.

## Current standard: uniform 15-section clinical monograph (28 December 2026)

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

The order above is the canonical disease reader and new chapter outline. Use explicit row `outline` integers 1–15 alongside legacy `group` and exact curriculum `fields`. Old groups are not equivalent; preserve their original mappings. The following 310-field framework remains a detailed checklist, not a substitute for the reader order. Exam practice is a separate supplemental section. State gaps and nonapplicability; never invent content. See RESEARCH_PROMPT.md for the evidence and drafting policy.

For **NEET PG preparation as well as clinical practice as a doctor**, you should study each disease as a comprehensive clinical monograph rather than just a collection of high-yield facts.

Ideally, after studying a disease, you should be able to understand its underlying mechanism, recognize its presentation, establish a diagnosis, prescribe appropriate treatment, manage complications and answer integrated clinical MCQs.

The following is a master framework that can also be used to structure your medical knowledge application containing 565 diseases.

# 1. Basic information and disease overview

| Heading | Information required |
|---|---|
| Definition | Medical definition and diagnostic boundaries |
| Synonyms | Alternative names, eponyms and abbreviations |
| Classification | Types, subtypes and variants |
| Epidemiology | Incidence, prevalence and mortality |
| Demographics | Age, sex and geographical distribution |
| Indian epidemiology | Prevalence and clinical relevance in India |
| Etiology | Infectious, genetic, autoimmune, metabolic and other causes |
| Risk factors | Modifiable and non-modifiable factors |
| Predisposing factors | Conditions increasing susceptibility |
| Protective factors | Factors reducing disease risk |
| Natural history | Progression of untreated disease |
| Associated conditions | Comorbidities and related diseases |
| Disease staging | Stages, grades and severity classifications |
| ICD classification | ICD-10 and ICD-11 codes |

# 2. Basic sciences and pathophysiology

This section is particularly important for integrated NEET PG and INI-CET questions.

| Heading | Information required |
|---|---|
| Relevant anatomy | Structures, anatomical relations and blood supply |
| Histology | Normal and abnormal microscopic appearance |
| Normal physiology | Normal functioning of the affected system |
| Biochemistry | Metabolic pathways, enzymes and biochemical abnormalities |
| Pathogenesis | Step-by-step development of the disease |
| Pathophysiology | Functional disturbances caused by the disease |
| Molecular mechanisms | Receptors, signalling pathways and mediators |
| Genetics | Mutations, inheritance patterns and associated genes |
| Immunology | Antibodies, cytokines and immune mechanisms |
| Microbiology | Organism, virulence factors, transmission and resistance |
| Gross pathology | Macroscopic pathological changes |
| Microscopic pathology | Histopathological findings |
| Mechanism of symptoms | Why each major symptom develops |
| Mechanism of complications | How secondary organ damage occurs |
| Mechanism of treatment | Why specific treatments work |

# 3. Clinical presentation

| Heading | Information required |
|---|---|
| Incubation period | Where applicable |
| Prodromal symptoms | Early manifestations |
| Chief complaints | Common presenting complaints |
| Classical presentation | Typical clinical picture |
| Atypical presentation | Unusual presentations |
| Symptoms | Common, uncommon and late symptoms |
| Signs | Objective clinical findings |
| Pathognomonic findings | Highly disease-specific findings |
| Classical triads | Triads, tetrads and clinical associations |
| Eponymous signs | Named clinical signs |
| Systemic manifestations | Involvement of different organ systems |
| Early manifestations | Initial disease features |
| Late manifestations | Advanced disease features |
| Red flags | Findings requiring urgent intervention |
| Asymptomatic disease | Subclinical presentations |
| Disease progression | Changes in presentation over time |

# 4. History taking and physical examination

| Heading | Information required |
|---|---|
| History of presenting illness | Relevant questions and symptom characterization |
| Past medical history | Relevant previous diseases |
| Drug history | Medications causing or modifying the disease |
| Family history | Genetic and familial associations |
| Personal history | Diet, occupation, habits and exposures |
| Travel and exposure history | Infectious and environmental risks |
| General physical examination | Pallor, icterus, cyanosis, clubbing, edema and lymphadenopathy |
| Vital signs | Expected abnormalities and danger thresholds |
| Systemic examination | Detailed examination of relevant systems |
| Special clinical tests | Bedside diagnostic maneuvers |
| Positive findings | Findings supporting the diagnosis |
| Relevant negative findings | Findings helping exclude alternatives |
| Clinical assessment | Interpretation of examination findings |

# 5. Diagnostic investigations

| Heading | Information required |
|---|---|
| Diagnostic approach | Stepwise diagnostic algorithm |
| Diagnostic criteria | Standardized criteria and required findings |
| Screening test | Tests used for early detection |
| Initial investigation | First appropriate investigation |
| Investigation of choice | Preferred investigation in a specific clinical setting |
| Gold standard investigation | Reference-standard diagnostic method |
| Confirmatory test | Test establishing the diagnosis |
| Laboratory investigations | CBC, biochemical and other relevant tests |
| Laboratory interpretation | Expected values, patterns and clinical significance |
| Biomarkers | Diagnostic, prognostic and therapeutic markers |
| Serology | Antigens, antibodies and interpretation |
| Microbiological investigations | Culture, microscopy and molecular testing |
| Imaging | X-ray, USG, CT, MRI and nuclear imaging |
| ECG findings | Relevant electrocardiographic changes |
| Histopathology | Biopsy findings and special stains |
| Genetic testing | Relevant mutations and molecular tests |
| Functional testing | PFT, electrophysiology and other functional studies |
| Point-of-care testing | Bedside investigations |
| Sensitivity and specificity | Diagnostic performance of important tests |
| False-positive results | Causes and interpretation |
| False-negative results | Causes and interpretation |
| Investigations to avoid | Unnecessary or contraindicated investigations |
| Monitoring investigations | Tests used during treatment and follow-up |

# 6. Differential diagnosis

Every disease should have a comparative differential diagnosis section rather than simply listing similar diseases.

| Heading | Information required |
|---|---|
| Common differential diagnoses | Frequently confused conditions |
| Dangerous differential diagnoses | Life-threatening conditions that must be excluded |
| Clinical differentiation | Differences in symptoms and signs |
| Laboratory differentiation | Distinguishing laboratory patterns |
| Radiological differentiation | Distinguishing imaging features |
| Histological differentiation | Distinguishing pathological findings |
| Diagnostic pitfalls | Common causes of misdiagnosis |
| Mimicking conditions | Diseases with similar presentations |
| Rule-in and rule-out findings | Findings increasing or decreasing diagnostic probability |

# 7. Clinical scoring systems and classifications

| Heading | Information required |
|---|---|
| Diagnostic scores | Scores supporting diagnosis |
| Severity scores | Assessment of disease severity |
| Prognostic scores | Prediction of outcomes |
| Risk stratification | Low-, intermediate- and high-risk categories |
| Staging systems | Disease-specific staging |
| Grading systems | Clinical or pathological grading |
| Score calculation | Individual parameters and points |
| Score interpretation | Meaning of the final score |
| Management implications | Treatment decisions based on scores |
| Limitations | Situations where scores are unreliable |

Examples include CURB-65, CHA₂DS₂-VASc, MELD, Child-Pugh, Glasgow Coma Scale, Wells score, APACHE II and SOFA.

# 8. Clinical management and treatment

This should be one of the most comprehensive sections because knowing the drug of choice alone is insufficient for clinical practice.

| Heading | Information required |
|---|---|
| Goals of treatment | Immediate and long-term objectives |
| Management algorithm | Step-by-step treatment approach |
| Initial stabilization | Immediate assessment and intervention |
| Emergency management | Time-critical treatment |
| Definitive management | Treatment targeting the underlying disease |
| First-line treatment | Preferred treatment |
| Second-line treatment | Alternative treatment |
| Third-line treatment | Advanced or rescue treatment |
| Empirical treatment | Treatment before definitive confirmation |
| Targeted treatment | Treatment based on confirmed etiology |
| Supportive management | Fluids, oxygen, nutrition and symptomatic care |
| Non-pharmacological treatment | Lifestyle and other interventions |
| Conservative management | Indications and limitations |
| Surgical management | Indications and procedures |
| Interventional management | Catheter-based and minimally invasive procedures |
| Refractory disease | Management after treatment failure |
| Recurrent disease | Management of recurrence |
| Chronic disease management | Long-term treatment strategy |
| Palliative management | Symptom relief and quality of life |
| Treatment escalation | When to intensify treatment |
| Treatment de-escalation | When to reduce treatment |
| Treatment endpoints | Clinical and laboratory targets |
| Treatment failure | Definition, causes and next steps |

# 9. Detailed pharmacology of every relevant drug

Every medication mentioned in a disease monograph should ideally link to a dedicated drug monograph.

| Heading | Information required |
|---|---|
| Generic name | Standard drug name |
| Drug class | Pharmacological classification |
| Mechanism of action | Receptor, enzyme or molecular target |
| Pharmacodynamics | Effects on the body |
| Pharmacokinetics | Absorption, distribution, metabolism and excretion |
| Bioavailability | Systemic availability |
| Half-life | Elimination half-life |
| Onset of action | Time until therapeutic effect |
| Duration of action | Duration of therapeutic effect |
| Indications | Approved and evidence-supported uses |
| Adult dosage | Disease-specific dosage |
| Pediatric dosage | Age- or weight-based dosing |
| Loading dose | Initial dose where indicated |
| Maintenance dose | Continuing therapeutic dose |
| Maximum dose | Maximum recommended dosage |
| Route of administration | Oral, IV, IM, SC and other routes |
| Frequency | Dosing interval |
| Duration of treatment | Recommended treatment course |
| IV preparation | Dilution, concentration and compatibility |
| Infusion rate | Safe administration rate |
| Renal dose adjustment | Adjustment according to renal function |
| Hepatic dose adjustment | Adjustment according to hepatic impairment |
| Pregnancy considerations | Safety and appropriate alternatives |
| Lactation considerations | Breastfeeding compatibility |
| Geriatric considerations | Age-related precautions |
| Contraindications | Absolute and relative contraindications |
| Adverse effects | Common and serious adverse reactions |
| Drug interactions | Clinically significant interactions |
| Food interactions | Relevant dietary interactions |
| Monitoring parameters | Laboratory and clinical monitoring |
| Therapeutic drug monitoring | Target concentrations where applicable |
| Toxicity | Features of overdose or accumulation |
| Antidote | Specific reversal agents |
| Withdrawal effects | Consequences of abrupt discontinuation |
| Tapering schedule | Where gradual withdrawal is necessary |
| Withholding criteria | When a medication should be temporarily stopped |
| Discontinuation criteria | When a medication should be permanently stopped |
| Alternative drugs | Substitutes in specific circumstances |
| Resistance mechanisms | Particularly for antimicrobials |
| Cost and availability | Indian clinical relevance |
| Patient counselling | Administration instructions and precautions |

# 10. Management in special populations

The same disease can require substantially different management depending on the patient.

| Heading | Information required |
|---|---|
| Pregnancy | Maternal and fetal considerations |
| Lactation | Medication and treatment safety |
| Neonates | Neonatal presentation and management |
| Pediatric patients | Age-specific management |
| Elderly patients | Frailty, polypharmacy and altered physiology |
| Renal impairment | Drug selection and dose adjustment |
| Hepatic impairment | Drug selection and dose adjustment |
| Immunocompromised patients | Altered presentation and treatment |
| Diabetes mellitus | Relevant management modifications |
| Cardiovascular disease | Treatment precautions |
| Obesity | Weight-based dosing and management |
| Malnutrition | Nutritional and therapeutic considerations |
| Perioperative patients | Preoperative and postoperative management |
| Critically ill patients | ICU-specific management |
| Patients with drug allergies | Safe therapeutic alternatives |

# 11. Emergency and hospital management

For practical clinical use, particularly during internship, emergency postings and ward duties.

| Heading | Information required |
|---|---|
| Emergency recognition | Identification of unstable patients |
| ABCDE assessment | Airway, breathing, circulation, disability and exposure |
| Immediate interventions | Time-sensitive actions |
| Resuscitation | Fluid, respiratory and circulatory support |
| Oxygen therapy | Indications, devices and target saturation |
| Fluid management | Fluid selection, volume and reassessment |
| Electrolyte correction | Appropriate correction and monitoring |
| Emergency medications | Indications, doses and administration |
| Admission criteria | When hospitalization is necessary |
| ICU admission criteria | When critical care is required |
| Referral criteria | When specialist management is needed |
| Ward management | Ongoing inpatient care |
| Monitoring frequency | Vitals, urine output and laboratory monitoring |
| Deterioration criteria | Signs requiring escalation |
| Discharge criteria | Conditions for safe discharge |
| Discharge medications | Continuing treatment |
| Follow-up instructions | Post-discharge monitoring |
| Clinical documentation | Relevant findings, decisions and orders |

# 12. Complications

| Heading | Information required |
|---|---|
| Acute complications | Immediate complications |
| Chronic complications | Long-term consequences |
| Local complications | Damage to the affected organ |
| Systemic complications | Multiorgan involvement |
| Life-threatening complications | Potentially fatal outcomes |
| Treatment-related complications | Adverse consequences of therapy |
| Surgical complications | Procedure-related risks |
| Iatrogenic complications | Complications caused by medical intervention |
| Mechanism of complications | Underlying pathophysiology |
| Early recognition | Warning signs and diagnostic findings |
| Prevention | Measures reducing complication risk |
| Management | Specific treatment for each complication |
| Long-term sequelae | Permanent functional consequences |

# 13. Surgical and procedural management

| Heading | Information required |
|---|---|
| Indications | When intervention is required |
| Contraindications | When intervention should be avoided |
| Preoperative evaluation | Fitness and risk assessment |
| Surgical options | Available procedures |
| Procedural principles | Relevant operative concepts |
| Anesthesia considerations | Appropriate anesthetic approach |
| Postoperative management | Monitoring and recovery |
| Postoperative complications | Recognition and management |
| Rehabilitation | Restoration of function |
| Expected outcomes | Success rates and long-term results |

# 14. Prognosis, prevention and follow-up

| Heading | Information required |
|---|---|
| Prognosis | Expected clinical outcomes |
| Mortality | Disease-related mortality |
| Morbidity | Functional consequences |
| Good prognostic factors | Factors associated with better outcomes |
| Poor prognostic factors | Factors associated with worse outcomes |
| Recurrence risk | Likelihood of disease recurrence |
| Primary prevention | Prevention before disease develops |
| Secondary prevention | Early detection and intervention |
| Tertiary prevention | Reduction of disability |
| Vaccination | Relevant immunization |
| Chemoprophylaxis | Preventive medications |
| Screening recommendations | Eligible populations and intervals |
| Lifestyle modifications | Diet, exercise and behavioral changes |
| Rehabilitation | Physical and functional recovery |
| Follow-up schedule | Recommended review intervals |
| Monitoring targets | Clinical and biochemical goals |
| Patient education | Understanding disease and treatment |
| Return precautions | When patients should seek urgent care |

# 15. NEET PG and INI-CET examination section

This section should consolidate examination-relevant information from the entire monograph.

| Heading | Information required |
|---|---|
| High-yield facts | Frequently tested concepts |
| Most common cause | Overall and population-specific causes |
| Most common presentation | Typical clinical manifestation |
| Most common complication | Frequently tested complication |
| Most common organism | Where applicable |
| Most specific finding | Highly discriminating finding |
| Most sensitive investigation | Best test for detecting disease |
| Most specific investigation | Best test for confirming disease |
| Investigation of choice | Context-specific preferred test |
| Gold standard | Reference-standard investigation |
| Drug of choice | Context-specific preferred medication |
| Treatment of choice | Preferred overall intervention |
| Classical associations | Frequently tested disease associations |
| Eponyms | Named signs, syndromes and procedures |
| Buzzwords | Characteristic examination clues |
| Image-based questions | Radiology, pathology and clinical images |
| Integrated questions | Multisubject clinical concepts |
| Previous-year questions | Verified PYQs and their explanations |
| Clinical case scenarios | Case-based diagnostic and management questions |
| Common examination traps | Frequently confused concepts |
| Important exceptions | Situations where standard rules change |
| Mnemonics | Memory aids |
| Rapid revision notes | Last-minute revision material |
| Flashcards | Active recall questions |
| Practice MCQs | Questions with detailed option explanations |

# 16. Integration with all 19 medical subjects

A good disease monograph should integrate knowledge across subjects wherever applicable.

| Subject | Integration |
|---|---|
| Anatomy | Relevant structures and anatomical relations |
| Physiology | Normal function and physiological disturbances |
| Biochemistry | Metabolic and molecular pathways |
| Pathology | Disease mechanisms and tissue changes |
| Pharmacology | Drug mechanisms and therapeutic management |
| Microbiology | Infectious organisms and diagnostic methods |
| Forensic Medicine | Medicolegal implications |
| PSM | Epidemiology, prevention and national programmes |
| Medicine | Diagnosis and medical management |
| Surgery | Surgical indications and interventions |
| Obstetrics and Gynaecology | Reproductive and pregnancy-related implications |
| Pediatrics | Pediatric presentation and management |
| Orthopedics | Musculoskeletal manifestations |
| ENT | Ear, nose and throat manifestations |
| Ophthalmology | Ocular manifestations |
| Dermatology | Cutaneous manifestations |
| Psychiatry | Psychiatric manifestations and associations |
| Radiology | Diagnostic imaging |
| Anesthesiology | Perioperative and critical care considerations |

# 17. Interlinked medical knowledge

For your medical application, I would make this a mandatory feature. Each disease should function like an interconnected medical encyclopedia.

| Link category | Example using diabetes mellitus |
|---|---|
| Related diseases | Metabolic syndrome |
| Etiological conditions | Chronic pancreatitis |
| Risk factors | Obesity |
| Complications | Diabetic nephropathy |
| Emergency conditions | Diabetic ketoacidosis |
| Differential diagnoses | Diabetes insipidus |
| Associated medications | Metformin, insulin |
| Drug-induced disease | Glucocorticoid-induced hyperglycemia |
| Relevant investigations | HbA1c |
| Relevant anatomy | Pancreas |
| Relevant physiology | Insulin signalling |
| Relevant procedures | Retinal examination |
| Clinical scoring tools | ASCVD risk estimation |
| Management guidelines | ADA and RSSDI recommendations |

Clicking any linked term should open its corresponding disease, drug, investigation, procedure or basic science monograph.

# 18. Evidence-based medicine and latest guidelines

| Heading | Information required |
|---|---|
| Current clinical guidelines | Latest applicable recommendations |
| Indian guidelines | ICMR, MoHFW and relevant Indian professional bodies |
| International guidelines | WHO, NICE and specialty-specific organizations |
| Guideline comparison | Important differences between recommendations |
| Strength of recommendation | Strength of clinical recommendations |
| Quality of evidence | Certainty of supporting evidence |
| Landmark clinical trials | Studies influencing management |
| Recent advances | New diagnostic and therapeutic developments |
| Outdated practices | Treatments no longer recommended |
| Controversial treatments | Areas without clear consensus |
| References | Verifiable primary and authoritative sources |
| Guideline publication date | Date and version of the guideline |
| Last reviewed date | Most recent content verification |
| Clinical limitations | Situations requiring individualized decisions |

# 19. Recommended reading modes for your medical application

Rather than presenting all this information on one enormous page, I would organize each disease into five reading modes.

| Mode | Purpose |
|---|---|
| **Rapid Revision** | 2–5-minute NEET PG revision |
| **Comprehensive Learning** | Detailed understanding of the entire disease |
| **Clinical Practice** | Diagnosis, prescriptions, monitoring and management |
| **Emergency Mode** | Immediate stabilization, red flags and emergency algorithms |
| **Examination Mode** | MCQs, flashcards, PYQs and clinical cases |

# 20. Recommended medical reference sources

| Source | Primary purpose |
|---|---|
| Harrison's Principles of Internal Medicine | Internal medicine |
| Davidson's Principles and Practice of Medicine | Clinical medicine |
| Robbins and Cotran | Pathology |
| Goodman & Gilman's | Comprehensive pharmacology |
| Katzung | Pharmacological principles |
| Nelson Textbook of Pediatrics | Pediatrics |
| Bailey & Love | Surgery |
| Williams Obstetrics | Obstetrics |
| Guyton and Hall | Physiology |
| UpToDate | Clinical decision support |
| BMJ Best Practice | Clinical management |
| WHO | Global health guidelines |
| NICE | Evidence-based management |
| ICMR | Indian clinical guidelines |
| MoHFW | Indian national health programmes |
| PubMed and Cochrane | Research and evidence verification |

## Standard Disease Monograph for NEET PG and clinical practice

Apply these 15 reading sections to all topics. Retain every applicable detail in the numbered tables above, adapting clinical questions to presentations and procedures. Missing evidence is not inapplicability. Headings, hyperlinks and short extracts cannot establish completeness.

1. Disease overview (table 1). Include synonyms, demographics, Indian epidemiology, causes, risks, classification, variants, staging, grading, natural history and associations.
2. Basic sciences (table 2). Connect anatomy, physiology, biochemistry, genetics and inheritance, immunity and microbiology to pathogenesis, pathophysiology, gross pathology and histology.
3. Clinical presentation (table 3). Describe symptoms and signs, typical and atypical disease, early and late features, specific findings, triads, eponyms, systemic involvement and red flags.
4. Examination (table 4). Teach history, general and systemic examination, special tests, relevant positives and negatives.
5. Diagnosis (tables 5 to 7). Explain criteria and algorithms, screening, initial, preferred, reference and confirmatory tests, laboratories, biomarkers, imaging, ECG, histology, test performance, distinguishing features, scoring and severity.
6. Treatment (tables 8 and 13). Explain goals, stabilisation, emergencies, first through third lines where supported, preferred and definitive therapy, support, non-drug care, interventions, indications and contraindications, recurrence, failure, escalation, duration and endpoints.
7. Pharmacology (table 9). Cover each agent separately, including class, mechanisms, PK, PD, indications, route, frequency, duration, loading, maintenance, maxima, IV preparation and infusion, organ adjustments, pregnancy, lactation, adverse effects, interactions, monitoring, toxicity, antidotes, alternatives and discontinuation.
8. Special populations (table 10). Address children, older adults, pregnancy, lactation, kidney and liver impairment, immunosuppression and relevant comorbidities.
9. Hospital and emergency care (table 11). Cover recognition, resuscitation, admission, ICU, outpatient and ward care, monitoring, referral and discharge including medicines and instructions.
10. Complications (table 12). Explain acute, chronic, local, systemic, life-threatening and treatment-related problems, recognition, prevention, management and sequelae.
11. Prognosis and follow-up (table 14). Include mortality, morbidity, prognostic factors, recurrence, review schedules, repeat investigations, rehabilitation, counselling and return precautions.
12. Prevention and community medicine (tables 14 and 16). Cover primary, secondary and tertiary prevention, screening, vaccination, prophylaxis, lifestyle, Indian programmes, public health and verified medicolegal obligations.
13. NEET PG and INI-CET (table 15). Include most common and most discriminatory findings with context, diagnostic and treatment choices, associations, exceptions, commonly confused concepts, comparison tables, licensed image questions, integrated cases, verified PYQs, original explained MCQs, mnemonics, flashcards and rapid review.
14. Evidence (tables 18 and 20). Compare current Indian and international guidance, trials, advances and outdated practices. Include verified textbook and research references with verification and update dates.
15. Cross-linking (tables 16 and 17). Link diseases, medicines, investigations, complications, procedures, anatomy, physiology and scores. Review all 19 subject connections for relevance.

## My recommendation for your 565-disease medical application

Since you are preparing for NEET PG 2028 while also developing your clinical knowledge for internship, I would structure the application around **four equally important objectives**:

- **Understand:** Anatomy, physiology, pathology and pathophysiology.
- **Diagnose:** Clinical presentation, investigations and differential diagnosis.
- **Treat:** Pharmacology, management algorithms, emergencies and complications.
- **Remember:** High-yield facts, PYQs, flashcards and integrated MCQs.

This framework contains over 200 potential information fields. Not every heading will apply to every disease; irrelevant fields should be omitted rather than filled with generic or fabricated information.

For clinical use, medication doses, contraindications, emergency algorithms and guideline recommendations should have individual source references and verification dates. AI-generated content should undergo clinical review before being relied upon for patient management.

The ultimate objective should be to build something closer to **a combination of Harrison's, Robbins, Katzung, a clinical decision-support reference and a NEET PG revision platform**, rather than another concise medical notes application.

## 7. Current static validation schema

```json
{
  "version": 1,
  "scope": "Clinical monographs. Procedures and presentations may mark fields not applicable with reviewer rationale.",
  "statuses": [
    "missing",
    "overview",
    "candidate",
    "reviewed",
    "not-applicable"
  ],
  "sections": [
    {
      "id": "definition",
      "label": "Definition, classification and Indian epidemiology"
    },
    {
      "id": "presentation",
      "label": "Clinical presentation and examination"
    },
    {
      "id": "pathophysiology",
      "label": "Pathophysiology and relevant basic sciences"
    },
    {
      "id": "investigations",
      "label": "Diagnostic criteria and investigations"
    },
    {
      "id": "differential",
      "label": "Differential diagnosis and distinguishing findings"
    },
    {
      "id": "management",
      "label": "Management and escalation"
    },
    {
      "id": "pharmacology",
      "label": "Indication, mechanism, route and dose"
    },
    {
      "id": "contraindications",
      "label": "Exclusions and contraindications"
    },
    {
      "id": "dose_adjustments",
      "label": "Renal, hepatic and population dose adjustments"
    },
    {
      "id": "interactions",
      "label": "Drug interactions and monitoring"
    },
    {
      "id": "complications",
      "label": "Complications and linked conditions"
    },
    {
      "id": "prognosis",
      "label": "Natural history and prognosis"
    },
    {
      "id": "follow_up",
      "label": "Follow-up and prevention"
    },
    {
      "id": "references",
      "label": "Authoritative references and verification dates"
    }
  ],
  "requirements": {
    "newChapterRow": {
      "section": "schema section id",
      "heading": "nonempty",
      "text": "nonempty",
      "sources": "one or more existing source keys",
      "verifiedOn": "YYYY-MM-DD when source checked",
      "reviewStatus": "draft, source-reviewed or clinician-reviewed"
    },
    "clinicalReview": "A heading match or source link never establishes completeness, verification or medical approval."
  }
}
```

## 8. Validation, safety and checklist limitations

The deterministic importer checks catalog IDs, modes, structural fields, valid groups and schema IDs, exact checklist keys, nonempty content, date syntax, HTTPS source URL syntax, citation keys, collisions, and exact duplicate headings/passages. It does not check medical truth, whether a URL opens, semantic duplication, or independent clinician approval. The main app validator checks both renderers, source keys, internal links, and checklist inventory; it reports remaining gaps rather than pretending everything is done. Local Qwen models may assist with nonclinical formatting/classification only; their output must not be mistaken for verified medical content. Verify links and claim support in the medical research session, attach source access issues, and avoid redundant searches. Full current app tests and handoff instructions remain in HANDOFF.md.

## 9. Representative expanded record (all 15 reading groups, not clinician-signed-off)

This is an actual application record, pedagogical model for structure and level of detail, not a directive to use its medical recommendations for other diseases. Its content checkpoint is archive without Git metadata. In a research submission add mode as explained above. Do not regenerate it.

```json
{
  "id": 139,
  "title": "Dengue in children — clinical phases, fluid decisions and monitoring",
  "related": [
    0,
    1,
    2,
    3,
    4,
    5,
    138,
    140,
    143,
    1308,
    1309
  ],
  "refs": {
    "icmrPed139": [
      "ICMR paediatric dengue workflow (2019)",
      "https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_dengue_fever.pdf"
    ],
    "pdTest": [
      "CDC clinical testing for dengue",
      "https://www.cdc.gov/dengue/hcp/diagnosis-testing/index.html"
    ],
    "pdPlatelet": [
      "WHO 2025 arboviral disease guideline: severe hospitalised patients",
      "https://www.ncbi.nlm.nih.gov/books/NBK616311/?report=reader"
    ]
  },
  "rows": [
    {
      "group": 1,
      "section": "definition",
      "heading": "Definition, classification and paediatric relevance",
      "text": "Dengue is an acute infection caused by dengue virus (four antigenically distinct serotypes). In children it may range from asymptomatic infection to fever with warning signs and severe dengue. The current clinical classification distinguishes infection without warning signs, infection with warning signs and severe disease. Severe dengue involves major leakage with shock or respiratory compromise, severe bleeding, or severe organ dysfunction. Historical dengue fever, dengue haemorrhagic fever and dengue shock syndrome terminology may appear in examinations, but bedside decisions now depend heavily on the current phase and danger signs.",
      "fields": [
        "1.Definition",
        "1.Classification",
        "1.Natural history",
        "1.Synonyms"
      ],
      "sources": [
        "indiaDeng",
        "dengWHO",
        "icmrPed139"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 1,
      "section": "definition",
      "heading": "Transmission, risk and epidemiology",
      "text": "Aedes mosquitoes transmit dengue predominantly during daytime biting. Transmission occurs in many Indian regions, including urban and periurban settings, and outbreaks relate to local mosquito ecology and season. Infection with a different serotype after previous dengue can increase risk of severe disease, but severe disease may occur in primary infections too. Infants and children with comorbidities or limited ability to communicate symptoms require especially careful monitoring. Do not use a previous dengue history or absence of rash as a basis for excluding current infection.",
      "fields": [
        "1.Etiology",
        "1.Risk factors",
        "1.Demographics",
        "1.Indian epidemiology",
        "1.Associated conditions"
      ],
      "sources": [
        "indiaDeng",
        "dengWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 2,
      "section": "pathophysiology",
      "heading": "Viral biology, immunity and leakage",
      "text": "Dengue viruses are flaviviruses with an RNA genome. Infection elicits host immune responses; vascular permeability changes can produce movement of plasma from the intravascular compartment to tissues and serosal spaces. Prior antibodies against dengue may under some circumstances participate in enhanced infection, one mechanism contributing to severe disease after heterologous infection. The clinical consequence of leakage is falling effective circulating volume despite possible edema. Children can compensate with tachycardia and vasoconstriction before hypotension develops. Platelet reduction has multiple contributing mechanisms and cannot alone establish bleeding risk.",
      "fields": [
        "2.Microbiology",
        "2.Immunology",
        "2.Pathogenesis",
        "2.Pathophysiology",
        "2.Mechanism of complications"
      ],
      "sources": [
        "indiaDeng",
        "dengWHO",
        "pdPlatelet"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 2,
      "section": "pathophysiology",
      "heading": "Febrile, critical and recovery phases",
      "text": "During the febrile phase the child often has systemic symptoms, reduced intake and dehydration. Some patients enter a brief critical phase around defervescence, when capillary leakage may worsen despite a lower temperature. The danger is hypovolaemic shock, bleeding and organ injury. Once vascular permeability improves, extravascular fluid returns to the circulation; continuing previous infusion rates may then precipitate volume overload and respiratory distress. Clinical phase, perfusion, intake/output and serial haematocrit must guide fluid decisions rather than the temperature or platelet count alone.",
      "fields": [
        "2.Pathophysiology",
        "2.Mechanism of symptoms",
        "2.Mechanism of treatment",
        "3.Disease progression"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 3,
      "section": "presentation",
      "heading": "Presentation and warning signs",
      "text": "Fever, headache, aches, retro-orbital discomfort, nausea, vomiting, rash and minor mucosal bleeding can occur. Small children may instead show poor feeding, irritability, listlessness or unexplained vomiting. Watch carefully around the fall in fever: progressive or severe abdominal pain, repeated vomiting, abnormal drowsiness/restlessness, mucosal bleeding, clinical fluid accumulation, enlarged liver and rising haematocrit with falling platelets indicate increased risk. Caregivers should urgently report reduced urine, cold extremities, breathing difficulty, bleeding or inability to maintain intake.",
      "fields": [
        "3.Classical presentation",
        "3.Atypical presentation",
        "3.Symptoms",
        "3.Signs",
        "3.Red flags",
        "3.Early manifestations"
      ],
      "sources": [
        "indiaDeng",
        "icmrPed139",
        "dengCDCfeatures"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 3,
      "section": "presentation",
      "heading": "Compensated versus hypotensive shock",
      "text": "Compensated shock may be present while systolic blood pressure is appropriate for age: rapid weak pulse, delayed capillary refill, cool extremities, oliguria, abnormal mental status and narrowing pulse pressure are clues. Later hypotension indicates decompensation. Severe leakage can also cause fluid accumulation with respiratory distress. Severe bleeding, altered consciousness, myocarditis or severe hepatitis can occur even without a prolonged shock history. A platelet value is neither a perfusion assessment nor the only criterion for severe dengue.",
      "fields": [
        "3.Late manifestations",
        "3.Systemic manifestations",
        "3.Red flags",
        "7.Risk stratification"
      ],
      "sources": [
        "indiaDeng",
        "icmrPed139",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 4,
      "section": "presentation",
      "heading": "History and detailed paediatric assessment",
      "text": "Record day of illness, defervescence, intake and vomiting, urine amount, bleeding and pain. Ask about local cases, previous dengue, other infections, medicines (notably NSAIDs), baseline heart/renal/liver disease and recent IV therapy. Assess measured weight, general appearance, hydration, pulse quality, capillary refill, BP and pulse pressure, respiratory effort and oxygenation. Examine abdomen for tenderness, enlarged liver and ascites, inspect skin and mucosa, and look for effusion or cardiac dysfunction. Serial changes are more informative than one isolated visit.",
      "fields": [
        "4.History of presenting illness",
        "4.Drug history",
        "4.Travel and exposure history",
        "4.Vital signs",
        "4.General physical examination",
        "4.Systemic examination",
        "4.Clinical assessment"
      ],
      "sources": [
        "indiaDeng",
        "icmrPed139"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 5,
      "section": "investigations",
      "heading": "Virological testing according to illness day",
      "text": "Use local validated dengue tests and interpret by day since onset. During approximately the first seven symptom days, NAAT/RT-PCR or NS1 antigen detection can identify acute infection, supplemented with IgM testing. After the early phase IgM becomes more useful. Negative early tests do not always exclude dengue; repeat/paired samples may be needed. A positive single IgM suggests recent infection but cross-reactivity with other flaviviruses is possible. A single IgG is not a reliable marker of acute infection. Never delay urgent clinical care for confirmation.",
      "fields": [
        "5.Diagnostic approach",
        "5.Confirmatory test",
        "5.Serology",
        "5.Microbiological investigations",
        "5.False-positive results",
        "5.False-negative results"
      ],
      "sources": [
        "pdTest",
        "indiaDeng"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 5,
      "section": "investigations",
      "heading": "Laboratory and imaging decisions during leakage",
      "text": "Obtain CBC with haematocrit and platelets as appropriate and interpret trends relative to baseline, recent fluid treatment and symptoms. Rising haematocrit with poor perfusion can suggest ongoing leakage. A falling haematocrit with persistent instability despite adequate fluid replacement raises concern for bleeding, while a fall in a well-perfused recovering child may reflect dilution/reabsorption. Evaluate electrolytes, glucose, renal/liver function, coagulation studies and cardiac assessment as severity indicates. Ultrasound or chest imaging can support evaluation of ascites/effusion; routine invasive sampling is unnecessary and may cause bleeding.",
      "fields": [
        "5.Laboratory investigations",
        "5.Laboratory interpretation",
        "5.Monitoring investigations",
        "5.Imaging",
        "5.Investigations to avoid"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 5,
      "section": "differential",
      "heading": "Compare other causes of acute fever and shock",
      "text": "Malaria, enteric fever, scrub typhus, leptospirosis, chikungunya, bacterial sepsis and other viral infection may overlap with dengue. Evaluate splenic enlargement and malaria testing where indicated; prominent arthralgia may suggest chikungunya, and an eschar may support scrub typhus. Sepsis may coexist with dengue. Shock out of proportion to observed leakage, cardiac dysfunction, persistent fever beyond the expected course or new focal clinical findings warrant reassessment. Do not use thrombocytopenia alone as a disease-specific diagnostic criterion.",
      "fields": [
        "6.Common differential diagnoses",
        "6.Dangerous differential diagnoses",
        "6.Clinical differentiation",
        "6.Laboratory differentiation",
        "6.Diagnostic pitfalls"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 6,
      "section": "management",
      "heading": "Outpatient and moderate disease pathway",
      "text": "A child without warning signs who is maintaining oral hydration, has stable status and reliable follow-up can be managed with supportive care under a clinician. Encourage age-appropriate oral fluids and continued feeding, monitor urine and reassess promptly in the critical phase. Warning signs, dehydration with poor intake, high-risk comorbidity or unreliable follow-up favor observation/admission. NCVBDC 2023 describes initial isotonic crystalloid for admitted children with poor intake and dehydration in the moderate group, with repeat clinical and laboratory assessment after the first hour. IV treatment is not routine for all febrile children.",
      "fields": [
        "8.Management algorithm",
        "8.Supportive management",
        "8.Non-pharmacological treatment",
        "8.Conservative management",
        "11.Admission criteria"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 6,
      "section": "management",
      "heading": "Severe dengue: resuscitation and reassessment",
      "text": "Assess airway, circulation and perfusion urgently, obtain IV access, and use isotonic crystalloid resuscitation with a paediatric dengue-specific monitored protocol. The first goal is restore perfusion without excessive fluid administration. Recheck pulse, pulse pressure, capillary refill, urine, mentation, respiratory effort and haematocrit after each intervention. Persistent shock with rising haematocrit suggests further leakage; shock with falling haematocrit despite appropriate fluid makes occult bleeding concerning. Refractory shock may have mixed causes including myocarditis or sepsis. Escalate to PICU for ventilatory, haemodynamic and transfusion decisions rather than repeating unmonitored boluses.",
      "fields": [
        "8.Emergency management",
        "8.Initial stabilization",
        "8.Treatment escalation",
        "8.Treatment endpoints",
        "11.Resuscitation"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 6,
      "section": "management",
      "heading": "When blood products and adjuncts are needed",
      "text": "Clinically significant bleeding, especially with unstable circulation, may warrant blood replacement guided by assessment rather than platelet count alone. WHO 2025 advises against routine prophylactic platelet transfusion in severe arboviral illness with thrombocytopenia and no active bleeding (conditional, low certainty); selected procedures and other indications may differ. The older 2019 ICMR platelet threshold should not be applied automatically. Corticosteroids and antibiotics are not routine dengue therapy, although a separate diagnosed indication can justify them. Suspected complications require cause-directed specialist management.",
      "fields": [
        "8.Targeted treatment",
        "8.Treatment de-escalation",
        "8.Supportive management"
      ],
      "sources": [
        "indiaDeng",
        "pdPlatelet",
        "dengCDCcare",
        "icmrPed139"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 7,
      "section": "pharmacology",
      "heading": "Paracetamol: conservative weight-based fever relief",
      "text": "Paracetamol is an analgesic/antipyretic, not an antiviral. The general NCVBDC dengue guidance gives 10 mg/kg per dose with intervals of at least six hours. For a 20 kg child this is 200 mg per dose, at most four doses in 24 hours under that conservative schedule (800 mg/day). The paediatric section describes a wider range, so check clinician advice, formulation and age; avoid exceeding the locally approved dose. Review all combination products containing paracetamol. Significant hepatic involvement requires medical review rather than automatic dosing. Avoid aspirin and other NSAIDs in dengue because of bleeding risk.",
      "fields": [
        "9.Generic name",
        "9.Drug class",
        "9.Indications",
        "9.Pediatric dosage",
        "9.Frequency",
        "9.Route of administration",
        "9.Maximum dose",
        "9.Contraindications",
        "9.Toxicity"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 7,
      "section": "pharmacology",
      "heading": "Crystalloid example and monitoring safeguards",
      "text": "For a moderately ill admitted child with poor oral intake and dehydration but not a severe shock scenario, NCVBDC 2023 paediatric section begins with 5–10 mL/kg of IV isotonic fluid during one hour, then reassesses vital signs and haematocrit. For 20 kg this corresponds to 100–200 mL during that assessment hour. It is not the shock protocol or a maintenance infusion to continue automatically. Reduce or stop infusion based on clinical recovery and careful fluid accounting. Isotonic saline or Ringer lactate are common options; consider cardiac/renal function and electrolytes, and involve critical care for refractory shock.",
      "fields": [
        "9.Pediatric dosage",
        "9.Route of administration",
        "9.Infusion rate",
        "9.Monitoring parameters",
        "11.Fluid management"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 8,
      "section": "dose_adjustments",
      "heading": "Infants, neonates and comorbidities",
      "text": "Infants may present with poor feeding, irritability, gastrointestinal symptoms or sepsis-like illness; the volume changes of dengue are particularly difficult in small children. Maternal febrile dengue around delivery is an important clue in an ill neonate. Obtain urgent neonatal assessment rather than applying older-child dosing. Heart disease, renal dysfunction, obesity and hepatic disease influence fluid calculation and drug safety. Consider coexisting malnutrition and reduced reserve. Use the institution's weight-selection method and closely monitor any child with comorbidities, especially when IV therapy is necessary.",
      "fields": [
        "10.Neonates",
        "10.Pediatric patients",
        "10.Renal impairment",
        "10.Hepatic impairment",
        "10.Cardiovascular disease",
        "10.Malnutrition"
      ],
      "sources": [
        "indiaDeng"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 9,
      "section": "management",
      "heading": "Hospital and PICU monitoring",
      "text": "Urgently refer warning signs or evidence of circulatory compromise; severe dengue requires hospital care and often PICU. Follow vitals, pulse pressure, capillary refill, mentation, oxygenation, urine output and serial haematocrit. NCVBDC advises very frequent initial observations (about every 30 minutes until stable), followed by longer intervals appropriate to status; unstable patients require closer monitoring. Record administered fluids and losses, including oral intake and transfusions, and adjust to phase. Respiratory distress, persistent shock, severe bleeding or impaired consciousness warrants urgent escalation.",
      "fields": [
        "11.Emergency recognition",
        "11.Admission criteria",
        "11.ICU admission criteria",
        "11.Referral criteria",
        "11.Monitoring frequency",
        "11.Deterioration criteria"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 10,
      "section": "complications",
      "heading": "Leakage, bleeding and iatrogenic overload",
      "text": "Major complications include hypovolaemic shock, bleeding, hepatic failure, acute kidney injury, myocarditis, neurological dysfunction and respiratory compromise. Prolonged poor perfusion contributes to multiorgan injury. Iatrogenic fluid overload can occur from excessive fluid, continuing acute rates into recovery or missing haemorrhage/myocardial dysfunction. Monitor for rising respiratory effort, oedema and abnormal heart findings. Diuretics during active leakage with intravascular depletion may worsen shock; do not use reflexively in a child with effusion. Evaluate refractory or atypical disease for concurrent infection or another complication.",
      "fields": [
        "12.Acute complications",
        "12.Systemic complications",
        "12.Life-threatening complications",
        "12.Iatrogenic complications",
        "12.Early recognition",
        "12.Prevention"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 11,
      "section": "prognosis",
      "heading": "Discharge and follow-up",
      "text": "Most uncomplicated dengue resolves with appropriate monitoring and support. Delayed shock recognition and severe organ dysfunction worsen prognosis. Discharge requires sustained clinical stability, adequate oral intake and urine output, improving laboratory trend and stable haematocrit without IV support. The ICMR workflow includes no fever for 48 hours with overall improvement and a rising platelet trend; do not substitute a platelet target alone for clinical recovery. Counsel caregivers on immediate re-evaluation for renewed bleeding, pain, vomiting, reduced urine, drowsiness or breathing difficulty, and follow-up as the treating team advises.",
      "fields": [
        "14.Prognosis",
        "14.Poor prognostic factors",
        "14.Patient education",
        "14.Return precautions",
        "11.Discharge criteria",
        "11.Follow-up instructions"
      ],
      "sources": [
        "icmrPed139",
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 12,
      "section": "follow_up",
      "heading": "Household and public-health prevention",
      "text": "Reduce mosquito breeding by draining, covering and regularly cleaning water containers and keeping waste areas free of standing water. Use age-appropriate repellents, screens, protective clothing and mosquito protection during illness to limit transmission. NCVBDC supports vector surveillance and community control. Dengue vaccine indications and national availability differ by product and jurisdiction; do not extrapolate a foreign vaccination schedule to Indian children. Check current approved eligibility, prior infection criteria where relevant and local recommendations. Encourage families to recognise danger signs early.",
      "fields": [
        "14.Primary prevention",
        "14.Patient education",
        "14.Vaccination",
        "16.PSM"
      ],
      "sources": [
        "indiaDeng",
        "dengWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 13,
      "section": "differential",
      "heading": "Original MCQ — fever falls but perfusion worsens",
      "text": "A child on illness day five is afebrile but restless with cool extremities, weak pulses and a narrowing pulse pressure. Platelets are falling and the haematocrit has risen. What is the most important consideration?\nA. Recovery because the fever resolved.\nB. Compensated shock from plasma leakage.\nC. Treat platelet count alone with prophylactic transfusion.\nD. Routine discharge.\nAnswer B. Defervescence may mark the leakage phase. Perfusion and haemodynamic reassessment are urgent even before hypotension develops.",
      "fields": [
        "15.Clinical case scenarios",
        "15.Practice MCQs",
        "15.Common examination traps"
      ],
      "sources": [
        "indiaDeng",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 13,
      "section": "investigations",
      "heading": "Revision and practical comparison",
      "text": "- Early diagnosis: NAAT/RT-PCR or NS1 with appropriate serology; later IgM supports recent infection.\n- Rising haematocrit with instability: consider continuing leakage.\n- Falling haematocrit with persistent shock: consider occult haemorrhage.\n- Falling haematocrit with better perfusion: may indicate recovery/fluid effect.\n- Avoid routine NSAIDs and prophylactic platelets without a separate indication.\n- A normal BP can coexist with compensated shock.\n- A recovering child needs less fluid as reabsorption occurs.",
      "fields": [
        "15.Rapid revision notes",
        "15.High-yield facts",
        "15.Flashcards",
        "15.Important exceptions"
      ],
      "sources": [
        "indiaDeng",
        "pdTest",
        "dengCDCcare",
        "pdPlatelet"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 14,
      "section": "references",
      "heading": "India and international sources — differences",
      "text": "ICMR 2019 provides a paediatric referral and resuscitation workflow; NCVBDC 2023 expands the Indian chapter on children. WHO 2025 and CDC 2026 emphasise phase-based fluid reassessment and avoiding routine prophylactic platelet transfusion. Distinguish current recommendations from older threshold-based transfusion algorithms. Exact neonatal dosing, full shock rate tables for individual comorbidities, vaccine approvals, licensed images and authenticated PYQs remain separate evidence-review tasks. Sources checked 18 December 2026.",
      "fields": [
        "18.Indian guidelines",
        "18.International guidelines",
        "18.Guideline comparison",
        "18.Last reviewed date",
        "18.Clinical limitations"
      ],
      "sources": [
        "icmrPed139",
        "indiaDeng",
        "pdPlatelet",
        "dengCDCcare"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    },
    {
      "group": 15,
      "section": "definition",
      "heading": "Integrate diseases, physiology and paediatric clinical care",
      "text": "Compare the general dengue chapter for serotypes and detailed evidence, malaria and other Indian fevers for differential diagnosis, paediatric AES for altered consciousness, diarrhoea for dehydration versus leakage, shock and malnutrition for special fluid decisions. Immunology and microbiology explain viral host interactions, physiology explains capillary permeability and haemodynamic compensation, pharmacology establishes antipyretic safety, and community medicine addresses vector control.",
      "fields": [
        "16.Microbiology",
        "16.Physiology",
        "16.Pharmacology",
        "16.Pediatrics",
        "16.PSM",
        "17.Related diseases",
        "17.Complications",
        "17.Relevant investigations"
      ],
      "sources": [
        "indiaDeng",
        "dengWHO"
      ],
      "verifiedOn": "2026-12-18",
      "reviewStatus": "source-reviewed"
    }
  ]
}
```
