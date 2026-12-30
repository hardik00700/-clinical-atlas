'use strict'
const assert=require('node:assert/strict')
const {snapshot}=require('../tools/catalog.cjs')
const {audit,digest}=require('../tools/audit-queue.cjs')
const {prioritize}=require('../tools/priority-queue.cjs')
const {current,packet,stateText}=require('../tools/workflow.cjs')
const {resolvePlan,productWork}=require('../tools/product-queue.cjs')
const cp=require('node:child_process'),path=require('node:path')
const s=snapshot(),c=current(s)
assert.equal(c.queue.length,s.topics.length)
assert.equal(new Set(c.queue.map(x=>x.id)).size,s.topics.length)
assert.deepEqual(c.queue,prioritize(s,audit(s).reverse()),'Order independent of input')
assert.equal(c.counts.explicit15+c.counts.legacyExpanded+c.counts.brief,c.counts.topics)
assert.equal(c.counts.independentClinicianApprovals,0)
assert(c.queue.slice(0,c.counts.topics-c.counts.substantiveCandidates).every(t=>t.depthStage!=='substantive-candidate'))
assert(c.queue.slice(c.counts.topics-c.counts.substantiveCandidates).every(t=>t.depthStage==='substantive-candidate'))
const clinical=c.activeQueue.find(t=>t.depthStage!=='substantive-candidate')
if(clinical){
 const p=packet(s,clinical,{},()=>null,[])
 assert.equal(p.id,clinical.id)
 assert.equal(p.publication,false)
 assert.match(p.status,/no evidence verification/)
 assert.deepEqual(p.outlineStatus.missingOutline,clinical.missingOutline)
 assert.equal(digest(p),digest(packet(s,clinical,{},()=>null,[])))
}
const product=productWork()
if(product.paused){
 assert.deepEqual(c.next,product.next)
 assert.match(stateText(c),/Bulk clinical expansion is paused/)
 if(product.next)assert.match(stateText(c),new RegExp(product.next.id))
 for(const args of [['tools/workflow.cjs','prepare','158'],['tools/workflow.cjs','local','3'],['tools/local-pipeline.cjs','--loop','--batch','3']]){
  const r=cp.spawnSync(process.execPath,args,{cwd:path.resolve(__dirname,'..'),encoding:'utf8'})
  assert.equal(r.status,1);assert.match(r.stderr,/Bulk clinical expansion paused/)
 }
}else assert.equal(c.next?.id,clinical?.id)
const testPlan={version:1,phase:'usability-first',bulkClinicalExpansion:false,tasks:[{id:'UX-01',name:'Audit',deliverable:'Report',status:'pending'}]}
assert.equal(resolvePlan(testPlan).next.id,'UX-01')
assert.throws(()=>resolvePlan({...testPlan,bulkClinicalExpansion:true}),/completed usability tasks/)
const done={...testPlan,tasks:[{...testPlan.tasks[0],status:'done',evidence:'Test report'}]}
assert.equal(resolvePlan(done).paused,true);assert.equal(resolvePlan(done).next,null)
assert.throws(()=>resolvePlan({...done,phase:'clinical-expansion',bulkClinicalExpansion:true}),/recorded user release approval/)
assert.equal(resolvePlan({...done,phase:'clinical-expansion',bulkClinicalExpansion:true,releaseApproval:'Documented owner approval'}).paused,false)
assert.throws(()=>resolvePlan({...testPlan,tasks:[{...testPlan.tasks[0],status:'done'}]}),/recorded evidence/)
const prior=c.queue.find(t=>t.id===158),example=s.topics.find(t=>t.id===115)
if(prior?.outline===0&&example?.chapter){
 const changed=structuredClone(s)
 changed.topics.find(t=>t.id===158).chapter=structuredClone(example.chapter)
 // Only a synthetic outline migration; no clinical assertions are released.
 const reordered=prioritize(changed,audit(s))
 assert.equal(reordered.find(t=>t.id===158).outline,15)
 assert(reordered.find(t=>t.id===158).depthGaps.length>0||reordered.find(t=>t.id===158).depthStage==='substantive-candidate')
}
console.log('PASS product gate, paused entry points, preserved deterministic clinical queue, stable packets and review separation')
