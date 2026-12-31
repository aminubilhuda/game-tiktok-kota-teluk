import {backdrop,places} from './atlas.mjs'

const demos=['demo-becak','demo-kite','demo-bakso','demo','demo-guard','demo-police']

export function residents(log,demoOnly=false){
 const people=[],counts=new Map()
 function collect(session){
  const seen=new Set()
  for(const row of log.read(session).reverse()){
   if(!row.comment||!row.name||row.gift||seen.has(row.actor))continue
   seen.add(row.actor)
   const job=row.chat?'':row.job||''
   const text=job+' '+row.comment
   const kite=/layang[- ]layang/i.test(text),becak=/\bbecak\b/i.test(text)
   const place=becak?'wahana':kite?'pantai':backdrop([row]).id
   const slot=counts.get(place)||0
   if(slot>=6)continue
   const title=job||(kite?'Pemain layang-layang':becak?'Penumpang becak':'Warga')
   if(people.some(p=>p.name===row.name&&p.title===title))continue
   counts.set(place,slot+1)
   people.push({name:row.name,title,place,position:slot,id:Number.isSafeInteger(row.id)&&row.id>=0?row.id:people.length})
  }
 }
 if(!demoOnly)for(const session of log.sessions()){
  try{collect(session)}catch{continue}
  if(people.length>=places.length*6)break
 }
 const demo=!people.length
 if(demo)for(const session of demos)collect(session)
 return {demo,people}
}

const uniforms=[
  [/polisi|polwan/i,'officer',0x355697,0],[/satpam/i,'guard',0x32504f,0],
  [/pilot/i,'pilot',0xfafafa,-1],[/bakso|koki|chef/i,'cook',0xdc442d,-1],
  [/layang/i,'kite',0x159d90,0],[/becak/i,'passenger',0xc34783,3],
  [/dokter|perawat/i,'medic',0xf8ffff,1],[/petani|nelayan/i,'farmer',0x359464,3],
  [/pemadam/i,'fire',0xea5123,0]
 ]

export function wardrobe(log,demoOnly=false){
 const roster=residents(log,demoOnly)
 for(const person of roster.people){
  const [,role,shirt,style]=uniforms.find(([pattern])=>pattern.test(person.title))||[null,'resident']
  Object.assign(person,{role,shirt,style})
 }
 return roster
}
