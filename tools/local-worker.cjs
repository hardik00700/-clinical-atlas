'use strict'
// Optional topic-heading classifier. No records, clinical prose, or autonomous edits.
const fs=require('node:fs'),path=require('node:path'),{root,snapshot}=require('./catalog.cjs'),schema=require('../quality/schema.json')
const base='http://127.0.0.1:11434'
const allowed=['qwen-dev:latest','qwen3:4b']
async function main(){
 const model=process.argv[2]||allowed[0]
 if(!allowed.includes(model))throw Error('Choose qwen-dev:latest or qwen3:4b')
 const request=async(endpoint,body,ms)=>{let r=await fetch(base+endpoint,{method:body?'POST':'GET',...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(ms)});if(!r.ok)throw Error('Ollama HTTP '+r.status);return r.json()}
 const tags=await request('/api/tags',null,5000)
 if(!tags.models.some(m=>m.name===model))throw Error('Local model unavailable '+model)
 const show=await request('/api/show',{model},10000)
 const topic=snapshot().topics.find(t=>t.id===Number(process.argv[3]||95)&&t.chapter)
 if(!topic)throw Error('Select an expanded topic ID')
 const keys=schema.sections.map(x=>x.id).concat('other'),headings=topic.chapter.rows.map(r=>r[0])
 const format={type:'object',properties:{sections:{type:'array',items:{type:'string',enum:keys},minItems:headings.length,maxItems:headings.length}},required:['sections']}
 const result=await request('/api/chat',{model,stream:false,think:false,format,keep_alive:0,options:{num_ctx:model.startsWith('qwen-dev')?8192:2048,num_predict:180,temperature:0},messages:[{role:'system',content:'Classify existing headings by the allowed section identifiers. This is metadata only. Return one identifier per heading in order as JSON. Do not generate medical content or citations.'},{role:'user',content:JSON.stringify({headings,allowed:keys})}]},150000)
 const sections=JSON.parse(result.message.content).sections
 if(!Array.isArray(sections)||sections.length!==headings.length||!sections.every(s=>keys.includes(s)))throw Error('Rejected invalid classification')
 const output={model,modelParameters:show.parameters||null,topic:topic.id,status:'unreviewed suggestions only',rows:headings.map((h,i)=>({heading:h,section:sections[i]}))}
 fs.writeFileSync(path.join(root,'quality','local-worker-'+model.replace(/[^a-z0-9]/gi,'-')+'.json'),JSON.stringify(output,null,2))
 console.log(JSON.stringify({model,topic:topic.id,rows:sections.length,status:'validated format; suggestions only'}))
}
main().catch(e=>{console.error(e.message);process.exitCode=1})