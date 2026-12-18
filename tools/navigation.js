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
function enrichEntities(i){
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
 const sum=document.createElement('summary');sum.textContent='Monograph development checklist · '+count+' sections missing';box.append(sum)
 const p=document.createElement('p');p.textContent='Automated inventory only. Candidate material may be partial or outdated. No section is clinically signed off.';box.append(p)
 const labels=['Missing','Overview only','Candidate material']
 const list=document.createElement('ul')
 for(let j=0;j<coverageLabels7.length;j++){let li=document.createElement('li');li.textContent=coverageLabels7[j]+' — '+labels[row[j]];list.append(li)}
 box.append(list);$('detail').querySelector('.guard6').after(box)
}
const entityLinks=buildEntityLinks()
/* atlas-navigation-end */