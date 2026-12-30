// Resolve vehicle intent before accepting the model's low-detail geometry.
const vehicle=/\b(?:be[ct]ak|betjak|beca|rickshaw|pedicab|trishaw)(?:nya|ku|mu)?\b/i
export const isBecak=s=>vehicle.test(String(s||'').replaceAll('_',' '))
export const isDriver=s=>/\b(?:abang|tukang|pengemudi|pengayuh|sopir|supir|mengayuh|ngayuh|mengendarai|gowes|narik)\s+(?:sebuah\s+)?(?:becak|beca|betjak)\b/i.test(s)
export function rideMode(description){
 if(/turun dari|penumpang turun|turun becak|becak turun|keluar dari|exit/.test(description))return 'exit'
 if(/naik ke|menaiki|melangkah naik|duduk di|naik becak|becak naik|board/.test(description))return 'board'
 if(/parkir|menunggu|memanggil|melambaikan|menghampiri|berhenti|park/.test(description))return 'park'
 return 'ride'
}
export function placeBecak(beats,comment){
 const wants=isBecak(comment)
 const shown=beats.filter(b=>b.motion.items.some(i=>i.model==='becak'))
 if(wants&&!shown.length)return false
 let boarded=false
 for(const beat of shown){
  const {motion}=beat,vehicle=motion.items.find(i=>i.model==='becak')
  const description=(vehicle.label+' '+beat.text).replace(/[-_]/g,' ').toLowerCase()
  const driver=isDriver(comment)||(!wants&&isDriver(description))
  let mode=rideMode(description)
  const path=vehicle.keys.at(-1)[1]-vehicle.keys[0][1]
  if(mode==='board'&&(boarded||Math.abs(path)>1.3))mode='ride'
  if(mode==='park'&&boarded)mode='ride'
  if((wants&&shown.length===1)||driver&&mode==='board')mode='ride'
  if(mode==='ride'||mode==='board')boarded=true
  if(mode==='exit')boarded=false
  // Do not let an AI wrist key or tiny scale turn a vehicle into a handheld toy.
  const dir=path<-.25?-1:1
  if(mode==='ride'&&Math.abs(path)<1.3){
   vehicle.keys=[[0,-2.65,0,0,0,0,0,1,0],[100,2.65,0,0,0,0,0,1,0]]
  }
  if(mode!=='ride')vehicle.keys=[[0,-.28,0,0,0,0,0,1,0]]
  for(const k of vehicle.keys){
   k[1]=Math.max(-3,Math.min(3,k[1]))
   k[2]=k[3]=k[4]=k[5]=k[6]=k[8]=0;k[7]=1
  }
  motion.ride={driver,mode,dir,origin:vehicle.keys[0][1]}
  motion.items=motion.items.filter(i=>i.model!=='becak'||i===vehicle)
 }
 return true
}

export function becakStory(comment,place,rejected=false){
 const driver=isDriver(comment)
 const sites=place&&place!=='auto'?[place,place,place,place]:['pasar','marina','pantai','kota']
 const lines=driver?[
  'Pagi itu, seorang pengayuh becak menanti penumpang di tepi jalan.',
  'Penumpang pertamanya ingin melihat perahu sebelum berangkat kerja.',
  'Ia mengayuh perlahan agar penumpangnya sempat menikmati pemandangan.',
  'Mereka tiba tepat waktu. Penumpang itu turun dari becak sambil tersenyum.'
 ]:[
  'Sebuah becak berhenti. Bangku depannya masih kosong.',
  'Ia naik ke kursi depan, penasaran ke mana roda tiga ini akan membawanya.',
  'Becak melaju pelan. Angin laut menyelinap di bawah kanopinya.',
  'Ia turun dari becak dan berterima kasih kepada sang pengayuh.'
 ]
 if(place&&place!=='auto'||!driver)sites[1]=sites[0]
 if(rejected){
  sites.fill(sites[0])
  lines[2]='Baru beberapa kayuhan, becak berhenti. Rantainya lepas!'
  lines[3]='Penumpang turun di tempat semula. Perjalanan terpaksa dibatalkan.'
 }
 return {title:rejected?'Rantai Lepas di Pasar':driver?'Kayuhan Pertama':'Keliling Teluk Naik Becak',models:[],scenes:lines.map((caption,i)=>({
  place:sites[i],caption,seconds:4,mood:rejected&&i>=2?'sedih':'senang',sound:rejected&&i===2?'jatuh':'sunyi',camera:[[0,0,1.5,0,10,15,10]],
  people:[{who:0,mood:rejected&&i>=2?'sedih':'senang',keys:[[0,0,0,15],[100,0,0,25]]}],
  items:[{model:'becak',keys:[[0,0,0,0],[100,0,0,0]]}]
 }))}
}
