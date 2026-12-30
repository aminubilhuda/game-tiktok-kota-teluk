const hud=document.querySelector("canvas")
hud.classList.add('flat')
function fitFlat(){
 const aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight)
 const height=Math.max(1,Math.round(Math.min(1920,Math.sqrt(1920*1080/aspect),3840/aspect)))
 const width=Math.max(1,Math.round(height*aspect))
 if(hud.width!==width||hud.height!==height){
  hud.width=width;hud.height=height
 }
 const scale=Math.min(width/540,height/960)
 const extraX=Math.max(0,(width/scale-540)/2),extraY=Math.max(0,(height/scale-960)/2)
 g.setTransform(scale,0,0,scale,extraX*scale,extraY*scale)
 if(extraY>0){
  box(0,-extraY-1,540,extraY+2,'#70d5ee')
  box(0,959,540,extraY+2,'#f3ba74')
  for(let j=0;j<=extraY/32;j++)box(0,985+j*32,540,3,'#d99962')
 }
 for(let n=0;n<Math.ceil(extraX/584);n++)for(const x of [-584*(n+1),540+584*n]){
  box(x,0,584,266,'#70d5ee');box(x,266,584,124,'#2eb7c3')
  box(x,390,584,570,'#eeb97b')
  for(let i=0;i<7;i++){
   const h=62+(i*31)%112,u=x+i*84
   box(u,292-h,84,h,[gold,white,red,teal][i%4])
   box(u,282-h,84,12,ink)
   for(let y=305-h;y<280;y+=26)for(let j=0;j<3;j++)box(u+10+j*24,y,14,17,ink)
  }
  for(let j=0;j<15;j++)box(x+j*42,357,12,44,'#874c36')
  box(x,358,584,10,'#6d4036')
  for(let j=0;j<14;j++)box(x,390+j*42,584,3,'#d99962')
  palm(x+137,503,1.35);palm(x+403,744,1.8)
 }
}
function palm(x,y,k){
 local(x,y,k,()=>{
 for(let i=0;i<10;i++)box(i*2,-i*15,16,16,i%2?'#994d33':'#bb6742')
 for(let d of [-1,1])for(let j=0;j<3;j++)for(let i=0;i<8;i++){
 box(22+d*i*10,-138-j*11+Math.round((i-3)**2)*3-i*j,14,17,['#137461','#16a265','#8bcf47'][j])
 }
 })
}
function city(t){
 box(0,0,540,960,'#70d5ee')
 box(0,188,540,130,'#abebef')
 for(let i=0;i<5;i++)local((i*163+t*4)%810-150,158+i%3*27,1,()=>{
 box(0,0,138,17,white);box(32,-20,62,22,white);box(83,-9,34,11,white)
 })
 box(0,266,540,178,'#2eb7c3')
 for(let i=0;i<65;i++)box((i*71+Math.sin(t+i)*9)%540,270+i*17%155,24,4,'#8bede3')
 local(185+Math.sin(t*.4)*36,308+Math.sin(t*2)*3,1,()=>{
 box(-34,0,68,8,red);box(-27,8,54,6,ink);box(-2,-51,4,52,ink)
 for(let i=1;i<8;i++)box(2,-49+i*6,4*i,6,white)
 })
 for(let i=0;i<10;i++){
 let h=38+i*23%77,x=i*43+256
 box(x,298-h,43,h,['#ffb56d','#fff4cf','#ff8871'][i%3]);box(x,291-h,43,9,ink)
 for(let j=12;j<h-6;j+=20)for(let a of [6,23])box(x+a,298-h+j,11,13,teal)
 }
 for(let i=0;i<6;i++)box(67+i*3,315-i*19,64-i*6,20,i%2?white:red)
 box(76,180,46,22,ink);box(84,184,30,13,gold);box(68,171,62,10,red);box(84,161,30,10,red)
 box(0,326,160,34,teal)
 box(0,390,540,570,'#d99962')
 for(let j=0;j<19;j++)for(let i=-1;i<7;i++)box(i*99+j%2*48,391+j*32,96,29,['#f8c884','#f3ba74','#ffcf8e'][(i+j*7+3)%3],4)
 for(let i=0;i<12;i++)box(i*51,349,13,52,'#96513b')
 box(0,358,540,10,'#6d4036')
 palm(-14,405,1.15);palm(486,389,.89)
}
function drawGiftCrown(phase){
 const light='#fff197',amber='#ed930d'
 box(-37,-150,74,22,ink,3)
 box(-35,-148,70,18,gold)
 box(-34,-144,68,9,'#952040')
 for(const d of [-1,1]){
  box(d*29-5,-162,10,15,amber)
  box(d*29-4,-166,8,8,light)
  box(d*22-3,-143,6,6,'#48f9e2')
 }
 box(-7,-165,14,18,amber)
 box(-36,-150,72,4,light)
 local(0,-165,1,()=>{g.rotate(.785);box(-6,-6,12,12,light)})
 local(0,-141,1,()=>{
  g.rotate(.785);box(-10,-10,20,20,light);box(-7,-7,14,14,'#e01047');box(-5,-4,4,4,white)
 })
 const size=9*Math.sin(phase*Math.PI)**6
 const x=phase%2<1?-29:29
 box(x-1,-166-size,2,size*2,'#fff');box(x-size,-167,2*size,2,'#fff')
}
function person(p,x,y,k,walk=0,role=false,t=0){
 local(x,y,k,()=>{
 const n=p.id,skin=['#cc7950','#ffbc80','#995439','#f7a96b'][n%4],shirt=role?teal:[red,'#815ada','#3380ce','#ed7b35','#0ba789','#d34b80'][n%6],hair=['#492630','#292038','#8e4327'][n%3]
 if(!p.hanging)box(-41,-9,85,17,'#773a3544',10)
 for(let d of [-1,1]){
 const lift=Math.max(0,d*walk*10)
 box(d*13-10,-42-lift,20,35,ink);box(d*13-12,-12-lift,23,12,'#482e32');box(d*13-12,-4-lift,23,4,white)
 box(d*32-8,-70,16,23,shirt);box(d*32-8,-50+d*walk*6,16,18,skin)
 }
 box(-25,-77,50,44,shirt);box(-25,-43,50,10,'#0002')
 box(-4,-73,8,12,white);box(11,-61,9,7,gold)
 box(-32,-132,64,59,skin);box(-38,-102,76,16,skin)
 box(-33,-136,67,19,hair);box(-26,-142,51,9,hair);box(-33,-119,10,21,hair);box(24,-119,10,17,hair)
 box(-24,-120,28,8,hair)
 for(let d of [-1,1]){box(d*14-5,-104,7,11,ink);box(d*14-5,-104,3,3,white)}
 box(-7,-85,12,4,ink);box(5,-89,4,5,ink)
 if(p.crowned)drawGiftCrown(t*.84+n*.37)
 else if(role){
 box(-34,-150,68,24,ink);box(-41,-130,82,7,ink);box(-34,-135,68,5,gold);box(-6,-145,12,12,gold)
 }

 })
}
const path2d=[[262,482],[336,432],[393,401],[433,367],[462,333],[490,302],[412,283],[342,276],[270,268],[194,264],[118,264]]
function animate(s,t,a,fx,now){
 if(typeof fitFlat==='function')fitFlat()
 city(t)
 heads.length=0
 const shift=Math.min(1,Math.max(0,1-a/1.15))
 for(let i=s.queue.length-1;i>=0;i--){
  const p=s.queue[i],depart=i===0&&!p.effect&&!p.ride?Math.max(0,a-(p.chat?7.6:9)):0
  const [x,y]=path2d[i].map((v,k)=>v+(path2d[i+1][k]-v)*shift)
  const k=Math.max(.68,1.16-.098*(i+shift))
  const m=i===0?rejectionMotion(p,a):null
  if(m){
   if(m.phase){
    local(x+m.dx*100,661-m.dy*100,1,()=>{
     const bone=m.phase==='bones'
     g.scale(1,Math.max(.001,1-m.ash));g.rotate(-m.roll)
     box(-43,-185,86,83,ink);box(-30,-105,60,64,ink)
     for(const d of [-1,1]){
      box(16*d-12,-50,24,50,ink)
      box(40*d-10,-113,20,51,ink)
      if(bone){box(16*d-4,-50,8,47,white);box(40*d-4,-110,8,45,white)}
      else{box(d*18-11,-155,22,29,white);box(d*18-4,-149,8,16,ink)}
     }
     if(bone){
      box(-4,-114,8,69,white)
      for(let i=0;i<4;i++)box(-21,-94+i*14,42,6,white)
      text('☠',0,-143,72,white)
     }else for(let i=-3;i<=3;i++)box(i*12,-202+9*Math.sin(i*3),9,32,ink)
    })
   }else local(x+100*m.dx,570-100*m.dy,m.scale,()=>{
    g.rotate(-m.roll);person(p,0,87,k,Math.sin(t*24),false,t)
   })
   const icon={ghost:'👻',rocket:'🚀',kick:'🥾',zap:'⛈️',ufo:'🛸'}[m.kind]
   let px=x,py=337
   if(m.kind==='ghost'){px+=100*m.dx;py=427-100*m.dy}
   if(m.kind==='rocket'){px+=100*m.dx-62;py=566-100*m.dy}
   if(m.kind==='kick'){px=184-600*Math.abs(m.u-.24);py=562}
   if((m.kind!=='zap'||m.u<.52)&&(m.kind!=='ufo'||m.u<.8))text(icon,px,py,91)
   continue
  }
  person(p,x-depart*420,y+162*k-65*depart,k,Math.sin(t*15)*(shift||depart?1:.08),false,t)
  if(!depart)heads.unshift({x,y:y-(p.crowned?31*k:0),r:33*k,index:i,name:p.name,priority:p.priority})
 }
 const gesture=now-s.gesture?.time<3000?s.gesture.kind:null
 person({id:5,crowned:s.mayorCrowned},119,669+(gesture==='laugh'?7*Math.sin(t*17):0),1.1,0,true,t)
 if(gesture)text(({wave:'👋',laugh:'😆',desk:'💥'})[gesture],60,540+7*Math.sin(t*12),43)
 heads.push({x:119,y:s.mayorCrowned?456:484,r:38,mayor:true,name:'Wali Kota • '+s.mayor})
 box(36,678,302,95,'#754035');box(21,631,332,64,'#502f30');box(21,621,332,57,'#b65c35');box(21,616,332,13,'#ffb65e')
 box(181,623,88,36,white);for(let i=0;i<3;i++)box(190,630+i*8,50,3,'#c4ac9e')
 box(284,642,48,14,red);box(296,618,24,24,ink,5)
 tag('KANTOR WARGA',168,705,218,31,teal,white,19)
 if(fx?.label==='Parade untuk'||fx?.kind==='parade')for(let i=0;i<6;i++)person({name:'Hore!',id:i},(now-fx.time)*.27-90*i,862,.6,Math.sin(t*14))
 const f=followFlight(s.follow,now)
 if(f)local(f.x,f.y,1,()=>{
  local(0,12,1,()=>{
   g.rotate(f.sway)
   for(const d of [-1,1])box(d*24-2,0,4,100,ink)
   person({id:f.id,hanging:true,crowned:s.follow.crowned},0,s.follow.crowned?138:122,.73,f.kick,false,t)
  })
  box(-44,-41,88,42,'#29d6ec',15);box(-31,-36,40,8,white,4)
  box(-86,-11,172,24,'#7650ce',10);box(-53,11,106,6,'#69fff6')
  for(let i=-3;i<=3;i++)box(i*22-5,-4,10,9,i%2?gold:white,2)
 })
}
