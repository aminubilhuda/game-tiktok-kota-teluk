// Match the request itself. A job assigned by the mayor can be a joke.
const themes=[
 ['warga','Jadi warga',/\b(?:jadi|menjadi|daftar|sebagai|jdi|mau|ingin)\s+(?:seorang\s+)?(?:warga|rakyat biasa+)\b/],
 ['guru','Guru',/\b(?:guru|pengajar|mengajar|kepala sekolah)\b/],
 ['ceo','CEO',/\b(?:ceo|direktur)\b/],
 ['presiden','Presiden dan wapres',/\b(?:jadi|jdi|menjadi|ingin|mau) *(?:peresiden|pr[ei]siden|wapres|wakil presiden)\b|^(?:presiden|wapres)$/],
 ['kaya','Jadi kaya',/\b(?:milia[r ]*d[ea]r|(?:jadi|sukses|menjadi|orang) kaya)\b/],
 ['polisi','Polisi',/\b(?:polisi|polwan)\b/],
 ['satpam','Satpam dan ronda',/\b(?:satpa[mn]|sat pam|sekuriti|security|petugas keamanan|ronda|hansip)\b/],
 ['dokter','Dokter',/\b(?:dokter|perawat)\b/],
 ['pilot','Pilot',/\b(?:pilot|penerbang)\b/],
 ['tentara','Tentara',/\b(?:tent[ae]ra|tni|prajurit)\b/],
 ['sekretaris','Sekretaris',/\b(?:sekretaris|sekertaris|sekertaei)\b/],
 ['bengkel','Bengkel dan montir',/\b(?:bengkel|montir|mec?anic|mekanik|bekel motor)\b/],
 ['sepeda','Sepeda',/\b(?:sepeda[h]?|bmx)\b/],
 ['bangun','Bangunan dan renovasi',/\b(?:renovasi|kontraktor|arsitek|bikin rumah|bangun masjid|desainer rumah)\b/],
 ['koki','Koki',/\b(?:chef|koki|tukang masak)\b/],
 ['nasi','Nasi dan warteg',/\b(?:nasi|warteg)\b/],
 ['bakso','Jual bakso',/\b(?:jual\w*|tukang|dagang\w*|penjual)\s+bakso\b/],
 ['kuah','Soto dan mi ayam',/\b(?:penjual|tukang|jualan|jual)\s+(?:soto|mie? ayam)\b/],
 ['jajan','Kue dan jajanan',/\b(?:kue|es krim|es potong|dessert|gorengan|seblak|cemilan|toko roti)\b/],
 ['lapak','Buka lapak',/\b(?:buka (?:lapak|warung|toko)|jual(?:an)? (?:buah|bunga|sayur)|(?:penjual|tukang) (?:bunga|sayur|buah)|pedagang)\b/],
 ['ikut','Ikut bergabung',/^(?:(?:aku|saya|mau|boleh|pengen|ingin) )*(?:ikutt?(?: gabung)?|gabung)$/]
]
export function themeOf(row){
 if(!row?.comment||row.gift)return
 const text=row.comment.toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()
 return themes.find(([, ,re])=>re.test(text))?.[0]
}
export function popular(rows){
 const groups=new Map()
 for(const [index,p] of rows.entries()){
  const key=themeOf(p)
  if(!key||!p.line)continue
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(index)
 }
 return themes.flatMap(([key,label])=>{
  const indices=groups.get(key)
  if(!indices||indices.length<3)return []
  const actors=new Set(indices.map(i=>rows[i].actor))
  return [{key,label,indices,actors:actors.size}]
 }).sort((a,b)=>b.indices.length-a.indices.length)
}
