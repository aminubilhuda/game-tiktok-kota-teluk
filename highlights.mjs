import {readdirSync,existsSync,readFileSync} from 'node:fs'
import {writeFile,rename} from 'node:fs/promises'
import {join} from 'node:path'
import {uploadDraft,draftStatus} from './tiktok-draft.mjs'

export function highlight(rows,used,now=Date.now()){
 const groups=new Map()
 rows.forEach((p,index)=>{
  if(used.has(index))return
  if(!groups.has(p.actor))groups.set(p.actor,[])
  groups.get(p.actor).push(index)
 })
 let best,score=-1
 for(const group of groups.values()){
  const start=group.findIndex(i=>rows[i].comment&&!rows[i].gift)
  if(start<0)continue
  const indices=group.slice(start,start+2)
  const [a,b]=indices.map(i=>rows[i])
  if(!b&&now-a.time<90000)continue
  const value=(b?4:0)+(a.effect||a.ride?2:0)+(b?.gift?1:0)+(a.effect&&b&&!b.chat&&!b.effect?4:0)+Math.min(12,(now-a.time)/300000)
  if(value>score){score=value;best=indices}
 }
 return best
}
export function captionFor(rows){
 const first=rows.find(p=>p.comment&&!p.gift)
 const intro=first?'“'+first.comment+'”':rows[0].name+' mengirim '+(rows[0].giftName||rows[0].job)+'.'
 const question=rows.some(p=>p.effect||p.ride)?'Kamu bakal coba lagi atau pulang?':'Kalau kamu jadi wali kota, apa jawabanmu?'
 return intro+'\n'+question+'\n\n#KotaTeluk #Animasi3D #CeritaLIVE'
}
export function library(root){
 const token=()=>process.env.TIKTOK_UPLOAD_TOKEN?.trim()
 const pending=new Set()
 const path=id=>join(root,'film-'+id)
 async function save(item){
  const name=path(item.id)+'.json'
  await writeFile(name+'.tmp',JSON.stringify(item))
  await rename(name+'.tmp',name)
 }
 function list(){
  if(!existsSync(root))return []
  const items=[]
  for(const f of readdirSync(root)){
   if(!/^film-[a-f0-9-]{36}\.json$/.test(f))continue
   try{
    const item=JSON.parse(readFileSync(join(root,f),'utf8'))
    if('film-'+item.id+'.json'===f&&existsSync(path(item.id)+'.mp4'))items.push(item)
   }catch{}
  }
  return items.sort((a,b)=>b.created-a.created)
 }
 function next(session,rows,now=Date.now()){
  if(!session)return {wait:'Menunggu giliran LIVE pertama selesai.'}
  const past=list().filter(f=>f.auto&&f.session===session)
  if(past.length&&now-past[0].created<300000)return {wait:'Jeda render • '+Math.ceil((300000-now+past[0].created)/1000)+' detik lagi.'}
  const used=new Set(past.flatMap(f=>f.indices))
  const indices=highlight(rows,used,now)
  return indices?{indices}:{wait:'Menunggu komentar berikutnya atau 90 detik sejak giliran selesai.'}
 }
 async function action(kind,d){
  if(kind==='library')return {ready:!!token(),films:list().map(({id,title,caption,created,auto,demo,status,muted})=>({id,title,caption,created,auto,demo,status,muted}))}
  const item=list().find(f=>f.id===d.id)
  if(!item||pending.has(d.id))throw Error('Film tidak tersedia atau sedang diproses.')
  pending.add(d.id)
  try{
   if(kind==='caption'){
    if(typeof d.caption!=='string'||!d.caption.trim()||d.caption.length>500)throw Error('Isi caption hingga 500 karakter.')
    item.caption=d.caption.trim()
   }else if(kind==='draft'){
    if(item.demo||d.consent!==true||item.publishId)throw Error('Pilih film LIVE, periksa pratinjau dan setujui unggahan satu kali.')
    item.publishId=await uploadDraft(path(item.id)+'.mp4',token())
    item.status='PROCESSING_UPLOAD'
   }else if(kind==='draftStatus'&&item.publishId){
    item.status=await draftStatus(item.publishId,token())
    if(item.status==='FAILED')delete item.publishId
   }else throw Error('Aksi tidak tersedia.')
   await save(item)
   return {status:item.status,caption:item.caption}
  }finally{pending.delete(d.id)}
 }
 return {save,next,action}
}
