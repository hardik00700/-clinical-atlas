'use strict'
const assert=require('node:assert/strict')
const {snapshot}=require('../tools/catalog.cjs'),{checkClaims,loadClaims}=require('../tools/check-evidence.cjs')
const ledger=require('../quality/claim-review.json'),s=snapshot()
assert.equal(loadClaims(s).length,ledger.records.length)
assert(loadClaims(s).length>=95)
const pph=ledger.records.filter(r=>r.topic===135)
for(const heading of ['WHO 2025 first-response criteria','Tranexamic acid • start the clock at birth','Burden in India and worldwide','Treatment oxytocin after prophylaxis','Additional uterotonics and exclusions','Parallel bundle and readiness','Major haemorrhage and laboratory-guided blood support','2025 guideline and 2026 implementation update']){
 assert(pph.some(r=>r.heading===heading),'Original PPH evidence record missing: '+heading)
}
const threshold=pph.find(r=>r.heading==='Use shock index with serial physiology and reconcile screening aids')
assert(threshold?.sources.length===2 && threshold.finding.includes('>100') && threshold.finding.includes('>120'),'PPH formal/quick-card threshold reconciliation missing')
assert(checkClaims(s,ledger).every(r=>r.identityStatus.startsWith('current')&&!r.independentClinicianReview))
const r=ledger.records[0],row=s.topics.find(t=>t.id===r.topic).chapter.rows.find(x=>x[0]===r.heading)
const changed=structuredClone(s)
changed.topics.find(t=>t.id===r.topic).chapter.rows.find(x=>x[0]===r.heading)[1]+=' test edit'
assert(checkClaims(changed,ledger)[0].identityStatus.startsWith('stale'))
const changedRef=structuredClone(s)
changedRef.refs[row[2][0]][1]='https://example.invalid'
assert(checkClaims(changedRef,ledger)[0].identityStatus.startsWith('stale'))
const invalid=structuredClone(ledger)
invalid.records[0].independentClinicianReview=true
assert.throws(()=>checkClaims(s,invalid),/Invalid claim record/)
console.log('PASS evidence ledger matches exact passages and citations; rejects synthetic approval and flags stale content')
