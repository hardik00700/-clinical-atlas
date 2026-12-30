'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {snapshot,root}=require('./catalog.cjs'),{validate}=require('./validate.cjs')
const pilots=require('../quality/pilot.json')
const digest=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex')
const dir=path.join(root,'research-import','inbox','audit')
const file=n=>path.join(dir,n)
const read=(n,d)=>fs.existsSync(file(n))?JSON.parse(fs.readFileSync(file(n))):d
function save(n,x){
 const tmp=file(n+'.'+process.pid+'.tmp')
 fs.writeFileSync(tmp,JSON.stringify(x,null,2)+'\n')
 fs.renameSync(tmp,file(n))
}
function audit(s){
 const v=validate(s)
 if(v.errors.length)throw Error(JSON.stringify(v.errors.slice(0,3)))
 const er=new Set(s.emergency.map(r=>r[0])),rx=new Map()
 for(const row of s.rx){
  for(const id of new Set(String(row[0]).trim().split(/\s+/).map(Number))){
   if(!rx.has(id))rx.set(id,[])
   rx.get(id).push(row)
  }
 }
 const index=new Map(s.topics.map(t=>[t.id,t]))
 return v.coverage.map(t=>{
  const a=index.get(t.id),missing=Object.keys(t.sections).filter(k=>t.sections[k].status==='missing')
  const weak=Object.keys(t.sections).filter(k=>t.sections[k].status==='overview')
  const flags=[]
  if(er.has(t.id))flags.push('emergency')
  if(rx.has(t.id))flags.push('regimen')
  const seen=new Set(),issues=[]
  for(const [j,[h,p,refs]] of (a.chapter?.rows||[]).entries()){
   const key=p.toLowerCase().replace(/\s+/g,' ').trim()
   const reasons=[]
   if(seen.has(key))reasons.push('duplicate')
   seen.add(key)
   if(!refs?.length)reasons.push('no citation')
   if(/\d\s*(?:mg|mcg|µg|ml|units?|mmol|g\/kg)\b|contraindicat|pregnan|paediatric|pediatric|resuscitat/i.test(p))reasons.push('priority clinical check')
   if(reasons.length)issues.push({j,h,reasons,refs})
  }
  return {id:t.id,name:t.name,missing,weak,flags,issues,unmapped:t.curriculum.unmapped,
   priority:100*Number(er.has(t.id))+40*Number(rx.has(t.id))+Math.min(25,issues.length)+missing.length,
   regimenCount:rx.get(t.id)?.length||0,
   reviewVersion:digest([a,rx.get(t.id)||[],s.emergency.filter(r=>r[0]===t.id)]),
   // Keep the original discovery key stable for cached bibliographies.
   version:digest([a,s.rx.filter(r=>r[0]===t.id),s.emergency.filter(r=>r[0]===t.id)]),clinical:'medical review pending'}
 }).sort((a,b)=>b.priority-a.priority||a.id-b.id)
}
async function request(url,options={},measurement=null){
 const started=Date.now()
 if(measurement)measurement.apiRequests++
 try{
  const r=await fetch(url,{...options,redirect:'error',signal:AbortSignal.timeout(20000)})
  if(!r.ok)throw Error('HTTP '+r.status)
  if(!measurement)return r.json()
  const raw=await r.text()
  measurement.responsePayloadBytes+=Buffer.byteLength(raw)
  return JSON.parse(raw)
 }finally{if(measurement)measurement.requestElapsedMs+=Date.now()-started}
}
function literatureKeys(t){
 const q=encodeURIComponent('TITLE_ABS:"'+t.name.replace(/"/g,'')+'" AND (TITLE_ABS:guideline OR TITLE_ABS:review)')
 const url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=core&pageSize=4&query='+q
 return {key:'literature-'+t.version+'.json',url,queryKey:'literature-query-'+digest(url)+'.json'}
}
function cachedLiterature(t){
 const {key,url,queryKey}=literatureKeys(t)
 const valid=x=>x?.url===url&&typeof x.when==='string'&&x.data?.resultList?.result?.length
 return [read(key),read(queryKey)].find(valid)||null
}
async function collect(t){
 fs.mkdirSync(dir,{recursive:true})
 const {key,url,queryKey}=literatureKeys(t),measurement={at:new Date().toISOString(),task:'Europe PMC bibliography discovery',topic:t.id,apiRequests:0,responsePayloadBytes:0,requestElapsedMs:0,cacheHit:false,monetaryCost:0}
 try{
  // Bibliographic searches depend on exact query, not changes to educational chapter content.
  const cached=cachedLiterature(t)
  if(cached){measurement.cacheHit=true;if(digest(read(queryKey,null))!==digest(cached))save(queryKey,cached);if(digest(read(key,null))!==digest(cached))save(key,cached);return cached}
  let data
  for(let n=0;n<3;n++){
   try{data=await request(url,{},measurement);break}
   catch(e){if(n===2||/HTTP 4(?!29)/.test(e.message))throw e
    await new Promise(r=>setTimeout(r,1500*2**n))}
  }
  if(!data.resultList?.result?.length)throw Error('No literature leads')
  const result={url,when:new Date().toISOString(),data,verification:'discovery only'}
  save(queryKey,result);save(key,result);return result
 }catch(e){measurement.failure=true;throw e}
 finally{fs.appendFileSync(file('discovery-usage.jsonl'),JSON.stringify(measurement)+'\n')}
}
function stage(t,a,p){
 const k='pilot'+p.id
 const record={mode:'append',id:a.id,title:a.chapter.title,related:[],
 refs:{[k]:[p.source+' ('+p.version+')',p.url]},rows:[{section:p.section,group:p.group,heading:p.heading,text:p.text,
 sources:[k],fields:[],reviewStatus:'source-reviewed',verifiedOn:p.checked}]}
 const name='candidate-'+digest(record)+'.json'
 if(!read(name))save(name,record)
 if(digest(read(name))!==digest(record))throw Error('Candidate changed')
 require('node:child_process').execFileSync(process.execPath,[path.join(__dirname,'import-research.cjs'),file(name)],{stdio:'pipe'})
 return {candidate:name,claim:p,structural:'passed',published:false}
}
// Extractive recall only. A model may select a sentence index, never write a claim.
async function recall(p){
 const sentences=p.text.match(/[^.!?]+[.!?]+/g).map(x=>x.trim())
 const key='recall-'+digest(p)+'.json'
 if(read(key))return read(key)
 const attempts=[]
 for(const model of ['qwen2.5-coder:3b','qwen2.5-coder:7b','qwen-dev:latest']){
  const start=Date.now()
  try{
   const result=await request('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,stream:false,keep_alive:0,options:{temperature:0,num_predict:18,num_ctx:1024},
    format:{type:'object',properties:{index:{type:'integer',minimum:0,maximum:sentences.length-1}},required:['index']},
    prompt:'Which sentence helps answer this question? Return its zero-based index. '+p.question+' '+JSON.stringify(sentences)})})
   const {index}=JSON.parse(result.response)
   if(!Number.isInteger(index)||!sentences[index])throw Error('Bad index')
   attempts.push({model,ms:Date.now()-start})
   const out={attempts,index,question:p.question,context:p.text,source:p.url,status:'unreviewed suggestion'}
   save(key,out)
   return out
  }catch(e){attempts.push({model,ms:Date.now()-start,error:e.message})}
 }
 const out={attempts,question:p.question,context:p.text,source:p.url,status:'full passage fallback'}
 save(key,out)
 return out
}
async function run(args){
 fs.mkdirSync(dir,{recursive:true})
 const s=snapshot(),queue=audit(s)
 save('queue.json',queue)
 console.log({topics:queue.length,missing:queue.reduce((n,t)=>n+t.missing.length,0),flaggedRows:queue.reduce((n,t)=>n+t.issues.length,0),first:queue.slice(0,4).map(t=>t.name)})
 const state=read('state.json',{})
 const pilot=args.includes('--pilot'),online=args.includes('--discover')
 if(args.includes('--recall'))for(const p of pilots){
  const result=await recall(p)
  console.log(p.id,result.status,result.attempts)
 }
 if(!pilot&&!online)return
 let budget=pilot?2:3
 for(const t of queue){
  const p=pilots.find(x=>x.id===t.id)
  if(pilot&&!p)continue
  const key=(pilot?'pilot-'+digest(p):'search')+'-'+t.version
  const prev=state[key]
  if(prev?.done&&(!pilot||fs.existsSync(file(prev.candidate)))&&(pilot||fs.existsSync(file('literature-'+t.version+'.json'))))continue
  if(!prev?.done&&(prev?.attempts>=3||prev?.retryAfter>Date.now()))continue
  if(!budget--)break
  const item=state[key]={id:t.id,attempts:(prev?.attempts||0)+1,status:'started'}
  save('state.json',state)
  try{
   if(pilot)Object.assign(item,stage(t,s.topics.find(a=>a.id===t.id),p))
   else item.retrieved=(await collect(t)).when
   item.done=true
   item.status=pilot?'medical review pending':'literature screening pending'
  }catch(e){item.error=e.message.slice(0,220);item.retryAfter=Date.now()+300000;item.status='failed';process.exitCode=1}
  save('state.json',state)
  console.log(t.id,item.status,item.error||'')
 }
}
module.exports={audit,collect,cachedLiterature,dir,read,save,digest}
if(require.main===module)run(process.argv.slice(2)).catch(e=>{console.error(e);process.exitCode=1})
