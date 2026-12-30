'use strict'
const plan=require('../quality/focus-100.json')
const ids=plan.groups.flatMap(g=>g.ids),focusIds=new Set(ids)
if(ids.length!==100||focusIds.size!==100||ids.some(id=>!Number.isInteger(id)))throw Error('Expected exactly 100 distinct core IDs')
const isCore=id=>focusIds.has(id)
const focusQueue=queue=>queue.filter(t=>isCore(t.id))
function validateFocus(s){if(ids.some(id=>!s.topics.some(t=>t.id===id)))throw Error('Core ID not in canonical catalog')}
module.exports={plan,ids,isCore,focusQueue,validateFocus}
