import {places} from './atlas.mjs'

// Only constructed by Jelajah or a movie that needs a location shot.
function makeIsland(filming=false){
 const red=0xe74738,aqua=0x25b9bf,blue=0x316bb6,green=0x299460,yellow=0xffc433,white=0xfff9e8,slate=0x364459
 const leaf=0x75c542,glass=0x63c9dd,pink=0xe7518c,orange=0xf17832
 const walls=[],baseChunks=[],districtChunks=[],updates=[],signs=[]
 const bounds={left:-101,right:101,top:-13.25,bottom:125}
 let tile,ox,oz
 function start(x,z){ox=x;oz=z;tile=group(world,x,0,z)}
 function collectMeshes(root){
  const list=[]
  root.traverse(o=>{if(o.geometry===cube||o.geometry===quad2d)list.push(o)})
  return list
 }
 const lodPalette={
  pantai:[0xffdc89,aqua,0x11a252],pasar:[0xffb454,red,cream],wahana:[0xa22556,yellow,aqua],
  pelabuhan:[blue,yellow,red],marina:[white,blue,aqua],bandara:[cream,aqua,navy],
  kebun:[red,green,white],stadion:[green,blue,white],kota:[0x538dbe,cream,slate],
  seni:[0x53378c,pink,yellow],klinik:[white,aqua,red],sekolah:[white,blue,cream],
  kafe:[0xf3ad78,red,wood],polisi:[white,blue,navy],damkar:[white,red,yellow],bengkel:[white,yellow,slate]
 }
 // Ultra-lightweight 2D Balok silhouette proxy (~12 tris) shown when a district is far away in the frame.
 function makeLod2D(site){
  const [bodyC,roofC,accentC]=lodPalette[site.id]||[cream,coral,navy]
  const h=site.id==='kota'?22:site.id==='wahana'?15:site.id==='klinik'?12:8.5
  const w=site.id==='stadion'||site.id==='bandara'?24:18
  const g2=group(world,site.x,0,site.z-10)
  for(const rot of [0,Math.PI,Math.PI/2,-Math.PI/2]){
   const side=group(g2);side.rotation.y=rot
   const span=rot===0||rot===Math.PI?w:10
   const zOff=rot===0||rot===Math.PI?5:w/2
   panel2d(side,0,h/2,zOff,span,h,bodyC,0)
   panel2d(side,0,h+1.1,zOff,span*.92,2.2,roofC,0)
   panel2d(side,0,h*.52,zOff+.06,span*.55,h*.28,accentC,0)
  }
  g2.updateMatrixWorld()
  const baked=bakeOptimized(collectMeshes(g2),false)
  world.remove(g2)
  baked.group.visible=false
  return baked
 }
 function bakeDistrict(site,shadows=true){
  tile.updateMatrixWorld()
  const baked=bakeOptimized(collectMeshes(tile),shadows)
  baked.group.visible=false
  const lod2d=makeLod2D(site)
  districtChunks.push({site,...baked,lod2d})
  world.remove(tile)
 }
 function bakeBase(){
  tile.updateMatrixWorld()
  const quadrants={nw:[],ne:[],sw:[],se:[],floor:[]}
  for(const o of collectMeshes(tile)){
   o.matrixWorld.decompose(_vPos,_vQuat,_vScale)
   if(_vScale.x>=180||_vScale.z>=120){quadrants.floor.push(o);continue}
   const key=(_vPos.z<56?'n':'s')+(_vPos.x<0?'w':'e')
   quadrants[key].push(o)
  }
  for(const [name,list] of Object.entries(quadrants)){
   if(!list.length)continue
   const baked=bakeOptimized(list,false)
   baked.group.visible=false
   baseChunks.push({name,...baked})
  }
  world.remove(tile)
 }
 function solid(x,z,w,d,h=3){
  walls.push({x:ox+x,z:oz+z,w:w/2,d:d/2,h})
 }
 const b=(...a)=>block(tile,...a)
 function mass(x,z,w,h,d,color){
  solid(x,z,w,d,h)
  return b(x,h/2,z,w,h,d,color)
 }
 function sign(x,y,z,label,color=navy,width=7){
  const img=document.createElement('canvas')
  img.width=512;img.height=96
  const g=img.getContext('2d')
  g.fillStyle='#'+color.toString(16).padStart(6,'0');g.fillRect(0,0,512,96)
  g.fillStyle='#fff9d9';g.font='900 60px Segoe UI, sans-serif';g.textAlign='center';g.textBaseline='middle'
  g.fillText(label.toUpperCase(),256,46,475)
  const tex=new T.CanvasTexture(img);tex.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(new T.PlaneGeometry(width,width*96/512),new T.MeshBasicMaterial({map:tex}))
  mesh.position.set(ox+x,y,oz+z);world.add(mesh);signs.push(mesh)
 }
 function palm(x,z){
  mass(x,z,.52,6.1,.52,wood)
  for(let i=0;i<7;i++){
   const a=i*2*Math.PI/7
   const frond=group(tile,x,6.1,z);frond.rotation.y=a
   for(let k=0;k<4;k++)block(frond,0,.28-(k-1.4)**2*.3,.42+k*.66,.82-.09*k,.32,.74,[green,leaf,0x11a252][i%3])
  }
  b(x,5.7,z,1,.54,.9,0x96542f)
 }
 function tree(x,z,n){
  mass(x,z,.58,3.2,.58,wood)
  const color=[0x1b9560,0x66bd42,0xff98a9,0x38a76b][n%4]
  b(x,3.6,z,3.1,2.05,2.8,color)
  b(x-.28,4.95,z,2.25,1.4,2.15,n%4===2?0xffbec8:leaf)
  b(x+.88,4.35,z+.38,1.75,1.25,1.5,color)
 }
 function lamp(x,z){
  mass(x,z,.16,4.5,.16,navy)
  b(x,4.65,z,.48,.78,.48,0xffdf87);b(x,5.12,z,.74,.14,.74,navy)
 }
 function bench(x,z){
  mass(x,z,2.7,.47,.74,wood)
  b(x,.86,z-.32,2.64,.55,.14,0xd07d43)
  for(const side of [-1,1])b(x+side*1.15,.68,z,.16,.16,.8,navy)
 }
 function awning(x,y,z,w,color){
  const n=Math.ceil(w/.6)
  for(let i=0;i<n;i++){
   const left=x-w/2+(i+.5)*w/n,tone=i%2?cream:color
   b(left,y,z,w/n,.16,1.5,tone).rotation.x=.23
   b(left,y-.35,z+.68,w/n,.38,.16,tone)
  }
 }
 function house(x,z,w,h,d,c,roof=coral){
  mass(x,z,w,h,d,c)
  const f=z+d/2
  b(x,.28,z,w+.24,.56,d+.2,cream)
  b(x,h,z,w+.45,.42,d+.4,white)
  if(roof){
   for(let i=0;i<4;i++)b(x,h+.42+i*.5,z,w+.72-i*.56,.52,d+.72-i*d/4,i%2?roof:0xb74533)
  }else{
   b(x+.54,h+.55,z,2.05,1.1,2.2,slate);b(x+.54,h+1.16,z,2.2,.2,2.4,cream)
  }
  for(let y=1.7;y<h-.65;y+=2.95){
   for(let j=-Math.floor((w-1.45)/3.6);j<=Math.floor((w-1.45)/3.6);j++){
    const door=y<2.1&&j===0,px=x+j*1.8
    panel2d(tile,px,door?1.35:y,f+.05,1.38,door?2.72:1.62,navy,0)
    panel2d(tile,px,door?1.5:y+.08,f+.09,1.14,door?2.05:1.26,door?0x29638a:glass,0)
    if(!door)b(px,y-.84,f+.12,1.62,.14,.24,white)
    panel2d(tile,px,y,z-d/2-.05,1.22,1.4,0x265078,Math.PI)
   }
   for(const side of [-1,1])for(let i=-1;i<=1;i++)panel2d(tile,x+side*(w/2+.05),y,z+i*d/3,1.16,1.38,0x276082,side*Math.PI/2)
  }
 }
 function truck(x,z,c,kind){
  mass(x,z,5.2,1.28,2.3,c)
  b(x-.78,1.76,z,3.3,1.24,2.2,navy);b(x-.78,2.46,z,3.52,.22,2.32,white)
  for(const s of [-1,1]){
   b(x-.74,1.8,z+s*1.11,.15,1.18,.09,c)
   for(const j of [-1,1]){
    b(x+j*1.7,.56,z+s*1.14,.96,1.02,.3,navy)
    b(x+j*1.7,.56,z+s*1.32,.48,.48,.1,cream)
   }
  }
  if(kind==='fire')for(let j=0;j<2;j++)b(x,2.7,z+j*.7,5.7,.24,.22,cream)
  if(kind==='cops'){
   const siren=group(world,ox+x-.68,2.74,oz+z)
   const leftL=block(siren,-.38,0,0,.72,.28,.72,blue)
   const rightL=block(siren,.38,0,0,.72,.28,.72,red)
   updates.push({root:siren,move:t=>{
    const flip=Math.floor(t*4)%2===0
    leftL.scale.y=flip?.38:.22
    rightL.scale.y=flip?.22:.38
   }})
  }
 }
 function wheel(x,z){
  for(const d of [-1,1])b(x+d*1.9,4,z+.25,.42,9,.56,navy).rotation.z=d*.46
  solid(x,z,10,2,16)
  const rotor=group(world,ox+x,8.4,oz+z),pods=[]
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,c=[red,yellow,aqua,pink][i%4]
   const spoke=group(rotor);spoke.rotation.z=a
   block(spoke,0,3.56,0,.16,7.12,.2,white)
   block(spoke,0,6.86,0,3.74,.34,.45,c)
   const pod=group(spoke,0,7.1,.78)
   block(pod,0,-.42,0,1.65,.83,1.4,c)
   block(pod,0,.22,0,1.42,.58,1.2,0x254376)
   block(pod,0,.64,0,1.65,.25,1.38,cream)
   pods.push(pod)
  }
  block(rotor,0,0,.32,1.84,1.84,.56,brass)
  block(rotor,0,0,.66,1.1,1.1,.32,red)
  updates.push({root:rotor,r:9.5,move:t=>{rotor.rotation.z=t*.22;pods.forEach((p,i)=>p.rotation.z=-rotor.rotation.z-i*Math.PI/6)}})
 }
 function plane(x,z){
  solid(x,z,19,4,4)
  solid(x-1,z,4,13.25,2)
  for(let i=-4;i<=5;i++){
   const h=i<-2?1.1:i>3?1.45:2.1
   b(x+i*1.53,2.12+(i<-2?.31:0),z,1.56,h,h,white)
   b(x+i*1.53,1.85,z,1.57,.24,h+.05,aqua)
   if(i>=-2&&i<=3)b(x+i*1.53,2.37,z+1.07,.76,.44,.06,navy)
  }
  b(x+6.3,2.65,z,1.54,.61,1.89,navy)
  b(x-5.57,3.79,z,2,3,.37,aqua).rotation.z=.34
  b(x-5.6,4.25,z+.2,.97,.6,.08,brass)
  for(let i=0;i<5;i++)b(x-i*.58,1.87,z,3.7-i*.5,.19,4+i*2.3,cream)
  for(const d of [-1,1]){
   b(x,1.3,z+d*3.7,2.25,1.14,1.15,aqua)
   b(x+1.1,1.29,z+d*3.7,.2,.8,.82,navy)
   b(x+d*3,.51,z,.7,1,.82,navy)
  }
 }
 // One island, four east-west boulevards, five north-south roads.
 start(0,0)
 b(0,-.88,40,520,.3,500,0x008fb5)
 b(0,-.39,56,206,.62,140,0x7bb84d)
 for(const x of [-96,-48,0,48,96]){
  b(x,-.04,66,6.9,.12,120,slate)
  for(const s of [-1,1])b(x+s*4.18,.025,66,1.53,.09,120,0xe1d6bf)
  for(let z=17;z<120;z+=3)if((z-12)%36>4&&(z-12)%36<32)b(x,.042,z,.13,.03,1.5,cream)
 }
 for(const z of [12,48,84,120]){
  b(0,-.02,z,206,.12,6.9,slate)
  for(const s of [-1,1])for(let i=0;i<4;i++)b(-72+i*48,.035,z+s*4.18,41,.11,1.55,0xe1d6bf)
  for(const x of [-96,-48,0,48,96]){
   for(let i=-4;i<=4;i++)for(const d of [-1,1]){
    b(x+i*.72,.058,z+d*4,.38,.025,1.05,white)
    b(x+d*4,.058,z+i*.72,1.05,.025,.38,white)
   }
   if(x<96)for(let i=0;i<13;i++)b(x+6+i*3,.058,z,1.65,.03,.13,cream)
  }
 }
 for(let j=0;j<750;j++){
  const x=Math.sin(j*17)*155,z=52+Math.cos(j*7)*131
  if(z< -15||z>127||Math.abs(x)>104)b(x,-.7,z,.6+j%4,.035,.24,0x9ce7df)
 }
 // Distant horizon mountains & clouds built as ultra-light 2D flat panels (2 tris each, facing island center).
 for(let i=0;i<55;i++){
  const a=i*2.399,x=147*Math.sin(a),z=56+135*Math.cos(a)
  const face=Math.atan2(-x,56-z)
  panel2d(tile,x,6.2,z,21,12.5,0x369e79,face)
  panel2d(tile,x-Math.sin(face)*.1,13.5,z-Math.cos(face)*.1,12.5,6.2,0x58ac8c,face)
 }
 for(let i=0;i<48;i++){
  const x=Math.sin(i*37)*114,z=52+Math.cos(i*19)*94,y=14+4*Math.sin(i*3)
  const face=Math.atan2(-x,56-z)
  panel2d(tile,x,y,z,10.5,3.2,white,face)
  panel2d(tile,x,y,z,10.5,3.2,white,face+Math.PI)
 }
 bakeBase()
 // Bound the original town's furniture, shops and raised planting beds.
 start(0,0)
 solid(-.72,1.18,3.15,1.5,1.55);solid(-1.36,2.3,1,.9,2.6)
 solid(-2.87,-9.65,3.25,1.85,3)
 for(const d of [-1,1]){
  solid(d*11.95,-4,4.45,19.5,5)
  for(let z=-13;z<6;z+=2)if(!(d>0&&z<=-7))solid(d*4,z,.69,.69,1)
  for(const [x,z] of [[1.97,3.6],[2.4,0],[3.1,-3],[3.99,-6]])if(d===1||z)solid(d*x,z,.85,1.38,1)
  for(const z of [-10.6,-6.4,-1.4,2.4,5.4])solid(d*9.68,z,.48,.48,3)
 }
 world.remove(tile)
 for(const site of places.slice(1)){
  const {id,name,x,z}=site,coast=z===3
  start(x,z)
  const edge=coast?13:18
  b(0,-.035,0,coast?28:36,.09,7,0xe4c69a)
  b(0,-.015,coast?3:5,6,.09,coast?5:7,0xf4d8ae)
  for(const s of [-1,1]){
   if(!filming){
    lamp(3.68*s,coast?3.6:5.6)
    bench(s*6.3,2.5)
   }
   for(let i=0;i<3;i++){
    const tx=s*(edge-i*3.4)
    if(coast)palm(tx,3.2)
    else tree(tx,4.8,i+(s>0?1:0))
    for(let j=0;j<7;j++){
     b(tx-1.4+j*.43,.21,coast?2.1:3.7,.35,.45,.43,green)
     b(tx-1.4+j*.43,.49,coast?2.1:3.7,.24,.16,.26,[white,pink,yellow][j%3])
    }
   }
   if(!coast){
    b(18*s,-.03,-11,2,.1,19,0xf4d8ae)
    if(!['stadion','bandara','kota','kebun'].includes(id)){
     house(s*14,-14,7.4,6.4+(s+1)*1.8,7.4,s>0?0xffbf7d:0x99dddf,s>0?red:blue)
     tree(s*12,-6,1);tree(s*16,-8,2)
    }
   }
  }
  if(id==='pantai'){
   b(0,-.024,-7,37,.12,14,0xffdc89)
   for(const s of [-1,1]){
    palm(s*13,-9);palm(s*11,-6)
    for(let i=0;i<2;i++){
     const px=s*(4+i*4),pz=-5-i*4,c=i?red:aqua
     mass(px,pz,.15,3.2,.15,wood)
     for(let j=0;j<3;j++)b(px,3.05+j*.26,pz,4-j,.3,4-j,j===1?white:c)
     b(px,.055,pz+1.9,1.42,.05,2.6,c)
     b(px,.12,pz+1,1.26,.16,.48,cream)
    }
   }
   sign(0,4.4,-12,name,0x087693)
   for(const s of [-1,1])mass(3.2*s,-12,.25,4.6,.25,wood)
  }else if(id==='pasar'||id==='wahana'){
   if(id==='wahana')wheel(0,-12)
   else{house(0,-11,19,5.4,5.4,0xffb454);sign(0,5.2,-8,name,red)}
   for(const s of [-1,1])for(let i=0;i<2;i++){
    const px=s*(4.6+i*5.5),pz=-4-i,c=[red,green,blue,pink][i+(s+1)]
    mass(px,pz,4.4,1,1.65,wood)
    for(const d of [-1,1])b(px+d*2,2.1,pz,.14,2.8,.15,cream)
    awning(px,3.55,pz+.18,4.72,c)
    for(let j=-3;j<=3;j++)for(let k=0;k<2;k++)b(px+j*.53,1.21,pz+k*.48,.46,.43,.46,[orange,leaf,yellow,red][(i+j+4)%4])
   }
   if(id==='wahana'){
    for(const s of [-1,1])mass(s*2.45,-6,.36,4.6,.36,red)
    sign(0,4.8,-5.8,name,0xa22556,5.9)
   }
  }else if(id==='pelabuhan'){
   b(0,-.02,-7,34,.11,13,0x9bacae)
   for(let i=0;i<8;i++){
    const px=(i%2?1:-1)*(5.6+(i%4>1?6:0)),pz=-6-i%2,c=[blue,red,orange,aqua][(i+Math.floor(i/4))%4]
    b(px,1.2+2.42*Math.floor(i/4),pz,5.8,2.4,3,c)
    if(i<4)solid(px,pz,5.8,3,4.85)
    for(let j=-5;j<=5;j++)b(px+j*.5,1.2+2.42*Math.floor(i/4),pz+1.53,.12,2.22,.1,c)
   }
   mass(-5,-11,1.9,12,2,yellow);b(0,11,-11,18,1,1.5,yellow)
   b(-4,9,-10,2.75,2.4,2.8,navy)
   for(const s of [-1,1])b(1+s*1.2,8,-11,.09,6,.09,slate)
   b(1,5,-11,3.5,2.2,2.2,red);sign(0,8,-9,name,navy)
  }else if(id==='marina'){
   b(0,0,-7,18,.12,13,wood)
   for(const s of [-1,1]){
    for(let i=0;i<4;i++)mass(8.6*s,-2-i*3.55,.48,1.25,.48,wood)
    palm(s*11,-5)
    const px=s*4.1
    mass(px,-10,6,1.35,2.2,white)
    b(px,1.05,-10,6.1,.42,2.32,s===1?blue:red)
    b(px,4.18,-10,.18,7.2,.16,wood)
    for(let j=0;j<7;j++)b(px+s*(1.64-j*.2),2.25+j*.77,-10,3.1-j*.4,.8,.15,j===2?aqua:white)
   }
   sign(0,1,-12,name,blue,5)
  }else if(id==='bandara'){
   b(0,-.02,-11,37,.12,16,0x8897a5)
   for(let i=-5;i<=5;i++)b(3*i,.055,-4,1.8,.025,.2,yellow)
   plane(0,-11)
   mass(12,-12,3,10,3,cream)
   b(12,10,-12,5,2.4,5,navy);b(12,11.36,-12,5.4,.38,5.4,red)
   b(12,12.63,-12,.12,2.3,.12,slate)
   const radar=group(world,x+12,13.85,z-12)
   block(radar,0,0,0,2.6,.56,.18,white)
   block(radar,0,.35,0,.35,.22,.35,red)
   updates.push({root:radar,move:t=>{radar.rotation.y=t*1.8}})
   house(-13,-14,7,5,6,glass,0)
   sign(0,5.7,-19,name,blue,7.5)
   for(const s of [-1,1])mass(3.4*s,-19,.23,5.7,.23,slate)
  }else if(id==='kebun'){
   house(0,-14,9,5,7,red,0x872e29);sign(0,4,-10.2,name,green)
   mass(-9,-12,3,9,3,white)
   const sails=group(world,x-9,7,z-10)
   for(let i=0;i<4;i++){
    const arm=group(sails);arm.rotation.z=i*Math.PI/2
    block(arm,0,2,0,.21,4,.2,wood);block(arm,.5,2.55,0,.86,2.8,.17,cream)
   }
   updates.push({root:sails,r:5.5,move:t=>sails.rotation.z=-t*.74})
   for(const s of [-1,1])for(let i=0;i<6;i++){
    const px=s*(3+i*2.5)
    b(px,-.015,-5,1.9,.14,7,0x975324)
    for(let j=0;j<8;j++){
     b(px,.39,-2-j*.84,.67,.7,.66,leaf)
     b(px,.84,-2-j*.84,.41,.37,.43,i%2?yellow:orange)
    }
    tree(px,-18,i)
   }
  }else if(id==='stadion'){
   b(0,-.02,-9,35,.12,18,green)
   for(let i=0;i<5;i++){
    mass(0,-14-i*1.1,26,1+i*.8,1,slate)
    for(let j=-12;j<=12;j++)b(j,1.34+i*.8,-14-i*1.1,.84,.72,.94,(j+i)%3?blue:white)
   }
   for(const s of [-1,1]){
    mass(s*4.3,-7,.23,3.8,.23,white)
    b(13*s,.065,-9,.15,.025,17,white)
    mass(s*15,-12,.4,10,.4,navy)
    b(s*15,10,-12,4,1.7,.6,white)
   }
   b(0,3.8,-7,8.8,.24,.24,white);b(0,.065,-6,26,.02,.13,white)
   for(let i=-8;i<=8;i++)b(i*.52,1.89,-7.45,.035,3.72,.035,cream)
   for(let i=1;i<=7;i++)b(0,i*.5,-7.45,8.55,.035,.035,cream)
   solid(0,-7.4,8.6,.2,3.8);b(.7,.42,-3,.76,.76,.76,white);b(.7,.47,-2.61,.34,.35,.035,navy)
   sign(0,6.2,-15,name,blue,10)
  }else if(id==='kota'){
   for(let i=-2;i<=2;i++){
    const h=[18,29,22,34,16][i+2]
    house(i*7.2,-13+Math.abs(i)*2,6.65,h,7,i%2?0x538dbe:cream,0)
    b(i*7.2,h+2.2,-13+Math.abs(i)*2,.26,4.6,.26,slate)
   }
   sign(0,4.5,-9.1,name,navy);for(const s of [-1,1])palm(s*5,-3)
  }else if(id==='seni'){
   mass(0,-10,17,1.15,10,navy)
   b(0,4.3,-14,17,7.3,.45,0x53378c);b(0,8,-10,17.7,.54,10,navy)
   for(let i=-7;i<=7;i++)b(i,3.55,-13.68,.65,4+2*Math.cos(i*2),.33,[aqua,pink,yellow][(i+9)%3])
   for(const s of [-1,1]){
    mass(7.7*s,-6,.45,8,.45,slate)
    b(6*s,3,-6,2.4,4,1.6,navy)
    for(const h of [2.2,3.92])b(6*s,h,-5.14,1.4,1.38,.18,slate)
   }
   b(0,2.12,-6,.11,2,.11,cream);b(0,3.12,-6,.38,.27,.46,slate)
   sign(0,7.5,-4.8,name,0x9d226b,10)
  }else{
   const color={klinik:aqua,sekolah:blue,kafe:orange,polisi:blue,damkar:red,bengkel:yellow}[id]
   const garage=['polisi','damkar','bengkel'].includes(id)
   house(0,-12,18,garage?7.8:id==='klinik'?12.5:8.8,8,id==='kafe'?0xf3ad78:white,garage||id==='klinik'?0:color)
   sign(0,5.6,-7.5,name,garage?navy:id==='kafe'?wood:blue,9)
   b(0,4.1,-7.54,18.8,.32,1.65,color)
   if(garage){
    for(const s of [-1,1]){
     b(5*s,1.9,-7.76,5.8,3.8,.25,slate)
     for(let i=0;i<6;i++)b(5*s,.48+i*.62,-7.6,5.6,.5,.12,0x8595a8)
     truck(5*s,-4.4,color,id==='damkar'?'fire':id==='polisi'?'cops':'')
    }
   }else if(id==='klinik'){
    b(0,9.6,-7.6,4.8,4.8,.42,aqua)
    b(0,9.6,-7.3,3.8,1.25,.25,white);b(0,9.6,-7.3,1.25,3.8,.25,white)
    truck(-5,-4,white,'cops')
   }else if(id==='sekolah'){
    b(0,9.2,-7.6,3.4,3.4,.56,navy);b(0,9.2,-7.24,3,3,.25,cream)
    b(0,9.8,-7.08,.15,1.2,.15,navy);b(.52,9.2,-7.08,1.16,.17,.15,navy)
    mass(-6,-4,.16,7,.16,slate);b(-4.5,6.6,-4,2.8,.8,.14,red);b(-4.5,5.8,-4,2.8,.8,.14,white)
   }else{
    awning(0,3.85,-6.84,17,red)
    for(const s of [-1,1])for(const j of [4,9]){
     mass(j*s,-3,1.9,1,1.9,wood)
     for(const d of [-1,1])mass(j*s+d*1.52,-3,.7,.63,.75,coral)
     b(j*s,1.22,-3,.4,.44,.4,cream)
    }
   }
  }
  if(!coast){
   for(const d of [-1,1]){
    lamp(d*18,-17)
    if(id==='bandara'||id==='kota')for(let j=0;j<5;j++)tree(d*(5+j*2.7),-18.15,j%2)
   }
  }
  bakeDistrict(site)
 }
 // Hot air balloon floating high over Kota Teluk!
 const balloon=group(world,0,24,48)
 for(let i=0;i<5;i++){
  const s=[2.2,4.4,5.6,4.8,3.0][i],c=[coral,brass,aqua,coral,white][i]
  block(balloon,0,i*1.45,0,s,1.48,s,c)
 }
 block(balloon,0,-2.2,0,1.65,1.25,1.65,wood)
 for(const dx of [-.68,.68])for(const dz of [-.68,.68])block(balloon,dx,-.95,dz,.08,1.5,.08,cream)
 updates.push({root:balloon,r:6.5,move:t=>{
  const a=t*.055
  balloon.position.set(Math.cos(a)*34,23+Math.sin(t*.7)*1.4,56+Math.sin(a)*28)
  balloon.rotation.y=a*.7
 }})
 // Reuse the town's vehicles and pedestrians along the new boulevards.
 for(let i=0;i<32;i++){
  const driver=i<16,dir=i%2?1:-1
  const root=driver?traffic[i%6].car.clone():walkers[i%6].body.clone()
  if(driver)root.scale.set(1.36,1.32,1.38)
  root.rotation.y=dir*Math.PI/2
  root.position.z=12+36*Math.floor((i%16)/4)+dir*(driver?1.65:4.15)
  updates.push({root,r:driver?3.2:1.6,move:t=>{
   root.position.x=dir*((t*(driver?5.8:1.63)+i*53)%198-99)
   if(!driver){
    root.children[3].position.z=.13*Math.sin(t*8+i)
    root.children[4].position.z=-root.children[3].position.z
   }
  }})
 }
 const dynamic=makeBatch(updates.reduce((n,v)=>n+v.root.getObjectsByProperty('isMesh',true).length,0),cube,false)
 dynamic.frustumCulled=false
 for(const {root} of updates)root.visible=false
 function blocked(x,z,h,r){
  return walls.some(o=>h<o.h&&Math.abs(o.x-x)<o.w+r&&Math.abs(o.z-z)<o.d+r)
 }
 function allowed(x,z){
  return x>=bounds.left&&x<=bounds.right&&z>=bounds.top&&z<=bounds.bottom&&!blocked(x,z,0,.42)
 }
 function chase(target,offset){
  const [x,y,z]=target,[dx,dy,dz]=offset
  let k=1
  for(let i=1;i<=32;i++){
   const u=i/32
   if(blocked(x+dx*u,z+dz*u,y+dy*u,.16)){k=(i-1)/32;break}
  }
  return [x+dx*k,y+dy*k+1.85*(1-k),z+dz*k]
 }
 world.add(sun.target)
 function update(focus,t){
  const {x,z}=focus||{x:0,z:0}
  world.fog.near=focus?35:23
  world.fog.far=focus?94:68
  camera.far=focus?145:100
  camera.updateProjectionMatrix()
  syncFrustum()
  const lodCutoff=flat2DMode?38:68
  let visAreas=0,lodAreas=0,totalAreas=districtChunks.length
  for(const c of baseChunks){
   c.group.visible=!!focus&&(c.name==='floor'||frustum.intersectsBox(c.bounds))
  }
  for(const d of districtChunks){
   if(!focus){d.group.visible=d.lod2d.group.visible=false;continue}
   const dist=Math.hypot(d.site.x-x,d.site.z-z)
   const visible=dist<118&&frustum.intersectsBox(d.bounds)
   if(!visible){
    d.group.visible=d.lod2d.group.visible=false
   }else if(dist>=lodCutoff){
    d.group.visible=false
    d.lod2d.group.visible=true
    visAreas++;lodAreas++
   }else{
    d.group.visible=true
    d.lod2d.group.visible=false
    visAreas++
   }
  }
  if(focus){
   frameStats.visibleAreas=visAreas
   frameStats.totalAreas=totalAreas
   frameStats.lod2dAreas=lodAreas
   frameStats.culledAreas=totalAreas-visAreas
   frameStats.mode=flat2DMode?'2D':'3D'
  }
  for(const mesh of signs){
   mesh.visible=!!focus&&Math.hypot(mesh.position.x-x,mesh.position.z-z)<34&&inFrame(mesh.position.x,mesh.position.y,mesh.position.z,4.8)
  }
  sun.position.set(x-8,14,z+3)
  sun.target.position.set(x,0,z)
  Object.assign(sun.shadow.camera,focus?{left:-16,right:16,top:17,bottom:-14}:{left:-9,right:9,top:12,bottom:-8})
  sun.shadow.camera.updateProjectionMatrix()
  dynamic.visible=!!focus
  if(!focus)return
  dynamic.count=0
  for(const item of updates){
   const {root,move,r=3}=item
   move(t)
   if(Math.hypot(root.position.x-x,root.position.z-z)>96)continue
   if(!inFrame(root.position.x,root.position.y+1.2,root.position.z,r))continue
   root.updateMatrixWorld(true);appendBlocks(dynamic,root)
  }
  dynamic.instanceMatrix.needsUpdate=true
  if(dynamic.instanceColor)dynamic.instanceColor.needsUpdate=true
 }
 return {allowed,chase,update}
}

function startExplorer(){
 const island=makeIsland()
 function resize(){
  const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
  const scale=Math.min(devicePixelRatio,Math.sqrt(1800000/(w*h)))
  renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
  camera.aspect=w/h;camera.fov=56
  // Keep a horizontal field of view of about 38° on tall screens.
  camera.zoom=T.MathUtils.clamp(camera.aspect/.65,.61,1)
  camera.updateProjectionMatrix()
 }
 resize()
 window.addEventListener('resize',resize)
 window.startWalk({places,allowed:island.allowed,setAtmosphere:(sky,rain)=>setSkyMood(sky,rain),
  setFlat2D:on=>setFlat2DMode(on),getStats:()=>({...frameStats}),
  render(player,t,offset,residents=[]){
  const target=[player.x,1.42+(player.riding?.25:0)+Math.max(0,Math.hypot(...offset)-5.5)*.2,player.z]
  const eye=island.chase(target,offset)
  // Sync camera before island culling so only objects inside this exact frame are drawn.
  camera.position.set(...eye)
  camera.lookAt(...target)
  island.update(player,t)
  const cast=[]
  for(const p of residents){
   const dx=player.x-p.x,dz=player.z-p.z,d=Math.hypot(dx,dz)
   if(!p.active||d>24||!inFrame(p.x,1.2,p.z,1.8)){p.tag.hidden=true;continue}
   const near=d<5
   cast.push({...p,d,angle:p.talking?Math.atan2(dx,dz):near?Math.atan2(dx,Math.max(.8,dz))*.65:0,scale:.76,step:0,
    speaking:!!p.talking,
    wave:p.talking?-2.35+.35*Math.sin(8*t+p.id):near?-2.25+.25*Math.sin(5*t+p.id):0,nod:p.talking?.12*Math.sin(6*t):.05*Math.sin(2*t+p.id)})
  }
  // Keep the instanced geometry within budget even around crowded sites.
  cast.sort((a,b)=>a.d-b.d)
  for(const p of cast.splice(24))p.tag.hidden=true
  animate({shot:{eye,target,type:'walk'},queue:[],cast,explore:player,mayor:'Bu Sari'},t,1.9,null,t*1000)
  const labels=[]
  cast.sort((a,b)=>Number(!!b.focused)-Number(!!a.focused))
  for(const p of cast){
   const q=new T.Vector3(p.x,2.24,p.z).project(camera)
   const x=(1+q.x)*innerWidth/2,y=(1-q.y)*innerHeight/2
   p.tag.hidden=q.z>1||q.z< -1||Math.abs(q.x)>.96||Math.abs(q.y)>.95||p.d>10||
    labels.some(l=>Math.abs(l.x-x)<158&&Math.abs(l.y-y)<62)
   if(!p.tag.hidden){
    labels.push({x,y})
    p.tag.style.transform='translate(-50%,-100%) translate('+x+'px,'+y+'px)'
   }
  }
 }})
}
