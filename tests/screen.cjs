'use strict'
const assert=require('node:assert/strict')
const {rank,parse,choose}=require('../tools/screen.cjs')
const titles=['A','B'],write=()=>{},env=process.env
delete env.ATLAS_FREE_ONLY
delete env.ATLAS_CLAUDE_FREE
env.ANTHROPIC_API_KEY='test-only-placeholder-123456'
delete env.ATLAS_ENABLE_8B
env.GEMINI_API_KEY='test-only-placeholder-123456'
env.GROQ_API_KEY='test-only-placeholder-123456'
;(async()=>{
 const calls=[]
 const send=async(url,o)=>{
  calls.push(url)
  assert.equal(o.redirect,'error')
  assert(!url.includes('test-only-placeholder-123456'))
  if(url.includes('127.0.0.1'))return Response.json({response:'{"index":5}'})
  if(url.includes('googleapis')){
   assert.equal(o.headers['x-goog-api-key'],'test-only-placeholder-123456')
   return new Response('',{status:429,headers:{'retry-after':'1600'}})
  }
  assert.equal(o.headers.Authorization,'Bearer test-only-placeholder-123456')
  return Response.json({choices:[{message:{content:'{"index":1}'}}]})
 }
 assert.throws(()=>parse('{"index":-1}',2))
 assert.equal((await rank('demo',titles,{},write,send,0)).index,0)
 assert.equal(calls.length,0)
 env.ATLAS_FREE_ONLY='YES'
 env.GROQ_API_KEY='x'
 await assert.rejects(choose('groq','demo',titles,{},write,send),/incomplete/)
 env.GROQ_API_KEY='test-only-placeholder-123456'
 await assert.rejects(choose('groq','demo',titles,{},write,async()=>{throw Error('sensitive',{cause:{code:'ENOTFOUND'}})}),/network ENOTFOUND/)
 const ledger={}
 const a=await rank('demo',titles,ledger,write,send,4e9)
 assert.equal(ledger.gemini.lastError,'HTTP 429 rate or quota limit')
 await assert.rejects(choose('gemini','demo',titles,ledger,write,send),/cooldown after HTTP 429/)
 assert.equal(a.provider,'groq')
 assert.equal(calls.length,3)
 assert(ledger.gemini.until>Date.now()+1500000)
 assert(!JSON.stringify(ledger).includes('test-only-placeholder-123456'))
 ledger.groq.calls=6
 assert.equal((await rank('demo',titles,ledger,write,send,0)).index,0)
 assert.equal(calls.length,3)
 assert.equal(await choose('gemini','demo',titles,{},write,async()=>Response.json({candidates:[{content:{parts:[{text:'{"index":1}'}]}}]})),1)
 await assert.rejects(choose('anthropic','demo',titles,{},write,send),/disabled/)
 env.ATLAS_CLAUDE_FREE='YES'
 const result=await rank('demo',titles,ledger,write,async(url,o)=>{
  assert.equal(url,'https://api.anthropic.com/v1/messages')
  assert.equal(o.headers['x-api-key'],'test-only-placeholder-123456')
  assert.equal(o.headers['anthropic-version'],'2023-06-01')
  return Response.json({content:[{type:'text',text:'{"index":1}'}],usage:{input_tokens:12,output_tokens:4}})
 },0)
 assert.equal(result.provider,'anthropic')
 assert.equal(ledger.anthropic.tokens,16)
 assert.equal(ledger.anthropic.inputTokensReported,12)
 assert.equal(ledger.anthropic.outputTokensReported,4)
 assert(ledger.anthropic.requestPayloadBytes>0)
 assert(ledger.anthropic.responsePayloadBytes>0)
 assert.equal(ledger.anthropic.monetaryCost,null)
 const local=await rank('demo',titles,{},write,async()=>Response.json({response:'{"index":1}'}),4e9)
 assert.equal(local.provider,'local')
 // Exercise the CLI with a temporary cache, even with cloud flags enabled.
 const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
 const {execFileSync}=require('node:child_process')
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-offline-'))
 const worker=path.resolve(__dirname,'../tools/screen.cjs')
 const preload=path.join(root,'fixture.cjs')
 fs.writeFileSync(preload,`
 const a=require(${JSON.stringify(require.resolve('../tools/audit-queue.cjs'))})
 a.dir=__dirname
 a.audit=()=>[{id:0,version:'bad',flags:[],priority:0},{id:1,version:'good',name:'synthetic',flags:[],priority:0},{id:2,version:'archived',name:'synthetic archived',flags:[],priority:0}]
 require(${JSON.stringify(require.resolve('../tools/catalog.cjs'))}).snapshot=()=>({topics:[{id:0,name:'bad'},{id:1,name:'synthetic'},{id:2,name:'synthetic archived'}]})
 require('node:os').freemem=()=>4e9
 const bundle={data:{resultList:{result:[{title:'A'},{title:'B'}]}}}
 const job={done:true,selection:{provider:'Europe PMC default order'},titles:['A','B'],sourceDigest:a.digest(bundle)}
 const jobs={bad:{...job,sourceDigest:'mismatch'},good:job,archived:{...job}}
 a.read=(key,d)=>key==='screening.json'?jobs:key.startsWith('literature-')?bundle:d
 a.save=(key,value)=>{if(key==='screening.json')console.log(JSON.stringify(value))}
 global.fetch=async url=>{
  if(!url.startsWith('http://127.0.0.1:11434/'))throw Error('unexpected network')
  return Response.json({response:'{"index":1}'})
 }
 `)
 const output=execFileSync(process.execPath,['-r',preload,worker,'--check','--rerank-local'],{encoding:'utf8'})
 const resultJobs=JSON.parse(output.split('\n')[0])
 assert.equal(resultJobs.bad.selection.provider,'Europe PMC default order')
 assert.equal(resultJobs.good.selection.provider,'local')
 assert.equal(resultJobs.good.selection.index,1)
 assert.equal(resultJobs.archived.selection.provider,'Europe PMC default order')
 assert.match(output,/changed: 1, invalid: 1/)
 console.log('PASS simulated local-first routing, free-only gate, response parsing, rate limit, daily cap and fallback')
})().catch(e=>{console.error(e);process.exitCode=1})
