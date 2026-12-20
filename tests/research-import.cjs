'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto'),{root,snapshot}=require('../tools/catalog.cjs')
const app=snapshot(),t=app.topics.find(x=>x.id===3),d=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-research-test-')),f=path.join(d,'test.json'),script=path.join(root,'tools','import-research.cjs')
const hash=()=>['index.html','standalone.html'].map(n=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,n))).digest('hex'))
const before=hash(),valid={mode:'append',id:3,title:t.chapter.title,related:[],refs:{},rows:[{section:'definition',heading:'Synthetic structural test only',text:'Synthetic nonclinical test row, never import.',sources:[t.chapter.rows[0][2][0]],verifiedOn:'2026-12-20',reviewStatus:'draft',fields:['1.Definition'],group:1}]}
function run(record,expect,args=[]){fs.writeFileSync(f,JSON.stringify(record));let result=cp.spawnSync(process.execPath,[script,f,...args],{cwd:root,encoding:'utf8'});if(expect)assert.equal(result.status,0,result.stderr);else assert.notEqual(result.status,0,result.stdout)}
try{
 run(valid,true)
 run({...valid,mode:'new'},false)
 run({...valid,id:-1},false)
 run({...valid,rows:[{...valid.rows[0],heading:t.chapter.rows[0][0]}]},false)
 run({...valid,rows:[{...valid.rows[0],sources:['not-an-existing-source']}]},false)
 run({...valid,rows:[{...valid.rows[0],group:16}]},false)
 run({...valid,rows:[{...valid.rows[0],reviewStatus:'clinician-reviewed'}]},false)
 run(valid,false,[f])
 assert.deepEqual(hash(),before)
 console.log('PASS: dry-run, protected existing chapters, unknown IDs/citations, duplicate headings/topic IDs, reading groups and review claims; renderers unchanged')
}finally{fs.unlinkSync(f);fs.rmdirSync(d)}
