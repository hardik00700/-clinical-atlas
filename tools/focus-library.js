// Phase 1 presentation only. Archived topics retain their original IDs and records.
let libraryScope='core'
const isCoreTopic=id=>focusTopicIds.has(id)
function inLibraryScope(id,scope=libraryScope){return scope==='core'?isCoreTopic(id):!isCoreTopic(id)}
function scopedTopics(){return catalog.filter(x=>inLibraryScope(x[2]))}
function setLibraryScope(scope){
 if(!['core','archive'].includes(scope))return
 if($('memo')&&$('memo').value!==(saved[active]||'')&&!confirm('Leave without saving this study note?'))return
 libraryScope=scope;query=field=mode='';active=scope==='core'?101:undefined
 atlas()
}
function resetLibraryScope(){query=field=mode='';active=libraryScope==='core'?101:undefined;atlas()}
function libraryScopeControls(){return '<div class="focusScope" role="group" aria-label="Study library collection">'+
 [['core','Core 100'],['archive','Archive · 465']].map(([k,label])=>'<button type="button" data-scope="'+k+'" aria-pressed="'+(libraryScope===k)+'" onclick="setLibraryScope(\''+k+'\')">'+label+'</button>').join('')+'</div>'}
function scopeNotice(){return libraryScope==='core'?'Priority study collection · NEET-PG & internship':'Preserved reference topics · development paused'}
function studyIndices(records,topic){return records.map((r,j)=>inLibraryScope(topic(r))?j:-1).filter(j=>j>=0)}
function currentStudyIndex(indices,j){return indices.includes(j)?j:indices[0]}
function stepStudyIndex(indices,j,step){return indices[(indices.indexOf(j)+step+indices.length)%indices.length]}
function chooseLearningScope(scope,view){libraryScope=scope;view==='mcq'?practise():recall()}
function learningScopeControls(view){return '<div class="focusScope" role="group" aria-label="Learning collection">'+[['core','Core 100'],['archive','Archive · 465']].map(([k,label])=>'<button type="button" aria-pressed="'+(libraryScope===k)+'" onclick="chooseLearningScope(\''+k+'\',\''+view+'\')">'+label+'</button>').join('')+'</div>'}
