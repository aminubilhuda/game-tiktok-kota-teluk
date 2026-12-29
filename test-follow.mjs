import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'

// Simulate TikFinity in a separate server. Never send test events to LIVE.
const fixture=`globalThis.WebSocket=class {
 constructor(){
  setTimeout(()=>{
   const send=(event,id)=>this.onmessage({data:JSON.stringify({event,data:{
    uniqueId:'account'+id,nickname:'Dewi Putri 🌷',userId:String(id)
   }})})
   send('follow',10)
   send('unfollow',10)
   send('follow',10)
   send('follow',11)
  },50)
 }
}`
const proc=spawn(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(fixture),'server.mjs','--live'],{
 windowsHide:true,env:{...process.env,PORT:'0',LOCALAPPDATA:join(tmpdir(),randomUUID()),TTS_PROVIDER:'andika',KOTA_RESUME_COUNTS:''}
})
try{
 const signal=AbortSignal.timeout(17000)
 const [line]=await once(proc.stdout,'data',{signal})
 const url=line.toString().trim().replace('localtest.me','127.0.0.1')
 const res=await fetch(url+'/events',{signal})
 let buffer='',first,checked=false,second=false
 for await(const part of res.body.pipeThrough(new TextDecoderStream())){
  buffer+=part
  const events=buffer.split('\n\n')
  buffer=events.pop()
  for(const message of events){
   const state=JSON.parse(message.slice(6))
   const f=state.follow
   if(!f)continue
   assert.equal(state.followCount,2)
   assert.equal(state.blockedFollows,1)
   assert.equal(state.waiting,0)
   assert.equal(f.line,'Terima kasih sudah follow, Dewi Putri!')
   assert.equal(state.start,f.end)
   if(!first)first=f
   if(f.id!==first.id){
    assert(f.time>=first.end)
    second=true
    break
   }
   first=f
   if(f.clip&&!checked){
    const clip=await fetch(url+'/clip/'+f.clip,{signal})
    assert.equal(clip.headers.get('content-type'),'audio/wav')
    const wav=Buffer.from(await clip.arrayBuffer())
    assert.equal(wav.toString('ascii',0,4),'RIFF')
    assert(wav.length>44)
    checked=true
   }
  }
  if(second)break
 }
 assert(second)
 if(process.platform==='win32'&&process.env.REQUIRE_ANDIKA==='1')assert(checked)
 console.log('Follow stream, deduplication and sequencing OK • '+(checked?'Andika WAV verified':'browser fallback'))
}finally{proc.kill()}
