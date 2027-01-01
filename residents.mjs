import {backdrop} from './atlas.mjs'

const demos=['demo-becak','demo-kite','demo-bakso','demo','demo-guard','demo-police']
const destinations=[
 [/guru|anak|pelajar|pintar/,'sekolah'],[/kopi|bakso|cilok|es teh/,'kafe'],
 [/sawit/,'kebun'],[/maling|hakim|perusuh/,'polisi'],[/penyanyi|artis|pengamen/,'seni'],
 [/supir|sopir|ontel|angkot/,'bengkel'],[/londri|bersih|tukang pos|pedagang/,'pasar'],
 [/atlet|voli|pemain/,'stadion'],[/miliader|miliarder|boss|sultan|ceo|sekretaris/,'kota'],
 [/penjaga pantai/,'pantai'],[/hantu|becak|ufo|warga|diri sendiri/,'wahana']
]
function destination(row,title){
 const match=destinations.find(([pattern])=>pattern.test(title.toLowerCase()))
 if(match)return match[1]
 const site=backdrop([row]).id
 return site==='kantor'&&title==='Warga'?'wahana':site
}

export function residents(log,demoOnly=false){
 const people=[],counts=new Map()
 function collect(session){
  const seen=new Set()
  for(const row of log.read(session).reverse()){
   if(!row.comment||!row.name||row.gift)continue
   const job=row.chat?'':row.job||''
   const text=job+' '+row.comment
   const kite=/layang[- ]layang/i.test(text),becak=/\bbecak\b/i.test(text)
   const title=job.trim()||(kite?'Pemain layang-layang':becak?'Penumpang becak':'Warga')
   // Actor numbers are local to one recording. Keep every distinct role.
   const key=JSON.stringify([row.actor??row.name,title.toLowerCase()])
   if(seen.has(key))continue
   seen.add(key)
   const place=kite?'pantai':becak?'wahana':destination(row,title)
   const slot=counts.get(place)||0
   counts.set(place,slot+1)
   people.push({name:row.name,title,place,position:slot,id:Number.isSafeInteger(row.id)&&row.id>=0?row.id:people.length,
    comment:String(row.comment||'').slice(0,140),line:String(row.line||'').slice(0,160),accepted:!row.effect})
  }
 }
 if(!demoOnly)for(const session of log.sessions()){
  try{collect(session)}catch(error){
   // A missing or incomplete recording should not hide the other sessions.
   if(!(error instanceof SyntaxError)&&error.code!=='ENOENT')throw error
   console.warn('Rekaman warga tidak terbaca:',session)
  }
 }
 const demo=!people.length
 if(demo)for(const session of demos)collect(session)
 return {demo,people}
}

const uniforms=[
 [/polisi|polwan/i,'officer',0x355697,0],[/satpam/i,'guard',0x32504f,0],
 [/pilot/i,'pilot',0xfafafa,-1],[/bakso|koki|chef|cilok/i,'cook',0xdc442d,-1],
 [/layang/i,'kite',0x159d90,0],[/becak/i,'passenger',0xc34783,3],
 [/dokter|perawat/i,'medic',0xf8ffff,1],[/petani|nelayan/i,'farmer',0x359464,3],
 [/pemadam/i,'fire',0xea5123,0],[/guru/i,'teacher',0x19776d,2],
 [/presiden|bupati|walikota|kepala desa|pak r[tw]/i,'official',0x233451,-1],
 [/ceo|boss|miliader|miliarder|sekretaris/i,'executive',0x493970,2],
 [/sultan|raja/i,'royal',0x8b2050,-1],[/maling/i,'thief',0x36404c,0],
 [/penyanyi|artis|pengamen/i,'singer',0xb0318b,1],
 [/atlet|pemain/i,'athlete',0xe33536,-1],[/supir|sopir|angkot/i,'driver',0x276a92,0],
 [/pedagang|penjual|londri|bersih/i,'vendor',0x25906b,3],
 [/nahkoda|nakhoda/i,'pilot',0xffffff,-1],[/tukang pos/i,'post',0xff8026,0],
 [/hakim/i,'judge',0x22273a,2],[/hantu/i,'ghost',0xe7fafc,-1],
 [/penjaga pantai/i,'lifeguard',0xf43432,0],
 [/anak baik|anak angkat|anak ibu/i,'student',0xf6ac24,0],
 [/ibu kota|ibu warga|istri/i,'family',0x9056bd,1],
 [/penguasa|pawang/i,'performer',0x1c8690,3],
 [/warga kehormatan/i,'official',0x2d6658,-1]
]

export function wardrobe(log,demoOnly=false){
 const roster=residents(log,demoOnly)
 for(const person of roster.people){
  const [,role,shirt,style]=uniforms.find(([pattern])=>pattern.test(person.title))||[null,'resident']
  Object.assign(person,{role,shirt,style})
 }
 return roster
}
