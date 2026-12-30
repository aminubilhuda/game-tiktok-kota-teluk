import {promptFor,readDecision} from './conversation.mjs'
const model=process.env.GEMINI_MODEL||'gemini-3.1-flash-lite'
function cooldown(response,body){
 const retry=response.headers.get('retry-after')
 const sec=Number(retry)||Number(body?.error?.details?.find(x=>x.retryDelay)?.retryDelay?.replace(/s$/,''))||0
 const daily=/perday|per.day|daily/i.test(JSON.stringify(body))
 return Math.max(60000,sec*1000,Date.parse(retry)-Date.now()||0,daily?3600000:0)
}
export function validCredential(group,key){
 return typeof group==='string'&&typeof key==='string'&&/^[\w-]{1,48}$/.test(group)&&/^[-_a-zA-Z0-9.]{16,256}$/.test(key)
}
export function createMayor(request=fetch){
 const projects=new Map(),known=new Set()
 let active=0
 function add(group,key){
  group=String(group||'').trim()
  key=String(key||'').trim()
  if(!validCredential(group,key)||known.has(key))return false
  if(!projects.has(group))projects.set(group,{keys:[],until:0})
  known.add(key)
  projects.get(group).keys.push({key,until:0})
  return true
 }
 function updateKey(group,old,key){
  const project=projects.get(group)
  const slot=project?.keys.find(k=>k.key===old)
  if(!slot)return
  known.delete(old)
  if(key){
   known.add(key)
   slot.key=key
   slot.until=0
  }else{
   project.keys.splice(project.keys.indexOf(slot),1)
   if(!project.keys.length)projects.delete(group)
  }
 }
 function status(){
  let ready=0
  for(const p of projects.values())if(p.until<=Date.now()&&p.keys.some(k=>k.until<=Date.now()))ready++
  return {ready,projects:projects.size,keys:known.size}
 }
 async function reply(job,signal,voice,story=false){
  const path=voice?'interactions':'models/'+encodeURIComponent(model)+':generateContent'
  const body=voice?{
   model:process.env.GEMINI_TTS_MODEL||'gemini-3.8-flash-tts',
   input:[{type:'user_input',content:[{type:'text',text:job,annotations:[{type:'speech_metadata',
    style:'Bahasa Indonesia sehari-hari. Perankan wali kota pria sekitar 40 tahun, sok berwibawa tetapi hangat dan kocak. Artikulasi jelas, sedikit heran, tempo lincah dengan jeda pendek sebelum bagian lucu. Bacakan hanya naskah.'}]}]}],
   response_format:{type:'audio'},generation_config:{speech_config:[{voice}]}
  }:story?{contents:[{parts:[{text:job}]}],generationConfig:{responseMimeType:'application/json',temperature:.3}}:promptFor(job)
  const pool=[...projects.values()]
  let reason=pool.length?'Menunggu kuota atau key aktif':'Belum ada key'
  for(let i=0;i<pool.length;i++){
   const n=(active+i)%pool.length,project=pool[n]
   if(project.until>Date.now())continue
   for(const slot of project.keys){
    if(slot.until>Date.now())continue
    if(signal.aborted)return {reason:'Waktu habis'}
    try{
     const r=await request('https://generativelanguage.googleapis.com/v1beta/'+path,{
      method:'POST',signal,redirect:'error',
      headers:{'Content-Type':'application/json','x-goog-api-key':slot.key},
      body:JSON.stringify(body)
     })
     const data=await r.json().catch(()=>null)
     if(r.status===429){
      project.until=Date.now()+cooldown(r,data)
      reason='Kuota terbatas';break
     }
     if([401,403].includes(r.status)||data?.error?.details?.some(d=>d.reason==='API_KEY_INVALID')){
      slot.until=Date.now()+600000
      reason='Key atau akses ditolak';continue
     }
     if(r.status>=500){project.until=Date.now()+30000;reason='Layanan sibuk';break}
     if(!r.ok)return {reason:'Gemini HTTP '+r.status}
     if(voice){
      const part=data?.steps?.filter(s=>s.type==='model_output').flatMap(s=>s.content).findLast(p=>p.type==='audio')
      if(!part?.data||part.data.length>3000000)return {reason:'Audio tidak tersedia'}
      const audio=Buffer.from(part.data,'base64')
      if(audio.toString('ascii',0,4)!=='RIFF')return {reason:'Format audio tidak dikenal'}
      active=n
      return {audio}
     }
     const c=data?.candidates?.[0]
     const line=c?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').replace(/\s+/g,' ').trim()
     if(story&&c?.finishReason==='STOP')return JSON.parse(line)
     const verdict=!story&&c?.finishReason==='STOP'&&readDecision(line,job)
     if(!verdict)return {reason:'Jawaban disaring'}
     active=n
     return {...verdict,source:'Gemini • proyek '+(n+1)}
    }catch{return {reason:signal.aborted?'Waktu habis':'Koneksi gagal'}}
   }
  }
  return {reason}
 }
 return {add,updateKey,status,reply,direct:(prompt,signal)=>reply(prompt,signal,null,true),speak:(line,voice,signal)=>reply(line,signal,voice)}
}
