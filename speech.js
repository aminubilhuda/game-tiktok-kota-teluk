const synth=window.speechSynthesis
function localSpeech(line,profile){
 if(!synth)return false
 const choices=synth?.getVoices().filter(v=>/^id([-_]|$)/i.test(v.lang))||[]
 if(!choices.length)return false
 const utterance=new SpeechSynthesisUtterance(line)
 utterance.lang='id-ID'
 if(profile){
  const voice=choices.find(v=>v.localService&&/Andika/i.test(v.name))
  if(!voice)return false
  utterance.voice=voice
  ;[utterance.rate,utterance.pitch,utterance.volume]=profile
 }else{
 utterance.voice=choices.find(v=>/natural|google|online/i.test(v.name))||choices[0]
 utterance.rate=1.06
 }
 synth.cancel()
 synth.speak(utterance)
 return true
}
synth?.getVoices()
function startPlayback(){
 let comment=new Audio(),commentPlayed=false,commentBlocked=false,offset=0
 const monitor=location.pathname==='/'
 let greeting,followTime
 function followVoice(s){
  const f=s.follow
  if(!f||s.voice==='off'||followTime!==f.time){
   greeting?.pause()
   greeting=null
   followTime=f?.time
  }
  if(!f||greeting||s.voice==='off'||s.now-f.time<400||s.now>=f.end-1750)return
  if(!f.clip&&s.now-f.time<2400)return
  greeting=new Audio()
  const audio=greeting
  const fallback=()=>{if(audio===greeting)localSpeech(f.line)}
  if(!f.clip){fallback();return}
  audio.src='/clip/'+f.clip
  audio.onloadedmetadata=()=>{audio.playbackRate=Math.min(1.4,Math.max(1,audio.duration*1000/(f.end-s.now-150)))}
  audio.play().catch(fallback)
 }
 const stateStream=new EventSource(monitor?'/events':'/events?gameAudio')
 if(!monitor)window.gameStream=stateStream
 let speakingUntil=0,gestureTime
 if(!monitor&&window.AudioContext){
  let context,next=0,id
  function ready(){
   if(id&&context?.state==='running')fetch('/control',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'receiver',id})}).catch(()=>{})
  }
  function enable(){
   context??=new AudioContext()
   context.resume().then(ready).catch(()=>{})
  }
  document.addEventListener('pointerdown',enable)
  stateStream.addEventListener('receiver',e=>{id=e.data;enable()})
  setInterval(ready,3000)
  stateStream.addEventListener('mic',e=>{
   if(context?.state!=='running')return
   const bytes=Uint8Array.from(atob(e.data),c=>c.charCodeAt(0))
   const pcm=new Int16Array(bytes.buffer)
   const b=context.createBuffer(1,pcm.length,16000)
   const samples=b.getChannelData(0)
   for(let i=0;i<pcm.length;i++)samples[i]=pcm[i]/32768
   const src=context.createBufferSource()
   src.buffer=b;src.connect(context.destination)
   if(next>context.currentTime+.45)return
   next=Math.max(context.currentTime+.04,next)
   src.start(next);next+=b.duration
   speakingUntil=Date.now()+550
   pending=false;commentBlocked=false
   player.pause();comment.pause();greeting?.pause();synth?.cancel()
  })
 }
 let start,played=false,player=new Audio(),pending
 const sounds=new Map(['ghost','kick','zap','rocket','ufo'].map(k=>[k,new Audio('/sfx/'+k+'.mp3')]))
 const knock=new Audio('/sfx/desk.mp3')
 const stamp=new Audio('/sfx/stamp.mp3')
 let stampTimer,stampAt
 function cueStamp(s,p){
  stamp.volume=(s.sfxVolume??75)/100
  // Match citizenCard's 7.65 s impact, after the comment playback delay.
  const at=p?.chat===false?s.start+7650+(p.delay||0)+(p.extra||0):undefined
  if(at===stampAt)return
  clearTimeout(stampTimer)
  stampAt=at
  if(at===undefined||at<s.now-100)return
  stampTimer=setTimeout(()=>{
   if(!stamp.volume)return
   stamp.currentTime=0
   stamp.play().catch(()=>{})
  },Math.max(0,at-s.now))
 }
 let deskTimer
 let timer,currentSound,locked=false
 function cueSound(s,p){
  const sound=sounds.get(p?.ride||p?.effect)
  const changed=s.start!==start||offset!==(p?.delay||0)||currentSound!==sound
  if(changed){
   clearTimeout(timer)
   currentSound?.pause()
   currentSound=sound
  }
  if(!currentSound)return
  const effect=currentSound
  effect.volume=(s.sfxVolume??75)/100
  if(!changed)return
  const delay=s.start+8160-s.now
  if(delay < -750)return
  timer=setTimeout(()=>{
   if(!effect.volume)return
   player.pause();pending=false;synth?.cancel()
   effect.currentTime=Math.max(0,-delay/1000)
   effect.play().catch(err=>{if(err.name==='NotAllowedError')locked=true})
  },Math.max(0,delay))
 }
 function unlock(){
  if(commentBlocked){commentBlocked=false;comment.play().catch(()=>{})}
  if(locked&&currentSound&&currentSound.volume){locked=false;currentSound.play().catch(()=>{})}
  if(pending){pending=false;player.play().catch(()=>{})}
 }
 document.addEventListener('pointerdown',unlock)
 stateStream.onmessage=e=>{
  const s=JSON.parse(e.data),p=s.queue[0]
  if(monitor){
   document.getElementById('monitorHint').textContent=s.gameAudio?'Audio diputar di halaman game. Pratinjau dijeda agar tidak dobel.':'Audio pratinjau aktif.'
   if(s.gameAudio){if(start!==undefined)stop();return}
  }
  if(s.gesture?.kind==='desk'&&gestureTime!==s.gesture.time&&s.now-s.gesture.time<900){
   gestureTime=s.gesture.time
   const desk=new Audio('/sfx/desk.mp3')
   desk.volume=(s.sfxVolume??75)/100
   setTimeout(()=>desk.play().catch(()=>{}),900-(s.now-gestureTime))
  }
  if(Date.now()<speakingUntil||s.now<s.hostUntil)return
  followVoice(s)
  const age=s.now-s.start
  cueStamp(s,p)
  s.now-=p?.delay||0
  if(start!==s.start||offset!==(p?.delay||0)||p?.emotion!=='marah'){
   if(deskTimer)clearTimeout(deskTimer)
   deskTimer=null
  }
  knock.volume=(s.sfxVolume??75)/100
  if(p?.emotion==='marah'&&!deskTimer&&s.start+3200>=s.now)
   deskTimer=setTimeout(()=>{if(knock.volume)knock.play().catch(()=>{})},s.start+3200-s.now)
  cueSound(s,p)
  offset=p?.delay||0
  if(start!==s.start||s.voice==='off'||!p){
   comment.pause();comment=new Audio();commentPlayed=false;commentBlocked=false
   player.pause();player=new Audio();pending=false
   synth?.cancel()
   start=s.start;played=false
  }
  if(p?.commentClip&&s.mode==='andika'&&!commentPlayed&&age>=p.readAt&&age<p.readAt+1000){
   commentPlayed=true
   const audio=comment
   audio.src='/clip/'+p.commentClip
   audio.playbackRate=1.12
   audio.play().catch(err=>{
    if(audio===comment&&err.name==='NotAllowedError')commentBlocked=true
   })
  }
  if(!p||s.voice==='off'||played||s.now-start<2650||s.now-start>4600)return
  played=true
  commentBlocked=false;comment.pause()
  if(!p.clip){localSpeech(p.line,s.moods?.[p.emotion]);return}
  const audio=player
  audio.src='/clip/'+p.clip
  audio.onloadedmetadata=()=>{audio.playbackRate=Math.min(1.22,Math.max(1,audio.duration/(p.effect?4.95:p.chat?5.3:6.5)))}
  audio.play().catch(err=>{
   if(audio!==player)return
   if(err.name==='NotAllowedError')pending=true
   else localSpeech(p.line,s.moods?.[p.emotion])
  })
 }
 function stop(){
  greeting?.pause();greeting=null
  clearTimeout(stampTimer);stampAt=undefined;stamp.pause()
  clearTimeout(deskTimer);clearTimeout(timer);deskTimer=null;start=undefined
  currentSound?.pause();knock.pause();player.pause();comment.pause();synth?.cancel()
  pending=false;locked=false;commentBlocked=false
 }
 stateStream.onerror=stop
 return ()=>{stateStream.close();document.removeEventListener('pointerdown',unlock);stop()}
}
if(location.pathname==='/game'&&window===window.top)startPlayback()
else if(location.pathname==='/'){
 const toggle=document.getElementById('monitorAudio')
 let stopMonitor
 if(toggle)toggle.onclick=()=>{
  if(stopMonitor){stopMonitor();stopMonitor=null}
  else stopMonitor=startPlayback()
  toggle.setAttribute('aria-pressed',String(!!stopMonitor))
  toggle.textContent=stopMonitor?'Matikan audio pratinjau':'Aktifkan audio pratinjau'
  document.getElementById('monitorHint').textContent=stopMonitor?'Aktif mulai giliran berikutnya. Matikan sebelum siaran agar suara tidak dobel.':'Matikan saat audio game sudah aktif di LIVE Studio.'
 }
}
