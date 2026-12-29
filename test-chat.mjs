import assert from 'node:assert/strict'
import {createMayor} from './mayor.mjs'
import {cleanComment,readDecision} from './conversation.mjs'
import {reset,handle,tick,s,displayQueue} from './server.mjs'
for(const [comment,job,effect] of [
 ['Aku mau jadi wowo!','wowo','ghost'],['Aku ingin menjadi batu','batu',null],
 ['mau jadi tuyul','tuyul','zap'],['aku mau jadi suami kamu','suami kamu','kick'],
 ['jadi kucing','kucing',null],['aku mau jadi penjaga awan','penjaga awan',undefined],
 ['halo!','Obrolan',null],['Pak, hari ini makan apa?','Obrolan',null]]){
 reset(false)
 handle('chat',{uniqueId:'pengunjung',comment})
 await Promise.resolve()
 const p=s.queue[0]
 assert.equal(p.job,job)
 if(effect!==undefined)assert.equal(p.effect,effect)
 assert(p.line&&p.source.startsWith('Template'))
 assert(!JSON.stringify(s).includes(comment))
 s.start-=12000;tick()
 assert.equal(s.count+s.rejected,Number(job!=='Obrolan'))
}
for(const input of ['WA 0812 3456 7890','https://contoh.test','a@b.id','   '])assert(!cleanComment(input))
const input={comment:'Aku mau jadi wowo',job:'wowo',application:true}
const ai=createMayor(async(url,opts)=>{
 const body=JSON.parse(opts.body)
 assert.match(body.systemInstruction.parts[0].text,/aku dan kamu/)
 assert.equal(body.generationConfig.responseMimeType,'application/json')
 assert.equal(JSON.parse(body.contents[0].parts[0].text).komentar,input.comment)
 const text=JSON.stringify({job:'Wowo',outcome:'ufo',line:'Wowo, pesawat jemputanmu salah planet!'})
 return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]})
})
ai.add('test','x'.repeat(24))
const answer=await ai.reply(input,AbortSignal.timeout(1000))
assert.equal(answer.effect,'ufo')
assert.equal(answer.job,'wowo')
assert.equal(answer.chat,false)
const reply={outcome:'chat',job:'',line:'Makan bakso di dermaga, yuk!'}
assert.equal(readDecision(JSON.stringify(reply),{}).chat,true)
for(const bad of [reply,{...reply,outcome:'invalid'},{...reply,job:'wowo',outcome:'zap',line:'Diterima!'}]){
 assert.equal(readDecision(JSON.stringify(bad),input),null)
}
console.log('Free chat OK')

const say=async comment=>{
 reset(false)
 handle('chat',{uniqueId:'Rara',comment})
 await Promise.resolve()
 return s.queue[0]
}
assert.notEqual((await say('halo')).line,(await say('halo')).line)
assert.equal((await say('pak aku cape')).emotion,'sedih')
const tired=await say('aku capek')
assert.equal(tired.ride,'ufo')
assert.equal(displayQueue(s.queue)[0].effect,'ufo')
assert.match(tired.line,/UFO/)
assert(tired.chat&&!tired.effect)
s.start-=9300
tick()
assert.equal(s.queue[0],tired)
s.start-=1000
tick()
assert.equal(s.queue.length,0)
assert.equal(s.count+s.rejected,0)
assert.equal((await say('wkwkwk')).ride,'ghost')
assert.equal((await say('mau naik roket')).ride,'rocket')
assert.match((await say('pak udah makan?')).line,/makan/)
assert.match((await say('aku belum makan')).line,/Makan dulu/)
assert.match((await say('apa kabar pak')).line,/Aku baik/)
assert.equal((await say('wkwkwk')).emotion,'tertawa')
for(const [text,time] of [['selamat malam kak.','malam'],['malem kak','malam'],['slmt mlm','malam'],['selamat PAGI!','pagi'],['siang pak','siang'],['sore kak','sore']]){
 const p=await say(text)
 assert.equal(p.source,'Template • salam')
 assert(p.line.startsWith('Selamat '+time+' juga'))
 assert(p.chat&&!p.effect)
}
const question=await say('selamat malam kak, udah makan?')
assert.match(question.line,/malam juga.*(makan|ngemil)/i)
assert.match((await say('selamat malam kak, belum tidur?')).line,/malam juga.*belum/i)
assert.equal((await say('malam ini aku capek')).emotion,'sedih')
const request={comment:'selamat malam kak, apa kabar?',application:false}
assert.equal(readDecision(JSON.stringify({...reply,line:'Eh, hai! Gimana harimu?'}),request),null)
assert(readDecision(JSON.stringify({...reply,line:'Selamat malam juga! Aku baik, Kak.'}),request))
console.log('Time-specific greetings and follow-up questions OK')
