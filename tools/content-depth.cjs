'use strict'
// Deterministic depth triage only: length and structure are not evidence or clinical approval.
const {snapshot}=require('./catalog.cjs'),{readerSection8}=require('./outline.cjs')
const policy={minimumNarrativeWords:1800,minimumSectionWords:120,minimumSubstantivePassages:15,passageWords:40}
const words=x=>String(x||'').trim().split(/\s+/).filter(Boolean).length
function assess(t){
 const rows=t.chapter?.rows||[],meta=t.chapter?.sectionMeta||[],outline=new Set(),represented=new Set()
 const sectionWords=Array(15).fill(0),draftSections=new Set()
 let narrativeWords=0,substantivePassages=0,examQuestions=0
 for(const [i,row] of rows.entries()){
  const m=meta[i]||{},section=readerSection8(m,row[0]),n=words(row[1])
  if(section===15){if(m.fields?.includes('15.Practice MCQs')&&/answer\s*[: ]\s*[A-D]/i.test(row[1]))examQuestions++;continue}
  if(Number.isInteger(m.outline)&&m.outline>=1&&m.outline<=15)outline.add(m.outline)
  if(n>=policy.passageWords&&row[2]?.length)represented.add(section+1)
  narrativeWords+=n
  if(row[2]?.length&&m.reviewStatus!=='draft')sectionWords[section]+=n
  else draftSections.add(section+1)
  if(n>=policy.passageWords&&row[2]?.length)substantivePassages++
 }
 const depthGaps=sectionWords.flatMap((n,i)=>n<policy.minimumSectionWords?[i+1]:[])
 const stage=!rows.length?'brief':outline.size<15?'outline-gap':narrativeWords<policy.minimumNarrativeWords||substantivePassages<policy.minimumSubstantivePassages||represented.size<15||depthGaps.length?'depth-review':'substantive-candidate'
 return {id:t.id,name:t.name,stage,passages:rows.length,narrativeWords,substantivePassages,outline: outline.size,sectionWords,depthGaps,draftSections:[...draftSections].sort((a,b)=>a-b),shortOrMissingSections:Array.from({length:15},(_,i)=>i+1).filter(i=>!represented.has(i)),examQuestions}
}
function depthAudit(s=snapshot()){
 const entries=s.topics.map(assess)
 const counts=Object.fromEntries(['brief','outline-gap','depth-review','substantive-candidate'].map(stage=>[stage,entries.filter(t=>t.stage===stage).length]))
 return {policy,notice:'Heuristic triage only. 120 source-linked non-draft narrative words per section is a minimum depth proxy for about 10–12 readable lines, not a quality guarantee; aim for more when clinically appropriate. No evidence of clinical accuracy, clinical completeness, exam adequacy or clinician approval. Review topic-specific applicability and content independently.',counts,entries}
}
module.exports={policy,assess,depthAudit}
if(require.main===module){const result=depthAudit(),id=process.argv[2];console.log(JSON.stringify(id==='--all'?result:id?result.entries.find(t=>t.id===Number(id)):{policy:result.policy,notice:result.notice,counts:result.counts},null,2))}
