// Timelines are sampled at absolute time for identical scrubbing and MP4 frames.
function stageAction(state,shot,u,plot){
 const {p,beat,site}=shot,{x:X,z:Z}=site
 const pi=Math.PI,t=u*shot.duration
 const clamp=v=>Math.max(0,Math.min(1,v))
 const ease=v=>clamp(v)**2*(3-2*clamp(v))
 const phase=(a,b)=>ease((u-a)/(b-a))
 const cast=state.cast=[],props=state.props=[]
 state.queue=[]
 state.inCity=true
 state.explore={hidden:true,x:X,z:Z}
 const red=0xd91c32,gold=0xffbd24,ink=0x172335,blue=0x297de8,white=0xfffae5,green=0x03a777
 const kit={
  hero:{id:p.id,crowned:p.crowned},
  owner:{id:21,shirt:0xb3499e,style:1},
  thief:{id:10,shirt:0x2d3545,style:0},
  officer:{id:12,shirt:0x193658,style:0},
  guard:{id:p.id,shirt:0x23598d,style:0,crowned:p.crowned},
  medic:{id:25,shirt:0x00a88d,style:0},
  friend:{id:40,shirt:0xf99519,style:2}
 }
 function person(role,x,z,angle=0,pose={}){
  cast.push({...kit[role],role,x:X+x,z:Z+z,angle,step:0,...pose})
 }
 const run=(delay=0)=>({step:Math.sin(15*t+delay)*1.38,lean:.18})
 const box=(x,y,z,w,h,d,c,...angles)=>props.push([x+X,y,z+Z,w,h,d,c,...angles])
 function cam(x,y,z,tx,ty,tz=0){
  state.shot={type:'drama',eye:[X+x,y,Z+z],target:[X+tx,ty,Z+tz]}
 }
 function bag(x,y,z){
  box(x,y,z,.67,.52,.32,red)
  box(x,y+.1,z+.18,.68,.21,.05,0xff4536)
  box(x,y+.03,z+.22,.13,.14,.04,gold)
  for(const d of [-1,1])box(x+d*.19,y+.34,z,.065,.26,.08,ink)
  box(x,y+.46,z,.44,.07,.09,ink)
 }
 function parcel(x,y,z,medical=false){
  box(x,y,z,.86,.73,.76,medical?white:0xc48241)
  if(medical){
   box(x,y,z+.4,.13,.47,.06,red);box(x,y,z+.4,.47,.13,.06,red)
  }else for(const r of [-1,1])box(x+r*.3,y,z,.09,.78,.79,0xffd276)
 }
 function panic(x,y,z){
  const h=y+.12*Math.sin(9*t)
  box(x,h,z,.135,.42,.14,gold);box(x,h-.37,z,.14,.14,.14,gold)
 }
 function fruit(x,y,z,i){
  box(x,y,z,.34,.34,.34,i%2?red:gold)
  box(x+.07,y+.19,z,.19,.09,.13,green,.32)
 }
 function ball(x,y,z,rot){
  box(x,y,z,.52,.52,.52,white,rot)
  box(x,y,z+.27,.22,.22,.03,ink,rot)
  box(x+.24*Math.cos(rot),y+.24*Math.sin(rot),z+.27,.08,.13,.03,ink,rot)
 }
 function cone(x,y,z,rot=0){
  const orange=0xf05a22
  box(x,y,z,.46,.1,.46,orange,rot)
  box(x,y+.22,z,.32,.36,.32,orange,rot)
  box(x,y+.26,z,.26,.1,.27,white,rot)
  box(x,y+.45,z,.16,.14,.16,orange,rot)
 }
 function stopSign(x,y,z,rot=0){
  box(x,y,z,.06,.56,.06,0x7a5230,rot)
  box(x,y+.36,z,.44,.44,.07,red,rot)
  box(x,y+.36,z+.04,.32,.09,.02,white,rot)
 }
 const high={left:-2.65,right:-2.65}
 const disappointed={nod:.37,lean:.12,roll:.04}
 switch(beat){
  case 'wrongTurn':{
   const x=2+5*u,stop=phase(.3,.67)
   person('thief',x,.52,1.28,{...run(),right:-1.07})
   bag(x+.3,.96+.09*Math.sin(t*15),1)
   person('hero',.6+phase(0,.62)*1.5,-.63-1.2*stop,1.28+stop*1.58,{step:run().step*(1-stop),turn:-1.2*stop,right:-1.1*stop})
   if(stop>.6)panic(2.1,3,-1.82)
   cam(1.8+u,2.6,8.1,1.58+u,1.43)
   break
  }
  case 'emptyHanded':
  case 'noParcel':
  case 'missOwner':{
   const stop=phase(.15,.72),lost=beat==='missOwner'
   person('hero',-2+1.38*stop,0,1.26-.84*stop,{step:run().step*(1-stop),nod:.42*stop,right:lost?-1.24:0,turn:lost?Math.sin(7*t):0})
   if(lost)bag(-1.5+1.38*stop,1,.6)
   else person(beat==='noParcel'?'medic':'owner',1,0,-1.1,{left:-1.3*(1-stop),nod:.29*stop})
   cam(.9-u,2.21,8.3-1.4*u,-.2,1.32)
   break
  }
  case 'forgot':
  case 'backup':
  case 'standBy':{
   const arrive=beat==='forgot'?0:beat==='backup'?phase(.04,.67):1
   const down=beat==='standBy'?1-phase(.13,.78):1
   person('owner',.28,-.28,-.1,{roll:-1.53*down,y:.19*down,wave:(1-down)*2.28})
   person('hero',-2.3+(beat==='forgot'?phase(0,.5):1)-arrive*.47,.02,1.1,{...disappointed,
    step:beat==='forgot'?run().step*(1-phase(.2,.5)):0,turn:beat==='forgot'?Math.sin(t*6):0,right:-.86*(1-arrive)})
   if(beat==='forgot'&&u>.5)panic(-1.3,2.97,0)
   if(beat!=='forgot'){
    person('medic',3.5-arrive*1.92,-.88,-.92,{step:run().step*(1-arrive),lean:.42*arrive*down,right:-arrive})
    parcel(3.1-arrive*2.01,.96-arrive*.57,.02,true)
   }
   cam(1.4-2*u,3.1,9,0,1.18)
   break
  }
  case 'dryHose':
  case 'standDown':{
   const dry=beat==='dryHose'
   person('hero',-1.1,0,1.16,{...disappointed,left:-1.2,right:-1.4,turn:.25*Math.sin(6*t)})
   box(-.46,1.13,.45,.72,.23,.28,ink)
   const drip=(u*4)%1
   box(-.09,1.09-drip*drip,.46,.08,.1,.08,blue)
   if(dry)panic(-1.1,3,0)
   for(let j=0;j<3;j++){
    parcel(.96+(j===0?-.45:j===1?.45:0),j===2?1.15:.4,0)
    if(dry)box(.58+j*.46,1.37,.44,.38,1.84+.57*Math.sin(t*8+j),.35,j%2?red:gold,.14*Math.sin(t*6))
   }
   cam(.3-u,2.32,8.66,0,1.35)
   break
  }
  case 'drift':
  case 'tooLate':{
   const running=beat==='tooLate',x=running?2+u*5:.52+1.48*u,y=running?3.35-u:8.7-5.35*u
   const h=running?-1.12+3.3*phase(0,.81):-1.12
   person('hero',h,0,running?1.16:.61,{...high,nod:-.34,step:running?run().step*(1-phase(.65,1)):0})
   parcel(x,y,.43,true)
   for(let j=-3;j<=3;j++)box(x+j*.39,y+2.43-j*j*.057,.43,.42,.33,.8,j%2?red:white)
   for(const d of [-1,1])box(x+d*.69,y+1,.43,.05,2.1,.05,ink,-d*.48)
   cam(.53+h,2.7,running?10.8:13,running?h+1.08:.46,running?2.77:6.1-u*3.28)
   break
  }
  case 'rebound':
  case 'whistle':{
   const miss=beat==='whistle',strike=miss?1:phase(.09,.55),back=miss?1:phase(.55,1)
   for(const d of [-1,1])box(d*1.65,1.22,-6.91,.12,2.44,.12,white)
   box(0,2.44,-6.91,3.42,.12,.15,white)
   person('hero',-.26,-2.67,miss?.35:pi,miss?disappointed:{step:run().step*(1-strike),right:-strike})
   person('friend',1.18,-3,.2,{nod:.25*back})
   ball(.1+.48*strike-1.56*back,.38+1.88*Math.sin(strike*pi/2)*(1-back*back),-3.47-3.21*strike+5*back,t*6)
   cam(1.25,3.3,4.95,0,1.34,-4.1)
   break
  }
  case 'fumble':{
   const drop=phase(.17,.61)
   person('hero',-.91,0,.82,{lean:.52*drop,nod:.28*drop,right:-1.17+.74*drop})
   parcel(-.41+.79*drop,1-.61*drop,.52)
   for(let i=0;i<6;i++){
    const roll=phase(.27,.7+i*.05)
    fruit(-.4+.84*drop+(i-2.5)*.54*roll,1.1+.66*Math.sin(roll*pi)-.91*roll,.59+.62*roll,i)
   }
   cam(.71-u,2.41,8.86,.06,1.05)
   break
  }
  case 'snatch':{
   const grab=phase(.19,.42),dash=phase(.42,1)
   const x=-6.3+1.85*grab+1.85*dash
   person('owner',-3.6,-.25,-.35,{left:-.85-grab*1.5,right:-grab*2.8,turn:grab*1.1,speaking:!!shot.speaker})
   person('thief',x,.52,1.22,{...run(),right:-1.08,lean:.18+.18*Math.sin(grab*pi)})
   bag(-4.13+dash*1.82,.94+.09*Math.sin(t*14)*dash,.91)
   if(grab>.5)panic(-3.6,3,-.25)
   cam(-5.45+u*2.8,2.06,8.35-u*2.4,-4.91+u*1.85,1.43)
   break
  }
  case 'pursuit':{
   const x=-2.55+4.55*u,h=x-2.1+.7*u
   person('thief',x,.52,1.28,{...run(),right:-1.07,turn:-.9*Math.sin(pi*u)})
   bag(x+.3,.96+.09*Math.sin(t*15),1)
   person('hero',h,-.63,1.25,run(2))
   person('owner',-4,-1,.8,{wave:2.6})
   cam(x+.15,1.23+.06*Math.sin(t*14),7.68,x-.92,1.22)
   break
  }
  case 'intercept':{
   const turn=phase(.42,.7),halt=phase(.59,.92)
   const x=2+1.23*phase(0,.69)-.19*halt
   const h=.6+3.9*phase(0,.62)
   person('hero',h,-.64+turn*1.15,1.5-turn*2.83,{step:run().step*(1-turn),left:-1.38*turn,right:-1.55*turn,lean:.18*(1-turn)})
   person('thief',x,.55,1.23-halt*.98,{step:run(1).step*(1-halt),left:-2.81*halt,right:-1.1-1.7*halt,lean:-.1*halt})
   bag(x+.33,.96-.67*halt,.99)
   if(halt>.55)panic(x,3,.5)
   cam(2.28+1.5*u,2.94-.87*u,8-2.38*u,2.04+1.64*phase(0,.66),1.34)
   break
  }
  case 'arrest':{
   const arrive=phase(0,.52),leave=phase(.55,1)
   const x=3.04-2.25*leave
   person('officer',x-2.8+1.72*arrive,.36,.92-leave*2.33,{step:run(2).step*(1-arrive+leave),right:-1.45*arrive})
   person('thief',x,.55,.23-1.74*leave,{...high,step:Math.sin(10*t)*leave,nod:.19})
   person('hero',4.5,.54,-1.05,{nod:.18*leave})
   bag(3.39,.29,.99)
   cam(3.31-u*.76,2.21,9.8,3.26-.75*u,1.37,.5)
   break
  }
  case 'lost':
   person('hero',-2+1.47*phase(.05,.7),0,1.05,{step:Math.sin(t*10)*(1-phase(.35,.73)),nod:.54*phase(.52,1)})
   bag(.24,.29,.36)
   cam(.74,1.24,4.76+2*u,-.37,1)
   break
  case 'notice':
   person('owner',.2,-.12,Math.sin(t*3)*.8,{left:-1.1,right:-1,nod:.23})
   panic(.2,3,0)
   cam(-.7+u,2.1,4.75,.2,1.52)
   break
  case 'return':
  case 'deliver':{
   const move=phase(.16,.76),thanks=phase(.74,1)
   person('hero',-1,0,1.02,{right:-1.34+move*.92,nod:.14*Math.sin(u*2*pi)})
   person(plot==='pilot'?'medic':'owner',1,0,-1.02,{left:-.51-move*.84,wave:thanks*2.4,nod:.22*Math.sin(3*pi*thanks)})
   const x=-.49+move*.98,y=1.07+.19*Math.sin(move*pi)
   if(beat==='return')bag(x,y,.54)
   else parcel(x,y,.54,plot==='pilot')
   cam(-1.38+2.3*u,2.15,7.68-u*.7,0,1.34)
   break
  }
  case 'fall':
  case 'assist':
  case 'care':
  case 'thanks':{
   const down=beat==='fall'?phase(.25,.78):beat==='thanks'?1-phase(.05,.63):1
   const help=beat==='assist'?phase(0,.6):beat==='fall'?0:1
   const crouch=help*down
   person('owner',.28,-.28,-.1,{roll:-1.53*down,y:.19*down,wave:beat==='thanks'?2.6+Math.sin(t*9)*.33:0})
   person('hero',-2.3+1.75*help,.05,1,{step:beat==='assist'?run().step*(1-help):0,lean:.46*crouch,y:-.56*crouch,right:-1.45*crouch,left:beat==='assist'?-2.5*help:0,nod:.34*down})
   if(beat==='care'||beat==='thanks'){
    const m=beat==='care'?phase(0,.62):1
    person('medic',3.15-m*1.44,-1.37,-.59,{step:run().step*(1-m),lean:.26*m*down})
    parcel(2.73-m*1.55,.97-m*.56,-.83,true)
   }
   cam(1.3-u*1.5,beat==='assist'?4.2:2.31,beat==='fall'?8.6:7.48,.51,1.32-down*.51)
   break
  }
  case 'spark':
  case 'escape':
  case 'spray':
  case 'clear':{
   const flame=beat==='spark'?.18+.82*phase(.05,.71):beat==='spray'?1-phase(.18,.91):beat==='clear'?0:1
   for(let j=0;j<3;j++)parcel(.96+(j===0?-.45:j===1?.45:0),j===2?1.15:.4,0)
   for(let j=0;j<11;j++){
    const x=1+.76*Math.sin(j*13),h=(1.36+.77*Math.sin(t*8+j))*flame
    if(h>0)box(x,.67+h*.5,.45,h*.24,h,.34,j%2?gold:red,.16*Math.sin(j+t*7))
    const f=(t*.58+j*.28)%1
    if(beat!=='clear'||u<.65)box(x+f*.47,1.59+f*2.8,0,.41+f,.71,.61,j%2?0x819399:0x505968,f)
   }
   if(beat==='spark'||beat==='escape'){
    const r=beat==='escape'?u:0
    person('owner',-.46-r*3,.42,-1.35,{...run(),left:-2})
    person('hero',-1.77-r*3,.55,-1.31,{...run(2),turn:.88})
    cam(-.6-r*2.56,2.23,9-r*2,-.1-r*3.8,1.51)
   }else{
    person('officer',-1.1,.27,1.35,{left:-1.2,right:-1.42})
    box(-.46,1.13,.45,.72,.23,.28,ink)
    if(beat==='spray')for(let i=0;i<32;i++){
     const f=(i/32+t*1.8)%1
     box(-.31+f*2,1.2+.46*Math.sin(f*pi)+.15*Math.cos(t*12+i),.52,.2,.17,.2,i%3?0x28bdee:white)
    }
    if(beat==='clear')person('hero',-2.24,-.51,.39,{wave:2.32})
    cam(.41-u,1.8,9.1,-.03,1.32)
   }
   break
  }
  case 'signal':
  case 'drop':
  case 'collect':{
   const drop=beat==='drop'?phase(.07,.88):beat==='collect'?1:0
   const take=beat==='collect'?phase(.55,.96):0
   const h=8.7-8.29*drop+take*.66
   const x=.54+.44*Math.sin(drop*pi*2)
   person('hero',-1.12+.94*phase(0,.57)*Number(beat==='collect'),0,.48,{...beat==='collect'?{lean:.33*Math.sin(pi*take),right:-1.3*take,step:run().step*(1-phase(.3,.6))}:{...high,nod:-.26}})
   if(beat==='signal'||beat==='drop')for(const d of [-1,1]){
    box(-1.12+d*.68,2.48,0,.07,1.41,.07,ink)
    box(-1.12+d*.91,3,0,.54,.43,.08,red)
   }
   if(beat==='signal'){
    const px=8-9*u
    box(px,8,-4,4.7,.81,1,white);box(px,8,-4,1.26,.16,5.6,blue)
    box(px+1.71,8.61,-4,.69,1,.28,red)
    box(px-1.58,8.21,-4,1,.51,1.08,ink)
    cam(2,2.24,11-u*2,0,2.44+u*2.58)
   }else{
    parcel(x,h,.43,true)
    if(drop<1){
     for(let j=-3;j<=3;j++)box(x+j*.39,h+2.43-j*j*.057,.43,.42,.33,.8,j%2?red:white)
     for(const d of [-1,1])box(x+d*.69,h+1,.43,.05,2.1,.05,ink,-d*.48)
    }
    cam(.58,2.35,beat==='collect'?6.4:9.2,0,beat==='collect'?1.18:6.94-5.48*drop)
   }
   break
  }
  case 'pass':
  case 'dribble':
  case 'shoot':
  case 'goal':{
   const dribble=beat==='dribble',shoot=beat==='shoot',goal=beat==='goal'
   const track=dribble?u:beat==='pass'?0:1
   person('hero',-1+track*.74,-2.67*track,goal?0:pi,{step:goal?0:run().step,...goal?high:{},y:goal?Math.abs(.39*Math.sin(t*5)):0})
   person('friend',goal?1:1.2-track*1.35,goal?-3:-1.41,.42,{...(goal?high:{}),turn:track})
   const kick=goal?1:shoot?phase(.13,.72):0
   ball(beat==='pass'?1.38-1.96*u:-.58+.68*track+3.1*kick,.38+2.53*Math.sin(kick*1.97),-.37-3.1*track-3.56*kick,t*6)
   cam(shoot?1.52:0,shoot?3.14:2.35,goal?4.5:7-track*2.6,shoot?1.27:0,1.3+kick*.46,-track*3.1)
   break
  }
  case 'spill':
  case 'gather':{
   const spilling=beat==='spill',r=spilling?phase(.1,.72):1
   const lift=spilling?0:phase(.55,.95)
   person('hero',-.86,0,.84,{lean:spilling?0:.54*(1-lift),y:-.31*Number(!spilling)*(1-lift),right:-1.36*r})
   parcel(.12,.44+.56*lift,.1)
   for(let i=0;i<6;i++){
    const progress=spilling?r:1-phase(.1*i,.1*i+.38)
    fruit(.14+(i-2.5)*.46*progress,.82+.21*lift+Math.sin(pi*progress)*.53-.61*progress,.62+.36*progress,i)
   }
   cam(.52-u,2.27,6.33,0,1.03)
   break
  }
  case 'carry':
   person('hero',-2+u*4,0,1.19,{...run(),right:-1.17})
   if(plot==='lost')bag(-1.51+u*4,1,.54)
   else parcel(-1.51+u*4,1,.54)
   cam(-.37+u*4,1.61,5,-1.8+u*4,1.28)
   break
  case 'cones':{
   const fall=phase(.15,.55)
   person('hero',-2.2+1.25*phase(.25,.9),0,1.08,{step:run().step*(1-phase(.8,1)),right:-.8*phase(.6,1)})
   person('owner',1.6,-.1,-1.1,{left:-1.1*fall,right:-.9*fall})
   cone(-.15+.25*fall,.06+.14*fall,.4,-1.48*fall)
   cone(.65+.2*fall,.06+.14*fall,.25,1.45*fall)
   if(fall>.5)panic(1.6,3,-.1)
   cam(-.4+u*.9,2.35,8.4-u*.8,.2,1.25)
   break
  }
  case 'whistleStop':{
   const lift=phase(.1,.58),raise=phase(.42,.88)
   person('hero',-.95+.45*lift,.1,.52-raise*.45,{lean:.32*Math.sin(lift*pi),y:-.3*Math.sin(lift*pi),right:-2.4*raise,left:-.9*raise})
   person('owner',1.5,-.15,-1.05,{nod:.15*raise})
   cone(-.15,.06,.4,-1.48*(1-lift))
   cone(.65,.06,.25,1.45*(1-lift))
   stopSign(-.5+.45*lift+.22*raise,1.1+1.05*raise,.42,.1*Math.sin(t*10)*raise)
   cam(.8-u*1.1,2.25,7.4,.1,1.38)
   break
  }
  case 'escort':{
   const cross=phase(.08,.92)
   person('hero',-.45,.15,-.35,{right:-2.35,left:-1.15+.3*Math.sin(t*8),turn:-.5+cross})
   person('owner',1.65-3.3*cross,-.18,-1.45,{step:Math.sin(t*10)*Number(cross>0&&cross<1)})
   cone(-.95,.06,-.65,0)
   cone(.95,.06,-.65,0)
   stopSign(-.08,2.15,.22,.08*Math.sin(t*8))
   cam(-.2+u*.6,2.4,8.2,-.1,1.3)
   break
  }
  case 'salute':{
   const wave=phase(.15,.85)
   person('guard',-.65,.15,.48,{right:-2.35,left:-.3})
   person('owner',1.15,-.25,-.85,{wave:2.4+.3*Math.sin(t*9)*wave,nod:.2*Math.sin(t*6)})
   cone(-1.35,.06,-.55,0)
   cone(.25,.06,-.55,0)
   cam(.6-u*1.1,2.1,7.5,.15,1.42)
   break
  }
  case 'coneSlip':{
   const slip=phase(.18,.68)
   person('hero',-.65+.35*slip,.1,.65,{...disappointed,lean:.42*slip,right:-1.9*(1-slip),left:-1.2*slip})
   person('owner',1.5,-.1,-1.1,{left:-1.1*slip,nod:.25*slip})
   cone(-.05+.7*slip,.06+.15*slip,.4,-1.52*slip)
   cone(.65+.5*slip,.06+.15*slip,.25,1.5*slip)
   stopSign(-.25+.6*slip,1.7-1.48*slip,.5,1.52*slip)
   if(slip>.5)panic(-.3,3,.1)
   cam(.5-u*.8,2.3,8.1,.1,1.25)
   break
  }
  case 'jammed':{
   const arrive=phase(.05,.62)
   person('hero',-1.15,.1,.72,{...disappointed,nod:.42})
   person('officer',2.7-1.85*arrive,-.15,-.95,{step:run().step*(1-arrive),right:-1.8*arrive})
   cone(.65,.21,.4,-1.52)
   cone(1.15,.21,.25,1.5)
   stopSign(.35,.22,.5,1.52)
   cam(.8-u,2.35,8.6,.1,1.3)
   break
  }
  case 'duty':{
   const step=phase(0,.5)
   person('guard',-1.38+1.04*step,.23,.52,{step:Math.sin(10*t)*(1-step),wave:phase(.46,.62)*(2.74+.26*Math.sin(t*9))})
   person('owner',1.14,-.65,-.7,{wave:2.45+.28*Math.sin(t*7)})
   bag(.82,.95,-.18)
   cam(.5-1.22*u,1.83,9.2-u*2,.05,1.47)
   break
  }
  case 'arrive':
   person('hero',1.24-1.35*u,-11.5+5.52*u,-.23,{step:Math.sin(t*10)})
   cam(3.34-u,4.31-u,1.67-u*.58,-.45,1.1,-7.48+u*2.5)
   break
 }
}
