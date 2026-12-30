'use strict'
// Resumable, in-memory educational reading context. No network call or clinical data mutation.
let productJourneyReturn=null
function productDisclosureKey(d){const row=d.closest('.passage8')?.id||'';return row+'|'+(d.querySelector(':scope > summary')?.textContent.trim()||'')}
function captureProductReader(){
 const detail=$('detail'),library=detail?.closest('.library')
 return [active,query,field,mode,scrollY,$('results')?.scrollTop||0,current7,detail?.querySelector('.find8')?.value||'',!!library?.classList.contains('focus8'),[...(detail?.querySelectorAll('.readerOutline8[open],.readerSupplement8[open],.passage8 details[open]')||[])].map(productDisclosureKey),libraryScope]
}
function restoreProductReader(context){
 let y,listY,chapterFind,focus,disclosures
 ;[active,query,field,mode,y,listY,current7,chapterFind,focus,disclosures,libraryScope]=context
 const id=active
 show(0)
 const detail=$('detail'),find=detail?.querySelector('.find8')
 if(find&&chapterFind){find.value=chapterFind;find.dispatchEvent(new Event('input'))}
 if(focus&&!detail?.closest('.library')?.classList.contains('focus8'))[...detail.querySelectorAll('.titleActions8 button')].find(b=>b.textContent==='Focus reading')?.click()
 for(const d of detail?.querySelectorAll('.readerOutline8,.readerSupplement8,.passage8 details')||[])if(disclosures?.includes(productDisclosureKey(d)))d.open=true
 $('results').scrollTop=listY
 window.scrollTo(0,y)
 // Lazy related-resource disclosures may expand on the following frame.
 requestAnimationFrame(()=>{if(page===0&&active===id){$('results').scrollTop=listY;window.scrollTo(0,y)}})
}
function productJourneyPlan(id,paths,recallPool,questions,labels){
 const er=paths.findIndex(r=>r[0]===id),recall=recallPool.indexOf(id),mcq=questions.findIndex(r=>r[0]===id)
 return {emergency:er>=0?{tab:labels.indexOf('ER'),index:er}:null,recall:recall>=0?{tab:labels.indexOf('Recall'),index:recall}:null,mcq:mcq>=0?{tab:labels.includes('MCQs')?labels.indexOf('MCQs'):labels.indexOf('Recall'),index:mcq}:null}
}
function openProductJourney(kind,id){
 const target=productJourneyPlan(id,erCases,pool,quiz,tabs)[kind]
 if(!target||target.tab<0||active!==id)return
 if($('memo')&&$('memo').value!==(saved[active]||'')&&!confirm('Leave without saving this study note?'))return
 productJourneyReturn={tab:target.tab,context:captureProductReader()}
 if(kind==='recall'){deck=target.index;show(target.tab)}
 else if(kind==='emergency'){show(target.tab);em(target.index)}
 else if(kind==='mcq'){qi=target.index;show(target.tab);practise()}
 renderProductJourneyReturn()
 const destination=kind==='emergency'?$('ecase'):null
 const heading=destination?.querySelector('h2')||root.querySelector('h1')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 if(destination)destination.scrollIntoView({block:'start'});else window.scrollTo(0,0)
}
function renderProductJourneyReturn(){
 if(!productJourneyReturn||page!==productJourneyReturn.tab||$('productJourneyBack'))return
 const back=readerButton8('Return to chapter: '+by(productJourneyReturn.context[0])[1],()=>{
  const state=productJourneyReturn;if(!state)return
  productJourneyReturn=null;restoreProductReader(state.context)
 },'productJourneyBack')
 back.id='productJourneyBack';root.prepend(back)
}
function productReaderJourneys(id){
 const targets=productJourneyPlan(id,erCases,pool,quiz,tabs),row=readerNode8('div',undefined,'readerJourneys8')
 if(targets.recall)row.append(readerButton8('Topic recall',()=>openProductJourney('recall',id)))
 if(targets.mcq)row.append(readerButton8('Topic MCQ',()=>openProductJourney('mcq',id)))
 if(targets.emergency)row.append(readerButton8('Emergency pathway',()=>openProductJourney('emergency',id),'readerEmergency8'))
 else row.append(readerNode8('span','No dedicated emergency pathway','readerJourneyGap8'))
 return row
}
