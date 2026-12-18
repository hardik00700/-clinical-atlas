'use strict'
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
async function test(browser,url,isDesktop){
 let p=await browser.newPage(),errors=[]
 try{
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url);await p.waitForSelector('#count')
 if(!isDesktop){
  const ids=require('../tools/catalog.cjs').snapshot().topics.map(x=>x.id)
  for(let j=0;j<ids.length;j+=25)await p.evaluate(batch=>{
   for(const i of batch){
    go(i)
    if(active!==i||!document.querySelector('.coverage7 > summary')?.textContent.includes('310 headings'))throw Error('Checklist absent '+i)
   }
  },ids.slice(j,j+25))
 }
 await p.evaluate(()=>go(111))
 assert((await p.locator('.chapter6').innerText()).includes('500 mg twice daily'))
 await p.locator('.switch7 button').nth(4).click()
 await p.locator('.practiceCases7 summary').click()
 assert((await p.locator('.practiceCases7').innerText()).includes('Arrange a throat culture'))
 await p.locator('.switch7 button').nth(0).click()
 await p.evaluate(()=>go(176))
 assert((await p.locator('.chapter6').innerText()).includes('74.0%'))
 await p.getByRole('button',{name:'Read the main tuberculosis chapter'}).click()
 assert.equal(await p.evaluate(()=>active),6)
 assert((await p.locator('.chapter6').innerText()).includes('55 kg'))
 await p.locator('.switch7 button').nth(4).click()
 await p.locator('.practiceCases7 summary').click()
 assert((await p.locator('.practiceCases7').innerText()).includes('Answer C.'))
 assert(await p.locator('.practiceCases7 a').count()>=2)
 await p.locator('.switch7 button').nth(0).click()
 assert(await p.locator('.practiceCases7').isHidden())
 for(const id of [5,4,2,3]){
  await p.evaluate(id=>go(id),id)
  assert((await p.locator('.chapter6').innerText()).includes('India'))
  await p.locator('.coverage7 > summary').click()
  await p.locator('.coverage7 input').fill('Practice MCQs')
  await p.locator('.coverage7 details details summary').first().click()
  assert((await p.locator('.coverage7').innerText()).includes('Answer'))
 }
 await p.evaluate(()=>go(0))
 assert.equal(await p.locator('h2').first().innerText(),'Dengue')
 assert(await p.locator('.chapter6').innerText().then(x=>x.includes('Dengue in India')))
 await p.locator('.coverage7 > summary').click()
 await p.locator('.coverage7 input').fill('Histology')
 assert((await p.locator('.coverage7').innerText()).includes('Normal and abnormal microscopic appearance'))
 await p.locator('.coverage7 > summary').click()
 const drug=p.locator('.chapter6 a.entity7[href^="#drug-"]').filter({hasText:/paracetamol/i}).first()
 await drug.click()
 assert.equal(await p.locator('#drug').inputValue(),'Paracetamol')
 assert(await p.locator('#rx5').innerText().then(x=>x.includes('Paracetamol')))
 await p.getByRole('button',{name:'← Return to Dengue'}).click()
 assert.equal(await p.evaluate(()=>active),0)
 await p.evaluate(()=>go(1310))
 const lab=p.locator('a.entity7[href^="#lab-"]').first()
 assert(await lab.count())
 const intended=decodeURIComponent((await lab.getAttribute('href')).slice(5))
 await lab.click();assert.equal(await p.locator('#labq').inputValue(),intended)
 await p.getByRole('button',{name:/Return to/}).click();assert.equal(await p.evaluate(()=>active),1310)
 await p.evaluate(()=>go(0))
 assert(await p.locator('.wiki6[href="#topic-2"]').count()||await p.evaluate(()=>out6[0].includes(2)))
 for(let j of [1,2,3,4,0])await p.locator('.switch7 button').nth(j).click()
 await p.locator('nav button').filter({hasText:'Calculators'}).click();assert(await p.locator('h1').count())
 await p.locator('nav button').filter({hasText:'Heart lab'}).click();assert(await p.locator('h1').count())
 if(isDesktop){await p.locator('nav button').filter({hasText:'Records'}).click();assert(await p.locator('h1').count())}
 assert.deepEqual(errors,[])
 console.log('PASS: '+(isDesktop?'desktop':'standalone')+' modes, entity navigation and back, dengue, calculators, heart lab'+(isDesktop?', register':''))
 }finally{await p.close()}
}
;(async()=>{let b,server
 try{
 let edge=path.join(process.env['ProgramFiles(x86)']||'C:/Program Files (x86)','Microsoft','Edge','Application','msedge.exe')
 b=await chromium.launch({executablePath:edge,args:['--no-sandbox']})
 await test(b,pathToFileURL(path.join(root,'standalone.html')).href,false)
 server=spawn(process.execPath,[path.join(root,'desktop.cjs'),'--test'],{cwd:root,stdio:['ignore','pipe','inherit']})
 const url=await Promise.race([new Promise((res,rej)=>{server.stdout.once('data',d=>res(String(d).trim()));server.once('error',rej)}),new Promise((_,rej)=>setTimeout(()=>rej(Error('Server timeout')),10000).unref())])
 assert.equal((await fetch(new URL(url).origin+'/read')).status,403)
 assert.equal(await (await fetch(url)).text(),fs.readFileSync(path.join(root,'index.html'),'utf8'))
 await test(b,url,true)
 }finally{if(server)server.kill();if(b)await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
