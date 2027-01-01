// Shared by the explorer and the story director. Coordinates mark unobstructed arrival points.
export const places=[
 ['kantor','Kantor Wali Kota',0,6,'Pusat kota',''],
 ['pantai','Pantai Mutiara',-72,3,'Pesisir','pantai|surf|liburan|berenang|penjaga pantai|lifeguard'],
 ['pasar','Pasar Ikan',-32,3,'Pesisir','pedagang|jualan|pasar|penjual|lapak|toko|sembako|londri|laundry|baju|cucian'],
 ['marina','Marina Layar',32,3,'Pesisir','nahkoda|nakhoda|pelayaran|kapten|kapal|marina|perahu|dermaga'],
 ['pelabuhan','Pelabuhan Timur',72,3,'Pesisir','pelabuhan|nelayan|memancing|ikan|pelaut'],
 ['kebun','Kebun Angin',-72,36,'Barat','petani|kebun|bertani|sawah|bunga|sawit|kebun sawit|panen|tukang bersih|bersih bersih|kebersihan'],
 ['klinik','Rumah Sakit Teluk',-24,36,'Pusat kota','dokter|perawat|medis|sakit|bidan'],
 ['wahana','Taman Bianglala',24,36,'Pusat kota','wahana|bianglala|hiburan|badut|bermain'],
 ['stadion','Stadion Garuda',72,36,'Timur','sepak bola|bola|atlet|stadion|olahraga|voli|volley|badminton|basket|renang'],
 ['sekolah','Sekolah Bahari',-72,72,'Barat','guru|murid|sekolah|pelajar|belajar|dosen'],
 ['kafe','Kedai Senja',-24,72,'Pusat kota','bakso|koki|chef|makan|barista|kopi|masak|warung|kafe|cafe|mie ayam|mi ayam|nasi goreng|es teh|cilok|minuman|penjual kopi|tukang kopi'],
 ['kota','Menara Niaga',24,72,'Pusat kota','programmer|pengusaha|arsitek|bisnis|direktur|gedung|kantoran|ceo|boss|bos muda|sultan|miliader|miliarder|tukang pos|kurir|supir|sopir|driver|angkot'],
 ['seni','Panggung Warna',72,72,'Timur','penyanyi|penari|pelukis|seniman|musik|konser|panggung|aktor|artis|pengamen|gitar|lagu|lukis|melukis'],
 ['bandara','Bandara Samudra',-72,108,'Selatan','pilot|pesawat|bandara|pramugari|penerbang'],
 ['damkar','Pos Pemadam',-24,108,'Selatan','pemadam|damkar|kebakaran|api'],
 ['polisi','Markas Polisi',24,108,'Selatan','polisi|satpam|tentara|detektif|polwan|keamanan'],
 ['bengkel','Garasi Balap',72,108,'Selatan','mekanik|montir|bengkel|pembalap|mobil|motor']
].map(([id,name,x,z,area,words])=>({id,name,x,z,area,words}))

export function backdrop(rows,choice){
 if(choice&&choice!=='auto'){
  const specific=places.find(p=>p.id===choice)
  if(!specific)throw Error('Lokasi tidak tersedia.')
  return specific
 }
 for(const p of rows){
  if(p.gift)continue
  for(const text of [p.job,p.comment]){
   const match=places.find(site=>site.words&&new RegExp('\\b('+site.words+')\\b','i').test(text||''))
   if(match)return match
  }
 }
 return places[0]
}

// Keep the previous set for follow-up lines with no new location cue.
export function locations(rows,choice){
 const manual=choice&&choice!=='auto'
 let current=backdrop(rows,choice)
 return rows.map(row=>{
  if(!manual){
   const next=backdrop([row])
   if(next.id!=='kantor')current=next
  }
  const {id,name,x,z}=current
  return {id,name,x,z}
 })
}
