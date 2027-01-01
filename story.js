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
 ctx.font='800 '+size+'px "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif'
 const rows=[]
 let current=''
 for(const word of String(str||'').trim().split(/\s+/).filter(Boolean)){
  const next=(current+' '+word).trim()
  if(ctx.measureText(next).width>width&&current){rows.push(current);current=word}
  else current=next
 }
 if(current)rows.push(current)
 return rows
}
function rrect(x,y,w,h,r){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r)
}
function pill(text,x,y,size,bg,fg,border,dotColor){
 ctx.font='800 '+size+'px "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif'
 const padX=26,dotGap=dotColor?26:0
 const tw=Math.min(760,ctx.measureText(text).width)
 const w=tw+padX*2+dotGap,h=size+26
 ctx.save()
 ctx.shadowColor='rgba(4,14,22,.35)';ctx.shadowBlur=18;ctx.shadowOffsetY=6
 rrect(x-w/2,y-h/2,w,h,h/2)
 ctx.fillStyle=bg;ctx.fill()
 if(border){ctx.lineWidth=2.5;ctx.strokeStyle=border;ctx.stroke()}
 ctx.shadowColor='transparent'
 if(dotColor){
  ctx.beginPath();ctx.arc(x-w/2+padX+6,y,7,0,Math.PI*2)
  ctx.fillStyle=dotColor;ctx.fill()
 }
 ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText(text,x+dotGap/2,y+1,tw)
 ctx.restore()
 return h
}
function commentCard(p,y,alpha,slideY=0){
 if(!p?.comment||alpha<=.01)return 0
 const q='“'+p.comment+'”'
 const rows=lines(q,32,620).slice(0,2)
 const h=64+rows.length*40,w=804,x=540-w/2,top=y+slideY
 const hue=['#e05a47','#00897b','#7c52d1','#2179cc','#d97b18','#c43d73'][Number(p.id||0)%6]
 ctx.save()
 ctx.globalAlpha=alpha
 ctx.shadowColor='rgba(6,18,28,.38)';ctx.shadowBlur=28;ctx.shadowOffsetY=10
 rrect(x,top,w,h,24)
 ctx.fillStyle='rgba(255,252,244,.96)';ctx.fill()
 ctx.shadowColor='transparent'
 ctx.save();rrect(x,top,w,h,24);ctx.clip()
 ctx.fillStyle=hue;ctx.fillRect(x,top,12,h)
 ctx.restore()
 ctx.lineWidth=2;ctx.strokeStyle='rgba(16,42,56,.12)';rrect(x,top,w,h,24);ctx.stroke()
 // Avatar badge
 const ax=x+56,ay=top+h/2
 ctx.beginPath();ctx.arc(ax,ay,28,0,Math.PI*2);ctx.fillStyle=hue;ctx.fill()
 const initial=Array.from(String(p.name||'P').replace(/^[^\p{L}\p{N}]+/u,'')||'P')[0].toUpperCase()
 ctx.fillStyle='#fffaf0';ctx.font='900 28px "Segoe UI", -apple-system, sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(initial,ax,ay+1)
 // Viewer label & comment
 ctx.textAlign='left';ctx.textBaseline='middle'
 ctx.fillStyle='#00756b';ctx.font='800 22px "Segoe UI", -apple-system, sans-serif'
 ctx.fillText('KOMENTAR PENONTON  •  '+String(p.name||'Penonton').slice(0,22),x+102,top+30,668)
 ctx.fillStyle='#132b36';ctx.font='800 32px "Segoe UI", -apple-system, sans-serif'
 rows.forEach((row,i)=>ctx.fillText(row,x+102,top+70+i*40,668))
 ctx.restore()
 return h
}
function subtitleCard(text,u,speakerLabel,speakerColor,activeColor){
 const size=46,maxW=728,lineH=58
 const all=lines(text,size,maxW)
 // Keep up to 3 lines in one card so short endings never dangle awkwardly.
 const pages=[]
 if(all.length<=3)pages.push(all)
 else{
  for(let i=0;i<all.length;i+=2)pages.push(all.slice(i,i+2))
  if(pages.length>1&&pages.at(-1).length===1&&pages.at(-1)[0].split(/\s+/).length<=2){
   pages[pages.length-2].push(pages.pop()[0])
  }
 }
 const weights=pages.map(pg=>Math.max(12,pg.join(' ').length))
 const totalW=weights.reduce((a,b)=>a+b,0)
 const speechU=Math.min(1,Math.max(0,(u-.04)/.88))
 let acc=0,pgIdx=pages.length-1,localU=1
 for(let i=0;i<pages.length;i++){
  const span=weights[i]/totalW
  if(speechU<=acc+span||i===pages.length-1){
   pgIdx=i;localU=Math.min(1,Math.max(0,(speechU-acc)/Math.max(.001,span)));break
  }
  acc+=span
 }
 const visible=pages[pgIdx]
 const wordsTotal=visible.reduce((n,row)=>n+row.split(/\s+/).length,0)
 const activeWords=Math.max(1,Math.ceil(localU*wordsTotal))
 const padX=36,padY=26
 const boxW=804,boxH=visible.length*lineH+padY*2
 const boxX=540-boxW/2,boxY=1470-boxH/2
 const pop=Math.min(1,u*7),scale=.96+.04*pop
 ctx.save()
 ctx.translate(540,boxY+boxH/2);ctx.scale(scale,scale);ctx.translate(-540,-(boxY+boxH/2))
 ctx.globalAlpha=Math.min(1,u*8)
 ctx.shadowColor='rgba(4,12,20,.45)';ctx.shadowBlur=28;ctx.shadowOffsetY=10
 rrect(boxX,boxY,boxW,boxH,28)
 ctx.fillStyle='rgba(10,25,36,.84)';ctx.fill()
 ctx.lineWidth=2.5;ctx.strokeStyle='rgba(255,255,255,.15)';ctx.stroke()
 ctx.shadowColor='transparent'
 if(speakerLabel){
  ctx.font='800 24px "Segoe UI", -apple-system, sans-serif'
  const sw=Math.min(460,ctx.measureText(speakerLabel).width)+36,sh=38
  rrect(boxX+28,boxY-sh/2,sw,sh,sh/2)
  ctx.fillStyle=speakerColor;ctx.fill()
  ctx.fillStyle='#0d222c';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(speakerLabel,boxX+28+sw/2,boxY+1,sw-20)
 }
 ctx.font='800 '+size+'px "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif'
 ctx.textBaseline='middle'
 let seen=0
 visible.forEach((row,ri)=>{
  const words=row.split(/\s+/)
  const y=boxY+padY+(ri+.5)*lineH
  const totalRowW=ctx.measureText(row).width
  const fit=totalRowW>maxW?maxW/totalRowW:1
  ctx.save()
  ctx.translate(540,y);ctx.scale(fit,1)
  let cx=-totalRowW/2
  const spaceW=ctx.measureText(' ').width
  ctx.textAlign='left'
  for(const w of words){
   seen++
   const ww=ctx.measureText(w).width
   ctx.fillStyle=seen<=activeWords?activeColor:'#fffdf8'
   ctx.fillText(w,cx,0)
   cx+=ww+spaceW
  }
  ctx.restore()
 })
 ctx.restore()
}
function decisionStamp(decision,u,t){
 const ok=decision==='diterima'
 if(ok){
  const palette=['#ffcf49','#4ee8c8','#ff6b81','#fff6dc','#38bdf8']
  for(let i=0;i<44;i++){
   const p=((u*1.25+i*.07)%1)
   const cx=70+((i*173)%940)+Math.sin(t*5+i)*26
   const cy=140+p*1580
   ctx.save();ctx.translate(cx,cy);ctx.rotate(t*4+i*1.3)
   ctx.globalAlpha=Math.sin(p*Math.PI)*.92
   ctx.fillStyle=palette[i%palette.length]
   ctx.fillRect(-10,-6,20,12)
   ctx.restore()
  }
 }
 const enter=Math.min(1,Math.max(0,(u-.06)/.24))
 if(enter<=0)return
 const bounce=enter<1?1.35-.35*enter+.18*Math.sin(enter*Math.PI):1
 const w=680,h=124,y=320
 ctx.save()
 ctx.translate(540,y);ctx.rotate(ok?-.04:.04);ctx.scale(bounce,bounce)
 ctx.shadowColor='rgba(4,12,20,.45)';ctx.shadowBlur=30;ctx.shadowOffsetY=10
 rrect(-w/2,-h/2,w,h,24)
 ctx.fillStyle=ok?'rgba(9,94,86,.94)':'rgba(153,27,54,.94)';ctx.fill()
 ctx.lineWidth=5;ctx.strokeStyle=ok?'#83f9c3':'#ff9aa2';ctx.stroke()
 ctx.shadowColor='transparent'
 ctx.fillStyle='#fffdf5';ctx.font='900 46px "Segoe UI", -apple-system, sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText(ok?'✓  LAMARAN DITERIMA':'✕  LAMARAN DITOLAK',0,2,w-48)
 ctx.restore()
}
function frame(t){
 const idx=movie.shots.findIndex(s=>t<s.start+s.duration)
 const shot=movie.shots[idx<0?movie.shots.length-1:idx]
 const prevShot=idx>0?movie.shots[idx-1]:null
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
  eye=[3.3-2.6*ease,6.5-3.2*ease,11.6-3.8*ease];target=[-.55,.95,.65];age=1.2*ease
 }else if(type==='guest'){
  eye=[-1.22+.3*ease,2.04,3.26-.22*ease];target=[-.11,1.28,0]
 }else if(type==='mayor'){
  eye=[.5-.24*ease,1.96,-.76+.22*ease];target=[-1.36,1.25,2.25];age=2.33+4.42*u
 }else if(type==='action'){
  age=effect?8.16+u*(effect==='zap'?2.74:1.78):6.86+u*1.55
  const rise=['rocket','kick','ghost'].includes(effect)?Math.max(0,(u-.24)/.76):0
  const height=effect==='rocket'?11*rise*rise:effect==='kick'?15*rise-6*rise*rise:9*rise*rise
  const dx=effect==='kick'?2*rise:effect==='rocket'?-1.17*rise*rise:0
  eye=[3.6+dx,2.75+height*.8,5+ease];target=[-.5+dx,1.22+height,.65]
 }else{
  eye=[3.7+ease*2,3.2+ease*2.8,6.8+ease*3.8];target=[-.62,.95,1]
 }
 const costume=automatic?null:characters[$('character').value]
 const site=shot.site||movie.site
 const moodSky=/hantu|lentera|malam/i.test(movie.title||'')?'twilight':['pantai','marina','kafe'].includes(site?.id)?'sunset':'day'
 const state={costume,moodSky,shot:{eye,target,type},queue:type==='end'&&effect?[]:[p],mayor:p.mayor||'Bu Sari',mayorCrowned:p.mayorCrowned}
 state.inCity=!!site&&site.id!=='kantor'
 if(shot.motion)state.motion={shot,u,models:shot.models??movie.models}
 else if(type==='drama')stageAction(state,shot,u,shot.plot??movie.plot)
 const onSite=!movie.plot&&site&&site.id!=='kantor'&&(type==='open'||type==='guest'||(type==='end'&&!effect))
 if(onSite){
  const {x,z}=site,talking=type==='guest',outro=type==='end'
  const zoom=outro?1-ease:ease
  state.shot.eye=talking?[x-.38+ease*.45,1.98,z+3.65]:[x+1.1-zoom,4.2-zoom*1.7,z+8.8-zoom*2.9]
  state.shot.target=[x,talking?1.32:2.02,z]
  state.queue=[]
  state.explore={x,z:talking?z:z-1.65+u*1.8,angle:talking?-.09:0,step:talking?0:Math.sin(t*9),id:p.id,crowned:p.crowned,talking}
 }
 const fx=p.gift==='parade'&&type==='action'?{kind:'parade',time:(20+shot.start)*1000}:null
 ctx.drawImage(drawScene(state,20+t,age,fx),0,0,1080,1920)
 // Filmic top/bottom scrim & soft vignette
 const shade=ctx.createLinearGradient(0,0,0,1920)
 shade.addColorStop(0,'rgba(8,22,32,.52)');shade.addColorStop(.18,'rgba(8,22,32,.08)')
 shade.addColorStop(.64,'rgba(8,22,32,0)');shade.addColorStop(1,'rgba(6,18,28,.76)')
 ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1920)

 // Top location pill (cleanly above 3D signboards)
 const locName=shot.beat==='arrive'||type==='guest'||type==='mayor'||type==='action'||(type==='end'&&!onSite)?'KANTOR WALI KOTA':(site?.name||'KOTA TELUK').toUpperCase()
 const hookP=movie.shots.find(s=>s.p?.comment&&!s.p.gift)?.p
 const showHook=(type==='drama'||type==='open')&&t<3.5&&hookP
 const badgeKind=showHook&&movie.title?movie.title.toUpperCase():type==='drama'?(movie.demo?'CONTOH':'DRAMATISASI'):type==='guest'||type==='mayor'?'BALAI KOTA':type==='action'?'KEPUTUSAN':'KOTA TELUK'
 pill(locName+'  •  '+badgeKind,540,76,25,'rgba(11,29,40,.86)','#fff7dc','rgba(255,218,114,.48)',type==='action'?'#83f9c3':'#ffda72')

 // First 3.5s viral comment hook card
 if(showHook){
  const alpha=Math.min(1,t/.32,Math.max(0,(3.5-t)/.4))
  const slide=(1-Math.min(1,t/.32))*-28
  commentCard(hookP,130,alpha,slide)
 }else if(type==='drama'&&shot.start===0&&movie.title){
  pill(movie.title,540,154,32,'rgba(12,34,46,.88)','#ffda72','rgba(114,222,190,.55)')
 }else if(type==='guest'&&p?.comment){
  const alpha=Math.min(1,u*6,Math.max(0,(1-u)*6))
  commentCard(p,130,alpha,(1-Math.min(1,u*6))*-22)
 }

 if(type==='action'&&shot.decision)decisionStamp(shot.decision,u,t)

 if(type==='end'){
  const pop=Math.min(1,u*5)
  ctx.save();ctx.globalAlpha=pop
  pill('KOTA TELUK 3D',540,210,44,'rgba(11,29,40,.9)','#ffda72','rgba(255,218,114,.65)')
  pill('Komen profesi kamu di bawah!',540,294,28,'rgba(114,222,190,.96)','#0e2830',null)
  ctx.restore()
 }

 if(text){
  const speakerLabel=shot.speaker?shot.speaker.toUpperCase():type==='mayor'?'WALI KOTA':type==='guest'&&!p.gift?String(p.name||'PENONTON').slice(0,20).toUpperCase():''
  const speakerColor=type==='mayor'?'#ffcf5c':type==='guest'?'#72debe':'#ffda72'
  const activeColor=type==='mayor'?'#ffe484':'#ffd866'
  subtitleCard(text,u,speakerLabel,speakerColor,activeColor)
 }

 // Top progress bar
 ctx.fillStyle='rgba(10,24,34,.38)';ctx.fillRect(0,0,1080,8)
 const prog=ctx.createLinearGradient(0,0,1080,0)
 prog.addColorStop(0,'#49e3c4');prog.addColorStop(1,'#ffd166')
 ctx.fillStyle=prog;ctx.fillRect(0,0,1080*Math.min(1,Math.max(0,t/Math.max(.1,movie.duration))),8)

 // Smooth act dip transition & movie fade-in/out
 const actChange=prevShot&&prevShot.type!==type
 const dip=actChange&&local<.14?(1-local/.14)*.42:0
 const fade=Math.max(dip,1-t/.35,1-(movie.duration-t)/.52)
 if(fade>0){ctx.fillStyle='rgba(6,18,24,'+Math.min(1,fade)+')';ctx.fillRect(0,0,1080,1920)}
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
