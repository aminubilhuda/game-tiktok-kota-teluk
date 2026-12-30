import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {archive,choose,ending} from './story.mjs'
import {createMayor} from './mayor.mjs'
import {setTimeout as delay} from 'node:timers/promises'

const dir=join(tmpdir(),randomUUID())
const log=archive(join(dir,'unit'))
const hero={name:'Laras',id:42,line:'Coba lagi!',effect:'rocket',photo:'secret-url'}
log.save(hero,'id:123','pilot',{demo:true})
log.save(hero,'test:123','pilot',{})
log.save({...hero,test:true},'id:123','pilot',{})
assert.deepEqual(log.sessions(),[])
log.save(hero,'id:123','pilot',{})
log.save({...hero,id:75},'id:456','guru',{})
log.save({...hero,id:98,effect:null,crowned:true},'id:123','pilot',{})
const saved=log.read(log.sessions()[0])
assert.equal(saved.length,3)
assert(!JSON.stringify(saved).includes('secret-url'))
assert(!JSON.stringify(saved).includes('id:123'))
assert.deepEqual(choose(saved,0,2).map(p=>p.id),[42,42])
assert.deepEqual(choose(saved,0,2,0).map(p=>p.actor),[1,1])
assert.deepEqual(choose(saved,0,2,1).map(p=>p.comment),['guru'])
assert.throws(()=>choose(saved,1,2,1))
assert.match(ending(saved[2]),/diterima/)
assert.throws(()=>log.read('../.env'))
log.reset()
log.save(hero,'id:123','pilot',{})
assert.equal(log.sessions().length,2)
const ai=createMayor(async()=>Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:'{"title":"Coba lagi","indices":[0,2]}' }]}}]}))
ai.add('A','a'.repeat(24))
assert.deepEqual((await ai.direct('test',AbortSignal.timeout(1000))).indices,[0,2])

const fixture=`globalThis.WebSocket=class{
 constructor(){setTimeout(()=>{
  const data={userId:'98765432',nickname:'Laras',comment:'aku mau jadi pilot'}
  for(const event of ['chat','gift'])this.onmessage({data:JSON.stringify({event,data:{...data,giftName:'Rose'}})})
 },50)}
}`
const proc=spawn(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(fixture),'server.mjs','--live'],{
 windowsHide:true,env:{...process.env,PORT:'0',LOCALAPPDATA:dir,TTS_PROVIDER:'off',GEMINI_KEYS_A:'',GEMINI_KEYS_B:'',GEMINI_KEYS_C:'',STORY_RECORD:'1'}
})
try{
 const [line]=await once(proc.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().replace('localtest.me','127.0.0.1')
 async function post(path,data={}){
  const r=await fetch(origin+'/story/'+path,{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(data)})
  assert.equal(r.status,200)
  return r.json()
 }
 let session
 for(let i=0;i<36&&!session;i++){
  await delay(500)
  session=(await post('list')).sessions[0]
 }
 assert(session)
 const cast=await post('cast',{session})
 assert.equal(cast[0].name,'Laras')
 assert.equal(cast[0].comments[0].text,'aku mau jadi pilot')
 const replay=archive(join(dir,'KotaTeluk','Cerita')).read(session)
 assert.equal(replay[0].comment,'aku mau jadi pilot')
 assert(replay[0].line&&replay[0].crowned)
 if(process.env.TEST_FILM==='1'){
  const plan=await post('prepare',{session,actor:1,anchor:0,limit:1})
  assert.equal(plan.site.id,'bandara')
  assert.equal(plan.shots.find(s=>s.type==='guest').site.id,'bandara')
  assert.equal(plan.shots.find(s=>s.type==='guest').text,replay[0].comment)
  assert.equal(plan.shots.find(s=>s.type==='mayor').text,replay[0].line)
  const guard=await post('prepare',{session:'demo-guard',limit:1,provider:'local'})
  assert(guard.demo)
  assert.equal(guard.plot,'guard')
  assert.deepEqual(guard.shots.map(s=>s.beat||s.type),['snatch','pursuit','intercept','arrest','return','arrive','guest','mayor','action','duty'])
  assert.equal(guard.shots.find(s=>s.type==='guest').text,log.read('demo-guard')[0].comment)
  const bakso=await post('prepare',{session:'demo-bakso',plot:'auto',provider:'local'})
  assert.equal(bakso.plot,'free')
  assert.equal(bakso.shots.filter(s=>s.motion).length,5)
  assert.equal(bakso.shots.find(s=>s.type==='guest').text,log.read('demo-bakso')[0].comment)
  assert(bakso.demo)
  const retry=await post('prepare',{session:'demo',plot:'auto',provider:'local',limit:2})
  assert.deepEqual(retry.shots.filter(s=>s.type==='action').map(s=>s.decision),['ditolak','diterima'])
  const split=retry.shots.findIndex(s=>s.type==='action')
  assert(retry.shots.slice(0,split).some(s=>s.beat==='noParcel'))
  assert(retry.shots.slice(split).some(s=>s.beat==='deliver'))
  assert.match(retry.shots.at(-1).text,/diterima sebagai pilot/)
 }
 console.log('Story archive, exclusion, cast, Gemini mock and LIVE simulation OK')
}finally{proc.kill()}
