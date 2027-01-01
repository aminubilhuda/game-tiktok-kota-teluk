import {existsSync,readdirSync,readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const rootDir=process.cwd()
const {stagePlan}=await import(pathToFileURL(join(rootDir,'director.mjs')).href)
const {themeOf}=await import(pathToFileURL(join(rootDir,'popular.mjs')).href)

const localAppData=process.env.LOCALAPPDATA||(process.platform==='darwin'?join(homedir(),'Library','Application Support'):homedir())
const ceritaDir=join(localAppData,'KotaTeluk','Cerita')

if(!existsSync(ceritaDir)){
 console.log('Folder arsip Cerita belum ada:',ceritaDir)
 process.exit(0)
}

const files=readdirSync(ceritaDir).filter(f=>/^\d{13}-[a-f0-9-]{36}\.jsonl$/.test(f)).sort().reverse()
if(!files.length){
 console.log('Belum ada file rekaman LIVE (.jsonl) di',ceritaDir)
 process.exit(0)
}

const file=process.argv[2]||files[0]
const rows=readFileSync(join(ceritaDir,file),'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l))
const stats={total:rows.length,free:0,script:0,lost:0,none:0}
const lost=[],byTitle=new Map()

rows.forEach((r,idx)=>{
 if(!r.comment||r.gift)return
 const sp=stagePlan([r],'auto','auto')
 const rej=stagePlan([{...r,chat:false,ride:null,effect:'zap'}],'auto','auto')
 if(!sp){stats.none++;return}
 if(sp.kind==='lost'){stats.lost++;lost.push({idx,comment:r.comment,job:r.job});return}
 if(sp.kind==='free'){
  stats.free++
  if(rej?.kind==='free'&&rej.title===sp.title){
   console.error('PERINGATAN: Judul diterima & ditolak sama untuk:',r.comment,'->',sp.title)
  }
 }else stats.script++
 const prev=byTitle.get(sp.title)
 const curApp=r.chat===false?1:0
 const prevApp=prev?.r.chat===false?1:0
 if(!prev||curApp>prevApp||(curApp===prevApp&&r.comment.length>prev.r.comment.length)){
  byTitle.set(sp.title,{idx,r,sp,theme:themeOf(r)||sp.kind})
 }
})

console.log('Arsip:',file)
console.log('Ringkasan:',stats)
console.log(`\nAdegan unik siap render (${byTitle.size}):`)
const unique=[...byTitle.values()].sort((a,b)=>a.idx-b.idx)
unique.forEach((it,i)=>{
 console.log(
  String(i+1).padStart(2,'0'),'|',
  String(it.sp.site?.id||'-').padEnd(9),'|',
  it.sp.title.padEnd(32),'|',
  it.r.comment
 )
})

if(lost.length){
 console.log(`\nKomentar masih jatuh ke fallback "lost" (${lost.length}):`)
 for(const item of lost)console.log(`  [idx=${item.idx}] (${item.job||'-'}) ${item.comment}`)
}
