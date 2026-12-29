import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {createServer} from 'node:http'
import assert from 'node:assert/strict'
import {once} from 'node:events'
const run=promisify(execFile)
let game=true
const server=createServer((req,res)=>{
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'})
 res.end(game?'<title>Kota Teluk • Panel host</title>':'<title>Other</title>')
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
const port=String(server.address().port)
const attempt=()=>run(process.execPath,['server.mjs'],{timeout:6000,env:{...process.env,PORT:port}})
try{
 const {stdout,stderr}=await attempt()
 assert.match(stdout,/sudah berjalan/)
 assert(stdout.includes('http://localtest.me:'+port))
 assert.equal(stderr,'')
 game=false
 await assert.rejects(attempt(),e=>e.code===1&&e.stderr.includes('tidak terdeteksi')&&!e.stderr.includes('Unhandled'))
 assert(server.listening)
 console.log('Port conflict handling OK')
}finally{server.close()}
