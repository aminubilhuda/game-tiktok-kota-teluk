import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {randomUUID} from 'node:crypto'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const child=spawn(process.execPath,['server.mjs'],{windowsHide:true,env:{...process.env,
 LOCALAPPDATA:join(tmpdir(),randomUUID()),PORT:'0',TIKFINITY_URL:'ws://127.0.0.1:1/',TTS_PROVIDER:'off'}})
try{
 const [line]=await once(child.stdout,'data',{signal:AbortSignal.timeout(8000)})
 const origin=line.toString().trim().replace('localtest.me','127.0.0.1')
 async function send(data,status=200){
  const res=await fetch(origin+'/control',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({uniqueId:'Ayu',...data})})
  assert.equal(res.status,status)
  return res.text()
 }
 async function snapshot(){
  const r=await fetch(origin+'/events')
  let buffer=''
  for await(const str of r.body.pipeThrough(new TextDecoderStream())){
   buffer+=str
   if(buffer.includes('\n\n'))return JSON.parse(buffer.split('\n')[0].slice(6))
  }
 }
 const trigger=(event,data={})=>send({action:'testEvent',event,...data})
 for(const mode of ['demo','live']){
  const live=mode==='live',who=live?'TES • Ayu':'Ayu'
  await send({mode})
  await trigger('like')
  await trigger('share')
  await trigger('follow')
  await trigger('chat',{comment:'aku mau jadi dokter',outcome:'rocket'})
  const s=await snapshot()
  assert.equal(s.demo,!live)
  assert.equal(s.like.name,who)
  assert.equal(s.share.name,who)
  assert.equal(s.followCount,live?0:1)
  if(live)assert.equal(s.follow.name,who)
  assert.equal(s.queue.find(p=>p.name===who).effect,'rocket')
  for(const [giftName,kind] of [['Rose','rose'],['Finger Heart','heart'],['Parade','parade'],['Hadiah','thanks']]){
   await trigger('gift',{giftName,diamondCount:kind==='parade'?10:1})
   const after=await snapshot()
   assert.equal(after.fx.kind,kind)
   assert.equal(after.fx.name,who)
   if(live){
    assert.equal(after.mayor,'Bu Sari')
    if(kind==='heart')assert.equal(after.previewMayor.name,who)
    assert.equal(after.count+after.rejected,0)
   }
  }
  await trigger('gift',{giftName:'Rose',uniqueId:'Dina'})
  assert((await snapshot()).queue.some(p=>p.gift==='rose'&&p.name.endsWith('Dina')))
 }
 await send({event:'gift',giftName:'Rose'},400)
 await send({event:'unknown',action:'testEvent'},400)
 console.log('All event controls in Demo and LIVE OK')
}finally{child.kill()}
