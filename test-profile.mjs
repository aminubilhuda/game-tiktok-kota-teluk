import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {handle,s,reset} from './server.mjs'
const url='https://p16-pu-sign-useast8.tiktokcdn-us.com/avatar.webp'
for(const [data,expected] of [[{profilePictureUrl:url},url],[{user:{avatarThumb:{urlList:[url]}}},url],[{},undefined],[{profilePictureUrl:'https://other.invalid/a'},undefined]]){
 reset(false)
 handle('chat',{uniqueId:'Tes',comment:'halo',...data})
 assert.equal(s.queue[0].photo,expected)
}
const ui=readFileSync('overlay.js','utf8')
const code=ui.slice(ui.indexOf('const photos='),ui.indexOf('function citizenCard'))
let drawn=0,avatar=0
const g=new Proxy({drawImage(){drawn++}},{get:(o,k)=>o[k]||(()=>{})})
class Photo{complete=true;naturalWidth=140;naturalHeight=140}
const draw=new Function('g','Image','citizenPortrait','local','url',code+`
const p={photo:url}
loadPhotos([p])
drawPhoto(p,10,44,68,72,4)
drawPhoto(p,22,390,36,36,18)
loadPhotos([])
drawPhoto(p,10,44,68,72,4)`)
draw(g,Photo,()=>avatar++,(_x,_y,_w,fn)=>fn(),url)
assert.equal(drawn,2)
assert.equal(avatar,1)
console.log('Profile photo parsing, image drawing and fallback OK')
