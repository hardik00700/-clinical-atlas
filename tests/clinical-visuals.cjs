'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {loadVisuals,patchVisuals}=require('../tools/apply-clinical-visuals.cjs')
const {root,snapshot}=require('../tools/catalog.cjs')
const list=loadVisuals(snapshot())
assert(list.length>=81)
const explicit=snapshot().topics.filter(t=>require('../tools/content-depth.cjs').assess(t).outline===15);assert(explicit.every(t=>list.some(v=>v.topic===t.id)),'Every explicit 15-section chapter must have a source-linked visual, unless genuinely inapplicable and documented');assert(explicit.length>=29)
for(const f of ['index.html','standalone.html']){
 const h=fs.readFileSync(path.join(root,f),'utf8')
 assert.equal(patchVisuals(h,list),h,'Visuals missing or stale: '+f)
 assert.equal((h.match(/appendClinicalVisuals8\(section,i,n\+1\)/g)||[]).length,1,'Exactly one visual rendering hook')
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])
}
console.log('PASS '+list.length+' source-linked and topic-associated clinical visuals; stable offline rendering and image provenance')
