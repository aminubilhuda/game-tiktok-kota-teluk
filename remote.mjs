import {createServer} from 'node:https'
import {networkInterfaces,homedir} from 'node:os'
import {randomInt,randomBytes,X509Certificate} from 'node:crypto'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {once} from 'node:events'

const run=promisify(execFile)
export function addresses(){
 return Object.values(networkInterfaces()).flat().filter(a=>a.family==='IPv4'&&!a.internal&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>a.address)
}
async function credentials(ip){
 const dir=join(process.env.LOCALAPPDATA||homedir(),'KotaTeluk','tls')
 const file=join(dir,ip)
 const load=async()=>({key:await readFile(file+'.key'),cert:await readFile(file+'.crt')})
 if(process.env.HOST_CERT&&process.env.HOST_KEY)return {cert:await readFile(process.env.HOST_CERT),key:await readFile(process.env.HOST_KEY)}
 await mkdir(dir,{recursive:true,mode:0o700})
 try{
  const pair=await load()
  if(Date.parse(new X509Certificate(pair.cert).validTo)>Date.now()+86400000)return pair
 }catch{}
 const config=join(dir,'request.cnf')
 await writeFile(config,'[req]\ndistinguished_name=dn\n[dn]\n')
 await run('openssl',['req','-config',config,'-x509','-newkey','rsa:2048','-nodes','-days','90','-subj','/CN='+ip,'-addext','subjectAltName=IP:'+ip,'-addext','basicConstraints=critical,CA:FALSE','-keyout',file+'.key','-out',file+'.crt'],{windowsHide:true,timeout:15000})
 return load()
}
export function createRemote({snapshot,act,voice,clear}){
 let listener,url,code,expires,token,lastSeen,attempts,starting,fingerprint,lastAction
 const valid=()=>token&&Date.now()-lastSeen<1800000
 function status(){
  return {url,fingerprint,code:!token&&Date.now()<expires?code:undefined,paired:!!valid(),online:!!valid()&&Date.now()-lastSeen<5000}
 }
 function stop(){
  token=code=url=fingerprint=undefined
  listener?.close()
  listener?.closeAllConnections()
  listener=undefined
  clear()
 }
 async function start(ip){
  if(starting||url||listener)throw Error('Matikan sesi sebelumnya dahulu.')
  if(ip!=='127.0.0.1'&&!addresses().includes(ip))throw Error('Pilih alamat LAN yang aktif.')
  starting=true
  try{
   const local=ip==='127.0.0.1'
   if(!local){
    const pair=await credentials(ip)
    fingerprint=new X509Certificate(pair.cert).fingerprint256
    listener=createServer(pair,route)
    listener.requestTimeout=10000
    listener.listen(Number(process.env.HOST_PORT||3215),ip)
    await once(listener,'listening')
    url='https://'+ip+':'+listener.address().port+'/hp'
   }else url='/hp'
   code=String(randomInt(10000000,100000000))
   attempts=0
   expires=Date.now()+300000
   lastAction=Date.now()
   return status()
  }catch(e){
   stop()
   throw Error(e.code==='EADDRINUSE'?'Port HP sedang dipakai.':'HTTPS gagal. Periksa OpenSSL, sertifikat, dan alamat LAN.')
  }finally{starting=false}
 }
 async function route(req,res){
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline' blob:; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
  const fail=n=>res.writeHead(n).end()
  const json=d=>res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(d))
  try{
   const origin=(req.socket.encrypted?'https://':'http://')+req.headers.host
   if(req.socket.encrypted&&url!==origin+'/hp')return fail(403)
   if(req.method==='GET'&&req.url==='/hp'){
    const html=await readFile(new URL('./hp.html',import.meta.url))
    return res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html)
   }
   if(!url||req.method!=='POST'||req.headers.origin!==origin||!['/hp/pair','/hp/action','/hp/state','/hp/voice'].includes(req.url))return fail(403)
   const audio=req.url==='/hp/voice'
   if(req.headers['content-type']!==(audio?'application/octet-stream':'application/json'))return fail(415)
   if(!Number.isInteger(Number(req.headers['content-length']))||Number(req.headers['content-length'])>(audio?4096:1024))return fail(413)
   const session=url,initial=code
   const chunks=[]
   for await(const chunk of req)chunks.push(chunk)
   if(!url||session!==url)return fail(403)
   const body=Buffer.concat(chunks)
   if(req.url==='/hp/pair'){
    if(!code||initial!==code||Date.now()>=expires||attempts>=5)return fail(403)
    attempts++
    if(JSON.parse(body).code!==code){if(attempts>=5)code=undefined;return fail(401)}
    token=randomBytes(32).toString('hex')
    lastSeen=lastAction=Date.now()
    code=undefined
    return json({token})
   }
   if(!valid()||req.headers.authorization!=='Bearer '+token)return fail(401)
   lastSeen=Date.now()
   if(req.url==='/hp/state')return json({...snapshot(),idle:Date.now()-lastAction})
   if(audio){
    if(!body.length||body.length%2)return fail(400)
    if(!voice(body))return fail(409)
   }else{
    const {kind,text}=JSON.parse(body)
    if(!['wave','laugh','desk','parade','fireworks','party','spotlight','quickPoll','sound','cleanHud','sky','weather','reply','ack'].includes(kind))return fail(400)
    if(kind==='reply'&&(typeof text!=='string'||!text.trim()||text.length>96))return fail(400)
    if(kind==='sky'&&!['day','sunset','twilight','auto'].includes(text))return fail(400)
    if(kind==='weather'&&!['clear','rain'].includes(text))return fail(400)
    if(kind==='sound'&&!['cheer','applause','laugh','drumroll','horn'].includes(text))return fail(400)
    if(kind!=='ack')act(kind,kind==='reply'?text.replace(/[\x00-\x1f]/g,' ').trim():text)
   }
   lastAction=Date.now()
   json({ok:true})
  }catch{if(!res.headersSent)fail(400)}
 }
 return {start,stop,status,route}
}
