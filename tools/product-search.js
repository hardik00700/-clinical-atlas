'use strict'
// Search presentation only. All aliases below already occur in the original catalog synonyms.
// Keep multiword aliases intact instead of interpreting each word as an exact abbreviation.
const productPhraseAliases={101:['blood pressure'],1310:['high potassium'],1311:['low potassium'],213:['diabetes type 1'],214:['diabetes type 2']}
let productAliases
function searchHasPhrase(text,phrase){return (' '+text+' ').includes(' '+phrase+' ')}
function productAliasIndex(){
 if(productAliases)return productAliases
 productAliases=new Map()
 const add=(id,value)=>{
  const a=norm(value);if(!a)return
  if(!productAliases.has(id))productAliases.set(id,new Set())
  productAliases.get(id).add(a)
 }
 for(const [id,flat] of Object.entries(synonyms)){
  let rest=norm(flat)
  for(const phrase of productPhraseAliases[id]||[]){const key=norm(phrase);if(searchHasPhrase(rest,key)){add(+id,key);rest=(' '+rest+' ').replace(' '+key+' ',' ').trim()}}
  for(const token of rest.split(' ').filter(Boolean))add(+id,token)
 }
 for(const [label,id] of titles6)add(id,label)
 return productAliases
}
// Scores are lexical retrieval priorities, not relevance to a patient's diagnosis.
function productSearchRank(q,title,aliases,body){
 if(!q)return 0
 const words=q.split(' '),terms=title.split(' ')
 if(title===q)return 1000
 if(aliases.includes(q))return 950
 if(searchHasPhrase(title,q))return title.startsWith(q+' ')?850:800
 if(aliases.some(x=>searchHasPhrase(x,q)))return 760
 if(words.every(w=>terms.includes(w)))return 650
 if(words.every(w=>terms.some(t=>t===w||(w.length>=3&&t.startsWith(w)))))return 550
 const haystack=title+' '+aliases.join(' ')+' '+body
 if(!words.every(w=>w.length<=3?searchHasPhrase(haystack,w):haystack.includes(w)))return -1
 if(searchHasPhrase(body,q))return 100
 return 10+words.filter(w=>terms.includes(w)).length*5
}
function rankProductTopic(q,x){
 const [,name,id]=x
 return productSearchRank(q,norm(name),[...(productAliasIndex().get(id)||[])],q?indexedStudy(id).body:'')
}
function openProductTopic(id){
 active=id;listing()
 const heading=$('detail').querySelector('h2')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 if(innerWidth<=1080)$('detail').scrollIntoView({block:'start'})
}
