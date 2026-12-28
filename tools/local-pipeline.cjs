'use strict'
// Keyless sequential local research loop. Stops at idle, failure or safety cap.
// Screening creates literature leads; packet generation does not publish content.
const path=require('node:path'),cp=require('node:child_process')
const {root}=require('./catalog.cjs')
const {read,digest}=require('./audit-queue.cjs')
const {assertClinicalEnabled}=require('./product-queue.cjs')
function localEnv(source){
 const env={...source}
 for(const k of Object.keys(env))if(/^(?:ATLAS_FREE_ONLY|ATLAS_CLAUDE_FREE|ATLAS_ASK_CLAUDE|GEMINI_API_KEY|GROQ_API_KEY|ANTHROPIC_API_KEY)$/i.test(k))delete env[k]
 return env
}
function progressKey(jobs){
 return digest(Object.entries(jobs).sort(([a],[b])=>a.localeCompare(b)).map(([k,j])=>[k,!!j.done,j.attempts||0,j.status,j.selection?.provider,j.selection?.index]))
}
function run(args){
 assertClinicalEnabled()
 const loop=args.includes('--loop'),env=localEnv(process.env)
 const size=args.includes('--batch')?Number(args[args.indexOf('--batch')+1]):12
 if(!Number.isInteger(size)||size<1||size>12)throw Error('Invalid batch size')
 const batchArgs=['--limit',String(size)]
 function call(file,extra=[]){
  const p=cp.spawnSync(process.execPath,[path.join(root,'tools',file),...extra],{cwd:root,stdio:'inherit',env})
  if(p.error)console.error(file,p.error.code||'unable to start')
  return p.status===0
 }
 const limit=loop?60:1
 for(let batch=1;batch<=limit;batch++){
  assertClinicalEnabled()
  const before=progressKey(read('screening.json',{}))
  const screen=call('screen.cjs',batchArgs)
  const rerank=screen&&call('screen.cjs',['--rerank-local',...batchArgs])
  const packets=call('review-packets.cjs')
  if(!screen||!rerank||!packets){console.log('Local batch stopped. Cached results preserved.');return 1}
  const after=progressKey(read('screening.json',{}))
  if(!loop||before===after){console.log(before===after?'No eligible uncached or unranked work progressed; retry later if network or memory was unavailable.':'Local batch complete.');return 0}
  console.log('Local screening batch',batch,'completed.')
 }
 console.log('Batch safety limit reached; run again to resume remaining eligible work.')
 return 0
}
module.exports={localEnv,progressKey}
if(require.main===module){try{process.exitCode=run(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}}
