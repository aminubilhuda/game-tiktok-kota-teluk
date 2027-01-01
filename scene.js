import * as T from 'three'
const hud=document.querySelector('canvas')
const renderer=new T.WebGLRenderer({antialias:true,alpha:false})
renderer.shadowMap.enabled=false
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.08
renderer.outputColorSpace=T.SRGBColorSpace
const stage=hud.parentElement
renderer.domElement.id='world'
stage.prepend(renderer.domElement)
function fitCamera(){
 const aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight)
 camera.aspect=aspect
 // Keep the same central play area even on phones taller than 9:16.
 camera.zoom=Math.min(1,aspect/(9/16))
 camera.updateProjectionMatrix()
 const height=Math.min(1920,Math.sqrt(1920*1080/aspect),3840/aspect)
 renderer.setSize(Math.max(1,Math.round(height*aspect)),Math.max(1,Math.round(height)),false)
}
window.addEventListener('gamefit',fitCamera)
const world=new T.Scene(),camera=new T.PerspectiveCamera(49,9/16,.1,100)
if(typeof fitCamera==='function')fitCamera()
world.background=new T.Color('#88dcfb')
world.fog=new T.Fog('#bfeaff',23,68)
camera.position.set(0,6.85,10)
camera.rotation.x=-.401
const sun=new T.DirectionalLight(0xfff1d4,2.45)
sun.position.set(-8,14,3)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-9,right:9,top:12,bottom:-8,far:38})
sun.shadow.normalBias=.028
sun.shadow.bias=-.00025
const hemi=new T.HemisphereLight(0xd9f4ff,0xf2c29d,1.5)
const rim=new T.DirectionalLight(0x88d8ff,.55)
rim.position.set(11,8,-10)
world.add(sun,hemi,rim)
const skies=new Map()
function makeSky(top,mid,bottom){
 if(typeof document==='undefined')return new T.Color(mid)
 const c=document.createElement('canvas')
 c.width=4;c.height=256
 const g=c.getContext?.('2d')
 if(typeof g?.createLinearGradient!=='function')return new T.Color(mid)
 const grad=g.createLinearGradient(0,0,0,256)
 grad.addColorStop(0,top);grad.addColorStop(.56,mid);grad.addColorStop(1,bottom)
 g.fillStyle=grad;g.fillRect(0,0,4,256)
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 return tex
}
const skyMoods={
 day:{sky:['#3da4e8','#87dbfb','#e2f6ff'],fog:0xc4ecff,sun:0xfff1d4,sunI:2.45,skyC:0xd9f4ff,gndC:0xf2c29d,hemiI:1.5,rim:0x88d8ff,rimI:.55},
 sunset:{sky:['#2d6ca6','#f29e74','#ffe4ad'],fog:0xffddb8,sun:0xffcf8b,sunI:2.55,skyC:0xffe2bf,gndC:0xc97e67,hemiI:1.38,rim:0xffb36b,rimI:.65},
 twilight:{sky:['#11213b','#24416e','#4d6791'],fog:0x2f4972,sun:0xa8cbff,sunI:1.4,skyC:0x7398d0,gndC:0x2c3252,hemiI:1.25,rim:0xffe27a,rimI:.88},
 day_rain:{sky:['#4b6b84','#7b9ab2','#b4cad8'],fog:0x9eb5c6,sun:0xddeaff,sunI:1.45,skyC:0xb8d0e0,gndC:0x859096,hemiI:1.42,rim:0x9ac8eb,rimI:.45},
 sunset_rain:{sky:['#344768','#876878','#bfa095'],fog:0x9a8485,sun:0xe8be9b,sunI:1.45,skyC:0xbca9b5,gndC:0x6d6166,hemiI:1.25,rim:0xe5ad88,rimI:.55},
 twilight_rain:{sky:['#0b1526','#192c49','#354a68'],fog:0x233552,sun:0x82a7db,sunI:1.05,skyC:0x5876a3,gndC:0x21293f,hemiI:1.15,rim:0xb8d3ff,rimI:.7}
}
let activeSky=''
function setSkyMood(name='day',rain=false){
 const base=Object.hasOwn(skyMoods,name)?name:'day'
 const key=rain&&Object.hasOwn(skyMoods,base+'_rain')?base+'_rain':base
 if(activeSky===key)return
 activeSky=key
 const m=skyMoods[key]
 if(!skies.has(key))skies.set(key,makeSky(...m.sky))
 world.background=skies.get(key)
 world.fog.color.setHex(m.fog)
 sun.color.setHex(m.sun);sun.intensity=m.sunI
 hemi.color.setHex(m.skyC);hemi.groundColor.setHex(m.gndC);hemi.intensity=m.hemiI
 rim.color.setHex(m.rim);rim.intensity=m.rimI
}
function resolveSky(name,t){
 if(name==='auto'){
  const slot=Math.floor((t/55)%3)
  return ['day','sunset','twilight'][slot]
 }
 return ['day','sunset','twilight'].includes(name)?name:'day'
}
setSkyMood('day')
const cube=new T.BoxGeometry(),materials=new Map()
// 5-face grounded box omits the unseen bottom (-Y) face (10 tris instead of 12).
const box5=new T.BoxGeometry()
{
 const src=box5.index.array,keep=[]
 for(let i=0;i<src.length;i++)if(i<18||i>=24)keep.push(src[i])
 box5.setIndex(keep)
}
// Lightweight 2D flat quads (2 tris instead of 12 — 6x fewer triangles).
const quadTop=new T.PlaneGeometry(1,1)
quadTop.rotateX(-Math.PI/2)
const quad2d=new T.PlaneGeometry(1,1)
const frustum=new T.Frustum(),projScreen=new T.Matrix4()
const _sphere=new T.Sphere(),_vPos=new T.Vector3(),_vScale=new T.Vector3(),_vQuat=new T.Quaternion()
const _vOff=new T.Vector3(),_vMat=new T.Matrix4(),_vBox=new T.Box3(),_vHalf=new T.Vector3()
let flat2DMode=true
const frameStats={visibleAreas:0,totalAreas:0,lod2dAreas:0,culledAreas:0,visibleBlocks:0,mode:'2D'}
function syncFrustum(){
 camera.updateMatrixWorld()
 projScreen.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 frustum.setFromProjectionMatrix(projScreen)
}
function inFrame(x,y,z,r=1.5){
 _sphere.center.set(x,y,z);_sphere.radius=r
 return frustum.intersectsSphere(_sphere)
}
function setFlat2DMode(on=true){
 flat2DMode=!!on
 frameStats.mode=flat2DMode?'2D':'3D'
 try{
  if(typeof renderer!=='undefined'&&renderer.shadowMap){
   renderer.shadowMap.enabled=!flat2DMode
   if(!flat2DMode){
    sun.shadow.mapSize.set(1024,1024)
    sun.shadow.needsUpdate=true
   }
  }
 }catch{}
}
function group(parent,x=0,y=0,z=0){
 const p=new T.Group();parent.add(p);p.position.set(x,y,z);return p
}
function block(parent,x,y,z,w,h,d,color){
 if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color,side:T.FrontSide}))
 const b=new T.Mesh(cube,materials.get(color))
 b.castShadow=b.receiveShadow=true;b.position.set(x,y,z);b.scale.set(w,h,d);parent.add(b);return b
}
function panel2d(parent,x,y,z,w,h,color,rotY=0,rotX=0){
 if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color,side:T.FrontSide}))
 const p=new T.Mesh(quad2d,materials.get(color))
 p.position.set(x,y,z);p.scale.set(w,h,1);p.rotation.set(rotX,rotY,0);parent.add(p);return p
}
const town=group(world),navy=0x19253a,cream=0xffefca,wood=0x924327,brass=0xffad20,coral=0xd93732
function brick(...args){return block(town,...args)}
brick(0,-.22,-2,10,.42,24,0xcb8a60)
for(let j=-6;j<34;j++)for(let i=-4;i<5;i++)
 brick(1.02*i+Math.abs(j%2)*.51,-.05,5.6-j*.6,1,.1,.58,[0xf2bd80,0xeab37b,0xf8ca8d,0xedb779][(i+12+j*j)%4])
for(let x of [-3.5,3.65]){
 brick(x,.01,-4,.12,.03,20,cream)
 for(let z=-13;z<6;z+=2){
 if(x>0&&z<=-7)continue
 brick(x+Math.sign(x)*.45,.36,z,.65,.72,.65,wood)
 brick(x+Math.sign(x)*.45,.77,z,.73,.13,.73,cream)
 for(let l=-1;l<=1;l++)brick(x+Math.sign(x)*.45+l*.19,.94,z,.27,.34,.46,0x3b9e54)
 }
}
brick(0,-.63,-22,80,.2,42,0x009fbc)
for(let i=0;i<110;i++)brick(Math.sin(i*17)*13,-.52,-15-i%14,.3+i%4*.35,.03,.11,0xc0fcff)
for(let x=-8;x<=8;x+=1.5)brick(x,.52,-14,.22,1.1,.22,wood)
brick(0,.89,-14,18,.16,.21,0xc16d35)
// Distant harbor backdrop houses built as 1-sided 2D flat facade blocks (6x lighter, zero hidden back/side faces).
for(let i=-10;i<=10;i++){
 const h=3+Math.abs(Math.sin(i*34+4))*4.2
 const house=group(town,i*2.48,-.35,-25-Math.abs(i%3)*2)
 house.rotation.y=.21
 panel2d(house,0,h/2,0,2.42,h,[0xffb349,0xfd8061,0xfaf2cb,0x50bcc0][(i+12)%4])
 panel2d(house,0,h,.03,2.64,.34,cream)
 if(i%2){
  for(let r=0;r<4;r++)panel2d(house,0,h+.28+.22*r,.02,2.62-.56*r,.24,i%3?0xd35336:0x20787e)
 }else{
  panel2d(house,.4,h+.48,.02,.84,.72,0x547084)
  panel2d(house,.4,h+.92,.04,.92,.18,cream)
 }
 for(let y=1.35;y<h-.55;y+=1.45)for(let x of [-.7,0,.7]){
  panel2d(house,x,y,.05,.46,.82,x===0&&i%2?0xffc852:0x285476)
  panel2d(house,x,y-.44,.07,.6,.09,cream)
 }
}
brick(0,-.61,-28,54,.51,10,0x8f8370)
brick(0,-.39,-23,54,.18,.63,0x609549)
for(let i=0;i<7;i++)brick(-5.3,.6+i*1.12,-19,2.6-i*.14,1.12,2.6-i*.14,i%2?cream:coral)
brick(-5.3,8.05,-19,2.2,.26,2.2,navy)
brick(-5.3,8.75,-19,1.35,1.18,1.35,brass)
brick(-5.3,9.45,-19,2,.28,2,coral)
for(const [x,z] of [[-3.84,-4.5],[4.99,-8],[-5.1,-12]]){
 const tree=group(town,x,0,z)
 for(let i=0;i<11;i++)block(tree,0,.23+i*.4,0,.4,.4,.4,i%2?0x8e4e32:0xa86339)
 for(let i=0;i<8;i++){
 const leaf=group(tree,0,4.4,0);leaf.rotation.y=i*Math.PI/4
 for(let j=0;j<5;j++)block(leaf,0,.25-(j-2)**2*.14,.38*j,.55-j*.05,.23,.51,[0x138552,0x59bc42,0x23934a][i%3])
 }
}
const boat=group(world,0,0,-18)
block(boat,0,-.25,0,3,.52,1,coral);block(boat,0,0,0,3.2,.15,1.1,cream)
block(boat,0,1.35,0,.08,2.7,.08,navy)
for(let i=1;i<=8;i++)block(boat,.085*i,2.65-i*.29,0,.17*i,.29,.07,cream)
const desk=group(town,-.72,0,1.18)
desk.rotation.y=-.08
desk.scale.setScalar(.86)
for(const x of [-1.18,1.18])for(const z of [-.44,.44])block(desk,x,.52,z,.18,1,.18,wood)
block(desk,0,.81,0,2.65,.42,1,wood)
for(let i=-2;i<=2;i++)block(desk,0,1.055,i*.255,2.94,.15,.25,i%2?0xc37236:0xd48643)
block(desk,.45,1.15,0,.65,.035,.84,cream)
for(let i=0;i<4;i++)block(desk,.4,1.173,.12*i-.25,.42,.013,.023,navy)
const stamp=group(world,-.08,1.03,1.18)
stamp.scale.setScalar(.86)
block(stamp,0,.07,0,.48,.14,.32,coral);block(stamp,0,.23,0,.14,.28,.14,wood);block(stamp,0,.39,0,.27,.16,.24,wood)
// The fish market, lanterns, and flower beds frame the public square.
const stall=group(town,-2.87,0,-9.65)
stall.rotation.y=.22
for(const x of [-1.24,1.24]){
 block(stall,x,1.62,0,.14,3.24,.14,wood)
 block(stall,x,2.25,.6,.08,.5,.08,navy)
 block(stall,x,2.06,.6,.32,.38,.32,brass)
}
for(let i=-4;i<=4;i++){
 const fabric=i%2?cream:coral
 block(stall,i*.36,2.97,0,.36,.16,2.1,fabric).rotation.x=.29
 block(stall,i*.36,2.55,1,.36,.28,.13,fabric)
 block(stall,i*.36,2.37,1,.26,.12,.13,fabric)
}
block(stall,0,.57,.24,2.8,1.14,1.2,0x177577)
block(stall,0,1.17,.24,3,.14,1.36,wood)
for(let i=-5;i<=5;i++){
 block(stall,i*.23,1.32,.54,.21,.24,.4,[brass,coral,0x85b232][(i+6)%3])
}
for(let z of [-6,-3,0,3.6]){
 for(let d of [-1,1]){
 const x=d*(z>2?1.97:z>=0?2.4:z>-5?3.1:3.99)
 if(d<0&&z===0)continue
 const pot=group(town,x,0,z)
 block(pot,0,.21,0,.78,.42,1.27,0xad5329)
 block(pot,0,.47,0,.87,.12,1.36,cream)
 for(let i=-2;i<=2;i++){
 const h=.65+.1*Math.cos(i*5+z)
 block(pot,.05,h,i*.25,.65,.32,.27,i%2?0x2c9855:0x80b932)
 block(pot,.18*Math.sin(i),h+.21,i*.23,.18,.16,.18,[coral,brass,cream][(2+i)%3])
 }
 }
}
for(const x of [-3.76,4.09]){
 const pole=group(town,x,0,-11.6)
 block(pole,0,1.8,0,.12,3.6,.12,navy)
 block(pole,0,3.42,0,.5,.13,.5,navy)
 block(pole,0,3.76,0,.39,.57,.39,0xffdc69)
 block(pole,0,4.1,0,.64,.14,.64,navy)
 block(pole,0,4.24,0,.31,.18,.31,navy)
}
for(let i=0;i<13;i++){
 const x=(i-6)*.64,y=3.86-.62*(1-(x/4)**2)
 brick(x,y,-11.6,.67,.035,.035,navy).rotation.z=.078*x
 for(let j=0;j<4;j++)brick(x,y-.06-j*.085,-11.6,.38-j*.09,.09,.043,[coral,cream,brass,0x0fa2a9][i%4])
}
// Animated drifting clouds, harbor seagulls, buoy, and rotating lighthouse beacon live in the dynamic street batch.
const skyClouds=[]
for(let i=-4;i<=4;i++){
 const c=group(world,i*6,5.65+Math.cos(i*2)*.62,-35)
 for(let j=0;j<4;j++)block(c,j*.86,0,0,1.52,.37+Math.sin(j)*.84,.8,0xffffff)
 c.visible=false
 skyClouds.push({root:c,baseX:i*6.8,y:5.85+Math.cos(i*2)*.62,speed:.28+(Math.abs(i)%3)*.09})
}
const gulls=[]
for(let i=0;i<3;i++){
 const bird=group(world)
 block(bird,0,0,0,.22,.16,.56,0xfbfdff)
 block(bird,0,.02,.32,.12,.08,.16,brass)
 const wingL=block(bird,-.3,.04,0,.46,.06,.24,0xfbfdff)
 const wingR=block(bird,.3,.04,0,.46,.06,.24,0xfbfdff)
 bird.visible=false
 gulls.push({bird,wingL,wingR,phase:i*2.15,cx:-1.2+i*2.6,cz:-18-i*2.4,rx:4.8+i*1.1,rz:2.6+i*.7,y:6.6+i*.9})
}
const buoy=group(world,5.6,-.52,-16.8)
block(buoy,0,.16,0,.78,.32,.78,coral)
block(buoy,0,.48,0,.52,.34,.52,cream)
block(buoy,0,.78,0,.24,.28,.24,coral)
block(buoy,0,1.02,0,.22,.22,.22,0xffe77a)
buoy.visible=false
const beacon=group(world,-5.3,8.76,-19)
for(const d of [-1,1]){
 block(beacon,d*2.1,0,0,3.2,.36,.42,0xfff08f)
 block(beacon,d*4.2,0,0,2.2,.52,.64,0xffe26b)
}
beacon.visible=false
for(let i=-10;i<11;i++){
 const x=i*.83
 brick(x,.04,-23,.82,.74,.84,i%2?0x67aa50:0x27875a)
 if(i%3===0)brick(x,.59,-23,.66,.68,.74,0x44873a)
}
for(const i of [-1,1]){
 brick(-5.3+i*.56,8.76,-18.3, .1,1.14,.1,navy)
}
brick(-5.3,9.7,-19,1.34,.24,1.34,coral)
brick(-5.3,10.02,-19,.22,.42,.22,navy)
block(boat,.36,2.8,0,.72,.33,.08,coral)
block(boat,-.74,1,0,1.15,1.14,.09,0xffbf25)
block(desk,-.27,1.23,-.25,.54,.17,.45,0x0a7072)
block(desk,-.27,1.33,-.25,.5,.04,.41,cream)
block(desk,-.27,1.4,-.25,.53,.1,.43,coral)
block(desk,1.03,1.19,.32,.42,.1,.37,navy)
block(desk,1.03,1.32,.32,.24,.21,.24,brass)
block(desk,1.03,1.46,.32,.08,.1,.08,brass)

// Waterfront boulevard. Keep the main pier clear for the portrait crop.
const traffic=[],walkers=[]
for(const d of [-1,1]){
 brick(d*10,-.32,-2,10,.54,24,0x539950)
 brick(d*6.67,-.05,-2,3.34,.08,24,0x45536a)
 for(let j=0;j<14;j++)brick(d*6.67,0,8-j*1.64,.084,.03,.82,cream)
 for(const x of [4.84,8.46]){
  for(let j=0;j<24;j++)brick(d*x,.032,9.5-j,.35,.15,.97,j%2?cream:0xb9a891)
 }
 brick(d*9.27,0,-2,1.32,.09,24,0xe9b484)
 for(const z of [-9,-3,3])for(let j=-2;j<=2;j++)brick(d*(6.67+j*.59),0,z,.34,.032,1.02,cream)
 for(let i=0;i<5;i++){
  const shop=group(town,d*12.15,0,-12+i*3.95)
  shop.rotation.y=-d*.86
  const color=[0x128c98,0xffc553,0xe46351,0x408fc4,0x6fbc75][i+(d>0?1:0)]||coral
  const h=i%2?4.9:7.1
  block(shop,0,h/2,0,3.5,h,3.1,color)
  block(shop,0,h,0,3.74,.28,3.36,cream)
  for(let j=0;j<4;j++)block(shop,0,h+.24+j*.28,0,3.72-.72*j,.29,3.3,j%2?0xa84036:0xd5573e)
  for(const x of [-1.06,0,1.06]){
   block(shop,x,1.2,1.56,.9,2.35,.07,navy)
   block(shop,x,1.52,1.61,.74,1.35,.07,0x64cada)
   if(h>6){
    block(shop,x,5.15,1.57,.72,1.12,.07,navy)
    block(shop,x,4.55,1.65,.92,.14,.28,cream)
   }
  }
  for(let j=-4;j<=4;j++){
   block(shop,j*.4,3.08,1.96,.4,.15,1.15,j%2?cream:color).rotation.x=.28
   block(shop,j*.4,2.8,2.47,.4,.3,.13,j%2?cream:color)
  }
 }
 for(const z of [-10.6,-6.4,-1.4,2.4,5.4]){
  const x=d*9.82
  brick(x,1.45,z,.32,2.9,.32,wood)
  for(let j=0;j<3;j++)brick(x,2.55+j*.74,z,2.15-.48*j,1.05,2.15-.48*j,[0x158460,0x48a947,0x92cb40][j])
 }
 for(const z of [-7.2,-1.4,2.1]){
  const x=d*4.73
  brick(x,1.85,z,.13,3.7,.13,navy)
  brick(x,3.84,z,.38,.58,.38,0xffdd83)
  brick(x,4.2,z,.58,.15,.58,navy)
  brick(x,4.36,z,.28,.19,.28,navy)
 }
 for(let i=0;i<3;i++){
  const car=group(world,d*5.87,0,0),dir=d
  const paint=[coral,0x13a99c,brass,0x328ee6][i+(d===1?1:0)]
  block(car,0,.62,0,1.38,.62,3.05,paint)
  block(car,0,1.18,-.16,1.22,.66,1.76,0x234763)
  block(car,0,1.54,-.16,1.34,.15,1.9,cream)
  block(car,0,.38,1.54,1.34,.16,.12,navy)
  block(car,0,.38,-1.54,1.34,.16,.12,navy)
  for(const k of [-1,1]){
   block(car,k*.48,.7,1.55,.28,.18,.06,cream)
   block(car,k*.48,.7,-1.55,.26,.15,.06,coral)
   block(car,k*.62,1.2,-.2,.07,.48,.11,paint)
   for(const z of [-.96,.96])block(car,k*.66,.32,z,.22,.64,.64,navy)
  }
  traffic.push({car,dir,phase:i/3+(d>0?.14:0)})
  const body=group(world,d*8.98,0,0)
  block(body,0,.84,0,.52,.6,.38,paint)
  block(body,0,1.36,0,.62,.54,.56,0xffb57d)
  block(body,0,1.65,0,.67,.22,.61,wood)
  const feet=[-1,1].map(k=>block(body,k*.14,.28,0,.22,.56,.26,navy))
  for(const k of [-1,1])block(body,k*.35,.86,0,.16,.48,.22,paint)
  walkers.push({body,feet,phase:i*5+d})
 }
}
for(let j=0;j<26;j++)brick((j-13)*1.11,.16,-13.86,1.1,.3,.4,j%2?cream:brass)
// Instance the blocks with FrontSide culling and lightweight MeshLambertMaterial.
function makeBatch(capacity,geom=cube,cast=true){
 const mesh=new T.InstancedMesh(geom,new T.MeshLambertMaterial({side:T.FrontSide}),capacity)
 mesh.castShadow=cast
 mesh.receiveShadow=true
 mesh.count=0
 world.add(mesh)
 return mesh
}
function appendBlocks(batch,root){
 root.traverse(o=>{
  if(o.geometry!==cube)return
  batch.setMatrixAt(batch.count,o.matrixWorld)
  batch.setColorAt(batch.count++,o.material.color)
 })
}
// Bake a static hierarchy into 2D flat quads (2 tris) + 5-face bottomless solids + FrontSide cubes, with tight Box3 bounds.
function bakeOptimized(meshes,shadows=true){
 const topItems=[],cardItems=[],box5Items=[],box6Items=[]
 const bounds=new T.Box3()
 for(const o of meshes){
  o.matrixWorld.decompose(_vPos,_vQuat,_vScale)
  const flatRot=Math.abs(_vQuat.x)<.02&&Math.abs(_vQuat.z)<.02
  const e=o.matrixWorld.elements
  const rx=Math.abs(e[0])*.5+Math.abs(e[4])*.5+Math.abs(e[8])*.5
  const ry=Math.abs(e[1])*.5+Math.abs(e[5])*.5+Math.abs(e[9])*.5
  const rz=Math.abs(e[2])*.5+Math.abs(e[6])*.5+Math.abs(e[10])*.5
  _vBox.min.set(e[12]-rx,e[13]-ry,e[14]-rz)
  _vBox.max.set(e[12]+rx,e[13]+ry,e[14]+rz)
  bounds.union(_vBox)
  const col=o.material.color
  if(o.geometry===quad2d){
   cardItems.push({m:o.matrixWorld.clone(),c:col})
  }else if(flatRot&&((_vScale.y<=.16&&_vScale.x>=.18&&_vScale.z>=.18)||(_vScale.y<=.32&&(_vScale.x>=8||_vScale.z>=8)))){
   _vOff.set(_vPos.x,_vPos.y+_vScale.y*.5,_vPos.z)
   _vMat.compose(_vOff,_vQuat,new T.Vector3(_vScale.x,1,_vScale.z))
   topItems.push({m:_vMat.clone(),c:col})
  }else if(flatRot&&_vScale.z<=.09&&_vScale.x>=.3&&_vScale.y>=.3){
   _vOff.set(0,0,_vScale.z*.5).applyQuaternion(_vQuat).add(_vPos)
   _vMat.compose(_vOff,_vQuat,new T.Vector3(_vScale.x,_vScale.y,1))
   cardItems.push({m:_vMat.clone(),c:col})
  }else if(flatRot&&_vPos.y-_vScale.y*.5<=.12){
   box5Items.push({m:o.matrixWorld.clone(),c:col})
  }else{
   box6Items.push({m:o.matrixWorld.clone(),c:col})
  }
 }
 const container=new T.Group()
 world.add(container)
 const build=(items,geom,cast)=>{
  if(!items.length)return null
  const mesh=new T.InstancedMesh(geom,new T.MeshLambertMaterial({side:T.FrontSide}),items.length)
  mesh.castShadow=cast&&shadows
  mesh.receiveShadow=true
  mesh.frustumCulled=false
  for(let i=0;i<items.length;i++){
   mesh.setMatrixAt(i,items[i].m)
   mesh.setColorAt(i,items[i].c)
  }
  mesh.count=items.length
  container.add(mesh)
  return mesh
 }
 build(topItems,quadTop,false)
 build(cardItems,quad2d,false)
 build(box5Items,box5,true)
 build(box6Items,cube,true)
 return {group:container,bounds,blocks:meshes.length,quads:topItems.length+cardItems.length}
}
town.updateMatrixWorld()
const townZones={pier:[],leftRoad:[],leftShops:[],rightRoad:[],rightShops:[],harbor:[],backdrop:[]}
town.traverse(o=>{
 if(o.geometry!==cube&&o.geometry!==quad2d)return
 o.matrixWorld.decompose(_vPos,_vQuat,_vScale)
 if(_vPos.z<=-22.2)townZones.backdrop.push(o)
 else if(_vPos.z<=-14.2)townZones.harbor.push(o)
 else if(_vPos.x<-10.5)townZones.leftShops.push(o)
 else if(_vPos.x<-7.2)townZones.leftRoad.push(o)
 else if(_vPos.x>10.5)townZones.rightShops.push(o)
 else if(_vPos.x>7.2)townZones.rightRoad.push(o)
 else townZones.pier.push(o)
})
const townChunks=Object.entries(townZones).filter(([,list])=>list.length).map(([name,list])=>({name,...bakeOptimized(list,name!=='backdrop')}))
world.remove(town)
const street=makeBatch(960,cube,false)
street.frustumCulled=false
street.instanceMatrix.setUsage(T.DynamicDrawUsage)
const crowd=makeBatch(3072,cube,true)
crowd.frustumCulled=false
crowd.instanceMatrix.setUsage(T.DynamicDrawUsage)
// Unlockable 3D City Level landmarks (appear naturally in the pier/harbor as cityLevel increases — 0% HUD clutter).
const lvLanterns=group(world,0,0,-5.5)
for(let i=0;i<7;i++){
 const x=(i-3)*1.12,y=3.55-.42*(1-(x/3.4)**2)
 block(lvLanterns,x,y,0,1.16,.04,.04,navy)
 block(lvLanterns,x,y-.26,0,.32,.44,.32,[coral,brass,0x18c4b8][i%3])
 block(lvLanterns,x,y-.52,0,.12,.14,.12,brass)
}
lvLanterns.visible=false
const lvFerry=group(world,-4,0,-20.8)
block(lvFerry,0,-.22,0,4.2,.56,1.35,0xffffff)
block(lvFerry,0,.1,0,4.35,.16,1.42,0x0c9fa3)
block(lvFerry,-.2,.62,0,2.7,.86,1.12,0xffffff)
block(lvFerry,-.2,.68,.58,2.2,.32,.06,0x255373)
block(lvFerry,-.85,1.22,0,.55,.55,.55,coral)
block(lvFerry,-.85,1.56,0,.58,.14,.58,navy)
lvFerry.visible=false
const lvBalloon=group(world,3.8,9.8,-26.5)
for(let i=0;i<4;i++){
 const s=[1.1,2.05,2.45,1.7][i],c=[coral,brass,0x1fc5b8,cream][i]
 block(lvBalloon,0,i*.65,0,s,.68,s,c)
}
block(lvBalloon,0,-.95,0,.78,.56,.78,wood)
lvBalloon.visible=false
const lvMonument=group(world,3.15,0,-12.5)
block(lvMonument,0,.35,0,1.25,.7,1.25,navy)
block(lvMonument,0,.86,0,.95,.36,.95,cream)
block(lvMonument,0,1.42,0,.64,.82,.64,brass)
const lvStar=group(lvMonument,0,2.12,0)
block(lvStar,0,0,0,.52,.52,.18,0xffe46b).rotation.z=.785
block(lvStar,0,0,0,.18,.52,.52,0xffe46b).rotation.x=.785
lvMonument.visible=false
// Props share the same instanced blocks as the crowd.
function prop(){
 const obj=group(world)
 obj.visible=false
 return obj
}
const scooter=prop()
block(scooter,0,.24,0,.46,.12,1.38,0x0c8f88)
block(scooter,0,.29,-.15,.36,.06,.88,0x223045)
block(scooter,0,.78,.54,.11,1.04,.11,cream)
block(scooter,0,1.28,.52,.78,.1,.1,navy)
for(const d of [-1,1])block(scooter,d*.36,1.28,.52,.16,.13,.13,coral)
block(scooter,0,1.1,.63,.22,.22,.14,0xffe875)
block(scooter,0,.2,-.54,.16,.38,.38,navy)
block(scooter,0,.2,.56,.16,.38,.38,navy)
block(scooter,0,.38,-.58,.3,.14,.16,coral)
const ghost=prop(),boot=prop(),cloud=prop(),saucer=prop(),rocket=prop(),tornadoProp=prop(),balloonProp=prop(),trapdoorProp=prop()
for(let i=0;i<6;i++){
 const s=.42+i*.32
 block(tornadoProp,Math.sin(i*1.4)*.14,i*.52,Math.cos(i*1.4)*.14,s,.42,s,i%2?0x7ee7ef:0xd9fbff)
}
for(const [bx,by,bz,c] of [[0,1.25,0,coral],[-.52,1.05,.18,brass],[.54,1.08,-.14,0x22c8d4],[0,1.62,-.22,0xec5698]]){
 block(balloonProp,bx,by,bz,.68,.78,.68,c)
 block(balloonProp,bx,by-.48,bz,.14,.12,.14,c)
 block(balloonProp,bx*.45,by*.5-.15,bz*.45,.04,.95,.04,cream)
}
block(trapdoorProp,0,.04,0,1.48,.07,1.48,0x0b101d)
block(trapdoorProp,-.82,.35,0,.1,.68,1.48,wood).rotation.z=-.38
block(trapdoorProp,.82,.35,0,.1,.68,1.48,wood).rotation.z=.38
const snow=0xf4ffff,purple=0x8266ed
block(ghost,0,.12,0,1.32,1.12,.94,snow)
block(ghost,0,.74,0,.98,.18,.76,snow)
for(let i=-1;i<=1;i++)block(ghost,i*.47,-.53,0,.34,.28,.87,0xafeaf9)
for(const d of [-1,1]){
 block(ghost,d*.76,-.49,.18,.22,.76,.36,snow).rotation.z=d*.31
 block(ghost,d*.26,.29,.49,.14,.26,.06,navy)
 block(ghost,d*.47,.07,.49,.21,.1,.055,0xff86ac)
}
block(ghost,0,.01,.5,.21,.24,.06,navy)
block(ghost,0,-.09,.54,.15,.11,.04,0xff4672)
block(boot,-.34,.48,0,.77,1.14,.74,coral)
block(boot,-.34,1.03,0,.89,.24,.82,cream)
block(boot,.05,.02,0,1.64,.57,.85,coral)
block(boot,.05,-.27,0,1.73,.19,.93,navy)
block(boot,.74,.12,0,.41,.39,.87,cream)
for(let i=0;i<3;i++)block(boot,-.01+i*.16,.54-i*.087,.43,.09,.3,.05,cream).rotation.z=.6
for(let i=-2;i<=2;i++){
 const h=.9-Math.abs(i)*.25
 block(cloud,i*.48,h*.35,0,.54,h,.81,0x484665)
 block(cloud,i*.48,-.21,0,.54,.19,.78,0x333152)
}
for(const d of [-1,1])block(cloud,d*.33,.06,.42,.33,.077,.05,brass).rotation.z=d*.35
for(let i=-2;i<=2;i++){
 block(saucer,i*.5,0,0,.52,.24,1.8-Math.abs(i)*.45,purple)
 block(saucer,i*.5,0,.93-Math.abs(i)*.225,.21,.11,.04,i%2?brass:0x6dfffa)
}
block(saucer,0,.28,0,1.35,.4,1,0x22c5de)
block(saucer,0,.56,0,.9,.19,.76,0x92fffa)
block(saucer,0,-.19,0,1.35,.13,1.2,0x39fff4)
block(rocket,0,0,0,.74,1.34,.72,snow)
block(rocket,0,.78,0,.64,.26,.64,coral)
block(rocket,0,1.01,0,.39,.22,.41,coral)
block(rocket,0,1.18,0,.16,.19,.21,coral)
block(rocket,0,.24,.37,.42,.42,.06,navy)
block(rocket,0,.24,.41,.3,.3,.04,0x69eaff)
for(const d of [-1,1])block(rocket,d*.46,-.51,0,.28,.55,.48,coral)
block(rocket,0,-.8,0,.64,.22,.62,navy)
block(rocket,0,-1.12,0,.44,.51,.43,0xff7032)
block(rocket,0,-1.51,0,.24,.55,.26,brass)
// A single X-ray hold, followed by a singed silhouette and falling cinders.
const bones=prop(),soot=prop(),bone=0xe0ffff,deep=0x101634,coal=0x252332
for(const [rig,base] of [[bones,deep],[soot,coal]]){
 block(rig,0,1.78,0,1.02,.98,.84,base)
 block(rig,0,.98,0,.72,.73,.5,base)
 for(const d of [-1,1]){
  block(rig,d*.19,.37,0,.31,.64,.4,base)
  block(rig,d*.21,.11,.08,.34,.19,.54,base)
  block(rig,d*.56,1.35,0,.26,.77,.36,base).rotation.z=-d*.78
 }
}
block(bones,0,1.85,.44,.73,.54,.06,bone)
block(bones,0,2.13,.44,.52,.12,.06,bone)
block(bones,0,1.54,.44,.48,.13,.06,bone)
block(bones,0,1.75,.49,.09,.11,.05,deep)
block(bones,0,.97,.28,.08,.67,.06,bone)
for(const d of [-1,1]){
 block(bones,d*.18,1.92,.49,.18,.2,.05,deep)
 block(bones,d*.09,1.52,.49,.038,.09,.05,deep)
 block(bones,d*.56,1.35,.22,.08,.64,.04,bone).rotation.z=-d*.78
 block(bones,d*.78,1.58,.22,.14,.14,.04,bone)
 block(bones,d*.19,.37,.23,.09,.56,.045,bone)
 block(bones,d*.19,.4,.24,.14,.14,.045,bone)
 block(bones,d*.21,.1,.38,.22,.08,.045,bone)
 block(soot,d*.22,1.84,.44,.29,.34,.06,0xfffef9)
 block(soot,d*.22,1.82,.49,.1,.17,.05,0x110f1b)
 block(soot,d*.21,2.07,.45,.25,.054,.05,0x0e0d14).rotation.z=d*.22
}
for(let i=0;i<3;i++)block(bones,0,1.22-i*.15,.29,.53-i*.055,.067,.065,bone)
block(bones,0,.72,.29,.46,.1,.08,bone)
for(let i=-3;i<=3;i++){
 const len=.31+.18*Math.cos(i*2)
 block(soot,i*.154,2.19+len*.4,0,.12,len,.44,0x15151d).rotation.z=-i*.17
}
block(soot,0,1.5,.45,.17,.14,.06,0x070810)
block(soot,0,1.46,.49,.12,.045,.04,0xff9273)
function zapActor(m,x,z){
 const rig=m.phase==='bones'?bones:soot
 const collapse=m.ash
 if(collapse>=1)return
 rig.position.set(x+m.dx,m.dy,z)
 rig.scale.set((1+collapse*.2)*.84,(1-collapse)*.84,.97*.84)
 rig.rotation.set(0,-.13,m.roll)
 rig.updateMatrixWorld()
 appendBlocks(crowd,rig)
}

function effectProps(m,x,z){
 const {u,kind,dx,dy}=m
 const show=(o,px,py,pz,k=1,tilt=0)=>{
  o.position.set(px,py,pz)
  o.scale.setScalar(k);o.rotation.z=tilt
  o.updateMatrixWorld();appendBlocks(crowd,o)
 }
 if(kind==='ghost')show(ghost,x+dx,2.76+dy+Math.max(0,1-u*5)*2,z,Math.min(.9,u*7),Math.sin(u*16)*.1)
 if(kind==='kick'&&u<.55){
  const hit=Math.min(1,u/.24)
  show(boot,x-1.15-2.3*(1-hit)**2-9*Math.max(0,u-.34),1.16+hit*.38,z+.45,.96,-1.36+hit*1.74)
 }
 if(kind==='zap'&&u<.58)show(cloud,x,3.65+.09*Math.sin(u*16),z,Math.min(.95,u*8,(.58-u)*7))
 if(kind==='ufo')show(saucer,x+.12*Math.sin(u*12),4.13+10*Math.max(0,u-.73),z,Math.min(1,u*7))
 if(kind==='rocket')show(rocket,x+dx-.58,1.08+dy,z+.34,Math.min(.9,u*6),.12)
 if(kind==='tornado'){
  tornadoProp.rotation.y=u*26
  show(tornadoProp,x+dx*.45,.15+dy*.55,z,Math.min(1.05,u*7),Math.sin(u*18)*.16)
 }
 if(kind==='balloon')show(balloonProp,x+dx,2.08+dy,z,Math.min(1,u*6.5),Math.sin(u*10)*.08)
 if(kind==='trapdoor')show(trapdoorProp,x,.02,z,Math.min(1,u*10,Math.max(0,(1-u)*6)))
}

const actors=new Map()
const shadowMat=new T.MeshBasicMaterial({color:0x502812,transparent:true,opacity:.23})
const disc=new T.CircleGeometry(.64,16)
function giftCrown(head){
 const base=group(head,0,.53,0)
 const light=0xffeb87,amber=0xf59612,ruby=0xe01047
 block(base,0,0,0,1.07,.18,.99,amber)
 block(base,0,.02,0,1.08,.10,1,0x952040)
 for(const y of [-.075,.105])block(base,0,y,0,1.12,.06,1.04,light)
 for(const d of [-1,1]){
  for(const side of [-1,1]){
   block(base,d*.47,.205,side*.43,.15,.23,.15,brass)
   block(base,d*.49,.34,side*.45,.105,.105,.105,light)
   block(base,d*.32,.02,side*.515,.08,.08,.04,0x43f5e1).rotation.z=.785
  }
  block(base,d*.46,.19,0,.14,.2,.18,brass)
  block(base,d*.55,.045,0,.05,.14,.14,0x25d6cf).rotation.x=.785
  block(base,0,.215,d*.43,.21,.23,.14,brass)
  block(base,0,.33,d*.43,.17,.17,.14,light).rotation.z=.785
  block(base,0,.08,d*.535,.235,.235,.055,light).rotation.z=.785
  block(base,0,.08,d*.57,.165,.165,.05,ruby).rotation.z=.785
  block(base,-.025,.119,d*.6,.05,.05,.018,0xffd4dc)
 }
 const shine=group(base)
 block(shine,0,0,0,.035,.27,.035,0xffffee)
 block(shine,0,0,0,.21,.034,.034,0xffffee)
 return shine
}
const liveUniforms=[
 [/polisi|polwan/i,{role:'officer',shirt:0x355697,style:0}],
 [/satpam/i,{role:'guard',shirt:0x32504f,style:0}],
 [/pemadam|damkar/i,{role:'fire',shirt:0xea5123,style:-1}],
 [/pilot/i,{role:'pilot',shirt:0xfafafa,style:-1}],
 [/nahkoda|nakhoda/i,{role:'pilot',shirt:0xffffff,style:-1}],
 [/bakso|koki|chef|cilok|barista/i,{role:'cook',shirt:0xdc442d,style:-1}],
 [/dokter|perawat/i,{role:'medic',shirt:0xf8ffff,style:1}],
 [/petani|nelayan/i,{role:'farmer',shirt:0x359464,style:-1}],
 [/guru/i,{role:'teacher',shirt:0x19776d,style:2}],
 [/presiden|bupati|walikota|kepala desa|pak r[tw]|tentara/i,{role:'official',shirt:0x233451,style:-1}],
 [/pengusaha|bos|ceo|sekretaris/i,{role:'executive',shirt:0x493970,style:2}],
 [/sultan|raja|miliad|miliard/i,{role:'royal',shirt:0x8b2050,style:-1}],
 [/maling/i,{role:'thief',shirt:0x36404c,style:0}],
 [/penyanyi|artis|pengamen/i,{role:'singer',shirt:0xb0318b,style:1}],
 [/atlet|bola|voli|volley/i,{role:'athlete',shirt:0xe33536,style:-1}],
 [/supir|sopir|driver|mekanik|montir/i,{role:'driver',shirt:0x276a92,style:-1}],
 [/pedagang|londri|laundry|bersih/i,{role:'vendor',shirt:0x25906b,style:3}],
 [/tukang pos|kurir/i,{role:'post',shirt:0xff8026,style:0}],
 [/hakim/i,{role:'judge',shirt:0x22273a,style:2}],
 [/hantu/i,{role:'ghost',shirt:0xe7fafc,style:-1}],
 [/pelukis/i,{role:'painter',shirt:0x475eb8,style:-1}],
 [/programmer|arsitek|developer/i,{role:'tech',shirt:0x1c4a6b,style:-1}]
]
const jobUniformCache=new Map()
function jobCostume(job){
 if(!job||typeof job!=='string')return null
 const key=job.toLowerCase().trim()
 if(!key)return null
 if(jobUniformCache.has(key))return jobUniformCache.get(key)
 const match=liveUniforms.find(([re])=>re.test(key))
 const found=match?match[1]:null
 jobUniformCache.set(key,found)
 return found
}
function actor(key,n,x,z,angle,step,label,mayor=false,m=null,flight=null,crowned=false,pose=null,costume=null){
 if(costume&&costume.id!=null)n=costume.id
 const look=costume||pose
 let rig=actors.get(key)
 if(rig&&(!!rig.shine!==crowned||rig.costume!==costume)){
  world.remove(rig.root)
  rig=null
 }
 if(!rig){
 const root=group(world),body=group(root),limbs=[]
 const skin=[0xbe7142,0xffb57d,0x884727,0xe99964][Math.floor(n/5)%4],hair=[0x43231d,0x26192b,0x9b4825][n%3]
 const shirt=mayor?0x03636c:look?.shirt??[coral,0x8051d4,0x218ad2,0xe87920,0x00a57d,0xd14c80][n%6]
 const shadow=new T.Mesh(disc,shadowMat)
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.017;root.add(shadow)
 for(let d of [-1,1]){
 const leg=group(body,d*.175,.67,0),arm=group(body,d*.46,1.29,0)
 limbs.push(leg,arm)
 if(pose?.slot!=null){
  block(leg,0,-.145,0,.296,.31,.36,navy)
  const knee=group(leg,0,-.29,0),foot=group(knee,0,-.28,0)
  block(knee,0,-.13,0,.286,.3,.33,navy)
  block(foot,0,0,.05,.31,.16,.46,0x412523)
  block(foot,0,-.07,.05,.32,.06,.47,cream)
  leg.userData={knee,foot}
 }else{
  block(leg,0,-.28,0,.296,.56,.36,navy)
  block(leg,0,-.54,.05,.31,.21,.46,0x412523)
  block(leg,0,-.63,.05,.32,.06,.47,cream)
 }
 block(arm,0,-.19,0,.225,.4,.34,shirt)
 block(arm,0,-.49,0,.22,.25,.33,skin)
 }
 block(body,0,.986,0,.69,.71,.47,shirt)
 block(body,0,1.24,.24,.12,.18,.04,cream)
 block(body,.17,1.1,.24,.12,.09,.04,brass)
 const head=group(body,0,1.72,0)
 block(head,0,0,0,.91,.82,.79,skin)
 block(head,0,.39,0,.98,.26,.87,hair)
 block(head,0,.13,-.34,.96,.59,.2,hair)
 block(head,-.24,.25,.39,.41,.18,.1,hair)
 for(let d of [-1,1]){
 block(head,d*.47,.19,0,.065,.32,.78,hair)
 block(head,d*.21,-.03,.407,.087,.14,.035,navy)
 head.userData[d]=block(head,d*.21,.105,.403,.15,.037,.04,hair)
 block(head,d*.32,-.14,.403,.115,.055,.02,0xe78061)
 block(head,d*.48,-.06,0,.11,.2,.17,skin)
 }
 head.userData.mouth=block(head,0,-.239,.406,.16,.038,.03,hair)
 block(head,.094,-.216,.406,.04,.05,.03,hair)
 if(!mayor){
  const style=crowned?-1:look?.style??Math.floor(n/17)%4
  if(look?.role==='royal'&&!crowned)giftCrown(head)
  if(['official','executive','judge'].includes(look?.role)){
   block(body,0,1.14,.28,.32,.47,.055,cream)
   block(body,0,1.09,.32,.105,.52,.05,look.role==='judge'?navy:coral)
   if(look.role==='official'){
    block(head,0,.56,0,.96,.31,.86,0x161c27)
    block(body,-.19,1.19,.33,.19,.07,.04,coral)
    block(body,-.19,1.12,.33,.19,.07,.04,cream)
   }
  }
  if(look?.role==='teacher'){
   block(body,.27,.97,.33,.42,.54,.12,0x823339).rotation.z=-.16
   block(body,.27,1.06,.41,.27,.08,.03,brass)
  }
  if(look?.role==='athlete'){
   block(head,0,.26,0,1.03,.105,.93,cream)
   for(const d of [-1,1])block(body,d*.12,1,.29,.082,.37,.04,cream)
  }
  if(look?.role==='vendor'||look?.role==='post'){
   block(body,0,1,.31,.105,1,.05,wood).rotation.z=.76
   block(body,.29,.76,.36,.49,.34,.17,wood)
   block(body,.29,.82,.46,.51,.14,.04,brass)
  }
  if(look?.role==='singer'){
   for(const d of [-1,1])block(head,d*.54,0,0,.18,.37,.36,brass)
   block(head,.42,-.2,.31,.06,.06,.65,navy)
   block(head,.29,-.2,.6,.27,.065,.065,navy)
   block(head,.15,-.2,.6,.14,.14,.14,brass)
  }
  if(look?.role==='ghost'){
   block(head,0,.45,0,1.04,.19,.97,cream)
   for(const d of [-1,1])block(head,d*.52,-.08,0,.13,1,.94,cream)
  }
  if(look?.role==='pilot'){
   block(head,0,.56,0,1.07,.25,.96,navy)
   block(head,0,.45,.52,.99,.08,.38,navy)
   block(head,0,.56,.49,.37,.08,.04,brass)
   block(body,0,1.09,.29,.12,.52,.05,navy)
   for(const d of [-1,1])block(body,d*.27,1.33,.28,.21,.07,.04,brass)
  }
  if(look?.role==='cook'){
   block(head,0,.57,0,.94,.31,.89,0xffffff)
   for(const x of [-.34,0,.34])block(head,x,.77,0,.41,.27,.95,0xffffff)
   block(body,0,.94,.29,.6,.55,.07,cream)
   block(body,0,1.19,.34,.54,.08,.04,coral)
  }
  if(look?.role==='kite'){
   block(body,.95,2.09,.12,.025,3.27,.025,cream).rotation.z=-.27
   block(body,1.39,3.8,.12,.85,.85,.075,coral).rotation.z=Math.PI/4
   block(body,1.39,3.8,.17,.06,1.2,.04,cream)
   block(body,1.39,3.8,.17,1.2,.06,.04,brass)
  }
  if(look?.role==='medic'){
   block(body,.17,1.16,.29,.21,.064,.04,coral)
   block(body,.17,1.16,.29,.064,.21,.04,coral)
  }
  if(look?.role==='thief'){
   block(head,0,-.257,.425,.96,.27,.1,navy)
   for(let i=0;i<3;i++)block(body,0,.82+i*.17,0,.71,.078,.49,cream)
  }
  if(look?.role==='officer'||look?.role==='guard'){
   block(body,.19,1.18,.28,.15,.19,.05,brass)
   block(body,0,.74,0,.74,.14,.53,navy)
   for(const d of [-1,1])block(body,d*.23,1,.285,.104,.63,.05,0xb4e83c)
   block(body,0,.91,.292,.7,.12,.05,0xfcfa83)
   block(head,0,.53,.53,.19,.17,.05,brass)
  }
  if(look?.role==='fire'){
   block(head,0,.54,0,1.06,.24,.98,0xf5c424)
   block(head,0,.69,0,.62,.15,.82,0xe83b28)
   block(head,0,.43,.46,1.06,.08,.35,0xf5c424)
   block(body,0,.92,.29,.71,.11,.05,0xfff176)
   block(body,0,1.15,.29,.71,.09,.05,0xfff176)
  }
  if(look?.role==='farmer'){
   block(head,0,.48,0,1.34,.11,1.34,0xdba24c)
   block(head,0,.62,0,.96,.18,.96,0xc98d3a)
   block(head,0,.77,0,.52,.18,.52,0xe6b562)
   block(body,0,1.25,.25,.66,.12,.14,coral)
  }
  if(look?.role==='driver'){
   block(head,0,.51,0,1.04,.2,.95,0x1d4f7a)
   block(head,0,.39,.48,1.02,.08,.38,navy)
   block(head,0,.52,.49,.26,.09,.04,brass)
   block(body,0,1.02,.29,.12,.68,.045,cream).rotation.z=-.55
  }
  if(look?.role==='painter'){
   block(head,.08,.56,0,1.02,.2,.98,0xc7364c)
   block(head,.12,.68,0,.22,.1,.22,0xc7364c)
   block(body,0,.94,.28,.58,.52,.06,cream)
   block(body,-.14,1.02,.32,.14,.14,.03,0x2ca9e1)
   block(body,.12,.9,.32,.15,.14,.03,brass)
   block(body,.02,.8,.32,.14,.12,.03,coral)
  }
  if(look?.role==='tech'){
   for(const d of [-1,1])block(head,d*.53,0,0,.16,.34,.32,0x21c7d8)
   block(head,0,.48,0,.98,.08,.22,navy)
   block(head,0,-.02,.43,.78,.2,.06,0x21c7d8)
   block(body,0,1.12,.29,.3,.2,.04,0x21c7d8)
  }
  if(style===0){
   block(head,0,.52,0,1.03,.18,.95,shirt)
   block(head,0,.38,.46,1.03,.1,.45,shirt)
   block(head,0,.53,.49,.23,.13,.03,cream)
  }else if(style===1){
   block(head,0,.56,-.22,.54,.27,.41,hair)
   block(head,0,.47,-.22,.56,.09,.43,shirt)
   block(head,.38,.21,.4,.18,.18,.055,brass)
  }else if(style===2){
   for(const side of [-1,1]){
    for(const yy of [-.15,.1])block(head,side*.215,yy,.44,.35,.036,.035,navy)
    for(const xx of [.054,.37])block(head,side*xx,-.02,.44,.036,.265,.035,navy)
   }
   block(head,0,.01,.44,.11,.033,.035,navy)
  }else if(style===3){
   block(head,0,.49,0,1.11,.15,1.03,brass)
   block(head,0,.62,0,.84,.18,.81,brass)
   block(head,0,.57,0,.87,.065,.85,coral)
  }
  for(let d of [-1,1])block(body,d*.235,1,.245,.06,.58,.045,cream)
 }
 if(mayor&&!crowned){
 block(head,0,.53,0,1.08,.31,.97,navy)
 block(head,0,.43,0,1.1,.088,1,brass)
 block(head,0,.356,.5,1,.075,.42,navy)
 block(head,0,.54,.51,.19,.17,.07,brass)
 }
 if(mayor)block(body,0,.98,-.248,.12,.93,.04,brass).rotation.z=-.73
 if(flight){
  shadow.visible=false
  for(const d of [-1,1]){
   block(body,d*.69,2.22,0,.052,.83,.056,navy)
   block(body,d*.69,1.89,0,.14,.14,.17,brass)
  }
 }
 rig={root,body,head,limbs,costume,shine:crowned?giftCrown(head):null};actors.set(key,rig)
 }
 const {root,body,head,limbs}=rig
 if(!m&&!flight){
  body.rotation.z=0
  body.scale.setScalar(1)
  body.position.set(0,0,0)
  if(!mayor)limbs[1].rotation.z=limbs[3].rotation.z=0
 }
 if(rig.shine){
  const phase=(clock*.84+n*.37)%2
  rig.shine.position.set(phase<1?-.51:.51,.38,.48)
  rig.shine.rotation.z=phase*1.57
  rig.shine.scale.setScalar(.01+1.18*Math.sin(phase*Math.PI)**6)
 }
 const defaultScale=key.startsWith('visitor:')?.72:mayor?(label?.walk?.74:.84):.84-.14*T.MathUtils.smoothstep(-z,0,6)
 root.scale.setScalar(defaultScale);root.visible=true;root.position.set(x,0,z);root.rotation.y=angle
 body.position.y=Math.abs(step)*.085+.018*Math.sin(clock*3+n)
 head.rotation.y=.105*Math.sin(clock*2+n)
 if(!mayor){
  head.userData.mouth.scale.y=label?.talking?.095+.055*Math.sin(clock*24):.038
  head.rotation.x=label?.talking?.06*Math.sin(clock*7):0
 }
 limbs.forEach((v,i)=>v.rotation.x=step*((i===0||i===3) ? .65 : -.65))
 if(!mayor&&!m&&!pose&&label?.react){
  if(label.react==='cheer'){
   body.position.y+=.22*Math.abs(Math.sin(clock*9+n))
   limbs[1].rotation.z=-2.25+.35*Math.sin(clock*11+n)
   limbs[3].rotation.z=2.25-.35*Math.sin(clock*11+n)
   head.rotation.x=-.12
  }else if(label.react==='shock'){
   body.position.y+=.09*Math.abs(Math.sin(clock*16+n))
   limbs[1].rotation.x=-2.15
   limbs[3].rotation.x=-2.15
   head.rotation.x=-.18
  }
 }
 if(pose){
  root.scale.setScalar(pose.scale||1)
  body.rotation.x=pose.lean||0
  body.rotation.z=pose.roll||0
  body.position.y+=pose.y||0
  head.rotation.y+=pose.turn||0
  if(pose.speaking)head.userData.mouth.scale.y=.11+.065*Math.sin(clock*25)
  head.rotation.x+=pose.nod||0
  limbs[1].rotation.x=pose.left??limbs[1].rotation.x
  limbs[3].rotation.x=pose.right??limbs[3].rotation.x
  limbs[1].rotation.z=pose.wave||0
  limbs[3].rotation.z=pose.spread||0
  limbs[0].rotation.x+=pose.kickL||0
  limbs[2].rotation.x+=pose.kickR||0
  if(pose.slot!=null){
   // Hinge the torso at the hips. Solve a two-link squat to keep feet at ground level.
   const bend=body.rotation.x
   body.position.z=-.67*Math.sin(bend)
   body.position.y+=.67*(1-Math.cos(bend))
   const flex=Math.acos(T.MathUtils.clamp(1+pose.y/.57,.1,1))
   for(const leg of [limbs[0],limbs[2]]){
    leg.rotation.x-=bend+flex
    leg.userData.knee.rotation.x=2*flex
    leg.userData.foot.rotation.x=-flex
    if(pose.sit){
     leg.rotation.x-=pose.sit*1.44
     leg.userData.knee.rotation.x+=pose.sit*1.44
    }
    if(pose.pedal!=null){
     const a=pose.pedal+(leg===limbs[0]?0:Math.PI)
     const forward=.06+.118*Math.cos(a),down=.33+.118*Math.sin(a)
     const fold=Math.acos(Math.min(1,Math.hypot(forward,down)/(.57*pose.scale)))
     leg.rotation.x=-bend-Math.atan2(forward,down)-fold
     leg.userData.knee.rotation.x=2*fold
     leg.userData.foot.rotation.x=-bend-leg.rotation.x-2*fold
    }
   }
   const happy=['senang','tertawa'].includes(pose.mood),shock=pose.mood==='kaget'
   const brow=pose.mood==='marah'?.49:pose.mood==='sedih'?-.46:happy?-.15:0
   for(const d of [-1,1]){
    head.userData[d].rotation.z=brow*d
    head.userData[d].position.y=shock?.21:.105
   }
   head.userData.mouth.scale.set(happy?.26:shock?.13:.16,shock?.15:happy?.085:.038,.03)
   body.position.y+=happy?.023*Math.sin(clock*7):0
   head.rotation.z=pose.mood==='jahil'?.18:happy?.055*Math.cos(clock*3):0
  }
 }
 if(flight){
  // Place the craft in camera space so it stays inside the portrait crop.
  const unit=4*Math.tan(camera.fov*Math.PI/360)/480
  const origin=new T.Vector3(flight.x-270,480-flight.y,-4/unit).multiplyScalar(unit)
  camera.localToWorld(origin)
  const ship=followShip
  ship.position.copy(origin)
  ship.quaternion.copy(camera.quaternion)
  ship.scale.setScalar(63*unit)
  ship.updateMatrixWorld()
  appendBlocks(crowd,ship)
  root.position.copy(origin).add(new T.Vector3(0,(crowned?-32:-15)*unit,0).applyQuaternion(camera.quaternion))
  root.quaternion.copy(camera.quaternion)
  root.rotateZ(flight.sway)
  root.scale.setScalar(46*unit)
  body.position.set(0,-2.63,0)
  limbs[1].rotation.z=-2.76
  limbs[3].rotation.z=2.76
  limbs[0].rotation.x=flight.kick*.52
  limbs[2].rotation.x=-flight.kick*.52
 }
 if(mayor){
  const mood=label.mood,angry=mood==='marah',sad=mood==='sedih',shock=mood==='kaget',laugh=mood==='tertawa'
  const beat=Math.sin(clock*18)
  const turn=mood&&!label.film?Math.min(1,(label.age-2.3)*3,(7-label.age)*3):0
  head.rotation.y-=turn*(mood==='jahil'?1.85:1.42)
  head.rotation.x=sad?.32:shock?-.19:angry?.15+label.hit*.25:laugh?.18*beat:0
  head.rotation.z=mood==='jahil'?-.22:mood==='senang'?.09*Math.sin(clock*6):0
  for(const d of [-1,1]){
   head.userData[d].rotation.z=d*(angry?.58:sad?-.43:0)
   head.userData[d].position.y=shock?.21:mood==='jahil'&&d===1?.19:.105
  }
  head.userData.mouth.scale.y=mood?.09+.055*beat+(shock?.08:0):.038
  limbs[1].rotation.x=angry?-1.92+label.hit*1.42:-.9-lift*.65
  limbs[3].rotation.x=shock?-2.5:laugh?-1.2+.28*beat:mood==='senang'?-1.5:0
  limbs[3].rotation.z=label.gesture==='wave'?2.38+.38*Math.sin(clock*13):0
  if(label.gesture==='wave')limbs[3].rotation.x=-.2
  body.position.y+=laugh?.055*(beat+1):shock?.12:0
 }
 if(m){
  effectProps(m,x,z)
  root.rotation.y=angle+m.spin
  root.position.x+=m.dx
  root.position.z+=m.dz
  body.rotation.z=m.roll
  body.scale.setScalar(m.scale)
  body.position.set(Math.sin(m.roll)*m.scale,1+m.dy-Math.cos(m.roll)*m.scale,0)
  limbs[1].rotation.z=-m.arms
  limbs[3].rotation.z=m.arms
  limbs[0].rotation.x=Math.sin(m.u*29)*.8
  limbs[2].rotation.x=-limbs[0].rotation.x
 }
 body.visible=false
 root.updateMatrixWorld()
 const onScreen=flight||m||inFrame(x,1.2,z,2.4)
 if(onScreen){
  if(m?.phase)zapActor(m,x,z)
  else appendBlocks(crowd,body)
 }
 if(label){
 const scale=root.scale.x
 const q=new T.Vector3(x,scale*(crowned?3.04:mayor?2.74:2.63),z).project(camera)
 const edge=new T.Vector3(x+scale*.55,scale*2.63,z).project(camera)
 const halfWidth=480*camera.aspect/camera.zoom
 heads.push({...label,mayor,x:270+halfWidth*q.x,y:480-480*q.y/camera.zoom,r:halfWidth*(edge.x-q.x)})
 }
}
const route=[
 [-.11,.02,-.5],[.79,-1.42,-.26],[1.58,-3.08,-.22],[2.37,-4.92,-.19],
 [3.16,-6.94,-.16],[3.88,-9.17,-.12],[2.77,-10.62,.31],[1.54,-11.46,.58],
 [.22,-11.93,.78],[-1.59,-12.04,.85],[-3.14,-12.22,1.1]
]
function place(j,exit){
 const i=Math.min(Math.floor(j),route.length-2)
 const [x,z,angle]=route[i].map((v,k)=>T.MathUtils.lerp(v,route[i+1][k],j-i))
 return [x-3*exit,z-.48*exit,angle]
}
const followShip=saucer.clone()
let clock=0,lift=0
function animate(s,t,a,fx,now){
 clock=t
 heads.length=0
 crowd.count=0
 g.clearRect(0,0,540,960)
 const elapsed=(now-(s.gesture?.time??0))/1000
 const gesture=elapsed>=0&&elapsed<3?s.gesture?.kind:null
 const mood=gesture?({wave:'senang',laugh:'tertawa',desk:'marah'})[gesture]:a>2.3&&a<7?s.queue[0]?.emotion:null
 const hit=gesture==='desk'?Math.max(0,1-Math.abs(elapsed-.9)*5):mood==='marah'?Math.max(0,1-Math.abs(a-3.2)*5):0
 if(s.shot){
  camera.position.set(...s.shot.eye)
  camera.lookAt(...s.shot.target)
 }else{
  camera.position.x=.074*hit*Math.sin(a*96)
  camera.position.y=6.85+.046*hit*Math.sin(a*123)
 }
 syncFrustum()
 let visTown=0
 for(const chunk of townChunks){
  const vis=frustum.intersectsBox(chunk.bounds)
  chunk.group.visible=vis
  if(vis)visTown++
 }
 if(!s.explore&&!s.inCity){
  frameStats.visibleAreas=visTown
  frameStats.totalAreas=townChunks.length
  frameStats.culledAreas=townChunks.length-visTown
  frameStats.lod2dAreas=0
 }
 street.count=0
 for(const {car,dir,phase} of traffic){
  const radius=.81,leg=19,turn=Math.PI*radius,cycle=2*(leg+turn)
  const pos=(t*1.86+phase*cycle)%cycle
  const bend=Math.min(Math.PI,Math.max(0,(pos-leg)/radius))
  car.position.x=dir*(6.67-radius*Math.cos(bend))
  car.position.z=pos<leg?8-pos:pos>leg+turn?-11+pos-leg-turn:-11-radius*Math.sin(bend)
  car.rotation.y=Math.PI-dir*bend
  car.visible=false
  if(!inFrame(car.position.x,.9,car.position.z,2.1))continue
  car.updateMatrixWorld();appendBlocks(street,car)
 }
 for(const {body,feet,phase} of walkers){
  body.position.z=-6+Math.sin(t*.19+phase)*5.8
  body.rotation.y=Math.cos(t*.19+phase)>0?0:Math.PI
  body.visible=false
  if(!inFrame(body.position.x,.95,body.position.z,1.3))continue
  feet[0].position.z=.12*Math.sin(t*7+phase)
  feet[1].position.z=-feet[0].position.z
  body.updateMatrixWorld();appendBlocks(street,body)
 }
 for(const c of skyClouds){
  const span=64
  const cx=((c.baseX+t*c.speed+span/2)%span+span)%span-span/2
  const cy=c.y+.18*Math.sin(t*.5+c.baseX)
  if(!inFrame(cx,cy,-35,3.8))continue
  c.root.position.set(cx,cy,-35)
  c.root.updateMatrixWorld();appendBlocks(street,c.root)
 }
 for(const b of gulls){
  const ang=t*.36+b.phase,nx=b.cx+Math.cos(ang)*b.rx,nz=b.cz+Math.sin(ang)*b.rz
  const ny=b.y+.28*Math.sin(t*1.6+b.phase)
  if(!inFrame(nx,ny,nz,1.2))continue
  b.bird.position.set(nx,ny,nz)
  b.bird.rotation.set(0,-ang,Math.sin(ang)*.12)
  const flap=Math.sin(t*7.2+b.phase)*.48
  b.wingL.rotation.z=flap;b.wingR.rotation.z=-flap
  b.bird.updateMatrixWorld();appendBlocks(street,b.bird)
 }
 if(inFrame(buoy.position.x,0,buoy.position.z,1.6)){
  buoy.position.y=-.52+.08*Math.sin(t*2.4)
  buoy.rotation.set(.08*Math.sin(t*1.9),t*.2,.09*Math.cos(t*2.1))
  buoy.updateMatrixWorld();appendBlocks(street,buoy)
 }
 if((activeSky.startsWith('twilight')||activeSky.startsWith('sunset'))&&inFrame(-5.3,8.76,-19,5.5)){
  beacon.rotation.y=t*.95
  beacon.updateMatrixWorld();appendBlocks(street,beacon)
 }
 const lv=s.city?.level||s.cityLevel||1
 if(!s.explore){
  if(lv>=2&&inFrame(0,3.3,-5.5,4.5)){
   lvLanterns.position.y=.05*Math.sin(t*2.2)
   lvLanterns.updateMatrixWorld();appendBlocks(street,lvLanterns)
  }
  if(lv>=3){
   const fx=-1.8-Math.sin(t*.25)*4.2
   if(inFrame(fx,.5,-20.8,3.6)){
    lvFerry.position.set(fx,.05*Math.sin(t*2.6),-20.8)
    lvFerry.rotation.set(0,Math.cos(t*.25)<0?0:Math.PI,.04*Math.sin(t*2.2))
    lvFerry.updateMatrixWorld();appendBlocks(street,lvFerry)
   }
  }
  if(lv>=4){
   const bx=3.8+Math.sin(t*.16)*3.6,by=9.8+Math.sin(t*.9)*.55
   if(inFrame(bx,by,-26.5,3)){
    lvBalloon.position.set(bx,by,-26.5);lvBalloon.rotation.y=t*.22
    lvBalloon.updateMatrixWorld();appendBlocks(street,lvBalloon)
   }
  }
  if(lv>=5&&inFrame(3.15,1.2,-12.5,2.2)){
   lvStar.rotation.y=t*1.6
   lvMonument.updateMatrixWorld();appendBlocks(street,lvMonument)
  }
 }
 street.instanceMatrix.needsUpdate=true
 street.instanceColor.needsUpdate=true
 boat.position.x=1.05+Math.sin(t*.32)*2.22;boat.position.y=.05*Math.sin(t*2.3);boat.rotation.z=.055*Math.sin(t*2)
 boat.visible=inFrame(boat.position.x,1.1,boat.position.z,3.4)
 stamp.visible=inFrame(stamp.position.x,1.2,stamp.position.z,1.4)
 for(const {root} of actors.values())root.visible=false
 const visitor=s.explore
 if(visitor&&!visitor.hidden){
  if(visitor.riding){
   scooter.position.set(visitor.x,0,visitor.z)
   scooter.rotation.set(0,visitor.angle,visitor.lean||0)
   scooter.scale.setScalar(.78)
   scooter.updateMatrixWorld();appendBlocks(crowd,scooter)
  }
  const ridePose=visitor.riding?{scale:.72,y:.22+.02*Math.sin(t*18),roll:visitor.lean||0,left:-1.15,right:-1.15}:null
  actor('visitor:'+visitor.id,visitor.id,visitor.x,visitor.z,visitor.angle,visitor.riding?0:visitor.step,visitor.talking?{talking:true}:null,false,null,null,!!visitor.crowned,ridePose,s.costume)
 }
 for(const person of s.cast||[]){
  const lead=person.slot===0||person.role==='hero'||person.role==='guard'
  actor(person.key||'scene:'+person.role+':'+person.id,person.id,person.x,person.z,person.angle,person.step,null,false,null,null,!!person.crowned,person,lead?s.costume:null)
 }
 if(typeof solidBatches!=='undefined')for(const mesh of solidBatches.values())mesh.count=0
 if(s.movingItems)renderMotionItems(s)
 if(s.props){
  const piece=new T.Object3D(),color=new T.Color()
  for(const [x,y,z,w,h,d,tint,rz=0,rx=0,ry=0] of s.props){
   piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.set(rx,ry,rz)
   piece.updateMatrix()
   crowd.setMatrixAt(crowd.count,piece.matrix)
   crowd.setColorAt(crowd.count++,color.setHex(tint))
  }
 }
 const progress=T.MathUtils.clamp(a/1.15,0,1)
 const shift=1-progress*progress*(3-2*progress)
 const p0=s.queue[0],m0=p0?rejectionMotion(p0,a):null
 const crowdCheer=!!(fx||now<(s.fireworks?.until||0)||now<(s.partyUntil||0)||(p0&&!p0.chat&&!p0.effect&&a>7.65&&a<9.4))
 const crowdShock=!!(m0&&m0.u>.12&&m0.u<.85)
 for(let i=0;i<s.queue.length&&s.shot?.type!=='mayor';i++){
 const p=s.queue[i],j=i+shift,exit=i===0&&!p.effect&&!p.ride?Math.max(0,a-(p.chat?7.2:8.55)):0
 const m=i===0?m0:null
 const [x,z,heading]=place(j,exit)
 const gait=exit||shift?Math.sin(t*14):0
 const outfit=i===0&&s.costume?s.costume:!p.gift&&!p.chat?jobCostume(p.job):null
 const react=i>0&&!shift?(crowdShock?'shock':crowdCheer?'cheer':null):null
 actor(p.name+':'+p.id,p.id,x,z,exit?-1.72:heading,gait,exit||m?null:{name:p.name,index:i,priority:p.priority,react,talking:s.shot?.type==='guest'},false,m,null,!!p.crowned,null,outfit)
 }
 lift=!s.queue[0]?.chat&&a>6.85&&a<7.68?Math.min(1,(a-6.85)*2,(7.68-a)*7):0
 stamp.position.y=1.02+lift*.76
 stamp.rotation.z=lift*.25
 if(s.shot?.type!=='guest')actor('mayor',3,-1.36,2.25,2.54,0,{name:'Wali Kota • '+s.mayor,mood,hit,gesture,film:!!s.shot,walk:s.shot?.type==='walk',age:gesture?2.3+elapsed:a},true,null,null,!!s.mayorCrowned)
 const flight=followFlight(s.follow,now)
 if(flight)actor('follow:'+flight.id,flight.id,0,0,0,0,null,false,null,flight,!!s.follow.crowned)
 if(fx?.label==='Parade untuk'||fx?.kind==='parade')for(let i=0;i<6;i++)
 actor('parade'+i,i,(now-fx.time)*.003-3-i*1.2,3.77,1.29,Math.sin(t*15))
 for(const [key,{root}] of actors)if(!root.visible){world.remove(root);actors.delete(key)}
 crowd.instanceMatrix.needsUpdate=true
 crowd.instanceColor.needsUpdate=true
 renderer.render(world,camera)
}







