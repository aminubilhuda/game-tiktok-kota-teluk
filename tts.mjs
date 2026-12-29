import {andika} from './andika.mjs'
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync,readdirSync,statSync,unlinkSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

export const geminiVoices=['Puck','Achird','Kore','Aoede']
export const providers=['andika','auto','eleven','gemini','azure','local','off']
export const sample='Wah, tukang bakso! Diterima! Tapi saya dapat gratis seumur hidup, ya?'
const labels={eleven:'ElevenLabs Flash v2.5',gemini:'Gemini',azure:'Azure Ardi'}
const regionOK=s=>/^[a-z][a-z0-9]{2,35}$/.test(s)
const voiceOK=s=>/^[\w-]{8,80}$/.test(s)
const keyOK=s=>/^[\x21-\x7e]{12,256}$/.test(s)
const ttl=30*86400000
const escapeXML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function validAudio(b,type){
 if(!Buffer.isBuffer(b)||b.length<200||b.length>3000000)return false
 return type==='audio/wav'?b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WAVE':
 b.toString('ascii',0,3)==='ID3'||(b[0]===255&&(b[1]&224)===224)
}
export function createTTS({speaker,request=fetch,env=process.env,dir=fileURLToPath(new URL('./.tts-cache',import.meta.url))}){
 const config={elevenKey:env.ELEVENLABS_API_KEY||'',id:env.ELEVENLABS_VOICE_ID||'',
  azureKey:env.AZURE_SPEECH_KEY||'',region:env.AZURE_SPEECH_REGION||''}
 const files=new Map(),inflight=new Map(),until={eleven:0,azure:0}
 let hits=0,canWrite=true
 function prune(){
  for(const [file,time] of files){
   if(files.size<=128&&time>Date.now()-ttl)break
   files.delete(file)
   try{unlinkSync(join(dir,file))}catch{}
  }
 }
 try{
  mkdirSync(dir,{recursive:true})
  const inventory=readdirSync(dir).filter(f=>/^[a-f0-9]{64}\.(wav|mp3)$/.test(f))
   .map(f=>[f,statSync(join(dir,f)).mtimeMs]).sort((a,b)=>a[1]-b[1])
  for(const [f,time] of inventory)files.set(f,time)
  prune()
 }catch{canWrite=false}
 function configure(provider,key,detail){
  if(typeof key!=='string'||typeof detail!=='string')return false
  key=key.trim();detail=detail.trim()
  if(provider==='eleven'&&voiceOK(detail)&&keyOK(key||config.elevenKey)){
   config.id=detail;config.elevenKey=key||config.elevenKey
  }else if(provider==='azure'&&regionOK(detail)&&keyOK(key||config.azureKey)){
   config.region=detail;config.azureKey=key||config.azureKey
  }else return false
  until[provider]=0
  return true
 }
 function status(){
  return {eleven:keyOK(config.elevenKey)&&voiceOK(config.id),azure:keyOK(config.azureKey)&&regionOK(config.region),
   gemini:speaker.status().ready>0,count:files.size,hits,canWrite}
 }
 async function cloud(provider,line,voice,signal){
  if(provider==='gemini')return speaker.speak(line,voice,signal)
  const eleven=provider==='eleven'
  const url=eleven?'https://api.elevenlabs.io/v1/text-to-speech/'+config.id+'?output_format=mp3_44100_128':
   'https://'+config.region+'.tts.speech.microsoft.com/cognitiveservices/v1'
  const headers=eleven?{'Content-Type':'application/json','xi-api-key':config.elevenKey}:
   {'Content-Type':'application/ssml+xml','Ocp-Apim-Subscription-Key':config.azureKey,
    'X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'KotaTeluk'}
  const body=eleven?JSON.stringify({text:line,model_id:'eleven_flash_v2_5',language_code:'id',
    voice_settings:{stability:.43,similarity_boost:.78,speed:1.04}}):
   '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="id-ID"><voice name="id-ID-ArdiNeural"><prosody rate="+4%">'+escapeXML(line)+'</prosody></voice></speak>'
  const r=await request(url,{method:'POST',headers,body,signal,redirect:'error'})
  if(!r.ok){
   if([401,403,429].includes(r.status))until[provider]=Date.now()+Math.max(60,Number(r.headers.get('retry-after'))||0)*1000
   await r.body?.cancel()
   return {reason:'HTTP '+r.status}
  }
  return {audio:Buffer.from(await r.arrayBuffer())}
 }
 async function speak(line,voice,mode,signal,ms=10000,cacheOnly=false,emotion='santai'){
  if(mode==='andika')return andika(line,emotion,signal)
  if(mode==='off'||!providers.includes(mode)||!geminiVoices.includes(voice))return {reason:'Suara nonaktif'}
  const specs={eleven:'eleven_flash_v2_5/'+config.id,gemini:(env.GEMINI_TTS_MODEL||'gemini-3.8-flash-tts')+'/'+voice,azure:'id-ID-ArdiNeural'}
  const order=mode==='auto'||mode==='local'?Object.keys(specs):[mode]
  const queue=order.map(id=>{
   const hash=createHash('sha256').update(JSON.stringify(['v1',specs[id],line])).digest('hex')
   return {id,file:hash+(id==='gemini'?'.wav':'.mp3'),mime:id==='gemini'?'audio/wav':'audio/mpeg',
    label:labels[id]+(id==='gemini'?' '+voice:'')}
  })
  prune()
  for(const {file,label,mime} of queue){
   if(!files.has(file))continue
   try{
    const audio=readFileSync(join(dir,file))
    if(validAudio(audio,mime)){hits++;return {audio,mime,source:'Cache • '+label}}
   }catch{}
   files.delete(file)
  }
  if(mode==='local'||cacheOnly)return {reason:'Belum tersimpan'}
  const deadline=Date.now()+ms,available=status()
  const ready=queue.filter(x=>available[x.id]&&!(until[x.id]>Date.now()))
  let reason=available[mode]?'Layanan sedang jeda':'Belum ada layanan siap'
  for(const [i,{id,file,mime,label}] of ready.entries()){
   const left=deadline-Date.now()
   if(signal.aborted||left<100)break
   const budget=Math.max(100,Math.floor(left/(1+.72*(ready.length-i-1))))
   const part=AbortSignal.any([signal,AbortSignal.timeout(budget)])
   try{
    if(!inflight.has(file)){
     const pending=cloud(id,line,voice,part).then(result=>{
      if(!validAudio(result.audio,mime))return {reason:result.reason||'Format audio tidak sesuai'}
      if(canWrite)try{
       writeFileSync(join(dir,file),result.audio,{mode:0o600})
       files.set(file,Date.now());prune()
      }catch{canWrite=false}
      return {audio:result.audio,mime,source:label}
     }).finally(()=>inflight.delete(file))
     inflight.set(file,pending)
    }
    const result=await inflight.get(file)
    if(result.audio)return result
    reason=label+' • '+result.reason
   }catch{reason=label+(part.aborted?' • Waktu habis':' • Koneksi gagal')}
  }
  return {reason}
 }
 return {configure,status,speak}
}
