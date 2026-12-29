import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
import * as T from 'three'
const html=readFileSync('game.html','utf8')
const js=readFileSync('scene.js','utf8')
const events={},sizes=[]
let wide=false
const stage={classList:{contains:()=>wide,toggle:(_,v)=>wide=v}}
const ctx={document:{getElementById:()=>stage},innerWidth:1080,innerHeight:1920,location:{hash:''},
 addEventListener:(e,f)=>events[e]=f,dispatchEvent:e=>events[e.type]?.(),Event,T,stage,
 renderer:{setSize:(w,h)=>sizes.push([w,h])}}
ctx.window=ctx
runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx)
runInNewContext(js.slice(js.indexOf('function fitCamera'),js.indexOf('world.background=')),ctx)
for(const [w,h,hash] of [[1920,1080,''],[456,343,'#landscape'],[1280,960,''],[1920,1080,'#portrait'],[900,1600,'#landscape'],[390,844,''],[1080,1920,''],[2560,1080,'']]){
 Object.assign(ctx,{innerWidth:w,innerHeight:h})
 ctx.location.hash=hash
 events[hash?'hashchange':'resize']()
 const cam=runInNewContext('camera',ctx)
 assert.equal(cam.aspect,w/h)
 const [rw,rh]=sizes.at(-1)
 assert(Math.abs(rw/rh-w/h)<.003)
 const point=new T.Vector3(1,1,-6).project(cam)
 const projected=new T.Vector3(1,1,-6).project(new T.PerspectiveCamera(49,9/16,.1,100))
 const centerHeight=Math.min(h,w*16/9)
 assert(Math.abs(point.x*w-projected.x*centerHeight*9/16)<.001)
 assert(Math.abs(point.y*h-projected.y*centerHeight)<.001)
}
console.log('Full viewport and centered HUD OK')
