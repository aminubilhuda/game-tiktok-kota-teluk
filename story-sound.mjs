// Mix short, non-musical foley directly into the 24 kHz mono narration.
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
