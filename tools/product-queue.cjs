'use strict'
// Fail-closed product gate. Existing medical backlog is preserved but cannot be selected while paused.
const fs=require('node:fs'),path=require('node:path')
const planPath=path.resolve(__dirname,'../PRODUCT_PLAN.json')
function resolvePlan(plan){
 if(!plan||plan.version!==1||!['usability-first','clinical-expansion'].includes(plan.phase)||typeof plan.bulkClinicalExpansion!=='boolean'||!Array.isArray(plan.tasks)||!plan.tasks.length)throw Error('Invalid PRODUCT_PLAN.json; clinical expansion is blocked')
 const ids=new Set();let incomplete=false,active=0
 for(const t of plan.tasks){
  if(!t||typeof t.id!=='string'||!/^UX-\d+$/.test(t.id)||ids.has(t.id)||typeof t.name!=='string'||!t.name.trim()||typeof t.deliverable!=='string'||!t.deliverable.trim()||!['pending','in_progress','done'].includes(t.status))throw Error('Invalid product task; clinical expansion is blocked')
  ids.add(t.id)
  if(t.status==='done'&&incomplete)throw Error('Product tasks must be completed in order')
  if(t.status==='in_progress'&&(incomplete||++active>1))throw Error('Only the first incomplete product task may be in progress')
  if(t.status!=='done')incomplete=true
  if(t.status==='done'&&(typeof t.evidence!=='string'||!t.evidence.trim()))throw Error('Completed product task requires recorded evidence')
 }
 const next=plan.tasks.find(t=>t.status!=='done')||null
 if(plan.bulkClinicalExpansion&&(plan.phase!=='clinical-expansion'||next||typeof plan.releaseApproval!=='string'||!plan.releaseApproval.trim()))throw Error('Clinical expansion requires completed usability tasks and recorded user release approval')
 if(plan.phase==='clinical-expansion'&&!plan.bulkClinicalExpansion)throw Error('Inconsistent product release state')
 return {phase:plan.phase,paused:!plan.bulkClinicalExpansion,tasks:plan.tasks,next:next?{kind:'product',...next}:null}
}
function productWork(){return resolvePlan(JSON.parse(fs.readFileSync(planPath,'utf8')))}
function assertClinicalEnabled(){const p=productWork();if(p.paused)throw Error('Bulk clinical expansion paused: '+(p.next?p.next.id+' — '+p.next.name:'await user release approval')+'. Run node tools/workflow.cjs next. Existing content and cache preserved.')}
module.exports={resolvePlan,productWork,assertClinicalEnabled}
