// Match the request itself. A job assigned by the mayor can be a joke.
const themes=[
 ['warga','Jadi warga',/\b(?:jadi|menjadi|daftar|sebagai|jdi|mau|ingin)\s+(?:seorang\s+)?(?:warga|rakyat biasa+)\b/],
 ['guru','Guru',/\b(?:guru|pengajar|mengajar|kepala sekolah)\b/],
 ['petani','Petani dan kebun',/\b(?:petani|bertani|berkebun|kebun sawit|sawit)\b/],
 ['ceo','CEO',/\b(?:ceo|direktur|pengusaha|boss? mudaa?)\b/],
 ['presiden','Presiden dan wapres',/\b(?:jadi|jdi|menjadi|ingin|mau) *(?:peresiden|pr[ei]siden|wapres|wakil presiden)\b|^(?:presiden|wapres)$/],
 ['kaya','Jadi kaya',/\b(?:milia[r ]*d[ea]r|sultan|(?:jadi|sukses|menjadi|orang) kaya)\b/],
 ['voli','Atlet voli',/\b(?:voli|volley|volleyball|bulu tangkis|badminton)\b/],
 ['maling','Maling komedi',/\b(?:jadi|jdi|menjadi|mau|mahu|ingin)\s+maling\b/],
 ['polisi','Polisi',/\b(?:polisi|polwan)\b/],
 ['satpam','Satpam dan ronda',/\b(?:satpa[mn]|sat pam|sekuriti|security|petugas keamanan|ronda|hansip)\b/],
 ['dokter','Dokter',/\b(?:dokter|perawat)\b/],
 ['pilot','Pilot',/\b(?:pilot|penerbang)\b/],
 ['tentara','Tentara',/\b(?:tent[ae]ra|tni|prajurit)\b/],
 ['sekretaris','Sekretaris',/\b(?:sekretaris|sekertaris|sekertaei)\b/],
 ['bengkel','Bengkel dan montir',/\b(?:bengkel|montir|mec?anic|mekanik|bekel motor)\b/],
 ['sepeda','Sepeda',/\b(?:sepeda[h]?|bmx|ontel)\b/],
 ['bangun','Bangunan dan renovasi',/\b(?:renovasi|kontraktor|arsitek|bikin rumah|bangun masjid|desainer rumah)\b/],
 ['koki','Koki',/\b(?:chef|koki|tukang masak)\b/],
 ['nasi','Nasi dan warteg',/\b(?:nasi|warteg)\b/],
 ['bakso','Jual bakso',/\b(?:jual\w*|tukang|dagang\w*|penjual)\s+(?:bakso|baso|cilok)\b/],
 ['kuah','Soto dan mi ayam',/\b(?:penjual|tukang|jualan|jual)\s+(?:soto|mie? ayam)\b/],
 ['jajan','Kue dan jajanan',/\b(?:kue|es krim|es potong|dessert|gorengan|seblak|cemilan|toko roti)\b/],
 ['lapak','Buka lapak',/\b(?:buka (?:lapak|warung|toko)|jual(?:an)? (?:buah|bunga|sayur)|(?:penjual|tukang) (?:bunga|sayur|buah)|pedagang)\b/],
 ['pelukis','Pelukis',/\b(?:pelukis|melukis|lukis|seniman|artist)\b/],
 ['artis','Artis dan selebriti',/\b(?:artis|aktor|aktris|seleb|bintang film)\b/],
 ['penyanyi','Penyanyi dan musisi',/\b(?:penyanyi|nyanyi|pengamen|musik|konser)\b/],
 ['barista','Barista dan kopi',/\b(?:barista|penjual kopi|tukang kopi|kedai kopi)\b/],
 ['nelayan','Nelayan dan nahkoda',/\b(?:nelayan|nahkoda|nakhoda|pelaut|penjaga pantai|kapten kapal)\b/],
 ['programmer','Programmer',/\b(?:programmer|developer|coding|koding|teknisi it)\b/],
 ['pamong','RT, RW dan kepala daerah',/\b(?:pak rt|bu rt|pak rw|bu rw|kepala desa|kades|bupati|pengganti (?:ibu |bu |pak )?wali ?kota)\b/],
 ['hakim','Hakim',/\b(?:hakim|pengadilan|sidang)\b/],
 ['londri','Tukang londri',/\b(?:tukang londri|londri|laundry)\b/],
 ['kebersihan','Kebersihan',/\b(?:tukang bersih|bersih bersih|kebersihan)\b/],
 ['pos','Tukang pos dan kurir',/\b(?:tukang pos|kurir|antar surat)\b/],
 ['supir','Supir dan angkot',/\b(?:supir|sopir|driver|angkot)\b/],
 ['hantu','Hantu kota',/\b(?:jadi|jdi|menjadi|mau|ingin|mahu)\s+hantu\b/],
 ['keluarga','Keluarga Kota Teluk',/\b(?:jadi|jdi|menjadi|mau|ingin|mahu)\s+(?:anak (?:baik|ibu|wali)|ibu (?:kota|warga|dari)|istri|suami)\b/],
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
