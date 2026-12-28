'use strict'
// Shared browser/server retrieval over existing public medical content only. No model authorship.
function atlasAiNorm(s){return String(s||'').toLowerCase().replaceAll('ae','e').replaceAll('oe','e').replace(/[^a-z0-9]+/g,' ').trim()}
function atlasAiPublicPassages(data){
 const out=[]
 const add=(topic,kind,index,label,body,source,section='')=>{if(typeof body==='string'&&body.trim())out.push({key:topic.id+':'+kind+':'+index,topic:topic.id,name:topic.name,subject:topic.subject,kind,index,label,body,source,section})}
 const summaries=['Clinical presentation','Tests and diagnosis','Treatment overview','Pathophysiology']
 const outlines=['Definition and classification','Epidemiology','Etiology and risk factors','Pathophysiology','Disease progression','Clinical features and examination findings','Diagnostic criteria and investigations','Differential diagnosis','Severity assessment and clinical scores','Management and treatment','Emergency management and red flags','Complications','Prognosis and follow-up','Prevention and screening','Clinical guidelines and references']
 for(const t of data.topics){
  if(t.chapter?.rows?.length)t.chapter.rows.forEach(([label,body,keys],j)=>{const m=t.chapter.sectionMeta?.[j]||{};const section=outlines[m.outline-1]||m.section||'';add(t,'chapter',j,label,body,keys,section)})
  else t.summary.slice(0,4).forEach((body,j)=>add(t,'brief',j,summaries[j],body,t.url))
  data.rx.forEach((r,j)=>{if(String(r[0]).split(' ').includes(String(t.id)))add(t,'rx',j,r[1],r.slice(2,6).join('\n'),r[6])})
  data.meds.forEach((r,j)=>{if(r[0]===t.id)add(t,'med',j,r[1],r[3],r[4]||t.url)})
  data.labs.forEach((r,j)=>{if(r[3]===t.id)add(t,'lab',j,r[0],r.slice(1,3).join('\n'),'e58 e59 newmed3')})
  data.emergency.forEach((r,j)=>{if(r[0]===t.id)add(t,'emergency',j,r[1],r.slice(2,6).join('\n'),r[6])})
 }
 return out
}
function atlasAiStudyQuery(raw){
 const q=String(raw||'').trim(),n=atlasAiNorm(q)
 if(q.length<3||q.length>350)return {ok:false,reason:'Enter a short general study query.'}
 // Conservative educational-only screening; no promise to detect every identifier.
 if(/\b(my|mine|me|i have|i am|patient|patient named|patient id|mrn|medical record|phone|address|email|prescribe for|dose for me|treat me|what should i take|i took|i feel|myself)\b/i.test(q)||/\b\d{1,3}\s*[- ]?\s*(?:year|yr)s?\s*[- ]?\s*old\b/i.test(q)||/\b\d{1,3}\s*\/\s*[mf]\b/i.test(q)||/\b\d{7,}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(q))return {ok:false,reason:'This library cannot assess an individual or prescribe. Remove personal or case details and search a general study concept.'}
 const stop=new Set('what which where when for how with the can are you that should have does when and will this why is of in on to about explain tell give me a an as or by please study general compare'.split(' '))
 const terms=[...new Set(n.split(' ').filter(w=>w.length>=2&&!stop.has(w)))].slice(0,12)
 return terms.length?{ok:true,terms}:{ok:false,reason:'Enter a medical study term.'}
}
function atlasAiWord(text,w){return (' '+text+' ').includes(' '+w+' ')}
function atlasAiRank(records,terms,scope=-1,aliases={}){
 return records.filter(r=>scope===-1||r.topic===scope).map(r=>{
  const title=atlasAiNorm(r.name+' '+(aliases[r.topic]||'')),heading=atlasAiNorm(r.label),section=atlasAiNorm(r.section),body=atlasAiNorm(r.body)
  const match=(s,w)=>w.length<=3?atlasAiWord(s,w):s.includes(w)
  let score=0,hit=0
  for(const w of terms){const a=match(title,w),b=match(heading,w),c=match(body,w),d=match(section,w);if(a||b||c||d)hit++;score+=(a?3:0)+(b?7:0)+(c?2:0)+(d?9:0)}
  return {r,score:hit?score+3*hit:-1}
 }).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score||a.r.topic-b.r.topic||a.r.key.localeCompare(b.r.key)).slice(0,8).map(x=>x.r)
}
function atlasAiPublicTerms(records,terms){
 const words=new Set(records.flatMap(r=>atlasAiNorm([r.name,r.subject,r.label,r.section,r.body].join(' ')).split(' ')))
 return [...new Set(terms)].filter(w=>/^[a-z]{2,30}$/.test(w)&&words.has(w)).slice(0,8)
}
function atlasAiModelRequest(input,corpus){
 if(!input||Object.keys(input).sort().join(',')!=='ids,terms'||!Array.isArray(input.ids)||!Array.isArray(input.terms)||input.ids.length<1||input.ids.length>8||input.terms.length<1||input.terms.length>8||new Set(input.ids).size!==input.ids.length||new Set(input.terms).size!==input.terms.length)throw Error('Invalid public passage request')
 const map=new Map(corpus.map(r=>[r.key,r]))
 const selected=input.ids.map(id=>{if(typeof id!=='string'||!map.has(id))throw Error('Unknown public passage');return map.get(id)})
 const safe=atlasAiPublicTerms(selected,input.terms)
 if(safe.length!==input.terms.length||safe.some((x,i)=>x!==input.terms[i]))throw Error('Only matched public study terms are allowed')
 const prompt='Select the single stored educational passage most relevant to the public study terms. Return JSON integer id only; use 0 if none answers. Do not generate treatment or other text.\nStudy terms: '+safe.join(', ')+'\n'+selected.map((r,i)=>(i+1)+'. '+(r.name+' / '+r.section+' / '+r.label+' / '+r.body).slice(0,750)).join('\n')
 return {prompt,count:selected.length}
}
if(typeof module==='object'&&module.exports)module.exports={atlasAiNorm,atlasAiPublicPassages,atlasAiStudyQuery,atlasAiRank,atlasAiPublicTerms,atlasAiModelRequest}
