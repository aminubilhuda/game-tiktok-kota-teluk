const g=hud.getContext('2d')
g.scale(2,2)
const ink='#222440',white='#fff9df',gold='#ffcf49',red='#e54b42',teal='#087a78'
function box(x,y,w,h,c,r=0){
 g.fillStyle=c
 if(!r)return g.fillRect(x,y,w,h)
 g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function text(str,x,y,size,c=ink,width=510){
 g.textAlign='center';g.textBaseline='middle';g.font='900 '+size+'px "Segoe UI",sans-serif';g.fillStyle=c;g.fillText(str,x,y,width)
}
function tag(str,x,y,w,h,c=white,f=ink,size=17){
 box(x-w/2-2,y-h/2-2,w+4,h+7,ink,9);box(x-w/2,y-h/2,w,h,c,7);text(str,x,y-1,size,f,w-12)
}
function local(x,y,k,draw){
 g.save();g.translate(x,y);g.scale(k,k);draw();g.restore()
}
function citizenPortrait(n){
 const skin=['#be7142','#ffb57d','#884727','#e99964'][Math.floor(n/5)%4]
 const hair=['#43231d','#26192b','#9b4825'][n%3]
 const shirt=['#d93732','#8051d4','#218ad2','#e87920','#00a57d','#d14c80'][n%6]
 const style=Math.floor(n/17)%4
 box(-2,-2,72,78,ink,5);box(0,0,68,74,'#88d8ef',3)
 box(0,44,68,30,'#239eaa')
 box(3,21,19,4,white);box(7,17,9,4,white);box(53,29,14,4,white)
 box(4,51,13,3,'#79eeee');box(50,56,14,2,'#79eeee')
 box(9,61,50,13,shirt);box(15,57,38,17,shirt)
 for(const x of [20,45])box(x,57,3,17,white)
 box(29,57,10,7,skin);box(31,64,6,4,white)
 box(14,16,40,41,skin);box(10,34,48,10,skin)
 box(14,52,40,5,'#48281926');box(48,26,6,26,'#48281924')
 box(12,13,44,15,hair);box(17,10,33,4,hair)
 box(12,25,5,11,hair);box(51,25,5,11,hair);box(17,27,14,4,hair)
 for(const x of [23,42]){
  box(x-2,33,8,2,hair);box(x,37,4,6,ink);box(x,37,2,2,white)
 }
 box(30,48,8,2,hair);box(38,46,2,3,hair)
 if(style===0){
  box(11,10,46,12,shirt);box(8,21,52,5,shirt);box(29,12,10,7,white)
 }else if(style===1){
  box(23,3,22,8,hair);box(22,10,24,4,shirt);box(45,25,7,7,gold)
 }else if(style===2){
  g.strokeStyle=ink;g.lineWidth=2
  for(const x of [18,37])g.strokeRect(x,35,15,10)
  box(33,38,4,2,ink)
 }else{
  box(16,6,36,16,gold);box(15,15,38,5,red);box(8,20,52,5,gold)
 }
}
const photos=new Map()
function loadPhotos(queue){
 const wanted=new Set(queue.map(p=>p.photo).filter(Boolean))
 for(const url of photos.keys())if(!wanted.has(url))photos.delete(url)
 for(const url of wanted)if(!photos.has(url)){
  const img=new Image()
  img.referrerPolicy='no-referrer'
  photos.set(url,img)
  img.src=url
 }
}
function drawPhoto(p,x,y,w,h,r){
 const img=photos.get(p.photo)
 const ready=img?.complete&&img.naturalWidth&&img.naturalHeight
 g.save()
 g.beginPath();g.roundRect(x,y,w,h,r);g.clip()
 if(ready){
  const size=Math.min(img.naturalWidth,img.naturalHeight)
  g.drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,x,y,w,h)
 }else local(x,y,w/68,()=>citizenPortrait(p.id))
 g.restore()
}
function commentBubble(p,comment,age){
 const lines=[]
 let line=''
 for(const word of comment.split(/\s+/)){
  if(line&&line.length+1+word.length>21){lines.push(line);line=''}
  const chars=Array.from(word)
  while(chars.length>21)lines.push(chars.splice(0,21).join(''))
  line+=(line?' ':'')+chars.join('')
 }
 if(line)lines.push(line)
 const progress=Math.max(0,Math.min(.999,(age-(p.readAt||0))/(p.commentMs||2700)))
 const page=Math.floor(progress*Math.ceil(lines.length/3))
 const rows=lines.slice(3*page,3*page+3)
 const y=390-(62+rows.length*20)/2
 tag('',116,390,210,62+rows.length*20)
 box(20,y+7,40,40,teal,20)
 drawPhoto(p,22,y+9,36,36,18)
 text(p.name,138,y+27,16,teal,144)
 rows.forEach((row,i)=>text(row,116,y+61+i*20,16,ink,191))
}
function giftWelcome(p,a){
 const color=p.gift==='heart'?'#ad2854':p.gift==='rose'?'#a53241':teal
 const y=383+Math.sin(a*4)*2
 tag('',116,y,209,121,white)
 box(12,y-60,208,29,color,8)
 box(12,y-43,208,12,color)
 text('TERIMA KASIH!',116,y-46,16,white)
 box(23,y-18,62,62,color,31)
 drawPhoto(p,25,y-16,58,58,29)
 text(p.name,151,y-3,16,ink,122)
 text(p.giftName+(p.amount>1?' ×'+p.amount:''),151,y+23,15,color,121)
 const pixels={
  rose:['0220220','2222222','2121212','0211120','0022200','3003003','0333330','0003000'],
  heart:['0220220','2422222','2222222','0222220','0022200','0002000'],
  parade:['0005000','0055500','5555555','0555550','0055500','0550550'],
  thanks:['0020200','0002000','5552555','4442444','0552550','0552550','0552550']
 }[p.gift]
 for(let i=0;i<6;i++){
  const u=(a*.65+i*.37)%1
  const x=64+i*82+8*Math.sin(7*u+i)
  local(x,298-125*u,Math.sin(u*Math.PI)*(.68+i%2*.35),()=>{
   g.rotate(.18*Math.sin(a*5+i))
   pixels.forEach((row,j)=>[...row].forEach((v,k)=>{
    if(v!=='0')box(4*k-14,4*j-14,4.1,4.1,['', '#9b1742','#fa395c','#128853',white,gold][v])
   }))
  })
 }
}
function citizenCard(p,num,a){
 const progress=Math.min(1,(a-6.7)/.28,(9-a)/.17)
 const impact=a-7.65
 const bounce=impact>0?3*Math.sin(impact*38)*Math.exp(-impact*12):0
 const paper='#fff7de',jade=p.effect?'#883344':'#095d60',stamp=p.effect?'#c7332b':'#09775c'
 local(121,378+bounce,1-.22*(1-progress)**3,()=>{
  g.translate(-111,-79)
  box(-3,0,228,164,'#21233899',13)
  box(-2,-2,226,162,ink,12);box(0,0,222,158,paper,10)
  box(0,0,222,33,jade,10);box(0,18,222,14,jade);box(0,31,222,3,gold)
  // Lighthouse emblem
  box(10,20,18,4,gold);box(14,11,10,10,white);box(14,14,10,3,red)
  box(11,8,16,3,gold);box(16,5,6,3,gold);box(7,24,24,2,'#6ae2d2')
  text(p.effect?'PERMOHONAN':p.spotlight?'WARGA BONUS +2':'KARTU WARGA',109,15,p.spotlight?16:19,p.spotlight?gold:white,142)
  for(let i=0;i<3;i++)box(189+i*9,8,5,15,i===1?gold:'#4aa7a1')
  box(8,42,72,76,ink,6)
  drawPhoto(p,10,44,68,72,4)
  function field(value,label,y,size,color){
   g.font='900 10px Segoe UI,sans-serif';g.fillStyle=jade;g.textBaseline='middle'
   g.textAlign='left'
   g.fillText(label,88,y,126)
   g.font='900 '+size+'px "Segoe UI",sans-serif';g.fillStyle=color
   if(label==='NAMA'&&g.measureText(value).width>165){
    const chars=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('id').segment(value),v=>v.segment):Array.from(value)
    const half=Math.ceil(chars.length/2)
    g.font='900 12px "Segoe UI",sans-serif'
    g.fillText(chars.slice(0,half).join(''),88,y+11,126)
    g.fillText(chars.slice(half).join(''),88,y+23,126)
   }else g.fillText(value,88,y+17,126)
  }
  field(p.name,'NAMA',47,18,ink)
  box(88,77,123,1,'#d8c8a4')
  field(p.job.replace(/\b[a-z]/g,v=>v.toUpperCase()),'PROFESI',87,18,jade)
  for(let x=9;x<215;x+=7)box(x,123,4,1,'#ccb889')
  const serial=p.effect?'REG-'+String(p.id).padStart(5,'0'):'KT-'+String(num).padStart(4,'0')
  for(let i=0;i<24;i++)box(9+i*3,128,1+((num+i*i+i*3)%7>3?1:0),10,ink)
  text(serial,44,148,12,ink,71)
  if(impact<0)text('KOTA TELUK',156,141,14,'#988a6c',111)
  else local(153,139,1,()=>{
   g.rotate(-.062)
   box(-61,-15,122,30,paper,3)
   g.strokeStyle=stamp;g.lineWidth=2.5;g.strokeRect(-60,-14,120,28)
   g.lineWidth=1;g.strokeRect(-57,-11,114,22)
   text(p.effect?'DITOLAK':'DITERIMA',0,-1,18,stamp,91)
   for(const x of [-50,50])box(x-2,-2,4,4,stamp)
  })
  if(impact>-.32&&impact<.15){
   const v=Math.abs(impact)/(impact<0?.32:.15)
   local(153,139-45*v,1-.23*v,()=>{
    g.globalAlpha=1-v*v
    box(-60,-13,120,28,ink,4);box(-57,-14,114,23,red,4)
    box(-51,-11,102,5,'#ff7b4e',2)
    box(-10,-34,20,25,'#733320')
    box(-22,-52,44,26,'#953f23',6);box(-18,-49,36,7,'#e89449',3)
   })
  }
 })
}

function rejectionAccents(m,p){
 const {u,kind}=m
 const hit=Math.max(0,(u-.24)/.76)
 function stroke(points,c,w){
  g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
  g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 if(kind==='zap'&&u>.09&&u<.5){
  const bolt=[[261,354],[236,421],[274,410],[249,485],[291,397],[256,406],[284,354]]
  g.beginPath()
  for(const [x,y] of bolt)g.lineTo(x,y)
  g.closePath();g.strokeStyle='#3e77db';g.lineWidth=6;g.stroke()
  g.fillStyle='#fff471';g.fill()
  for(const d of [-1,1]){
   const x=260+d*67
   stroke([[x,506],[x+d*19,542],[x+4,536],[x+d*(30+8*Math.sin(33*u)),593]],ink,8)
   stroke([[x,506],[x+d*19,542],[x+4,536],[x+d*(30+8*Math.sin(33*u)),593]],gold,4)
  }
 }
 if(m.phase==='soot'){
  g.save()
  for(let i=0;i<9;i++){
   const k=(u*3.2+i*.27)%1
   const size=7+15*k
   g.globalAlpha=Math.min(1,(u-.5)*10)*(1-k)*(1-m.ash)
   box(248+19*Math.sin(i*2+k*3)-size/2,480-128*k+125*m.ash,size,size,i%2?'#565169':'#d8cfcb',4)
  }
  if(m.ash>0){
   for(let i=0;i<46;i++){
    const x=262+Math.sin(42*i)*(36+87*m.ash)
    const y=479+147*m.ash+Math.sin(i*31)*42*(1-m.ash)-Math.sin(m.ash*Math.PI)*i
    g.globalAlpha=1-m.ash*.8
    box(x,y,4+i%6,5+i%5,i%5===0?'#ff943a':i%2?'#45404c':'#221f28')
   }
   g.globalAlpha=m.ash
   for(let i=0;i<3;i++)box(204+i*12,643-i*7,116-24*i,9,i%2?'#615964':'#302c3b',4)
  }
  g.restore()
 }
 if(kind==='ufo'&&u>.12&&u<.77){
  g.beginPath();g.moveTo(224,342);g.lineTo(296,342)
  g.lineTo(361,646);g.lineTo(158,646);g.closePath()
  g.fillStyle='#50ffe848';g.fill()
  for(let i=0;i<3;i++){
   const k=(i+3-u*4)%1
   g.beginPath();g.ellipse(260,358+278*k,39+54*k,7+10*k,0,0,7)
   g.lineWidth=3;g.strokeStyle='#b8fffa';g.stroke()
  }
 }
 if(kind==='ghost'||kind==='rocket'){
  for(let i=0;i<17;i++){
   const phase=(u*2.6+i*.367)%1
   const y=586-Math.min(450,m.dy*98)+177*phase
   const x=kind==='rocket'?194+103*m.dx+Math.sin(i*32)*phase*45:261+Math.cos(i*42+u*6)*89
   const k=(1-phase)*13
   box(x,y,k,k,kind==='ghost'?'#8fffff':i%2?gold:'#ff853a')
  }
 }
 if(kind==='kick'&&hit>0&&hit<.52){
  for(let i=0;i<12;i++){
   const angle=i*Math.PI/6,x=Math.cos(angle),y=Math.sin(angle)
   const r=20+220*hit
   stroke([[236+r*x,566+r*y],[236+(r+40)*x,566+(r+40)*y]],i%2?gold:white,6)
  }
 }
 if(kind==='tornado'&&u>.08){
  g.save()
  for(let i=0;i<5;i++){
   const y=615-i*64-u*120,rx=42+i*22
   g.beginPath();g.ellipse(262+Math.sin(u*16+i)*22,y,rx,11+i*2,0,0,7)
   g.lineWidth=3.5;g.strokeStyle=i%2?'#99f6ff':'#ffffffcc';g.stroke()
  }
  g.restore()
 }
 if(kind==='balloon'&&u>.1){
  for(let i=0;i<12;i++){
   const phase=(u*2.2+i*.31)%1
   const x=260+Math.sin(i*17+u*5)*90,y=540-Math.min(420,m.dy*85)+phase*95
   box(x,y,(1-phase)*9,(1-phase)*9,[gold,'#ff6699','#6bf2ff',white][i%4],4)
  }
 }
 if(kind==='trapdoor'&&u>.14&&u<.82){
  g.save()
  for(let i=0;i<12;i++){
   const ang=i*Math.PI/6,r=18+u*105
   g.globalAlpha=Math.max(0,1-u*1.2)
   box(262+Math.cos(ang)*r,610+Math.sin(ang)*r*.38-u*35,10,10,i%2?'#efe4c4':'#bfa67a',5)
  }
  g.restore()
 }
 if(p.ride&&u>.17){
  const label={ufo:'Dijemput UFO!',rocket:'Meluncur ke Bulan!',ghost:'Dijemput hantu!'}
  tag(label[kind],270,163,290,39,ink,white,21)
 }else if(u>.17){
  tag('DITOLAK  •  '+p.title,270,163,360,39,'#a22c44',white,21)
  if(u>(kind==='zap' ? .88 : .59))tag('Coba daftar lagi!',320,kind==='zap'?561:625,224,38,white,ink,20)
 }
}

function clampName(x,min,max){return Math.min(max,Math.max(min,x))}
function rejectionMotion(p,a){
 const kind=p?.ride||p?.effect
 if(!kind||a<8.16)return null
 const u=Math.min(1,(a-8.16)/(kind==='zap'?2.74:1.78))
 const t=Math.max(0,(u-.24)/.76)
 let dx=0,dy=0,dz=0,roll=0,spin=0,scale=1
 if(kind==='ghost'){
  dy=9*t*t;dx=.34*Math.sin(t*9);roll=dx*.64
 }else if(kind==='kick'){
  dy=15*t-6*t*t;dx=2*t;roll=-t*11;spin=t*4
 }else if(kind==='zap'){
  const phase=u<.105?null:u<.5?'bones':'soot'
  const ash=clampName((u-.8)/.18,0,1)
  if(phase==='bones'){
   dx=.048*Math.sin(u*118);dy=.91+.066*Math.sin(u*72);roll=.049*Math.sin(u*92)
  }else if(phase==='soot')dy=Math.max(0,.91-(u-.5)*9)
  return {kind,u,dx,dy,dz,roll,spin,scale,arms:2.2,phase,ash}
 }else if(kind==='ufo'){
  const lift=Math.min(1,t*1.55)
  dy=3*lift;scale=1-lift*lift;spin=t*15
 }else if(kind==='rocket'){
  dy=11*t*t;dx=-1.17*t*t;roll=.12*t
 }else if(kind==='tornado'){
  dy=11.5*t*t;dx=Math.sin(t*22)*(.35+1.7*t);roll=.45*Math.sin(t*18);spin=t*24
 }else if(kind==='balloon'){
  dy=9.8*t*t;dx=.52*Math.sin(t*7);roll=.14*Math.sin(t*8)
 }else if(kind==='trapdoor'){
  const drop=Math.max(0,(u-.28)/.72)
  dy=-8.5*drop*drop;scale=Math.max(.001,1-drop*.95);roll=drop*.4
 }
 return {kind,u,dx,dy,dz,roll,spin,scale:Math.max(.001,scale),arms:Math.min(2.45,u*12)}
}
function followFlight(f,now){
 if(!f||now>=f.end)return null
 const t=(now-f.time)/1000
 const enter=Math.max(0,1-t/.75),leave=Math.max(0,1-(f.end-now)/700)
 return {id:f.id,x:270+28*Math.sin(t*2)-115*enter**2+115*leave**2,
  y:62+5*Math.sin(t*4)-250*(enter**2+leave**2),
  sway:.13*Math.sin(t*4-.8)+.18*(enter-leave),kick:Math.sin(t*6)}
}
const heads=[]
function drawNames(follow){
 const placed=[]
 const obstacles=[{x:121,y:378,w:228,h:164}]
 if(follow)obstacles.push({x:270,y:139,w:355,h:260})
 for(const p of heads)obstacles.push({head:p,x:p.x,y:p.y+p.r*1.23,w:p.r*1.58,h:p.r*1.74})
 for(const p of heads){
  const size=p.mayor?16:p.index===0?16:p.index<4?14:13
  g.font='900 '+size+'px "Segoe UI",sans-serif'
  const w=Math.min(p.mayor?173:p.index===0?144:112,Math.max(46,Math.ceil(g.measureText(p.name).width)+16))
  const h=size+8
  const baseY=p.y-(p.mayor?4:p.index===0?-3:7)
  let best,score=Infinity
  // Prefer a short vertical pointer. Move sideways before climbing another row.
  for(let dy=0;dy<=baseY-147&&dy<=score;dy+=4){
   const y=baseY-dy
   const intervals=[[w/2+5,535-w/2]]
   for(const b of obstacles){
    if(b.head===p)continue
    if(Math.abs(y-b.y)>=(h+b.h)/2+8)continue
    const left=b.x-(w+b.w)/2-6,right=b.x+(w+b.w)/2+6
    for(let i=intervals.length-1;i>=0;i--){
     const [lo,hi]=intervals[i]
     if(hi<=left||lo>=right)continue
     intervals.splice(i,1)
     if(lo<left)intervals.push([lo,left])
     if(hi>right)intervals.push([right,hi])
    }
   }
   for(const [lo,hi] of intervals){
    const x=clampName(p.x,lo,hi)
    const cost=dy+Math.abs(x-p.x)*.66
    if(cost<score){best={x,y,w,h,size,p};score=cost}
   }
  }
  if(best){placed.push(best);obstacles.push(best)}
 }
 for(const {x,y,w,p} of placed){
  const end=clampName(p.x,x-w/2+8,x+w/2-8)
  g.beginPath();g.moveTo(end,y);g.lineTo(p.x,p.y+6)
  g.strokeStyle=ink;g.lineWidth=4;g.stroke()
  g.strokeStyle=white;g.lineWidth=1.6;g.stroke()
 }
 for(const {x,y,w,h,size,p} of placed){
  const bg=p.mayor?'#ad342f':p.index===0?teal:p.priority?'#ffa51e':gold
  tag(p.name,x,y,w,h,bg,p.mayor||p.index===0?white:ink,size)
 }
}
let s,delta=0
if(typeof window.startWalk==='function'){
 startExplorer()
}else if(typeof window.startFilm==='function'){
 let island
 if(typeof setFlat2DMode==='function')setFlat2DMode(false)
 window.startFilm((state,t,age,fx)=>{
  if(typeof renderer==='undefined')throw Error('Aktifkan WebGL 2 untuk Studio cerita.')
  if(typeof setSkyMood==='function')setSkyMood(state.moodSky||'day')
  if(state.motion)stageMotion(state,state.motion.shot,state.motion.u,state.motion.models)
  if(renderer.domElement.width!==1080||renderer.domElement.height!==1920)renderer.setSize(1080,1920,false)
  camera.aspect=9/16
  camera.zoom=1
  camera.updateProjectionMatrix()
  if(state.shot){camera.position.set(...state.shot.eye);camera.lookAt(...state.shot.target)}
  if(state.explore&&!island)island=makeIsland(true)
  island?.update(state.explore||(state.inCity?{x:0,z:0}:null),t)
  animate(state,t,age,fx,t*1000)
  return renderer.domElement
 })
}else{
const stream=window.gameStream||new EventSource('/events')
stream.addEventListener("message",e=>{
 const next=JSON.parse(e.data)
 if(next.gameVersion&&window.gameVersion&&next.gameVersion!==window.gameVersion){
  stream.close()
  location.reload()
  return
 }
 loadPhotos(next.queue)
 const promoted=next.queue[1]
 if(promoted&&next.fx?.label==='Giliran berikutnya'&&promoted.name===next.fx.name&&next.now-next.fx.time<4000)promoted.priority=true
 for(const p of next.queue){
  if(s?.queue.some(old=>old.priority&&old.name===p.name&&old.id===p.id))p.priority=true
 }
 s=next
 delta=s.now-Date.now()
})
function drawSocial(s,now){
 if(now<s.hostReply?.until){
  const parts=s.hostReply.text.match(/.{1,32}(?:\s|$)|.{1,32}/gu)||[]
  const y=160
  tag('',270,y+parts.length*11,462,36+parts.length*22,ink)
  text('HOST',270,y-2,15,gold)
  parts.forEach((line,i)=>text(line,270,y+22+i*22,18,white,440))
 }
 if(now<s.hostUntil)tag('●  Mikrofon host',270,870,192,34,teal,white,17)
 for(const kind of ['like','share']){
  const item=s[kind]
  if(!item)continue
  const u=(now-item.time)/3200
  if(u<0||u>=1)continue
  const like=kind==='like',y=like?856:903
  g.save()
  g.globalAlpha=Math.min(1,(1-u)*6)
  const label=like?'♥  +'+item.amount+' like':'➤  Membagikan LIVE'
  tag(label+'  •  '+item.name,270,y+12*(1-u)**18,415,37,like?'#b82457':'#126082',white,18)
  for(let i=0;i<(like?9:3);i++){
   const t=u*1.6-i*(like?.074:.21)
   if(t<0||t>1)continue
   g.globalAlpha=Math.min(1,(1-t)*4)
   const x=like?40+(i%2)*460+16*Math.sin(8*t+i):34+470*t
   local(x, y-28-(like?295:63)*t-12*Math.sin(5*t),.8+.2*Math.sin(t*5),()=>{
    if(!like)g.rotate(-.34)
    text(like?'♥':'➤',0,0,32,ink)
    text(like?'♥':'➤',0,-1,27,like?'#ff527c':'#8bfaff')
   })
  }
  g.restore()
 }
}
function drawRain(t){
 g.save()
 g.strokeStyle='rgba(222,246,255,0.44)'
 g.lineWidth=1.5
 for(let i=0;i<56;i++){
  const sx=(i*97.3+t*110)%580-20
  const sy=(i*131.7+t*(540+i%5*45))%980-20
  g.beginPath();g.moveTo(sx,sy);g.lineTo(sx-7,sy+24);g.stroke()
 }
 g.fillStyle='rgba(218,244,255,0.28)'
 for(let i=0;i<14;i++){
  const u=(t*2.4+i*.37)%1
  const rx=32+(i*79)%476,ry=640+(i*43)%210
  g.fillRect(rx-u*8,ry,u*16,1.6)
 }
 g.restore()
}
function drawFireworks(fw,now){
 const palette=['#ffcf49','#49f2d0','#ff5c8a','#89d8ff','#fff7d6','#ff9c42']
 const bursts=[
  {x:108,y:200,delay:0},{x:432,y:215,delay:.55},{x:270,y:178,delay:1.15},
  {x:165,y:265,delay:1.75},{x:378,y:255,delay:2.35},{x:270,y:225,delay:3.0}
 ]
 const elapsed=(now-fw.time)/1000
 g.save()
 for(let b=0;b<bursts.length;b++){
  const u=elapsed-bursts[b].delay
  if(u<0||u>1.55)continue
  const k=u/1.55,fade=Math.max(0,1-k*k),radius=18+98*(1-(1-k)**3)
  const cx=bursts[b].x,cy=bursts[b].y+18*k*k
  g.globalAlpha=fade
  for(let i=0;i<18;i++){
   const ang=i*Math.PI/9+b*.3
   const px=cx+Math.cos(ang)*radius*(.78+(i%3)*.14)
   const py=cy+Math.sin(ang)*radius*(.78+(i%3)*.14)
   const size=Math.max(2,6.5*(1-k*.7))
   box(px-size/2,py-size/2,size,size,palette[(i+b)%palette.length],2)
  }
 }
 g.restore()
}
function drawCityHeader(s){
 const city=s.city||{level:1,name:'Desa Teluk',target:5,prevTarget:0}
 if(s.cleanHud){
  tag('KOTA TELUK  •  Lv.'+city.level+' '+city.name+'  •  '+s.count+' warga',270,46,374,28,'#13263cd6',white,14)
  return
 }
 g.lineWidth=8;g.lineJoin='round';g.font='900 40px "Segoe UI", sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.strokeStyle=ink
 g.strokeText('KOTA TELUK',270,48)
 text('KOTA TELUK',270,45,40,white)
 tag('Lv.'+city.level+' '+city.name+'  •  '+s.count+' warga  •  '+s.waiting+' antre',270,85,326,25,'#15253ce0',white,13.5)
 const span=Math.max(1,city.target-city.prevTarget)
 const pct=s.count>=city.target?1:Math.max(0,Math.min(1,(s.count-city.prevTarget)/span))
 const bw=292,bh=18,bx=270-bw/2,by=104
 box(bx-1,by-1,bw+2,bh+3,'#101a2ed9',10)
 box(bx,by,bw,bh,'#1c324ad9',9)
 if(pct>0)box(bx+2,by+2,Math.max(10,(bw-4)*pct),bh-4,pct>=1?gold:'#22cfa8',7)
 const likeMod=(s.likeTotal||0)%100
 const goalText=s.count>=city.target?'★ KOTA MAKSIMAL':'Target Lv.'+(city.level+1)+': '+s.count+'/'+city.target
 text(goalText+'  •  ♥ '+likeMod+'/100',270,by+bh/2,11,white,bw-12)
}
function drawLivePoll(poll,now){
 if(!poll||now>=poll.until)return
 const [v0,v1]=poll.votes||[0,0],total=v0+v1
 const pct0=total?Math.round(v0*100/total):50,pct1=100-pct0
 const split=total?Math.max(.22,Math.min(.78,v0/total)):.5
 const w=474,h=62,x=270-w/2,y=594
 box(x-2,y-2,w+4,h+6,ink,12)
 box(x,y,w,h,'#13263cf2',10)
 box(x,y,w,3,gold,2)
 const leftSec=Math.max(0,Math.ceil((poll.endsAt-now)/1000))
 const title=poll.active?'🗳️ '+poll.question:'🏆 PEMENANG: '+poll.options[poll.winner||0]
 g.textAlign='left';g.textBaseline='middle';g.font='900 13px "Segoe UI",sans-serif';g.fillStyle=poll.active?white:gold
 g.fillText(title,x+12,y+16,w-88)
 const badge=poll.active?leftSec+'d':'SELESAI'
 box(x+w-68,y+6,58,19,poll.active?gold:'#18a885',9)
 text(badge,x+w-39,y+16,11.5,ink,54)
 const bx=x+12,by=y+31,bw=w-24,bh=23,w0=Math.round(bw*split),w1=bw-w0
 const c0=!poll.active&&poll.winner===0?gold:'#0e9b8a'
 const c1=!poll.active&&poll.winner===1?gold:'#d9476a'
 box(bx,by,w0-1,bh,c0,6)
 box(bx+w0+1,by,w1-1,bh,c1,6)
 text('1 · '+poll.options[0]+' ('+pct0+'%)',bx+w0/2,by+bh/2,12,!poll.active&&poll.winner===0?ink:white,Math.max(60,w0-8))
 text('2 · '+poll.options[1]+' ('+pct1+'%)',bx+w0+w1/2,by+bh/2,12,!poll.active&&poll.winner===1?ink:white,Math.max(60,w1-8))
}
function drawLiveTicker(s,now,t){
 const urgent=!!(s.poll?.active||s.spotlightJob)
 if(s.cleanHud&&!s.poll?.active)return
 // Auto-hide periodic fade when no urgent Poll/Spotlight is active so >85% of the screen stays clear!
 let alpha=1
 if(!urgent){
  const phase=t%16
  if(phase>6.6)return
  alpha=phase<.5?phase/.5:phase>6?(6.6-phase)/.6:1
 }
 const items=[]
 if(s.poll?.active)items.push({c:'#124e66e6',f:gold,msg:'🗳️ VOTING LIVE: Ketik 1 atau 2 di kolom komentar sekarang!'})
 if(s.spotlightJob)items.push({c:'#663c08e6',f:'#ffe173',msg:'★ LOWONGAN: Ketik "'+s.spotlightJob.toUpperCase()+'" → 100% Diterima & +2 Warga!'})
 if(s.topGifters?.length)items.push({c:'#4b1d52e6',f:'#ffe27a',msg:'👑 Sultan Sesi: '+s.topGifters[0].name+' ('+s.topGifters[0].coins+' koin)'})
 items.push({c:'#14293ed6',f:'#dff7ff',msg:'🌹 Mawar = Salip Antrean  •  🫰 Finger Heart = Jadi Wali Kota'})
 items.push({c:'#14293ed6',f:'#dff7ff',msg:'♥ Tap-tap layar! Tiap 100 Like = Kembang Api Kota'})
 if(s.topJob)items.push({c:'#14293ed6',f:'#89f0d8',msg:'🔥 Profesi Terfavorit Sesi Ini: '+s.topJob.toUpperCase()})
 const idx=urgent?Math.floor(t/4.5)%items.length:Math.floor(t/16)%items.length
 const item=items[idx]
 g.save()
 g.globalAlpha=alpha
 tag(item.msg,270,796,486,26,item.c,item.f,12.5)
 g.restore()
}
function draw(){
 if(!s){requestAnimationFrame(draw);return}
 try{
 let now=Date.now()+delta,t=now/1000,a=(now-s.start)/1000,p=s.queue[0],fx=s.fx&&now-s.fx.time<4000?s.fx:null
 const fw=s.fireworks&&now<s.fireworks.until?s.fireworks:null
 const partyLeft=Math.max(0,Math.ceil(((s.partyUntil||0)-now)/1000))
 if(typeof setSkyMood==='function'){
  const sky=typeof resolveSky==='function'?resolveSky(s.sky||'day',t):'day'
  setSkyMood(sky,s.weather==='rain')
 }
 if(typeof setFlat2DMode==='function')setFlat2DMode(s.renderMode!=='3d')
 if(p?.extra&&a>5)a=Math.max(5,a-p.extra/1000)
 if(a>1.45)a=Math.max(1.45,a-(p?.delay||0)/1000)
 if(!fx&&p?.gift==='parade'&&a>=0&&a<4)fx={name:p.name,label:'Parade untuk',time:s.start}
 const follow=now<s.follow?.end?s.follow:null
 animate(now<s.previewMayor?.until?{...s,mayor:s.previewMayor.name,mayorCrowned:true}:s,t,a,fx,now)
 if(s.weather==='rain')drawRain(t)
 if(fw)drawFireworks(fw,now)
 if(follow||fx||fw||partyLeft>0||p&&!p.chat&&!p.effect&&a>7.65&&a<9.7){
 for(let i=0;i<(partyLeft>0&&!fx&&!fw?34:74);i++)box(i*157%540,(t*210+i*67)%810,8,12,[gold,white,red,teal][i%4])
 }

 g.lineWidth=8;g.lineJoin='round';g.font='900 43px "Segoe UI", sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.strokeStyle=ink
 if(follow){
  tag('Terima kasih sudah follow!',270,234,314,40,ink,gold,21)
  tag(follow.name+(follow.count>1?' +'+(follow.count-1)+' lainnya':''),270,271,292,35,teal,white,21)
 }else{
 drawCityHeader(s)
 if(!p){
  const mc=now<(s.idlePrompt?.until||0)?s.idlePrompt.text:null
  if(mc){
   const lines=['']
   for(const w of mc.split(' ')){
    if((lines[lines.length-1]+w).length>21&&lines[lines.length-1])lines.push('')
    lines[lines.length-1]+=w+' '
   }
   const spacing=Math.min(22,96/lines.length),h=lines.length*spacing+24
   tag('',116,390,210,h)
   lines.forEach((l,i)=>text(l.trim(),116,390+(i-(lines.length-1)/2)*spacing,Math.min(16.5,spacing-2),ink,194))
   box(86,392+h/2,22,12,white);box(86,403+h/2,10,9,white)
  }else tag('Siapa warga pertama?',152,391,269,61)
 }
 else if(a<2.7&&p.gift)giftWelcome(p,Math.max(0,a))
 else if(a<2.7)commentBubble(p,s.commentText||p.testComment||(p.chat?'Halo, Wali Kota!':'Aku mau jadi '+p.job+'!'),now-s.start)
 else if(a<6.7||p.chat&&a<7.55){
 const lines=['']
 for(const w of p.line.split(' ')){
 if((lines[lines.length-1]+w).length>21&&lines[lines.length-1])lines.push('')
 lines[lines.length-1]+=w+' '
 }
 const spacing=Math.min(23,102/lines.length)
 const h=lines.length*spacing+24
 tag('',111,390,201,h)
 lines.forEach((l,i)=>text(l.trim(),111,390+(i-(lines.length-1)/2)*spacing,Math.min(17,spacing-2),ink,188))
 box(81,392+h/2,22,12,white);box(81,403+h/2,10,9,white)
 }
 }
 if(p&&!p.chat&&a>=6.7&&a<(p.effect?8.48:9))citizenCard(p,s.count+1,a)
 const m=rejectionMotion(p,a)
 if(m)rejectionAccents(m,p)
 drawNames(follow)
 if(s.poll&&!follow)drawLivePoll(s.poll,now)
 if(fx)tag(fx.label+' • '+fx.name+(fx.combo>1?' ×'+fx.combo:''),270,687,441,48,red,white,23)
 else if(fw)tag('🎆  '+fw.reason,270,687,420,44,'#144d56',gold,21)
 if(partyLeft>0)tag('🎉 PESTA WARGA · 100% DITERIMA ('+partyLeft+'d)',270,748,430,45,'#0c7d68',gold,20)
 else tag('Kamu mau jadi apa?',342,748,310,47,gold,ink,26)
 drawLiveTicker(s,now,t)
 drawSocial(s,now)
 if(typeof window!=='undefined'&&window.gameReady)window.gameReady()
 requestAnimationFrame(draw)
 }catch(error){
  if(typeof window==='undefined')throw error
  if(!window.flatGame){stream.close();location.replace('/game#ringan');location.reload()}
  else window.gameFailed()
 }
}
draw()
}







