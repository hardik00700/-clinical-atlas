'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{root,snapshot}=require('../tools/catalog.cjs'),{loadClaims}=require('../tools/check-evidence.cjs'),{readerClaimSummary,patchReaderHtml}=require('../tools/apply-reader-polish.cjs')
const records=loadClaims(snapshot()),summary=readerClaimSummary(records)
assert.equal(Object.values(summary).reduce((n,s)=>n+s.current,0),records.filter(r=>r.identityStatus.startsWith('current')).length)
assert.deepEqual(readerClaimSummary([{topic:1,checkedOn:'2026-01-01',identityStatus:'stale old row'},{topic:1,checkedOn:'2025-01-01',identityStatus:'current row'}]),{1:{current:1,stale:1,latest:'2025-01-01'}})
for(const f of ['index.html','standalone.html']){
 const h=fs.readFileSync(path.join(root,f),'utf8'),found=h.match(/const productReaderClaimSummary=(\{[^\n]*\})/);assert(found)
 assert.deepEqual(JSON.parse(found[1]),summary,'Reader evidence summary must match ledger; regenerate with tools/apply-reader-polish.cjs')
 assert.equal(patchReaderHtml(h,summary),h)
 assert(h.includes('matching limited claim-check record'));assert(h.includes('No matching limited claim-check records'));assert(h.includes('independent clinical review pending'))
 assert(h.includes('Chapter sources'))
}
console.log('PASS reader evidence: exact ledger counts and stale negative control; both builds, generated status idempotence and clinical boundary')
