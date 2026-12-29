import {reset,handle,s,tick} from './server.mjs'
import assert from 'node:assert/strict'
reset(false)
const chat={uniqueId:'Dian',comment:'Aku mau jadi batu'}
handle('chat',chat)
handle('chat',chat,true)
assert.equal(s.queue.length,2)
assert.equal(s.queue[0].name,'Dian')
assert.equal(s.queue[1].name,'TES • Dian')
assert.equal(s.queue[1].testComment,chat.comment)
assert.equal(s.queue[1].test,true)
handle('chat',chat,true)
handle('chat',{...chat,uniqueId:'Yudi',comment:'https://contoh.test'},true)
assert.equal(s.queue.length,2)
s.start-=16000
tick()
assert.equal(s.count,1)
s.start-=16000
tick()
assert.equal(s.count,1)
assert.equal(s.queue.length,0)
assert.equal(s.demo,false)
console.log('LIVE test comments OK')
