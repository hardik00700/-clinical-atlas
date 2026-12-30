'use strict'
const assert=require('node:assert/strict'),{assess,depthAudit}=require('../tools/content-depth.cjs'),{snapshot}=require('../tools/catalog.cjs')
const text=Array(100).fill('word').join(' ')
const chapter={rows:Array.from({length:15},(_,i)=>['Heading '+i,text,['ref']]),sectionMeta:Array.from({length:15},(_,i)=>({outline:i+1}))}
assert.equal(assess({id:1}).stage,'brief')
assert.equal(assess({id:2,chapter:{rows:chapter.rows,sectionMeta:[]}}).stage,'outline-gap')
assert.equal(assess({id:3,chapter}).stage,'substantive-candidate')
const short=structuredClone(chapter);short.rows[4][1]='A single line'
assert.equal(assess({id:4,chapter:short}).stage,'depth-review')
const s=snapshot(),audit=depthAudit(s)
assert.equal(Object.values(audit.counts).reduce((a,b)=>a+b,0),s.topics.length)
assert.equal(audit.entries.length,565)
console.log('PASS deterministic content-depth triage; structural depth is not clinical approval')
