'use strict'
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),{root,snapshot}=require('../tools/catalog.cjs'),{patchJourneyHtml}=require('../tools/apply-product-journeys.cjs')
const source=fs.readFileSync(path.join(root,'tools/product-journeys.js'),'utf8'),data=snapshot()
for(const [f,tabs] of [['index.html',['Library','India data','Medicines','Recall','Ask AI','Records','ER','Calculators','Labs','Heart lab','About']],['standalone.html',['Library','India data','Medicines','Recall','MCQs','ER','Calculators','Labs','Heart lab','About']]]){
 const h=fs.readFileSync(path.join(root,f),'utf8');assert(patchJourneyHtml(h,source)===h,'journey generator idempotence')
 const ids=data.topics.map(x=>x.id),ctx=vm.createContext({data,ids,tabs});vm.runInContext(source,ctx)
 const routes=JSON.parse(vm.runInContext('JSON.stringify(ids.map(id=>[id,productJourneyPlan(id,data.emergency,ids,data.quiz,tabs)]))',ctx))
 for(const [id,route] of routes){
  assert.equal(route.recall.index,ids.indexOf(id));assert.equal(route.recall.tab,tabs.indexOf('Recall'))
  const e=data.emergency.findIndex(x=>x[0]===id),q=data.quiz.findIndex(x=>x[0]===id)
  assert.deepEqual(route.emergency,e<0?null:{tab:tabs.indexOf('ER'),index:e});assert.deepEqual(route.mcq,q<0?null:{tab:tabs.includes('MCQs')?tabs.indexOf('MCQs'):tabs.indexOf('Recall'),index:q})
 }
 assert(h.includes('trail6.push(captureProductReader())'));assert(h.includes('restoreProductReader(trail6.pop())'));const entity=h.slice(h.indexOf('function visitEntity(target)'),h.indexOf('root.prepend(back)',h.indexOf('function visitEntity(target)')));assert(entity.includes('returnEntity={active,context:captureProductReader()}'));assert(entity.includes('restoreProductReader(state.context)'));assert(!entity.includes('query=state.query'));assert(h.includes('not an independently approved or complete clinical protocol'))
}
console.log('PASS contextual journeys: route plan for 565 topics in both builds, no invented emergency or MCQ coverage, back/context and idempotent generator')
