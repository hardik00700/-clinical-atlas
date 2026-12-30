function askView(){
 root.innerHTML=`<h1>Ask the library</h1><p>Search stored educational passages offline. Optional local Ollama ranks those same passages; it never writes a medical answer.</p><article><label>Scope <select id=scope><option value="-1">Search Core 100</option><option value="-2">Search Archive · 465</option><option value="-3">Search full library</option>${[['Core 100',true],['Archive',false]].map(([label,core])=>'<optgroup label="'+label+'">'+catalog.filter(x=>isCoreTopic(x[2])===core).sort((a,b)=>a[1].localeCompare(b[1])).map(x=>`<option value="${x[2]}">${esc(x[1])}</option>`).join('')+'</optgroup>').join('')}</select></label><textarea rows=3 maxlength=350 id=question spellcheck=false autocomplete=off placeholder="e.g. asthma diagnostic criteria" aria-label="General study query"></textarea><div class="row atlasAiActions"><button class=primary id=ask>Find passages</button> <button id=askLocal>Rank with local Ollama</button> <button id=example>Try example</button></div><div class=note>General educational queries only. No personal or patient details. The local app sends only stored public passages and matched study terms to Ollama, not your original query, records or notes. Results are not clinical approval or patient-specific prescribing.</div></article><div id=answers role=status aria-live=polite></div>`
 const queryInput=$('question'),scopeInput=$('scope'),out=$('answers'),localButton=$('askLocal')
 let generation=0
 if(!globalThis.atlasAiCorpus)globalThis.atlasAiCorpus=atlasAiPublicPassages({topics:catalog.map(x=>({id:x[2],name:x[1],subject:x[0],summary:detailsOf(x[2]),chapter:chapters[x[2]],url:x[4]})),rx,meds,labs,emergency:erCases})
 const aliases=Object.fromEntries([...productAliasIndex()].map(([id,a])=>[id,[...a].join(' ')]))
 $('example').onclick=()=>{scopeInput.value='158';queryInput.value='asthma diagnostic criteria'}
 function sourceLinks(r){
  if(r.kind==='chapter')return ref6(r.source)
  if(['rx','lab','emergency'].includes(r.kind))return rl(r.source)+' · '+source(r.topic)
  return link(r.source,'Stored source')+' · '+source(r.topic)
 }
 function card(r,label){
  return `<article class=atlasAiPassage><small>${esc(label)} · ${esc(r.label)}</small><h2>${esc(r.name)}</h2><div class=plain>${esc(r.body)}</div>${['rx','med'].includes(r.kind)?'<div class=note>'+rxWarning+'</div>':''}<p>${sourceLinks(r)}</p>${goto(r.topic,'Full lesson')}</article>`
 }
 const render=(list,message,label='Keyword match')=>{out.innerHTML='<div class=note>'+esc(message)+'</div>'+list.map(x=>card(x,label)).join('')}
 async function run(useModel){
  const ticket=++generation,parsed=atlasAiStudyQuery(queryInput.value);localButton.disabled=false
  if(!parsed.ok){out.textContent=parsed.reason;return}
  const scope=+scopeInput.value,corpus=globalThis.atlasAiCorpus
  const selected=scope===-1?corpus.filter(r=>isCoreTopic(r.topic)):scope===-2?corpus.filter(r=>!isCoreTopic(r.topic)):corpus
  const matches=atlasAiRank(selected,parsed.terms,scope<0?-1:scope,aliases)
  if(!matches.length){out.textContent='No matching stored passage. Try another term or change topic scope.';return}
  render(matches.slice(0,4),'Keyword matches from the stored library. Check relevance and cited sources; not a medical recommendation.')
  if(innerWidth<=720){out.tabIndex=-1;out.focus({preventScroll:true});window.scrollTo({top:Math.max(0,out.getBoundingClientRect().top+scrollY-12),behavior:'instant'})}
  if(!useModel)return
  const terms=atlasAiPublicTerms(matches,parsed.terms)
  if(!terms.length){render(matches.slice(0,4),'No safe matching public terms for a model request; displaying offline results.');return}
  localButton.disabled=true;render(matches.slice(0,4),'Local Ollama is ranking the stored passages. Offline matches remain available.')
  try{
   const {id}=await api('ask',{terms,ids:matches.map(x=>x.key)})
   if(ticket!==generation||!out.isConnected)return
   if(!Number.isInteger(id)||id<1||id>matches.length){render(matches.slice(0,4),'No supported passage selected by Ollama. Showing keyword matches only.');return}
   render([matches[id-1]],'Ollama selected a stored passage. This is not generated clinical advice; verify relevance and sources.','Local model selection')
   const d=document.createElement('details');d.append(readerNode8('summary','Other keyword matches'));const body=document.createElement('div');body.innerHTML=matches.filter((_,j)=>j!==id-1).slice(0,3).map(x=>card(x,'Keyword match')).join('');d.append(body);out.append(d)
  }catch{if(ticket===generation&&out.isConnected)render(matches.slice(0,4),'Local Ollama unavailable or busy. Showing offline keyword matches only.')}
  finally{if(ticket===generation&&localButton.isConnected)localButton.disabled=false}
 }
 $('ask').onclick=()=>run(false);localButton.onclick=()=>run(true)
}
