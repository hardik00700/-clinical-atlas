'use strict'
// Synthetic, educational-only browser smoke test. No patient/record content or external requests.
const assert=require('node:assert/strict'),{launchBrowser,startDesktop,standaloneURL}=require('./browser-fixture.cjs')
const asthmaClaimChecks=require('../tools/apply-reader-polish.cjs').readerClaimSummary(require('../tools/check-evidence.cjs').loadClaims(require('../tools/catalog.cjs').snapshot()))[158]?.current||0
async function noOverflow(page,label){
 const dimensions=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}))
 assert(dimensions.scroll<=dimensions.width+1,`${label}: horizontal overflow ${dimensions.scroll} > ${dimensions.width}`)
}
async function capture(page,name){
 if(process.env.ATLAS_BROWSER_SCREENSHOTS!=='log')return
 // Bound log size and publish only a screenshot of the synthetic learning view, never an address/token or records.
 let jpg=await page.screenshot({type:'jpeg',quality:45,animations:'disabled',fullPage:false})
 if(jpg.length>65000)jpg=await page.screenshot({type:'jpeg',quality:25,animations:'disabled',fullPage:false})
 if(jpg.length>65000){console.log('ATLAS_SCREENSHOT_SKIPPED '+name+' exceeds 65KB limit');return}
 const encoded=jpg.toString('base64'),size=2500,total=Math.ceil(encoded.length/size)
 for(let i=0;i<total;i++)console.log(`ATLAS_JPEG ${name} ${i+1}/${total} ${encoded.slice(i*size,(i+1)*size)}`)
}
async function navButton(page,name){
 const button=page.locator('#nav button').filter({hasText:new RegExp('^'+name+'$')}).first()
 if(!await button.isVisible()){const summary=page.locator('#nav .productMenu > summary');assert(await summary.isVisible(),`Missing destination ${name}`);await summary.click()}
 await button.click()
}
async function smoke(browser,url,variant,width){
 const page=await browser.newPage({viewport:{width,height:850},colorScheme:'light'}),errors=[]
 try{
  page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',route=>{const u=new URL(route.request().url());return u.protocol==='file:'||u.protocol==='data:'||u.protocol==='blob:'||u.hostname==='127.0.0.1'?route.continue():route.abort()})
  await page.goto(url);await page.locator('#find').waitFor();await page.locator('#count').waitFor();await noOverflow(page,variant+' home '+width)
  assert.equal(await page.locator('#results button').count(),100);assert.equal(await page.locator('[data-scope="core"]').getAttribute('aria-pressed'),'true')
  await page.locator('[data-scope="archive"]').click();assert.equal(await page.locator('#results button').count(),465)
  await page.locator('#find').fill('low potassium');assert.equal(await page.locator('#results button').first().getAttribute('data-topic'),'1311')
  await page.locator('[data-scope="core"]').click();assert.equal(await page.locator('#results button').count(),100)
  assert.equal(await page.locator('#find').inputValue(),'')
  await page.evaluate(()=>go(1311));assert.equal(await page.locator('[data-scope="archive"]').getAttribute('aria-pressed'),'true');assert.match(await page.locator('#detail h2').first().innerText(),/hypokalaemia/i)
  await page.locator('[data-scope="core"]').click()
  const primary=page.locator('#nav > button'),menu=page.locator('#nav .productMenu > summary'),improved=await menu.count()>0
  assert(await primary.count()>=3);assert(await primary.first().isVisible())
  if(improved){
   await menu.click();assert(await page.locator('.productMenu[open]').count()===1);await noOverflow(page,variant+' menu '+width)
   const bounds=await page.locator('.productMenuPanel').boundingBox();assert(bounds&&bounds.x>=-1&&bounds.x+bounds.width<=width+1,variant+' menu clips viewport')
   await page.keyboard.press('Escape');assert.equal(await page.locator('.productMenu[open]').count(),0)
  }
  if(width!==820)await capture(page,`${variant}-${width}-home-light`)
  for(const [query,id] of [['blood pressure',101],['high potassium',1310],['COPD',159],['CKD',115],['MI',100],['rifapentine noninferiority',6]]){await page.locator('#find').fill(query);assert.equal(await page.locator('#results button').first().getAttribute('data-topic'),String(id),query+' top result');assert.equal(await page.locator('#results button').first().getAttribute('aria-current'),'true')}
  await page.locator('#find').fill('zzzznomatch');assert.equal(await page.locator('#results button').count(),0);assert.match(await page.locator('#detail h2').innerText(),/no matching topic/i)
  await page.locator('#find').fill('asthma');await page.locator('#find').press('Enter');assert.match(await page.locator('#detail h2').first().innerText(),/asthma/i);
  const first=page.locator('#results button').first();await first.waitFor();assert.match(await first.innerText(),/asthma/i);await first.click()
  await page.locator('.readerBody8 .passage8').first().waitFor();assert.match(await page.locator('#detail h2').first().innerText(),/asthma/i)
  const expectedChecks=asthmaClaimChecks;assert.match(await page.locator('.readerClaimStatus8').innerText(),expectedChecks?new RegExp('^'+expectedChecks+' matching limited claim-check record'):/^No matching limited claim-check records/);await page.getByRole('button',{name:'Chapter sources',exact:true}).click();assert.equal(await page.locator('#readerSection8-14 h3').evaluate(e=>document.activeElement===e),true);assert(await page.locator('#readerSection8-14 .references8 a').count()>0)
  for(const mode of ['Detailed study','Rapid revision','Clinical reference']){await page.getByRole('button',{name:mode,exact:true}).click();assert(await page.locator('.readerBody8 .passage8').count()>0);await noOverflow(page,`${variant} ${width} ${mode}`)}
  await page.getByRole('button',{name:'Detailed study',exact:true}).click();const theme=await page.locator('.reader8').getAttribute('data-theme');if(theme!=='dark')await page.getByRole('button',{name:'Dark mode',exact:true}).click();assert.equal(await page.locator('.reader8').getAttribute('data-theme'),'dark');await noOverflow(page,variant+' dark '+width)
  if(width===820){await page.locator('.reader8').scrollIntoViewIfNeeded();await capture(page,`${variant}-${width}-reader-dark`)}
  await page.getByRole('button',{name:'Light mode',exact:true}).click();assert.notEqual(await page.locator('.reader8').getAttribute('data-theme'),'dark')
  // Pancreatitis: genuine chapter integration, visual links and study emphasis at each width.
  await page.evaluate(()=>go(619));await page.getByRole('button',{name:'Detailed study',exact:true}).click()
  assert.match(await page.locator('#detail h2').first().innerText(),/acute pancreatitis/i)
  assert.equal(await page.locator('[data-visual]').count(),9)
  assert(await page.locator('.studyFocusMark8').count()>0)
  const collection=page.locator('[data-visual="ap-collection-comparison"]')
  assert(await collection.isVisible());await collection.scrollIntoViewIfNeeded()
  assert.match(await collection.innerText(),/WON/);await noOverflow(page,variant+' pancreatitis '+width)
  if(variant==='standalone'&&width===390)await capture(page,'standalone-390-pancreatitis-collections')
  // Expanded tropical infections: verify visuals, licensed-link fallback, emphasis and no overflow.
  for(const [id,visual,count,mediaId] of [[0,'deng-phases',6,'deng-rash-photo'],[1,'mal-life-cycle',7,'mal-rings-micrograph']]){
   await page.evaluate(id=>go(id),id);await page.getByRole('button',{name:'Detailed study',exact:true}).click()
   assert.equal(await page.locator('[data-visual]').count(),count);assert(await page.locator('.studyFocusMark8').count()>0)
   assert.match(await page.locator('[data-visual="'+mediaId+'"] .visualMediaLink8').getAttribute('href'),/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
   const fig=page.locator('[data-visual="'+visual+'"]');assert(await fig.isVisible());await fig.scrollIntoViewIfNeeded();await noOverflow(page,variant+' '+visual+' '+width)
   if(variant==='standalone'&&width===390)await capture(page,'standalone-390-'+visual)
  }
  // Capture actual new clinical visuals in the same offline synthetic session.
  if((variant==='standalone'&&width===390)||(variant==='desktop'&&width===820)||(variant==='standalone'&&width===1366)){
   const [id,visual]=width===390?[218,'hypothyroid-patterns']:width===820?[100,'stemi-st-schematic']:[645,'anaphylaxis-abc-map'];
   await page.evaluate(id=>go(id),id);await page.getByRole('button',{name:'Detailed study',exact:true}).click()
   const figure=page.locator('[data-visual="'+visual+'"]');assert(await figure.isVisible());await figure.scrollIntoViewIfNeeded();await noOverflow(page,variant+' '+visual+' '+width);
   await capture(page,variant+'-'+width+'-'+visual)
   if(width===390){const emphasized=page.locator('.studyFocusMark8').first();assert(await emphasized.isVisible());await emphasized.scrollIntoViewIfNeeded();await capture(page,'standalone-390-study-highlights')}
  }
  await page.locator('#find').fill('anaphylaxis')
  await page.getByRole('button',{name:'Clinical reference',exact:true}).click()
  await page.locator('.find8').fill('adrenaline')
  await page.getByRole('button',{name:'Emergency pathway',exact:true}).click()
  assert.match(await page.locator('#ecase h2').innerText(),/anaphylaxis/i);assert.match(await page.locator('#ecase .note').first().innerText(),/not an independently approved or complete clinical protocol/i);assert(await page.locator('#ecase a[href^=https]').count()>0)
  await noOverflow(page,variant+' topic emergency '+width)
  const selectedEmergency=await page.locator('#ecase h2').boundingBox();assert(selectedEmergency&&selectedEmergency.y>=0&&selectedEmergency.y<850,variant+' selected emergency case must enter viewport');assert.equal(await page.locator('#ecase h2').evaluate(e=>document.activeElement===e),true)
  if(width===390)await capture(page,variant+'-390-topic-emergency')
  await page.locator('#productJourneyBack').click()
  assert.equal(await page.locator('#find').inputValue(),'anaphylaxis');assert.equal(await page.locator('.find8').inputValue(),'adrenaline');assert.equal(await page.getByRole('button',{name:'Clinical reference',exact:true}).getAttribute('aria-pressed'),'true')
  await page.getByRole('button',{name:'Topic recall',exact:true}).click()
  assert.match(await page.locator('article small').first().innerText(),/anaphylaxis/i)
  await page.getByRole('button',{name:'Next question',exact:false}).click();assert(await page.locator('#productJourneyBack').isVisible())
  await page.locator('#productJourneyBack').click();assert.equal(await page.locator('.find8').inputValue(),'adrenaline')
  await page.getByRole('button',{name:'Topic MCQ',exact:true}).click()
  await page.locator('[data-opt]').first().click();assert(await page.locator('#why').innerText());assert(await page.locator('#why a[href^=https]').count()>0)
  if(width===1366)await capture(page,variant+'-1366-topic-learning')
  await page.locator('#productJourneyBack').click();assert.equal(await page.locator('#find').inputValue(),'anaphylaxis')
  await page.locator('#find').fill('asthma');assert.equal(await page.locator('.readerJourneyGap8').innerText(),'No dedicated emergency pathway');assert.equal(await page.getByRole('button',{name:'Emergency pathway',exact:true}).count(),0)
  await page.getByRole('button',{name:'Detailed study',exact:true}).click()
  await navButton(page,improved?'Emergency':'ER');assert.match(await page.locator('h1').first().innerText(),/emergency/i);await noOverflow(page,variant+' emergency '+width)
  await navButton(page,improved?'Learning':'Recall');assert(await page.locator('h1').count()>0);assert.match(await page.locator('article small').first().innerText(),/\/ 100 ·/);await page.getByRole('button',{name:'Archive · 465',exact:true}).click();assert.match(await page.locator('article small').first().innerText(),/\/ 465 ·/);await page.getByRole('button',{name:'Core 100',exact:true}).click();await noOverflow(page,variant+' learning '+width)
  await navButton(page,'Calculators');assert.match(await page.locator('h1').first().innerText(),/calculator/i)
  if(variant==='desktop'){
   await navButton(page,'Ask AI')
   let calls=0,reply=1
   await page.route('**/ask',async route=>{
    calls++;const body=route.request().postDataJSON();assert.deepEqual(Object.keys(body).sort(),['ids','terms']);assert(body.ids.every(v=>/^\d+:(chapter|brief|rx|med|lab|emergency):\d+$/.test(v)));assert(body.terms.every(v=>/^[a-z]{2,30}$/.test(v)))
    if(reply<0)return route.fulfill({status:503,contentType:'application/json',body:'{}'})
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id:reply})})
   })
   await page.locator('#scope').selectOption('158');await page.locator('#question').fill('asthma diagnostic criteria');await page.locator('#ask').click()
   assert(await page.locator('#answers .atlasAiPassage').count()>0);assert(await page.locator('#answers a[href^=https]').count()>0);assert.equal(calls,0);if(width===390){await page.waitForFunction(()=>{const r=document.querySelector('#answers .atlasAiPassage')?.getBoundingClientRect();return r&&r.top>=-1&&r.top<innerHeight-60&&r.bottom>0},null,{timeout:4000})}
   await noOverflow(page,variant+' offline AI '+width)
   if(width===390||width===1366)await capture(page,variant+'-'+width+'-offline-ai')
   await page.locator('#askLocal').click();await page.waitForFunction(()=>document.querySelector('#answers')?.textContent.includes('Ollama selected a stored passage'));assert.equal(calls,1);assert(await page.locator('#answers a[href^=https]').count()>0)
   reply=-1;await page.locator('#askLocal').click();await page.waitForFunction(()=>document.querySelector('#answers')?.textContent.includes('offline keyword matches only'));assert.equal(calls,2);assert(await page.locator('#answers .atlasAiPassage').count()>0)
   reply=0;await page.locator('#askLocal').click();await page.waitForFunction(()=>document.querySelector('#answers')?.textContent.includes('No supported passage selected'));assert.equal(calls,3)
   await page.locator('#question').fill('my patient has symptoms, prescribe for me');await page.locator('#askLocal').click();assert.match(await page.locator('#answers').innerText(),/cannot assess an individual or prescribe/);assert.equal(calls,3)
   await page.locator('#question').fill('zzzznomatch');await page.locator('#ask').click();assert.match(await page.locator('#answers').innerText(),/No matching stored passage/);assert.equal(calls,3)
  }
  await navButton(page,'Library');await page.locator('#find').waitFor();assert.deepEqual(errors,[],variant+' JavaScript errors')
  console.log(`PASS ${variant} ${width}px: home, menu, search, reader modes, light/dark, emergency, learning and tools`)
 }finally{await page.close()}
}
;(async()=>{const browser=await launchBrowser();let server;try{server=await startDesktop();for(const [variant,url] of [['standalone',standaloneURL()],['desktop',server.url]])for(const width of [390,820,1366])await smoke(browser,url,variant,width)}finally{server?.close();await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
