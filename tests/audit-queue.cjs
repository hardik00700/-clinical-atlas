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
