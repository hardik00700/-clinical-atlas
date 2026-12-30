// Presentation-only emphasis of complete existing sentences. No generated medical claims.
// An automatic study aid, not clinical verification, priority grading or a prescribing rule.
function studyFocusSelection8(blocks){
 const cues=[
  [8,/\b(?:do not|must not|never|contraindicat\w*|unsafe)\b/i],
  [8,/\b(?:do not|must not|never|avoid|contraindicat\w*|urgent\w*|urgency|prompt\w*|emergency|red flags?|life[- ]threatening|immediate\w*|warning signs?|danger signs?|requires? prompt)\b/i],
  [6,/\b(?:diagnostic criteria|defined as|distinguish\w*|diagnos\w*|exclud\w*|confirm\w*|hallmark|first[- ]line|preferred|recommends?|indicat\w*|criteria|threshold|classif\w*|staging)\b/i],
  [4,/\b(?:risk factors?|risk of|monitor\w*|screen\w*|follow[- ]up|complication\w*|initial|treat\w*|mechanism|pathophysiology|assess\w*|differential|reassess\w*|recogniz\w*|recognis\w*|specimen|sampling|imaging|culture|review|stabiliz\w*|stabilis\w*)\b/i],
  [5,/(?:[≥≤<>]|\b\d+(?:\.\d+)?\s*(?:mg\/dl|mmol\/l|mmhg|hours?|days?|weeks?|months?|%|mL|mg|µg)\b)/i]
 ];
 const segmenter=typeof Intl!=='undefined'&&typeof Intl.Segmenter==='function'?new Intl.Segmenter('en',{granularity:'sentence'}):null
 if(!segmenter)return [] // Never guess sentence boundaries on unsupported runtimes.
 const count=s=>s.trim().split(/\s+/).filter(Boolean).length
 const total=blocks.reduce((n,b)=>n+count(b),0);if(total<8)return []
 const candidates=[]
 blocks.forEach((text,block)=>{
  const segments=[...segmenter.segment(text)].map(({index,segment})=>({index,segment}))
  for(const {index,segment} of segments){
   const s=segment.trim(),words=count(s);if(words<6||words>44||!s)continue
   // Avoid question stems, references, trailing fragments and isolated numbers.
   if(/\?$/.test(s)||/^(?:references?|sources?|answer\s*:|https?:\/\/)/i.test(s))continue
   const start=index+segment.indexOf(s),end=start+s.length,score=cues.reduce((a,[w,re])=>a+(re.test(s)?w:0),0)
   if(!score)continue
   candidates.push({block,start,end,words,score})
  }
 })
 // Favor stronger, shorter whole statements and maintain restrained density.
 candidates.sort((a,b)=>b.score-a.score||Math.abs(a.words-22)-Math.abs(b.words-22)||a.block-b.block||a.start-b.start)
 let used=0;const chosen=[],max=total>=125?2:1,budget=Math.max(20,Math.floor(total*.36))
 for(const c of candidates){
  if(chosen.length===max)break
  if(used+c.words>budget&&chosen.length)continue
  if(c.words>budget&&total>50)continue
  if(chosen.some(x=>x.block===c.block))continue
  chosen.push(c);used+=c.words
 }
 return chosen.sort((a,b)=>a.block-b.block||a.start-b.start)
}
function markStudyFocus8(container){
 const blocks=[...container.querySelectorAll('p,li')],texts=blocks.map(x=>x.textContent)
 for(const {block,start,end} of studyFocusSelection8(texts)){
  const node=blocks[block],text=texts[block]
  // Only generated plain-text paragraph/list nodes: preserve any existing links or markup.
  if(node.children.length||node.textContent!==text)continue
  const mark=document.createElement('mark');mark.className='studyFocusMark8';mark.textContent=text.slice(start,end)
  node.replaceChildren(document.createTextNode(text.slice(0,start)),mark,document.createTextNode(text.slice(end)))
 }
}
if(typeof module==='object'&&module.exports)module.exports={studyFocusSelection8}
