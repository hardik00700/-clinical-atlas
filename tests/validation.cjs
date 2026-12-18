'use strict'
const assert=require('node:assert/strict'),path=require('node:path'),{snapshot,root}=require('../tools/catalog.cjs'),{validate}=require('../tools/validate.cjs')
const s=snapshot(),t=snapshot(path.join(root,'standalone.html'))
assert.deepEqual(s,t,'Both builds must expose identical medical content')
const r=validate(s);assert.equal(r.errors.length,0)
assert.equal(r.summary.topics,565);assert.equal(r.summary.expanded,21)
assert.equal(r.coverage.find(t=>t.id===0).missing.length,0,'Structured metadata should cover each field')
assert.equal(s.topics.find(t=>t.id===0).chapter.rows.length,14)
assert.equal(r.coverage.find(t=>t.id===1).missing.length,0)
const ef=require('../content/enteric-fever.json')
assert.deepEqual(s.topics.find(x=>x.id===3).chapter.rows,ef.rows.map(x=>[x.heading,x.text,x.sources]))
assert.equal(r.coverage.find(x=>x.id===3).missing.length,0)
for(let [problem,mutate] of [
 ['Duplicate ID',v=>v.topics.push(v.topics[0])],
 ['Duplicate normalized title',v=>v.topics[1].name=v.topics[0].name],
 ['Broken topic link',v=>v.topics[0].related.push(-1)],
 ['Invalid HTTPS reference',v=>v.topics[0].url='bad'],
 ['Unknown citation',v=>v.topics.find(x=>x.chapter).chapter.rows[0][2].push('nonexistent')],
 ['Missing content',v=>v.topics[0].summary[0]='']
]){const v=structuredClone(s);mutate(v);assert(validate(v).errors.some(e=>e.problem===problem),problem)}
console.log('PASS: same catalog, 21 chapters, link/ID/title/missing content/citation negative controls')

