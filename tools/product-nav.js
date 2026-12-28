// Product shell presentation. Destination labels are resolved against the existing variant's tabs;
// never remap indices or make desktop-only modules available in the standalone build.
function productNavPlan(labels,active){
 if(!Array.isArray(labels)||new Set(labels).size!==labels.length||!Number.isInteger(active)||active<0||active>=labels.length)throw Error('Invalid product navigation')
 const primarySpec=[['Library','Library'],['ER','Emergency'],['Recall','Learning'],['Ask AI','Ask AI']]
 const primary=primarySpec.filter(([key])=>labels.includes(key)).map(([key,label])=>({key,label,index:labels.indexOf(key),current:labels[active]===key,groupActive:labels[active]===key||key==='Recall'&&labels[active]==='MCQs'}))
 const indices=new Set(primary.map(x=>x.index)),secondary=labels.map((key,index)=>({key,label:key,index,current:index===active})).filter(x=>!indices.has(x.index))
 // Keep the existing regional selector in the Library as well as India data: dengue/malaria
 // contextual passages use that existing selection. Hide it only in unrelated modules.
 return {primary,secondary,secondaryActive:secondary.some(x=>x.current),active,regionVisible:['Library','India data'].includes(labels[active])}
}
function renderProductNav(active){
 const plan=productNavPlan(tabs,active),nav=$('nav'),context=$('atlasContext')
 if(context)context.hidden=!plan.regionVisible
 nav.setAttribute('aria-label','Main navigation')
 const makeButton=(item,primary)=>{
  const b=document.createElement('button');b.type='button';b.textContent=item.label;b.dataset.destination=String(item.index)
  if(item.current)b.setAttribute('aria-current','page')
  if(item.current||item.groupActive)b.classList.add('on')
  b.addEventListener('click',event=>{show(item.index);if(event.detail===0){const target=primary?nav.querySelector('[data-destination="'+item.index+'"]'):nav.querySelector('.productMenu > summary');target?.focus()}})
  return b
 }
 const nodes=plan.primary.map(item=>makeButton(item,true))
 if(plan.secondary.length){
  const details=document.createElement('details');details.className='productMenu'
  const summary=document.createElement('summary');summary.textContent=plan.secondaryActive?'More · '+plan.secondary.find(x=>x.current).label:'More';if(plan.secondaryActive)summary.classList.add('on')
  const panel=document.createElement('div');panel.className='productMenuPanel';panel.setAttribute('aria-label','Additional modules')
  for(const item of plan.secondary)panel.append(makeButton(item,false))
  details.append(summary,panel);details.addEventListener('keydown',event=>{if(event.key==='Escape'&&details.open){details.open=false;summary.focus();event.preventDefault()}})
  nodes.push(details)
 }
 nav.replaceChildren(...nodes)
}
