/* atlas-navigation-start: generated coverage and navigation, no clinical content */
function buildEntityLinks(){
 const targets=new Map()
 const add=(label,type,query)=>{let k=label.toLowerCase().trim();if(k.length>=3&&!targets.has(k))targets.set(k,{type,query})}
 for(let r of rx){let label=r[1].split(' · ')[0];add(label,'drug',label)}
 for(let r of meds)for(let label of r[1].split(' · '))add(label,'drug',label)
 for(let r of labs)add(r[0],'lab',r[0])
 for(let [alias,query] of Object.entries({salbutamol:'Salbutamol (albuterol)',albuterol:'Salbutamol (albuterol)',epinephrine:'Adrenaline',acetaminophen:'Paracetamol',haemoglobin:'Haemoglobin',hemoglobin:'Haemoglobin',hematocrit:'Haematocrit','white blood cells':'White cells','platelet count':'Platelets','blood urea nitrogen':'BUN','serum creatinine':'Creatinine'})){
  let type=labs.some(r=>r[0]===query)?'lab':'drug';add(alias,type,query)
 }
 let escaped=[...targets.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 return {targets,pattern:new RegExp('\\b(?:'+escaped.join('|')+')\\b','gi')}
}
let returnEntity=null
function visitEntity(target){
 if($('memo')&&$('memo').value!==(saved[active]||'')&&!confirm('Leave without saving this study note?'))return
 returnEntity={active,query,field,mode,view:current7,y:scrollY,listY:$('results').scrollTop}
 const tab=tabs.indexOf(target.type==='drug'?'Medicines':'Labs')
 show(tab)
 let input=$(target.type==='drug'?'drug':'labq')
 input.value=target.query;input.dispatchEvent(new Event('input'))
 let back=document.createElement('button');back.textContent='← Return to '+by(returnEntity.active)[1]
 back.onclick=()=>{
  if(!returnEntity)return
  const state=returnEntity;returnEntity=null
  active=state.active;query=state.query;field=state.field;mode=state.mode;current7=state.view;show(0)
  $('results').scrollTop=state.listY;window.scrollTo(0,state.y)
 }
 root.prepend(back)
}
function studyPassages(i){
 const chapter=chapters[i], area=$('detail')
 if(!chapter?.sectionMeta)return
 const visible=area.querySelector('.chapter6')
 if(!visible)return
 const isSite=chapter.sectionMeta.some((m,j)=>chapter.rows[j][2].includes('icmrTB'+i))
 const focused=isSite||chapter.rows.some(r=>r[2].includes('icmrENT'+i))
 const tag=area.querySelector('.meta6 small')
 if(tag)tag.textContent=(focused?'Focused review':'Expanded chapter')+' | '+chapter.rows.length+' passages | '+chapter.sectionMeta.map(m=>m.verifiedOn).sort().at(-1)
 if(isSite){
  const box=document.createElement('div')
  box.className='study7'
  const text=document.createElement('p')
  text.textContent='This review covers the affected site. For the underlying infection, resistance testing and drug safety, read the main TB chapter. Its adult pulmonary dose example does not set treatment for this site.'
  const button=document.createElement('button')
  button.textContent='Read the main tuberculosis chapter'
  button.onclick=()=>jump6(6)
  box.append(text,button)
  visible.querySelector('h3').after(box)
 }
 const cards=document.createElement('section')
 cards.className='exam7 practiceCases7'
 chapter.rows.forEach(([heading,body,refs],j)=>{
  const m=chapter.sectionMeta[j]
  if(!m.fields?.some(k=>k==='15.Clinical case scenarios'||k==='15.Practice MCQs'))return
  const pivot=body.search(/Answer [A-D]\./)
  const split=pivot>=0?pivot:body.indexOf('?')+1
  if(split<=0)return
  const caseBox=document.createElement('article'), label=document.createElement('h4'),prompt=document.createElement('p')
  label.textContent='Original practice | '+by(i)[1]
  prompt.textContent=body.slice(0,split).trim()
  const reveal=document.createElement('details'),summary=document.createElement('summary'),answer=document.createElement('p'),sources=document.createElement('div')
  summary.textContent='Reveal answer and evidence'
  answer.textContent=body.slice(split).trim()
  sources.className='cite6'
  sources.innerHTML=ref6(refs)
  reveal.append(summary,answer,sources)
  caseBox.append(label,prompt,reveal)
  cards.append(caseBox)
 })
 if(cards.childElementCount){
  $('special7').after(cards)
  cards.hidden=area.dataset.view!=='4'
 }
}
function enrichEntities(i){
 studyPassages(i)
 const {targets,pattern}=entityLinks
 for(let el of $('detail').querySelectorAll('p,.soft,.chapter6 li')){
  if(el.matches('.soft')&&el.querySelector('p'))continue
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[]
  let n;while(n=walker.nextNode())if(!n.parentElement.closest('button,a,summary,textarea,svg,small,.quiz,select,option,.coverage7'))nodes.push(n)
  const seen=new Set()
  for(let node of nodes){
   let txt=node.data,frag=document.createDocumentFragment(),at=0
   for(let m of txt.matchAll(pattern)){
    let key=m[0].toLowerCase(),target=targets.get(key)
    if(!target||seen.has(key))continue
    if(m[0].length<4&&m[0]!==m[0].toUpperCase())continue
    seen.add(key);frag.append(txt.slice(at,m.index))
    const a=document.createElement('a');a.href='#'+target.type+'-'+encodeURIComponent(target.query);a.className='wiki6 entity7'
    a.title='Open '+(target.type==='drug'?'medicine reference':'laboratory reference')+' for '+target.query
    a.textContent=m[0];a.onclick=e=>{e.preventDefault();visitEntity(target)}
    frag.append(a);at=m.index+m[0].length
   }
   if(at){frag.append(txt.slice(at));node.replaceWith(frag)}
  }
 }
 const row=coverage7[String(i)]
 if(!row)return
 const box=document.createElement('details');box.className='study7 coverage7'
 const count=row.filter(x=>x===0).length
 const meta=chapters[i]?.sectionMeta||[]
 const mapped=new Map()
 meta.forEach((m,j)=>{if(m.reviewStatus!=='draft')for(const key of m.fields||[]){
  if(!mapped.has(key))mapped.set(key,[])
  mapped.get(key).push(chapters[i].rows[j])
 }})
 const sum=document.createElement('summary');sum.textContent='Study checklist | '+mapped.size+' of 310 headings linked';box.append(sum)
 const p=document.createElement('p');p.textContent='Automated inventory only. Candidate material may be partial or outdated. No section is clinically signed off.';box.append(p)
 const labels=['Missing','Overview only','Candidate material']
 const list=document.createElement('ul')
 for(let j=0;j<coverageLabels7.length;j++){let li=document.createElement('li');li.textContent=coverageLabels7[j]+' — '+labels[row[j]];list.append(li)}
 const basic=document.createElement('details')
 const basics=document.createElement('summary')
 basics.textContent='Legacy inventory | '+count+' of 14 sections missing'
 basic.append(basics,list)
 const search=document.createElement('input')
 search.type='search'
 search.placeholder='Find a heading or subject'
 search.setAttribute('aria-label',search.placeholder)
 const note=document.createElement('p')
 note.textContent='Unmapped headings may already have material or may not apply. Linked passages can cover only part of a heading. Section 17 uses examples from the original framework.'
 const results=document.createElement('div')
 box.append(note,search,results,basic)
 function renderChecklist(){
  results.replaceChildren()
  const query=search.value.trim().toLowerCase()
  for(const group of curriculum7){
   const items=group.items.filter(x=>(group.title+' '+x.label+' '+x.detail).toLowerCase().includes(query))
   if(!items.length)continue
   const panel=document.createElement('details'),label=document.createElement('summary')
   label.textContent=group.title+' ('+items.filter(x=>mapped.has(x.key)).length+'/'+items.length+' linked)'
   panel.append(label)
   panel.open=!!query
   function fill(){
    if(panel.childElementCount>1)return
    for(const item of items){
     const line=document.createElement('p'),name=document.createElement('strong')
     name.textContent=item.label
     line.append(name,' - '+item.detail)
     panel.append(line)
     for(const [heading,body] of mapped.get(item.key)||[]){
      const passage=document.createElement('details'),title=document.createElement('summary'),text=document.createElement('p')
      title.textContent=heading+' (sources in chapter)'
      text.textContent=body
      passage.append(title,text)
      panel.append(passage)
     }
    }
   }
   if(query)fill()
   panel.addEventListener('toggle',fill)
   results.append(panel)
  }
  if(!results.childElementCount)results.textContent='No matching headings'
 }
 box.addEventListener('toggle',()=>{if(box.open&&!results.childElementCount)renderChecklist()})
 search.addEventListener('input',renderChecklist)
 $('detail').querySelector('.guard6').after(box)
}
const entityLinks=buildEntityLinks()
/* atlas-navigation-end */