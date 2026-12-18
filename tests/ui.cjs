'use strict'
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
async function test(browser,url,isDesktop){
 let p=await browser.newPage(),errors=[]
 try{
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url);await p.waitForSelector('#count')
 await p.evaluate(()=>go(0))
 assert.equal(await p.locator('h2').first().innerText(),'Dengue')
 assert(await p.locator('.chapter6').innerText().then(x=>x.includes('Dengue in India')))
 assert(await p.locator('.coverage7 summary').innerText().then(x=>x.includes('0 sections missing')))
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
 await test(b,url,true)
 }finally{if(server)server.kill();if(b)await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
