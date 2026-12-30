// A pedal rickshaw, facing local +X. Wheel centres, foot rests and saddle use
// the same coordinates as the rider rig. Parts are baked into the film batch.
function becakParts(distance){
 const pieces=[]
 const b=(...v)=>pieces.push(v)
 const steel=0xd6e1e5,ink=0x122239,red=0xc72b32,cream=0xffedc9,cyan=0x00a99e,
  gold=0xffbf36,teal=0x006864,rubber=0x142031,white=0xfffbef,honey=0xc77d2d
 const pi=Math.PI,deg=180/pi
 function strut(x1,y1,x2,y2,z,w,c){
  b((x1+x2)/2,(y1+y2)/2,z,Math.hypot(x1-x2,y1-y2),w,w,c,Math.atan2(y2-y1,x2-x1)*deg)
 }
 function arc(x,y,z,r,w,thickness,c,count=28,start=0,end=2*pi){
  const slice=(end-start)/count
  for(let i=0;i<count;i++){
   const v=start+(i+.5)*slice
   b(x+r*Math.cos(v),y+r*Math.sin(v),z,w,(2*r+w)*Math.tan(slice/2),thickness,c,v*deg)
  }
 }
 function wheel(x,z,side){
  const y=.563,phase=-distance/.555
  arc(x,y,z,.51,.098,.135,rubber)
  arc(x,y,z,.45,.031,.105,cream)
  arc(x,y,z,.422,.035,.085,steel)
  for(let i=0;i<10;i++){
   const a=phase+i*pi/10
   b(x,y,z,.845,.017,.021,steel,a*deg)
  }
  b(x,y,z,.15,.15,.22,ink,phase*deg)
  b(x,y,z+side*.128,.11,.11,.06,gold,phase*deg)
  const a=phase+.22
  b(x+.34*Math.cos(a),y+.34*Math.sin(a),z+side*.028,.105,.055,.028,gold,a*deg)
  arc(x,y,z,.613,.058,.192,side===1?red:teal,14,.21,pi-.21)
  arc(x,y,z+side*.101,.607,.026,.018,gold,14,.21,pi-.21)
  for(const d of [-1,1])strut(x,y,x+d*.51,y+.31,z+side*.086,.027,steel)
 }
 // Single rear wheel and bicycle frame.
 wheel(-1.52,0,1)
 b(-1.47,.55,0,.17,.16,.43,steel)
 for(const z of [-.14,.14]){
  strut(-1.53,.56,-1.2,1.25,z,.066,teal)
  strut(-1.53,.56,-.97,.72,z,.063,teal)
  strut(-.97,.72,-.38,1.35,z,.086,red)
  strut(-1.2,1.24,-.97,.72,z,.066,teal)
  strut(-1.17,1.21,-.35,1.36,z,.057,gold)
 }
 b(-1.91,1.07,0,.115,.09,.23,red)
 b(-1.17,1.31,0,.14,.22,.13,steel)
 b(-1.19,1.432,0,.47,.1,.45,ink)
 b(-1.19,1.488,0,.42,.052,.425,0x84412e)
 strut(-.38,1.26,-.55,1.73,0,.09,steel)
 b(-.55,1.72,0,.07,.07,.93,steel)
 for(const s of [-1,1])b(-.55,1.72,.38*s,.12,.105,.24,rubber)
 b(-.55,1.81,.21,.12,.12,.14,gold)
 // Chain, sprocket and opposed pedals.
 arc(-1.12,1.075,.188,.133,.03,.035,steel,14)
 for(const h of [-.05,.05])strut(-1.52,.56+h,-1.12,1.075+2*h,.19,.021,ink)
 for(const s of [-1,1]){
  const a=distance*3.8+(s>0?0:pi)
  const px=-1.12+.118*Math.cos(a),py=1.075-.118*Math.sin(a)
  strut(-1.12,1.075,px,py,s*.205,.038,steel)
  b(px,py,.232*s,.225,.046,.189,ink)
 }
 // Low front step, padded bench and double-sided painted carriage.
 b(.42,.59,0,2,.16,1.6,teal)
 b(.56,.67,0,1.96,.07,1.65,gold)
 b(.39,.807,0,.86,.24,1.53,red)
 b(.4,.96,0,.84,.14,1.51,0x932231)
 b(.4,1.034,0,.82,.055,1.51,red)
 b(-.015,1.42,0,.13,.95,1.53,0x922637,6)
 for(let k=-3;k<=3;k++)b(.063,1.42,k*.206,.095,.815,.188,red,6)
 b(1.21,.656,0,.71,.072,1.58,ink)
 for(let k=0;k<5;k++)b(.934+k*.135,.702,0,.074,.027,1.45,steel)
 b(1.582,.71,0,.14,.44,1.69,cyan)
 b(1.66,.88,0,.043,.062,1.71,gold)
 b(1.66,.59,0,.046,.08,1.71,red)
 b(1.68,.72,0,.052,.215,.56,ink)
 for(let i=-2;i<=2;i++)b(1.712,.728,i*.085,.018,.084,.041,cream)
 b(1.55,.435,0,.16,.085,1.85,steel)
 b(.68,.56,0,.13,.13,2.24,steel)
 for(const s of [-1,1]){
  wheel(.68,1.012*s,s)
  const z=s*.803
  b(.39,1.01,z,1.43,.566,.097,teal)
  b(.375,1.325,z,1.48,.095,.154,honey)
  b(.375,1.39,z,1.49,.058,.152,gold)
  b(-.145,1.039,z+s*.071,.37,.37,.038,gold,45)
  b(-.145,1.039,z+s*.094,.224,.224,.037,red,45)
  for(const dx of [-.18,.12,.42,.72])strut(dx,.7,dx+.35,1.31,z-s*.05,.044,steel)
  b(1.681,.783,s*.645,.092,.18,.205,gold)
  b(1.74,.783,s*.645,.045,.13,.135,white)
  // Slender canopy struts and folding fan hinge.
  strut(-.225,.89,-.26,2.56,z,.047,steel)
  strut(-.22,1.38,.69,2.66,z,.041,gold)
  strut(-.22,1.38,.147,2.61,z,.039,steel)
  b(-.22,1.38,z,.13,.13,.15,gold,45)
  b(1.24,2.49,z,.038,.25,.038,gold)
  b(1.24,2.364,z,.078,.122,.078,red)
 }
 // Arched fabric roof with scallops, piping and a contrasting centre stripe.
 for(let i=-6;i<=6;i++){
  const z=i*.151,y=2.92-.274*z*z,angle=-Math.atan(.548*z)*deg
  const shade=Math.abs(i)===6?teal:i%2===0?0x14b7aa:cyan
  b(.494,y,z,1.725,.085,.18,shade,0,angle)
  b(-.36,y-.09,z,.076,.24,.178,teal,0,angle)
  b(1.36,y-.078,z,.069,.203,.177,i%2===0?cream:gold,0,angle)
  b(1.36,y-.19,z,.066,.058,.116,i%2===0?cream:gold,0,angle)
  b(1.394,y+.012,z,.037,.043,.183,red,0,angle)
 }
 for(const s of [-1,1]){
  b(.494,2.637,.981*s,1.77,.074,.055,gold)
  b(.494,2.548,.965*s,1.76,.126,.05,red)
  for(let i=0;i<10;i++)b(-.268+i*.17,2.503,.998*s,.083,.083,.029,cream,45)
 }
 return pieces
}

function poseBecak(state,ride,vehicle,u,site){
 const {pose}=vehicle
 const phase=(a,b)=>T.MathUtils.smoothstep(u,a,b)
 const dir=ride.dir
 const center=site.x+pose[1],depth=site.z+pose[3]
 // A shallow three-quarter view exposes both front wheels and the driver.
 const yaw=dir>0?-.235:Math.PI+.235
 pose[2]=0;pose[4]=pose[5]=0;pose[6]=yaw*180/Math.PI;pose[7]=1
 const distance=vehicle.distance=dir*(pose[1]-ride.origin)
 const driverSlot=ride.driver?0:1
 const riderSlot=ride.driver?1:0
 function seat(slot,dx,dz){
  let person=state.cast.find(p=>p.slot===slot)
  if(!person){
   person={slot,role:'motion'+slot,id:slot===1?56:state.motion?.shot.p.id??14,mood:'senang'}
   state.cast.push(person)
  }
  Object.assign(person,{x:center+dx*Math.cos(yaw)+dz*Math.sin(yaw),z:depth-dx*Math.sin(yaw)+dz*Math.cos(yaw),
   angle:Math.PI/2+yaw,scale:.84,step:0,lean:0,turn:-dir*.22,nod:0,wave:0,spread:0,kickL:0,kickR:0})
  return person
 }
 const driver=seat(driverSlot,-1.18,0)
 Object.assign(driver,{y:1.49-.67*.84,left:-1.33,right:-1.33,lean:.19,pedal:distance*3.8})
 if(ride.mode==='park'&&ride.driver)return
 const enter=ride.mode==='board'?phase(.12,.82):ride.mode==='exit'?1-phase(.18,.9):ride.mode==='park'?0:1
 const approach=1-enter
 const rider=seat(riderSlot,.474+1.66*approach,.04+.52*approach)
 const stepping=Math.sin(enter*Math.PI)
 Object.assign(rider,{sit:enter,y:(1.063-.67*.84)*enter+.235*stepping,
  angle:Math.PI/2+yaw-dir*2.52*approach,turn:-dir*(.29+.14*Math.cos(u*Math.PI*2)),
  lean:.086+.1*stepping,step:.62*stepping*Math.sin(u*16),
  left:-.75*enter,right:-.8*enter,nod:.07*Math.sin(u*7)})
 if(ride.mode==='ride'&&rider.mood==='senang'){
  rider.right-=phase(.22,.48)*(1-phase(.71,.96))*.99
 }
}
