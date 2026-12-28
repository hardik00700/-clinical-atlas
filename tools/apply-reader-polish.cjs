'use strict'
// Build a status display from exact ledger identities only; no source or chapter edits.
const fs=require('node:fs'),path=require('node:path'),{root,snapshot}=require('./catalog.cjs'),{loadClaims}=require('./check-evidence.cjs')
function readerClaimSummary(records){
 const map={}
 for(const r of records){
  const s=map[r.topic]||={current:0,stale:0,latest:null}
  if(r.identityStatus.startsWith('current')){s.current++;if(!s.latest||r.checkedOn>s.latest)s.latest=r.checkedOn}else s.stale++
 }
 return map
}
function patchReaderHtml(h,summary){
 const swap=(old,value)=>{if(h.includes(old)){if(h.indexOf(old)!==h.lastIndexOf(old))throw Error('Ambiguous reader patch anchor');h=h.replace(old,()=>value)}else if(!h.includes(value))throw Error('Missing reader patch anchor: '+old.slice(0,100))}
 const begin='/* atlas-reader-evidence-start */',end='/* atlas-reader-evidence-end */'
 const block=begin+'\nconst productReaderClaimSummary='+JSON.stringify(summary)+'\n'+end+'\n'
 const re=/\/\* atlas-reader-evidence-start \*\/[\s\S]*?\/\* atlas-reader-evidence-end \*\/\n?/
 if(re.test(h))h=h.replace(re,()=>block);else swap('function renderReader8(i){',block+'function renderReader8(i){')
 swap('Last source review ','Latest recorded source review ')
 const from="top.append(readerNode8('p',status+' | '+represented.size+'/15 headings with passages (not a completeness score)','readerStatus8'),readerNode8('p',ch?"
 const to=`const review=productReaderClaimSummary[i]||{current:0,stale:0,latest:null}
 const reviewLine=readerNode8('div',undefined,'readerEvidence8')
 const reviewText=readerNode8('span',review.current?review.current+' matching limited claim-check record'+(review.current===1?'':'s')+(review.latest?' · Latest '+review.latest:''):'No matching limited claim-check records','readerClaimStatus8')
 reviewText.title='Recorded selected-claim checks only. Not a review of the whole topic or clinician approval.'
 if(review.stale)reviewText.textContent+=' · '+review.stale+' stale; reassessment needed'
 const sourceJump=readerButton8('Chapter sources',()=>{if(search.value){search.value='';draw()}const section=$('readerSection8-14'),heading=section?.querySelector('h3');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}section?.scrollIntoView({block:'start'})},'readerSourceJump8')
 reviewLine.append(reviewText,sourceJump)
 top.append(readerNode8('p',status+' | '+represented.size+'/15 headings with passages (not a completeness score)','readerStatus8'),reviewLine,readerNode8('p',ch?`
 swap(from,to)
 swap("progress.setAttribute('aria-label','Sections marked as read');const main=", "progress.setAttribute('aria-label','Sections marked as read');readLabel.setAttribute('role','status');readLabel.setAttribute('aria-live','polite');const main=")
 swap("+'/310 headings linked)'","+'/310 fields linked)'")
 const style='<style id="productReaderPolishStyle">.reader8 .readerEvidence8{display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;margin:9px 0 0;font-size:13px;line-height:1.5;color:var(--muted)}.reader8 .readerSourceJump8{font-size:13px;padding:6px 10px;color:var(--accent);min-height:34px;white-space:normal}.reader8 .readerClaimStatus8{color:var(--muted)}.reader8 .find8::placeholder{color:var(--muted);opacity:1}.reader8 button:focus-visible,.reader8 summary:focus-visible,.reader8 .find8:focus-visible,.reader8 h3:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.reader8 .readMark8{min-height:32px}@media(max-width:540px){.reader8 .readerSourceJump8{font-size:12px;min-height:36px}.reader8 .readerEvidence8{font-size:12px}.reader8 .readerTop8 h2{overflow-wrap:anywhere}.reader8 .readMark8{min-height:40px}}</style>'
 const styleRE=/<style id="productReaderPolishStyle">[\s\S]*?<\/style>/
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else swap('<header class="productHeader">',style+'\n<header class="productHeader">')
 return h
}
if(require.main===module){
 const summary=readerClaimSummary(loadClaims(snapshot()))
 for(const f of ['index.html','standalone.html']){const file=path.join(root,f),h=patchReaderHtml(fs.readFileSync(file,'utf8'),summary);new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)}
}
module.exports={readerClaimSummary,patchReaderHtml}
