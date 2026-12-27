'use strict'
// Reading outline, separate from the non-exclusive 310-field curriculum.
const readerSections8=['Definition and classification','Epidemiology','Etiology and risk factors','Pathophysiology','Disease progression','Clinical features and examination findings','Diagnostic criteria and investigations','Differential diagnosis','Severity assessment and clinical scores','Management and treatment','Emergency management and red flags','Complications','Prognosis and follow-up','Prevention and screening','Clinical guidelines and references','Exam practice (supplement)']
function readerSection8(m={},heading=''){
 const f=m.fields||[],h=heading.toLowerCase(),has=k=>f.some(x=>x.startsWith(k))
 if(has('15.Practice MCQs')||has('15.Clinical case scenarios')||has('15.Flashcards')||has('15.Rapid revision notes')||/\b(original mcq|practice question|original case|exam trap|exam pearl|flashcard)\b/.test(h))return 15
 if(Number.isInteger(m.outline)&&m.outline>=1&&m.outline<=15)return m.outline-1
 // Older chapter groups used a different framework. Never infer new authorship from them.
 if(m.section==='references'||/^(references|selected references|guidelines and references)/.test(h))return 14
 if(/\b(natural history|disease progression|clinical course|untreated course)\b/.test(h))return 4
 if(/\b(epidemiology|incidence|prevalence|disease burden)\b/.test(h))return 1
 if(/\b(etiology|aetiology|causes|risk factors|predisposing factors)\b/.test(h))return 2
 if(/\b(differential|mimics|diagnostic pitfalls)\b/.test(h)||m.section==='differential')return 7
 if(/\b(severity|clinical scores|risk stratification|scoring system)\b/.test(h))return 8
 if(/\b(emergency|red flags|resuscitation|acute stabilization|acute stabilisation)\b/.test(h)||has('11.'))return 10
 if(/\b(prevention|screening|vaccination|preventive measures)\b/.test(h))return 13
 if(/\b(prognosis|follow.up|surveillance|relapse)\b/.test(h)||['prognosis','follow_up'].includes(m.section))return 12
 if(m.section==='complications'||/^complications\b/.test(h))return 11
 if(m.section==='definition'||/^definition\b|^classification\b/.test(h))return 0
 if(m.section==='pathophysiology'||/pathophys|pathogen|mechanism|anatom|histolog|normal physiology|basic science|microbiol/.test(h))return 3
 if(m.section==='presentation'||/presentation|symptom|examin|clinical feature|signs/.test(h))return 5
 if(m.section==='investigations'||/diagnos|investigat|test|culture|ecg|imaging|criteria|confirm/.test(h))return 6
 if(['management','pharmacology','contraindications','dose_adjustments','interactions'].includes(m.section)||/treat|therap|manag|drug|dose|pharmacol|prescrib/.test(h))return 9
 return 0
}
module.exports={readerSections8,readerSection8}
