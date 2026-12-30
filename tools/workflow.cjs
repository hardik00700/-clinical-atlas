'use strict'
// Resumable project entry point. Research preparation only; never authors or approves clinical claims.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process')
const {snapshot,root}=require('./catalog.cjs')
const {validate}=require('./validate.cjs')
const {audit,dir,read,save,digest}=require('./audit-queue.cjs')
const {prioritize}=require('./priority-queue.cjs')
const {buildPackets}=require('./review-packets.cjs')
const {loadClaims}=require('./check-evidence.cjs')
const {localEnv}=require('./local-pipeline.cjs')
const {depthAudit}=require('./content-depth.cjs')
const sectionWork=require('./section-work.cjs')
const {focusQueue,isCore,validateFocus}=require('./focus-100.cjs')
const {productWork,assertClinicalEnabled}=require('./product-queue.cjs')
const compact=t=>({id:t.id,name:t.name,stage:t.stage,outline:t.outline,missingOutline:t.missingOutline,flags:t.flags,reviewVersion:t.reviewVersion,depthStage:t.depthStage,depthGaps:t.depthGaps,sectionWords:t.sectionWords})
function current(s=snapshot()){
 const queue=prioritize(s,audit(s)),report=validate(s),claims=loadClaims(s)
 validateFocus(s)
 const activeQueue=focusQueue(queue),product=productWork(),depth=depthAudit(s),clinicalNext=activeQueue.find(t=>t.depthStage!=='substantive-candidate')||null
 return {s,queue,activeQueue,product,counts:{topics:queue.length,coreTopics:activeQueue.length,archiveTopics:queue.length-activeQueue.length,coreExpanded:activeQueue.filter(t=>t.passages).length,coreExplicit15:activeQueue.filter(t=>t.outline===15).length,coreSubstantiveCandidates:activeQueue.filter(t=>t.depthStage==='substantive-candidate').length,explicit15:queue.filter(t=>t.outline===15).length,
  legacyExpanded:queue.filter(t=>t.passages&&t.outline<15).length,brief:queue.filter(t=>!t.passages).length,
  depthReview:depth.counts['depth-review'],substantiveCandidates:depth.counts['substantive-candidate'],expanded:report.summary.expanded,structuralErrors:report.summary.errors,legacyWarnings:report.summary.warnings,mappedCurriculumLinks:report.summary.linkedItems,missingSectionTags:report.summary.missingSections,limitedCurrentClaimChecks:claims.filter(r=>r.identityStatus.startsWith('current')).length,independentClinicianApprovals:0},lastClaim:claims.at(-1)||null,next:product.paused?product.next:clinicalNext?{kind:'clinical',...clinicalNext}:null}
}
function packet(s,t,jobs,cache,claims){
 const p=buildPackets(s,[t],jobs,cache,1,claims)[0]
 const topic=s.topics.find(x=>x.id===t.id)
 return {...p,outlineStatus:compact(t),existingChapter:topic.chapter,existingSummary:topic.summary,
  instructionFiles:['AGENTS.md','DISEASE_SCHEMA.md','RESEARCH_PROMPT.md'],publication:false}
}
function prepare(s,t){
 assertClinicalEnabled()
 fs.mkdirSync(dir,{recursive:true})
 const p=packet(s,t,read('screening.json',{}),read,loadClaims(s))
 const hash=digest(p),name='task-'+t.id+'-'+hash+'.json'
 if(fs.existsSync(path.join(dir,name))){if(digest(read(name))!==hash)throw Error('Task cache integrity mismatch')}
 else save(name,p)
 return {id:t.id,name:t.name,file:path.relative(root,path.join(dir,name)),status:p.status,missingOutline:t.missingOutline}
}
function runTool(file,args=[]){
 const r=cp.spawnSync(process.execPath,[path.join(root,file),...args],{cwd:root,stdio:'inherit',env:localEnv(process.env)})
 if(r.error||r.status!==0)throw Error(file+' failed; stop before checkpoint')
}
const checks=['tests/validation.cjs','tests/outline.cjs','tests/content-depth.cjs','tests/audit-queue.cjs','tests/research-import.cjs','tests/local-pipeline.cjs','tests/section-work.cjs','tests/screen.cjs','tests/review-packets.cjs','tests/check-evidence.cjs','tests/workflow.cjs','tests/product-nav.cjs','tests/product-search.cjs','tests/reader-evidence.cjs','tests/product-journeys.cjs','tests/product-ai.cjs','tests/usability-preservation.cjs']
function verify(){for(const f of checks)runTool(f);runTool('tests/clinical-visuals.cjs');runTool('tests/study-highlights.cjs');runTool('tests/focus-library.cjs');runTool('tools/check-evidence.cjs',['--strict'])}
function stateText(c){
 const next=c.next?c.next.id+' - '+c.next.name:c.product.paused?'Usability milestones recorded; await user release approval.':'Core 100 outline/depth triage gaps cleared; continue core evidence and curriculum review. Archive remains paused.'
 const instruction=c.product.paused?(c.next?'Bulk clinical expansion is paused. Read PRODUCT_ROADMAP.md and PRODUCT_PLAN.json; run `node tools/workflow.cjs next` and execute the next product task. Do not run disease packet or local screening commands until the usability release gate is approved. Preserve existing chapters and the clinical backlog.':'Bulk clinical expansion is paused. Review USABILITY_RELEASE.md and the latest GitHub Actions run. All technical usability milestones are recorded; only explicit user release approval can enable the clinical queue. No manual QA or bulk generation is required. Preserve existing content.'):'Run `node tools/workflow.cjs next`, then `node tools/workflow.cjs sections` for cached section-specific review packets. Use `prepare` only when the full topic context is needed. Independently verify primary sources before integration.'
 return '# Clinical Atlas - current state\n\n'+
 'Generated from canonical app data using `node tools/workflow.cjs refresh-state`. Git history is the checkpoint authority; use `git log -1 --oneline` and `git status --short`.\n\n'+
 '## Current counts (structure and heuristic depth; not clinical approval)\n\n'+Object.entries(c.counts).map(([k,v])=>'- '+k+': '+v).join('\n')+
 '\n\n## Latest checked topic\n\n'+(c.lastClaim?`Topic ${c.lastClaim.topic}; ${c.lastClaim.checkedOn}; selected claims only, not clinician approval.`:'No limited claim record.')+'\n\n## Next action\n\n'+next+'\n\n'+instruction+' Only the Core 100 are active for routine expansion; the 465 archived topics remain preserved. No parallel chats/subagents, no paid APIs.\n\n'+
 '## Blockers and limits\n\nIndependent clinician review remains pending. Local screening and model suggestions are not medical evidence. Live Ollama and Europe PMC availability depend on the machine; offline queue/packet preparation works without either. Historical documents are compact pointers to the original Git baseline. Treat all source and outline status as educational; independent approval pending.\n'
}
function refresh(c){
 const file=path.join(root,'STATE.md'),tmp=file+'.'+process.pid+'.tmp'
 fs.writeFileSync(tmp,stateText(c));fs.renameSync(tmp,file)
}
function git(args,inherit=false){
 const r=cp.spawnSync('git',args,{cwd:root,encoding:'utf8',stdio:inherit?'inherit':'pipe'})
 if(r.error||r.status!==0)throw Error('Git '+args[0]+' failed: '+(r.stderr||'').trim())
 return (r.stdout||'').trim()
}
function checkpoint(message,files){
 if(!message||!files.length)throw Error('checkpoint requires a message and explicit file paths')
 if(git(['diff','--cached','--name-only']))throw Error('Existing staged changes: reconcile manually')
 // Explicitly exclude private paths, raw research, and model output. Git ignore checks also apply.
 for(const f of files){
  if(!/^(?:[A-Z_]+\.(?:md|json)|(?:index|standalone)\.html|desktop\.cjs|(?:tools|tests|content|quality)\/[\w.-]+\.(?:cjs|js|json|py)|\.github\/workflows\/browser-qa\.yml|\.gitignore)$/.test(f)||f.includes('local-worker-')||f.includes('..'))throw Error('Not an allowed checkpoint path: '+f)
 }
 verify()
 if(files.some(f=>/^(?:index\.html|standalone\.html|content\/|tools\/(?:reader|outline|navigation|apply))/.test(f))){runTool('tests/reader-preview.cjs');runTool('tests/ui.cjs')}
 // Refuse partial tracked checkpoints when another edit is present.
 const changed=git(['diff','--name-only']).split('\n').filter(Boolean)
 if(changed.some(f=>!files.includes(f)))throw Error('Unlisted tracked changes; preserve and reconcile before checkpoint')
 git(['add','--',...files])
 git(['diff','--cached','--check'])
 git(['commit','-m',message],true)
 console.log('Local recoverable checkpoint: '+git(['rev-parse','HEAD'])+'. Push only with user authorization.')
}
function main(args){
 const cmd=args[0]||'status'
 if(cmd==='verify'){verify();return}
 if(cmd==='checkpoint'){checkpoint(args[1],args.slice(2));return}
 if(cmd==='section-worker'&&['status','stop','resume','recover'].includes(args[1])){console.log(JSON.stringify(sectionWork.control(args[1]),null,2));return}
 if(cmd==='benchmark'){console.log(JSON.stringify(sectionWork.benchmark(snapshot(),args.length>1?args.slice(1).map(Number):undefined),null,2));return}
 const c=current()
 if(cmd==='status'||cmd==='next')console.log(JSON.stringify({phase:c.product.phase,bulkClinicalExpansion:c.product.paused?'paused':'enabled',counts:c.counts,next:c.next?.kind==='product'?c.next:c.next?{kind:'clinical',...compact(c.next)}:null,nextReview:!c.product.paused&&c.activeQueue.find(t=>t.outline===15)?compact(c.activeQueue.find(t=>t.outline===15)):null},null,2))
 else if(cmd==='queue')console.log(JSON.stringify(c.product.paused?{phase:c.product.phase,bulkClinicalExpansion:'paused',tasks:c.product.tasks}:c.activeQueue.map(compact),null,2))
 else if(cmd==='prepare'){
  assertClinicalEnabled()
  const id=args[1]===undefined?(c.next||c.activeQueue[0])?.id:Number(args[1]),t=c.activeQueue.find(x=>x.id===id)
  if(!t)throw Error('Select an active Core 100 topic ID (archive expansion paused)')
  console.log(JSON.stringify(prepare(c.s,t),null,2))
 }else if(cmd==='sections'||cmd==='section-worker'){
  assertClinicalEnabled()
  if(cmd==='sections'&&args[1]!==undefined&&!/^\d+$/.test(args[1]))throw Error('Use sections [ID] [--all]')
  const id=cmd==='sections'?(args[1]===undefined?c.next?.id:Number(args[1])):undefined
  if(cmd==='sections'&&id===undefined)throw Error('No next eligible clinical topic')
  const limit=cmd==='section-worker'?Number(args[1]||3):1
  console.log(JSON.stringify(sectionWork.prepareRun({s:c.s,queue:c.activeQueue,id,all:args.includes('--all'),limit}),null,2))
 }else if(cmd==='refresh-state'){refresh(c);console.log('STATE.md refreshed; review and checkpoint explicitly.')}
 else if(cmd==='local'){
  assertClinicalEnabled()
  const n=Number(args[1]||3)
  if(!Number.isInteger(n)||n<1||n>12)throw Error('local batch size must be 1–12')
  runTool('tools/local-pipeline.cjs',['--batch',String(n)])
  if(c.next)console.log(JSON.stringify(prepare(c.s,c.next),null,2))
 }else throw Error('Usage: node tools/workflow.cjs [status|next|queue|prepare [ID]|sections [ID] [--all]|section-worker [1–12|status|stop|resume|recover]|benchmark [ID...]|local [1–12]|refresh-state|verify|checkpoint MESSAGE FILE...]')
}
module.exports={current,compact,packet,stateText}
if(require.main===module){try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}}
