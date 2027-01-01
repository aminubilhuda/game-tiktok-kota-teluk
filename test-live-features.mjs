import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import * as THREE from 'three'
import {s,handle,tick,reset,startPoll,finishPoll,startParty,setSpotlight,triggerAutoMc} from './server.mjs'
import {promptFor,readDecision} from './conversation.mjs'

// 1. Live Polling: 1/2/A/B voting without clogging queue, 1 vote per account, auto-apply winner
reset(false)
const poll=startPoll({preset:'sky',duration:30})
assert(poll&&poll.active)
assert.equal(handle('chat',{uniqueId:'V1',comment:'1'}),'V1 memilih 🌅 Senja Emas')
assert.equal(handle('chat',{uniqueId:'V2',comment:'2'}),'V2 memilih 🌙 Malam Berbintang')
assert.equal(handle('chat',{uniqueId:'V3',comment:'b'}),'V3 memilih 🌙 Malam Berbintang')
// Duplicate vote is ignored; switching vote adjusts tallies cleanly
assert.match(handle('chat',{uniqueId:'V2',comment:'2'}),/sudah memilih/)
assert.deepEqual(s.poll.votes,[1,2])
// Queue must stay completely untouched by poll votes!
assert.equal(s.queue.length,0)
// V1 switches from 1 -> 2
handle('chat',{uniqueId:'V1',comment:'2'})
assert.deepEqual(s.poll.votes,[0,3])
// Auto-finish on tick when endsAt passes
s.poll.endsAt=Date.now()-1
tick()
assert.equal(s.poll.active,false)
assert.equal(s.poll.winner,1)
assert.equal(s.sky,'twilight')
assert(s.fireworks&&/Malam Berbintang/.test(s.fireworks.reason))

// 2. Lowongan Prioritas: guaranteed acceptance + +2 count
reset(false)
setSpotlight('polisi',false)
assert.equal(s.spotlightJob,'polisi')
handle('chat',{uniqueId:'Budi',comment:'aku mau jadi polisi'})
assert.equal(s.queue.length,1)
assert.equal(s.queue[0].spotlight,true)
assert.equal(s.queue[0].effect,null)
s.start-=30000
tick()
assert.equal(s.count,2)
assert.equal(s.jobCounts.polisi,1)

// 3. Pesta Warga Anti-Tolak: all applicants accepted
reset(false)
startParty(30)
assert(s.partyUntil>Date.now())
handle('chat',{uniqueId:'Siti',comment:'aku mau jadi koki'})
assert.equal(s.queue[0].party,true)
assert.equal(s.queue[0].effect,null)

// 4. Mega Sultan Gift (>=100 coins) & Top Giffter leaderboard
reset(false)
handle('gift',{uniqueId:'SultanA',giftName:'Singa',diamondCount:150,repeatCount:1})
handle('gift',{uniqueId:'MawarB',giftName:'Rose',diamondCount:1,repeatCount:5})
assert.equal(s.topGifters.length,2)
assert.equal(s.topGifters[0].name,'SultanA')
assert.equal(s.topGifters[0].coins,150)
assert.equal(s.topGifters[1].coins,5)
assert(s.partyUntil>Date.now())
assert(s.fireworks&&/SULTAN SultanA/i.test(s.fireworks.reason))

// 5. New rejection effects (tornado, balloon, trapdoor), 3D level landmarks, Auto-MC & AI session context
for(const eff of ['tornado','balloon','trapdoor']){
 assert(existsSync('sfx/'+eff+'.mp3'),'Missing sfx/'+eff+'.mp3')
 const parsed=readDecision(JSON.stringify({job:'pelukis',outcome:eff,emotion:'kaget',line:'Aduh melayang lagi!'}),{application:true})
 assert.equal(parsed.effect,eff)
}
const ctxPrompt=promptFor({comment:'aku mau jadi koki',job:'koki',application:true,context:{level:3,weather:'rain',sky:'twilight',spotlightJob:'polisi'}})
assert.match(ctxPrompt.systemInstruction.parts[0].text,/Level 3.*sedang hujan.*suasana malam.*polisi/)

reset(false)
s.weather='rain'
const mc=triggerAutoMc()
assert(mc&&/hujan|bakso/i.test(mc.text))
assert.equal(s.idlePrompt.text,mc.text)

// Verify 3D City Level landmarks (Lv.1 -> Lv.5) + 3 new rejections + crowd cheer/shock render within budgets
const sceneSrc=readFileSync('scene.js','utf8')
const overlaySrc=readFileSync('overlay.js','utf8')
const motionSlice=overlaySrc.slice(overlaySrc.indexOf('function clampName'),overlaySrc.indexOf('let s,delta'))
new Function('T','assert',`
 const g=new Proxy({},{get:()=>()=>{}})
 ${motionSlice}
 const renderer={render(world){world.updateMatrixWorld();world.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))}}
 ${sceneSrc.slice(sceneSrc.indexOf('const world='))}
 const q=[{name:'A',id:1,job:'polisi'},{name:'B',id:2,job:'dokter'},{name:'C',id:3,job:'pilot'}]
 animate({queue:q,mayor:'Bu Sari',cityLevel:1},10,4,null,10000)
 const streetLv1=street.count
 animate({queue:q,mayor:'Bu Sari',cityLevel:5},10,8.2,{kind:'parade',time:9500},10000)
 assert(street.count>streetLv1,'Expected Lv.5 landmarks to add 3D street blocks')
 assert(street.count<=street.instanceMatrix.count)
 for(const eff of ['tornado','balloon','trapdoor']){
  const st={queue:[{name:'A',id:1,job:'polisi',effect:eff},q[1],q[2]],mayor:'Bu Sari',cityLevel:5}
  for(const age of [8.25,8.7,9.4]){
   animate(st,12,age,null,12000)
   assert(crowd.count<=crowd.instanceMatrix.count)
   assert(crowd.instanceMatrix.array.every(Number.isFinite))
  }
 }
`)(THREE,assert)

// 6. HTTP /control + /hp/action + new SFX mp3 endpoints end-to-end verification
const child=spawn(process.execPath,['server.mjs','--live'],{windowsHide:true,env:{...process.env,
 LOCALAPPDATA:join(tmpdir(),randomUUID()),PORT:'0',HOST_PORT:'0',TIKFINITY_URL:'ws://127.0.0.1:1/',TTS_PROVIDER:'off'}})
try{
 const [line]=await once(child.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().replace('localtest.me','127.0.0.1')
 const send=(data,expected=200)=>fetch(origin+'/control',{
  method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(data)
 }).then(r=>{assert.equal(r.status,expected);return r.text()})
 async function snap(){
  const r=await fetch(origin+'/events')
  let buf=''
  for await(const chunk of r.body.pipeThrough(new TextDecoderStream())){
   buf+=chunk
   if(buf.includes('\n\n'))return JSON.parse(buf.split('\n')[0].slice(6))
  }
 }
 // Start weather poll, vote via simulator chat, then end poll
 await send({action:'poll',preset:'weather',duration:40})
 const voteReply=await send({action:'testEvent',event:'chat',uniqueId:'Ayu',comment:'2'})
 assert.match(voteReply,/Hujan Sejuk/)
 await send({action:'poll',op:'end'})
 let st=await snap()
 assert.equal(st.weather,'rain')

 // Custom poll validation
 await send({action:'poll',question:'',options:['A','B']},400)
 await send({action:'poll',question:'Makan apa?',options:['Bakso','Cilok'],duration:30})
 st=await snap()
 assert.equal(st.poll.question,'Makan apa?')
 await send({action:'poll',op:'end'})

 // Spotlight, Party, Host Reply, Soundboard, BGM, CleanHUD, Auto-MC & new SFX mp3 serving
 await send({action:'spotlight',job:'dokter',auto:true})
 await send({action:'party',seconds:25})
 await send({action:'hostReply',text:'Ayo tap-tap layar!'})
 await send({action:'hostReply',text:''},400)
 await send({action:'spotlight',job:'bukan_profesi'},400)
 await send({action:'soundboard',kind:'cheer'})
 await send({action:'soundboard',kind:'applause'})
 await send({action:'soundboard',kind:'invalid_sfx'},400)
 await send({action:'atmosphere',bgm:true,cleanHud:true,autoMc:false})
 await send({action:'autoMcNow'})
 for(const eff of ['cheer','tornado','balloon','trapdoor']){
  const r=await fetch(origin+'/sfx/'+eff+'.mp3')
  assert.equal(r.status,200)
 }
 st=await snap()
 assert.equal(st.spotlightJob,'dokter')
 assert.equal(st.spotlightAuto,true)
 assert(st.partyUntil>Date.now())
 assert.equal(st.hostReply.text,'Ayo tap-tap layar!')
 assert.equal(st.soundCue.kind,'applause')
 assert.equal(st.bgm,true)
 assert.equal(st.cleanHud,true)
 assert.equal(st.autoMc,false)
 assert(st.idlePrompt&&st.idlePrompt.text.length>5)

 // HP Remote new LIVE event actions + soundboard + cleanHud
 const {code}=JSON.parse(await send({action:'hpStart',ip:'127.0.0.1'}))
 const hp=(path,body,token='')=>fetch(origin+path,{
  method:'POST',headers:{origin,'Content-Type':'application/json',Authorization:token?'Bearer '+token:''},body:JSON.stringify(body)
 }).then(async r=>{assert.equal(r.status,200,path);return r.json()})
 const {token}=await hp('/hp/pair',{code})
 await hp('/hp/action',{kind:'party'},token)
 await hp('/hp/action',{kind:'spotlight'},token)
 await hp('/hp/action',{kind:'quickPoll',text:'sky'},token)
 await hp('/hp/action',{kind:'sound',text:'horn'},token)
 await hp('/hp/action',{kind:'cleanHud'},token)
 const hpState=await hp('/hp/state',{},token)
 assert.equal(hpState.partyActive,true)
 assert.equal(hpState.pollActive,true)
 assert.equal(hpState.cleanHud,false)
 assert(hpState.spotlightJob)
 await send({action:'hpStop'})
}finally{child.kill()}

console.log('LIVE Polling, Spotlight +2, Party mode, Mega Sultan, Host Banner and HP Live Events OK')
