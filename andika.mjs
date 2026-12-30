import {execFile} from 'node:child_process'
import {randomUUID} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import {readFile,unlink} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const script=readFileSync(new URL('./andika.ps1',import.meta.url),'utf8')
export const moods={
 santai:[1.04,1,.94,'Baik, formulirmu sudah lengkap. Silakan masuk ke Kota Teluk.'],
 marah:[1.16,.93,1,'Hei! Siapa yang parkir kapal di atas meja saya? Turunkan sekarang!'],
 senang:[1.12,1.12,.98,'Wah, tukang bakso! Diterima! Tapi saya dapat gratis seumur hidup, ya?'],
 kaget:[1.19,1.19,1,'Astaga! Kamu mau jadi hantu? Terus, siapa yang saya ajak bicara?'],
 sedih:[.91,.92,.8,'Capek, ya? Sini, duduk dulu. Kota ini bisa menunggu sebentar.'],
 jahil:[1.02,1.07,.97,'Mau jadi suami saya? Ini kantor wali kota, bukan biro jodoh!'],
 tertawa:[1.14,1.08,1,'Ha ha ha! Jadi batu pun harus antre, ya!']
}
export function emotionFor(p){
 return Object.hasOwn(moods,p.emotion)?p.emotion:({zap:'marah',kick:'jahil',ghost:'kaget',rocket:'tertawa',ufo:'kaget'})[p.effect]||(p.chat?'santai':'senang')
}

let retryAfter=0
let macVoice,macVoiceCheck=0

function findMacVoice(signal){
 if(macVoice)return Promise.resolve(macVoice)
 if(Date.now()<macVoiceCheck)return Promise.resolve(null)
 return new Promise(resolve=>{
  execFile('/usr/bin/say',['-v','?'],{signal,encoding:'utf8',maxBuffer:1000000},(err,out)=>{
   if(err){macVoiceCheck=Date.now()+15000;return resolve(null)}
   const matches=[]
   for(const line of out.split('\n')){
    const m=line.match(/^(.+?)\s+id[_-][A-Za-z]{2}\b/)
    if(m)matches.push(m[1].trim())
   }
   macVoice=matches.find(v=>/Damayanti.*(?:Premium|Enhanced)/i.test(v))
    ||matches.find(v=>/^Damayanti$/i.test(v))
    ||matches[0]||null
   if(!macVoice)macVoiceCheck=Date.now()+60000
   resolve(macVoice)
  })
 })
}

function compactWave(buf,volume=1){
 if(buf.length<44||buf.toString('ascii',0,4)!=='RIFF'||buf.toString('ascii',8,12)!=='WAVE')return null
 let fmt=null,data=null,offset=12
 while(offset+8<=buf.length){
  const id=buf.toString('ascii',offset,offset+4)
  const size=buf.readUInt32LE(offset+4)
  const start=offset+8,end=Math.min(buf.length,start+size)
  if(id==='fmt '&&end-start>=16)fmt=buf.subarray(start,start+16)
  else if(id==='data')data=buf.subarray(start,end)
  offset=start+size+(size%2)
 }
 if(!fmt||!data||!data.length)return null
 const pcm=Buffer.from(data)
 if(volume<0.995&&fmt.readUInt16LE(0)===1&&fmt.readUInt16LE(14)===16){
  for(let i=0;i+1<pcm.length;i+=2){
   pcm.writeInt16LE(Math.max(-32768,Math.min(32767,Math.round(pcm.readInt16LE(i)*volume))),i)
  }
 }
 const out=Buffer.alloc(44+pcm.length)
 out.write('RIFF',0);out.writeUInt32LE(36+pcm.length,4);out.write('WAVEfmt ',8)
 out.writeUInt32LE(16,16);fmt.copy(out,20,0,16)
 out.write('data',36);out.writeUInt32LE(pcm.length,40);pcm.copy(out,44)
 return out
}

async function macSpeak(line,emotion,signal){
 const voice=await findMacVoice(signal)
 if(signal?.aborted)return {reason:'Waktu habis'}
 if(!voice)return {reason:'Pasang suara Indonesia (Damayanti) di Pengaturan macOS > Aksesibilitas > Konten Lisan'}
 const mood=Object.hasOwn(moods,emotion)?emotion:'santai'
 const [rate,,volume]=moods[mood]
 const wpm=Math.max(140,Math.min(250,Math.round(180*rate)))
 const clean=String(line||'').replace(/\[\[|\]\]/g,' ').trim()
 if(!clean)return {reason:'Teks kosong'}
 const file=join(tmpdir(),'kota-tts-'+randomUUID()+'.wav')
 try{
  const ok=await new Promise(resolve=>{
   const child=execFile('/usr/bin/say',
    ['-v',voice,'--file-format=WAVE','--data-format=LEI16@22050','-r',String(wpm),'-f','-','-o',file],
    {signal,maxBuffer:100000},error=>resolve(!error))
   child.stdin.on('error',()=>{})
   child.stdin.end(clean)
  })
  if(!ok)return {reason:signal?.aborted?'Waktu habis':'Sintesis macOS gagal'}
  const audio=compactWave(await readFile(file),volume)
  if(!audio||audio.length>3000000)return {reason:'Audio macOS tidak valid'}
  return {audio,mime:'audio/wav',source:'Suara macOS ('+voice+') • '+mood}
 }catch{
  return {reason:signal?.aborted?'Waktu habis':'Sintesis macOS gagal'}
 }finally{
  await unlink(file).catch(()=>{})
 }
}

export function andika(line,emotion,signal){
 if(process.platform==='darwin')return macSpeak(line,emotion,signal)
 if(process.platform!=='win32')return Promise.resolve({reason:'Perlu Windows atau macOS'})
 if(Date.now()<retryAfter&&!existsSync(process.env.SystemRoot+'/Speech_OneCore/Engines/TTS/id-ID'))return Promise.resolve({reason:'Pasang suara Indonesia Andika di Windows'})
 const [rate,pitch,volume]=moods[emotion]||moods.santai
 return new Promise(resolve=>{
  const child=execFile(process.env.SystemRoot+'\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
   ['-NoProfile','-NonInteractive','-EncodedCommand',Buffer.from(script,'utf16le').toString('base64')],
   {signal,windowsHide:true,encoding:'buffer',maxBuffer:3000000},(error,audio)=>{
    retryAfter=error?.code===4?Date.now()+60000:0
    if(error)return resolve({reason:error.code===4?'Pasang suara Indonesia Andika di Windows':signal.aborted?'Waktu habis':'Sintesis Windows gagal'})
    resolve({audio,mime:'audio/wav',source:'Microsoft Andika • '+emotion})
   })
  child.stdin.on('error',()=>{})
  child.stdin.end(JSON.stringify({line,rate,pitch,volume}).replace(/[^\x00-\x7f]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')))
 })
}
