import assert from 'node:assert/strict'
import {s,reset,handle,displayQueue} from './server.mjs'
import {spokenName,giftGreeting} from './conversation.mjs'
import {dialogue,ending} from './story.mjs'
import {stagePlan} from './director.mjs'
const live=(event,data)=>handle(event,data,false,true)
const a={uniqueId:'private_a',nickname:'Dewi Putri 🌷',comment:'halo'}
const b={uniqueId:'private_b',user:{nickname:a.nickname},comment:'aku mau jadi dokter'}
reset(false)
live('chat',{uniqueId:'private_c',comment:'selamat pagi'})
live('chat',a)
live('chat',b)
assert.deepEqual(s.queue.map(p=>p.name),['Penonton',a.nickname,a.nickname])
const target=s.queue[2]
live('gift',{...b,giftName:'Mawar'})
assert.equal(s.queue[1],target)
assert.equal(s.queue[1].priority,true)
live('gift',{...a,giftName:'Finger Heart'})
assert.equal(s.mayor,a.nickname)
assert.equal(s.fx.name,a.nickname)
assert(!JSON.stringify(displayQueue(s.queue)).includes('private_'))
reset(false)
live('follow',a)
assert.equal(s.follow.name,a.nickname)
assert.equal(s.follow.line,'Terima kasih sudah follow, Dewi Putri!')
live('follow',b)
assert.equal(s.followCount,2)
live('gift',{...a,giftName:'Rose'})
live('gift',{...b,giftName:'Rose'})
assert.equal(s.queue.length,2)
assert(s.queue.every(p=>p.name===a.nickname&&p.line.startsWith('Dewi Putri')))
live('chat',{user:{userId:'123',nickName:'José ⭐'},comment:'halo'})
assert.equal(s.queue.at(-1).name,'José ⭐')
for(const [raw,name] of [
 ['✨Nisa💕🙆🏻‍♀️🤏🏻','Nisa'],['TES • @Dewi_99.Putri🇮🇩','Dewi Putri'],
 ['José ☑️','José'],['𝓐𝔂𝓾™ 1️⃣','Ayu'],['🅰️dam','Adam'],['丽华🌷','丽华'],
 ['@Foobar_123','Foobar'],['🩷🌸','Kak'],['user1234567','Kak'],['123...','Kak']
]){
 assert.equal(spokenName(raw),name)
 assert.equal(giftGreeting(raw,'rose','Makasih!'),name+', Makasih!')
}
reset(false)
const decorated={uniqueId:'private_name',nickname:'✨Dewi_07💕'}
live('follow',decorated)
assert.equal(s.follow.name,decorated.nickname)
assert.equal(s.follow.line,'Terima kasih sudah follow, Dewi!')
live('gift',{...decorated,giftName:'Rose'})
assert.equal(s.queue[0].name,decorated.nickname)
assert.match(s.queue[0].line,/^Dewi, /)
const guest={name:decorated.nickname,comment:'aku mau jadi satpam'}
const chase=stagePlan([guest],'auto').beats[1]
assert(chase.text.includes(guest.name))
assert.equal(chase.spoken,'Saat semua terpaku, Dewi langsung mengejar.')
const end=dialogue(guest,name=>ending({...guest,name}))
assert.equal(end.text,ending(guest))
assert.equal(end.spoken,'Akhirnya, Dewi diterima menjadi warga Kota Teluk.')
const legacy={name:'Ayu🌷',gift:'rose',line:'Ayu🌷, terima kasih!'}
assert.deepEqual(dialogue(legacy,legacy.line),{text:legacy.line,spoken:'Ayu, terima kasih!'})
const comment='Aku mau beli 3 kue!'
assert.equal(dialogue({name:'3'},comment).spoken,comment)
console.log('Display names, duplicate nicknames, private handles and gift routing OK')
