'use strict'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),{root}=require('../tools/catalog.cjs'),{patchSearchHtml}=require('../tools/apply-product-search.cjs')
const source=fs.readFileSync(path.join(root,'tools/product-search.js'),'utf8')
const expected=[['asthma',158],['COPD',159],['CKD',115],['MI',100],['STEMI',100],['blood pressure',101],['high potassium',1310],['low potassium',1311],['diabetes type 1',213],['diabetes type 2',214],['chronic kidney disease',115],['salbutamol',158],['rifapentine noninferiority',6],['monohydrate',117]]
let baseline
for(const file of ['index.html','standalone.html']){
 const h=fs.readFileSync(path.join(root,file),'utf8'),s=h.match(/<script>([\s\S]*?)<\/script>/)[1],end=s.lastIndexOf('show=desktop;openTopic=go')
 assert.equal(patchSearchHtml(h,source),h,'idempotent search generator')
 const ctx=vm.createContext({document:{addEventListener(){},getElementById(){return {}}},location:{pathname:'/dev'},setInterval(){},TextEncoder,URL,console,window:{},globalThis:{}})
 vm.runInContext(s.slice(0,end),ctx,{timeout:10000})
 const query=v=>JSON.parse(vm.runInContext(`JSON.stringify(catalog.map(x=>[x[2],rankProductTopic(norm(${JSON.stringify(v)}),x),x[1]]).filter(x=>x[1]>=0).sort((a,b)=>b[1]-a[1]||a[2].localeCompare(b[2])))`,ctx,{timeout:10000}))
 const results=expected.map(([v,id])=>{const r=query(v);assert.equal(r[0]?.[0],id,v+' top result');return r})
 assert(!query('MI').some(x=>/Microbi|Microbial/.test(x[2])&&x[1]>=550),'MI must not rank unrelated substring titles')
 assert(query('creatinine').length>0,'lab/passage fallback')
 assert.equal(query('zzzznomatch').length,0);assert.equal(query('').length,565)
 assert.equal(vm.runInContext("productSearchRank('mi','microbial keratitis',[],'microbial')",ctx),-1)
 assert.equal(vm.runInContext("productSearchRank('bp','example',[],'example bp reading')",ctx),100)
 assert.equal(vm.runInContext("productSearchRank('high potassium','example',['high potassium'],'')",ctx),950)
 assert.equal(vm.runInContext("productSearchRank('potassium','example',['high potassium'],'')",ctx),760)
 if(baseline)assert.deepEqual(results,baseline,'both builds search parity');else baseline=results
 assert(h.includes('role=status aria-live=polite'));assert(h.includes('openProductTopic(${i})'))
}
console.log('PASS real catalog search: 14 exact/phrase/abbreviation and passage queries, short-token negative controls, no match, empty catalog, parity and idempotence')
