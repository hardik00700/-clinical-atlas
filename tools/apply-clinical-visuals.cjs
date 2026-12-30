'use strict'
// Clinical visual supplements: deterministic data, no network calls or clinical text modifications.
const fs=require('node:fs'),path=require('node:path'),{root,snapshot}=require('./catalog.cjs'),{readerSection8}=require('./outline.cjs')
function loadVisuals(s=snapshot()){
 const list=JSON.parse(fs.readFileSync(path.join(root,'quality/clinical-visuals.json'),'utf8').replace(/^\uFEFF/,''))
 const ids=new Set()
 for(const v of list){
  const t=s.topics.find(t=>t.id===v.topic),keys=new Set(t?.chapter?.rows.flatMap(r=>r[2])||[])
  if(!/^[a-z][a-z0-9-]+$/.test(v.id)||ids.has(v.id)||!Number.isInteger(v.outline)||v.outline<1||v.outline>15||!v.title||!v.caption||!v.sources?.length||!v.sources.every(k=>keys.has(k)&&s.refs[k])||!t?.chapter?.rows.some((r,j)=>readerSection8(t.chapter.sectionMeta?.[j]||{},r[0])+1===v.outline))throw Error('Invalid or orphan visual: '+v.id)
  ids.add(v.id)
  if(['flow','map'].includes(v.kind)){if(v.steps?.length<2||v.steps?.length>6||!v.steps?.every(n=>typeof n.label==='string'&&n.label&&typeof n.detail==='string'&&n.detail))throw Error('Invalid steps '+v.id)}
  else if(v.kind==='ecg'){if(!['vf','chb','hyperk-peaked','sinus-brady','st-elevation','vt-wide'].includes(v.trace)||!/schematic/i.test(v.caption)||!/(not a patient ECG|not a calibrated strip)/i.test(v.caption))throw Error('Missing ECG safeguards '+v.id)}
  else if(v.kind==='media'){const m=v.media;if(!m?.creator||!m.title||!m.license||!/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(m.page)||!/^https:\/\/creativecommons\.org\/licenses\/(by|by-sa)\/[\d.]+\/$/.test(m.licenseUrl)||!/^\d{4}-\d{2}-\d{2}$/.test(m.checkedOn)||m.access!=='external link only; original unchanged')throw Error('Unverified media metadata '+v.id)}
  else throw Error('Unsupported visual kind '+v.id)
 }
 return list.map(v=>({...v,sourceLinks:v.sources.map(k=>s.refs[k])}))
}
function patchVisuals(h,list){
 const blockStart='/* atlas-clinical-visuals-start */',blockEnd='/* atlas-clinical-visuals-end */'
 const code=blockStart+'\nconst clinicalVisuals8='+JSON.stringify(list).replace(/</g,'\\u003c')+'\n'+fs.readFileSync(path.join(root,'tools/clinical-visuals.js'),'utf8')+'\n'+blockEnd+'\n'
 const re=/\/\* atlas-clinical-visuals-start \*\/[\s\S]*?\/\* atlas-clinical-visuals-end \*\/\n?/
 const anchor='function renderReader8(i){'
 if(re.test(h))h=h.replace(re,()=>code);else if(h.includes(anchor))h=h.replace(anchor,()=>code+anchor);else throw Error('Missing reader anchor')
 const hook='if(!words.length)appendClinicalVisuals8(section,i,n+1);'
 const before='for(const r of items)section.append(passage(r));'
 // Move figures in front of the prose so learners see the relevant visual when entering a section.
 if(h.includes(hook))h=h.replace(hook,'')
 if(!h.includes(before))throw Error('Missing clinical visual placement anchor')
 h=h.replace(before,()=>hook+before)
 return h
}
if(require.main===module){
 const list=loadVisuals()
 const builds=['index.html','standalone.html'].map(f=>{const file=path.join(root,f),h=patchVisuals(fs.readFileSync(file,'utf8'),list);new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);return {file,h}})
 for(const {file,h} of builds)fs.writeFileSync(file,h)
 console.log('Applied '+list.length+' clinical visual supplements across '+new Set(list.map(v=>v.topic)).size+' topics')
}
module.exports={loadVisuals,patchVisuals}
