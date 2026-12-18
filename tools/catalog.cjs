'use strict'
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const root=path.resolve(__dirname,'..')
function snapshot(file=path.join(root,'index.html')){
 const html=fs.readFileSync(file,'utf8')
 const match=html.match(/<script>([\s\S]*?)<\/script>/)
 if(!match)throw Error('App script not found')
 const s=match[1],end=s.lastIndexOf('show=desktop;openTopic=go')
 if(end<0)throw Error('Unknown bootstrap; review extraction')
 const stub={addEventListener(){},getElementById(){return {} }}
 const ctx=vm.createContext({document:stub,location:{pathname:'/dev'},setInterval(){},TextEncoder,URL,console,window:{},globalThis:{}})
 vm.runInContext(s.slice(0,end),ctx,{timeout:10000,filename:file})
 return JSON.parse(vm.runInContext(`JSON.stringify({topics:catalog.map(x=>({id:x[2],name:x[1],subject:x[0],kind:x[3],url:x[4],date:x[5],summary:detailsOf(x[2]),chapter:chapters[x[2]]||null,related:out6[x[2]],incoming:in6[x[2]]})),meds,rx,refs:refs6,sourceCards:sources5,evidence,extra,altSources,labs,emergency:erCases,quiz,aliases:[...titles6.entries()]})`,ctx,{timeout:10000}))
}
module.exports={snapshot,root}
if(require.main===module){const s=snapshot(process.argv[2]);console.log(JSON.stringify({topics:s.topics.length,expanded:s.topics.filter(x=>x.chapter).length,medicines:s.rx.length,labs:s.labs.length,emergency:s.emergency.length}))}