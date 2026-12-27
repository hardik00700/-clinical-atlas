'use strict'
const assert=require('node:assert/strict')
const {audit,digest}=require('../tools/audit-queue.cjs')
const {snapshot}=require('../tools/catalog.cjs')
const {leads,buildPackets}=require('../tools/review-packets.cjs')
const s=snapshot(),q=audit(s),t=q[0]
const key='a'.repeat(64)
const url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?query='+encodeURIComponent('TITLE_ABS:"'+t.name.replace(/"/g,'')+'" AND (TITLE_ABS:guideline OR TITLE_ABS:review)')
const b={url,when:'2026-12-27',data:{resultList:{result:[{title:'Synthetic source title',pmid:'12345'}]}}}
const j={id:t.id,done:true,when:b.when,source:url,sourceDigest:digest(b),titles:['Synthetic source title'],selection:{provider:'local',index:0}}
assert.match(leads(t,{[key]:j},()=>b).status,/historical/)
assert.equal(leads(t,{[t.version]:j},()=>b).status,'current-catalog discovery lead')
assert.equal(leads(t,{[key]:{...j,sourceDigest:'invalid'}},()=>b).status,'cache rejected; source retrieval required')
assert.equal(leads(t,{[key]:{...j,selection:{index:5}}},()=>b).rejected,1)
assert.equal(leads({...t,name:'Different topic'},{[key]:j},()=>b).rejected,1)
const out=buildPackets(s,q,{[key]:j},()=>b,1)
assert.equal(out.length,1)
assert.equal(out[0].reviewVersion,t.reviewVersion)
assert(out[0].missingChecklistFields.length>0)
assert(out[0].flaggedPassages.length>0)
assert(out[0].status.includes('no evidence verification'))
assert.equal(out[0].bibliography.records[0].evidenceStatus,'unverified lead; retrieve and inspect exact source')
assert.deepEqual(out,buildPackets(s,q,{[key]:j},()=>b,1))
console.log('PASS current/historical leads, query/hash/ranking controls, review-packet determinism')
