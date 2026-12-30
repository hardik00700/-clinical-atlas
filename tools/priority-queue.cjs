'use strict'
// One policy for the development queue and local bibliography screening.
const {audit: outlineAudit}=require('./outline-audit.cjs')
const {depthAudit}=require('./content-depth.cjs')
// Existing TASKS order first, followed by commonly encountered/high-yield topics.
// An emergency flag takes precedence over routine topics after that immediate list.
const fs=require('node:fs'),path=require('node:path')
const priorities=[...fs.readFileSync(path.join(__dirname,'../TASKS.md'),'utf8').matchAll(/^- (\d+)(?:\s|$)/gm)].map(m=>Number(m[1]))
const immediate=priorities.slice(0,3),common=priorities.slice(3)
if(new Set(priorities).size!==priorities.length)throw Error('Duplicate topic in TASKS priority list')
function prioritize(s,audited){
 const outlines=new Map(outlineAudit(s).entries.map(t=>[t.id,t]))
 const depths=new Map(depthAudit(s).entries.map(t=>[t.id,t]))
 const entries=audited.map(t=>{
  const o=outlines.get(t.id),d=depths.get(t.id)
  return {...t,outline:o.explicit,passages:o.passages,missingOutline:o.missing,depthStage:d.stage,depthGaps:d.depthGaps,sectionWords:d.sectionWords,
   stage:o.explicit===15?(d.stage==='depth-review'?'heading depth expansion pending':'substantive candidate; evidence/curriculum review pending'):o.passages?'legacy chapter migration pending':'full chapter drafting pending'}
 })
 const rank=t=>[t.depthStage==='substantive-candidate'?1:0,immediate.includes(t.id)?immediate.indexOf(t.id):immediate.length,
  t.flags.includes('emergency')?0:1,common.includes(t.id)?common.indexOf(t.id):common.length,-t.priority,t.id]
 return entries.sort((a,b)=>{const x=rank(a),y=rank(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]-y[i];return 0})
}
module.exports={prioritize}
