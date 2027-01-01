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
 let speakingUntil=0,gestureTime,audioCtx,liveAudio
 function ensureCtx(){
  if(!window.AudioContext)return null
  audioCtx??=new AudioContext()
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})
  return audioCtx
 }
 function createLiveAudio(){
  let bgmTimer=null,bgmGain=null,bgmStep=0,noiseBuf=null
  const chords=[[261.63,329.63,392.00],[220.00,261.63,329.63],[174.61,220.00,261.63],[196.00,246.94,293.66]]
  function noise(ctx){
   if(noiseBuf&&noiseBuf.sampleRate===ctx.sampleRate)return noiseBuf
   const len=ctx.sampleRate*1.2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=Math.random()*2-1
   return noiseBuf=buf
  }
  function tone(ctx,freq,start,dur,gainVal,type='triangle',endFreq=freq){
   const osc=ctx.createOscillator(),g=ctx.createGain()
   osc.type=type;osc.frequency.setValueAtTime(freq,start)
   if(endFreq!==freq)osc.frequency.exponentialRampToValueAtTime(Math.max(40,endFreq),start+dur)
   g.gain.setValueAtTime(.0001,start)
   g.gain.linearRampToValueAtTime(gainVal,start+.018)
   g.gain.exponentialRampToValueAtTime(.0001,start+dur)
   osc.connect(g).connect(ctx.destination)
   osc.start(start);osc.stop(start+dur+.02)
  }
  function cue(kind,vol){
   if(!vol||!window.AudioContext)return
   const ctx=ensureCtx()
   if(!ctx||ctx.state!=='running')return
   const now=ctx.currentTime,v=Math.min(1,Math.max(0,vol))*.26
   if(kind==='rose'){
    [523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(ctx,f,now+i*.07,.24,v*.85,'sine'))
   }else if(kind==='heart'){
    [392,523.25,659.25,783.99].forEach((f,i)=>tone(ctx,f,now+i*.09,i===3?.55:.2,v,'triangle'))
   }else if(kind==='fireworks'||kind==='parade'){
    for(let b=0;b<3;b++){
     const at=now+b*.24
     tone(ctx,320+b*90,at,.14,v*.6,'sine',780+b*120)
     const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain()
     src.buffer=noise(ctx);flt.type='bandpass';flt.frequency.value=1200+b*400
     g.gain.setValueAtTime(.0001,at+.12);g.gain.linearRampToValueAtTime(v*.9,at+.15);g.gain.exponentialRampToValueAtTime(.0001,at+.48)
     src.connect(flt).connect(g).connect(ctx.destination);src.start(at+.12);src.stop(at+.5)
    }
   }else if(kind==='follow'){
    tone(ctx,420,now,.35,v*.7,'sine',840);tone(ctx,620,now+.12,.3,v*.5,'triangle',980)
   }else if(kind==='cheer'){
    cheer.volume=Math.min(1,Math.max(0,vol))
    cheer.currentTime=0
    cheer.play().catch(()=>{})
   }else if(kind==='applause'){
    for(let i=0;i<7;i++){
     const at=now+i*.11,src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain()
     src.buffer=noise(ctx);flt.type='bandpass';flt.frequency.value=950+i*120;flt.Q.value=.9
     g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(v*.75,at+.03);g.gain.exponentialRampToValueAtTime(.0001,at+.22)
     src.connect(flt).connect(g).connect(ctx.destination);src.start(at);src.stop(at+.24)
    }
   }else if(kind==='laugh'){
    [520,660,520,680,780].forEach((f,i)=>tone(ctx,f,now+i*.1,.09,v*.85,'triangle',f*.86))
   }else if(kind==='drumroll'){
    for(let i=0;i<14;i++){
     const at=now+i*.065,src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),g=ctx.createGain()
     src.buffer=noise(ctx);flt.type='highpass';flt.frequency.value=650
     g.gain.setValueAtTime(v*(.25+i*.05),at);g.gain.exponentialRampToValueAtTime(.0001,at+.055)
     src.connect(flt).connect(g).connect(ctx.destination);src.start(at);src.stop(at+.06)
    }
    tone(ctx,160,now+.95,.32,v*1.1,'sine',55)
   }else if(kind==='horn'){
    tone(ctx,349.23,now,.18,v*.9,'sawtooth');tone(ctx,440,now,.18,v*.7,'sawtooth')
    tone(ctx,349.23,now+.22,.35,v*.9,'sawtooth');tone(ctx,523.25,now+.22,.35,v*.8,'sawtooth')
   }
  }
  function setBgm(on,vol,duck){
   if(!on||!vol||!window.AudioContext){
    if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null}
    return
   }
   const ctx=ensureCtx()
   if(!ctx||ctx.state!=='running')return
   if(!bgmGain){bgmGain=ctx.createGain();bgmGain.connect(ctx.destination)}
   const target=Math.min(1,vol)*(duck?.018:.075)
   bgmGain.gain.setTargetAtTime(target,ctx.currentTime,.18)
   if(!bgmTimer){
    const step=()=>{
     if(!audioCtx||audioCtx.state!=='running')return
     const c=chords[Math.floor(bgmStep/4)%chords.length],note=c[bgmStep%3]*(bgmStep%4===3?2:1)
     const osc=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime
     osc.type='sine';osc.frequency.setValueAtTime(note,t)
     g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.42)
     osc.connect(g).connect(bgmGain);osc.start(t);osc.stop(t+.45)
     bgmStep++
    }
    bgmTimer=setInterval(step,460)
   }
  }
  function stop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null}}
  return {cue,setBgm,stop}
 }
 if(window.AudioContext)liveAudio=createLiveAudio()
 if(!monitor&&window.AudioContext){
  let next=0,id
  function ready(){
   if(id&&audioCtx?.state==='running')fetch('/control',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'receiver',id})}).catch(()=>{})
  }
  function enable(){
   audioCtx??=new AudioContext()
   audioCtx.resume().then(ready).catch(()=>{})
  }
  document.addEventListener('pointerdown',enable)
  stateStream.addEventListener('receiver',e=>{id=e.data;enable()})
  setInterval(ready,3000)
  stateStream.addEventListener('mic',e=>{
   if(audioCtx?.state!=='running')return
   const bytes=Uint8Array.from(atob(e.data),c=>c.charCodeAt(0))
   const pcm=new Int16Array(bytes.buffer)
   const b=audioCtx.createBuffer(1,pcm.length,16000)
   const samples=b.getChannelData(0)
   for(let i=0;i<pcm.length;i++)samples[i]=pcm[i]/32768
   const src=audioCtx.createBufferSource()
   src.buffer=b;src.connect(audioCtx.destination)
   if(next>audioCtx.currentTime+.45)return
   next=Math.max(audioCtx.currentTime+.04,next)
   src.start(next);next+=b.duration
   speakingUntil=Date.now()+550
   pending=false;commentBlocked=false
   player.pause();comment.pause();greeting?.pause();synth?.cancel()
  })
 }
 let start,played=false,player=new Audio(),pending,idleVoice,idleTime,fxTime,fwTime,cueTime,followCueTime
 const sounds=new Map(['ghost','kick','zap','rocket','ufo','tornado','balloon','trapdoor'].map(k=>[k,new Audio('/sfx/'+k+'.mp3')]))
 const knock=new Audio('/sfx/desk.mp3')
 const stamp=new Audio('/sfx/stamp.mp3')
 const cheer=new Audio('/sfx/cheer.mp3')
 let stampTimer,cheerTimer,stampAt,audioHint
 function showAudioHint(){
  if(monitor||audioHint||typeof document.createElement!=='function'||!document.body)return
  audioHint=document.createElement('button')
  audioHint.textContent='🔊 Ketuk layar untuk aktifkan suara'
  audioHint.style.cssText='position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:99;background:#13263cf2;color:#ffcf49;border:2px solid #ffcf49;border-radius:999px;padding:8px 16px;font:800 13px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)'
  document.body.append(audioHint)
 }
 function hideAudioHint(){
  if(!audioHint)return
  audioHint.remove();audioHint=null
 }
 function cueStamp(s,p){
  stamp.volume=(s.sfxVolume??75)/100
  // Match citizenCard's 7.65 s impact, after the comment playback delay.
  const at=p?.chat===false?s.start+7650+(p.delay||0)+(p.extra||0):undefined
  if(at===stampAt)return
  clearTimeout(stampTimer);clearTimeout(cheerTimer)
  stampAt=at
  if(at===undefined||at<s.now-100)return
  const accepted=!p?.effect
  stampTimer=setTimeout(()=>{
   if(!stamp.volume)return
   stamp.currentTime=0
   stamp.play().catch(err=>{if(err.name==='NotAllowedError')showAudioHint()})
   if(accepted&&window.AudioContext){
    clearTimeout(cheerTimer)
    cheerTimer=setTimeout(()=>{
     cheer.volume=stamp.volume
     if(!cheer.volume)return
     cheer.currentTime=0
     cheer.play().catch(err=>{if(err.name==='NotAllowedError')showAudioHint()})
    },160)
   }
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
  hideAudioHint()
  ensureCtx()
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
  const sfxVol=(s.sfxVolume??75)/100
  if(liveAudio){
   if(s.fx&&fxTime!==s.fx.time&&s.now-s.fx.time<1800){fxTime=s.fx.time;liveAudio.cue(s.fx.kind||'rose',sfxVol)}
   if(s.fireworks&&fwTime!==s.fireworks.time&&s.now-s.fireworks.time<1800){fwTime=s.fireworks.time;liveAudio.cue('fireworks',sfxVol)}
   if(s.follow&&followCueTime!==s.follow.time&&s.now-s.follow.time<1800){followCueTime=s.follow.time;liveAudio.cue('follow',sfxVol)}
   if(s.soundCue&&cueTime!==s.soundCue.time&&s.now-s.soundCue.time<1800){cueTime=s.soundCue.time;liveAudio.cue(s.soundCue.kind,sfxVol)}
   const speaking=!player.paused||!comment.paused||!!(greeting&&!greeting.paused)||Date.now()<speakingUntil||s.now<s.hostUntil
   liveAudio.setBgm(!!s.bgm,sfxVol,speaking)
  }
  if(s.idlePrompt&&!p&&s.voice!=='off'&&idleTime!==s.idlePrompt.time&&s.now<s.idlePrompt.until-1200){
   idleTime=s.idlePrompt.time
   idleVoice?.pause()
   if(s.idlePrompt.clip){
    idleVoice=new Audio('/clip/'+s.idlePrompt.clip)
    idleVoice.play().catch(()=>{})
   }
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
   if(err.name==='NotAllowedError'){pending=true;showAudioHint()}
   else localSpeech(p.line,s.moods?.[p.emotion])
  })
 }
 function stop(){
  greeting?.pause();greeting=null
  idleVoice?.pause();idleVoice=null
  liveAudio?.stop()
  clearTimeout(stampTimer);clearTimeout(cheerTimer);stampAt=undefined;stamp.pause();cheer.pause()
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
