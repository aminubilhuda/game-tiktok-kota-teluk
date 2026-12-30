import {open,stat} from 'node:fs/promises'

const api='https://open.tiktokapis.com/v2/post/publish/'
async function call(path,token,body,request){
 if(!token)throw Error('Token TikTok video.upload belum dikonfigurasi.')
 const response=await request(api+path,{method:'POST',redirect:'error',signal:AbortSignal.timeout(20000),
  headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)})
 const result=await response.json()
 if(!response.ok||result.error?.code!=='ok'){
  if(response.status===401)throw Error('Perbarui token TikTok dengan izin video.upload.')
  throw Error('TikTok menolak permintaan ('+response.status+'). Periksa izin dan batas unggahan.')
 }
 return result.data
}
export async function uploadDraft(file,token,request=fetch){
 const {size}=await stat(file)
 if(!size||size>4_000_000_000)throw Error('Ukuran video tidak didukung.')
 const chunk=Math.min(size,10_000_000)
 const count=Math.floor(size/chunk)
 const data=await call('inbox/video/init/',token,{source_info:{source:'FILE_UPLOAD',video_size:size,chunk_size:chunk,total_chunk_count:count}},request)
 const target=new URL(data.upload_url)
 if(target.protocol!=='https:'||!target.hostname.endsWith('.tiktokapis.com')||!data.publish_id)throw Error('Tujuan unggahan TikTok tidak valid.')
 const handle=await open(file,'r')
 try{
  for(let i=0;i<count;i++){
   const start=i*chunk,end=i===count-1?size:start+chunk
   const body=Buffer.alloc(end-start)
   let read=0
   while(read<body.length){
    const {bytesRead}=await handle.read(body,read,body.length-read,start+read)
    if(!bytesRead)throw Error('File video berubah.')
    read+=bytesRead
   }
   const r=await request(target,{method:'PUT',redirect:'error',signal:AbortSignal.timeout(120000),body,
    headers:{'Content-Type':'video/mp4','Content-Length':String(body.length),'Content-Range':'bytes '+start+'-'+(end-1)+'/'+size}})
   await r.body?.cancel()
   if(r.status!==(i===count-1?201:206))throw Error('Transfer video gagal. Periksa kotak masuk TikTok sebelum mencoba lagi.')
  }
 }finally{await handle.close()}
 return data.publish_id
}
export async function draftStatus(id,token,request=fetch){
 const data=await call('status/fetch/',token,{publish_id:id},request)
 return data.status
}
