'use strict'
// Claim-level evidence ledger: checks identity/structure only, never clinical approvals.
const fs=require('node:fs'),path=require('node:path')
const {root,snapshot}=require('./catalog.cjs'),{digest}=require('./audit-queue.cjs')
const file=path.join(root,'quality','claim-review.json')
const claimDigest=(s,row)=>digest([row,row[2].map(k=>s.refs[k]||null)])
function checkClaims(s,ledger){
 if(ledger?.schemaVersion!==1||!Array.isArray(ledger.records))throw Error('Invalid claim review ledger')
 const topics=new Map(s.topics.map(t=>[t.id,t])),seen=new Set()
 return ledger.records.map(r=>{
  const key=r.topic+'|'+r.heading
  if(seen.has(key)||!topics.has(r.topic)||!r.heading||!r.scope||!r.finding||r.independentClinicianReview!==false||r.reviewStatus!=='limited source check'||!/^\d{4}-\d{2}-\d{2}$/.test(r.checkedOn)||!Array.isArray(r.sources)||!r.sources.length||!/^[a-f0-9]{64}$/.test(r.rowDigest))throw Error('Invalid claim record '+key)
  seen.add(key)
  for(const src of r.sources){
   const u=new URL(src.url)
   if(u.protocol!=='https:'||u.username||u.password||!src.locator||!src.access)throw Error('Invalid evidence locator '+key)
  }
  const row=topics.get(r.topic).chapter?.rows.find(x=>x[0]===r.heading)
  return {...r,identityStatus:row&&claimDigest(s,row)===r.rowDigest?'current row and citations match; clinician review pending':'stale or absent row/citation; reassess before reuse'}
 })
}
function loadClaims(s){
 if(!fs.existsSync(file))return []
 return checkClaims(s,JSON.parse(fs.readFileSync(file,'utf8')))
}
module.exports={claimDigest,checkClaims,loadClaims}
if(require.main===module){
 const records=loadClaims(snapshot())
 const stale=records.filter(x=>x.identityStatus.startsWith('stale'))
 console.log({records:records.length,matched:records.length-stale.length,stale:stale.length,independentClinicianApprovals:0})
 if(stale.length)console.log(stale.map(x=>[x.topic,x.heading]))
 if(stale.length&&process.argv.includes('--strict'))process.exitCode=1
}