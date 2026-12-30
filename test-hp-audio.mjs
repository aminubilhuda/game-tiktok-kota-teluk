import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const html=readFileSync('hp.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const code=js.split('const processor=`')[1].split('`')[0]
let Processor,packet
runInNewContext(code,{
 AudioWorkletProcessor:class{port={postMessage:data=>{packet=Buffer.from(data.buffer.slice(0))}}},
 registerProcessor:(name,ctor)=>{assert.equal(name,'host-mic');Processor=ctor}
})
const mic=new Processor()
for(let i=0;i<13;i++)mic.process([[new Float32Array(128).fill(i===0?-.5:.25)]])
assert.equal(packet.length,3200)
let handlers={},played,ack
class AudioContext{
 currentTime=1
 state='running'
 async resume(){}
 createBuffer(channels,size,rate){
  assert.equal(rate,16000)
  const samples=new Float32Array(size)
  return {duration:size/rate,getChannelData:()=>samples}
 }
 createBufferSource(){return {connect(){},start(){played=this.buffer.getChannelData(0)}}}
}
const window={AudioContext}
window.top=window
runInNewContext(readFileSync('speech.js','utf8'),{
 window,AudioContext,location:{pathname:'/game'},document:{addEventListener(){}},
 EventSource:class{addEventListener(name,fn){handlers[name]=fn}},
 Audio:class{pause(){}},setInterval(){},atob,fetch:async(_,options)=>{ack=JSON.parse(options.body)}
})
handlers.receiver({data:'abc'})
await new Promise(resolve=>setImmediate(resolve))
assert.equal(ack.id,'abc')
handlers.mic({data:packet.toString('base64')})
assert.equal(played.length,1600)
assert(Math.abs(played[0]+.5)<.001)
assert(Math.abs(played[1599]-.25)<.001)
console.log('Simulated host mic capture and game playback OK')
