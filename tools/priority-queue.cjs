'use strict'
// One policy for the development queue and local bibliography screening.
const {audit: outlineAudit}=require('./outline-audit.cjs')
// Existing TASKS order first, followed by commonly encountered/high-yield topics.
// An emergency flag takes precedence over routine topics after that immediate list.
const immediate=[158,208,218]
const common=[101,214,97,127,159,613,213,0,1,6,3,4,5,139,142,144]
function prioritize(s,audited){
 const outlines=new Map(outlineAudit(s).entries.map(t=>[t.id,t]))
 const entries=audited.map(t=>{
  const o=outlines.get(t.id)
  return {...t,outline:o.explicit,passages:o.passages,missingOutline:o.missing,
   stage:o.explicit===15?'outline represented; further evidence/curriculum review pending':o.passages?'legacy chapter migration pending':'full chapter drafting pending'}
 })
 const rank=t=>[t.outline===15?1:0,immediate.includes(t.id)?immediate.indexOf(t.id):immediate.length,
  t.flags.includes('emergency')?0:1,common.includes(t.id)?common.indexOf(t.id):common.length,-t.priority,t.id]
 return entries.sort((a,b)=>{const x=rank(a),y=rank(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]-y[i];return 0})
}
module.exports={prioritize}
