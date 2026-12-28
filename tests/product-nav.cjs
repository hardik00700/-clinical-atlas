'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{root}=require('../tools/catalog.cjs')
const source=fs.readFileSync(path.join(root,'tools/product-nav.js'),'utf8'),variants={
 'index.html':['Library','India data','Medicines','Recall','Ask AI','Records','ER','Calculators','Labs','Heart lab','About'],
 'standalone.html':['Library','India data','Medicines','Recall','MCQs','ER','Calculators','Labs','Heart lab','About']}
function node(tag){return {tag,children:[],attrs:{},dataset:{},events:{},classList:{values:[],add(x){this.values.push(x)}},append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,fn){this.events[k]=fn},querySelector(){return null},focus(){this.focused=true}}}
for(const [file,labels] of Object.entries(variants)){
 const html=fs.readFileSync(path.join(root,file),'utf8'),nav=node('nav'),context=node('div'),calls=[]
 const ctx=vm.createContext({tabs:labels,document:{createElement:node},$:id=>id==='nav'?nav:context,show:i=>calls.push(i)})
 vm.runInContext(source,ctx)
 for(let active=0;active<labels.length;active++){
  const plan=JSON.parse(vm.runInContext(`JSON.stringify(productNavPlan(tabs,${active}))`,ctx))
  assert.deepEqual([...plan.primary,...plan.secondary].map(x=>x.index).sort((a,b)=>a-b),labels.map((x,i)=>i),'Every view exactly once')
  assert.equal([...plan.primary,...plan.secondary].filter(x=>x.current).length,1)
  assert.deepEqual(plan.primary.map(x=>x.label),file==='index.html'?['Library','Emergency','Learning','Ask AI']:['Library','Emergency','Learning'])
  assert.equal(plan.regionVisible,['Library','India data'].includes(labels[active]))
  if(labels[active]==='MCQs')assert(plan.primary.find(x=>x.key==='Recall').groupActive)
  vm.runInContext(`renderProductNav(${active})`,ctx)
  assert.equal(context.hidden,!['Library','India data'].includes(labels[active]))
  assert.equal(nav.attrs['aria-label'],'Main navigation')
  const details=nav.children.find(x=>x.tag==='details'),summary=details.children[0],buttons=[...nav.children.filter(x=>x.tag==='button'),...details.children[1].children]
  assert.equal(buttons.length,labels.length)
  assert.equal(buttons.filter(x=>x.attrs['aria-current']==='page').length,1)
  for(const b of buttons){assert.equal(b.type,'button');b.events.click({detail:1});assert.equal(calls.pop(),Number(b.dataset.destination))}
  let prevented=false;details.open=true;details.events.keydown({key:'Escape',preventDefault(){prevented=true}});assert.equal(details.open,false);assert(summary.focused&&prevented)
 }
 assert.equal((html.match(/\/\* atlas-product-navigation-start \*\//g)||[]).length,1)
 assert.equal((html.match(/\/\* atlas-product-style-start \*\//g)||[]).length,1)
 assert(html.includes('renderProductNav(i);[atlas,'))
 assert(html.includes('id="atlasContext"'))
 assert.throws(()=>vm.runInContext('productNavPlan([],0)',ctx),/Invalid product navigation/)
 if(file==='index.html')assert(html.includes("if(page===5&&i!==5){page=i;lock()}page=i;renderProductNav(i);"),'Records lock must remain')
}
console.log('PASS product navigation: every original view in both builds, correct variant features, current destinations, Escape, regional selector and records lock')
