'use strict'
// Deterministic, resumable SECTION preparation. Never generates or publishes clinical prose.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{performance}=require('node:perf_hooks')
const {root,snapshot}=require('./catalog.cjs')
const {dir,digest,read}=require('./audit-queue.cjs')
const {readerSections8,readerSection8}=require('./outline.cjs')
const {assess,policy}=require('./content-depth.cjs')
const {groups}=require('./framework.cjs')
const {loadClaims}=require('./check-evidence.cjs')
const {leads}=require('./review-packets.cjs')
const {assertClinicalEnabled}=require('./product-queue.cjs')
const benchmarkIds=[96,100,127,135,158,208,215,218,613,631,645,1043,1305,1309,101]
const benchmarkOrigin='7921bd053d973ad1b05fa36bc8b972d494642008'
const targets=[[1],[1],[1],[2],[1,3],[3,4],[5],[6],[7],[8,9,10,13],[11],[12],[14],[14],[18]]
const store=path.join(dir,'sections-v1')
const highRisk=new Set([7,9,10,11])
const overviewSection={1:0,3:0,4:3,6:0,7:1,8:1,9:1,10:2,11:2,13:2,14:2}
const bytes=x=>Buffer.byteLength(JSON.stringify(x),'utf8')
const sha=x=>digest(x)
function atomic(file,value){
 fs.mkdirSync(path.dirname(file),{recursive:true})
 const tmp=file+'.'+process.pid+'.'+crypto.randomBytes(4).toString('hex')+'.tmp'
 fs.writeFileSync(tmp,JSON.stringify(value,null,2)+'\n',{flag:'wx'});fs.renameSync(tmp,file)
}
function json(file,fallback=null){return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):fallback}
function evidenceIndex(s,claims){
 // Reuse CURRENT ledger locators/notes only. These are limited checks, not full guideline verification.
 const records=new Map(),titles=new Map()
 for(const ref of Object.values(s.refs))if(Array.isArray(ref)&&typeof ref[1]==='string'){
  if(!titles.has(ref[1]))titles.set(ref[1],[])
  if(!titles.get(ref[1]).includes(ref[0]))titles.get(ref[1]).push(ref[0])
 }
 for(const c of claims.filter(x=>x.identityStatus?.startsWith('current'))){
  for(const src of c.sources){
   const key=sha([src.url,src.locator])
   const item=records.get(key)||{url:src.url,locator:src.locator,access:src.access,sourceTitles:titles.get(src.url)||[],publicationDate:null,version:null,doi:null,pmid:null,retrievedOn:null,verificationStatus:'limited source check; not independently verified',notes:[]}
   item.notes.push({topic:c.topic,heading:c.heading,scope:c.scope,finding:c.finding,checkedOn:c.checkedOn,rowDigest:c.rowDigest,verification:'limited source check; independent review pending'})
   records.set(key,item)
  }
 }
 return records
}
function sectionsFor(t,queueEntry,includeAll=false){
 if(includeAll)return Array.from({length:15},(_,i)=>i+1)
 const missing=queueEntry.missingOutline.map(x=>typeof x==='string'?readerSections8.indexOf(x)+1:x)
 const result=[...new Set([...missing,...queueEntry.depthGaps])]
 if(result.some(n=>!Number.isInteger(n)||n<1||n>15))throw Error('Invalid queue outline')
 return result.sort((a,b)=>a-b)
}
function packet(s,t,outline,claims=[],bibliography={status:'no cached discovery lead',records:[]}){
 if(!Number.isInteger(outline)||outline<1||outline>15)throw Error('Invalid outline')
 const topic=s.topics.find(x=>x.id===t.id)
 if(!topic)throw Error('Unknown topic')
 const rows=(topic.chapter?.rows||[]).flatMap(([heading,text,sourceKeys],i)=>{
  const m=topic.chapter.sectionMeta?.[i]||{}
  return readerSection8(m,heading)===outline-1?[{heading,text,sourceKeys,metadata:m}]:[]
 })
 const keys=[...new Set(rows.flatMap(r=>r.sourceKeys||[]))]
 const sourceRefs=Object.fromEntries(keys.map(k=>[k,s.refs[k]||null]))
 const rowHeadings=new Set(rows.map(r=>r.heading))
 const currentChecks=claims.filter(c=>c.topic===topic.id&&rowHeadings.has(c.heading)&&c.identityStatus?.startsWith('current'))
 const applicable=targets[outline-1].flatMap(g=>groups[g-1].items.map(x=>x.key))
 const mapped=new Set(rows.flatMap(r=>r.metadata.reviewStatus==='draft'?[]:r.metadata.fields||[]))
 const d=assess(topic)
 return {schemaVersion:1,topic:{id:topic.id,name:topic.name,catalogSource:topic.url},outline,heading:readerSections8[outline-1],
  depth:{sourceLinkedWords:d.sectionWords[outline-1],minimumTriageWords:policy.minimumSectionWords,missingExplicitOutline:!rows.some(r=>r.metadata.outline===outline),
   deficitWords:Math.max(0,policy.minimumSectionWords-d.sectionWords[outline-1])},
  existingRows:rows,references:sourceRefs,currentLimitedChecks:currentChecks,
  catalogOverview:!rows.length&&Object.hasOwn(overviewSection,outline)&&topic.summary?.[overviewSection[outline]]?{text:topic.summary[overviewSection[outline]],status:'existing catalog overview; verify independently and preserve'}:null,
  existingRegimens:[10,11].includes(outline)?s.rx.filter(r=>String(r[0]).split(/\s+/).includes(String(topic.id))).map(r=>({record:r,status:'existing regimen; verify before reuse'})):[],
  existingEmergencyPathways:outline===11?s.emergency.filter(r=>r[0]===topic.id).map(r=>({record:r,status:'existing pathway; not an approved protocol'})):[],
  bibliography:{status:bibliography.status,records:bibliography.records.map(({title,pmid,pmcid,doi,year,evidenceStatus})=>({title,pmid,pmcid,doi,year,evidenceStatus}))},
  curriculum:{existing:[...mapped].sort(),questionsToAssess:applicable.filter(k=>!mapped.has(k)),notice:'Assess applicability; mapping is not completeness.'},
  route:highRisk.has(outline)?'independent primary-source verification; escalate high-risk medical review':'deterministic preparation; primary-source verification before drafting',
  status:'review input only; no evidence verification or clinician sign-off',publication:false,
  instructions:['Preserve prior passages; append only useful topic-specific teaching.','Verify exact current primary-source locations, applicability and claims. Bibliography and prior checks are leads, not proof for new claims.','Do not assume clinical completeness from length or tags. Flag unresolved or genuinely inapplicable items.','Local models may extract/classify/organize only; no autonomous medical authoring, approval, or import.']}
}
function persistPacket(base,p){
 const hash=sha(p),file=path.join(base,'packets',hash+'.json')
 if(fs.existsSync(file)){if(sha(json(file))!==hash)throw Error('Section packet integrity mismatch');return {hash,hit:true,bytes:bytes(p)}}
 atomic(file,p);return {hash,hit:false,bytes:bytes(p)}
}
function prepareTopic(s,t,entry,options={}){
 const base=options.base||store,claims=options.claims||[],bibliography=options.bibliography||{status:'no cached discovery lead',records:[]}
 const sectionIds=sectionsFor(t,entry,options.all)
 const start=performance.now(),result={topic:t.id,name:t.name,reviewVersion:entry.reviewVersion,sections:[],cacheHits:0,newPackets:0,packetBytes:0,publication:false}
 for(const outline of sectionIds){
  const p=packet(s,t,outline,claims,bibliography),item=persistPacket(base,p)
  result.sections.push({outline,heading:p.heading,hash:item.hash,route:p.route,status:'awaiting evidence review'})
  result.cacheHits+=Number(item.hit);result.newPackets+=Number(!item.hit);result.packetBytes+=item.bytes
 }
 result.elapsedMs=Math.round(performance.now()-start)
 atomic(path.join(base,'manifests',String(t.id)+'.json'),{topic:result.topic,reviewVersion:result.reviewVersion,sections:result.sections,publication:false})
 return result
}
function writeEvidenceIndex(base,index){
 let hits=0,created=0
 for(const [key,item] of index){
  const file=path.join(base,'evidence',key+'.json')
  if(fs.existsSync(file)&&sha(json(file))===sha(item)){hits++;continue}
  atomic(file,item);created++
 }
 atomic(path.join(base,'evidence','index.json'),{currentKeys:[...index.keys()].sort(),verification:'limited source checks only; absent metadata unknown'})
 return {entries:index.size,hits,created,verification:'limited source checks only'}
}
function benchmark(s,ids=benchmarkIds,claims=loadClaims(s),visuals=require('../quality/clinical-visuals.json')){
 return {schemaVersion:1,referenceOrigin:benchmarkOrigin,benchmarkIds,notes:['14 substantive-candidates at reference Git checkpoint, plus owner-requested adult hypertension benchmark.','Measures structural proxies only; clinical depth, source accuracy, safety, appropriateness and usability require independent review. No clinical approval.'],
  examples:ids.map(id=>{
   const t=s.topics.find(x=>x.id===id);if(!t)throw Error('Unknown benchmark ID '+id)
   const d=assess(t),rows=t.chapter?.rows||[],meta=t.chapter?.sectionMeta||[],currentChecks=claims.filter(c=>c.topic===id&&c.identityStatus?.startsWith('current'))
   const keys=new Set(rows.flatMap(r=>r[2]||[])),fields=new Set(meta.filter(m=>m.reviewStatus!=='draft').flatMap(m=>m.fields||[]))
   return {id,name:t.name,stage:d.stage,explicitHeadings:d.outline,sectionWords:d.sectionWords,depthGaps:d.depthGaps,narrativeWords:d.narrativeWords,passages:d.passages,uniqueSourceKeys:keys.size,mappedFields:fields.size,limitedCurrentClaimChecks:currentChecks.length,visuals:visuals.filter(v=>v.topic===id).length,originalExamQuestionRows:d.examQuestions,highRiskSections:[7,9,10,11].map(n=>({outline:n,words:d.sectionWords[n-1],checks:currentChecks.filter(c=>rows.some((r,i)=>r[0]===c.heading&&readerSection8(meta[i],r[0])===n-1)).length})),independentClinicianApproval:false}
  })}
}
function appendUsage(base,metrics){
 fs.mkdirSync(base,{recursive:true})
 fs.appendFileSync(path.join(base,'usage.jsonl'),JSON.stringify({at:new Date().toISOString(),task:'deterministic section preparation',model:null,inputTokens:null,outputTokens:null,apiRequests:0,networkBytes:0,monetaryCost:0,premiumEscalations:0,...metrics})+'\n')
}
function checkLock(base){
 const file=path.join(base,'prepare.lock');let info
 try{info=json(file)}catch{return {state:'unknown',file}}
 if(!info)return {state:'idle',file}
 if(!Number.isInteger(info.pid)||info.pid<1)return {state:'unknown',file}
 try{process.kill(info.pid,0);return {state:'running',pid:info.pid,file}}catch(e){return {state:e.code==='ESRCH'?'stale':'unknown',pid:info.pid,file}}
}
function withLock(base,fn){
 fs.mkdirSync(base,{recursive:true})
 const lock=checkLock(base)
 if(lock.state!=='idle')throw Error('Section worker lock '+lock.state+'; check status, never remove a live lock')
 const token=crypto.randomUUID()
 fs.writeFileSync(lock.file,JSON.stringify({pid:process.pid,token,started:new Date().toISOString()}),{flag:'wx'})
 try{return fn()}finally{if(json(lock.file)?.token===token)fs.unlinkSync(lock.file)}
}
function prepareRun({s,queue,id,all=false,limit=1,base=store,claims=loadClaims(s),jobs=read('screening.json',{}),readCache=read}){
 assertClinicalEnabled()
 if(!Number.isInteger(limit)||limit<1||limit>12)throw Error('Limit must be 1–12')
 return withLock(base,()=>{
  const start=performance.now(),index=writeEvidenceIndex(base,evidenceIndex(s,claims)),report=[]
  const picks=id===undefined?queue.filter(t=>t.depthStage!=='substantive-candidate'):queue.filter(t=>t.id===id)
  if(id!==undefined&&!picks.length)throw Error('Unknown topic ID')
  const stop=path.join(base,'stop-requested')
  for(const entry of picks){
   if(report.length>=limit||fs.existsSync(stop))break
   const t=s.topics.find(x=>x.id===entry.id),manifest=json(path.join(base,'manifests',String(entry.id)+'.json'))
   const needed=sectionsFor(t,entry,all)
   // On automatic resume, independently verify cached packet hashes; explicit topic runs refresh evidence.
   const b=leads(entry,jobs,readCache)
   if(id===undefined&&manifest?.reviewVersion===entry.reviewVersion&&manifest.sections.length===needed.length&&needed.every(n=>manifest.sections.some(p=>p.outline===n&&typeof p.hash==='string'&&/^[a-f0-9]{64}$/.test(p.hash)&&sha(json(path.join(base,'packets',p.hash+'.json')))===p.hash))){
    // Refresh only if bibliography or the section's exact evidence identity changed.
    if(needed.every(n=>manifest.sections.some(p=>p.outline===n&&p.hash===sha(packet(s,t,n,claims,b)))))continue
   }
   report.push(prepareTopic(s,t,entry,{base,all,claims,bibliography:b}))
  }
  const result={topics:report.length,report,evidenceIndex:index,stopped:fs.existsSync(stop),elapsedMs:Math.round(performance.now()-start),publication:false}
  appendUsage(base,{topics:result.topics,packets:report.reduce((n,r)=>n+r.sections.length,0),cacheHits:report.reduce((n,r)=>n+r.cacheHits,0),newPackets:report.reduce((n,r)=>n+r.newPackets,0),packetBytes:report.reduce((n,r)=>n+r.packetBytes,0),evidenceCacheHits:index.hits,elapsedMs:result.elapsedMs})
  return result
 })
}
function status(base=store){const lock=checkLock(base);return {state:lock.state,pid:lock.pid||null,stopRequested:fs.existsSync(path.join(base,'stop-requested')),preparedTopics:fs.existsSync(path.join(base,'manifests'))?fs.readdirSync(path.join(base,'manifests')).filter(x=>/^\d+\.json$/.test(x)).length:0,publication:false}}
function control(cmd,base=store){
 fs.mkdirSync(base,{recursive:true});const file=path.join(base,'stop-requested')
 if(cmd==='stop')fs.writeFileSync(file,'stop after current topic\n')
 else if(cmd==='resume'){if(checkLock(base).state!=='idle')throw Error('Worker lock is not idle');fs.rmSync(file,{force:true})}
 else if(cmd==='recover'){const lock=checkLock(base);if(lock.state!=='stale')throw Error('Only a known stale local PID may be recovered');fs.unlinkSync(lock.file)}
 else if(cmd!=='status')throw Error('Unknown worker control')
 return status(base)
}
module.exports={benchmarkIds,benchmark,packet,prepareTopic,prepareRun,sectionsFor,evidenceIndex,checkLock,control,status,store,bytes}
