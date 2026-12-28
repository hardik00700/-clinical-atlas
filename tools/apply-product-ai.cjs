'use strict'
const fs=require('node:fs'),path=require('node:path'),{root}=require('./catalog.cjs')
function patchAiHtml(h,logic,view){
 const block='/* atlas-product-ai-start */\n'+logic.trimEnd()+'\n'+view.trimEnd()+'\n/* atlas-product-ai-end */\n'
 const re=/\/\* atlas-product-ai-start \*\/[\s\S]*?\/\* atlas-product-ai-end \*\/\n?/
 if(re.test(h))h=h.replace(re,()=>block)
 else{const a=h.indexOf('function askView(){'),b=h.indexOf('function manual(){',a);if(a<0||b<0)throw Error('Unknown Ask AI renderer');h=h.slice(0,a)+block+h.slice(b)}
 const style='<style id="productAiStyle">.atlasAiActions{justify-content:flex-start;gap:8px}.atlasAiActions button{min-height:40px}.atlasAiPassage .plain{overflow-wrap:anywhere;line-height:1.65;margin-bottom:12px}.atlasAiPassage small{letter-spacing:0;text-transform:none}#answers .atlasAiPassage h2{font-size:25px}@media(max-width:540px){.atlasAiActions button{flex:1 1 auto}}</style>'
 const styleRE=/<style id="productAiStyle">[\s\S]*?<\/style>/
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else h=h.replace('<header class="productHeader">',style+'\n<header class="productHeader">')
 return h
}
if(require.main===module){const file=path.join(root,'index.html'),h=patchAiHtml(fs.readFileSync(file,'utf8'),fs.readFileSync(path.join(__dirname,'product-ai.js'),'utf8'),fs.readFileSync(path.join(__dirname,'product-ai-view.js'),'utf8'));new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)}
module.exports={patchAiHtml}
