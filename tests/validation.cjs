'use strict'
const assert=require('node:assert/strict'),path=require('node:path'),{snapshot,root}=require('../tools/catalog.cjs'),{validate}=require('../tools/validate.cjs')
const s=snapshot(),t=snapshot(path.join(root,'standalone.html'))
assert.deepEqual(s,t,'Both builds must expose identical medical content')
const r=validate(s);assert.equal(r.errors.length,0)
assert.equal(r.summary.topics,565);assert.equal(r.summary.expanded,51)
assert.equal(r.coverage.find(t=>t.id===0).missing.length,0,'Structured metadata should cover each field')
assert.equal(s.topics.find(t=>t.id===0).chapter.rows.length,14)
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
 ['Invalid curriculum mapping',v=>v.topics.find(x=>x.id===5).chapter.sectionMeta[0].fields=['99.fake']],
 ['Duplicate ID',v=>v.topics.push(v.topics[0])],
 ['Duplicate normalized title',v=>v.topics[1].name=v.topics[0].name],
 ['Broken topic link',v=>v.topics[0].related.push(-1)],
 ['Invalid HTTPS reference',v=>v.topics[0].url='bad'],
 ['Unknown citation',v=>v.topics.find(x=>x.chapter).chapter.rows[0][2].push('nonexistent')],
 ['Missing content',v=>v.topics[0].summary[0]='']
]){const v=structuredClone(s);mutate(v);assert(validate(v).errors.some(e=>e.problem===problem),problem)}
console.log('PASS: same catalog, 51 chapters, link/ID/title/missing content/citation negative controls')

