const $=id=>document.getElementById(id)
const canvas=$('output'),ctx=canvas.getContext('2d',{alpha:false}),audio=new Audio()
const statusText=message=>$('status').textContent=message
const clockText=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
let characters=[]
let movie,drawScene,cancelled=false,automatic=false,running=false,autoTimer
window.gameFailed=()=>statusText('WebGL 2 gagal dimuat. Aktifkan akselerasi grafis.')
async function post(path,data={}){
 const jpg=data instanceof Blob
 const res=await fetch('/story/'+path,{method:'POST',headers:{'Content-Type':jpg?'image/jpeg':'application/json'},body:jpg?data:JSON.stringify(data)})
 if(res.status===204)return
 const result=await res.json()
 if(!res.ok)throw Error(result.error||'Permintaan gagal. Muat ulang Studio cerita.')
 return result
}
function lines(str,size,width){
 ctx.font='900 '+size+'px "Segoe UI", sans-serif'
 const rows=[]
 let current=''
 for(const word of str.split(/\s+/)){
  const next=(current+' '+word).trim()
  if(ctx.measureText(next).width>width&&current){rows.push(current);current=word}
  else current=next
 }
 if(current)rows.push(current)
 return rows
}
function lettering(str,x,y,size,color,width){
 ctx.font='900 '+size+'px "Segoe UI", sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round'
 ctx.lineWidth=size*.14;ctx.strokeStyle='#10222fea';ctx.fillStyle=color
 ctx.strokeText(str,x,y,width);ctx.fillText(str,x,y,width)
}
function frame(t){
 const shot=movie.shots.find(s=>t<s.start+s.duration)||movie.shots.at(-1)
 if(!running&&!automatic){
  const current=$('script').children[movie.shots.indexOf(shot)]
  if(current&&!current.hasAttribute('aria-current')){
   $('script').querySelector('[aria-current]')?.removeAttribute('aria-current')
   current.setAttribute('aria-current','true')
  }
 }
 const {type,p,text,duration}=shot
 const local=t-shot.start,u=Math.max(0,Math.min(1,local/duration)),ease=u*u*(3-2*u)
 const effect=p.effect||p.ride
 let eye,target,age=1.9
 if(type==='open'){
  eye=[3.3-2.6*ease,7-3.4*ease,12-4*ease];target=[-.6,1,.65];age=1.2*ease
 }else if(type==='guest'){
  eye=[-1.25+.32*ease,2.36,3.42-.24*ease];target=[-.11,1.52,0]
 }else if(type==='mayor'){
  eye=[.54-.26*ease,2.24,-.83+.25*ease];target=[-1.36,1.49,2.25];age=2.33+4.42*u
 }else if(type==='action'){
  age=effect?8.16+u*(effect==='zap'?2.74:1.78):6.86+u*1.55
  const rise=['rocket','kick','ghost'].includes(effect)?Math.max(0,(u-.24)/.76):0
  const height=effect==='rocket'?11*rise*rise:effect==='kick'?15*rise-6*rise*rise:9*rise*rise
  const dx=effect==='kick'?2*rise:effect==='rocket'?-1.17*rise*rise:0
  eye=[3.7+dx,3+height*.8,5.2+ease];target=[-.5+dx,1.4+height,.65]
 }else{
  eye=[3.8+ease*2,3.5+ease*3,7+ease*4];target=[-.65,1,1]
 }
 const costume=automatic?null:characters[$('character').value]
 const state={costume,shot:{eye,target,type},queue:type==='end'&&effect?[]:[p],mayor:p.mayor||'Bu Sari',mayorCrowned:p.mayorCrowned}
 const site=shot.site||movie.site
 state.inCity=!!site&&site.id!=='kantor'
 if(shot.motion)state.motion={shot,u,models:shot.models??movie.models}
 else if(type==='drama')stageAction(state,shot,u,shot.plot??movie.plot)
 const onSite=!movie.plot&&site&&site.id!=='kantor'&&(type==='open'||type==='guest'||(type==='end'&&!effect))
 if(onSite){
  const {x,z}=site,talking=type==='guest',outro=type==='end'
  const zoom=outro?1-ease:ease
  state.shot.eye=talking?[x-.38+ease*.45,2.17,z+3.8]:[x+1.1-zoom,4.4-zoom*1.8,z+9-zoom*3]
  state.shot.target=[x,talking?1.48:2.18,z]
  state.queue=[]
  state.explore={x,z:talking?z:z-1.65+u*1.8,angle:talking?-.09:0,step:talking?0:Math.sin(t*9),id:p.id,crowned:p.crowned,talking}
 }
 const fx=p.gift==='parade'&&type==='action'?{kind:'parade',time:(20+shot.start)*1000}:null
 ctx.drawImage(drawScene(state,20+t,age,fx),0,0,1080,1920)
 const shade=ctx.createLinearGradient(0,0,0,1920)
 shade.addColorStop(0,'#0c20344a');shade.addColorStop(.28,'#00000000');shade.addColorStop(.58,'#00000000');shade.addColorStop(1,'#061522c9')
 ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1920)
 if(type==='drama'){
  const first=shot.start===0
  const tag=shot.beat==='arrive'?'KANTOR WALI KOTA':site.name.toUpperCase()
  lettering(tag+(movie.demo?'  /  CONTOH':'  /  DRAMATISASI'),540,185,34,'#ffda72',870)
  if(first)lines(movie.title,71,882).slice(0,2).forEach((l,i)=>lettering(l,540,294+i*80,71,'#fff8e6',880))
 }else if(type==='action'&&shot.decision){
  lettering('LAMARAN '+shot.decision.toUpperCase(),540,296,59,shot.decision==='diterima'?'#83f9c3':'#ff976f',875)
 }else if(type==='open'){
  lettering((onSite?movie.site.name.toUpperCase():'KOTA TELUK')+(movie.demo?'   /   CONTOH':''),540,282,38,'#ffda72',840)
  lines(movie.title,86,900).slice(0,3).forEach((l,i)=>lettering(l,540,380+i*94,86,'#fff8e6',900))
 }
 if(text){
  if(shot.speaker)lettering(shot.speaker.toUpperCase(),540,1340,38,'#ffda72',840)
  const list=lines(text,58,860)
  const page=Math.min(Math.floor(u*Math.ceil(list.length/2)),Math.ceil(list.length/2)-1)*2
  list.slice(page,page+2).forEach((line,i)=>lettering(line,540,1430+i*76,58,type==='mayor'?'#ffdb79':'#fffaf1',880))
 }
 if(type==='end')lettering('KOTA TELUK',540,375,68,'#ffdb79',880)
 const fade=Math.max(0,1-t/.35,1-(movie.duration-t)/.52)
 if(fade>0){ctx.fillStyle='rgba(6,18,24,'+fade+')';ctx.fillRect(0,0,1080,1920)}
 $('scrub').value=t
 $('time').textContent=clockText(t)+' / '+clockText(movie.duration)
}
function busy(value){
 running=value
 $('auto').disabled=value&&!automatic
 $('autoAI').disabled=value||automatic
 for(const item of $('settings').elements)item.disabled=value||automatic
 for(const id of ['play','scrub','export'])$(id).disabled=value||automatic||!movie
}
function pause(){audio.pause();$('play').textContent='Putar'}
function invalidate(){
 pause();movie=null;busy(false);$('download').hidden=true;$('placeholder').hidden=false
 $('script').replaceChildren();$('title').textContent='';statusText('')
}
let castMembers=[],availability={},themes=[]
const labelDecision=value=>({diterima:'Diterima',ditolak:'Ditolak'})[value]||'Obrolan'
function updatePick(decision){
 const group=themes[$('theme').selectedIndex]
 const byIndex=new Map(castMembers.flatMap(a=>a.comments.map(c=>[c.index,c])))
 const titles=new Map(group.picks.map(p=>[p.index,p.title]))
 const ordered=[...titles.keys(),...group.indices.filter(i=>!titles.has(i))]
 $('pick').replaceChildren(...ordered.map(i=>{
  const c=byIndex.get(i)
  return new Option(labelDecision(c.decision)+' · '+(titles.get(i)||'#'+(i+1))+' · '+c.name,i)
 }))
 if(decision){
  const best=ordered.find(i=>byIndex.get(i).decision===decision)
  if(best!=null)$('pick').value=best
 }
 $('pick').onchange=()=>{$('quote').textContent='“'+byIndex.get(Number($('pick').value)).text+'”'}
 $('pick').onchange()
}
$('theme').onchange=()=>updatePick()
function showEpisode(){
 if(running||automatic||!themes.length)return
 const index=Number($('pick').value)
 const actor=castMembers.find(a=>a.comments.some(c=>c.index===index))
 $('actor').value=actor.actor
 comments()
 $('anchor').value=index
 $('limit').value='1';$('ai').value='local';$('plot').value='auto';$('place').value='auto'
 directorInfo()
 $('settings').requestSubmit()
 $('screen').scrollIntoView({block:'nearest'})
}
$('watch').onclick=showEpisode
function linkedEpisode(){
 const link=location.hash.match(/^#populer-([a-z]+)(?:-(diterima|ditolak))?$/)
 if(!link)return
 const index=themes.findIndex(g=>link[1]===g.key)
 if(index<0||running||automatic)return
 $('theme').selectedIndex=index
 updatePick(link[2])
 showEpisode()
}
function directorInfo(){
 const local=$('ai').value==='local',free=$('plot').value==='auto'
 const custom=$('session').value==='demo-custom'
 $('sampleBox').hidden=!custom
 $('sample').required=custom
 for(const field of ['actor','anchor','limit'])$(field).parentElement.hidden=custom
 $('briefBox').hidden=local||!free
 const replay=['demo-bakso','demo-kite'].includes($('session').value)&&free
 $('aiInfo').textContent=local
   ?(replay?'Putar ulang adegan buatan Gemini tanpa memakai kuota.':'Pilih OpenAI atau Gemini dan alur Otomatis untuk membuat gerakan baru. Lokal memakai alur bawaan.')
   :!availability[$('ai').value]?($('ai').value==='openai'?'Isi OPENAI_API_KEY di .env dan mulai ulang server.':'Periksa kunci dan kuota Gemini di panel.')+' Alur lokal dipakai jika AI gagal.'
   :free?'AI membuat adegan, gerak tubuh, benda dan kamera dari komentar.':'AI menulis narasi untuk alur pilihan. Pilih Otomatis untuk gerakan baru.'
 $('privacy').hidden=local
 $('privacy').textContent=(free?'Komentar, profesi, dan arahan tambahan':'Hingga 60 komentar dan jawaban')+' dikirim ke penyedia pilihan. Bisa memakai kuota.'
}
function comments(){
 const id=Number($('actor').value)
 const items=castMembers.filter(a=>!id||a.actor===id).flatMap(a=>a.comments).sort((a,b)=>a.index-b.index)
 $('anchor').replaceChildren(new Option('Otomatis',''),...items.map(c=>new Option('#'+(c.index+1)+' • '+labelDecision(c.decision)+' • '+c.name+' — '+c.text,c.index)))
}
async function cast(){
 invalidate()
 directorInfo()
 const session=$('session').value
 $('popular').hidden=true
 themes=[]
 // Read the cast after the ranking so a newly finished LIVE turn always
 // has a corresponding actor when the two requests straddle an append.
 const groups=session.startsWith('demo')?[]:await post('popular',{session})
 const actors=await post('cast',{session})
 if(session!==$('session').value)return
 castMembers=actors
 $('actor').replaceChildren(new Option('Otomatis • alur terpilih','0'),...actors.map(a=>new Option(a.name+' • '+a.count+' giliran (#'+a.actor+')',a.actor)))
 comments()
 themes=groups
 if(groups.length){
  $('summary').textContent=groups.length+' tema dengan minimal 3 komentar per tema. Urutan berdasarkan jumlah komentar.'
  $('theme').replaceChildren(...groups.map(g=>new Option(g.label+' · '+g.indices.length+' komentar · '+g.actors+' penonton',g.key)))
  updatePick()
  $('popular').hidden=false
 }
}
window.startFilm=async render=>{
 drawScene=render
 try{
  const {sessions,error,places,openai,gemini,characters:options=[]}=await post('list')
  characters=options
  characters.forEach(({name,title},i)=>$('character').add(new Option(name+' · '+title,i)))
  availability={openai,gemini}
  $('autoAI').replaceChildren(...Array.from($('ai').options,o=>new Option(o.text,o.value)))
  for(const {id,name} of places)$('place').add(new Option(name,id))
  if(places.some(p=>p.id===location.hash.slice(1)))$('place').value=location.hash.slice(1)
  $('session').replaceChildren(...sessions.map(f=>new Option('LIVE • '+new Date(Number(f.slice(0,13))).toLocaleString('id-ID'),f)),new Option('Contoh polisi • Bima','demo-police'),new Option('Contoh satpam • Dimas','demo-guard'),new Option('Contoh simulasi • Rara','demo'))
  $('session').add(new Option('Contoh AI Director • Bakso keliling','demo-bakso'))
  $('session').add(new Option('Contoh AI Director • Layang-layang','demo-kite'))
  $('session').add(new Option('Contoh 3D • Naik becak','demo-becak'))
  $('session').add(new Option('Coba komentar sendiri','demo-custom'))
  function selectDemo(){
   if(running||automatic||!['#demo-guard','#demo-police','#demo-bakso','#demo-kite','#demo-becak','#demo-custom'].includes(location.hash))return false
   $('session').value=location.hash.slice(1)
   $('ai').value='local';$('plot').value='auto';$('place').value='auto'
   return true
  }
  selectDemo()
  window.addEventListener('hashchange',()=>{
   if(selectDemo()){
    $('settings').scrollIntoView({block:'start'})
    cast().catch(e=>statusText(e.message))
   }else linkedEpisode()
  })
  await cast()
  await refreshFilms()
  statusText(error||(!sessions.length?'Belum ada arsip LIVE. Coba simulasi Dimas atau Rara.':''))
  linkedEpisode()
 }catch(e){statusText(e.message)}
}
$('character').onchange=()=>{
 if(!movie||running||automatic)return
 $('download').hidden=true
 frame(Number($('scrub').value))
 statusText('Karakter diperbarui. Ekspor MP4 untuk menyimpan versi ini.')
}
function cycleCharacter(step){
 const picker=$('character')
 picker.selectedIndex=(picker.selectedIndex+step+picker.length)%picker.length
 picker.onchange()
}
$('prevCharacter').onclick=()=>cycleCharacter(-1)
$('nextCharacter').onclick=()=>cycleCharacter(1)
$('session').onchange=()=>cast().catch(e=>statusText(e.message))
$('actor').onchange=()=>{invalidate();comments()}
for(const id of ['anchor','limit','ai','place','plot'])$(id).onchange=()=>{invalidate();directorInfo()}
for(const id of ['sample','brief'])$(id).oninput=invalidate
$('settings').onsubmit=async e=>{
 e.preventDefault();invalidate();busy(true)
 statusText($('ai').value!=='local'&&$('plot').value==='auto'?'AI Director sedang menyusun gerakan, kamera, dan narasi…':'Menyiapkan adegan dan suara…')
 try{
  const anchor=$('anchor').value
  movie=await post('prepare',{session:$('session').value,place:$('place').value,actor:Number($('actor').value),anchor:anchor===''?null:Number(anchor),limit:Number($('limit').value),plot:$('plot').value,provider:$('ai').value,sample:$('sample').value,brief:$('brief').value})
  audio.src='/story/audio/'+movie.id
  $('title').textContent=movie.title
  $('scrub').max=movie.duration
  $('placeholder').hidden=true
  for(const s of movie.shots){
   const li=document.createElement('li'),b=document.createElement('b')
   b.textContent=clockText(s.start)+'  '+({open:'Narator',guest:s.p.gift?'Narator':s.p.name,mayor:'Wali kota',action:'Adegan',end:'Narator'})[s.type]
   if(s.type==='drama')b.textContent=clockText(s.start)+'  '+s.site.name+' · '+(s.speaker||'Dramatisasi')
   if(s.type==='guest')b.textContent+=' · '+(movie.plot?'Kantor Wali Kota':s.site.name)
   li.style.cursor='pointer';li.tabIndex=0;li.title='Lihat adegan'
   const jump=()=>{if(!movie||running||automatic)return;pause();audio.currentTime=s.start+.5;frame(audio.currentTime)}
   li.onclick=jump;li.onkeydown=e=>{if(e.key==='Enter')jump()}
   li.append(b,s.text||(s.decision?'Lamaran '+s.decision:s.p.title||'Reaksi karakter'));$('script').append(li)
   if(s.motion){
    const info=document.createElement('small')
    const count=s.motion.people.reduce((n,person)=>n+person.keys.length,0)
    const objects=[...new Set(s.motion.items.map(i=>i.model))]
    info.textContent=[s.motion.people.length+' tokoh',count+' pose',...objects].join(' · ')
    li.append(info)
   }
  }
  frame(.6)
  statusText(movie.source+(movie.muted?' • Sebagian suara Andika tidak tersedia. Subtitle tetap tampil.':' • Periksa dialog sebelum mengekspor.'))
 }catch(e){movie=null;statusText(e.message)}
 finally{busy(false)}
}
function preview(){
 if(!movie||audio.paused)return
 frame(audio.currentTime);requestAnimationFrame(preview)
}
$('play').onclick=async()=>{
 if(!audio.paused)return pause()
 try{await audio.play();$('play').textContent='Jeda';preview()}catch{statusText('Audio gagal dimuat. Susun ulang cerita.')}
}
audio.onended=()=>{pause();frame(.6);audio.currentTime=0}
$('scrub').oninput=e=>{pause();audio.currentTime=Number(e.target.value);frame(audio.currentTime)}
$('cancel').onclick=()=>{cancelled=true;if(automatic)stopAuto()}
$('export').onclick=()=>exportFilm(false)
async function exportFilm(auto){
 pause();busy(true);cancelled=false
 let job
 $('download').hidden=true;$('cancel').hidden=$('progress').hidden=false
 try{
  job=await post('start',{movie:movie.id})
  $('progress').max=job.frames
  for(let i=0;i<job.frames;i++){
   if(cancelled)throw Error('Ekspor dibatalkan.')
   frame(i/job.fps)
   const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94))
   if(!jpg)throw Error('Gagal mengambil gambar.')
   await post('frame/'+job.id+'/'+i,jpg)
   if(auto)await new Promise(resolve=>setTimeout(resolve,40))
   $('progress').value=i+1
   statusText('Mengekspor '+Math.round(100*(i+1)/job.frames)+'% • Biarkan tab terbuka.')
  }
  const file=await post('finish',{id:job.id})
  $('download').href=file.url;$('download').hidden=false;statusText('Tersimpan di '+file.file)
  await refreshFilms(!auto)
 }catch(e){
  if(job)await post('cancel',{id:job.id}).catch(()=>{})
  if(auto)throw e
  statusText(e.message)
 }finally{
  $('cancel').hidden=$('progress').hidden=true
  if(auto){movie=null;$('placeholder').hidden=false}
  else{audio.currentTime=0;frame(.6)}
  busy(false)
 }
}

function stopAuto(reason='Mati'){
 automatic=false
 clearTimeout(autoTimer)
 $('auto').textContent='Aktifkan'
 $('autoStatus').textContent=reason
 busy(running)
}
async function checkLive(){
 if(!automatic||running)return
 busy(true)
 try{
  const plan=await post('auto',{provider:$('autoAI').value})
  if(!automatic)return
  if(plan.wait)$('autoStatus').textContent=plan.wait
  else{
   movie=plan
   $('placeholder').hidden=true
   $('autoStatus').textContent='Merender '+plan.title+' • '+plan.source
   await exportFilm(true)
   if(automatic)$('autoStatus').textContent='Klip siap ditinjau di Film tersimpan. '+plan.source
  }
 }catch(e){stopAuto('Otomatis berhenti. '+e.message)}
 finally{
  busy(false)
  if(automatic)autoTimer=setTimeout(checkLive,15000)
 }
}
$('auto').onclick=()=>{
 if(automatic){cancelled=true;stopAuto();return}
 if(running||!drawScene)return
 invalidate()
 automatic=true
 $('auto').textContent='Hentikan'
 $('autoStatus').textContent='Memeriksa sesi LIVE…'
 checkLive()
}

let films=[],canSend=false,editing=false
function selected(){return films.find(f=>f.id===$('films').value)}
const draftLabels={
 PROCESSING_UPLOAD:'Video dikirim. Tunggu TikTok memprosesnya.',
 SEND_TO_USER_INBOX:'Buka notifikasi TikTok di HP untuk menyelesaikan posting.',
 PUBLISH_COMPLETE:'TikTok mengonfirmasi video telah dipublikasikan.',
 FAILED:'Pemrosesan TikTok gagal. Periksa akun sebelum mencoba lagi.'
}
function reviewControls(){
 const item=selected()
 if(!item)return
 const sent=!!item.status&&item.status!=='FAILED'
 const allowed=canSend&&!item.demo&&!sent
 for(const key of ['films','caption','saveCaption','consent','checkDraft'])$(key).disabled=editing
 $('sendDraft').hidden=$('approval').hidden=!allowed
 $('sendDraft').disabled=editing||!allowed||!$('consent').checked
 $('checkDraft').hidden=!sent||item.status==='PUBLISH_COMPLETE'
 $('tokenInfo').textContent=item.demo?'Contoh simulasi hanya tersedia untuk ditinjau di PC.':
  !canSend?'Token TikTok video.upload belum disetel. Unduh MP4 dan salin teks untuk unggahan manual.':
  'TikTok menerima videonya saja. Salin teks dan tempel di aplikasi TikTok sebelum memposting.'
}
function review(){
 const item=selected()
 if(!item)return
 const url='/story/film-'+item.id+'.mp4'
 $('video').src=url
 $('getVideo').href=url
 $('filmInfo').textContent=item.title+(item.muted?' • Ada dialog tanpa suara.':'')
 $('caption').value=item.caption
 $('reviewStatus').textContent=draftLabels[item.status]||''
 $('consent').checked=false
 reviewControls()
}
async function refreshFilms(newest=false){
 const library=await post('library')
 const old=$('films').value
 films=library.films
 canSend=library.ready
 $('filmTotal').textContent='Film tersimpan ('+films.length+')'
 $('review').hidden=!films.length
 $('films').replaceChildren(...films.map(f=>new Option(new Date(f.created).toLocaleString('id-ID')+' • '+(f.demo?'Contoh':f.auto?'Otomatis':'Manual')+' • '+f.title,f.id)))
 if((!newest||editing)&&films.some(f=>f.id===old))$('films').value=old
 else review()
 if(newest)$('library').open=true
}
$('films').onchange=review
$('consent').onchange=reviewControls
$('copyCaption').onclick=async()=>{
 try{await navigator.clipboard.writeText($('caption').value);$('reviewStatus').textContent='Teks disalin.'}
 catch{$('caption').select();$('reviewStatus').textContent='Tekan Ctrl+C untuk menyalin.'}
}
async function updateFilm(kind){
 const item=selected()
 if(!item||editing)return
 editing=true;reviewControls()
 $('reviewStatus').textContent='Memproses…'
 try{
  const result=await post(kind,{id:item.id,caption:$('caption').value,consent:kind==='draft'&&$('consent').checked})
  Object.assign(item,result)
  $('reviewStatus').textContent=kind==='caption'?'Teks tersimpan.':draftLabels[item.status]||'Cek kembali dalam beberapa saat.'
 }catch(e){$('reviewStatus').textContent=e.message}
 finally{editing=false;$('consent').checked=false;reviewControls()}
}
$('saveCaption').onclick=()=>updateFilm('caption')
$('sendDraft').onclick=()=>updateFilm('draft')
$('checkDraft').onclick=()=>updateFilm('draftStatus')
