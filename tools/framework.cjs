'use strict'
const fs=require('node:fs'),path=require('node:path')
const groups=fs.readFileSync(path.join(__dirname,'../DISEASE_SCHEMA.md'),'utf8').split(/^# /m).slice(1,19).map((block,i)=>{
 const title=block.split('\n')[0].trim()
 const items=block.split('\n').filter(x=>x.startsWith('|')).slice(2).map(line=>{
  const [,label,detail]=line.split('|').map(x=>x.trim())
  if(!label||!detail)throw Error(line)
  return {key:(i+1)+'.'+label,label,detail}
 })
 return {title,items}
})
const fields=new Set(groups.flatMap(g=>g.items.map(x=>x.key)))
if(groups.length!==18||fields.size!==310)throw Error('Review changed curriculum')
function inventory(t,errors){
 const linked={}
 for(const [index,m] of (t.chapter?.sectionMeta||[]).entries()){
  if(m.fields===undefined)continue
  if(!Array.isArray(m.fields)||m.fields.some(x=>!fields.has(x))||new Set(m.fields).size!==m.fields.length){
   errors.push({where:t.id,problem:'Invalid curriculum mapping'})
   continue
  }
  if(m.reviewStatus==='draft')continue
  for(const key of m.fields)(linked[key]??=[]).push(index)
 }
 return {linked,unmapped:fields.size-Object.keys(linked).length}
}
module.exports={groups,fields,inventory}
