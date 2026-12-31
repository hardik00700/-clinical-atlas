'use strict'
// Released universal reader, tested directly; no generated pilot/draft injection.
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url'),{snapshot}=require('../tools/catalog.cjs'),{launchBrowser}=require('./browser-fixture.cjs')
;(async()=>{
 const b=await launchBrowser(),catalog=snapshot(),claimCounts=require('../tools/apply-reader-polish.cjs').readerClaimSummary(require('../tools/check-evidence.cjs').loadClaims(catalog))
 try{for(const width of [390,820,1366]){
  const page=await b.newPage({viewport:{width,height:850},colorScheme:width===820?'dark':'light'}),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(pathToFileURL(path.resolve(__dirname,'../standalone.html')).href)
  for(const id of [158,208,218,127,645,100,1309,631,135,115,618,1047,1048,1066,1305,1044,1116,159,114,501,600,214,213,249,96,215,1043,613,0,1,101,149]){
   await page.evaluate(id=>go(id),id);await page.getByRole('button',{name:'Detailed study',exact:true}).click()
   const count=catalog.topics.find(t=>t.id===id).chapter?.rows.length
   const matched=claimCounts[id]?.current||0,display=page.locator('.readerClaimStatus8');assert.equal(await display.count(),1);assert.match(await display.innerText(),matched?new RegExp('^'+matched+' matching limited claim-check record'):/^No matching limited claim-check records/);assert(await page.locator('.readerWarning8').isVisible());
   if([158,101,149].includes(id)){await page.getByRole('button',{name:'Chapter sources',exact:true}).click();assert.equal(await page.locator('#readerSection8-14 h3').evaluate(e=>document.activeElement===e),true);assert(await page.locator('#readerSection8-14 .references8 a').count()>0)}
   if(count){assert.equal(await page.locator('.readerBody8 .passage8').count(),count);const highlights=page.locator('.studyFocusMark8');assert(await highlights.count()>0,'Missing study emphasis '+id);assert.equal(await page.locator('.case8 .studyFocusMark8').count(),0);const found=await highlights.first().evaluate(e=>({text:e.textContent,row:e.closest('.passage8').id}));const topic=catalog.topics.find(t=>t.id===id);assert(topic.chapter.rows[Number(found.row.slice(4))][1].includes(found.text),'Highlighted text must be exactly from source passage');
    if(id===100){const btn=page.getByRole('button',{name:'Study highlights',exact:true});assert.equal(await btn.getAttribute('aria-pressed'),'true');const before=await highlights.first().evaluate(e=>e.parentElement.textContent);await btn.click();assert.equal(await btn.getAttribute('aria-pressed'),'false');assert.equal(await page.locator('.reader8').getAttribute('data-highlights'),'off');assert.equal(await highlights.first().evaluate(e=>e.parentElement.textContent),before);await btn.click();assert.equal(await btn.getAttribute('aria-pressed'),'true');}
   }else assert.equal(await page.locator('.studyFocusMark8').count(),0)
   const visuals=require('../tools/apply-clinical-visuals.cjs').loadVisuals(catalog).filter(v=>v.topic===id);assert.equal(await page.locator('.clinicalVisual8').count(),visuals.length);for(const v of visuals){const f=page.locator('[data-visual="'+v.id+'"]');assert(await f.isVisible());assert.equal(await f.locator('figcaption').innerText(),v.caption);assert.equal(await f.evaluate((e,n)=>e.closest('section').id==='readerSection8-'+(n-1),v.outline),true);if(v.kind==='ecg')assert.equal(await f.locator('svg[role=img]').count(),1);if(v.kind==='media'){assert.equal(await f.locator('img').count(),0);assert.equal(await f.locator('.visualMediaLink8').getAttribute('href'),v.media.page)}await f.locator('summary').click();assert(await f.locator('.sources8 a:visible').count()>0);await f.locator('summary').click()}
   if(id===100){await page.getByRole('button',{name:'Diagrams ('+visuals.length+')',exact:true}).click();assert(await page.locator('.visualIndex8').evaluate(e=>e.open));await page.locator('.visualIndex8').getByRole('button',{name:visuals[0].title,exact:true}).click();assert.equal(await page.locator('[data-visual="'+visuals[0].id+'"]').evaluate(e=>document.activeElement===e),true)}
   if([158,208,218,127,645,100,1309,631,135,115,618,1047,1048,1066,1305,1044,1116,159,114,501,600,214,213,249,96,215,1043,613,0,1].includes(id)){assert.equal(await page.locator('.readerBody8 .readerGroup8').count(),[1048,1066].includes(id)?15:16);assert((await page.locator('.readerStatus8').last().innerText()).includes('15/15 headings with passages'))}
   if(!count)assert((await page.locator('.readerStatus8').last().innerText()).includes('Brief overview'))
   assert.equal(await page.locator('.passage8 a:visible').count(),0,'Links must be collapsed within passages')
   if(count){const source=page.locator('.passage8 .sources8 > summary').first();await source.click();assert(await page.locator('.passage8 .sources8[open] a[href^=https]:visible').count()>0);await source.click()}
   for(const name of ['Rapid revision','Clinical reference','Detailed study']){
    await page.getByRole('button',{name,exact:true}).click();assert(await page.locator('.readerBody8 .passage8').count()>0)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal page overflow at '+width+' '+id+' '+name)
   }
   const mark=page.locator('.readMark8').first();await mark.click();assert.equal(await mark.getAttribute('aria-pressed'),'true');await page.evaluate(id=>go(id),id);assert.equal(await page.locator('.readMark8').first().getAttribute('aria-pressed'),'true');await page.locator('.readMark8').first().click()
   const currentTheme=await page.locator('.reader8').getAttribute('data-theme');await page.getByRole('button',{name:currentTheme==='dark'?'Light mode':'Dark mode',exact:true}).click();assert.notEqual(await page.locator('.reader8').getAttribute('data-theme'),currentTheme)
   await page.getByRole('button',{name:'Focus reading',exact:true}).click();assert(await page.locator('.library > aside').isHidden());await page.getByRole('button',{name:'Show library',exact:true}).click();assert(await page.locator('.library > aside').isVisible())
  }
  assert.deepEqual(errors,[]);await page.close();console.log('PASS universal reader at '+width+' px: modes, source disclosure, progress, focus, theme and no overflow')
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
