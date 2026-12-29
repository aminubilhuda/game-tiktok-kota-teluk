import {createMayor} from './mayor.mjs'
import assert from 'node:assert/strict'
const a='a'.repeat(24), b='b'.repeat(24), c='c'.repeat(24)
const ask={job:'dokter',comment:'aku mau jadi dokter',application:true}
const ok=()=>Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({line:'Selamat datang, dok!',job:'dokter',outcome:'accept'})}]}}]})
const failed=status=>Response.json({error:{}},{status})
const signal=new AbortController().signal
const conflict=createMayor(async()=>ok())
conflict.add('A',a)
assert.equal((await conflict.reply({...ask,required:'rocket'},signal)).reason,'Jawaban disaring')
for(const status of [429,403,503]){
 const calls=[]
 const ai=createMayor(async(url,opts)=>{
  const k=opts.headers['x-goog-api-key']
  calls.push(k)
  assert.equal(JSON.parse(JSON.parse(opts.body).contents[0].parts[0].text).komentar,ask.comment)
  return k===a?failed(status):ok()
 })
 assert(ai.add('A',a));assert(ai.add('A',b));assert(ai.add('B',c));assert(!ai.add('C',c))
 assert.equal((await ai.reply(ask,signal)).line,'Selamat datang, dok!')
 await ai.reply(ask,signal)
 const next=status===403?b:c
 assert.deepEqual(calls,[a,next,next])
 assert(!JSON.stringify(ai.status()).includes(a))
}
for(const result of [()=>failed(429),()=>failed(400),()=>Response.json({candidates:[]}),()=>{throw Error()}]){
 const ai=createMayor(result)
 ai.add('A',a);ai.add('B',b)
 assert((await ai.reply(ask,signal)).reason)
}
const ai=createMayor(()=>{throw Error()})
ai.add('A',a)
assert.equal((await ai.reply(ask,AbortSignal.abort())).reason,'Waktu habis')
const {reset,handle,s}=await import('./server.mjs')
reset(false)
handle('chat',{uniqueId:'tes',comment:'dokter'})
await Promise.resolve()
assert.match(s.queue[0].source,/Template/)
assert(s.queue[0].effect||s.queue[0].line.includes('tagihan'))
console.log('Gemini mock OK')
const speech=createMayor(async(url,opts)=>{
 assert(url.endsWith('/interactions'))
 const payload=JSON.parse(opts.body)
 assert.equal(payload.generation_config.speech_config[0].voice,'Kore')
 if(opts.headers['x-goog-api-key']===a)return failed(429)
 return Response.json({steps:[{type:'model_output',content:[{type:'audio',data:Buffer.from('RIFFtest').toString('base64')}]}]})
})
speech.add('A',a);speech.add('B',b)
assert.equal((await speech.speak('Halo warga','Kore',signal)).audio.toString(),'RIFFtest')
console.log('TTS mock OK')
