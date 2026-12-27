'use strict'
// Structural staging only. No model output or external research automatically enters app data.
const fs=require('node:fs'),path=require('node:path'),{snapshot,root}=require('./catalog.cjs'),{fields}=require('./framework.cjs'),schema=require('../quality/schema.json')
const args=process.argv.slice(2),stage=args.includes('--stage'),paths=args.filter(x=>x!=='--stage')
if(!paths.length)throw Error('Usage: node tools/import-research.cjs [--stage] FILE.json [...]')
const app=snapshot(),topics=new Map(app.topics.map(t=>[t.id,t])),sectionIds=new Set(schema.sections.map(x=>x.id)),refs=new Map(Object.entries(app.refs)),seen=new Set()
const normalize=x=>x.normalize('NFKC').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const safeText=x=>typeof x==='string'&&x.trim()&&!/^(todo|tbd|undefined|null|n\/a)$/i.test(x.trim())&&!/<\/?script\b|\u0000/i.test(x)
const keyOK=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]+$/.test(x)&&!['__proto__','prototype','constructor'].includes(x)
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)
const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
const records=paths.map(file=>{const input=path.resolve(file);if(path.extname(input).toLowerCase()!=='.json'||fs.statSync(input).size>2000000)throw Error('Expected JSON file under 2 MB');return JSON.parse(fs.readFileSync(input,'utf8').replace(/^\uFEFF/,''))})
for(const r of records){
 if(!obj(r)||Object.keys(r).some(k=>!['mode','id','title','related','refs','rows'].includes(k)))throw Error('Invalid record keys')
 const t=topics.get(r.id)
 if(!t||seen.has(r.id))throw Error('Unknown or duplicate catalog ID '+r.id)
 seen.add(r.id)
 if(r.mode!==(t.chapter?'append':'new'))throw Error('ID '+r.id+' requires '+(t.chapter?'append, never replace':'new'))
 if(!safeText(r.title)||!Array.isArray(r.related)||new Set(r.related).size!==r.related.length||r.related.some(k=>!topics.has(k)||k===r.id)||!obj(r.refs)||!Array.isArray(r.rows)||!r.rows.length)throw Error('Invalid metadata for '+r.id)
 if(r.mode==='append'&&r.title!==t.chapter.title)throw Error('Preserve existing chapter title for append '+r.id)
 for(const [k,v] of Object.entries(r.refs)){
  if(!keyOK(k)||!Array.isArray(v)||v.length!==2||!safeText(v[0])||typeof v[1]!=='string')throw Error('Invalid source '+k)
  const u=new URL(v[1]);if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid HTTPS source '+k)
  if(refs.has(k)&&JSON.stringify(refs.get(k))!==JSON.stringify(v))throw Error('Source collision '+k)
  refs.set(k,v)
 }
}
const reviewDir=path.join(root,'research-import','review')
for(const r of records){
 const t=topics.get(r.id),headings=new Set((t.chapter?.rows||[]).map(p=>normalize(p[0]))),passages=new Set((t.chapter?.rows||[]).map(p=>normalize(p[1]))),groups=new Set()
 for(const row of r.rows){
  if(!obj(row)||Object.keys(row).some(k=>!['section','heading','text','sources','verifiedOn','reviewStatus','fields','group','outline'].includes(k))||(row.outline!==undefined&&(!Number.isInteger(row.outline)||row.outline<1||row.outline>15))||!safeText(row.heading)||!safeText(row.text)||!sectionIds.has(row.section)||!Number.isInteger(row.group)||row.group<1||row.group>15||!validDate(row.verifiedOn)||!['draft','source-reviewed'].includes(row.reviewStatus)||!Array.isArray(row.fields)||new Set(row.fields).size!==row.fields.length||row.fields.some(k=>!fields.has(k))||!Array.isArray(row.sources)||!row.sources.length||new Set(row.sources).size!==row.sources.length||row.sources.some(k=>!refs.has(k)||(!Object.hasOwn(app.refs,k)&&!Object.hasOwn(r.refs,k))))throw Error('Invalid row '+r.id+' '+row?.heading)
  const h=normalize(row.heading),p=normalize(row.text)
  if(!h||!p||headings.has(h)||passages.has(p))throw Error('Duplicate heading or passage '+r.id+' '+row.heading)
  headings.add(h);passages.add(p);groups.add(row.group)
 }
 if(r.mode==='new'&&(groups.size!==15||r.rows.length<24))throw Error('New chapter needs at least 24 substantive rows and all 15 groups: '+r.id)
 if(r.mode==='new'&&!Object.values(r.refs).some(x=>x[1]===t.url))throw Error('Include catalog source for '+r.id+': '+t.url)
 if(stage&&fs.existsSync(path.join(reviewDir,'research-'+r.id+'.json')))throw Error('Existing review record; reconcile manually '+r.id)
 console.log(JSON.stringify({id:r.id,name:t.name,mode:r.mode,rows:r.rows.length,groups:[...groups].sort((a,b)=>a-b),draftRows:r.rows.filter(x=>x.reviewStatus==='draft').length,status:'structure only; human evidence review pending'}))
}
if(stage){
 fs.mkdirSync(reviewDir,{recursive:true})
 for(const r of records)fs.writeFileSync(path.join(reviewDir,'research-'+r.id+'.json'),JSON.stringify(r,null,2)+'\n',{flag:'wx'})
 console.log('Staged '+records.length+' record(s). Existing chapter content was not changed.')
}else console.log('Dry-run only; no files changed.')
