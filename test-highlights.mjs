import {strict as assert} from 'node:assert'
import {mkdtemp,writeFile,unlink,rmdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {library,highlight,captionFor} from './highlights.mjs'
import {uploadDraft,draftStatus} from './tiktok-draft.mjs'

const rows=[
 {actor:1,comment:'Aku mau jadi pilot',effect:'rocket',time:0},
 {actor:2,comment:'Pelukis',time:1000},
 {actor:1,comment:'Boleh coba lagi?',time:2000}
]
assert.equal(highlight(rows.slice(0,1),new Set(),89999),undefined)
assert.deepEqual(highlight(rows,new Set(),2001),[0,2])
assert.deepEqual(highlight(rows,new Set([0,2]),100000),[1])
assert.equal(highlight([{actor:1,gift:'rose',time:0}],new Set(),100000),undefined)
assert.match(captionFor(rows),/Aku mau jadi pilot.*\n.*\n\n#KotaTeluk/)
const root=await mkdtemp(join(tmpdir(),'clip-test-'))
const id=randomUUID(),file=join(root,'film-'+id+'.mp4')
const data={id,session:'local',created:10000,indices:[0,2],auto:true,caption:'tes'}
const store=library(root)
const token='fake-for-tests'
const mock=data=>Response.json({error:{code:'ok'},data})
try{
 await writeFile(file,Buffer.alloc(21000000))
 await store.save(data)
 assert(store.next('local',rows,309999).wait)
 assert.deepEqual(store.next('local',rows,310000).indices,[1])
 await assert.rejects(store.action('draft',{id,consent:false}))
 await store.save({...data,demo:true})
 await assert.rejects(store.action('draft',{id,consent:true}))
 await store.save({...data,publishId:'abc',status:'SEND_TO_USER_INBOX'})
 await assert.rejects(store.action('draft',{id,consent:true}))
 await store.action('caption',{id,caption:'Baru'})
 const item=(await store.action('library',{})).films[0]
 assert.equal(item.caption,'Baru')
 assert(!item.publishId)
 const chunks=[]
 const pub=await uploadDraft(file,token,async(url,opts)=>{
  if(opts.method==='POST'){
   assert(url.endsWith('/inbox/video/init/'))
   assert.equal(opts.headers.Authorization,'Bearer '+token)
   assert.equal(JSON.parse(opts.body).source_info.total_chunk_count,2)
   return mock({upload_url:'https://open-upload.tiktokapis.com/video/?test',publish_id:'abc'})
  }
  assert(!opts.headers.Authorization)
  chunks.push(opts.headers['Content-Range'])
  return new Response(null,{status:chunks.length===1?206:201})
 })
 assert.equal(pub,'abc')
 assert.deepEqual(chunks,['bytes 0-9999999/21000000','bytes 10000000-20999999/21000000'])
 assert.equal(await draftStatus(pub,token,async()=>mock({status:'SEND_TO_USER_INBOX'})),'SEND_TO_USER_INBOX')
 await assert.rejects(uploadDraft(file,token,async()=>mock({upload_url:'https://example.com/',publish_id:'abc'})))
 await assert.rejects(uploadDraft(file,''))
 console.log('Clip selection, cooldown, caption, consent, duplicate protection and TikTok draft mock OK')
}finally{
 await unlink(file)
 await unlink(join(root,'film-'+id+'.json'))
 await rmdir(root)
}
