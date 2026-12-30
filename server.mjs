import {andika,moods,emotionFor} from './andika.mjs'
import {addresses,createRemote} from './remote.mjs'
import http from 'node:http'
import {studio} from './story.mjs'
import {createHash} from 'node:crypto'
import {execFile} from 'node:child_process'
import {cleanComment,infer,fallback,giftGreeting,timeGreeting,chatRide} from './conversation.mjs'
import {createTTS,geminiVoices,providers,sample as sampleLine} from './tts.mjs'
import {readFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const config=fileURLToPath(new URL('.env',import.meta.url))
if(import.meta.main&&existsSync(config))process.loadEnvFile(config)
const {createMayor}=await import('./mayor.mjs')
const mayor=createMayor()
const cinema=import.meta.main?studio(mayor):null
const speaker=createMayor()
const tts=createTTS({speaker})
let mode=providers.includes(process.env.TTS_PROVIDER)?process.env.TTS_PROVIDER:'andika'
let voice=geminiVoices.includes(process.env.GEMINI_VOICE)?process.env.GEMINI_VOICE:'Puck',audioId=0
const clips=new Map()
const pendingSpeech=new WeakMap()
let andikaStatus='Belum dites'
const {openKeys}=await import('./gemini-store.mjs')
let keyStore
const comments=new WeakMap(),reading=new WeakSet()
async function prepareComment(p){
 if(!import.meta.main||mode!=='andika'||reading.has(p))return
 const text=comments.get(p)
 if(!text||!/[\p{L}\p{N}]/u.test(text))return
 reading.add(p)
 const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(6000)])
 const r=await andika(text,'santai',signal)
 if(signal.aborted||!s.queue.includes(p)||!r.audio||mode!=='andika')return
 const age=p===s.queue[0]?Date.now()-s.start:0
 if(age>2200)return
 const rate=r.audio.readUInt32LE(28)
 if(!rate)return
 p.commentClip=++audioId
 clips.set(p.commentClip,r)
 p.readAt=Math.max(650,age+150)
 p.commentMs=Math.ceil(r.audio.length*1000/rate/1.12)
 p.delay=Math.max(0,p.readAt+p.commentMs+530-2650)
}

async function narrate(p){
 const selected=voice,provider=mode
 const token={}
 pendingSpeech.set(p,token)
 clips.delete(p.clip)
 delete p.clip
 if(provider==='off'){p.sound='Senyap';return}
 const ms=p===s.queue[0]?2560+(p.delay||0)-(Date.now()-s.start):8500
 if(ms<1){p.sound='Cadangan browser';return}
 p.sound='Menyiapkan suara'
 const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(ms)])
 const r=await tts.speak(p.line,selected,provider,signal,ms,p.source==='Template demo',p.emotion)
 if(token!==pendingSpeech.get(p))return
 if(provider==='andika'&&!signal.aborted)andikaStatus=r.audio?'Siap':r.reason
 if(!s.queue.includes(p)||signal.aborted||selected!==voice||provider!==mode||p===s.queue[0]&&Date.now()-s.start>2590+(p.delay||0)){
  p.sound='Cadangan browser';return
 }
 if(!r.audio){p.sound='Cadangan • '+r.reason;return}
 if(p.gift&&provider==='andika'&&r.audio.length>44){
  const duration=r.audio.length*1000/r.audio.readUInt32LE(28)
  if(Number.isFinite(duration))p.extra=Math.max(0,Math.ceil(duration/1.2)-5050)
 }
 p.clip=++audioId
 clips.set(p.clip,r)
 p.sound=r.source
}
const jobs={
 dokter:'Dok, tiap lihat tagihan aku deg-degan. Obatnya gajian, ya?',
 pelukis:'Lukisin aku, dong. Kantong matanya boleh dihapus, kan?',
 polisi:'Tolongin aku, dong. Bebeknya nyebrang satu-satu dari tadi!',
 guru:'Ajari aku nabung, ya. Baru gajian kok udah habis?',
 koki:'Kamu masak, aku cicipin. Enak banget kerjaanku, ya?',
 nelayan:'Kalau ikannya segede aku, kamu kuat nariknya nggak?',
 petani:'Tanam cabai, yuk. Aku bagian nyiapin gorengannya!',
 pilot:'Kalau lihat layanganku di atas, titip bawa pulang, ya.',
 penyanyi:'Kamu nyanyi, aku ikut. Kalau fals, bilang aja itu ombak.',
 pemadam:'Bantu aku, dong! Sambalnya pedas banget, mulutku kebakaran!',
 programmer:'Kok aku klik cuti malah lembur? Coba kamu cek, deh.',
 perawat:'Aku boleh minta plester? Tadi kesandung pas mau sok keren.',
 arsitek:'Bikinin balkon, dong. Biar kita bisa lihat senja bareng.',
 'pemain bola':'Kamu jadi penyerang, ya. Aku jadi yang teriak gol!',
 mekanik:'Perahuku bunyinya kayak blender. Kamu bisa cek, nggak?',
 barista:'Kopiku jangan manis, ya. Aku udah manis, kan?',
 pedagang:'Mau jualan apa, nih? Aku boleh jadi pembeli pertama?',
 tentara:'Jagain bekalku, dong. Monyetnya udah ngincer dari tadi!',
 presiden:'Lho, sekarang aku yang harus izin ke kamu, dong?',
 'pengusaha':'Kalau buka cabang, aku boleh titip jualan kerupuk?',
 'tukang bakso':'Kalau lewat, ketuk mangkuk dua kali, ya. Aku pasti keluar!'
}
const aliases={chef:'koki',polwan:'polisi',damkar:'pemadam',montir:'mekanik',artist:'pelukis',developer:'programmer','sepak bola':'pemain bola'}
const names=['Rara','Bagas','Dimas','Ayu','Tio','Eka','Nanda','Bima','Putri','Wulan','Rio','Bayu']
let recent=[]
let s,index,connected=false,last='Belum ada event',seen=new Set()
const liveFollowers=new Set(),demoFollowers=new Set()
const chats=new Map(),messages=new Set(),owners=new WeakMap()
const gifters=new Set()
const pendingFollows=[]
const eventTypes=['chat','gift','follow','like','share']
let followId=0
function viewerKey(d,test=false){
 const id=d.userId||d.user?.userId||d.user?.id
 const handle=String(d.uniqueId||d.user?.uniqueId||'').trim().toLowerCase()
 if(test)return handle?'test:'+handle:null
 if(typeof id==='string'&&id!=='0'||Number.isSafeInteger(id)&&id>0)return 'id:'+id
 return handle?'name:'+handle:null
}
function rejectChat(key,comment,msgId,now){
 const text=comment.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')||comment.replace(/\s/g,'')
 const history=chats.get(key)
 if(msgId&&messages.has(String(msgId))||history&&(now-history.last<15000||now-(history.sent.get(text)??-Infinity)<90000)
    ||s.queue.some(p=>!p.gift&&owners.get(p)===key))return true
 if(s.queue.length>=150)return true
 if(msgId){
  messages.add(String(msgId))
  if(messages.size>5000)messages.delete(messages.values().next().value)
 }
 const sent=history?.sent||new Map()
 for(const [line,time] of sent)if(now-time>=90000)sent.delete(line)
 sent.set(text,now)
 chats.delete(key)
 chats.set(key,{last:now,sent})
 return false
}
async function voiceFollow(f){
 if(!import.meta.main||mode==='off')return
 const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(2300)])
 const r=await andika(f.line,'senang',signal)
 if(s.follow!==f||mode==='off'||!r.audio||signal.aborted)return
 // Leave enough time to say a longer name before the next comment starts.
 const bytesPerSecond=r.audio.length>44?r.audio.readUInt32LE(28):0
 if(bytesPerSecond){
  const duration=Math.ceil(r.audio.length*1000/bytesPerSecond)
  f.end=Math.max(f.end,Math.min(f.time+7500,Date.now()+700+duration))
  s.start=Math.max(s.start,f.end)
 }
 f.clip=++audioId
 clips.set(f.clip,r)
}
function flushFollow(now,between=false){
 if(s.follow||!pendingFollows.length||s.queue.length&&!between)return
 const {name,count,id,owner}=pendingFollows.shift()
 const spoken=cleanComment(name.replace(/^TES • /,'').replace(/[^\p{L}\p{M} ]/gu,' ')).trim()||'Kak'
 const line='Terima kasih sudah follow, '+spoken+(count>1?' dan teman-teman!':'!')
 s.follow={name,count,id,line,time:now,end:now+5000}
 owners.set(s.follow,owner)
 if(gifters.has(owner))s.follow.crowned=true
 s.start=s.follow.end
 voiceFollow(s.follow)
}
let cancel=new AbortController()
const rejections={
 ghost:['Dijemput hantu','Eh, itu temanmu? Kok nembus pintu? Aku duluan, ya!'],
 kick:['Tendangan langit','Aduh, sepatuku lepas! Lho, kok kamu ikut terbang?'],
 zap:['Kesetrum','Eh, jangan pencet itu! Duh, rambut kita jadi kembar.'],
 ufo:['Diculik UFO','Kamu pesan ojek? Kok yang datang malah piring terbang?'],
 rocket:['Roket ekspres','Aku bilang ke bulan depan, bukan ke Bulan! Balik sini!']
}
const effects=Object.keys(rejections)
let rejectionRate=30,sfxVolume=75,aiDecides=true
const requests=new WeakMap()
function decide(random=Math.random){
 return random()*100<rejectionRate?effects[Math.floor(random()*effects.length)]:null
}
function reset(demo){
 cinema?.log.reset()
 gifters.clear()
 recent=[]
 cancel.abort()
 clips.clear()
 cancel=new AbortController()
 s={demo,queue:[],count:0,rejected:0,mayor:'Bu Sari',start:0,fx:null,followCount:0,blockedChats:0,blockedFollows:0}
 pendingFollows.length=0
 demoFollowers.clear()
 chats.clear()
 messages.clear()
 index=0
 if(demo)for(let n=0;n<9;n++)sample()
}
function sample(){
 const i=index++
 enter(names[i%names.length],Object.keys(jobs)[i%Object.keys(jobs).length],true,
  i%3===0?effects[Math.floor(i/3)%effects.length]:null)
}
function enter(name,job,bot=false,effect=decide(),input=null,owner='bot:'+name){
 if(s.queue.length>=150||s.queue.some(p=>owners.get(p)===owner&&!p.gift))return
 if(!s.queue.length){
  const ready=tts.status()
  const warmup=!bot&&(mode==='andika'&&import.meta.main&&ready.gemini||mode!=='andika'&&mode!=='off'&&mode!=='local'&&(ready.eleven||ready.gemini||ready.azure))
  s.start=Math.max(s.follow?.end||0,Date.now()+(warmup?1900:0))
 }
 const outcome=fallback(job,input?.comment||'',input?.chat,effect,input?.automatic,
  Object.hasOwn(jobs,job)?jobs[job]:null,rejections)
 const p={name,...outcome,source:bot?'Template demo':null,id:Math.floor(Math.random()*99999)}
 owners.set(p,owner)
 if(gifters.has(owner))p.crowned=true
 if(p.chat)p.ride=input.ride=chatRide(input.comment)
 p.emotion=emotionFor(p)
 if(input)requests.set(p,input)
 comments.set(p,input?.comment||('Aku mau jadi '+job))
 s.queue.push(p)

 prepare()
}
function welcome(name,d,kind,giftName,owner){
 const pending=s.queue.find(p=>p.gift===kind&&owners.get(p)===owner)
 if(pending){
  pending.photo??=profilePhoto(d)
  return 'Sambutan untuk '+name+' sudah dijadwalkan.'
 }
 if(s.queue.length>=150)return 'Antrean penuh. Terima kasih tampil di layar.'
 const job={rose:'Mawar',heart:'Finger Heart',parade:'Parade',thanks:'Hadiah'}[kind]
 const amount=Math.max(1,Math.min(9999,Math.floor(Number(d.repeatCount)||1)))
 const p={name,photo:profilePhoto(d),job,gift:kind,giftName:giftName||job,amount,chat:true,crowned:true,
  effect:null,title:'',id:Math.floor(Math.random()*99999),source:null,
  line:giftGreeting(name,kind),emotion:({rose:'jahil',heart:'kaget',parade:'tertawa',thanks:'senang'})[kind]}
 owners.set(p,owner)
 requests.set(p,{gift:kind,job,required:'chat',application:false})
 if(!s.queue.length)s.start=Math.max(s.follow?.end||0,Date.now()+(mayor.status().ready?1900:0))
 let pos=Math.min(1,s.queue.length)
 // Keep an active dialogue intact and serve pending greetings in order.
 if(s.queue[0]?.gift&&s.queue[1]&&!s.queue[1].gift)pos=2
 while(s.queue[pos]?.gift)pos++
 s.queue.splice(pos,0,p)
 prepare()
 return 'Sambutan untuk '+name+' di urutan '+(pos+1)+'.'
}
function prepare(){
 for(const p of s.queue.slice(0,2)){
  prepareComment(p)
  if(p.source){
   if(import.meta.main&&p.source==='Template demo'&&!p.sound)narrate(p)
   continue
  }
  const request=requests.get(p)
  const greeting=request?.chat&&timeGreeting(request.comment)
  if(greeting&&!greeting.rest){
   p.source='Template • salam'
   requests.delete(p)
   if(import.meta.main)narrate(p)
   continue
  }
  const current=p===s.queue[0]
  const budget=current?Math.min(3000,2300-(Date.now()-s.start)):7500
  if(budget<=0){p.source='Template';continue}
  p.source='Menunggu Gemini'
  const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(budget)])
  mayor.reply(requests.get(p),signal).then(result=>{
   requests.delete(p)
   if(!s.queue.includes(p))return
   if(signal.aborted||p===s.queue[0]&&Date.now()-s.start>2400){
    p.source='Template • waktu habis';narrate(p);return
   }
   if(result.line){
    if(p.gift){
     p.line=giftGreeting(p.name,p.gift,result.line)
     p.emotion=['jahil','senang','tertawa','kaget'].includes(result.emotion)?result.emotion:p.emotion
    }else{
     Object.assign(p,result)
     if(!p.chat)delete p.ride
     else p.ride??=chatRide(request.comment)
    }
    p.emotion=emotionFor(p)
    p.title=p.effect?rejections[p.effect][0]:''
   }
   p.source=result.source||'Template • '+result.reason
   narrate(p)
  })
 }
}
function profilePhoto(data){
 for(const user of [data,data.user]){
  if(!user)continue
  for(const field of [user.profilePictureUrl,user.profilePictureURL,user.avatarThumb,user.avatarMedium,user.avatarLarger,user.avatar_thumb,user.avatarUrl,user.profilePicture]){
   const urls=typeof field==='string'?[field]:field?.urlList||field?.url_list||field?.urls||[]
   if(!Array.isArray(urls))continue
   for(const value of urls){
    if(typeof value!=='string'||value.length>4096)continue
    try{
     const u=new URL(value)
     if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&/(^|\.)(tiktokcdn(-us|-eu)?\.com|tiktokv\.com|ibytedtos\.com|byteoversea\.com|tiktok\.com)$/.test(u.hostname))return u.href
    }catch{}
   }
  }
 }
}
const segments=new Intl.Segmenter('id',{granularity:'grapheme'})
function viewerName(d,test,live=false){
 const fields=[d.nickname,d.nickName,d.user?.nickname,d.user?.nickName,d.displayName,d.user?.displayName]
 if(!live)fields.push(d.uniqueId,d.user?.uniqueId)
 const raw=fields.find(v=>typeof v==='string'&&v.trim())||(live?'Penonton':'')
 const clean=raw.slice(0,256).normalize('NFC').replace(/[\p{Cc}\p{Bidi_Control}\u200b\ufeff]/gu,'').replace(/\s+/g,' ').trim()
 const name=Array.from(segments.segment(clean),part=>part.segment).slice(0,30).join('')||(live?'Penonton':'')
 return name&&test?'TES • '+name:name
}
function handle(event,d,test=false,live=false){
 const owner=viewerKey(d,test)
 if(!owner)return
 const name=viewerName(d,test,live)
 if(!name)return
 if(event==='unfollow')return
 if(event==='like'||event==='share'){
  const now=Date.now()
  const prev=s[event]
  let amount=event==='like'?Math.max(1,Math.min(9999,Math.trunc(Number(d.likeCount)||1))):1
  if(!test&&prev?.name===name&&now-prev.time<1500)amount+=prev.amount
  s[event]={name,amount,time:now}
  return name+(event==='like'?' • '+amount+' like':' • Membagikan LIVE')
 }
 if(event==='follow'){
  const followers=s.demo?demoFollowers:liveFollowers
  if(!test&&followers.has(owner)){
   s.blockedFollows++
   return 'Follow berulang dari '+name+' diabaikan.'
  }
  if(test&&pendingFollows.length>=5)return 'Sambutan penuh. Coba lagi setelah UFO pergi.'
  if(!test){followers.add(owner);s.followCount++}
  if(pendingFollows.length<5)pendingFollows.push({name,count:1,id:++followId,owner})
  else pendingFollows.at(-1).count++
  flushFollow(Date.now())
  return 'Sambutan follow untuk '+name+' dijadwalkan.'
 }
 if(event==='chat'){
 const comment=cleanComment(d.comment)
 if(!comment)return
 if(!test&&!s.demo&&rejectChat(owner,comment,d.msgId,Date.now())){
  s.blockedChats++
  return
 }
 const msg=comment.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim()
 const key=msg.replace(/^(?:(?:aku|saya|mau|ingin|pengen|akan|jadi|menjadi|daftar|sebagai) )+/,'')
  .replace(/(?: (?:dong|kak|pak|bu|ya|deh))+$/,'')
  .replace(/^(?:penjual|pedagang|jualan|abang|tukang) (?:bakso|baso)$/,'tukang bakso')
 const role=Object.hasOwn(aliases,key)?aliases[key]:key
 const known=Object.hasOwn(jobs,role)
 const {job,chat}=infer(msg,role,known)
 const forced=(s.demo||test)&&(d.outcome==='accept'||effects.includes(d.outcome))
 const automatic=aiDecides&&!forced
 const effect=forced?(d.outcome==='accept'?null:d.outcome):decide()
 const before=s.queue.length
 enter(name,forced&&chat?'warga unik':job,false,effect,{
  comment,job,chat:chat&&!forced,application:!chat||forced,automatic,
  fixedJob:known?job:null,required:automatic?null:chat&&!forced?'chat':effect||'accept'
 },owner)
 if(s.queue.length>before){
  s.queue.at(-1).photo=profilePhoto(d)
  recent.unshift({name,comment})
  recent.length=Math.min(20,recent.length)
 }
 if(test&&s.queue.length>before){
  const p=s.queue.at(-1)
  p.test=true
  p.testComment=comment
 }
 if(s.demo&&s.queue.length>before&&before>1){
  s.queue.splice(1,0,s.queue.pop())
  prepare()
 }
 }else if(event==='gift'){
 if(+d.giftType===1&&!Number(d.repeatEnd))return
 if(!test&&d.msgId&&seen.has(String(d.msgId)))return
 if(!test&&d.msgId){seen.add(String(d.msgId));if(seen.size>2000)seen.delete(seen.values().next().value)}
 gifters.add(owner)
 for(const p of s.queue)if(owners.get(p)===owner)p.crowned=true
 if(owners.get(s.follow)===owner)s.follow.crowned=true
 const raw=cleanComment(d.giftName||d.gift?.name||'').slice(0,32)
 const gift=raw.toLowerCase()
 const i=s.queue.findIndex(p=>!p.gift&&owners.get(p)===owner)
 let kind='thanks',giftName=raw
 let label='Terima kasih'
 if(['rose','mawar'].includes(gift)){
 kind='rose';giftName='Mawar'
 if(i>0)s.queue[i].priority=true
 if(i>1)s.queue.splice(1,0,...s.queue.splice(i,1))
 prepare()
 label=i<0?'Terima kasih mawarnya':i===0?'Sedang dilayani':'Giliran berikutnya'
 }else if(['finger heart','hati jari'].includes(gift)){
 kind='heart';giftName='Finger Heart'
 if(test)s.previewMayor={name,until:Date.now()+6000}
 else {s.mayor=name;s.mayorCrowned=true;delete s.previewMayor}
 label='Wali kota baru'
 }else if(+d.diamondCount*(+d.repeatCount||1)>=10){kind='parade';label='Parade untuk'}
 s.fx={label,name,time:Date.now(),kind}
 if(i<0)return welcome(name,d,kind,giftName,owner)
 return label+' • '+name
 }
}
if(!import.meta.main)reset(true)
function tick(){
 const now=Date.now()
 for(const [key,history] of chats){
  if(now-history.last<90000)break
  chats.delete(key)
 }
 if(s.follow&&now>=s.follow.end){
  clips.delete(s.follow.clip)
  delete s.follow
 }
 flushFollow(now)
 const first=s.queue[0]
 const duration=first?.chat&&!first.ride?8500:first?.effect==='zap'?11000:10000
 if(s.queue.length&&Date.now()-s.start>=duration+(s.queue[0].delay||0)+(s.queue[0].extra||0)){
 const finished=s.queue.shift()
 if(process.env.STORY_RECORD!=='0')cinema?.log.save(finished,owners.get(finished),comments.get(finished),s)
 clips.delete(finished.clip)
 clips.delete(finished.commentClip)
 if(!finished.chat&&!finished.test){
  if(finished.effect)s.rejected++
  else s.count++
 }
 s.start=Date.now()
 flushFollow(now,true)
 if(s.demo&&!finished.gift)sample()
 prepare()
 }
}
// Older game windows use only effect for movement and audio.
export function displayQueue(queue){
 return queue.slice(0,10).map(p=>p.ride?{...p,effect:p.ride,title:rejections[p.ride][0]}:p)
}
export {handle,s,reset,tick,decide}
if(import.meta.main){
const version=createHash('sha256')
for(const path of ['game.html','draw.js','speech.js'])version.update(readFileSync(new URL(path,import.meta.url)))
const gameVersion=version.digest('hex').slice(0,12)
const clients=new Set(),gameAudio=new Set()
const remote=createRemote({
 snapshot:()=>({demo:s.demo,connected,waiting:s.queue.length,count:s.count,mayor:s.mayor,
  active:s.queue[0]?.name,line:s.queue[0]?.line,game:gameAudio.size>0,recent,
  audioReady:[...gameAudio].some(c=>c.readyUntil>Date.now())}),
 act(kind,text){
  const now=Date.now()
  if(kind==='parade')s.fx={name:'Kota Teluk',label:'Parade host',kind,time:now}
  else if(kind==='reply')s.hostReply={text,until:now+9000}
  else s.gesture={kind,time:now}
  broadcast()
 },
 voice(body){
  const now=Date.now()
  const out=[...gameAudio].find(c=>c.readyUntil>now)
  if(!out||out.writableLength>24000)return false
  s.hostUntil=now+500
  out.write('event: mic\ndata: '+body.toString('base64')+'\n\n')
  return true
 },
 clear(){delete s.gesture;delete s.hostReply;delete s.hostUntil;broadcast()}
})
function broadcast(){
 const message='data: '+JSON.stringify({...s,gameAudio:gameAudio.size>0,commentText:comments.get(s.queue[0]),voice:mode==='off'?'off':voice,geminiVoice:voice,mode,tts:tts.status(),andikaStatus,moods:mode==='andika'?Object.fromEntries(Object.entries(moods).map(([k,v])=>[k,v.slice(0,3)])):undefined,sfxVolume,rejectionRate,aiDecides,ai:mayor.status(),gameVersion,queue:displayQueue(s.queue),waiting:s.queue.length,connected,last,now:Date.now()})+'\n\n'
 for(const c of clients)c.write(message)
}
const tikURL=process.env.TIKFINITY_URL||'ws://localhost:21213/'
let probing
function probeTikFinity(){
 if(probing)return probing
 probing=new Promise(resolve=>{
  const begin=Date.now()
  const probe=new WebSocket(tikURL)
  const timer=setTimeout(()=>finish(false),3500)
  function finish(ok){
   clearTimeout(timer)
   resolve(ok?'WebSocket TikFinity merespons dalam '+(Date.now()-begin)+' ms. '+(connected?'Jalur game aktif.':'Game sedang menyambung ulang.'):'TikFinity tidak merespons. Cek aplikasi desktop dan port WebSocket.')
   if(probe.readyState<2)probe.close()
  }
  probe.onopen=()=>finish(true)
  probe.onerror=probe.onclose=()=>finish(false)
 }).finally(()=>{probing=null})
 return probing
}
function connect(){
 const ws=new WebSocket(tikURL)
 ws.onopen=()=>{connected=true;broadcast()}
 ws.onerror=()=>ws.close()
 ws.onclose=()=>{connected=false;broadcast();setTimeout(connect,3000)}
 ws.onmessage=e=>{
 try{
 const {event,data}=JSON.parse(e.data)
 if(!eventTypes.includes(event))return
 last=event+' '+new Date().toLocaleTimeString('id-ID')
 if(!s.demo)handle(event,data,false,true)
 // The regular 500 ms broadcast batches bursts of events.
 }catch{}
 }
}
let port=Number(process.env.PORT||3214)
const files={'/':'panel.html','/game':'game.html','/world':'world.html','/draw.js':'draw.js','/speech.js':'speech.js'}
const sounds=new Map([...effects,'desk','stamp'].map(k=>['/sfx/'+k+'.mp3',readFileSync(new URL('sfx/'+k+'.mp3',import.meta.url))]))
const server=http.createServer((req,res)=>{
 const url=req.url.replace(/^(\/(?:draw|speech)\.js)\?v=[a-f0-9]+$/,'$1')
 if(!['localhost','127.0.0.1','localtest.me'].some(host=>req.headers.host===host+':'+port))return res.writeHead(403).end()
 if(url==='/story'||url==='/story.js'||url.startsWith('/story/'))return cinema.route(req,res)
 if(url==='/hp'||url.startsWith('/hp/'))return remote.route(req,res)
 if(sounds.has(url))return res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':sounds.get(url).length}).end(sounds.get(url))
 if(/^\/clip\/\d+$/.test(url)){
  const clip=clips.get(Number(url.slice(6)))
  if(!clip)return res.writeHead(404).end()
  return res.writeHead(200,{'Content-Type':clip.mime,'Content-Length':clip.audio.length,'Cache-Control':'no-store'}).end(clip.audio)
 }
 if(url==='/events'||url==='/events?gameAudio'){
 res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'})
 if(url==='/events?gameAudio'){
  gameAudio.add(res)
  res.audioId=crypto.randomUUID()
  res.write('event: receiver\ndata: '+res.audioId+'\n\n')
 }
 clients.add(res);req.on('close',()=>{clients.delete(res);gameAudio.delete(res)});broadcast();return
 }
 if(url==='/control'&&req.method==='POST'&&req.headers.origin==='http://'+req.headers.host&&req.headers['content-type']==='application/json'){
 let buf=''
 req.on('data',b=>{buf+=b;if(buf.length>2048)req.destroy()})
 req.on('end',async()=>{
 try{
 const d=JSON.parse(buf)
 if(d.action==='receiver'){
  for(const c of gameAudio)if(c.audioId===d.id)c.readyUntil=Date.now()+7000
  return res.end()
 }
 if(d.action==='hpStatus')return res.end(JSON.stringify({...remote.status(),addresses:addresses()}))
 if(d.action==='hpStop'){remote.stop();return res.end('{}')}
 if(d.action==='hpStart'){
  try{return res.end(JSON.stringify(await remote.start(d.ip)))}
  catch(e){return res.writeHead(400).end(JSON.stringify({error:e.message}))}
 }
 if(d.action==='testTikFinity')return res.end(await probeTikFinity())
 if(d.action==='sfx'&&Number.isInteger(d.volume)&&d.volume>=0&&d.volume<=100){
  sfxVolume=d.volume;broadcast();return res.end()
 }
 if(d.action==='rate'&&(d.rate==='ai'||Number.isInteger(d.rate)&&d.rate>=0&&d.rate<=100)){
 aiDecides=d.rate==='ai'
 rejectionRate=aiDecides?30:d.rate
 broadcast();return res.end()
 }
 if(['listKeys','addKey','replaceKey','deleteKey'].includes(d.action)){
 const error=d.action==='listKeys'?null:keyStore.change(d)
 if(!error&&d.action!=='listKeys')broadcast()
 return res.writeHead(error?400:200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({...keyStore.list(),error}))
 }
 if(d.action==='ttsKey'){
 const ok=tts.configure(d.provider,d.key,d.detail)
 broadcast()
 return res.writeHead(ok?200:400).end(ok?'Pengaturan sesi tersimpan. Klik Tes suara untuk memeriksa akses.':'Cek key, Voice ID atau region.')
 }
 if(d.action==='voice'&&geminiVoices.includes(d.voice)&&providers.includes(d.provider)){
 const changed=mode!==d.provider
 voice=d.voice;mode=d.provider
 if(changed)for(const p of s.queue){
  if(mode==='andika'&&s.queue.indexOf(p)<2)prepareComment(p)
  if(s.queue.indexOf(p)>1){
   clips.delete(p.clip);delete p.clip;delete p.sound
   pendingSpeech.delete(p)
   continue
  }
  if(p.source==='Menunggu Gemini')continue
  narrate(p)
 }
 broadcast();return res.end()
 }
 if(d.action==='preview'&&geminiVoices.includes(d.voice)&&providers.includes(d.provider)&&d.provider!=='off'){
 const emotion=d.current?s.queue[0]?.emotion:Object.hasOwn(moods,d.emotion)?d.emotion:'senang'
 const line=d.current?s.queue[0]?.line:d.provider==='andika'?moods[emotion][3]:sampleLine
 if(!line)return res.writeHead(409).end('Belum ada dialog.')
 const r=await tts.speak(line,d.voice,d.provider,AbortSignal.timeout(15000),15000,false,emotion)
 if(d.provider==='andika')andikaStatus=r.audio?'Siap':r.reason
 if(!r.audio)return res.writeHead(503).end(r.reason)
 return res.writeHead(200,{'Content-Type':r.mime,'X-Voice':encodeURIComponent(r.source),'Cache-Control':'no-store'}).end(r.audio)
 }
 if(d.mode==='demo'||d.mode==='live')reset(d.mode==='demo')
 else if(eventTypes.includes(d.event)&&(s.demo||d.action==='testEvent'||d.event==='chat'&&d.action==='testChat')){
 const before=s.queue.length
 const test=!s.demo
 const message=handle(d.event,d,test)
 if(d.event!=='chat'){broadcast();return res.end(message||'Isi nama penonton dulu.')}
 if(d.event==='chat'){
 const name=viewerName(d,test)
 const pos=s.queue.findIndex(p=>!p.gift&&owners.get(p)===viewerKey(d,test))
 broadcast()
 res.end(!name?'Isi nama penonton.':pos<0?(before>=150?'Antrean penuh.':'Komentar kosong atau disaring. Hindari tautan dan data pribadi.') :
 before===s.queue.length?name+' masih antre. Coba nama lain.':
 name+' • Komentar masuk di urutan '+(pos+1)+'.')
 return
 }
 }
 else return res.writeHead(400).end('Pilih tombol tes event di dashboard.')
 broadcast();res.end()
 }catch{res.writeHead(400).end()}
 });return
 }
 if(url==='/jobs')return res.end(JSON.stringify(Object.keys(jobs)))
 if(!Object.hasOwn(files,url))return res.writeHead(404).end()
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type',(url.endsWith('.js')?'text/javascript':'text/html')+'; charset=utf-8')
 if(url==='/game')return res.end(readFileSync(new URL('game.html',import.meta.url),'utf8').replaceAll('__GAME_VERSION__',gameVersion))
 res.end(readFileSync(new URL(files[url],import.meta.url)))
})
function dashboard(){
 const url='http://localtest.me:'+port
 console.log(url)
 if(process.platform==='win32'&&process.argv.includes('--open')){
  execFile('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true},error=>{
   if(error)console.error('Buka alamat di atas secara manual di browser.')
  })
 }
}
server.on('error',async error=>{
 if(error.code==='EADDRINUSE'){
  try{
   const r=await fetch('http://127.0.0.1:'+port+'/',{redirect:'error',signal:AbortSignal.timeout(2500)})
   if(r.ok&&r.headers.get('content-type')?.includes('text/html')&&(await r.text()).includes('<title>Kota Teluk • Panel host</title>')){
    console.log('Kota Teluk sudah berjalan. Sesi lama tetap aktif.')
    dashboard()
    return
   }
  }catch{}
  console.error('Port '+port+' sedang dipakai. Dashboard Kota Teluk tidak terdeteksi. Periksa aplikasi yang memakai port tersebut.')
 }else console.error('Server gagal berjalan. Kode kesalahan: '+error.code)
 process.exitCode=1
})
server.listen(port,'127.0.0.1',()=>{
 port=server.address().port
 keyStore=openKeys([mayor,speaker])
 reset(!process.argv.includes('--live'))
 if(!s.demo&&process.env.KOTA_RESUME_COUNTS){
  const values=process.env.KOTA_RESUME_COUNTS.split(',').map(Number)
  for(const [i,key] of ['count','rejected','followCount','blockedChats','blockedFollows'].entries()){
   if(Number.isSafeInteger(values[i])&&values[i]>=0)s[key]=values[i]
  }
  if(process.env.KOTA_RESUME_MAYOR)s.mayor=viewerName({nickname:process.env.KOTA_RESUME_MAYOR},false,true)
 }
 setInterval(()=>{tick();broadcast()},500)
 connect()
 dashboard()
})
}

