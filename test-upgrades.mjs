import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import * as THREE from 'three'
import {s,handle,tick,reset,cityProgress} from './server.mjs'
import {archive} from './story.mjs'
import {residents} from './residents.mjs'
import {places} from './atlas.mjs'

// 1. City level progression & milestone fireworks + 100-like party fireworks
reset(false)
assert.equal(cityProgress(0).level,1)
assert.equal(cityProgress(4).level,1)
assert.equal(cityProgress(5).level,2)
assert.equal(cityProgress(15).level,3)
assert.equal(cityProgress(200).level,6)

for(let i=0;i<5;i++){
 handle('chat',{uniqueId:'Warga'+i,comment:'aku mau jadi polisi',outcome:'accept'})
 s.queue[0].effect=null
 s.start-=30000
 tick()
}
assert.equal(s.count,5)
assert.equal(s.cityLevel,2)
assert.equal(s.jobCounts.polisi,5)
assert(s.fireworks&&/Lv\.2/i.test(s.fireworks.reason))

s.fireworks=null
handle('like',{uniqueId:'Liker1',likeCount:99})
assert.equal(s.likeTotal,99)
assert.equal(s.fireworks,null)
handle('like',{uniqueId:'Liker2',likeCount:5})
assert.equal(s.likeTotal,104)
assert(s.fireworks&&/100 Like/i.test(s.fireworks.reason))

// 2. Residents include comment & reply lines for interactive world chat
const dir=mkdtempSync(join(tmpdir(),'teluk-upg-'))
try{
 const log=archive(dir)
 log.save({id:9,name:'Nadia',job:'pemadam',line:'Siap padamkan sambal pedas!'},'Nadia','aku mau jadi pemadam',{demo:false})
 const res=residents(log)
 assert.equal(res.people.length,1)
 assert.equal(res.people[0].comment,'aku mau jadi pemadam')
 assert.equal(res.people[0].line,'Siap padamkan sambal pedas!')
 assert.equal(res.people[0].accepted,true)
}finally{rmSync(dir,{recursive:true,force:true})}

// 3. 3D scene job costumes, atmosphere modes, living harbor & scooter in crowd/street budget
const sceneCode=readFileSync('scene.js','utf8')
const distCode=readFileSync('districts.js','utf8')
const run3d=new Function('T','places','document','assert',
 sceneCode.slice(sceneCode.indexOf('const world='))+'\n'+distCode.slice(distCode.indexOf('function makeIsland'))+`
 const renderer={render(){world.updateMatrixWorld()}}
 const heads=[],g={clearRect(){}},followFlight=()=>null,rejectionMotion=()=>null
 assert.equal(jobCostume('polisi').role,'officer')
 assert.equal(jobCostume('pemadam').role,'fire')
 assert.equal(jobCostume('petani').role,'farmer')
 assert.equal(jobCostume('supir').role,'driver')
 assert.equal(jobCostume('pelukis').role,'painter')
 assert.equal(jobCostume('programmer').role,'tech')
 assert.strictEqual(jobCostume('polisi'),jobCostume('POLISI'))
 assert.equal(jobCostume(''),null)
 setSkyMood('twilight',true)
 assert.equal(activeSky,'twilight_rain')
 assert.equal(resolveSky('auto',0),'day')
 assert.equal(resolveSky('auto',60),'sunset')
 assert.equal(resolveSky('auto',120),'twilight')
 // Verify 5-face grounded box (omits bottom face: 30 indices = 10 tris vs 36 = 12 tris) & 2D quads (6 indices = 2 tris)
 assert.equal(box5.index.count,30)
 assert.equal(quadTop.index.count,6)
 assert.equal(quad2d.index.count,6)
 assert(townChunks.some(c=>c.quads>0))
 const jobs=['polisi','pemadam','petani','supir','pelukis','programmer','dokter','pilot','koki','sultan']
 const queue=jobs.map((job,i)=>({name:'Warga'+i,id:10+i,job}))
 // Portrait 9:16 crop must cull off-frame left & right shop wings
 camera.aspect=9/16;camera.zoom=1;camera.updateProjectionMatrix()
 animate({queue,mayor:'Bu Sari'},12,4,{kind:'parade',time:11000},12000)
 assert.equal(townChunks.find(c=>c.name==='leftShops').group.visible,false)
 assert.equal(townChunks.find(c=>c.name==='rightShops').group.visible,false)
 assert.equal(townChunks.find(c=>c.name==='pier').group.visible,true)
 assert(street.count>0&&street.count<=street.instanceMatrix.count)
 assert(crowd.count>0&&crowd.count<=crowd.instanceMatrix.count)
 // Landscape 16:9 brings the side shop wings back into frame automatically
 camera.aspect=16/9;camera.zoom=1;camera.updateProjectionMatrix()
 animate({queue,mayor:'Bu Sari'},12,4,null,12000)
 assert.equal(townChunks.find(c=>c.name==='leftShops').group.visible,true)
 assert.equal(townChunks.find(c=>c.name==='rightShops').group.visible,true)
 // Explorer view frustum culling skips districts outside frame and uses 2D LOD cards for distant ones
 const island=makeIsland()
 camera.aspect=16/9;camera.fov=56;camera.zoom=1;camera.updateProjectionMatrix()
 camera.position.set(24,4,60);camera.lookAt(24,2,48)
 setFlat2DMode(true)
 island.update({x:24,z:48},15)
 assert(frameStats.culledAreas>=8,'Expected majority of off-frame districts culled, got '+frameStats.culledAreas)
 assert(frameStats.visibleAreas>0&&frameStats.visibleAreas<frameStats.totalAreas)
 animate({shot:{type:'walk',eye:[24,4,60],target:[24,2,48]},queue:[],explore:{id:14,x:24,z:48,angle:0,step:0,riding:true,lean:.15},mayor:'Bu Sari'},15,1.9,null,15000)
 assert(crowd.count<=crowd.instanceMatrix.count)
 world.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
`)
run3d(THREE,places,{createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})},assert)

// 4. HTTP /control atmosphere & stage actions + validation
const child=spawn(process.execPath,['server.mjs'],{windowsHide:true,env:{...process.env,
 LOCALAPPDATA:join(tmpdir(),randomUUID()),PORT:'0',TIKFINITY_URL:'ws://127.0.0.1:1/',TTS_PROVIDER:'off'}})
try{
 const [line]=await once(child.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().replace('localtest.me','127.0.0.1')
 const send=(data,expected=200)=>fetch(origin+'/control',{
  method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(data)
 }).then(r=>{assert.equal(r.status,expected);return r.text()})
 async function snap(){
  const r=await fetch(origin+'/events')
  let buf=''
  for await(const chunk of r.body.pipeThrough(new TextDecoderStream())){
   buf+=chunk
   if(buf.includes('\n\n'))return JSON.parse(buf.split('\n')[0].slice(6))
  }
 }
 await send({action:'atmosphere',sky:'twilight',weather:'rain',renderMode:'3d'})
 await send({action:'stage',kind:'fireworks'})
 const st=await snap()
 assert.equal(st.sky,'twilight')
 assert.equal(st.weather,'rain')
 assert.equal(st.renderMode,'3d')
 assert(st.fireworks&&/Kembang Api/i.test(st.fireworks.reason))
 assert.equal(st.city.level,1)
 await send({action:'atmosphere',renderMode:'2d'})
 assert.equal((await snap()).renderMode,'2d')
 await send({action:'atmosphere',sky:'mars'},400)
 await send({action:'atmosphere',renderMode:'4d'},400)
 await send({action:'stage',kind:'nuke'},400)
}finally{child.kill()}

console.log('Kota Teluk 2.0 progression, costumes, atmosphere, scooter, residents and stage controls OK')
