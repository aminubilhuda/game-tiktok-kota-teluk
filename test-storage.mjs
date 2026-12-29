import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync,readFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {openKeys} from './gemini-store.mjs'
import {createMayor} from './mayor.mjs'
const dir=mkdtempSync(join(tmpdir(),'kota-test-'))
const file=join(dir,'KotaTeluk','gemini.dpapi')
const a=randomUUID(),b=randomUUID(),c=randomUUID()
let proc,url
async function start(){
 proc=spawn(process.execPath,['server.mjs','--live'],{windowsHide:true,env:{...process.env,LOCALAPPDATA:dir,PORT:'0',TIKFINITY_URL:'ws://127.0.0.1:1/'}})
 const [line]=await once(proc.stdout,'data',{signal:AbortSignal.timeout(9000)})
 url=line.toString().trim().replace('localtest.me','127.0.0.1')
}
async function stop(){if(proc?.exitCode===null){const done=once(proc,'exit');proc.kill();await done}}
async function send(action,options={}){
 const r=await fetch(url+'/control',{method:'POST',headers:{origin:url,'Content-Type':'application/json'},body:JSON.stringify({action,...options})})
 const raw=await r.text()
 for(const key of [a,b,c])assert(!raw.includes(key))
 return JSON.parse(raw)
}
try{
 await start()
 const first=await send('addKey',{group:'A',key:a})
 assert.equal(first.error,null)
 assert.equal(first.items[0].suffix,a.slice(-4))
 assert((await send('addKey',{group:'B',key:a})).error)
 await send('addKey',{group:'B',key:b})
 assert(!readFileSync(file).includes(a))
 await stop()
 await start()
 const list=await send('listKeys')
 assert.equal(list.items.length,2)
 const updated=await send('replaceKey',{id:first.items[0].id,key:c})
 assert.equal(updated.items[0].suffix,c.slice(-4))
 assert((await send('deleteKey',{id:first.items[0].id})).error)
 await stop()
 const calls=[]
 const ai=createMayor(async(_,o)=>{calls.push(o.headers['x-goog-api-key']);return Response.json({},{status:429})})
 const voice=createMayor()
 const store=openKeys([ai,voice],join(dir,'KotaTeluk'),{})
 await ai.reply({comment:'Halo'},AbortSignal.timeout(1500))
 assert.deepEqual(calls,[c,b])
 for(const {id} of store.list().items)assert.equal(store.change({action:'deleteKey',id}),null)
 assert.equal(ai.status().keys,0)
 assert.equal(voice.status().keys,0)
 await start()
 assert.equal((await send('listKeys')).items.length,0)
 console.log('Gemini storage, restart, masking, replacement, fallback and deletion OK')
}finally{
 await stop()
 unlinkSync(file)
 rmdirSync(join(dir,'KotaTeluk'))
 rmdirSync(dir)
}
