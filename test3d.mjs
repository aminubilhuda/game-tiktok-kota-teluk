import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import * as THREE from 'three'
import {s} from './server.mjs'
const code=readFileSync('scene.js','utf8')
const overlay=readFileSync('overlay.js','utf8')
const names=overlay.slice(overlay.indexOf('function clampName'),overlay.indexOf('let s,delta'))
const checks=`
const g=new Proxy({measureText:name=>({width:name.length*9})},{get:(o,k)=>o[k]||(()=>{})})
const teal=1,white=2,gold=3,ink=4,red=5
let tags=[]
function tag(name,x,y,w,h,color){tags.push({name,x,y,w,h,color})}
function checkNames(state,age){
 tags=[]
 animate(state,89,age,null,89000)
 tags=[]
 drawNames()
 const seen=new Set(tags.map(t=>t.name))
 assert.equal(tags.length,state.queue.length+1)
 assert(seen.has('Wali Kota • '+state.mayor))
 for(const p of state.queue)assert(seen.has(p.name))
 for(const [i,b] of tags.entries()){
  assert(b.x-b.w/2>=2&&b.x+b.w/2<=538&&b.y-b.h/2>130)
  for(const other of tags.slice(0,i)){
   assert(Math.abs(b.x-other.x)>=(b.w+other.w)/2+4 ||
          Math.abs(b.y-other.y)>=(b.h+other.h)/2+7,'overlap '+b.name+' / '+other.name)
  }
 }
}
function stress(){
 for(let count=1;count<=10;count++){
  const queue=Array.from({length:count},(_,i)=>({name:'W'.repeat(23)+i,id:i,priority:i===1}))
  for(let step=0;step<=24;step++)checkNames({queue,mayor:'M'.repeat(24)},step/20)
  checkNames({queue:queue.map(p=>({...p,crowned:true})),mayor:'M'.repeat(24),mayorCrowned:true},4)
 }
 checkNames(s,4)
 assert.equal(tags[0].color,teal)
}
`
const run=new Function('T','s','assert',`
${checks}
${names}
const renderer={render(world,camera){
world.updateMatrixWorld()
world.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
}}
`+code.slice(code.indexOf('const world='))+`
stress()
const passenger={name:'Rara',id:501,chat:true,ride:'ufo'}
const flightState={...s,follow:{time:85000,end:90000,id:123,name:'Rara'}}
animate(flightState,87,-3,null,87000)
assert(actors.has('follow:123'))
assert(crowd.count<=crowd.instanceMatrix.count)
const projected=followShip.position.clone().project(camera)
assert(Math.abs(projected.x)<.2&&projected.y>.8&&projected.y<1)
animate(flightState,90,0,null,90000)
assert(!actors.has('follow:123'))
const pickup={queue:[passenger],mayor:s.mayor}
animate(pickup,88,7.9,null,88000)
const beforePickup=crowd.count
assert(heads.some(h=>h.name==='Rara'))
animate(pickup,89,9.1,null,89000)
assert(crowd.count>=beforePickup+saucer.children.length)
assert(saucer.position.y>4)
assert(rejectionMotion(passenger,9.1).dy>0)
assert(rejectionMotion(passenger,9.9).scale<.01)
animate(s,88,4,null,88000)
const original=heads.map(p=>({...p}))
camera.aspect=16/9
camera.updateProjectionMatrix()
animate(s,88,4,null,88000)
for(const [i,p] of heads.entries()){
 assert(Math.abs(p.x-original[i].x)<1e-6&&Math.abs(p.y-original[i].y)<1e-6)
 assert(Math.abs(p.r-original[i].r)<1e-6)
}
assert(street.count>0&&street.count<=street.instanceMatrix.count)
stress()
for(const a of [0,1.5,4,7.5,8,9.5,10]){
 tags=[]
 animate(s,88,a,null,88000)
 assert.equal(actors.size,s.queue.length+1)
 if(a===4){
  checkNames(s,a)
  for(const {root} of actors.values()){
   const head=root.localToWorld(new T.Vector3(0,1.72,0)).project(camera)
   assert(Math.abs(head.x)<.88 && Math.abs(head.y)<.96,'head outside frame')
   assert(root.position.z>-14,'actor off the pier')
  }
 }
}
const full={...s,queue:[...s.queue,{...s.queue[0],name:'Lina'}]}
const royal={...full,mayorCrowned:true,queue:full.queue.map(p=>({...p,crowned:true}))}
animate(full,90,4,null,90000)
animate(royal,90,4,{kind:'parade',time:88000},90000)
assert.equal([...actors.values()].filter(r=>r.shine).length,11)
assert(crowd.count<=crowd.instanceMatrix.count)
animate(full,90,4,null,90000)
assert(![...actors.values()].some(r=>r.shine))
for(const effect of ['ghost','kick','zap','ufo','rocket']){
 const state={...full,queue:[{...full.queue[0],effect},...full.queue.slice(1)]}
 for(const age of [8.18,8.52,8.67,9,9.35,9.8,10]){
  animate(state,90,age,{label:'Parade untuk',time:88000},90000)
  assert.equal(heads.length,10)
  assert(crowd.count<=crowd.instanceMatrix.count)
  assert(crowd.instanceMatrix.array.every(Number.isFinite))
 }
}
for(let i=0;i<=12;i++){
 animate(full,90,i/10,{label:'Parade untuk',time:88000},90000)
 assert(crowd.count<=crowd.instanceMatrix.count)
 assert(crowd.instanceMatrix.array.every(Number.isFinite))
 assert.equal(actors.size,17)
}
animate(s,90,4,{label:'Parade untuk',time:88000},90000)
assert.equal(actors.size,s.queue.length+7)
animate({...s,queue:[]},91,0,null,91000)
assert.equal(actors.size,1)
console.log("3D OK")
`)
run(THREE,s,assert)
const flat=readFileSync('flat.js','utf8')
new Function('s','assert',checks+names+'function local(x,y,k,f){f()} function box(){} function text(){}\n'+flat.slice(flat.indexOf('function palm'))+'\nstress()')(s,assert)
console.log('Name layout OK')


