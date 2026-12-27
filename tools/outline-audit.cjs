'use strict'
const {snapshot}=require('./catalog.cjs'),{readerSections8,readerSection8}=require('./outline.cjs')
function audit(s=snapshot()){
 const entries=s.topics.map(t=>{
  const rows=t.chapter?.rows||[],meta=t.chapter?.sectionMeta||[]
  const represented=new Set(rows.map((r,i)=>readerSection8(meta[i],r[0])).filter(n=>n<15));
  const authored=new Set(meta.map(m=>m.outline).filter(n=>Number.isInteger(n)&&n>=1&&n<=15).filter(n=>represented.has(n-1)))
  return {id:t.id,name:t.name,passages:rows.length,explicit:authored.size,represented:represented.size,missing:readerSections8.slice(0,15).filter((_,i)=>!authored.has(i+1))}
 })
 return {topics:entries.length,explicit15:entries.filter(e=>e.explicit===15).length,legacyExpanded:entries.filter(e=>e.passages&&e.explicit<15).length,brief:entries.filter(e=>!e.passages).length,entries,limits:'Explicit outline measures structure only, not clinical quality, complete curriculum fields, or independent clinical approval.'}
}
if(require.main===module){const {entries,...summary}=audit();console.log(JSON.stringify(process.argv.includes('--all')?{...summary,entries}:summary,null,2))}
module.exports={audit}
