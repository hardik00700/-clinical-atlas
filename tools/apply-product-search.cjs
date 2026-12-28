'use strict'
// Single, idempotent patch for both standalone and desktop builds. No medical dataset mutations.
const fs=require('node:fs'),path=require('node:path'),{root}=require('./catalog.cjs')
const source=fs.readFileSync(path.join(__dirname,'product-search.js'),'utf8').trimEnd()
function patchSearchHtml(h,source){
 const swap=(old,value)=>{if(h.includes(old)){if(h.indexOf(old)!==h.lastIndexOf(old))throw Error('Ambiguous search patch anchor');h=h.replace(old,()=>value)}else if(!h.includes(value))throw Error('Missing search patch anchor: '+old.slice(0,80))}
 const rankOld="let [s,n,i]=x,alias=norm(synonyms[i]||''),t=norm(n),body=indexedStudy(i).body\nreturn [x,!words.every(w=>body.includes(w))?-1:q?(t===q||alias.split(' ').includes(q)?100:t.startsWith(q)?70:t.includes(q)?50:words.filter(w=>t.includes(w)).length*5):0]"
 swap(rankOld,'return [x,rankProductTopic(q,x)]')
 swap('<small id=count></small>','<small id=count role=status aria-live=polite></small>')
 swap('listing(true)}}listing()','listing(true)}}\n$(\'find\').onkeydown=e=>{if(e.key===\'Enter\'&&!e.isComposing){e.preventDefault();const first=$(\'results\').querySelector(\'button\')||$(\'studyTools\').querySelector(\'button\');first?.click()}};listing()')
 swap('onclick="active=${i};listing();if(innerWidth<=1080)$(\'detail\').scrollIntoView({block:\'start\'})"','data-topic="${i}" ${active===i?\'aria-current="true"\':\'\'} onclick="openProductTopic(${i})"')
 swap("let which=$('results').querySelector('.on');if(which.offsetTop-$('results').offsetTop>240)$('results').scrollTop=which.offsetTop-$('results').offsetTop-90","let list=$('results'),which=list.querySelector('.on');if(which&&(reset||which.offsetTop<list.scrollTop||which.offsetTop+which.offsetHeight>list.scrollTop+list.clientHeight))list.scrollTop=Math.max(0,which.offsetTop-4)")
 const start='/* atlas-product-search-start */',end='/* atlas-product-search-end */',block=start+'\n'+source.trimEnd()+'\n'+end+'\n'
 const re=/\/\* atlas-product-search-start \*\/[\s\S]*?\/\* atlas-product-search-end \*\/\n?/
 if(re.test(h))h=h.replace(re,()=>block);else swap('function listing(reset=false){',block+'function listing(reset=false){')
 const style='<style id="productSearchStyle">#results button{overflow-wrap:anywhere}#results button[aria-current=true]{font-weight:700}#results button:focus-visible,#find:focus-visible{outline:2px solid #167d74;outline-offset:-2px}#studyTools button{overflow-wrap:anywhere}#detail h2:focus-visible{outline:2px solid #167d74;outline-offset:3px}@media(max-width:1080px){.library:has(.reader8)>aside #results{max-height:118px}.library>aside #results{max-height:118px}.library>aside #results button{padding:9px 10px;min-height:40px}}</style>'
 const styleRE=/<style id="productSearchStyle">[\s\S]*?<\/style>/
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else swap('<header class="productHeader">',style+'\n<header class="productHeader">')
 return h
}
if(require.main===module)for(const name of ['index.html','standalone.html']){
 const file=path.join(root,name),h=patchSearchHtml(fs.readFileSync(file,'utf8'),source)
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)
}
module.exports={patchSearchHtml}
