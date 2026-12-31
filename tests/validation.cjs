'use strict'
const assert=require('node:assert/strict'),path=require('node:path'),{snapshot,root}=require('../tools/catalog.cjs'),{validate}=require('../tools/validate.cjs')
const s=snapshot(),t=snapshot(path.join(root,'standalone.html'))
assert.deepEqual(s,t,'Both builds must expose identical medical content')
const r=validate(s);assert.equal(r.errors.length,0)
assert.equal(r.summary.topics,565);assert(r.summary.expanded>=88)
assert.equal(r.coverage.find(t=>t.id===0).missing.length,0,'Structured metadata should cover each field')
for(const id of [0,1]){const t=s.topics.find(t=>t.id===id),d=require('../tools/content-depth.cjs').assess(t);assert(t.chapter.rows.length>=(id===0?26:28));assert.equal(d.outline,15);assert.equal(d.depthGaps.length,0);assert(d.examQuestions>=10)}
assert.equal(r.coverage.find(t=>t.id===1).missing.length,0)
const ef=require('../content/enteric-fever.json')
assert.deepEqual(s.topics.find(x=>x.id===3).chapter.rows,ef.rows.map(x=>[x.heading,x.text,x.sources]))
assert.equal(r.coverage.find(x=>x.id===3).missing.length,0)
for(const name of ['dengue','malaria','enteric-fever','scrub-typhus','leptospirosis','chikungunya']){
 const record=require('../content/'+name+'.json'),t=s.topics.find(x=>x.id===record.id)
 assert.deepEqual(t.chapter.rows,record.rows.map(x=>[x.heading,x.text,x.sources]))
 assert.deepEqual(t.chapter.sectionMeta.map(x=>x.fields),record.rows.map(x=>x.fields))
 assert.equal(r.coverage.find(x=>x.id===t.id).missing.length,0)
}
assert.equal(r.summary.focusedReviews,26)
assert(r.summary.allReadingSections>=50);assert(r.summary.explicitFullOutlines>=14)
// Check every explicit 15-section JSON monograph, including future additions.
const fs=require('node:fs'),groupedRecords=fs.readdirSync(path.join(root,'content')).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(root,'content',n),'utf8'))).filter(x=>x.rows?.some(r=>r.group!==undefined))
assert.equal(groupedRecords.length,r.summary.allReadingSections)
assert.equal(r.summary.explicitFullOutlines,groupedRecords.filter(x=>new Set(x.rows.filter(y=>require('../tools/outline.cjs').readerSection8(y,y.heading)<15&&y.outline!==undefined).map(y=>y.outline)).size===15).length)
const pph=groupedRecords.find(x=>x.id===135);assert.equal(pph.rows.filter(x=>x.fields.includes('15.Practice MCQs')).length,10);assert.equal(new Set(pph.rows.filter(x=>x.group!==13).map(x=>x.outline)).size,15)
for(const record of groupedRecords){
 const entry=s.topics.find(x=>x.id===record.id)
 assert(entry?.chapter)
 assert.deepEqual(entry.chapter.rows,record.rows.map(x=>[x.heading,x.text,x.sources]))
 assert.deepEqual(entry.chapter.sectionMeta,record.rows.map(({section,verifiedOn,reviewStatus,fields,group,outline})=>({section,verifiedOn,reviewStatus,fields,group,...(outline===undefined?{}:{outline})})))
 assert.deepEqual([...new Set(record.rows.map(x=>x.group))].sort((a,b)=>a-b),Array.from({length:15},(_,j)=>j+1))
 // Preserve the initial 208/218 draft content and require expanded substantive clinical chapters.
 if([208,218].includes(record.id)){
  assert(record.rows.length>=36);assert.equal(new Set(record.rows.filter(r=>r.outline!==undefined).map(r=>r.outline)).size,15);assert(record.rows.some(r=>r.reviewStatus==='draft'));assert.equal(require('../tools/content-depth.cjs').assess(entry).stage,'substantive-candidate');
 }else assert(record.rows.length>=24)
 assert.equal(new Set(record.rows.map(x=>x.heading)).size,record.rows.length)
 assert(Object.values(record.refs).some(ref=>ref[1]===entry.url))
 for(const [key,ref] of Object.entries(record.refs))assert.deepEqual(s.refs[key],ref)
}
for(let id=116;id<=119;id++){
 const entry=s.topics.find(x=>x.id===id), record=require('../content/renal-'+id+'.json')
 assert.deepEqual(entry.chapter.rows,record.rows.map(x=>[x.heading,x.text,x.sources]))
 assert(record.rows.length>=8)
 assert.equal(record.refs['icmrRenal'+id][1],entry.url)
}
for(let id=105;id<=111;id++){
 const entry=s.topics.find(x=>x.id===id), record=require('../content/ent-'+id+'.json')
 assert.deepEqual(entry.chapter.rows,record.rows.map(x=>[x.heading,x.text,x.sources]))
 assert(record.rows.length>=8)
 assert(record.rows.some(x=>x.fields.includes('15.Clinical case scenarios')))
 assert.equal(record.refs['icmrENT'+id][1],entry.url)
}
const tb=require('../content/tuberculosis.json')
for(const id of [6,...tb.related.filter(i=>i>=172&&i<=193)]){
 const record=id===6?tb:require('../content/tb-'+id+'.json')
 const entry=s.topics.find(x=>x.id===id)
 assert.deepEqual(entry.chapter.rows,record.rows.map(x=>[x.heading,x.text,x.sources]))
 assert.deepEqual(entry.chapter.sectionMeta.map(x=>x.fields),record.rows.map(x=>x.fields))
 assert.equal(r.coverage.find(x=>x.id===id).missing.length===0,id===6)
 for(const [key,ref] of Object.entries(record.refs))assert.deepEqual(s.refs[key],ref)
}
assert.equal(r.summary.curriculumItems,310)
assert(r.coverage.every(t=>Object.keys(t.curriculum.linked).length+t.curriculum.unmapped===310))
for(let [problem,mutate] of [
 ['Invalid structured section metadata',v=>v.topics.find(x=>x.id===122).chapter.sectionMeta[0].group=16],
 ['Invalid curriculum mapping',v=>v.topics.find(x=>x.id===5).chapter.sectionMeta[0].fields=['99.fake']],
 ['Duplicate ID',v=>v.topics.push(v.topics[0])],
 ['Duplicate normalized title',v=>v.topics[1].name=v.topics[0].name],
 ['Broken topic link',v=>v.topics[0].related.push(-1)],
 ['Invalid HTTPS reference',v=>v.topics[0].url='bad'],
 ['Unknown citation',v=>v.topics.find(x=>x.chapter).chapter.rows[0][2].push('nonexistent')],
 ['Missing content',v=>v.topics[0].summary[0]='']
]){const v=structuredClone(s);mutate(v);assert(validate(v).errors.some(e=>e.problem===problem),problem)}
console.log('PASS: same catalog, '+r.summary.expanded+' chapters, '+groupedRecords.length+' explicitly grouped records; link/ID/title/missing content/citation negative controls')


// Check the rendered graph, not just existence of target IDs.
const byId=new Map(s.topics.map(t=>[t.id,t]))
for(const item of s.topics){
 assert(!item.related.includes(item.id),'Self-link '+item.id)
 for(const id of item.related) assert(byId.get(id).incoming.includes(item.id),'Missing backlink '+item.id+' to '+id)
 for(const id of item.incoming) assert(byId.get(id).related.includes(item.id),'Stale backlink '+id+' to '+item.id)
 for(const id of item.chapter?.related||[]) assert(item.related.includes(id),'Hidden chapter link '+id)
 if(!item.related.length&&!item.incoming.length) assert(s.topics.some(t=>t.subject===item.subject&&t.id!==item.id),'No subject neighbour '+item.id)
}
for(const [id,name,kind,body,url] of s.meds)assert(new URL(url).protocol==='https:',name)
for(const row of s.emergency)assert(new URL(s.sourceCards[row.at(-1)]).protocol==='https:',row[1])
for(const record of groupedRecords)for(const row of record.rows){
 assert(row.fields?.length && row.sources?.length && row.group>=1 && row.group<=15,record.title+' / '+row.heading)
}
for(const id of [131,133,134,630,631,633,632,628,629]){
 const record=require('../content/ob-'+id+'.json')
 assert(record.rows.filter(r=>r.fields.includes('15.Practice MCQs')&&r.text.includes('Answer ')).length>=2)
 assert(record.rows.every(r=>r.sources.every(k=>Object.hasOwn(record.refs,k))))
}
console.log('PASS: reciprocal navigation, explicit medicine and emergency sources, grouped passage mappings and gynaecology questions')



