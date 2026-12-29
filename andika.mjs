import {execFile} from 'node:child_process'
import {readFileSync,existsSync} from 'node:fs'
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
export function andika(line,emotion,signal){
 if(process.platform!=='win32')return Promise.resolve({reason:'Perlu Windows'})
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
