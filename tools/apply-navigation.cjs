'use strict'
const fs=require('node:fs'),path=require('node:path'),{root,snapshot}=require('./catalog.cjs'),{validate}=require('./validate.cjs'),schema=require('../quality/schema.json')
let report=validate(snapshot())
if(report.errors.length)throw Error('Fix data validation errors first')
let coverage=Object.fromEntries(report.coverage.map(t=>[t.id,schema.sections.map(x=>['missing','overview','candidate'].indexOf(t.sections[x.id].status))]))
let block=fs.readFileSync(path.join(__dirname,'navigation.js'),'utf8').replace('/* atlas-navigation-start: generated coverage and navigation, no clinical content */','/* atlas-navigation-start: generated coverage and navigation, no clinical content */\nconst curriculum7='+JSON.stringify(require('./framework.cjs').groups)+'\nconst coverageLabels7='+JSON.stringify(schema.sections.map(x=>x.label))+'\nconst coverage7='+JSON.stringify(coverage)+'\n').replace('/* atlas-navigation-end */',()=>{const {readerSections8,readerSection8}=require('./outline.cjs');return 'const readerSections8='+JSON.stringify(readerSections8)+'\n'+readerSection8.toString()+'\n'+fs.readFileSync(path.join(__dirname,'study-highlights.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'reader.js'),'utf8')+'\n/* atlas-navigation-end */'})
for(let f of ['index.html','standalone.html']){
 let file=path.join(root,f),h=fs.readFileSync(file,'utf8')
 let re=/\/\* atlas-navigation-start:[\s\S]*?\/\* atlas-navigation-end \*\//
 if(re.test(h))h=h.replace(re,()=>block)
 else{if(!h.includes('function desktop(i){')||!h.includes('wikify6(i);saveStudy(i);'))throw Error('App structure changed')
 h=h.replace('function desktop(i){',()=>block+'\nfunction desktop(i){').replace('wikify6(i);saveStudy(i);','saveStudy(i);enrichEntities(i);')}
 h=h.replace('wikify6(i);saveStudy(i);enrichEntities(i);','saveStudy(i);enrichEntities(i);')
 h=h.replace("if(innerWidth<721)$('detail').scrollIntoView()","if(innerWidth<=1080)$('detail').scrollIntoView({block:'start'})")
 // Regenerating the reader also replaces its UX wrappers; reapply exact tested patches.
 if(h.includes('productReaderPolishStyle')){const {readerClaimSummary,patchReaderHtml}=require('./apply-reader-polish.cjs');h=patchReaderHtml(h,readerClaimSummary(require('./check-evidence.cjs').loadClaims(snapshot())))}
 if(fs.existsSync(path.join(root,'quality/clinical-visuals.json'))){const {loadVisuals,patchVisuals}=require('./apply-clinical-visuals.cjs');h=patchVisuals(h,loadVisuals())}
 if(h.includes('atlas-product-journeys-start'))h=require('./apply-product-journeys.cjs').patchJourneyHtml(h,fs.readFileSync(path.join(__dirname,'product-journeys.js'),'utf8'))
 new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1])
 fs.writeFileSync(file,h)
}
console.log('Updated navigation in both V7 builds')
