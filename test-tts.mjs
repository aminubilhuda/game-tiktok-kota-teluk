import {strict as assert} from 'node:assert'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {createTTS,sample} from './tts.mjs'
const root=mkdtempSync(join(tmpdir(),'kota-tts-'))
const mp3=readFileSync('sfx/ghost.mp3'),wav=readFileSync('sfx/zap.wav')
const signal=AbortSignal.timeout(12000)
const env={ELEVENLABS_API_KEY:'example-eleven-key',ELEVENLABS_VOICE_ID:'voice1234567',
 AZURE_SPEECH_KEY:'example-azure-key',AZURE_SPEECH_REGION:'southeastasia'}
let calls=[],failEleven=false,failGemini=false,slow=false
const speaker={status:()=>({ready:1}),async speak(line,voice){
 calls.push('gemini')
 return failGemini?{reason:'quota'}:{audio:wav}
}}
async function request(url,opts){
 if(url.startsWith('https://api.elevenlabs.io/')){
  calls.push('eleven')
  assert.equal(opts.headers['xi-api-key'],env.ELEVENLABS_API_KEY)
  assert.equal(JSON.parse(opts.body).model_id,'eleven_flash_v2_5')
  assert.equal(JSON.parse(opts.body).language_code,'id')
  if(slow)return new Promise((_,reject)=>opts.signal.addEventListener('abort',()=>reject(new Error('slow'))))
  if(failEleven)return new Response('',{status:429})
 }else{
  calls.push('azure')
  assert(url.startsWith('https://southeastasia.tts.speech.microsoft.com/'))
  assert.equal(opts.headers['Ocp-Apim-Subscription-Key'],env.AZURE_SPEECH_KEY)
  assert(opts.body.includes('id-ID-ArdiNeural'))
  assert(opts.body.includes('&amp;'))
 }
 return new Response(mp3)
}
const build=(path,config=env)=>createTTS({dir:join(root,path),request,speaker,env:config})
const ask=(svc,msg=sample,provider='auto',voice='Puck')=>svc.speak(msg,voice,provider,signal,750)
try{
 const svc=build('normal')
 assert(!JSON.stringify(svc.status()).includes('example-'))
 assert.equal(svc.configure('azure','example-azure-key','malicious.example.com'),false)
 const results=await Promise.all([ask(svc),ask(svc)])
 assert(results.every(item=>item.mime==='audio/mpeg'))
 assert.deepEqual(calls,['eleven'])
 assert.match((await ask(build('normal'))).source,/Cache/)
 assert.match((await ask(svc,sample,'local')).source,/Cache/)
 assert.equal((await ask(svc,sample,'off')).audio,undefined)
 assert.equal((await ask(svc,sample,'gemini')).mime,'audio/wav')
 assert.equal((await ask(svc,sample,'gemini','Achird')).mime,'audio/wav')
 assert.deepEqual(calls,['eleven','gemini','gemini'])
 calls=[];failEleven=true
 assert.equal((await ask(svc,'Halo kota')).mime,'audio/wav')
 assert.deepEqual(calls,['eleven','gemini'])
 calls=[];failGemini=true
 assert.match((await ask(build('other'),'Batu & pasir')).source,/Ardi/)
 assert.deepEqual(calls,['eleven','gemini','azure'])
 calls=[];slow=true;failGemini=false
 const keep=setTimeout(()=>{},1000)
 assert.match((await ask(build('slow'))).source,/Gemini/)
 clearTimeout(keep)
 assert.deepEqual(calls,['eleven','gemini'])
 const empty=createTTS({dir:join(root,'empty'),request,speaker:{status:()=>({ready:0})},env:{}})
 assert.equal((await ask(empty)).audio,undefined)
 assert.equal(empty.configure('eleven',env.ELEVENLABS_API_KEY,env.ELEVENLABS_VOICE_ID),true)
 assert.equal(empty.configure('azure',env.AZURE_SPEECH_KEY,'southeastasia'),true)
 assert(empty.status().azure&&empty.status().eleven)
 console.log('TTS routing, timeout, cache, isolation and configuration OK')
}finally{rmSync(root,{recursive:true})}
