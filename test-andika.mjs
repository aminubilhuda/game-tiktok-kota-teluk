import assert from 'node:assert/strict'
import {moods,emotionFor} from './andika.mjs'
import {promptFor,readDecision} from './conversation.mjs'
import {createTTS} from './tts.mjs'
import {s,reset,handle} from './server.mjs'
const schema=promptFor({comment:'halo'}).generationConfig.responseJsonSchema
assert.deepEqual(schema.properties.emotion.enum,Object.keys(moods))
for(const emotion of Object.keys(moods)){
 const p=readDecision(JSON.stringify({job:'',line:'Selamat datang!',outcome:'chat',emotion}),{})
 assert.equal(emotionFor(p),emotion)
}
assert.equal(emotionFor({effect:'zap',emotion:'invalid'}),'marah')
reset(false)
handle('chat',{uniqueId:'Test',comment:'pak aku capek'})
assert.equal(s.queue[0].emotion,'sedih')
const tts=createTTS({request:()=>assert.fail('TTS should be offline')})
const r=await tts.speak('Halo!','Puck','andika',AbortSignal.timeout(6000),6000,false,'kaget')
if(r.audio)assert.equal(r.audio.toString('ascii',0,4),'RIFF')
else assert.match(r.reason,/Pasang suara|Perlu Windows/)
console.log('Emotion routing OK',r.source||r.reason)
