import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {scripts,scenario,stagePlan,direct} from './director.mjs'
import {archive} from './story.mjs'
import {foley} from './story-sound.mjs'
import * as T from 'three'
import {places} from './atlas.mjs'

const rows=archive().read('demo-guard')
const original=JSON.stringify(rows)
const play=new Function(readFileSync('story-action.js','utf8')+'\nreturn stageAction')()
const scene=readFileSync('scene.js','utf8')
const render=new Function('T',scene.slice(scene.indexOf('const world='))+`
 const heads=[],g={clearRect(){}},followFlight=()=>null
 const renderer={render(){}}
 return state=>{
  animate(state,12,1.9,null,12000)
  return crowd.count<=crowd.instanceMatrix.count&&crowd.instanceMatrix.array.subarray(0,crowd.count*16).every(Number.isFinite)
 }
`)(T)
for(const [kind,comment] of Object.entries({guard:'pak aku mau jadi satpan',police:'mau patroli lalu lintas',fire:'aku mau jadi damkar',medic:'mau jadi dokter',pilot:'aku mau jadi pilot',trade:'jualan di pasar',sport:'pemain bola',lost:'jadi penata rambut'})){
 const story=stagePlan([{comment}],'auto','auto')
 assert.equal(story.kind,kind)
 assert(story.beats.length>=4)
 const fail=stagePlan([{comment,effect:'rocket'}],'auto','auto')
 assert.equal(fail.kind,kind)
 assert.notEqual(fail.beats.at(-1).beat,story.beats.at(-1).beat)
 for(const beat of [...story.beats,...fail.beats,{beat:'arrive',min:3},{beat:'duty',min:4}]){
  for(const u of [0,.32,.7,.98]){
   const state={},shot={...beat,site:beat.beat==='arrive'?places[0]:story.site,p:rows[0],duration:beat.min}
   play(state,shot,u,kind)
   assert(state.cast.length&&state.shot.eye.every(Number.isFinite)&&state.shot.target.every(Number.isFinite))
   assert(render(state),beat.beat)
   const replay={}
   play(replay,shot,u,kind)
   assert.deepEqual(state,replay)
  }
 }
}
assert.equal(scenario({gift:true}),null)
assert.equal(scenario({chat:true,comment:'halo'}),null)
assert.equal(stagePlan(rows,'classic'),null)
assert.equal(stagePlan(rows,'guard','kantor').site.id,'kantor')
assert.deepEqual(stagePlan(rows,'auto').beats.map(b=>b.beat),['snatch','pursuit','intercept','arrest','return'])
const wav=Buffer.alloc(24000*4)
foley(wav,'pursuit',24000)
assert(wav.some(n=>n!==0))

const result={indices:[0],kind:'guard',title:'Pagi di pasar',lines:scripts.guard.beats.map(b=>b[2])}
let called=0
const params={provider:'openai',rows,candidates:rows,anchor:true,choice:'auto',limit:1,
 env:{OPENAI_API_KEY:'test-only-key'},request:async(url,options)=>{
  called++
  const req=JSON.parse(options.body)
  assert.equal(url,'https://api.openai.com/v1/responses')
  assert.equal(options.headers.Authorization,'Bearer test-only-key')
  assert.equal(req.store,false)
  assert.equal(req.text.format.strict,true)
  assert.equal(req.text.format.type,'json_schema')
  assert(req.input.includes(rows[0].comment))
  assert(!req.input.includes('test-only-key'))
  return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(result)}]}]})
 }}
const reply=await direct(params)
assert.equal(called,1)
assert.match(reply.source,/OpenAI/)
assert.equal(stagePlan(reply.rows,'auto','auto',reply.script).title,result.title)
assert.deepEqual(reply.rows,rows)
assert.equal((await direct({...params,env:{}})).script,undefined)
assert.equal((await direct({...params,provider:'local'})).script,undefined)
assert.equal(called,1)
for(const request of [async()=>Response.json({},{status:429}),async()=>{throw Error('network')},async()=>Response.json({status:'incomplete'})]){
 assert.match((await direct({...params,request})).source,/Naskah lokal/)
}
const gemini=response=>direct({...params,provider:'gemini',mayor:{direct:async()=>response}})
assert.match((await gemini(result)).source,/Gemini/)
for(const invalid of [{indices:[2]},{indices:[0,0]},{lines:['oops']},{kind:'pilot'},{title:'<html>'}]){
 assert.match((await gemini({...result,...invalid})).source,/Naskah lokal/)
}
assert.equal(JSON.stringify(rows),original)
console.log('All seven 3D plots, foley, original lines, mocked OpenAI and Gemini, and local fallback OK')
