'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{execFileSync}=require('node:child_process')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-queue-'))
const root=path.resolve(__dirname,'..')
for(const name of ['tools','quality','index.html','DISEASE_SCHEMA.md']){
 const src=path.join(root,name)
 if(fs.statSync(src).isDirectory()){
  fs.mkdirSync(path.join(temp,name))
  for(const f of fs.readdirSync(src))if(name==='tools'?f.endsWith('.cjs'):['schema.json','pilot.json'].includes(f))fs.copyFileSync(path.join(src,f),path.join(temp,name,f))
 }else fs.copyFileSync(src,path.join(temp,name))
}
const dir=path.join(temp,'research-import/inbox/audit')
const run=()=>execFileSync(process.execPath,['tools/audit-queue.cjs','--pilot'],{cwd:temp})
const state=()=>JSON.parse(fs.readFileSync(path.join(dir,'state.json')))
run()
const before=state()
assert.deepEqual(Object.values(before).map(x=>x.id).sort(),[0,3])
assert(Object.values(before).every(x=>x.structural==='passed'&&!x.published))
run()
assert.deepEqual(state(),before)
const key=Object.keys(before)[0]
const partial={...before,[key]:{id:before[key].id,status:'started',attempts:1}}
fs.writeFileSync(path.join(dir,'state.json'),JSON.stringify(partial))
run()
assert.equal(state()[key].attempts,2)
assert.equal(state()[key].candidate,before[key].candidate)
assert.equal(fs.readdirSync(dir).filter(x=>x.startsWith('candidate-')).length,2)
assert(fs.readFileSync(path.join(temp,'index.html')).equals(fs.readFileSync(path.join(root,'index.html'))))
console.log('PASS isolated pilot restart, deduplication and catalog preservation')

const {audit}=require('../tools/audit-queue.cjs')
const s=require('../tools/catalog.cjs').snapshot()
const queue=audit(s)
for(const t of queue){
 const count=s.rx.filter(r=>String(r[0]).split(' ').includes(String(t.id))).length
 assert.equal(t.regimenCount,count)
 assert.equal(t.flags.includes('regimen'),count>0)
}
const shared=s.rx.find(r=>r[0].includes(' '))
shared[1]+=' (synthetic test)'
const updated=new Map(audit(s).map(t=>[t.id,t]))
for(const t of queue){
 const next=updated.get(t.id)
 assert.equal(next.version,t.version)
 assert.equal(next.reviewVersion!==t.reviewVersion,shared[0].split(' ').includes(String(t.id)))
}
console.log('PASS regimen coverage, shared review invalidation and stable literature keys')

// The same public bibliography query is reusable even when original chapter text changes.
// Exercise the copied module and temporary cache only, with a simulated public API.
;(async()=>{
 const a=require(path.join(temp,'tools/audit-queue.cjs'))
 let requests=0
 const originalFetch=global.fetch
 global.fetch=async url=>{requests++;return Response.json({resultList:{result:[{title:'Synthetic guideline lead',pubYear:'2025'}]}})}
 try{
  const base={id:159,name:'Synthetic topic',version:'old-version'}
  const first=await a.collect(base),again=await a.collect({...base,version:'new-version'})
  assert.equal(requests,1)
  assert.deepEqual(again,first)
  assert.equal(again.verification,'discovery only')
  assert.equal(again.when,first.when)
  assert(fs.existsSync(path.join(dir,'literature-new-version.json')))
  const usage=fs.readFileSync(path.join(dir,'discovery-usage.jsonl'),'utf8').trim().split('\n').map(JSON.parse)
  assert.equal(usage[0].apiRequests,1);assert(usage[0].responsePayloadBytes>0)
  assert.equal(usage[1].cacheHit,true);assert.equal(usage[1].apiRequests,0)
  console.log('PASS exact public bibliography query reused across changed chapter versions')
 }finally{global.fetch=originalFetch;fs.rmSync(temp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1})
