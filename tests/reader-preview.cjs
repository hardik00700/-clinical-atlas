'use strict'
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 for(const width of [390,820,1366]){
  const page=await b.newPage({viewport:{width,height:850},colorScheme:width===820?'dark':'light'})
  page.setDefaultTimeout(4000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(pathToFileURL(path.resolve(__dirname,'../standalone.html')).href)
  for(const id of [0,3,149]){
   await page.evaluate(id=>go(id),id)
   await page.locator('#readerLaunch').click()
   const d=page.locator('#studyReader')
   for(const m of ['Detailed Study','Rapid Revision','Clinical Reference']){
    await d.getByText(m,{exact:true}).click()
    assert(await d.evaluate(x=>x.scrollWidth<=x.clientWidth+1))
    if(id!==149)assert(await d.getByText(/US CDC teaching example/).count())
    if(m==='Clinical Reference')assert.equal(await d.locator('article p').count(),1)
   }
   await d.getByText('Close',{exact:true}).click()
  }
  assert.deepEqual(errors,[])
  await page.close()
  console.log('PASS',width)
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
