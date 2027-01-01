import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {compileFilm} from './screenplay.mjs'
import {direct,stagePlan} from './director.mjs'
import {episodeKeys} from './episodes.mjs'

const read=f=>readFileSync(f,'utf8')
const recorded=JSON.parse(read('demo-bakso.json'))
const sample=compileFilm(recorded)
assert.equal(sample.beats.length,5)
assert.equal(sample.kind,'free')
const scene=read('scene.js')
const render=new Function('T',scene.slice(scene.indexOf('const world='))+'\n'+read('becak.js')+'\n'+read('motion.js')+`
 const heads=[],g={clearRect(){}},followFlight=()=>null,renderer={render(){}}
 return (shot,models,u,costume)=>{
  const state={costume}
  stageMotion(state,shot,u,models)
  animate(state,20+u*shot.duration,1.9,null,20000)
  const a=crowd.instanceMatrix.array.slice(0,16*crowd.count)
  if(crowd.count>crowd.instanceMatrix.count||!a.every(Number.isFinite))throw Error('Invalid 3D frame')
  return {state,a}
 }
`)(T)
const row={id:25,name:'Ayu',comment:'Saya ingin menanam pohon dan menghias taman.'}
function check(plan){
 for(const beat of plan.beats){
  const shot={p:row,duration:beat.min,...beat}
  for(const f of [0,.12,.45,.8,1]){
   const {a,state}=render(shot,plan.models,f)
   assert(state.shot.eye.every(Number.isFinite))
   assert(state.cast.length>0)
   assert(a.length>200)
   render(shot,plan.models,.36)
   assert.deepEqual(render(shot,plan.models,f).a,a)
  }
 }
}
check(sample)
const leadBeat=sample.beats.find(b=>b.motion.people.some(p=>p.who===0))
const sceneShot={p:row,duration:leadBeat.min,...leadBeat}
const original=render(sceneShot,sample.models,.4)
const changed=render(sceneShot,sample.models,.4,{id:25,role:'pilot',style:-1,shirt:0xffffff})
assert.notDeepEqual(changed.a,original.a)
assert.deepEqual(changed.state.cast,original.state.cast)
assert.deepEqual(render(sceneShot,sample.models,.4).a,original.a)
for(const [actor,comment] of ['jadi warga yang baik','jadi warga','jadi warga','guru','jadi presiden','jadi ceo',
 'jadi kaya','buka lapak','tukang sayur','montir','sepeda bmx','kontraktor','tentara','sekretaris',
 'polisi lalu lintas','polisi patroli malam','polwan ramah','jadi polisi','jadi polisi','jadi polisi',
 'pelukis','mau jadi penyanyi','mau jadi artis','pengamen jalan','penjual kopi','barista',
 'nelayan','mau jadi nahkoda yang terbaik','petani','mahu jadi CEO sawit','programmer','pak rt','pak rw','bupati','mau hakim',
 'tukang bersih bersih','aku mau jadi tukang londri','aku mau jadi supir','mau jadi tukang pos','mau jadi hantu',
 'aku mau jadi maling','mau jadi atlet volley','mau jadi anak baik','mahu jadi sultan','boss mudaa','raja jalanan ontel',
 'chef','penjual nasi','jual bakso','penjual soto','tukang mi ayam','penjual kue','ikut'].entries()){
 const plan=stagePlan([{actor,comment}],'auto')
 assert.equal(plan.kind,'free',comment)
 assert.equal(plan.beats.length,4)
 check(plan)
 const rejected=stagePlan([{actor,comment,effect:'zap'}],'auto')
 assert.notEqual(rejected.title,plan.title,comment)
 assert.notDeepEqual(rejected.beats.at(-1).motion,plan.beats.at(-1).motion)
 check(rejected)
 if(comment==='guru'){
  assert.match(rejected.beats[2].text,/meledak/)
  assert.equal(rejected.beats[2].sound,'burst')
  const flare=rejected.beats[2].motion.items.find(i=>i.model==='letupan')
  assert(flare.keys.some(k=>k[7]>1))
  assert.equal(flare.keys.at(-1)[7],0)
 }
}
check(stagePlan([{comment:'mau jadi tukang becak',effect:'rocket'}],'auto'))
for(const key of episodeKeys){
 const manual=stagePlan([{comment:'halo',actor:1}],key,'auto')
 assert.equal(manual.kind,'free',key)
 assert(manual.beats.length>=4,key)
 check(manual)
}
const kite=compileFilm(JSON.parse(read('demo-kite.json')))
check(kite)
assert(kite.beats.at(-1).motion.items[0].keys.every(k=>k[2]>3&&k[8]===0))
const newFilm=structuredClone(recorded)
newFilm.title='Kebun di Awan'
newFilm.models=[{name:'burung',blocks:[{color:'#e27237',box:[0,0,0,.6,.3,.25,0]},{color:'#ffaa00',box:[.23,.1,0,.35,.1,.6,35]}]}]
newFilm.scenes[0].items=[{model:'burung',keys:[[0,0,0,0,0,0,0,1,1],[30,0,1,0],[100,1,3,0,120]]}]
newFilm.scenes[0].place='Kebun Angin'
const film=compileFilm(newFilm)
check(film)
assert.equal(film.site.id,'kebun')
assert(compileFilm(newFilm,'sekolah').beats.every(b=>b.site.id==='sekolah'))
const rows=[row],params={provider:'openai',rows,choice:'free',env:{OPENAI_API_KEY:'mock'},brief:'Tampilkan kebun.'}
let sent
const ai=await direct({...params,request:async(url,options)=>{
 sent=JSON.parse(options.body)
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(newFilm)}]}]})
}})
assert.equal(ai.film.kind,'free')
assert(sent.input.includes(row.comment)&&sent.input.includes(params.brief))
assert(sent.text.format.schema.properties.scenes)
assert(!sent.text.format.schema.properties.kind)
assert.equal(sent.store,false)
assert.equal(ai.rows[0],row)
const gemini=result=>direct({...params,provider:'gemini',mayor:{direct:async()=>result}})
assert.deepEqual((await gemini(newFilm)).film,film)
const denied={...params,rows:[{...row,effect:'kick',chat:false}],provider:'gemini'}
const directDenied=result=>direct({...denied,mayor:{direct:async prompt=>{
 assert(prompt.includes('result="gagal"'))
 return result
}}})
assert.equal((await directDenied({...newFilm,result:'berhasil'})).film,undefined)
const failed=structuredClone(newFilm)
failed.result='gagal'
failed.scenes.at(-1).caption='Ia berhasil menyelesaikan tugasnya.'
assert.equal((await directDenied(failed)).film,undefined)
failed.scenes.at(-1).caption='Semua pot jatuh dan ia gagal menyelesaikan taman.'
assert((await directDenied(failed)).film)
for(const mutate of [
 d=>d.scenes[0].people[0].keys[0][2]=Infinity,
 d=>d.scenes[0].items[0].keys[0][8]=5,
 d=>d.scenes[0].items[0].model='__proto__',
 d=>d.scenes[0].place='404',
 d=>d.scenes[1].caption='<script>',
 d=>d.scenes[0].camera[0][0]=100,
 d=>d.scenes=Array(50).fill(d.scenes[0]),
 d=>d.models[0].blocks[0].box[2]='oops'
]){
 const bad=structuredClone(newFilm);mutate(bad)
 assert.throws(()=>compileFilm(bad))
 assert.match((await gemini(bad)).source,/Naskah lokal/)
}
console.log('Free choreography, 3D scrubbing, hand transfers, custom models, provider output and validation OK')
