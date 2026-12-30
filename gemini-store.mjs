import {spawnSync} from 'node:child_process'
import {randomUUID,randomBytes,createCipheriv,createDecipheriv} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync,renameSync,unlinkSync} from 'node:fs'
import {homedir,userInfo} from 'node:os'
import {join} from 'node:path'
import {validCredential} from './mayor.mjs'

const MAC_MAGIC=Buffer.from('KTMC1')
const MAC_SERVICE='KotaTeluk.GeminiKey'
let cachedMacKey=null

// Only the operation is passed on the command line. Key material stays in private pipes.
function dpapi(operation,input){
 const script=`
 $ErrorActionPreference='Stop'
 Add-Type -AssemblyName System.Security
 $data=[Convert]::FromBase64String([Console]::In.ReadToEnd())
 $result=[Security.Cryptography.ProtectedData]::${operation}($data,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)
 [Console]::Write([Convert]::ToBase64String($result))
 `
 const r=spawnSync(join(process.env.SystemRoot,'System32','WindowsPowerShell','v1.0','powershell.exe'),
  ['-NoProfile','-NonInteractive','-Command',script],{input:input.toString('base64'),windowsHide:true,timeout:5000,encoding:'utf8'})
 if(r.status!==0||!r.stdout)throw Error('Windows DPAPI')
 return Buffer.from(r.stdout,'base64')
}

function macKey(create){
 if(cachedMacKey)return cachedMacKey
 const account=(userInfo().username||'kota-teluk').replace(/[^a-zA-Z0-9._-]/g,'_')
 const find=spawnSync('/usr/bin/security',['find-generic-password','-s',MAC_SERVICE,'-a',account,'-w'],{timeout:5000,encoding:'utf8'})
 if(find.status===0&&/^[a-f0-9]{64}$/i.test(find.stdout.trim())){
  return cachedMacKey=Buffer.from(find.stdout.trim(),'hex')
 }
 if(!create)throw Error('macOS Keychain')
 const raw=randomBytes(32)
 const hex=raw.toString('hex')
 const add=spawnSync('/usr/bin/security',['-i'],{
  input:`add-generic-password -U -s "${MAC_SERVICE}" -a "${account}" -w "${hex}"\n`,
  timeout:5000,encoding:'utf8'
 })
 if(add.status!==0)throw Error('macOS Keychain')
 return cachedMacKey=raw
}

function protect(input){
 if(process.platform==='win32')return dpapi('Protect',input)
 if(process.platform==='darwin'){
  const key=macKey(true)
  const iv=randomBytes(12)
  const cipher=createCipheriv('aes-256-gcm',key,iv)
  const body=Buffer.concat([cipher.update(input),cipher.final()])
  return Buffer.concat([MAC_MAGIC,iv,cipher.getAuthTag(),body])
 }
 throw Error('Unsupported platform')
}

function unprotect(input){
 if(process.platform==='win32')return dpapi('Unprotect',input)
 if(process.platform==='darwin'){
  if(!Buffer.isBuffer(input)||input.length<MAC_MAGIC.length+28||!input.subarray(0,MAC_MAGIC.length).equals(MAC_MAGIC))throw Error('macOS Keychain')
  const key=macKey(false)
  const off=MAC_MAGIC.length
  const iv=input.subarray(off,off+12)
  const tag=input.subarray(off+12,off+28)
  const body=input.subarray(off+28)
  const decipher=createDecipheriv('aes-256-gcm',key,iv)
  decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(body),decipher.final()])
 }
 throw Error('Unsupported platform')
}

function defaultDir(){
 const base=process.env.LOCALAPPDATA||(process.platform==='darwin'?join(homedir(),'Library','Application Support'):homedir())
 return join(base,'KotaTeluk')
}

export function openKeys(clients,dir=defaultDir(),env=process.env){
 const isMac=process.platform==='darwin'
 const file=join(dir,'gemini.dpapi')
 let saved=[],previous=null,locked=false
 const external=new Map()
 function read(){
  try{return readFileSync(file)}catch(e){if(e.code==='ENOENT')return null;throw e}
 }
 function register({group,key}){for(const c of clients)c.add(group,key)}
 for(const [name,value] of Object.entries(env)){
  if(!/^GEMINI_KEYS_[A-Za-z0-9_-]+$/.test(name))continue
  const group=name.slice(12)
  for(const key of value.split(',').map(k=>k.trim())){
   if(validCredential(group,key)&&!external.has(key)){
    external.set(key,group)
    register({group,key})
   }
  }
 }
 try{
  previous=read()
  if(previous){
   const rows=JSON.parse(unprotect(previous).toString())
   if(!Array.isArray(rows)||rows.some(r=>!validCredential(r.group,r.key)||typeof r.id!=='string'))throw Error()
   saved=rows
   for(const row of saved)if(!external.has(row.key))register(row)
  }
 }catch{locked=true}
 function list(){
  return {locked,external:external.size,items:saved.map(({id,group,key})=>({id,group,suffix:key.slice(-4),alsoExternal:external.has(key)}))}
 }
 function change({action,id,key,group}){
  if(locked)return isMac?'Penyimpanan macOS Keychain terkunci. Periksa izin Keychain dan mulai ulang server.':'Penyimpanan terkunci. Periksa akun Windows dan mulai ulang server.'
  const adding=action==='addKey',deleting=action==='deleteKey'
  const old=adding?null:saved.find(r=>r.id===id)
  if(!adding&&!old)return 'Key sudah berubah. Muat ulang panel.'
  const next=saved.slice()
  let row
  if(deleting)next.splice(next.indexOf(old),1)
  else{
   key=typeof key==='string'?key.trim():''
   group=old?old.group:typeof group==='string'?group.trim():''
   if(!validCredential(group,key)||group===key)return 'Periksa kode proyek dan format key.'
   if(external.has(key)||saved.some(r=>r.key===key))return 'Key sudah terdaftar.'
   row={group,key,id:randomUUID()}
   if(adding)next.push(row)
   else next[next.indexOf(old)]=row
  }
  const temp=file+'.'+randomUUID()+'.tmp'
  try{
   mkdirSync(dir,{recursive:true})
   const encrypted=protect(Buffer.from(JSON.stringify(next)))
   writeFileSync(temp,encrypted,{flag:'wx',mode:0o600,flush:true})
   const current=read()
   if(current===null?previous!==null:!current.equals(previous||Buffer.alloc(0))){
    locked=true
    return 'Data berubah di server lain. Mulai ulang server ini.'
   }
   renameSync(temp,file)
   previous=encrypted
  }catch{return isMac?'Gagal menyimpan di macOS Keychain. Data lama tetap digunakan.':'Gagal menyimpan di Windows. Data lama tetap digunakan.'}
  finally{try{unlinkSync(temp)}catch{}}
  saved=next
  if(old&&!external.has(old.key)){
   for(const c of clients)c.updateKey(old.group,old.key,row?.key)
  }else if(row)register(row)
  return null
 }
 return {list,change}
}
