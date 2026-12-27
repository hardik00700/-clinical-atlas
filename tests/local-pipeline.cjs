'use strict'
const assert=require('node:assert/strict')
const {localEnv,progressKey}=require('../tools/local-pipeline.cjs')
assert.deepEqual(localEnv({path:'x',GEMINI_API_KEY:'secret',groq_api_key:'secret',ANTHROPIC_API_KEY:'secret',ATLAS_FREE_ONLY:'YES',ATLAS_CLAUDE_FREE:'YES',ATLAS_ASK_CLAUDE:'YES',ATLAS_ENABLE_8B:'YES'}),{path:'x',ATLAS_ENABLE_8B:'YES'})
const a={a:{done:true,attempts:1,status:'unverified',selection:{index:1,provider:'local'}},b:{done:false,attempts:1,status:'failed'}}
assert.equal(progressKey(a),progressKey({b:a.b,a:a.a}))
assert.notEqual(progressKey(a),progressKey({...a,b:{...a.b,attempts:2}}))
assert.notEqual(progressKey(a),progressKey({...a,a:{...a.a,selection:{index:1,provider:'Europe PMC default order'}}}))
console.log('PASS keyless local loop environment and meaningful progress detection')
