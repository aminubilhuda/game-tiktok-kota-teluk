import assert from 'node:assert/strict'
import {s,handle,tick,reset} from './server.mjs'
import {promptFor,readDecision,giftGreeting} from './conversation.mjs'
const gift={uniqueId:'Budi123',giftName:'Rose',profilePictureUrl:'https://p16.tiktokcdn.com/test.webp'}
const advance=()=>{s.start-=30000;tick()}
reset(false)
handle('gift',{...gift,giftType:1,repeatEnd:false})
assert.equal(s.queue.length,0)
handle('gift',{...gift,giftType:1,repeatEnd:true,repeatCount:4,msgId:'one'})
handle('gift',{...gift,msgId:'one'})
handle('gift',gift)
await Promise.resolve()
assert.equal(s.queue.length,1)
const p=s.queue[0]
assert.equal(p.gift,'rose')
assert.match(p.line,/Budi, .*mawar/i)
assert.equal(p.photo,gift.profilePictureUrl)
assert.equal(p.amount,4)
assert.equal(p.chat,true)
assert(!p.effect)
handle('chat',{uniqueId:'Budi123',comment:'aku mau jadi batu'})
assert.equal(s.queue.length,2)
advance()
assert.equal(s.count+s.rejected,0)
assert.equal(s.queue[0].job,'batu')
advance()
assert.equal(s.count,1)
reset(false)
for(const uniqueId of ['Ani','Ida','Rino'])handle('chat',{uniqueId,comment:'aku jadi batu'})
const current=s.queue[0]
handle('gift',{...gift,giftName:'Finger Heart'})
assert.equal(s.mayor,'Budi123')
assert.equal(s.queue[0],current)
assert.equal(s.queue[1].gift,'heart')
handle('gift',{uniqueId:'Rudi',giftName:'Singa',diamondCount:10})
handle('gift',{uniqueId:'Mila',giftName:'Donat'})
assert.deepEqual(s.queue.map(p=>p.name),['Ani','Budi123','Rudi','Mila','Ida','Rino'])
assert.deepEqual(s.queue.slice(1,4).map(p=>p.gift),['heart','parade','thanks'])
for(let i=0;i<4;i++)advance()
assert.equal(s.count,1)
assert.equal(s.queue[0].name,'Ida')
handle('gift',{uniqueId:'Rino',giftName:'Mawar'})
assert(s.queue[1].priority)
const req={gift:'rose',job:'Mawar',required:'chat',application:false}
assert.match(promptFor(req).systemInstruction.parts[0].text,/tanpa komentar/)
const data={job:'',outcome:'chat',emotion:'senang',line:'Makasih, bunganya aku pajang di kantor!'}
assert.match(giftGreeting('Rara','rose',readDecision(JSON.stringify(data),req).line),/^Rara, Makasih/)
assert.equal(readDecision(JSON.stringify({...data,outcome:'accept'}),req),null)
assert.equal(readDecision(JSON.stringify({...data,line:'Kirim gift lagi!'}),req),null)
console.log('Direct gifts, queue, profiles, AI validation and stats OK')

reset(false)
const firstGifter={userId:'701',nickname:'Sama',comment:'dokter'}
const otherViewer={...firstGifter,userId:'702'}
handle('chat',firstGifter)
handle('chat',otherViewer)
handle('gift',{...firstGifter,giftName:'Rose',giftType:1,repeatEnd:false})
assert(!s.queue[0].crowned)
handle('gift',{...firstGifter,giftName:'Rose',giftType:1,repeatEnd:true})
assert(s.queue[0].crowned&&!s.queue[1].crowned)
handle('follow',firstGifter)
advance()
assert(s.follow.crowned)
const realNow=Date.now
try{
 Date.now=()=>realNow()+16000
 handle('chat',{...firstGifter,nickname:'Nama baru',comment:'pilot'})
}finally{Date.now=realNow}
assert.equal(s.queue.at(-1).name,'Nama baru')
assert.equal(s.queue.at(-1).crowned,true)
reset(false)
handle('gift',gift,true)
handle('chat',{...gift,comment:'guru'})
assert(s.queue[0].crowned&&!s.queue[1].crowned)
handle('gift',{...firstGifter,giftName:'Finger Heart'})
assert(s.mayorCrowned)
reset(true)
reset(false)
handle('chat',firstGifter)
assert(!s.queue[0].crowned&&!s.mayorCrowned)
console.log('Gift crowns, identity, follow, simulation and reset OK')
