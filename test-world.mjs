import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import * as THREE from 'three'
import {places,backdrop,locations} from './atlas.mjs'

assert.equal(places.length,17)
assert.equal(new Set(places.map(p=>p.id)).size,places.length)
const rows=[{comment:'Pak, aku mau jadi pilot!'},{comment:'boleh?'},{job:'dokter'},{gift:'rose'}]
assert.deepEqual(locations(rows,'auto').map(s=>s.id),['bandara','bandara','klinik','klinik'])
assert(locations(rows,'pasar').every(s=>s.id==='pasar'))
assert.equal(backdrop([{comment:'aku jadi pemain bola'}]).id,'stadion')
assert.equal(backdrop([{comment:'Nelayan, pak!'}]).id,'pelabuhan')
assert.equal(backdrop([{comment:'Saya mau buka lapak di pasar.'}]).id,'pasar')
assert.equal(backdrop([{comment:'memperbaiki tulisan'}]).id,'kantor')
assert.throws(()=>backdrop(rows,'hilang'))
const read=file=>readFileSync(file,'utf8')
const scene=read('scene.js'),districts=read('districts.js')
const setup=new Function('T','places','document','assert',
 scene.slice(scene.indexOf('const world='))+'\n'+districts.slice(districts.indexOf('function makeIsland'))+
 `
 const renderer={render(){world.updateMatrixWorld()}}
 const heads=[],g={clearRect(){}},followFlight=()=>null
 const island=makeIsland()
 function check(p){
  const {x,z}=p
  const target=[x,2,z]
  const eye=island.chase(target,[0,2,8])
  assert.deepEqual(eye,[x,4,z+8],p.name)
  for(const t of [2,13]){
   island.update(p,t)
   animate({shot:{type:'walk',eye,target},queue:[],explore:{id:14,x,z,step:1,angle:Math.PI,talking:true}},t,1.9,null,t*1000)
   assert(actors.has('visitor:14'))
   world.traverse(obj=>{
    if(obj.isInstancedMesh&&obj.visible){
     assert(obj.count<=obj.instanceMatrix.count)
     assert(obj.instanceMatrix.array.subarray(0,obj.count*16).every(Number.isFinite))
    }
   })
  }
 }
 return {...island,check}
 `)
const document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const island=setup(THREE,places,document,assert)
for(const p of places){
 island.check(p)
 // Each plot has an uninterrupted path to an east-west road.
 const road=p.z<12?12:p.z+12
 for(let z=p.z;z<=road;z+=.25)assert(island.allowed(p.x,z),p.name+' '+z)
 if(p.id!=='kantor')for(let z=p.z-1.65;z<p.z;z+=.15)assert(island.allowed(p.x,z))
}
for(const z of [12,48,84,120])for(let x=-96;x<=96;x+=.5)assert(island.allowed(x,z))
for(const x of [-96,-48,0,48,96])for(let z=12;z<=120;z+=.5)assert(island.allowed(x,z))
for(const [x,z] of [[-24,24],[25,59],[-72,97],[0,150],[103,30],[0,-15]])assert(!island.allowed(x,z))
assert(island.chase([-24,2,17],[0,1,10])[2]<20)
island.update(null,1)
console.log('All arrivals, road connections, collision, cameras and story locations OK')
