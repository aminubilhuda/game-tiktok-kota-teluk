import {wardrobe} from './residents.mjs'
import {randomUUID,createHash} from 'node:crypto'
import {join} from 'node:path'
import {homedir} from 'node:os'
import {mkdirSync,appendFileSync,readFileSync,readdirSync,createReadStream,existsSync,statSync} from 'node:fs'
import {writeFile,rename,unlink} from 'node:fs/promises'
import {execFile,spawn} from 'node:child_process'
import {promisify} from 'node:util'
import {once} from 'node:events'
import {fileURLToPath} from 'node:url'
import {andika} from './andika.mjs'
import {library,captionFor} from './highlights.mjs'
import {places,locations} from './atlas.mjs'
import {direct,stagePlan} from './director.mjs'
import {compileFilm} from './screenplay.mjs'
import {foley,mixScore} from './story-sound.mjs'
import {popular} from './popular.mjs'
import {cleanComment,spokenName} from './conversation.mjs'
import {verdict} from './verdict.mjs'

const run=promisify(execFile)
const ffmpegBin=process.platform==='darwin'
 ?(['/opt/homebrew/bin/ffmpeg','/usr/local/bin/ffmpeg'].find(p=>existsSync(p))||'ffmpeg')
 :'ffmpeg'
const example=[
 {name:'Rara',actor:1,id:25,job:'pilot',comment:'Pak, aku mau jadi pilot!',line:'Pilot? Coba terbang dulu. Tanpa pesawat!',effect:'rocket',emotion:'jahil'},
 {name:'Rara',actor:1,id:25,job:'pilot',comment:'Pak, yang tadi itu roket. Aku mau bawa pesawat!',line:'Baik, kamu diterima. Tapi roketnya parkir di luar, ya!',emotion:'tertawa'}
]
const outcomes={ghost:'dijemput hantu',kick:'terpental ke langit',zap:'kesetrum',rocket:'meluncur bersama roket',ufo:'terangkat oleh UFO'}
export function ending(p){
 if(p.gift)return p.name+' mendapat sambutan dan mahkota emas.'
 if(verdict(p)==='ditolak')return 'Lamaran '+p.name+' ditolak. Ia '+outcomes[p.effect]+'.'
 if(p.ride||p.effect)return p.name+' '+outcomes[p.ride||p.effect]+'.'
 if(p.chat)return 'Begitulah obrolan '+p.name+' di Kota Teluk.'
 if(p.job&&!/^warga\b/i.test(p.job))return 'Akhirnya, '+p.name+' diterima sebagai '+p.job+' di Kota Teluk.'
 return 'Akhirnya, '+p.name+' diterima menjadi warga Kota Teluk.'
}
export function choose(rows,actor,limit,anchor){
 if(anchor!=null){
  const first=rows[anchor]
  if(!Number.isInteger(anchor)||!first?.comment||first.gift||(actor&&actor!==first.actor))throw Error('Komentar tidak cocok dengan tokoh. Pilih ulang komentar.')
  return rows.slice(anchor).filter(p=>p.actor===first.actor).slice(0,limit)
 }
 const matching=rows.filter(p=>!actor||p.actor===actor)
 const groups=new Map()
 for(const p of matching){
  if(!groups.has(p.actor))groups.set(p.actor,[])
  groups.get(p.actor).push(p)
 }
 const score=g=>Math.min(4,g.length)+2*Number(g.some(p=>p.effect||p.ride))+Number(g.some(p=>p.gift))+4*Number(g.some((p,i)=>p.effect&&g.slice(i+1).some(q=>!q.chat&&!q.effect)))
 const hero=[...groups.values()].sort((a,b)=>score(b)-score(a))[0]||[]
 if(hero.length<=limit)return hero
 const start=Math.max(0,hero.findIndex(p=>p.effect||p.gift))
 const from=Math.min(start,hero.length-limit)
 return hero.slice(from,from+limit)
}
const basePath=join(process.env.LOCALAPPDATA||homedir(),'KotaTeluk','Cerita')
export function archive(root=basePath){
 let actors=new Map(),file,error=''
 function reset(){actors=new Map();file=null}
 function save(p,owner,comment,state){
  if(state.demo||p.test||!owner||owner.startsWith('test:')||owner.startsWith('bot:'))return
  try{
   if(!file){
    mkdirSync(root,{recursive:true})
    file=Date.now()+'-'+randomUUID()+'.jsonl'
   }
   if(!actors.has(owner))actors.set(owner,{actor:actors.size+1,id:p.id})
   const {name,line,emotion,job,chat,effect,ride,gift,giftName,crowned}=p
   const row={...actors.get(owner),name,comment,line,emotion,job,chat,effect,ride,gift,giftName,crowned,
    mayor:state.mayor,mayorCrowned:state.mayorCrowned,time:Date.now()}
   appendFileSync(join(root,file),JSON.stringify(row)+'\n')
   error=''
  }catch{error='Arsip gagal ditulis. Periksa ruang dan izin folder Cerita.'}
 }
 function sessions(){
  if(!existsSync(root))return []
  return readdirSync(root).filter(f=>/^\d{13}-[a-f0-9-]{36}\.jsonl$/.test(f)).sort().reverse()
 }
 function read(name){
  if(name==='demo-becak')return [{name:'Dina',id:25,actor:1,chat:true,comment:'Bu, saya mau naik becak keliling Kota Teluk!',line:'Seru, kan? Coba naik lagi sore nanti, pas matahari terbenam.',emotion:'senang'}]
  if(name==='demo-kite')return [{name:'Ari',id:23,actor:1,chat:true,comment:'Bu, saya ingin menerbangkan layang-layang merah buatan sendiri untuk adik di pantai, tapi anginnya tiba-tiba berhenti!',line:'Coba ajak adikmu lagi besok. Ibu mau lihat layang-layang merahnya!',emotion:'senang'}]
  if(name==='demo-bakso')return [{name:'Bima',id:16,actor:1,job:'tukang bakso',comment:'Bu, saya mau jadi tukang bakso keliling. Kalau ada anak lapar tapi tidak punya uang, saya kasih gratis!',line:'Boleh! Kalau anaknya datang lagi, mangkuk keduanya saya yang traktir.',emotion:'senang'}]
  if(name==='demo-custom')return [{name:'Ari',id:23,actor:1,chat:true,comment:'',line:'Terima kasih sudah berbagi cerita di Kota Teluk!',emotion:'senang'}]
  if(name==='demo')return example
  if(name==='demo-guard')return [{name:'Dimas',actor:1,id:14,job:'satpam',comment:'Bu, saya mau daftar jadi satpam!',line:'Kamu yang bantu tangkap pencuri tadi? Besok pagi mulai jaga, ya!',emotion:'senang',mayor:'Bu Sari'}]
  if(name==='demo-police')return [{name:'Bima',actor:1,id:19,job:'polisi',comment:'Bu, saya mau jadi polisi lalu lintas untuk jaga persimpangan!',line:'Wah, persimpangan langsung tertib! Mulai patroli besok pagi, ya!',emotion:'senang',mayor:'Bu Sari'}]
  if(!sessions().includes(name))throw Error('Sesi tidak ditemukan.')
  return readFileSync(join(root,name),'utf8').split('\n').filter(Boolean).map(s=>JSON.parse(s))
 }
 return {save,reset,read,sessions,get current(){return file},get error(){return error}}
}
const rate=24000
async function pcm(input){
 const result=await run(ffmpegBin,['-v','error','-i',input,'-ac','1','-ar',String(rate),'-f','s16le','pipe:1'],{encoding:'buffer',windowsHide:true,timeout:20000,maxBuffer:5000000})
 return result.stdout
}
function wave(raw){
 const h=Buffer.alloc(44)
 h.write('RIFF');h.writeUInt32LE(raw.length+36,4);h.write('WAVEfmt ',8)
 h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22)
 h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*2,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34)
 h.write('data',36);h.writeUInt32LE(raw.length,40)
 return Buffer.concat([h,raw])
}
// Only substitute the name in narration templates, never in an archived comment.
export function dialogue(p,content){
 if(typeof content==='function')return {text:content(p.name),spoken:content(spokenName(p.name,'penonton ini'))}
 if(p.gift&&content===p.line){
  // Older gift replies used a truncated, partially cleaned name before the comma.
  const prefix=(cleanComment(p.name.replace(/[._0-9]+/g,' ').trim()).slice(0,16).trim()||'Kak')+', '
  if(content.startsWith(prefix))return {text:content,spoken:spokenName(p.name)+', '+content.slice(prefix.length)}
 }
 return {text:content,spoken:content}
}
async function compose(rows,root,title,demo,sites,story,choice='auto',place='auto'){
 const shots=[],chunks=[]
 let samples=0,muted=false
 const tmp=join(root,randomUUID()+'.wav')
 async function shot(type,p,content,emotion,min,fx,extra={},voiceText){
  const {text,spoken}=dialogue(p,content)
  let audio=Buffer.alloc(0)
  if(text){
   const voice=await andika(voiceText??spoken,emotion,AbortSignal.timeout(14000))
   if(voice.audio){
    await writeFile(tmp,voice.audio)
    try{audio=await pcm(tmp)}finally{await unlink(tmp).catch(()=>{})}
   }else muted=true
  }
  if(fx&&(fx==='stamp'||Object.hasOwn(outcomes,fx)))audio=await pcm(fileURLToPath(new URL('./sfx/'+fx+'.mp3',import.meta.url)))
  const lead=fx?0:Math.round(.12*rate)
  const n=Math.max(Math.ceil(min*rate),lead+audio.length/2+5280,!audio.length?Math.ceil(text.length*rate/14):0)
  shots.push({type,p,text,start:samples/rate,duration:n/rate,...extra})
  const track=Buffer.alloc(n*2)
  if(audio.length){
   const edge=Math.min(Math.round(rate*.012),Math.floor(audio.length/4))
   for(let i=0;i<edge;i++){
    const k=i/edge
    audio.writeInt16LE(Math.round(audio.readInt16LE(i*2)*k),i*2)
    const j=audio.length-2-i*2
    audio.writeInt16LE(Math.round(audio.readInt16LE(j)*k),j)
   }
   audio.copy(track,lead*2)
  }
  if(extra.beat)foley(track,extra.sound??extra.beat,rate)
  chunks.push(track)
  samples+=n
 }
 const first=rows[0],last=rows.at(-1),site=sites[0]
 const intro=name=>site.id==='kantor'?name+' datang ke kantor wali kota.':'Kisah '+name+' dimulai di '+site.name+'.'
 const hero=rows.find(p=>p.comment&&!p.gift)
 if(!story)await shot('open',first,name=>demo?'Di Kota Teluk, '+name+' punya satu impian.':intro(name),'santai',3)
 let lastPlan
 for(const [i,p] of rows.entries()){
  const decision=verdict(p)
  // Later attempts have their own decision, props and setting. Keep long
  // compilations short by showing just the turning point and its consequence.
  const take=p===hero?story:decision&&choice!=='classic'?stagePlan([p],'auto',place):null
  lastPlan=take
  if(take){
   const beats=p===hero||rows.length<=3?take.beats:take.beats.slice(-2)
   for(const {beat,min,text,spoken,emotion,speaker,site,motion,sound} of beats)
    await shot('drama',p,text,emotion,min,null,{beat,site:site||take.site,speaker,motion,sound,plot:take.kind,
     models:p===hero?undefined:take.models},spoken)
   const transition=name=>p.chat?'Tak lama kemudian, '+name+' bertemu wali kota.':
    decision==='ditolak'?'Meski gagal, '+name+' tetap mencoba mendaftar.':
    'Setelah berhasil, '+name+' datang untuk mendaftar.'
   await shot('drama',p,transition,'santai',2.6,null,{beat:'arrive',site:places[0]})
  }
  const prompt=p.gift?name=>name+' mengirim '+(p.giftName||p.job)+'.':p.comment
  if(prompt){
   await shot('guest',p,prompt,'senang',2)
   shots.at(-1).site=sites[i]
  }
  await shot('mayor',p,p.line,p.emotion,2.3)
  const effect=p.ride||p.effect
  await shot('action',p,'','santai',effect==='zap'?3.1:effect?2.6:1.65,effect||(decision==='diterima'?'stamp':null),{decision})
 }
 const hiredGuard=lastPlan?.kind==='guard'&&verdict(last)==='diterima'&&
  /\b(satpa[mn]|sat pam|security|sekuriti|petugas keamanan)\b/i.test(last.job+' '+last.comment)
 const hiredPolice=lastPlan?.kind==='police'&&verdict(last)==='diterima'&&
  /\b(polisi|polwan|lalu lintas|patroli)\b/i.test(last.job+' '+last.comment)
 if(hiredGuard||hiredPolice){
  const closing=name=>demo?(hiredPolice?'Keesokan paginya, '+name+' memulai tugas pertamanya menjaga persimpangan Kota Teluk.':'Keesokan paginya, '+name+' memulai tugas pertamanya sebagai satpam.'):ending({...last,name})
  await shot('drama',last,closing,'senang',4,null,{beat:hiredPolice?'salute':'duty',site:lastPlan.site})
 }else{
  await shot('end',last,name=>ending({...last,name}),'santai',3)
  shots.at(-1).site=sites.at(-1)
 }
 const full=Buffer.concat(chunks)
 mixScore(full,shots,rate,verdict(last)==='ditolak')
 return {title,shots,models:story?.models,muted,duration:samples/rate,audio:wave(full)}
}

export function collection(rows){
 return popular(rows).map(group=>{
  const stories=new Map()
  for(const index of group.indices){
   const row=rows[index]
   const {title}=stagePlan([row],'auto','auto')
   const decision=verdict(row)
   const score=(decision==='diterima'?6:decision?3:0)+Number(/^aku mau jadi /i.test(row.comment))+Number(row.comment.toLowerCase().endsWith('jadi '+group.label.toLowerCase()))
   const key=decision+':'+title
   if(!stories.has(key)||stories.get(key).score<score)stories.set(key,{index,title,score,decision})
  }
  const picks=[...stories.values()].sort((a,b)=>b.score-a.score||a.index-b.index)
  return {...group,picks}
 })
}

// Only the local preparation command writes previews. Changing the source
// dialogue, choreography or site invalidates that specific preview.
async function preview(row,story,sites,root,save=false){
 const hash=createHash('sha256').update(JSON.stringify([4,row,story,sites])).digest('hex')
 const dir=join(root,'Pratinjau'),file=join(dir,hash+'.json')
 if(existsSync(file)){
  try{
   const plan=JSON.parse(readFileSync(file,'utf8'))
   const audio=Buffer.from(plan.audio,'base64')
   if(audio.length===44+Math.round(plan.duration*rate)*2)return {...plan,audio}
  }catch{} // Regenerate incomplete files after an interrupted preparation.
 }
 const plan=await compose([row],root,story.title,false,sites,story)
 if(save&&!plan.muted){
  mkdirSync(dir,{recursive:true})
  await writeFile(file,JSON.stringify({...plan,audio:plan.audio.toString('base64')}))
 }
 return plan
}

export async function preparePopular(root=basePath){
 const log=archive(root)
 const session=log.sessions()[0]
 if(!session)throw Error('Belum ada arsip LIVE.')
 const rows=log.read(session)
 const picks=collection(rows).flatMap(group=>group.picks)
 async function worker(){
  while(picks.length){
   const {index,title}=picks.shift()
   const row=rows[index]
   const plan=await preview(row,stagePlan([row],'auto','auto'),locations([row],'auto'),root,true)
   console.log(title,Math.round(plan.duration)+' detik',plan.muted?'Suara belum lengkap':'Siap')
  }
 }
 await Promise.all([worker(),worker()])
}
if(import.meta.main&&process.argv.includes('--popular'))await preparePopular()

export function studio(mayor,root=basePath){
 const log=archive(root)
 const films=library(root)
 let movie,working=false,job
 const fps=24
 function abort(){
  if(!job)return
  const old=job
  job=null
  clearTimeout(old.timer)
  old.ff.kill()
  old.done.then(()=>unlink(old.partial).catch(()=>{}))
 }
 async function begin(){
  if(job||!movie||working)throw Error('Siapkan episode dahulu atau tunggu ekspor selesai.')
  const id=randomUUID(),partial=join(root,id+'.part.mp4')
  const audio=join(root,id+'.wav')
  working=true
  try{
   await writeFile(audio,movie.audio)
   const ff=spawn(ffmpegBin,['-v','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-i',audio,
    '-c:v','libx264',...(movie.auto?['-threads','2']:[]),'-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',partial],{windowsHide:true,stdio:['pipe','ignore','pipe']})
   ff.stdin.on('error',()=>{})
   ff.stderr.resume()
   const done=once(ff,'close').then(([code])=>code===0,()=>false).finally(()=>unlink(audio).catch(()=>{}))
   job={id,ff,done,partial,count:0,frames:Math.ceil(movie.duration*fps),timer:setTimeout(abort,90000)}
   return {id,frames:job.frames,fps}
  }finally{working=false}
 }
 async function route(req,res){
  const url=req.url
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Frame-Options','DENY')
  const json=(data,status=200)=>res.writeHead(status,{'Content-Type':'application/json'}).end(JSON.stringify(data))
  try{
   if(req.method==='GET'){
    if(url==='/story/residents')return json(wardrobe(log))
    if(url==='/story/action.js')return res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'}).end(readFileSync(new URL('./story-action.js',import.meta.url)))
    if(url==='/story' || url==='/story.js'){
     const js=url.endsWith('.js')
     return res.writeHead(200,{'Content-Type':js?'text/javascript':'text/html; charset=utf-8'}).end(readFileSync(new URL(js?'./story.js':'./story.html',import.meta.url)))
    }
    if(url==='/story/audio/'+movie?.id&&movie)return res.writeHead(200,{'Content-Type':'audio/wav'}).end(movie.audio)
    if(/^\/story\/film-[0-9a-f-]{36}\.mp4$/.test(url)){
     const name=url.slice(7),file=join(root,name)
     if(existsSync(file)){
      res.setHeader('Content-Type','video/mp4')
      res.setHeader('Content-Disposition','inline; filename="'+name+'"')
      res.setHeader('Cross-Origin-Resource-Policy','same-origin')
      const size=statSync(file).size
      res.setHeader('Accept-Ranges','bytes')
      const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
      const start=range?Number(range[1]):0,end=range?.[2]?Math.min(size-1,Number(range[2])):size-1
      if(start>end)return res.writeHead(416,{'Content-Range':'bytes */'+size}).end()
      if(range){
       res.statusCode=206
       res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
      }
      res.setHeader('Content-Length',end-start+1)
      const stream=createReadStream(file,{start,end})
      res.on('close',()=>stream.destroy())
      return stream.on('error',()=>res.destroy()).pipe(res)
     }
    }
    return json({},404)
   }
   if(req.method!=='POST'||req.headers.origin!=='http://'+req.headers.host)return json({},403)
   const frame=url.startsWith('/story/frame/')
   const length=Number(req.headers['content-length'])
   if(!Number.isInteger(length)||length<1||length>(frame?2000000:4096))return json({},413)
   if(req.headers['content-type']!==(frame?'image/jpeg':'application/json'))return json({},415)
   const bytes=[]
   for await(const b of req)bytes.push(b)
   const raw=Buffer.concat(bytes)
   if(frame){
    const j=job
    if(!j||url!=='/story/frame/'+j.id+'/'+j.count||j.count>=j.frames||raw[0]!==255||raw[1]!==216)return json({},409)
    j.timer.refresh()
    j.count++
    await new Promise((ok,fail)=>j.ff.stdin.write(raw,e=>e?fail(e):ok()))
    return res.writeHead(204).end()
   }
   const d=JSON.parse(raw)
   if(['/story/library','/story/caption','/story/draft','/story/draftStatus'].includes(url)){
    try{return json(await films.action(url.slice(7),d))}
    catch(e){return json({error:e.message},400)}
   }
   if(url==='/story/list'){
    const roster=wardrobe(log)
    return json({characters:roster.demo?roster.people:[...wardrobe(log,true).people,...roster.people],sessions:log.sessions(),gemini:!!mayor.status().ready,openai:!!process.env.OPENAI_API_KEY?.trim(),places:places.map(({id,name})=>({id,name})),error:process.env.STORY_RECORD==='0'?'Perekaman dinonaktifkan di .env.':log.error})
   }
   if(url==='/story/popular')return json(collection(log.read(d.session)))
   if(url==='/story/cast'){
    const rows=log.read(d.session)
    const actors=new Map()
    for(const [index,p] of rows.entries()){
     const a=actors.get(p.actor)||{actor:p.actor,count:0,comments:[]}
     if(p.comment&&!p.gift)a.comments.push({index,text:p.comment,name:p.name,decision:verdict(p)})
     a.name=p.name;a.count++;actors.set(p.actor,a)
    }
    return json([...actors.values()].sort((a,b)=>b.count-a.count))
   }
   if(url==='/story/prepare'||url==='/story/auto'){
    const auto=url==='/story/auto'
    if(working||job)return json({error:'Studio sedang bekerja.'},409)
    working=true
    try{
     let automaticRows,all
     if(auto){
      if(process.env.STORY_RECORD==='0'||log.error)return json({error:log.error||'Aktifkan STORY_RECORD di .env dahulu.'},409)
      d.session=log.current
      all=d.session?log.read(d.session):[]
      const next=films.next(d.session,all)
      if(next.wait)return json(next)
      automaticRows=next.indices.map(i=>all[i])
      d.anchor=next.indices[0]
      d.limit=2
     }
     mkdirSync(root,{recursive:true})
     await run(ffmpegBin,['-version'],{windowsHide:true,timeout:5000})
     all??=log.read(d.session)
     if(!auto&&d.session==='demo-custom'){
      if(typeof d.sample!=='string'||!d.sample.trim()||d.sample.length>240)throw Error('Tulis komentar simulasi hingga 240 karakter.')
      all[0].comment=d.sample.replace(/\s+/g,' ').trim()
     }
     const limit=[1,2,3,5,10,15].includes(d.limit)?d.limit:3
     let rows=automaticRows||choose(all,d.actor,limit,d.anchor)
     if(!rows.length)throw Error('Belum ada giliran untuk tokoh ini.')
     const candidates=automaticRows||(d.anchor!=null?choose(all,d.actor,60,d.anchor):all.filter(p=>p.actor===rows[0].actor).slice(-60))
     const provider=d.provider??(d.ai===true?'gemini':'local')
     const requested=auto?'auto':d.plot||'auto',place=auto?'auto':d.place
     const remote=['openai','gemini'].includes(provider)
     const choice=requested==='auto'&&remote?'free':requested
     const brief=!auto&&typeof d.brief==='string'?d.brief.trim().slice(0,250):''
     const {rows:selected,source,script,film}=await direct({provider,mayor,rows,candidates,limit,anchor:d.anchor!=null,choice,place,brief})
     rows=selected
     const replay=['demo-bakso','demo-kite'].includes(d.session)&&!remote&&requested==='auto'
     const story=replay?compileFilm(JSON.parse(readFileSync(new URL('./'+d.session+'.json',import.meta.url),'utf8')),place):film||stagePlan(rows,choice,place,script)
     const demo=['demo','demo-guard','demo-police','demo-custom','demo-bakso','demo-kite','demo-becak'].includes(d.session)
     const title=story?.title||(d.session==='demo'?'Rara ingin terbang':rows[0].name+' di Kota Teluk')
     const sites=locations(rows,place)
     const plan=!demo&&!remote&&story&&rows.length===1&&requested==='auto'&&place==='auto'
      ?await preview(rows[0],story,sites,root):await compose(rows,root,title,demo,sites,story,choice,place)
     const indices=rows.map(p=>all.indexOf(p))
     const caption=(story?'Dramatisasi • '+title+'\n':'')+captionFor(rows)
     movie={...plan,plot:story?.kind,site:sites[0],source:replay?'AI Director • Hasil Gemini tersimpan • Tanpa panggilan API':source,id:randomUUID(),demo,session:d.session,auto,indices,caption}
     const {audio,...meta}=movie
     return json(meta)
    }finally{working=false}
   }
   if(url==='/story/start'&&movie&&movie.id===d.movie)return json(await begin())
   if(!job||job.id!==d.id)return json({error:'Sesi render tidak aktif. Siapkan ulang episode.'},409)
   if(url==='/story/cancel'){abort();return json({})}
   if(url==='/story/finish'&&job.count===job.frames){
    const j=job
    clearTimeout(j.timer)
    j.ff.stdin.end()
    if(!await j.done||job!==j)throw Error('FFmpeg gagal membuat MP4.')
    const name='film-'+j.id+'.mp4'
    await rename(j.partial,join(root,name))
    const {title,caption,indices,session,auto,demo,muted}=movie
    await films.save({id:j.id,title,caption,indices,session,auto,demo,muted,created:Date.now()})
    if(auto)movie=null
    job=null
    return json({url:'/story/'+name,file:join(root,name)})
   }
   return json({},404)
  }catch(e){
   if(url.startsWith('/story/frame/')||url==='/story/finish')abort()
   return json({error:e.code==='ENOENT'?'FFmpeg belum tersedia di PATH.':e.message},500)
  }
 }
 return {log,route}
}
