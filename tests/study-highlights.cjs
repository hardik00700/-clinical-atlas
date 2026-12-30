'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {root,snapshot}=require('../tools/catalog.cjs'),{readerSection8}=require('../tools/outline.cjs'),{studyFocusSelection8}=require('../tools/study-highlights.js')
const long='Earlier presentation varies across people and therefore careful assessment and a relevant examination are essential. Do not give oral glucose to a patient unable to swallow safely. Document the circumstances, associated findings and treatment response to guide follow-up and avoid incorrect assumptions.'
const b=[long];const selected=studyFocusSelection8(b);assert(selected.length);assert(selected.some(x=>b[x.block].slice(x.start,x.end).startsWith('Do not give oral glucose')),'Negation and qualifier remain together')
assert.deepEqual(studyFocusSelection8(['What is the diagnosis?']),[]);assert.deepEqual(studyFocusSelection8(['Hello.']),[])
const s=snapshot();let chapters=0,marked=0
for(const t of s.topics.filter(t=>t.chapter)){
 let n=0
 for(const [i,r] of t.chapter.rows.entries()){
  const m=t.chapter.sectionMeta?.[i]||{};if(readerSection8(m,r[0])>=14||m.reviewStatus==='draft')continue
  const blocks=r[1].split('\n').filter(Boolean),ranges=studyFocusSelection8(blocks)
  assert.deepEqual(ranges,studyFocusSelection8(blocks))
  assert(ranges.length<=2)
  for(const x of ranges){
   assert(x.start>=0&&x.end<=blocks[x.block].length&&x.end>x.start)
   const exact=blocks[x.block].slice(x.start,x.end);assert.equal(exact,exact.trim())
   assert.equal(blocks[x.block].slice(0,x.start)+exact+blocks[x.block].slice(x.end),blocks[x.block])
   assert(!exact.endsWith('?'));n++
  }
 }
 assert(n>0,t.name+' lacks study emphasis');chapters++;marked+=n
}
for(const f of ['index.html','standalone.html']){
 const h=fs.readFileSync(path.join(root,f),'utf8');assert(h.includes('function studyFocusSelection8(blocks)'));assert.equal((h.match(/markStudyFocus8\(content\)/g)||[]).length,1)
 assert(h.includes("r.section<14&&r.m.reviewStatus!=='draft'"));assert(h.includes('Study highlights'));assert(h.includes('Diagrams and images'))
}
console.log('PASS study emphasis in '+chapters+' expanded chapters; '+marked+' selected contextual sentences; no source-text rewriting or questions highlighted')
