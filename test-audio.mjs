import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
let stream,scheduled
const played=[]
class Audio{
 constructor(url){this.url=url}
 async play(){played.push(this.url)}
 pause(){}
}
runInNewContext(readFileSync('speech.js','utf8'),makeContext())
function makeContext(){
 const window={};window.top=window
 return {window,Audio,document:{addEventListener(){}},location:{pathname:'/game'},
 EventSource:class {constructor(){stream=this}},
 setTimeout:(fn,ms)=>scheduled={fn,ms},clearTimeout:()=>{scheduled=null}}
}
let start=123456
for(const effect of ['ghost','kick','zap','ufo','rocket',null]){
 start+=11000
 const state={voice:'off',start,now:start+160,queue:[{effect}],sfxVolume:75}
 const send=()=>stream.onmessage({data:JSON.stringify(state)})
 send()
 if(effect){
  assert.equal(scheduled.ms,8000)
  const current=scheduled
  send();assert.equal(current,scheduled)
  scheduled.fn()
  assert.equal(played.at(-1),'/sfx/'+effect+'.mp3')
 }else assert(!scheduled)
}
assert.equal(played.length,5)
console.log('SFX OK')

const turn={voice:'Puck',mode:'andika',start:400000,queue:[{commentClip:11,readAt:650,delay:2100,clip:12,effect:'zap'}]}
const playAt=age=>stream.onmessage({data:JSON.stringify({...turn,now:turn.start+age})})
Audio.prototype.play=async function(){played.push(this.src||this.url)}
playAt(100)
playAt(700)
playAt(1100)
playAt(3000)
assert.equal(played.at(-1),'/clip/11')
assert.equal(scheduled.ms,10160)
playAt(4800)
playAt(5300)
assert.deepEqual(played.slice(5),['/clip/11','/clip/12'])
console.log('Comment before reply, delayed SFX OK')
stream.onmessage({data:JSON.stringify({voice:'off',start:500000,now:500160,queue:[{chat:true,ride:'ufo'}]})})
assert.equal(scheduled.ms,8000)
scheduled.fn()
assert.equal(played.at(-1),'/sfx/ufo.mp3')

const timers=new Set()
runInNewContext(readFileSync('speech.js','utf8'),{
 ...makeContext(),
 setTimeout(fn,ms){const timer={fn,ms};timers.add(timer);return timer},
 clearTimeout(timer){timers.delete(timer)}
})
const sendCard=(effect,delay=0,sfxVolume=75,chat=false)=>stream.onmessage({data:JSON.stringify({
 start,now:start+150,voice:'off',sfxVolume,queue:[{chat,effect,delay}]
})})
for(const effect of [null,'ghost']){
 start+=15000
 sendCard(effect)
 sendCard(effect,1200)
 sendCard(effect,1200)
 const ordered=[...timers].sort((a,b)=>a.ms-b.ms)
 assert.deepEqual(ordered.map(t=>t.ms),effect?[8700,9210]:[8700])
 ordered[0].fn()
 assert.equal(played.at(-1),'/sfx/stamp.mp3')
}
const count=played.length
start+=15000
sendCard(null)
sendCard(null,0,0)
for(const t of timers)t.fn()
assert.equal(played.length,count)
start+=15000
sendCard(null,0,75,true)
assert.equal(timers.size,0)
sendCard('zap')
stream.onerror()
assert.equal(timers.size,0)
console.log('Stamp impact, delayed cards, mute, chat and cancellation OK')
const follow={time:700000,end:705000,clip:99}
const atFollow=age=>stream.onmessage({data:JSON.stringify({follow,queue:[],start:follow.end,now:follow.time+age,voice:'Puck'})})
atFollow(100)
atFollow(800)
atFollow(1300)
assert.deepEqual(played.slice(count),['/clip/99'])
