'use strict'
const fs=require('node:fs'),path=require('node:path'),{root,snapshot}=require('./catalog.cjs'),{ids,validateFocus}=require('./focus-100.cjs')
const source=fs.readFileSync(path.join(__dirname,'focus-library.js'),'utf8').trimEnd()
function patchFocusHtml(h){
 const swap=(old,value)=>{if(h.includes(value))return;if(!h.includes(old)||h.indexOf(old)!==h.lastIndexOf(old))throw Error('Missing/ambiguous focus anchor '+old.slice(0,100));h=h.replace(old,()=>value)}
 const block='/* atlas-focus-library-start */\nconst focusTopicIds=new Set('+JSON.stringify(ids)+')\n'+source+'\n/* atlas-focus-library-end */\n'
 const re=/\/\* atlas-focus-library-start \*\/[\s\S]*?\/\* atlas-focus-library-end \*\/\n/
 if(re.test(h))h=h.replace(re,()=>block);else swap('let active=101,query=',block+'let active=101,query=')
 swap("function go(i){active=i;query=field=mode='';","function go(i){libraryScope=isCoreTopic(i)?'core':'archive';active=i;query=field=mode='';")
 swap('<h1>Clinical library</h1><p>565 study topics &nbsp; · &nbsp; 160 ICMR workflows &nbsp; · &nbsp; 565 recall cards</p>','<h1>Clinical library</h1><p>${scopeNotice()}</p>')
 swap('</button></div><div class="filters row"><input id=find','</button></div>${libraryScopeControls()}<div class="filters row"><input id=find')
 swap('...new Set(catalog.map(x=>x[0]))','...new Set(scopedTopics().map(x=>x[0]))')
 swap('<option value="">All topics</option><option>Ward essentials','<option value="">All in collection</option><option>Ward essentials')
 swap('<button onclick="go(101)">Reset</button>','<button onclick="resetLibraryScope()">Reset</button>')
 swap('let a=catalog.filter(([s,n,i,v,u,d])','let a=scopedTopics().filter(([s,n,i,v,u,d])')
 swap("a.length+' topics'","a.length+' / '+(libraryScope==='core'?100:465)+' topics'")
 swap('Try a shorter term or reset the filters.','Try a shorter term, reset the filters or switch collections.')
 // Recall and quizzes retain the original indices for direct cross-topic journeys.
 swap('function recall(){let i=pool[deck],','function recall(){const indices=studyIndices(pool,x=>x);deck=currentStudyIndex(indices,deck);let i=pool[deck],')
 swap('<button class=primary onclick="practise()">Try 12 clinical MCQs →</button></div><article><small>${deck+1} / ${pool.length}', '<button class=primary onclick="practise()">Clinical MCQs →</button></div>${learningScopeControls(\'recall\')}<article><small>${indices.indexOf(deck)+1} / ${indices.length}')
 swap('deck=(deck+pool.length-1)%pool.length;recall()', 'deck=stepStudyIndex(studyIndices(pool,x=>x),deck,-1);recall()')
 swap('deck=(deck+1)%pool.length;recall()', 'deck=stepStudyIndex(studyIndices(pool,x=>x),deck,1);recall()')
 swap('function practise(){let [i,q,yes,b,c,why]=quiz[qi];','function practise(){const indices=studyIndices(quiz,x=>x[0]);if(!indices.length){root.innerHTML=\'<h1>Clinical questions</h1>\'+learningScopeControls(\'mcq\')+\'<p>No original MCQs in this collection yet.</p><button onclick="show(3)">Recall cards</button>\';renderProductJourneyReturn();return}qi=currentStudyIndex(indices,qi);let [i,q,yes,b,c,why]=quiz[qi];')
 swap('<button onclick="show(3)">Recall cards</button></div><article><small>Original practice · ${qi+1} / ${quiz.length}', '<button onclick="show(3)">Recall cards</button></div>${learningScopeControls(\'mcq\')}<article><small>Original practice · ${indices.indexOf(qi)+1} / ${indices.length}')
 swap('qi=(qi+1)%quiz.length;practise()', 'qi=stepStudyIndex(studyIndices(quiz,x=>x[0]),qi,1);practise()')
 const style='<style id="focusLibraryStyle">.focusScope{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px;align-items:center}.focusScope button{border:1px solid #bacdd2;min-height:40px;padding:8px 15px;font-weight:600;background:#fff;color:#345261;border-radius:9px}.focusScope button[aria-pressed=true]{background:#d9eee9;color:#124f48;border-color:#7db8ac}.focusScope button:focus-visible{outline:2px solid #167d74;outline-offset:2px}@media(max-width:540px){.focusScope button{flex:1;min-height:44px}}</style>'
 const styleRE=/<style id="focusLibraryStyle">[\s\S]*?<\/style>/
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else swap('<header class="productHeader">',style+'\n<header class="productHeader">')
 return h
}
if(require.main===module){validateFocus(snapshot());for(const f of ['index.html','standalone.html']){const file=path.join(root,f),h=patchFocusHtml(fs.readFileSync(file,'utf8'));new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)}}
module.exports={patchFocusHtml}
