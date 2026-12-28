'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{root,snapshot}=require('../tools/catalog.cjs'),{productWork}=require('../tools/product-queue.cjs')
const baseline=JSON.parse(fs.readFileSync(path.join(root,'quality/usability-baseline.json'),'utf8'))
assert.equal(baseline.schema,1)
if(productWork().paused){
 for(const f of ['index.html','standalone.html']){
  const s=snapshot(path.join(root,f));assert.equal(s.topics.length,baseline.topics)
  assert.equal(crypto.createHash('sha256').update(JSON.stringify(s)).digest('hex'),baseline.hashes[f],f+': canonical medical dataset differs during usability hold; stop before release')
 }
 console.log('PASS immutable usability medical-data baseline: both builds, all 565 topics and stored medical data')
}else console.log('Usability release recorded; preservation baseline retained for comparison, clinical changes use normal review gates.')
