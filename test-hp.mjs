import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {randomUUID} from 'node:crypto'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {strict as assert} from 'node:assert'
import {request} from 'node:https'
import {readFile} from 'node:fs/promises'

const dir=join(tmpdir(),randomUUID())
const proc=spawn(process.execPath,['server.mjs','--live'],{windowsHide:true,env:{...process.env,
 LOCALAPPDATA:dir,PORT:'0',HOST_PORT:'0',HOST_CERT:'',HOST_KEY:'',TTS_PROVIDER:'off',TIKFINITY_URL:'ws://127.0.0.1:1/'}})
try{
 const [line]=await once(proc.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().replace('localtest.me','127.0.0.1')
 let token=''
 async function post(path,data={},expected=200,from=origin){
  const binary=Buffer.isBuffer(data)
  const r=await fetch(origin+path,{method:'POST',headers:{origin:from,'Content-Type':binary?'application/octet-stream':'application/json',Authorization:'Bearer '+token},body:binary?data:JSON.stringify(data)})
  assert.equal(r.status,expected,path)
  const body=await r.text()
  if(body.startsWith('{'))return JSON.parse(body)
 }
 const admin=(action,ip)=>post('/control',{action,ip})
 const start=()=>admin('hpStart','127.0.0.1')
 await post('/hp/state',{},403)
 await post('/control',{action:'hpStart',ip:'0.0.0.0'},400)
 const initial=await start()
 await post('/hp/pair',{code:initial.code},403,'https://example.com')
 for(let n=0;n<5;n++)await post('/hp/pair',{code:'00000000'},401)
 await post('/hp/pair',{code:initial.code},403)
 await admin('hpStop')
 const {code}=await start()
 await post('/hp/state',{},401)
 token=(await post('/hp/pair',{code})).token
 await post('/hp/pair',{code},403)
 await post('/hp/action',{kind:'deleteKey'},400)
 await post('/hp/action',{kind:'reply',text:'a'.repeat(97)},400)
 await post('/control',{action:'testEvent',event:'chat',uniqueId:'Ayu',comment:'Halo Pak!'})
 const state=await post('/hp/state')
 assert.match(state.recent[0].comment,/Halo/)
 assert(!state.ai&&!state.tts&&!state.code)
 await post('/hp/action',{kind:'wave'})
 await post('/hp/action',{kind:'reply',text:'Selamat pagi'})
 const audio=Buffer.alloc(3200,3)
 await post('/hp/voice',audio,409)
 const ac=new AbortController()
 const r=await fetch(origin+'/events?gameAudio',{signal:ac.signal})
 const reader=r.body.pipeThrough(new TextDecoderStream()).getReader()
 let received=''
 async function until(text){
  while(!received.includes(text))received+=(await reader.read()).value
 }
 await until('"Selamat pagi"')
 assert.match(received,/"kind":"wave"/)
 const id=received.match(/event: receiver\ndata: (.+)/)[1]
 await post('/control',{action:'receiver',id})
 await post('/hp/voice',audio)
 await until(audio.toString('base64'))
 ac.abort()
 await admin('hpStop')
 await post('/hp/state',{},403)
 if(process.env.TEST_HP_LAN==='1'){
  const [ip]=(await admin('hpStatus')).addresses
  assert(ip)
  const {url}=await admin('hpStart',ip)
  const ca=await readFile(join(dir,'KotaTeluk','tls',ip+'.crt'))
  for(const [path,status] of [['/hp',200],['/control',403],['/events',403],['/game',403]]){
   const req=request(new URL(path,url),{ca})
   req.end()
   const [res]=await once(req,'response')
   assert.equal(res.statusCode,status)
   res.resume()
  }
  await admin('hpStop')
  console.log('HTTPS verified on LAN')
 }
 console.log('Host pairing, authorization, comments, actions, PCM and revocation OK')
}finally{proc.kill()}
