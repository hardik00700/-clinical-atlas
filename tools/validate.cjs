'use strict'
const fs=require('node:fs'),path=require('node:path'),{snapshot,root}=require('./catalog.cjs')
const schema=require('../quality/schema.json')
const {inventory,fields}=require('./framework.cjs')
const {readerSection8}=require('./outline.cjs')
const match={
 definition:/definition|boundary|classif|phenotype|staging|chronicity|recognize a change/i,
 presentation:/presentation|history|examination|bedside|first contact|recognition|recognize|clinical features/i,
 pathophysiology:/mechanism|pathophysiol|why |physiological/i,
 investigations:/diagnos|assess|test|tracing|rhythm|confirm|investigat|c-peptide|ecg|screen/i,
 differential:/differential|mimic|alternative|distinguish|attribute every|challenge/i,
 management:/treatment|management|reperfusion|regimen|control|priorit|resuscit|therapy|stabil|replacement|pacing/i,
 complications:/complication|consequence/i,
 prognosis:/prognosis|natural history|recovery|progression/i,
 follow_up:/follow-up|surveillance|discharge|prevention|reassessment|monitor/i
}
function validate(s){
 let errors=[],warnings=[],ids=new Set(),names=new Map(),refs=0
 const checkUrl=(u,where)=>{refs++;try{let p=new URL(u);if(p.protocol!=='https:'||p.username||p.password)throw Error()}catch{errors.push({where,problem:'Invalid HTTPS reference'})}}
 const checkText=(t,where)=>{if(typeof t!=='string'||!t.trim()||/^(undefined|null|todo|tbd|n\/a)$/i.test(t.trim()))errors.push({where,problem:'Missing content'})}
 for(let t of s.topics){
  if(ids.has(t.id))errors.push({where:t.id,problem:'Duplicate ID'})
  ids.add(t.id)
  let key=t.name.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
  if(names.has(key))errors.push({where:t.id,problem:'Duplicate normalized title',other:names.get(key)})
  names.set(key,t.id)
 }
 const link=(id,where)=>{if(!ids.has(id))errors.push({where,problem:'Broken topic link',target:id})}
 for(let [k,[name,url]] of Object.entries(s.refs)){checkText(name,'ref '+k);checkUrl(url,'ref '+k)}
 for(let [k,url] of Object.entries(s.sourceCards))checkUrl(url,'source '+k)
 let coverage=[]
 for(let t of s.topics){
  const k=t.id,rows=t.chapter?.rows||[],cards=s.rx.filter(r=>r[0].split(' ').includes(String(k)))
  ;[t.name,t.subject,...t.summary].forEach((x,j)=>checkText(x,k+': overview '+j))
  checkUrl(t.url,k);if(!t.date)warnings.push({where:k,problem:'Primary reference date missing'})
  for(let g of [...(s.evidence[k]||[]).map(x=>x.slice(1)),...(s.extra[k]?[s.extra[k]]:[])]){checkText(g[0],k);checkUrl(g[1],k)}
  for(let id of [...t.related,...t.incoming,...(t.chapter?.related||[])])link(id,k)
  if(t.chapter){
   checkText(t.chapter.title,k+': title')
   if(t.chapter.sectionMeta){ const m=t.chapter.sectionMeta;if(m.length!==rows.length||m.some(x=>(x.outline!==undefined&&(!Number.isInteger(x.outline)||x.outline<1||x.outline>15))||(x.group!==undefined&&(!Number.isInteger(x.group)||x.group<1||x.group>15))||!schema.sections.some(s=>s.id===x.section)||!/^\d{4}-\d{2}-\d{2}$/.test(x.verifiedOn)||!['draft','source-reviewed','clinician-reviewed'].includes(x.reviewStatus)))errors.push({where:k,problem:'Invalid structured section metadata'}) }; if(rows.length===0)errors.push({where:k,problem:'Chapter has no rows'})
   for(let [h,p,keys] of rows){checkText(h,k);checkText(p,k);if(!Array.isArray(keys)||!keys.length)errors.push({where:k,problem:'Unreferenced chapter row',heading:h});else for(let x of keys)if(!s.refs[x])errors.push({where:k,problem:'Unknown citation',key:x})}
  }
  const sections={}
  for(let {id} of schema.sections){
   const candidates=match[id]?rows.filter(r=>match[id].test(r[0])).map(r=>r[0]):[]; if(t.chapter?.sectionMeta)for(let j=0;j<rows.length;j++)if(t.chapter.sectionMeta[j]?.section===id&&!candidates.includes(rows[j][0]))candidates.push(rows[j][0])
   const overview=['presentation','pathophysiology','investigations','management','references'].includes(id)
   const cardField=['pharmacology','contraindications','dose_adjustments','interactions'].includes(id)
   if(cardField&&cards.length){
    for(let r of cards)if(id!=='dose_adjustments'||/renal|hepatic|clearance|egfr|dose reduction|adjust|creatinine|liver|pregnan/i.test(r.slice(3,6).join(' ')))candidates.push(r[1])
   }
   if(id==='references'&&rows.length)candidates.push('Chapter row citation keys')
   sections[id]={status:candidates.length?'candidate':overview?'overview':'missing',candidates}
  }
  if(s.altSources[k])warnings.push({where:k,problem:'Legacy alternative source; confirm original PDF and scope'})
  const readingGroups=[...new Set((t.chapter?.sectionMeta||[]).map(m=>m.group).filter(Boolean))].sort((a,b)=>a-b)
  const meta=t.chapter?.sectionMeta||[]
  const outlineGroups=[...new Set(meta.map((m,i)=>Number.isInteger(m.outline)&&m.outline>=1&&m.outline<=15&&readerSection8(m,rows[i]?.[0])===m.outline-1?m.outline:null).filter(Boolean))].sort((a,b)=>a-b)
  const reviewStages={draft:meta.filter(m=>m.reviewStatus==='draft').length,recordedSourceReview:meta.filter(m=>m.reviewStatus==='source-reviewed').length,legacyOrUnclassified:rows.length-meta.filter(m=>['draft','source-reviewed'].includes(m.reviewStatus)).length,independentClinicianApproval:false}
  coverage.push({readingGroups,outlineGroups,reviewStages,curriculum:inventory(t,errors),id:k,name:t.name,expanded:!!t.chapter,sections,missing:Object.keys(sections).filter(x=>sections[x].status==='missing'),reviewStatus:'not signed off'})
 }
 for(let r of s.rx){for(let id of r[0].split(' ').map(Number))link(id,r[1]);for(let i=1;i<=5;i++)checkText(r[i],r[1]);for(let k of r[6].split(' '))if(!s.sourceCards[k])errors.push({where:r[1],problem:'Unknown medicine source',key:k})}
 for(let [id,name,kind,body,url] of s.meds){link(id,name);checkText(body,name);if(url)checkUrl(url,name);else warnings.push({where:name,problem:'Medicine uses topic-level fallback reference'})}
 for(let x of s.labs)link(x[3],x[0])
 for(let x of s.emergency){link(x[0],x[1]);if(!x[6])warnings.push({where:x[1],problem:'Emergency pathway relies on topic-level citations'});for(let k of x[6].split(' ').filter(Boolean))if(!s.sourceCards[k])errors.push({where:x[1],problem:'Unknown emergency source',key:k})}
 for(let [alias,id] of s.aliases)link(id,alias)
 return {nextTask:'Complete the 15-part monograph plan in DISEASE_SCHEMA.md. See TASKS.md',structuredIds:s.topics.filter(t=>t.chapter?.sectionMeta).map(t=>t.id),summary:{explicitFullOutlines:coverage.filter(t=>t.outlineGroups.length===15).length,allReadingSections:coverage.filter(t=>t.readingGroups.length===15).length,focusedReviews:s.topics.filter(t=>t.chapter?.rows.some(r=>r[2]?.includes('icmrTB'+t.id)||r[2]?.includes('icmrENT'+t.id)||r[2]?.includes('icmrRenal'+t.id))).length,curriculumItems:fields.size,linkedItems:coverage.reduce((n,t)=>n+Object.keys(t.curriculum.linked).length,0),topics:s.topics.length,expanded:coverage.filter(x=>x.expanded).length,short:coverage.filter(x=>!x.expanded).length,clinicianSignedOff:0,medicineRegimens:s.rx.length,medicineNotes:s.meds.length,labs:s.labs.length,emergency:s.emergency.length,referenceSyntaxChecks:refs,errors:errors.length,warnings:warnings.length,missingSections:coverage.reduce((n,x)=>n+x.missing.length,0)},errors,warnings,coverage,limits:'Static validation only: zero errors means structural checks passed; recordedSourceReview is row metadata, not independent evidence or clinician approval. Consult quality/claim-review.json for limited identity-checked claims. Candidate tags are heuristic review queues. Does not verify URL reachability, evidence accuracy, currentness, or clinical safety. No patient data read.'}
}
module.exports={validate}
if(require.main===module){let r=validate(snapshot(process.argv[2]));fs.writeFileSync(path.join(root,'PROGRESS.json'),JSON.stringify(r,null,2)+'\n');console.log(r.summary);console.log(r.errors.slice(0,12));process.exitCode=r.errors.length?1:0}


