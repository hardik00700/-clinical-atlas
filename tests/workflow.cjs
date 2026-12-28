'use strict'
const assert=require('node:assert/strict')
const {snapshot}=require('../tools/catalog.cjs')
const {audit,digest}=require('../tools/audit-queue.cjs')
const {prioritize}=require('../tools/priority-queue.cjs')
const {current,packet,stateText}=require('../tools/workflow.cjs')
const s=snapshot(),c=current(s)
assert.equal(c.queue.length,s.topics.length)
assert.equal(new Set(c.queue.map(x=>x.id)).size,s.topics.length)
assert.deepEqual(c.queue,prioritize(s,audit(s).reverse()),'Order independent of input')
assert.equal(c.counts.explicit15+c.counts.legacyExpanded+c.counts.brief,c.counts.topics)
assert.equal(c.counts.independentClinicianApprovals,0)
assert(c.queue.slice(0,c.counts.legacyExpanded+c.counts.brief).every(t=>t.outline<15))
assert(c.queue.slice(c.counts.legacyExpanded+c.counts.brief).every(t=>t.outline===15))
if(c.next){
 const p=packet(s,c.next,{},()=>null,[])
 assert.equal(p.id,c.next.id)
 assert.equal(p.publication,false)
 assert.match(p.status,/no evidence verification/)
 assert.deepEqual(p.outlineStatus.missingOutline,c.next.missingOutline)
 assert.equal(digest(p),digest(packet(s,c.next,{},()=>null,[])))
 assert.match(stateText(c),new RegExp(String(c.next.id)))
}
const prior=c.queue.find(t=>t.id===158),example=s.topics.find(t=>t.id===115)
if(prior?.outline===0&&example?.chapter){
 const changed=structuredClone(s)
 changed.topics.find(t=>t.id===158).chapter=structuredClone(example.chapter)
 // Only a synthetic outline migration; no clinical assertions are released.
 const reordered=prioritize(changed,audit(s))
 assert.equal(reordered.find(t=>t.id===158).outline,15)
 assert.notEqual(reordered[0].id,158)
}
console.log('PASS deterministic priority queue, outline migration, stable single-topic packets, review separation')
