'use strict'
const {chromium}=require('playwright'),path=require('node:path'),{spawn}=require('node:child_process'),{pathToFileURL}=require('node:url')
const root=path.resolve(__dirname,'..')
function launchBrowser(){
 if(process.env.ATLAS_TEST_BROWSER_MODE==='chromium')return chromium.launch({headless:true})
 if(process.env.ATLAS_TEST_BROWSER)return chromium.launch({executablePath:process.env.ATLAS_TEST_BROWSER,headless:true})
 return chromium.launch({channel:'msedge',headless:true})
}
async function startDesktop(){
 const child=spawn(process.execPath,[path.join(root,'desktop.cjs'),'--test'],{cwd:root,stdio:['ignore','pipe','inherit'],windowsHide:true})
 let timer
 try{
  const url=await new Promise((resolve,reject)=>{let data='';timer=setTimeout(()=>reject(Error('Desktop test server timeout')),10000);child.stdout.on('data',chunk=>{data+=String(chunk);if(data.includes('\n')){const first=data.split(/\r?\n/)[0].trim();if(!/^http:\/\/127\.0\.0\.1:\d+\/[a-f0-9]{64}$/.test(first))reject(Error('Unexpected desktop test URL'));else resolve(first)}});child.once('error',reject);child.once('exit',code=>reject(Error('Desktop test server exited: '+code)))})
  return {url,close:()=>child.kill()}
 }catch(e){child.kill();throw e}finally{clearTimeout(timer)}
}
function standaloneURL(){return pathToFileURL(path.join(root,'standalone.html')).href}
module.exports={launchBrowser,startDesktop,standaloneURL,root}
