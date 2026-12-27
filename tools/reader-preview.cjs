'use strict'
// Run after apply-navigation. Preview only. Never inject drafts into the published catalog.
const fs=require('node:fs'),path=require('node:path'),{root}=require('./catalog.cjs')
const pilots=require('../quality/pilot.json')
function reader(i,pilots){
 const target=document.querySelector('#detail .base7')||document.querySelector('#detail')
 if(!target||document.querySelector('#readerLaunch'))return
 const launch=document.createElement('button')
 launch.textContent='Open study reader · preview'
 launch.id='readerLaunch'
 target.prepend(launch)
 launch.onclick=()=>{
  const dlg=document.createElement('dialog')
  dlg.id='studyReader'
  document.body.append(dlg)
  dlg.onclose=()=>dlg.remove()
  function add(parent,tag,text){
   const e=document.createElement(tag)
   e.textContent=text
   parent.append(e)
   return e
  }
  add(dlg,'style',`#studyReader{width:min(96vw,1080px);height:92dvh;padding:0;border:0;border-radius:12px;background:#fbfaf6;color:#192d39;overflow:auto;line-height:1.65}
#studyReader::backdrop{background:#081c30ad}
#studyReader header{position:sticky;top:0;display:flex;gap:5px;flex-wrap:wrap;background:inherit;padding:12px;border-bottom:1px solid #869a9850;z-index:1}
#studyReader button,#studyReader input{font:inherit;font-size:14px;min-width:0;background:transparent;color:inherit;border:1px solid #78969b88;border-radius:6px;padding:5px 10px;cursor:pointer}
#studyReader button[aria-pressed=true]{background:#116864;color:white}
#studyReader .sheet{display:grid;grid-template-columns:230px minmax(0,1fr);gap:28px;padding:22px}
#studyReader details{position:sticky;top:110px;align-self:start;max-height:65vh;overflow:auto}
#studyReader details button{width:100%;text-align:left;border:0}
#studyReader article{max-width:70ch;overflow-wrap:anywhere}
#studyReader p{font:18px/1.68 Georgia,serif;color:inherit;white-space:pre-line}
#studyReader h2{margin:1.6em 0 .6em;border-bottom:1px solid #829c9c66;padding-bottom:.4em;scroll-margin-top:160px}
#studyReader h3{margin:1.4em 0 .3em}
#studyReader a{color:#086862;text-decoration:underline;display:block}
#studyReader summary{cursor:pointer;font-weight:600}
@media(prefers-color-scheme:dark){#studyReader{background:#10232d;color:#e4efee}#studyReader a{color:#7edbd3}}
@media(max-width:760px){#studyReader .sheet{display:block;padding:14px}#studyReader details{position:static;max-height:40vh}#studyReader header{position:static}#studyReader p{font-size:17px}}`)
  const bar=add(dlg,'header',''),sheet=add(dlg,'div','')
  sheet.className='sheet'
  const nav=add(sheet,'details',''),body=add(sheet,'article','')
  nav.open=innerWidth>760
  const names=['Overview and epidemiology','Etiology and basic sciences','Pathophysiology','Clinical presentation','Investigations and diagnosis','Differential diagnosis','Management and pharmacology','Complications, prognosis and prevention','NEET-PG preparation','References']
  const c=chapters[i],p=pilots.find(x=>x.id===i)
  const rows=(c?.rows||[]).map(([h,t,r],j)=>{
   const m=c.sectionMeta?.[j]||{},g=studyGroup(m)
   const n=g===12?8:m.section==='differential'?5:m.section==='pathophysiology'?2:[0,1,3,3,4,6,6,6,6,7,7,7,8,9,9][g]
   return {n,h,t,refs:r.map(k=>refs6[k])}
  })
  detailsOf(i).forEach((t,j)=>rows.push({n:[3,4,6,2,8,8][j],h:sections[j]||'Recall',t,refs:[]}))
  if(p)rows.push({n:4,h:p.heading,t:p.text,refs:[[p.source+' · '+p.version,p.url]],pilot:true})
  let mode=0
  const buttons=['Detailed Study','Rapid Revision','Clinical Reference'].map((name,j)=>{
   const b=add(bar,'button',name)
   b.onclick=()=>{mode=j;render();dlg.scrollTop=0}
   return b
  })
  const input=add(bar,'input','')
  input.placeholder='Search passages'
  input.setAttribute('aria-label',input.placeholder)
  input.oninput=render
  add(bar,'button','Close').onclick=()=>dlg.close()
  const key='atlas.reader.'+i
  function render(){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(mode===j)))
   body.replaceChildren()
   nav.replaceChildren()
   add(nav,'summary','Chapter contents')
   add(body,'h1',by(i)[1])
   add(body,'small',mode===2?'Clinical guidance locked pending independent review. Only source-checked teaching examples appear below.':'Educational preview · Independent clinical review pending')
   if(mode===1&&p)add(body,'h3',p.question)
   const seen=new Map()
   function link([label,url]){
    if(!/^https:\/\//i.test(url))return
    const a=add(body,'a',label)
    a.href=url;a.target='_blank';a.rel='noopener noreferrer'
    seen.set(url,label)
   }
   let total=0
   names.forEach((name,n)=>{
    const list=rows.filter(r=>r.n===n&&(mode===0||r.pilot||mode===1&&n===8)&&norm(name+' '+r.h+' '+r.t).includes(norm(input.value)))
    if(!list.length&&!(n===9&&seen.size))return
    total+=list.length
    const title=add(body,'h2',name)
    const b=add(nav,'button',name)
    b.onclick=()=>{title.scrollIntoView();try{localStorage.setItem(key,String(n))}catch{}}
    try{if(localStorage.getItem(key)===String(n))b.textContent+=' · last opened'}catch{}
    for(const r of list){
     add(body,'h3',r.h)
     if(r.pilot)add(body,'small',p.scope+' · Draft checked '+p.checked+' · '+p.locator)
     add(body,'p',r.t)
     r.refs.forEach(link)
    }
    if(n===9)for(const [url,label] of seen)link([label,url])
   })
   if(!total)add(body,'p',mode===2?'No eligible teaching passage for this selection.':'No matching passages.')
  }
  render()
  dlg.showModal()
 }
}
const hook='function organizeStudy(i){'
const block='/* reader-preview */\n'+reader.toString()+'\n'+hook+'\n reader(i,'+JSON.stringify(pilots).replace(/</g,'\\u003c')+')\n'
const files=['index.html','standalone.html'].map(n=>path.join(root,n))
const html=files.map(f=>{
 const h=fs.readFileSync(f,'utf8')
 if(!h.includes(hook)||h.includes('/* reader-preview */'))throw Error('Run apply-navigation first')
 const out=h.replace(hook,()=>block)
 new Function(out.match(/<script>([\s\S]*?)<\/script>/)[1])
 return out
})
files.forEach((f,j)=>fs.writeFileSync(f,html[j]))
