'use strict'
// Build resumable evidence-review inputs from public cached bibliography and catalog.
// No network, no clinical approval, no application or import changes.
const fs=require('node:fs'),path=require('node:path')
const {audit,dir,read,save,digest}=require('./audit-queue.cjs')
const {snapshot}=require('./catalog.cjs')
const {prioritize}=require('./priority-queue.cjs')
const {focusQueue}=require('./focus-100.cjs')
const {fields,inventory}=require('./framework.cjs')
const {loadClaims}=require('./check-evidence.cjs')
const keyOK=k=>/^[a-f0-9]{64}$/.test(k)
const expectedQuery=t=>'TITLE_ABS:"'+t.name.replace(/"/g,'')+'" AND (TITLE_ABS:guideline OR TITLE_ABS:review)'
function leads(t,jobs,readCache){
 const candidates=Object.entries(jobs).filter(([key,j])=>keyOK(key)&&j?.done&&j.id===t.id)
 candidates.sort(([a,x],[b,y])=>Number(b===t.version)-Number(a===t.version)||String(y.when).localeCompare(String(x.when)))
 let rejected=0
 for(const [version,j] of candidates){
  try{
   const bundle=readCache('literature-'+version+'.json')
   if(!bundle||digest(bundle)!==j.sourceDigest)throw Error('digest')
   const url=new URL(bundle.url)
   if(url.origin!=='https://www.ebi.ac.uk'||url.pathname!=='/europepmc/webservices/rest/search'||url.searchParams.get('query')!==expectedQuery(t)||bundle.url!==j.source)throw Error('query')
   const records=bundle.data.resultList.result.filter(x=>typeof x.title==='string'&&x.title.trim())
   const titles=records.map(x=>x.title.slice(0,240))
   if(!titles.length||digest(titles)!==digest(j.titles)||!Number.isInteger(j.selection?.index)||!titles[j.selection.index])throw Error('selection')
   return {status:version===t.version?'current-catalog discovery lead':'historical discovery lead; chapter changed',
    discoveryVersion:version,sourceDigest:j.sourceDigest,queryUrl:bundle.url,retrieved:bundle.when,
    rankSuggestion:{provider:j.selection.provider,model:j.selection.model||null,index:j.selection.index},
    records:records.map((r,index)=>({index,title:r.title,pmid:r.pmid||null,pmcid:r.pmcid||null,doi:r.doi||null,year:r.pubYear||null,journal:r.journalInfo?.journal?.title||null,
     evidenceStatus:'unverified lead; retrieve and inspect exact source'})),rejected}
  }catch{rejected++}
 }
 return {status:rejected?'cache rejected; source retrieval required':'no cached discovery lead',rejected,records:[]}
}
function buildPackets(s,queue,jobs,readCache,top=12,claims=[]){
 const ids=new Set(queue.slice(0,top).map(t=>t.id))
 for(const j of Object.values(jobs))if(j?.done)ids.add(j.id)
 const topics=new Map(s.topics.map(t=>[t.id,t]))
 return queue.filter(t=>ids.has(t.id)).map(t=>{
  const topic=topics.get(t.id),chapter=topic.chapter
  const linked=inventory(topic,[]).linked
  const sources=(keys)=>keys.map(k=>({key:k,reference:s.refs[k]||null}))
  const packet={id:t.id,name:t.name,reviewVersion:t.reviewVersion,discoveryVersion:t.version,priority:t.priority,
   status:'review input only; no evidence verification or clinician sign-off',
   catalogSource:topic.url,missingLegacySections:t.missing,overviewLegacySections:t.weak,
   missingChecklistFields:[...fields].filter(k=>!linked[k]),flags:t.flags,
   flaggedPassages:t.issues.map(issue=>({row:issue.j,heading:issue.h,statement:chapter.rows[issue.j][1],reasons:issue.reasons,references:sources(issue.refs||[]),review:'pending'})),
   regimens:s.rx.filter(r=>String(r[0]).split(/\s+/).includes(String(t.id))).map(r=>({name:r[1],class:r[2],regimen:r[3],cautions:r[4],monitoring:r[5],sourceKeys:r[6],review:'pending'})),
   emergency:s.emergency.filter(r=>r[0]===t.id).map(r=>({pathway:r,review:'pending'})),
   bibliography:leads(t,jobs,readCache),
   claimReviews:claims.filter(c=>c.topic===t.id),
   requiredReview:['Verify each decision against applicable current primary guidance and relevant product labels.',
    'Check jurisdiction, population, date, units, route, regimen, contraindications and conflicts.',
    'Record exact source location, checked claim and limitations. Screening or AI agreement does not verify evidence.',
    'Do not publish or replace existing medical content from this packet.'] }
  return packet
 })
}
function run(){
 fs.mkdirSync(dir,{recursive:true})
 const s=snapshot(),q=focusQueue(prioritize(s,audit(s))),jobs=read('screening.json',{}),packets=buildPackets(s,q,jobs,read,12,loadClaims(s))
 const index=[]
 for(const p of packets){
  const hash=digest(p),name='review-'+p.id+'-'+hash+'.json',target=path.join(dir,name)
  if(fs.existsSync(target)){
   if(digest(read(name))!==hash)throw Error('Existing packet integrity mismatch: '+name)
  }else save(name,p)
  index.push({id:p.id,name:p.name,reviewVersion:p.reviewVersion,packet:name,status:p.bibliography.status,flagged:p.flaggedPassages.length,missing:p.missingChecklistFields.length})
 }
 save('review-packets.json',index)
 console.log({packets:index.length,current:index.filter(x=>x.status==='current-catalog discovery lead').length,historical:index.filter(x=>x.status.startsWith('historical')).length,needsRetrieval:index.filter(x=>x.status!=='current-catalog discovery lead'&&!x.status.startsWith('historical')).length,publication:false})
}
module.exports={leads,buildPackets}
if(require.main===module)run()