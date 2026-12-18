'use strict'
const fs=require('node:fs'),path=require('node:path'),{snapshot,root}=require('./catalog.cjs'),schema=require('../quality/schema.json')
const arg=process.argv[2];if(!arg)throw Error('Specify content file, e.g. content/dengue.json')
const record=JSON.parse(fs.readFileSync(path.resolve(root,arg),'utf8').replace(/^\uFEFF/,''))
const s=snapshot(),ids=new Set(s.topics.map(x=>x.id)),keys=new Set(schema.sections.map(x=>x.id))
if(!ids.has(record.id)||!record.title||!record.related.every(i=>ids.has(i)))throw Error('Unknown topic or related ID')
const used=new Set()
for(let row of record.rows){
 if(!keys.has(row.section)||!row.heading||!row.text||!row.sources?.length||!row.sources.every(k=>record.refs[k]||s.refs[k])||!/^\d{4}-\d{2}-\d{2}$/.test(row.verifiedOn)||!['draft','source-reviewed','clinician-reviewed'].includes(row.reviewStatus))throw Error('Incomplete row '+row.heading)
 if(row.group!==undefined&&(!Number.isInteger(row.group)||row.group<1||row.group>15))throw Error('Invalid reading section '+row.heading)
 used.add(row.section)
}
if(used.size!==keys.size)console.warn('Partial chapter; unresolved sections remain visible in validation')
for(let [k,r] of Object.entries(record.refs)){if(!r[0]||new URL(r[1]).protocol!=='https:')throw Error('Invalid source '+k);if(s.refs[k]&&JSON.stringify(s.refs[k])!==JSON.stringify(r))throw Error('Source key collision '+k)}
const chapter={title:record.title,related:record.related,rows:record.rows.map(r=>[r.heading,r.text,r.sources]),sectionMeta:record.rows.map(({section,verifiedOn,reviewStatus,fields,group})=>({section,verifiedOn,reviewStatus,fields,group}))}
const start='/* atlas-content-'+record.id+'-start */',end='/* atlas-content-'+record.id+'-end */'
const block=start+'\nObject.assign(refs6,'+JSON.stringify(record.refs)+')\nchapters['+record.id+']='+JSON.stringify(chapter)+'\n'+end
for(let f of ['index.html','standalone.html']){
 const file=path.join(root,f);let h=fs.readFileSync(file,'utf8')
 let a=h.indexOf(start),b=h.indexOf(end)
 if(a>=0&&b>a)h=h.slice(0,a)+block+h.slice(b+end.length)
 else if(h.includes('const trail6='))h=h.replace('const trail6=',()=>block+'\nconst trail6=')
 else throw Error('App structure changed')
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])
 fs.writeFileSync(file,h)
}
console.log('Applied '+record.id+'; '+used.size+' structured fields')

