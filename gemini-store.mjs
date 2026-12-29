import {spawnSync} from 'node:child_process'
import {randomUUID} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync,renameSync,unlinkSync} from 'node:fs'
import {join} from 'node:path'
import {validCredential} from './mayor.mjs'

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
export function openKeys(clients,dir=join(process.env.LOCALAPPDATA,'KotaTeluk'),env=process.env){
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
   const rows=JSON.parse(dpapi('Unprotect',previous).toString())
   if(!Array.isArray(rows)||rows.some(r=>!validCredential(r.group,r.key)||typeof r.id!=='string'))throw Error()
   saved=rows
   for(const row of saved)if(!external.has(row.key))register(row)
  }
 }catch{locked=true}
 function list(){
  return {locked,external:external.size,items:saved.map(({id,group,key})=>({id,group,suffix:key.slice(-4),alsoExternal:external.has(key)}))}
 }
 function change({action,id,key,group}){
  if(locked)return 'Penyimpanan terkunci. Periksa akun Windows dan mulai ulang server.'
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
   const encrypted=dpapi('Protect',Buffer.from(JSON.stringify(next)))
   writeFileSync(temp,encrypted,{flag:'wx',mode:0o600,flush:true})
   const current=read()
   if(current===null?previous!==null:!current.equals(previous||Buffer.alloc(0))){
    locked=true
    return 'Data berubah di server lain. Mulai ulang server ini.'
   }
   renameSync(temp,file)
   previous=encrypted
  }catch{return 'Gagal menyimpan di Windows. Data lama tetap digunakan.'}
  finally{try{unlinkSync(temp)}catch{}}
  saved=next
  if(old&&!external.has(old.key)){
   for(const c of clients)c.updateKey(old.group,old.key,row?.key)
  }else if(row)register(row)
  return null
 }
 return {list,change}
}
