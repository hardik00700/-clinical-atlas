'use strict'
const fs=require('node:fs'),path=require('node:path'),{snapshot,root}=require('./catalog.cjs'),schema=require('../quality/schema.json'),{fields}=require('./framework.cjs')
const args=process.argv.slice(2)
if(!args.length)throw Error('Specify one or more content JSON files')
const records=args.map(arg=>JSON.parse(fs.readFileSync(path.resolve(root,arg),'utf8').replace(/^\uFEFF/,'')))
const s=snapshot(),ids=new Set(s.topics.map(x=>x.id)),sectionKeys=new Set(schema.sections.map(x=>x.id)),refs={...s.refs},seen=new Set()
// Preflight the entire batch before changing either build.
for(const record of records){
 if(!ids.has(record.id)||seen.has(record.id)||!record.title||!Array.isArray(record.related)||!record.related.every(i=>ids.has(i))||!Array.isArray(record.rows)||!record.rows.length)throw Error('Unknown/duplicate topic or missing content '+record.id)
 seen.add(record.id)
 for(const [k,r] of Object.entries(record.refs)){
  if(!r[0]||new URL(r[1]).protocol!=='https:')throw Error('Invalid source '+k)
  if(refs[k]&&JSON.stringify(refs[k])!==JSON.stringify(r))throw Error('Source key collision '+k)
  refs[k]=r
 }
}
for(const record of records){
 const used=new Set(),groups=new Set(),headings=new Set()
 for(const row of record.rows){
  if(!sectionKeys.has(row.section)||!row.heading||headings.has(row.heading)||!row.text||!row.sources?.length||!row.sources.every(k=>refs[k])||!/^\d{4}-\d{2}-\d{2}$/.test(row.verifiedOn)||!['draft','source-reviewed','clinician-reviewed'].includes(row.reviewStatus))throw Error('Incomplete or duplicate row '+record.id+' '+row.heading)
  if(row.group!==undefined){
   if(!Number.isInteger(row.group)||row.group<1||row.group>15)throw Error('Invalid reading section '+row.heading)
   groups.add(row.group)
  }
  if(row.outline!==undefined&&(!Number.isInteger(row.outline)||row.outline<1||row.outline>15))throw Error('Invalid 15-section outline '+row.heading)
  if(row.fields!==undefined&&(!Array.isArray(row.fields)||new Set(row.fields).size!==row.fields.length||row.fields.some(k=>!fields.has(k))))throw Error('Invalid curriculum field '+record.id+' '+row.heading)
  headings.add(row.heading);used.add(row.section)
 }
 if(groups.size&&groups.size!==15)console.warn('Partial reading groups: '+record.id+' ('+groups.size+'/15)')
 if(used.size!==sectionKeys.size)console.warn('Partial validation sections for '+record.id+'; gaps remain visible')
}
const builds=['index.html','standalone.html'].map(f=>{
 const file=path.join(root,f);let h=fs.readFileSync(file,'utf8')
 for(const record of records){
  const chapter={title:record.title,related:record.related,rows:record.rows.map(r=>[r.heading,r.text,r.sources]),sectionMeta:record.rows.map(({section,verifiedOn,reviewStatus,fields,group,outline})=>({section,verifiedOn,reviewStatus,fields,group,...(outline===undefined?{}:{outline})}))}
  const start='/* atlas-content-'+record.id+'-start */',end='/* atlas-content-'+record.id+'-end */'
  const block=start+'\nObject.assign(refs6,'+JSON.stringify(record.refs)+')\nchapters['+record.id+']='+JSON.stringify(chapter)+'\n'+end
  const a=h.indexOf(start),b=h.indexOf(end)
  if(a>=0&&b>a)h=h.slice(0,a)+block+h.slice(b+end.length)
  else if(a<0&&b<0&&h.includes('const trail6='))h=h.replace('const trail6=',()=>block+'\nconst trail6=')
  else throw Error('App structure changed '+record.id+' '+f)
 }
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])
 return {file,h}
})
for(const {file,h} of builds)fs.writeFileSync(file,h)
console.log('Applied '+records.length+' chapter(s): '+records.map(x=>x.id).join(', '))
