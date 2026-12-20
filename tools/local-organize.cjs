'use strict'
// Local classification benchmark; only headings and group labels leave Node for loopback Ollama.
const fs=require('node:fs'),path=require('node:path'),{snapshot,root}=require('./catalog.cjs')
const models=['qwen2.5-coder:3b','qwen3:4b','qwen-agent:latest','qwen2.5-coder:7b','qwen-dev:latest']
const names=['Overview','Basic sciences','Clinical presentation','Clinical examination','Diagnosis and investigations','Treatment','Pharmacology','Special populations','Hospital and emergency care','Complications','Prognosis and follow-up','Prevention and community medicine','Examination','Evidence','Cross-linking']
const id=Number(process.argv[2]||139)
const t=snapshot().topics.find(x=>x.id===id)
if(!t?.chapter?.sectionMeta?.some(m=>Number.isInteger(m.group)))throw Error('Select an explicitly grouped chapter')
const samples=Array.from({length:15},(_,i)=>i+1).map(g=>{const j=t.chapter.sectionMeta.findIndex(m=>m.group===g);return j<0?null:{heading:t.chapter.rows[j][0],expected:g}}).filter(Boolean)
const chosen=process.argv.slice(3).length?process.argv.slice(3):models
if(chosen.some(m=>!models.includes(m)))throw Error('Unknown allowed local model')
async function api(endpoint,body,timeout=120000){
 const r=await fetch('http://127.0.0.1:11434'+endpoint,{method:body?'POST':'GET',...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(timeout)})
 if(!r.ok)throw Error('Ollama HTTP '+r.status)
 return r.json()
}
async function main(){
 const tags=await api('/api/tags',null,5000),available=new Set(tags.models.map(m=>m.name)),out=[]
 const groups=Object.fromEntries(names.map((x,i)=>[i+1,x]))
 const format={type:'object',properties:{groups:{type:'array',items:{type:'integer',minimum:1,maximum:15},minItems:samples.length,maxItems:samples.length}},required:['groups']}
 for(const model of chosen){
  const start=Date.now()
  try{
   if(!available.has(model))throw Error('not installed')
   const r=await api('/api/chat',{model,stream:false,think:false,format,keep_alive:0,options:{num_ctx:2048,num_predict:120,temperature:0},messages:[{role:'system',content:'This is a book indexing benchmark. Assign each existing heading to the closest numbered reading section. No medical statements or references. Return a single JSON object with an integer array groups in input order.'},{role:'user',content:JSON.stringify({sections:groups,headings:samples.map(x=>x.heading)})}]})
   const values=JSON.parse(r.message.content).groups
   if(!Array.isArray(values)||values.length!==samples.length||values.some(x=>!Number.isInteger(x)||x<1||x>15))throw Error('invalid format')
   out.push({model,status:'suggestions only',total:samples.length,matches:samples.filter((x,i)=>x.expected===values[i]).length,seconds:Math.round((Date.now()-start)/1000)})
  }catch(e){out.push({model,status:'failed',reason:e.message,seconds:Math.round((Date.now()-start)/1000)})}
  console.log(JSON.stringify(out.at(-1)))
 }
 fs.writeFileSync(path.join(root,'quality','local-worker-group-benchmark.json'),JSON.stringify({id,samples,results:out,limits:'Structural heading suggestions only; no clinical verification or auto-import.'},null,2))
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
