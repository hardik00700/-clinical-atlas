'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {loadVisuals,patchVisuals}=require('../tools/apply-clinical-visuals.cjs')
const {root,snapshot}=require('../tools/catalog.cjs')
const list=loadVisuals(snapshot())
assert(list.length>=11)
assert(new Set(list.map(v=>v.topic)).size>=7)
for(const f of ['index.html','standalone.html']){
 const h=fs.readFileSync(path.join(root,f),'utf8')
 assert.equal(patchVisuals(h,list),h,'Visuals missing or stale: '+f)
 assert.equal((h.match(/appendClinicalVisuals8\(section,i,n\+1\)/g)||[]).length,1,'Exactly one visual rendering hook')
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])
}
console.log('PASS '+list.length+' source-linked and topic-associated clinical visuals; stable offline rendering and image provenance')
