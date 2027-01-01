// Sample only numeric, validated animation data. No timers or mutable playhead.
function motionTrack(track,u){
 const t=100*u
 let i=1
 while(i<track.length&&track[i][0]<t)i++
 const a=track[i-1],b=track[i]||a
 const k=a===b?0:Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])))
 const f=k*k*(3-2*k)
 return {a,b,f,pose:a.map((v,j)=>v+(b[j]-v)*f)}
}

function stageMotion(state,shot,u,models){
 const {site,motion,p}=shot
 const {x,z}=site,rad=Math.PI/180
 state.queue=[]
 state.explore={hidden:true,x,z}
 state.inCity=true
 state.cast=motion.people.map(({who,mood,keys})=>{
  const {a,b,pose}=motionTrack(keys,u)
  const [,px,pz,yaw,lift,lean,turn,nod,left,right,openL,openR,kickL,kickR]=pose
  const moving=Math.hypot(b[1]-a[1],b[2]-a[2])
  const speed=100*moving/(Math.max(1,b[0]-a[0])*shot.duration)
  const step=Math.min(1.28,speed*1.16)*Math.sin(u*shot.duration*10+who*2)
  const scale=who===2?.67:1
  return {id:who?[0,21,14,40,7][who]:p.id,role:'motion'+who,slot:who,scale,crowned:!who&&p.crowned,
   x:x+px,z:z+pz,angle:yaw*rad,y:lift*scale,step,mood,lean:lean*rad,turn:turn*rad,nod:nod*rad,
   left:-left*rad+(left<15?step*.46:0),right:-right*rad-(right<15?step*.46:0),
   wave:-openL*rad,spread:openR*rad,kickL:-kickL*rad,kickR:-kickR*rad}
 })
 state.movingItems=motion.items.map(item=>{
  const sample=motionTrack(item.keys,u)
  const {a,b,f}=sample
  for(const [k,power] of [[a,1-f],[b,f]]){
   if(!k[8]||power===0)continue
   const person=state.cast.find(v=>v.slot===Math.abs(k[8])-1)
   const side=k[8]>0?'right':'left'
   // Keep a held item above waist height while preserving higher gestures.
   person[side]=Math.min(person[side],-1.31*Math.min(1,power*3))
  }
  const hero=state.cast.find(v=>v.slot===0)
  const path=item.keys.at(-1)[1]-item.keys[0][1]
  if(hero&&item.model==='gerobak'&&Math.abs(path)>1&&!a[8]&&!b[8]){
   const dir=Math.sign(path)
   const center=sample.pose[1]-.64*dir
   sample.pose[1]=center+.87*dir
   sample.pose[3]=hero.z-z
   sample.pose[6]=dir>0?180:0
   hero.x=x+center-.75*dir
   hero.angle=dir*Math.PI/2
   hero.left=hero.right=-1.14
   hero.lean=.09
  }
  return {...sample,model:item.model}
 })
 state.models=models
 const [,tx,ty,tz,d,yaw,tilt]=motionTrack(motion.camera,u).pose
 const ang=rad*yaw,h=rad*tilt
 // Separate actors in one depth lane. Allow passes in different lanes.
 const order=motion.people.map((actor,i)=>({actor:state.cast[i],start:actor.keys[0][1]})).sort((a,b)=>a.start-b.start)
 const horizontal=a=>(a.x-x)*Math.cos(ang)-(a.z-z)*Math.sin(ang)
 const total=order.reduce((s,o)=>s+o.actor.x,0)
 for(let i=1;i<order.length;i++){
  const prev=order[i-1].actor,next=order[i].actor
  const space=.76*(prev.scale+next.scale)
  const separate=1-T.MathUtils.smoothstep(Math.abs(prev.z-next.z),.8,1.35)
  next.x+=separate*Math.max(0,space-horizontal(next)+horizontal(prev))/Math.cos(ang)
 }
 const excess=(order.reduce((s,o)=>s+o.actor.x,0)-total)/order.length
 for(const {actor} of order)actor.x-=excess
 if(motion.ride){
  const vehicle=state.movingItems.find(m=>m.model==='becak')
  const {dir,mode}=motion.ride
  poseBecak(state,motion.ride,vehicle,u,site)
  const angle=dir*rad*(mode==='ride'?15+14*u:24-11*u)
  const radius=mode==='ride'?10.65-.75*Math.sin(Math.PI*u):11.3
  const cx=x+vehicle.pose[1]+dir*(mode==='ride'?.06:.18),cz=z+vehicle.pose[3]
  state.shot={type:'motion',target:[cx,1.52,cz],eye:[cx+Math.sin(angle)*radius,3.35+.6*u,cz+Math.cos(angle)*radius]}
  return
 }
 // Fit the current cast into the portrait safe area while following the camera track.
 const subjects=state.cast.map(a=>({x:a.x,z:a.z,h:a.y+2.5*a.scale,r:.66}))
 for(const {a,b,pose,model} of state.movingItems){
  if((a[8]&&b[8])||pose[7]<.01)continue
  subjects.push({x:x+pose[1],z:z+pose[3],h:pose[2]+.65*pose[7],r:(model==='gerobak'?1.12:.64)*pose[7]})
 }
 const xs=subjects.map(a=>a.x),mid=(Math.max(...xs)+Math.min(...xs))*.5
 const focus=T.MathUtils.lerp(x+tx,mid,.38)
 const top=Math.max(...subjects.map(a=>a.h))
 const height=Math.max(ty,top*.52)
 let distance=d
 for(const actor of subjects){
  const dx=actor.x-focus,dz=actor.z-z-tz
  const side=Math.abs(dx*Math.cos(ang)-dz*Math.sin(ang))
  const depth=dx*Math.sin(ang)+dz*Math.cos(ang)
  distance=Math.max(distance,(side+actor.r)/.226+depth,(top-height)/.345+depth,height/.32+depth)
 }
 distance=Math.min(19,distance)
 const arc=Math.sin(u*Math.PI)
 const target=[focus,height,z+tz]
 const radius=(distance-.28*arc)*Math.cos(h)
 state.shot={type:'motion',target,eye:[focus+Math.sin(ang+.025*arc)*radius,height+distance*Math.sin(h)+.1*arc,z+tz+Math.cos(ang+.025*arc)*radius]}
}

const motionModels=(()=>{
 const red=0xc73925,gold=0xffb42e,cream=0xfff3d1,ink=0x1d3043,wood=0x98552f,
  green=0x27ad65,steel=0xadc4c7,aqua=0x43d4dd,white=0xfffcf7,blue=0x2384cb
 const result=Object.create(null)
 let parts
 function begin(id){parts=result[id]=[]}
 function b(...args){parts.push(args)}
 function wheel(x,y,z,r){
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   b(x+r*Math.cos(a),y+r*Math.sin(a),z,r*.86,r*.25,.11,ink,i*45+90)
  }
  for(let i=0;i<4;i++)b(x,y,z,1.95*r,.035,.07,steel,i*45)
  b(x,y,z,.16,.16,.14,gold)
 }
 begin('gerobak')
 b(0,.72,0,1.72,.71,.82,red);b(0,1.11,0,1.88,.12,.98,wood)
 b(0,.74,.42,1.56,.52,.05,gold);b(0,.74,.46,1.39,.39,.05,red)
 for(const x of [-.78,.78])for(const z of [-.37,.37])b(x,1.46,z,.073,1.17,.073,wood)
 for(const z of [-.51,.51])wheel(-.44,.34,z,.304)
 b(.67,.22,0,.11,.44,.52,wood)
 b(-.47,1.44,0,.61,.55,.73,aqua);b(-.47,1.74,0,.73,.09,.77,cream)
 for(let i=0;i<3;i++)b(-.65+i*.2,1.34,.37,.18,.16,.1,0xe9b37b)
 b(.33,1.31,0,.57,.32,.54,steel);b(.33,1.5,0,.67,.07,.61,white);b(.33,1.57,0,.21,.09,.17,ink)
 for(let i=0;i<9;i++){
  const c=i%2?cream:red
  b(-.88+i*.22,2,0,.22,.14,1.14,c)
  b(-.88+i*.22,1.87,.54,.22,.2,.12,c)
 }
 b(1.06,1.03,0,.42,.08,.68,wood)
 begin('mangkuk')
 b(0,-.13,0,.36,.1,.36,blue);b(0,-.036,0,.52,.17,.51,white)
 b(0,.05,0,.61,.064,.59,blue);b(0,.1,0,.55,.052,.54,0xffc453)
 for(let i=0;i<5;i++)b(.16*Math.cos(i*1.26),.166,.16*Math.sin(i*1.26),.15,.14,.15,0xa85f31,15*i)
 b(0,.16,0,.16,.08,.21,green);b(.24,.25,0,.063,.48,.062,steel,-34)
 begin('meja');b(0,.94,0,1.95,.14,1.08,wood)
 for(const x of [-.8,.8])for(const z of [-.39,.39])b(x,.44,z,.14,.88,.14,wood)
 begin('bangku');b(0,.52,0,1.52,.14,.68,0xee893a);b(0,.91,-.3,1.52,.47,.1,wood)
 for(const x of [-.61,.61])b(x,.25,0,.16,.5,.59,ink)
 begin('paket');b(0,0,0,.62,.52,.48,0xd88d53);b(0,0,0,.14,.53,.5,cream)
 begin('bunga');b(0,-.09,0,.04,.66,.05,green);b(-.1,-.16,0,.24,.095,.07,green,-35)
 for(let i=0;i<7;i++)b(.14*Math.cos(i*.9),.22+.14*Math.sin(i*.9),0,.16,.16,.1,0xff497d)
 b(0,.22,.059,.16,.16,.12,gold)
 begin('payung');b(0,0,0,.052,1.34,.052,ink)
 for(let i=0;i<4;i++)b(0,.54+i*.119,0,1.86-i*.43,.13,1.85-i*.43,i%2?gold:red)
 begin('kamera');b(0,0,0,.57,.34,.23,ink);b(.14,.21,0,.19,.09,.17,steel)
 b(0,0,.16,.26,.26,.18,steel);b(0,0,.26,.21,.21,.05,blue)
 begin('kertas');b(0,0,0,.46,.58,.045,cream)
 for(let i=0;i<3;i++)b(0,.134-i*.098,.028,.33,.035,.018,ink)
 begin('buku');b(0,0,0,.5,.62,.11,blue);b(0,.08,.06,.32,.15,.03,gold)
 begin('sepeda');for(const x of [-.64,.64])wheel(x,.41,0,.365)
 b(0,.58,0,1.32,.085,.08,red,13);b(-.28,.68,0,.085,.65,.08,red,15)
 b(-.36,1,0,.34,.095,.2,ink);b(.57,.83,0,.092,.9,.08,steel,10);b(.49,1.26,0,.1,.09,.63,ink)
 begin('lampu');b(0,0,0,.38,.43,.37,0xffdb69)
 for(const y of [-.25,.25])b(0,y,0,.46,.09,.45,ink)
 begin('koin');b(0,0,0,.25,.25,.065,gold);b(0,0,.04,.12,.12,.03,cream)
 begin('piala');b(0,-.29,0,.47,.1,.34,ink);b(0,-.125,0,.13,.28,.13,gold)
 for(let i=0;i<4;i++)b(0,.027+i*.081,0,.24+i*.11,.09,.23+i*.07,gold)
 begin('pot');b(0,.22,0,.51,.44,.51,red);b(0,.46,0,.62,.12,.62,0xe67c39)
 return result
})()

const solidBatches=new Map()
function shapeBatch(shape){
 if(shape==='box')return crowd
 if(!solidBatches.has(shape)){
  const geometry={
   cylinder:()=>new T.CylinderGeometry(.5,.5,1,16),
   cone:()=>new T.ConeGeometry(.5,1,16),
   sphere:()=>new T.SphereGeometry(.5,16,10),
   ring:()=>new T.TorusGeometry(.432,.068,8,24).scale(1,1,1/.136)
  }[shape]()
  const batch=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.76,metalness:.05}),12*24)
  batch.count=0
  batch.castShadow=batch.receiveShadow=true
  batch.frustumCulled=false
  world.add(batch)
  solidBatches.set(shape,batch)
 }
 return solidBatches.get(shape)
}

// Blend between hand-local and world-space coordinates at each transfer.
function renderMotionItems(state){
 const {x,z}=state.explore
 const grip=(key)=>{
  const hand=key[8]
  const point=new T.Vector3(key[1],key[2],key[3])
  if(!hand)return point.add(new T.Vector3(x,0,z))
  const person=state.cast.find(p=>p.slot===Math.abs(hand)-1)
  const rig=actors.get('scene:'+person.role+':'+person.id)
  return point.add(new T.Vector3(0,-.62,0).applyMatrix4(rig.limbs[hand>0?3:1].matrixWorld))
 }
 const part=new T.Object3D(),root=new T.Object3D(),color=new T.Color(),matrix=new T.Matrix4(),r=Math.PI/180
 for(const {a,b,f,pose,model,distance} of state.movingItems){
  if(pose[7]<.001)continue
  root.position.copy(grip(a)).lerp(grip(b),f)
  // Keep tethered props above the sand and connect the bridle to the wrist.
  if(/^(layang|kite)/.test(model)&&state.cast.some(v=>v.slot===0)){
   const hand=grip([0,0,0,0,0,0,0,0,1])
   root.position.y=Math.max(.78*pose[7],root.position.y)
   root.position.y+=.64*pose[7]*T.MathUtils.smoothstep(root.position.y,1.7,2.4)
   const delta=root.position.clone().sub(hand)
   if(delta.length()>.1){
    part.position.copy(hand).lerp(root.position,.5)
    part.scale.set(.021,delta.length(),.021)
    part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
    part.updateMatrix()
    crowd.setMatrixAt(crowd.count,part.matrix)
    crowd.setColorAt(crowd.count++,color.setHex(0x594638))
   }
  }
  root.rotation.set(pose[5]*r,pose[6]*r,pose[4]*r)
  root.scale.setScalar(pose[7])
  root.updateMatrix()
  const blocks=model==='becak'?becakParts(distance):motionModels[model]||state.models.find(o=>o.name===model).blocks
  for(const [px,py,pz,w,h,d,hex,rz=0,rx=0,ry=0,shape='box'] of blocks){
   part.position.set(px,py,pz)
   part.scale.set(w,h,d)
   part.rotation.set(rx*r,ry*r,rz*r)
   part.updateMatrix()
   matrix.multiplyMatrices(root.matrix,part.matrix)
   const mesh=shapeBatch(shape)
   mesh.setMatrixAt(mesh.count,matrix)
   mesh.setColorAt(mesh.count++,color.setHex(hex))
  }
 }
 for(const mesh of solidBatches.values()){
  mesh.instanceMatrix.needsUpdate=true
  if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
 }
}
