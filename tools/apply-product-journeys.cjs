'use strict'
const fs=require('node:fs'),path=require('node:path'),{root}=require('./catalog.cjs')
function patchJourneyHtml(h,source){
 const swap=(old,value)=>{if(value.includes(old)&&h.includes(value))return;if(h.includes(old)){if(h.indexOf(old)!==h.lastIndexOf(old))throw Error('Ambiguous journey patch anchor');h=h.replace(old,()=>value)}else if(!h.includes(value))throw Error('Missing journey patch anchor: '+old.slice(0,100))}
 const start='/* atlas-product-journeys-start */',end='/* atlas-product-journeys-end */',block=start+'\n'+source.trimEnd()+'\n'+end+'\n'
 const re=/\/\* atlas-product-journeys-start \*\/[\s\S]*?\/\* atlas-product-journeys-end \*\/\n?/
 if(re.test(h))h=h.replace(re,()=>block);else swap('function jump6(i){',block+'function jump6(i){')
 swap("trail6.push([active,query,field,mode,scrollY,$('results').scrollTop])","trail6.push(captureProductReader())")
 swap("let y,s;[active,query,field,mode,y,s]=trail6.pop();show(0);$('results').scrollTop=s;window.scrollTo(0,y)","restoreProductReader(trail6.pop())")
 swap("returnEntity={active,query,field,mode,view:current7,y:scrollY,listY:$('results').scrollTop}","returnEntity={active,context:captureProductReader()}")
 const oldEntityReturn=/active=state\.active;query=state\.query;field=state\.field;mode=state\.mode;current7=state\.view;show\(0\)\r?\n  \$\('results'\)\.scrollTop=state\.listY;window\.scrollTo\(0,state\.y\)/
 const entityStart=h.indexOf('function visitEntity(target)'),entityEnd=h.indexOf('root.prepend(back)',entityStart)
 if(entityStart<0||entityEnd<0)throw Error('Missing entity return renderer')
 const entity=h.slice(entityStart,entityEnd),patched=entity.replace(oldEntityReturn,'restoreProductReader(state.context)')
 if(!patched.includes('restoreProductReader(state.context)')||patched.includes('query=state.query'))throw Error('Unpatched entity return context')
 if(patched!==entity)h=h.slice(0,entityStart)+patched+h.slice(entityEnd)
 swap("reader.append(top,controls);const hits=matchesStudy(i)","reader.append(top,controls,productReaderJourneys(i));const hits=matchesStudy(i)")
 if(!h.includes('function desktop(i){if(productJourneyReturn&&i!==productJourneyReturn.tab)productJourneyReturn=null;'))swap('function desktop(i){','function desktop(i){if(productJourneyReturn&&i!==productJourneyReturn.tab)productJourneyReturn=null;')
 swap("Teaching pathway · ${k+1} / ${erCases.length}</small><h2>${n}</h2>","Teaching pathway · ${k+1} / ${erCases.length}</small><h2>${n}</h2><div class=note>Existing educational sequence, not an independently approved or complete clinical protocol. Verify current institutional guidance.</div>")
 // Preserve source return after next/previous recall, and after advancing original MCQs.
 swap("Questions are original learning exercises. They are not recalled examination papers.</p>`}","Questions are original learning exercises. They are not recalled examination papers.</p>`;renderProductJourneyReturn()}")
 swap("${source(i)}`})}","${source(i)}`});renderProductJourneyReturn()}")
 const style='<style id="productJourneyStyle">.reader8 .readerJourneys8{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px clamp(16px,3vw,38px);border-bottom:1px solid var(--line)}.reader8 .readerJourneys8 button{font-size:13px;padding:7px 10px;min-height:34px;color:var(--accent)}.reader8 .readerJourneyGap8{font-size:12px;color:var(--muted)}.reader8 .readerEmergency8{border-color:var(--warn);color:var(--warn)!important}.productJourneyBack{position:sticky;top:8px;z-index:30;margin-bottom:12px;min-height:36px;max-width:100%;white-space:normal;overflow-wrap:anywhere}.productJourneyBack+#ecase,#ecase{scroll-margin-top:64px}.reader8 .readerJourneys8 button:focus-visible,.productJourneyBack:focus-visible{outline:2px solid #167d74;outline-offset:3px}@media(max-width:540px){.reader8 .readerJourneys8{padding:9px 14px;gap:6px}.reader8 .readerJourneys8 button{min-height:40px;font-size:12px}}</style>'
 const styleRE=/<style id="productJourneyStyle">[\s\S]*?<\/style>/
 if(styleRE.test(h))h=h.replace(styleRE,()=>style);else swap('<header class="productHeader">',style+'\n<header class="productHeader">')
 return h
}
if(require.main===module){
 const source=fs.readFileSync(path.join(__dirname,'product-journeys.js'),'utf8')
 for(const f of ['index.html','standalone.html']){const file=path.join(root,f),h=patchJourneyHtml(fs.readFileSync(file,'utf8'),source);new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]);fs.writeFileSync(file,h)}
}
module.exports={patchJourneyHtml}
