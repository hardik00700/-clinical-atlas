'use strict'
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto'),{spawn}=require('child_process')
const test=process.argv.includes('--test'),home=test?fs.mkdtempSync(path.join(__dirname,'test-')):path.join(process.env.LOCALAPPDATA,'ClinicalAtlasIndia')
fs.mkdirSync(home,{recursive:true})
const token=crypto.randomBytes(32).toString('hex'),db=path.join(home,'vault.json'),notes=path.join(home,'study.json'),htmlPath=path.join(__dirname,'index.html'),origin='http://127.0.0.1:'
const read=file=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
function save(file,obj){const tmp=file+'.'+crypto.randomUUID();fs.writeFileSync(tmp,JSON.stringify(obj),{flag:'wx',flush:true});fs.renameSync(tmp,file)}
let last=Date.now(),base,thinking=false
function answer(res,status,obj){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
const srv=http.createServer(async(req,res)=>{
res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');res.setHeader('X-Content-Type-Options','nosniff')
res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self' https://en.wikipedia.org; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
if('http://'+req.headers.host!==base)return answer(res,403,{})
if(req.method==='GET'&&req.url==='/'+token){
 try{
  const html=await fs.promises.readFile(htmlPath)
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'})
  return res.end(html)
 }catch{return answer(res,503,{error:'Study catalog unavailable. Retry after the update.'})}
}
if(req.method!=='POST'||req.headers.origin!==base||req.headers['x-atlas']!==token||req.headers['content-type']!=='application/json')return answer(res,403,{})
try{
let body='';req.setEncoding('utf8');for await(let chunk of req){body+=chunk;if(body.length>16000000)throw Error()}
let p=JSON.parse(body),out={}
last=Date.now()
switch(req.url){
case '/init':out={notes:read(notes)||{},exists:fs.existsSync(db)};break
case '/ping':break
case '/note':{if(!Number.isInteger(p.id)||typeof p.value!=='string'||p.value.length>50000)throw Error();let n=read(notes)||{};n[p.id]=p.value;save(notes,n);break}
case '/read':out={box:read(db)};break
case '/commit':{
const current=read(db);if((current?.rev||0)!==p.rev)return answer(res,409,{})
if(![p.salt,p.iv,p.cipher].every(x=>typeof x==='string'&&/^[A-Za-z0-9+/]+=*$/.test(x))||p.iv.length!==16||p.salt.length!==24||p.cipher.length<24)throw Error()
if(current)save(db+'.previous',current)
out={rev:p.rev+1};save(db,{v:1,rev:out.rev,iv:p.iv,cipher:p.cipher,salt:p.salt});break}
case '/ask':{
if(thinking)return answer(res,429,{})
if(body.length>3000)return answer(res,400,{})
let publicRequest
try{
 const {atlasAiPublicPassages,atlasAiModelRequest}=require('./tools/product-ai.js'),{snapshot}=require('./tools/catalog.cjs')
 publicRequest=atlasAiModelRequest(p,atlasAiPublicPassages(snapshot(htmlPath)))
}catch{return answer(res,400,{error:'Only public library passage IDs and matching study terms are accepted.'})}
thinking=true
try{let r=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'qwen2.5-coder:3b',stream:false,options:{num_predict:28,temperature:0,num_ctx:4096},format:{type:'object',properties:{id:{type:'integer'}},required:['id']},prompt:publicRequest.prompt})})
if(!r.ok)throw Error()
let id=JSON.parse((await r.json()).response).id;out={id:Number.isInteger(id)&&id>=1&&id<=publicRequest.count?id:0}
}finally{thinking=false}break}
default:return answer(res,404,{})}
answer(res,200,out)
}catch{answer(res,500,{})}})
srv.listen(0,'127.0.0.1',()=>{
base=origin+srv.address().port;let url=base+'/'+token
if(test)return console.log(url)
let edge=[process.env['ProgramFiles(x86)'],process.env.ProgramFiles,process.env.LOCALAPPDATA].filter(Boolean).map(p=>path.join(p,'Microsoft','Edge','Application','msedge.exe')).find(p=>fs.existsSync(p))
if(!edge){console.error('Microsoft Edge is required.');process.exit(1)}
spawn(edge,['--app='+url,'--user-data-dir='+path.join(home,'Browser'),'--no-first-run','--no-default-browser-check','--disable-sync','--disable-background-networking','--disable-extensions','--disable-features=msEdgeSidebarV2,Translate','--inprivate'],{stdio:'ignore',windowsHide:false})
console.log('Clinical Atlas is running. Close this window to end the local service.')
})
setInterval(()=>{if(!thinking&&Date.now()-last>150000)process.exit(0)},15000).unref()
