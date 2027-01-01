import {spawn,execFileSync} from 'node:child_process'
import {existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,statSync,copyFileSync,unlinkSync,writeFileSync} from 'node:fs'
import {homedir,tmpdir} from 'node:os'
import {basename,join,resolve} from 'node:path'
import {once} from 'node:events'
import {archive} from './story.mjs'
import {stagePlan} from './director.mjs'
import {captionFor} from './highlights.mjs'

function parseArgs(argv){
 const args={out:'./video-siap-posting',all:false,limit:0,session:null,software:false}
 for(let i=0;i<argv.length;i++){
  const a=argv[i]
  if(a==='--out')args.out=argv[++i]
  else if(a==='--all')args.all=true
  else if(a==='--limit')args.limit=Math.max(0,Number(argv[++i])||0)
  else if(a==='--session')args.session=argv[++i]
  else if(a==='--software')args.software=true
  else if(a==='--help'||a==='-h'){
   console.log('Usage: node render-batch.mjs [--out dir] [--all] [--limit n] [--session file.jsonl] [--software]')
   process.exit(0)
  }
 }
 return args
}

function slug(text,max=36){
 return String(text||'')
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]+/g,'-')
  .replace(/^-+|-+$/g,'')
  .slice(0,max)
  .replace(/-+$/g,'')||'adegan'
}

function findChrome(){
 const candidates=[
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
 ]
 const found=candidates.find(p=>existsSync(p))
 if(!found)throw Error('Chrome/Edge tidak ditemukan.')
 return found
}

function probeDuration(file){
 const ffprobe=process.platform==='darwin'
  ?(['/opt/homebrew/bin/ffprobe','/usr/local/bin/ffprobe'].find(p=>existsSync(p))||'ffprobe')
  :'ffprobe'
 try{
  const out=execFileSync(ffprobe,['-v','error','-show_entries','format=duration','-of','csv=p=0',file],{encoding:'utf8',timeout:8000}).trim()
  const sec=Number(out)
  return Number.isFinite(sec)?sec.toFixed(1)+' detik':'-'
 }catch{return '-'}
}

function selectItems(rows,all){
 const matched=[]
 rows.forEach((r,idx)=>{
  if(!r?.comment||r.gift)return
  const sp=stagePlan([r],'auto','auto')
  if(!sp||sp.kind==='lost')return
  matched.push({idx,row:r,sp})
 })
 let selected=matched
 if(!all){
  const byTitle=new Map()
  for(const item of matched){
   const prev=byTitle.get(item.sp.title)
   if(!prev){
    byTitle.set(item.sp.title,item)
    continue
   }
   const prevApp=prev.row.chat===false?1:0
   const curApp=item.row.chat===false?1:0
   if(curApp>prevApp||(curApp===prevApp&&item.row.comment.length>prev.row.comment.length)){
    byTitle.set(item.sp.title,item)
   }
  }
  selected=[...byTitle.values()].sort((a,b)=>a.idx-b.idx)
 }
 return selected.map((item,i)=>({
  ...item,
  num:i+1,
  filename:`${String(i+1).padStart(2,'0')}-${slug(item.sp.title,34)}-${slug(item.row.job||item.row.comment,22)}.mp4`
 }))
}

class CDP{
 constructor(wsUrl){
  this.ws=new WebSocket(wsUrl)
  this.id=0
  this.pending=new Map()
  this.ready=new Promise((ok,fail)=>{
   this.ws.addEventListener('open',ok,{once:true})
   this.ws.addEventListener('error',()=>fail(Error('Gagal membuka WebSocket CDP')),{once:true})
  })
  this.ws.addEventListener('message',e=>{
   const msg=JSON.parse(String(e.data))
   if(msg.id&&this.pending.has(msg.id)){
    const {ok,fail}=this.pending.get(msg.id)
    this.pending.delete(msg.id)
    if(msg.error)fail(Error(msg.error.message||'CDP error'))
    else ok(msg.result)
   }
  })
 }
 async send(method,params={}){
  await this.ready
  const id=++this.id
  return new Promise((ok,fail)=>{
   this.pending.set(id,{ok,fail})
   this.ws.send(JSON.stringify({id,method,params}))
  })
 }
 async eval(expression){
  const res=await this.send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
  if(res.exceptionDetails){
   const txt=res.exceptionDetails.exception?.description||res.exceptionDetails.text||'Browser eval error'
   throw Error(txt)
  }
  return res.result?.value
 }
 close(){
  try{this.ws.close()}catch{}
 }
}

async function waitForDevTools(chrome,profileDir,timeoutMs=15000){
 const portFile=join(profileDir,'DevToolsActivePort')
 let stderrPort=null
 chrome.stderr.setEncoding('utf8')
 chrome.stderr.on('data',chunk=>{
  const m=chunk.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//)
  if(m)stderrPort=Number(m[1])
 })
 const deadline=Date.now()+timeoutMs
 while(Date.now()<deadline){
  if(chrome.exitCode!==null)throw Error('Chrome berhenti sebelum siap (exit '+chrome.exitCode+')')
  let port=stderrPort
  if(!port&&existsSync(portFile)){
   const first=readFileSync(portFile,'utf8').split('\n')[0]?.trim()
   if(/^\d+$/.test(first||''))port=Number(first)
  }
  if(port){
   try{
    const r=await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(2000)})
    if(r.ok){
     const targets=await r.json()
     const page=targets.find(t=>t.type==='page'&&t.url?.includes('/story')&&t.webSocketDebuggerUrl)
      ||targets.find(t=>t.type==='page'&&t.webSocketDebuggerUrl)
     if(page)return page.webSocketDebuggerUrl
    }
   }catch{}
  }
  await new Promise(r=>setTimeout(r,200))
 }
 throw Error('Timeout menunggu Chrome DevTools.')
}

async function main(){
 const args=parseArgs(process.argv.slice(2))
 const localAppData=process.env.LOCALAPPDATA||(process.platform==='darwin'?join(homedir(),'Library','Application Support'):homedir())
 const ceritaRoot=join(localAppData,'KotaTeluk','Cerita')
 const outDir=resolve(args.out)
 mkdirSync(outDir,{recursive:true})

 const log=archive(ceritaRoot)
 const sessionName=args.session||log.sessions()[0]
 if(!sessionName)throw Error('Belum ada arsip sesi LIVE di '+ceritaRoot)
 const allRows=log.read(sessionName)
 const fullList=selectItems(allRows,args.all)
 const items=args.limit>0?fullList.slice(0,args.limit):fullList
 console.log(`Sesi: ${sessionName}`)
 console.log(`Target render: ${items.length} video (dari ${fullList.length} terpilih) -> ${outDir}`)

 const todo=items.filter(item=>{
  const dest=join(outDir,item.filename)
  return !(existsSync(dest)&&statSync(dest).size>50000)
 })

 let server,chrome,cdp,profileDir
 try{
  if(todo.length){
   const chromeBin=findChrome()
   server=spawn(process.execPath,['server.mjs','--live'],{
    stdio:['ignore','pipe','pipe'],
    env:{...process.env,LOCALAPPDATA:localAppData,PORT:'0',TIKFINITY_URL:'ws://127.0.0.1:1/'}
   })
   let serverErr=''
   server.stderr.setEncoding('utf8')
   server.stderr.on('data',c=>{serverErr+=c})
   const [line]=await once(server.stdout,'data',{signal:AbortSignal.timeout(10000)})
   const serverUrl=line.toString().trim().replace('localtest.me','127.0.0.1')
   if(!serverUrl.startsWith('http://'))throw Error('Server gagal start: '+line+' '+serverErr)

   profileDir=mkdtempSync(join(tmpdir(),'kota-render-'))
   const glFlags=args.software
    ?['--use-gl=angle','--use-angle=swiftshader-webgl','--enable-unsafe-swiftshader']
    :['--use-gl=angle','--use-angle=metal','--enable-webgl']
   chrome=spawn(chromeBin,[
    '--headless=new',
    '--remote-debugging-port=0',
    '--window-size=1280,960',
    ...glFlags,
    '--ignore-gpu-blocklist',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
    '--user-data-dir='+profileDir,
    serverUrl+'/story'
   ],{stdio:['ignore','ignore','pipe']})

   const wsUrl=await waitForDevTools(chrome,profileDir)
   cdp=new CDP(wsUrl)
   await cdp.ready

   // Wait until /story finishes loading session list and cast
   let readyState
   const bootDeadline=Date.now()+25000
   while(Date.now()<bootDeadline){
    try{
     readyState=await cdp.eval(`(()=>{
      const st=document.getElementById('status')?.textContent||''
      if(st.includes('WebGL 2 gagal'))return {error:st}
      const sess=document.getElementById('session')
      const prep=document.getElementById('prepare')
      const anch=document.getElementById('anchor')
      if(sess&&sess.options.length>0&&prep&&!prep.disabled&&anch&&anch.options.length>1){
       return {ok:true,current:sess.value,count:anch.options.length,status:st}
      }
      return null
     })()`)
     if(readyState)break
    }catch{}
    await new Promise(r=>setTimeout(r,250))
   }
   if(!readyState)throw Error('Timeout menunggu /story siap')
   if(readyState.error)throw Error(readyState.error)

   // Ensure target session is selected
   if(readyState.current!==sessionName){
    const switched=await cdp.eval(`(async()=>{
     const sess=document.getElementById('session')
     sess.value=${JSON.stringify(sessionName)}
     if(sess.value!==${JSON.stringify(sessionName)})return {error:'Sesi tidak ada di dropdown'}
     sess.dispatchEvent(new Event('change'))
     const deadline=Date.now()+15000
     while(Date.now()<deadline){
      const anch=document.getElementById('anchor')
      if(anch&&anch.options.length>1)return {ok:true}
      await new Promise(r=>setTimeout(r,150))
     }
     return {error:'Timeout memuat cast sesi'}
    })()`)
    if(switched?.error)throw Error(switched.error)
   }

   let checkedPixels=false
   for(const item of items){
    const dest=join(outDir,item.filename)
    if(existsSync(dest)&&statSync(dest).size>50000){
     console.log(`[${String(item.num).padStart(2,'0')}/${items.length}] SKIP (sudah ada) ${item.filename}`)
     continue
    }
    const t0=Date.now()
    const payload=JSON.stringify({
     actor:String(item.row.actor),
     idx:String(item.idx),
     checkPixels:!checkedPixels
    })
    const prep=await cdp.eval(`(async()=>{
     const cfg=${payload}
     const $=id=>document.getElementById(id)
     $('actor').value=cfg.actor
     $('actor').dispatchEvent(new Event('change'))
     if(!$('anchor').querySelector('option[value="'+cfg.idx+'"]')){
      return {error:'Opsi komentar idx='+cfg.idx+' tidak ditemukan untuk actor='+cfg.actor}
     }
     $('anchor').value=cfg.idx
     $('limit').value='1'
     $('ai').value='local'
     $('plot').value='auto'
     $('place').value='auto'
     $('character').value=''
     $('plot').dispatchEvent(new Event('change'))
     $('settings').requestSubmit()
     const deadline=Date.now()+60000
     await new Promise(r=>setTimeout(r,150))
     while(Date.now()<deadline){
      const exp=$('export'),prepBtn=$('prepare'),st=$('status').textContent||''
      if(!exp.disabled)break
      if(!prepBtn.disabled&&exp.disabled&&st)return {error:'Prepare gagal: '+st}
      await new Promise(r=>setTimeout(r,200))
     }
     if($('export').disabled)return {error:'Timeout prepare: '+$('status').textContent}
     let pixelInfo=null
     if(cfg.checkPixels){
      const c=$('output'),g=c.getContext('2d')
      const samples=[]
      for(const [x,y] of [[200,400],[540,700],[540,960],[800,1100],[300,1500],[540,1700]]){
       const d=g.getImageData(x,y,1,1).data
       samples.push([d[0],d[1],d[2]])
      }
      const unique=new Set(samples.map(s=>s.join(','))).size
      pixelInfo={samples,unique}
     }
     return {ok:true,title:$('title').textContent,status:$('status').textContent,pixelInfo}
    })()`)
    if(prep?.error)throw Error(`[${item.filename}] ${prep.error}`)
    if(prep.pixelInfo){
     checkedPixels=true
     const nonBlack=prep.pixelInfo.samples.some(([r,g,b])=>r+g+b>20)
     if(!nonBlack||prep.pixelInfo.unique<2){
      throw Error('Canvas WebGL tampak hitam/kosong: '+JSON.stringify(prep.pixelInfo))
     }
    }

    const exp=await cdp.eval(`(async()=>{
     const $=id=>document.getElementById(id)
     $('export').click()
     const deadline=Date.now()+180000
     await new Promise(r=>setTimeout(r,200))
     while(Date.now()<deadline){
      const dl=$('download'),cancel=$('cancel'),expBtn=$('export'),st=$('status').textContent||''
      if(!dl.hidden&&dl.getAttribute('href'))return {ok:true,href:dl.getAttribute('href'),status:st}
      if(cancel.hidden&&!expBtn.disabled&&st&&!st.startsWith('Mengekspor'))return {error:'Export gagal: '+st}
      await new Promise(r=>setTimeout(r,250))
     }
     return {error:'Timeout export: '+$('status').textContent}
    })()`)
    if(exp?.error)throw Error(`[${item.filename}] ${exp.error}`)

    const tempName=basename(exp.href)
    const id=tempName.match(/^film-([0-9a-f-]{36})\.mp4$/)?.[1]
    if(!id)throw Error('Format file hasil export tidak dikenali: '+exp.href)
    const srcMp4=join(ceritaRoot,tempName)
    const srcJson=join(ceritaRoot,`film-${id}.json`)
    copyFileSync(srcMp4,dest)
    try{unlinkSync(srcMp4)}catch{}
    try{unlinkSync(srcJson)}catch{}
    const mb=(statSync(dest).size/(1024*1024)).toFixed(2)
    const sec=((Date.now()-t0)/1000).toFixed(1)
    console.log(`[${String(item.num).padStart(2,'0')}/${items.length}] OK ${item.filename} (${mb} MB, ${sec}s) — "${item.row.comment}"`)
   }
  }

  // Write CAPTIONS.txt for all rendered videos present in outDir
  const blocks=[`KOTA TELUK 3D — DAFTAR VIDEO SIAP POSTING\nSesi: ${sessionName}\nTotal target: ${fullList.length} video\n`]
  for(const item of fullList){
   const dest=join(outDir,item.filename)
   if(!existsSync(dest))continue
   const mb=(statSync(dest).size/(1024*1024)).toFixed(2)
   const dur=probeDuration(dest)
   const cap=`Dramatisasi • ${item.sp.title}\n${captionFor([item.row])}`
   blocks.push([
    `========================================`,
    `${String(item.num).padStart(2,'0')}. ${item.filename}`,
    `Judul     : ${item.sp.title}`,
    `Penonton  : ${item.row.name}`,
    `Komentar  : ${item.row.comment}`,
    `Ukuran    : ${mb} MB | Durasi: ${dur}`,
    `Caption   :\n${cap}`
   ].join('\n'))
  }
  writeFileSync(join(outDir,'CAPTIONS.txt'),blocks.join('\n\n')+'\n','utf8')
  console.log(`CAPTIONS.txt ditulis di ${join(outDir,'CAPTIONS.txt')}`)
 }finally{
  cdp?.close()
  if(chrome?.exitCode===null)try{chrome.kill('SIGKILL')}catch{}
  if(server?.exitCode===null)try{server.kill('SIGTERM')}catch{}
  if(profileDir)try{rmSync(profileDir,{recursive:true,force:true})}catch{}
 }
}

main().catch(err=>{
 console.error('ERROR:',err.message)
 process.exit(1)
})
