/* atlas-navigation-start: generated coverage and navigation, no clinical content */
const studyGroups=['Overview','Basic sciences','Presentation','Clinical examination','Diagnosis and differentials','Treatment','Pharmacology','Special populations','Hospital and emergency care','Complications','Prognosis and follow-up','Prevention','Exam practice','Evidence','Related topics']
function studyGroup(m){
 if(m.group)return m.group-1
 const keys=m.fields||[]
 if(keys.some(k=>k.startsWith('15.Clinical case')||k==='15.Practice MCQs'||k==='15.Flashcards'))return 12
 if(keys.some(k=>k.startsWith('14.Primary prevention')))return 11
 if(m.section==='references')return 13
 if(['pharmacology','contraindications','interactions','dose_adjustments'].includes(m.section))return 6
 if(keys.some(k=>k.startsWith('11.Emergency')||k.startsWith('11.Immediate')))return 8
 if(keys[0]?.startsWith('10.'))return 7
 if(m.section==='presentation'&&keys[0]?.startsWith('4.'))return 3
 return ({definition:0,pathophysiology:1,presentation:2,investigations:4,differential:4,management:5,complications:9,prognosis:10,follow_up:10})[m.section]??14
}
const studyIndex=new Map()
function indexedStudy(i){
 if(studyIndex.has(i))return studyIndex.get(i)
 const ch=chapters[i],items=[]
 const add=(label,body,target)=>items.push({label,body,target,key:norm(label+' '+body)})
 detailsOf(i).forEach((p,j)=>add(sections[j]||'Recall',p,j<4?'overview':'recall'))
 ch?.rows.forEach(([heading,p,refs],j)=>{
  const m=ch.sectionMeta?.[j]
  add(heading,p+' '+(m?[studyGroups[studyGroup(m)],...(m.fields||[]).map(x=>x.split('.').slice(1).join('.'))].join(' '):''),j)
  refs.forEach(k=>add('Evidence',refs6[k][0],'citations'))
 })
 add('Source',by(i)[4],'citations')
 for(const row of evidence[i]||[])add('Source',row.join(' '),'citations')
 for(const row of rxFor(i))add('Dose card',row.slice(1,6).join(' '),'dose6')
 for(const row of meds)if(row[0]===i)add('Medicine',row.slice(1,4).join(' '),{type:'drug',query:row[1].split(' · ')[0]})
 for(const row of labs)if(row[3]===i)add('Laboratory',row.slice(0,3).join(' '),{type:'lab',query:row[0]})
 for(const row of erCases)if(row[0]===i)add('Emergency pathway',row.slice(1,6).join(' '),'er')
 for(const row of quiz)if(row[0]===i)add('Practice question',row[1],'quiz')
 const index={items,body:norm([by(i)[0],by(i)[1],synonyms[i]||'',ch?.title||'',...items.map(x=>x.key)].join(' '))}
 studyIndex.set(i,index)
 return index
}
function matchesStudy(i){
 const words=norm(query).split(' ').filter(Boolean)
 if(!words.length)return []
 const topicWords=norm(by(i)[1]+' '+(synonyms[i]||'')).split(' ')
 const specific=words.filter(w=>!topicWords.includes(w))
 if(!specific.length)return []
 const seen=new Set()
 return indexedStudy(i).items.filter(x=>{
  if(seen.has(x.target)||!specific.every(w=>x.key.includes(w)))return false
  seen.add(x.target)
  return true
 })
}
function renderPassage(p){
 const lines=p.split('\n').filter(x=>x.trim())
 let out='',list=false
 for(const line of lines){
  if(line.startsWith('- ')){
   if(!list){out+='<ul class="studyBullets">';list=true}
   out+='<li>'+esc(line.slice(2))+'</li>'
  }else{
   if(list){out+='</ul>';list=false}
   out+='<p>'+esc(line)+'</p>'
  }
 }
 return out+(list?'</ul>':'')
}
function organizeStudy(i){
 const chapter=chapters[i],area=$('detail')
 const toc=area.querySelector('.toc6')
 if(toc&&chapter?.sectionMeta){
  const groups=new Map()
  chapter.sectionMeta.forEach((m,j)=>{
   const g=studyGroup(m)
   if(!groups.has(g))groups.set(g,[])
   groups.get(g).push(j)
  })
  const destination=toc.parentElement
  const footer=Array.from(destination.children).find(x=>x.tagName==='H4'&&x.textContent==='Follow the clinical links')
  const contents=document.createElement('details'),summary=document.createElement('summary')
  contents.className='study7'
  summary.textContent='Chapter contents ('+chapter.rows.length+' passages)'
  contents.append(summary)
  toc.before(contents)
  contents.append(toc)
  const quick=document.createElement('div')
  quick.className='toc6'
  contents.before(quick)
  const chapterSearch=document.createElement('input')
  chapterSearch.type='search'
  chapterSearch.placeholder='Find within this chapter'
  chapterSearch.setAttribute('aria-label',chapterSearch.placeholder)
  contents.after(chapterSearch)
  chapterSearch.style.width='100%'
  const searchFeedback=document.createElement('p')
  searchFeedback.setAttribute('role','status')
  chapterSearch.after(searchFeedback)
  const rendered=[]
  chapterSearch.oninput=()=>{
   const words=norm(chapterSearch.value).split(' ').filter(Boolean)
   let count=0
   for(const {heading,rows} of rendered){
    let shown=0
    for(const j of rows){
     const row=$('row6'+j)
     const match=words.every(w=>norm([studyGroups[studyGroup(chapter.sectionMeta[j])],...chapter.rows[j].slice(0,2)].join(' ')).includes(w))
     row.hidden=!match
     if(match){shown++;count++}
    }
    heading.hidden=!shown
   }
   searchFeedback.textContent=words.length?count+' matching passages':''
  }
  for(const [g,rows] of [...groups].sort((a,b)=>a[0]-b[0])){
   const h=document.createElement('h3')
   h.className='studyHeading'
   h.textContent=studyGroups[g]
   h.id='studyGroup'+g
   destination.insertBefore(h,footer||null)
   const button=document.createElement('button')
   button.textContent=studyGroups[g]
   button.onclick=()=>{chapterSearch.value='';chapterSearch.oninput();h.scrollIntoView({block:'start'})}
   quick.append(button)
   for(const j of rows)destination.insertBefore($('row6'+j),footer||null)
   rendered.push({heading:h,rows})
  }
 }
 const hits=matchesStudy(i)
 if(!hits.length)return
 const box=document.createElement('div')
 box.className='study7 studyMatches'
 const label=document.createElement('strong')
 label.textContent='Matches in this topic'
 box.append(label)
 for(const {label,body,target} of hits){
  const button=document.createElement('button')
  button.textContent=label+(label==='Evidence'||label==='Laboratory'||label==='Medicine'?' - '+body.slice(0,55):'')
  button.onclick=()=>{
   if(typeof target==='object')return visitEntity(target)
   if(target==='quiz'){qi=quiz.findIndex(r=>r[0]===i&&r[1]===body);practise();return}
   switch7(target==='er'?3:target==='recall'?4:0)
   const node=typeof target==='number'?$('row6'+target):target==='overview'?area.querySelector('.base7'):target==='recall'?area.querySelector('.quiz.exam7'):target==='er'?$('special7'):$(target)
   if(!node)return
   const search=area.querySelector('input[aria-label="Find within this chapter"]')
   if(search&&search.value){search.value='';search.oninput()}
   if(node.tagName==='DETAILS')node.open=true
   node.scrollIntoView({block:'center'})
   if(node.animate)node.animate([{backgroundColor:'#ffe89b'},{backgroundColor:'transparent'}],1300)
  }
  box.append(button)
 }
 area.querySelector('h2').after(box)
}
function searchTools(words){
 const box=$('studyTools')
 box.replaceChildren()
 if(!words.length)return
 const entries=calcDefs.map(([name,inputs,fn,description],j)=>[name+' '+description,name,()=>{show(tabs.indexOf('Calculators'));calcDraw(j)}])
 for(const [j,r] of erCases.entries())entries.push([r.slice(1,6).join(' '),'ER - '+r[1],()=>{show(tabs.indexOf('ER'));em(j)}])
 for(const [name,...rest] of labs)entries.push([[name,...rest.slice(0,2)].join(' '),'Lab - '+name,()=>{show(tabs.indexOf('Labs'));$('labq').value=name;$('labq').dispatchEvent(new Event('input'))}])
 for(const [value,label,action] of entries){
  const s=norm(value)
  if(!words.every(w=>s.includes(w)))continue
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=action
  box.append(b)
 }
}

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
 const focused=isSite||chapter.rows.some(r=>r[2].includes('icmrENT'+i)||r[2].includes('icmrRenal'+i))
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
// Subject browsing is independent of curated clinical relationships.
function subjectBrowse7(id){
 const current=catalog.find(row=>row[2]===id)
 const peers=catalog.filter(row=>row[0]===current[0])
 if(peers.length<2)return
 const pos=peers.indexOf(current)
 const nav=document.createElement('nav')
 nav.className='toc6 subjectBrowse7'
 nav.setAttribute('aria-label','Browse '+current[0])
 const label=document.createElement('strong')
 label.textContent=current[0]+' · '+(pos+1)+' of '+peers.length
 nav.append(label)
 for(const step of peers.length===2?[1]:[-1,1]){
  const target=peers[(pos+step+peers.length)%peers.length]
  const b=document.createElement('button')
  b.type='button'
  b.dataset.topic=target[2]
  b.textContent=(step<0?'Previous · ':'Next · ')+target[1]
  b.onclick=()=>jump6(target[2])
  nav.append(b)
 }
 $('detail').querySelector('.coverage7').after(nav)
}
function enrichEntities(i){
 organizeStudy(i)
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
     for(const [heading,body,keys] of mapped.get(item.key)||[]){
      const passage=document.createElement('details'),title=document.createElement('summary'),text=document.createElement('p')
      title.textContent=heading
      text.textContent=body
      const links=document.createElement('div')
      links.className='cite6'
      links.innerHTML=ref6(keys)
      passage.append(title,text,links)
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
 subjectBrowse7(i)
}
const entityLinks=buildEntityLinks()
/* atlas-navigation-end */