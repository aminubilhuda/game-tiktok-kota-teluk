// Mix short foley and a soft procedural score directly into the 24 kHz mono track.
export function foley(pcm,beat,rate){
 const length=pcm.length/2
 let seed=93
 function burst(at,duration,level,mode='step'){
  const n=Math.floor(duration*rate),start=Math.round(length*at)
  let prev=0
  for(let i=0;i<n&&i+start<length;i++){
   const u=i/n,t=i/rate,j=2*(i+start)
   seed=(1664525*seed+1013904223)>>>0
   const noise=seed/2147483648-1
   prev=.78*prev+.22*noise
   const v=mode==='wind'?prev*Math.sin(Math.PI*u):
    mode==='fire'?(noise*.15+prev)*(.6+.4*Math.sin(23*t))*Math.sin(Math.PI*u):
    mode==='whistle'?Math.sin(2*Math.PI*t*(1480-220*t))*.35*Math.sin(Math.PI*u):
    (Math.sin(2*Math.PI*t*(120-140*t))*.45+prev+noise*.13)*Math.exp(-6*u)
   pcm.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round(pcm.readInt16LE(j)+level*v))),j)
  }
 }
 if(['pursuit','escape','carry','collect','dribble','arrive','intercept','escort'].includes(beat)){
  const walk=beat==='arrive'||beat==='escort'
  for(let s=.03;s<.94;s+=(walk?.36:.22)*rate/length)burst(s,.14,walk?3700:5700)
 }
 if(['snatch','fall','shoot','spill','intercept','cones','coneSlip'].includes(beat)){
  burst(.12,.52,6600,'wind');burst(.36,.3,9800)
 }
 if(['arrest','goal','whistleStop','salute'].includes(beat))burst(.04,.32,6800,'whistle')
 if(['spark','escape','spray','clear'].includes(beat))burst(0,length/rate,beat==='clear'?2600:6400,'fire')
 if(['signal','drop','spray'].includes(beat))burst(.05,length/rate*.84,9300,'wind')
 if(['deliver','return','drop','gather'].includes(beat))burst(.68,.21,5200)
 if(beat==='burst'){
  burst(.28,.48,12600)
  burst(.29,.66,16100,'wind')
  for(let i=0;i<7;i++)burst(.45+i*.061,.085,5100-i*350)
 }
}

export function mixScore(pcm,shots,rate,rejected=false){
 const total=pcm.length/2
 if(total<rate)return
 // Measure speech energy per 50 ms block so background bed ducks cleanly under narration.
 const block=Math.round(rate*.05)
 const duck=new Float32Array(Math.ceil(total/block))
 for(let b=0;b<duck.length;b++){
  const start=b*block,end=Math.min(total,start+block)
  let sum=0
  for(let i=start;i<end;i++)sum+=Math.abs(pcm.readInt16LE(i*2))
  const avg=sum/Math.max(1,end-start)
  duck[b]=avg>900?.42:1
 }
 // Soft, warm marimba/kalimba pulse bed
 const scale=rejected?[261.63,311.13,349.23,392,466.16,392,349.23,311.13]:[261.63,329.63,392,440,523.25,440,392,329.63]
 const bass=rejected?[130.81,155.56,174.61,146.83]:[130.81,164.81,174.61,196]
 const stepLen=Math.round(rate*.42)
 const add=(idx,val)=>{
  if(idx<0||idx>=total)return
  const cur=pcm.readInt16LE(idx*2)+val
  const soft=cur>29500?29500+Math.tanh((cur-29500)/4000)*3000:cur<-29500?-29500+Math.tanh((cur+29500)/4000)*3000:cur
  pcm.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round(soft))),idx*2)
 }
 let envDuck=1
 for(let i=0;i<total;i++){
  const targetDuck=duck[Math.floor(i/block)]
  envDuck+=.0015*(targetDuck-envDuck)
  const step=Math.floor(i/stepLen),pos=i%stepLen
  const t=pos/rate
  const f=scale[step%scale.length]
  const bf=bass[Math.floor(step/4)%bass.length]
  const env=Math.min(1,t/.012)*Math.exp(-t*5.4)
  const bEnv=step%2===0?Math.min(1,t/.018)*Math.exp(-t*3.2):0
  const fade=Math.min(1,i/(rate*.6),(total-i)/(rate*.7))
  const note=(Math.sin(2*Math.PI*f*t)+.28*Math.sin(4*Math.PI*f*t))*env*540+Math.sin(2*Math.PI*bf*t)*bEnv*420
  add(i,note*envDuck*fade)
 }
 // Subtle transition whoosh on act changes + decision stingers
 let seed=41
 for(let si=0;si<shots.length;si++){
  const s=shots[si],prev=shots[si-1]
  if(prev&&prev.type!==s.type){
   const n=Math.round(rate*.16),at=Math.round(s.start*rate)
   let lp=0
   for(let i=0;i<n;i++){
    seed=(1664525*seed+1013904223)>>>0
    lp=.84*lp+.16*(seed/2147483648-1)
    add(at+i,lp*Math.sin(Math.PI*i/n)*1800)
   }
  }
  if(s.type==='action'&&s.decision){
   const at=Math.round((s.start+.12)*rate)
   if(s.decision==='diterima'){
    for(const [k,freq] of [523.25,659.25,783.99,1046.5].entries()){
     const off=at+Math.round(k*.085*rate),n=Math.round(rate*.48)
     for(let i=0;i<n;i++){
      const t=i/rate
      const v=(Math.sin(2*Math.PI*freq*t)+.22*Math.sin(4*Math.PI*freq*t))*Math.min(1,t/.008)*Math.exp(-t*6.5)
      add(off+i,v*2100)
     }
    }
   }else{
    const n=Math.round(rate*.55)
    for(let i=0;i<n;i++){
     const t=i/rate,freq=360-150*(i/n)
     const v=Math.sin(2*Math.PI*freq*t)*Math.min(1,t/.01)*Math.exp(-t*4.5)
     add(at+i,v*1900)
    }
   }
  }
 }
 // Click-free 15 ms edges
 const edge=Math.min(Math.round(rate*.015),Math.floor(total/4))
 for(let i=0;i<edge;i++){
  const k=i/edge
  pcm.writeInt16LE(Math.round(pcm.readInt16LE(i*2)*k),i*2)
  const endIdx=(total-1-i)*2
  pcm.writeInt16LE(Math.round(pcm.readInt16LE(endIdx)*k),endIdx)
 }
}
