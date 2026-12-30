import {compileFilm} from './screenplay.mjs'
import {themeOf} from './popular.mjs'

// Local choreography uses the same validated tracks and props as AI Director.
// Pose parameters after yaw describe arms, crouch/jump, torso and gaze.
const pose=(t,x,yaw,left=0,right=0,lift=0,lean=0,nod=0,z=0)=>[t,x,z,yaw,lift,lean,0,nod,left,right]
const person=(who,mood,...keys)=>({who,mood,keys})
const hero=(...keys)=>person(0,'senang',...keys)
const item=(model,...keys)=>({model,keys})
const grip=(t,hand,scale=1)=>[t,0,0,0,0,0,0,scale,hand]
const still=(model,x,y,z,scale=1)=>item(model,[0,x,y,z,0,0,0,scale])
const block=(color,box,shape='box')=>({color,box,shape})
const shots=[
 [[0,0,1.45,0,8,-16,12],[100,0,1.35,0,6,6,6]],
 [[0,0,1.3,0,7,20,10],[100,0,1.15,0,5,-8,16]],
 [[0,0,1.25,0,6,-12,8],[100,0,1.3,0,7,12,5]],
 [[0,0,1.4,0,6,9,4],[100,0,1.5,0,9,-15,14]]
]
function film(title,place,models=[]){
 const scenes=[]
 return {title,models,scenes,add(caption,sound,people,items,mood='senang'){
  scenes.push({caption,place,sound,people,items,mood,camera:shots[scenes.length],seconds:3.3})
 }}
}
function cheer(who,x){
 return person(who,'tertawa',pose(0,x,-45),pose(35,x,-20,140,150,.31),pose(56,x,-25,100,110),pose(80,x,-45,30,145),pose(100,x,-45,10,114))
}
function wind(title,place,lines,model='kertas',child=false){
 const f=film(title,place),who=child?2:1
 const watcher=person(who,'kaget',pose(0,1,-60,70,35),pose(48,1.15,-52,150,115,0,0,-25),pose(100,1.24,-58,80,68))
 f.add(lines[0],'angin',[hero(pose(0,-1.4,55),pose(60,-.88,40,28,68,0,0,-26),pose(100,-.97,-30,122,90,0,0,-30)),watcher],
  [item(model,grip(0,-who-1),[24,.28,2,.45,-32],[60,-.35,2.85,.4,18],[100,-1.63,2.48,.35,86])],'kaget')
 f.add(lines[1],'lari',[hero(pose(0,1.15,-70,30,88),pose(40,-.62,-57,88,105),pose(67,-1,-18,154,158,.48),pose(85,-1,12,91,111,-.2,12),pose(100,-1,25,40,91))],
  [item(model,[0,-.43,2.74,.4,48],[38,-1.39,2.4,.45,-12],grip(67,1),grip(100,1))])
 const h=child?-.32:0
 f.add(lines[2],'serah',[hero(pose(0,-2,75,8,89),pose(44,-.84,63,35,80,h,child?18:5),pose(100,-.85,57,12,22)),
  person(who,'senang',pose(0,.98,-60),pose(60,.76,-57,80,59),pose(100,.83,-24,100,38))],
  [item(model,grip(0,1),grip(46,1),grip(64,-who-1),grip(100,-who-1))])
 f.add(lines[3],'langkah',[hero(pose(0,-.85,60),pose(32,-.8,15,24,143),pose(70,-.71,8,10,115),pose(100,-.71,4,20,150)),cheer(who,.8)],
  [item(model,grip(0,-who-1))])
 return f
}

function garden(){
 const f=film('Satu Pot untuk Tetangga Baru','wahana')
 const kid=person(2,'sedih',pose(0,.98,-35,65,65),pose(35,1.14,-49,130,110),pose(100,1,-55,12,20,0,18,22))
 f.add('Senggolan kecil membuat pot bunga si kecil terguling.','jatuh',[
  hero(pose(0,-2,74),pose(58,-.89,56,35,80),pose(100,-.77,50,38,50,0,11,18)),kid],
  [item('pot',[0,.12,0,.45],[40,-.15,.29,.45,90],[100,-.15,.29,.45,90]),
   item('bunga',[0,.12,.77,.45],[38,-.45,1,.7,80],[72,-.88,.13,.84,92],[100,-.88,.13,.84,92])],'kaget')
 f.add('Calon warga baru berjongkok dan menegakkan potnya.','langkah',[
  hero(pose(0,-.77,50,38,50),pose(35,-.62,48,22,25,-.44,38,22),pose(74,-.62,48,42,34,-.42,28,12),pose(100,-.71,28,24,20,-.38,30))],
  [item('pot',[0,-.15,.29,.45,90],[35,-.15,.29,.45,90],[74,.13,0,.45],[100,.13,0,.45]),still('bunga',-.88,.13,.84)])
 f.add('Bunganya masih utuh! Pelan-pelan, ia menanamnya kembali.','serah',[
  hero(pose(0,-.71,28,24,20,-.38,30),pose(30,-.7,-25,19,15,-.46,42),pose(60,-.7,50,32,62,-.25,16),pose(100,-.8,50)),kid],
  [still('pot',.13,0,.45),item('bunga',[0,-.88,.13,.84,92],[28,-.88,.13,.84,92],grip(54,1),[78,.13,.8,.45],[100,.13,.8,.45])])
 f.add('Si kecil membalas dengan setangkai bunga untuk tetangga barunya.','serah',[
  hero(pose(0,-.8,50),pose(45,-.76,60,25,65,-.32,18),pose(100,-.9,14,5,108)),cheer(2,.79)],
  [still('pot',.13,0,.45),still('bunga',.13,.8,.45),item('bunga',grip(0,-3),grip(38,-3),grip(62,1),grip(100,1))])
 return f
}

function school(){
 const plane={name:'pesawat kertas',blocks:[
  block('#fff7dc',[0,0,0,.76,.04,.17]),block('#ffb928',[-.08,.05,.18,.52,.03,.29,0,14,21]),
  block('#ffb928',[-.08,.05,-.18,.52,.03,.29,0,-14,-21]),block('#e97a30',[-.12,-.07,0,.43,.13,.035]),
  ...[-1,1].map(d=>block('#ed6039',[-.14,.09,d*.29,.35,.03,.05,0,d*14,d*21]))]}
 const f=film('Pelajaran yang Bisa Terbang','sekolah',[plane])
 f.add('Pesawat kertas seorang murid menukik tepat di depan calon guru.','jatuh',[
  hero(pose(0,-1.5,45),pose(58,-.99,40,50,60),pose(100,-.9,36,18,40,0,16,21)),
  person(2,'sedih',pose(0,1,-68,110,78),pose(40,1,-65,87,78),pose(100,.96,-34,0,0,0,16,22))],
  [item(plane.name,grip(0,-3),[25,.18,1.48,.55,22,0,180],[65,-.46,.12,.6,0,0,180],[100,-.46,.12,.6,0,0,180])],'kaget')
 f.add('Ia memungutnya, lalu meluruskan kedua sayap yang terlipat.','serah',[
  hero(pose(0,-.9,36,18,40),pose(30,-.78,18,22,18,-.46,40),pose(55,-.45,18,64,80),pose(82,-.45,24,90,80),pose(100,-.45,48,35,86))],
  [item(plane.name,[0,-.46,.12,.6],[30,-.46,.12,.6],grip(55,1),grip(100,1))])
 f.add('Kali ini si murid mencoba lagi, dengan hidung pesawat sedikit terangkat.','serah',[
  hero(pose(0,-.45,48,35,86),pose(48,-.7,62,48,64,-.24,18),pose(100,-1,40,22,129)),
  person(2,'senang',pose(0,1.52,-77),pose(50,.83,-60,85,55),pose(100,.85,-60,119,32))],
  [item(plane.name,grip(0,1),grip(40,1),grip(62,-3),grip(100,-3))])
 f.add('Berhasil! Pesawatnya melayang melewati kepala sang guru.','angin',[
  hero(pose(0,-1,40,22,129),pose(46,-.82,0,120,130,0,0,-32),pose(100,-1.5,-64,79,140)),cheer(2,.85)],
  [item(plane.name,grip(0,-3),[24,.15,1.94,.63,-32,0,180],[64,-.67,2.97,.7,-8,0,180],[100,-3,2.58,.7,22,0,180])])
 return f
}
function repair(shop){
 const wrench={name:'kunci pas',blocks:[
  block('#90acba',[0,0,0,.085,.53,.09]),block('#335e84',[0,-.1,0,.11,.29,.11]),
  block('#bbcbd6',[0,.25,0,.22,.09,.1]),...[-1,1].map(d=>block('#bbcbd6',[d*.1,.31,0,.07,.17,.1,-d*18]))]}
 const f=film(shop?'Roda Terakhir di Bengkel':'Sepeda untuk Hari Pertama',shop?'bengkel':'sekolah',[wrench])
 const bike=still('sepeda',0,0,-1)
 f.add(shop?'Roda sepeda goyah saat pemiliknya tiba di bengkel.':'Seorang anak hendak mencoba sepeda baru, tapi setangnya miring.','jatuh',[
  hero(pose(0,-2,75),pose(45,-.8,64,65,68),pose(100,-.34,138,38,44,0,12,22)),
  person(2,'kaget',pose(0,1.72,-70),pose(55,1.43,-56,120,72),pose(100,1.28,-60,60,52))],
  [item('sepeda',[0,.8,0,-1],[38,.18,.05,-1,7],[65,.1,.04,-1,-5],[100,0,0,-1])],'kaget')
 f.add('Ia memeriksa bautnya, lalu mengambil kunci pas.','langkah',[
  hero(pose(0,-.34,138,38,44),pose(36,.21,151,40,52,-.25,32),pose(65,.03,39,15,21,-.44,38),pose(100,.11,110,33,88))],
  [bike,item(wrench.name,[0,.6,.07,.55,90],[65,.6,.07,.55,90],grip(90,1),grip(100,1))])
 f.add('Dua putaran kecil mengencangkan baut yang longgar.','serah',[
  hero(pose(0,.11,110,33,88),pose(24,.64,133,60,72,-.25,22),pose(42,.64,140,65,48,-.3,25),pose(66,.64,133,60,77,-.25,22),pose(89,.64,140,65,48,-.3,25),pose(100,.64,140,65,64,-.25,22))],
  [bike,item(wrench.name,grip(0,1),[23,.64,.64,-.86,30],[42,.64,.64,-.86,-43],[66,.64,.64,-.86,30],[89,.64,.64,-.86,-43],[100,.64,.64,-.86])])
 f.add('Sepeda kembali lurus. Si kecil menuntunnya dengan bangga.','langkah',[
  hero(pose(0,-1.17,54),pose(44,-1,48,24,150),pose(80,-1,58,12,110),pose(100,-1,60,15,138)),
  person(2,'senang',pose(0,.55,126,76,85),pose(50,1.15,108,75,88),pose(100,2.04,128,80,74))],
  [item('sepeda',[0,0,0,-1],[100,1.67,0,-1])])
 return f
}

function meal(key,text){
 const recipes={
  nasi:['Sarapan Terakhir','Nasi tinggal satu porsi saat dua pelanggan datang.','Ia membagi nasi dan lauk ke dua piring.','Dua piring kecil, cukup untuk sarapan berdua.'],
  bakso:['Bakso untuk Berdua','Panci hampir kosong. Dua anak masih menunggu bakso.','Ia membagi bakso terakhir ke dua mangkuk kuah hangat.','Keduanya pulang membawa bakso hangat.'],
  kuah:['Dua Mangkuk Hangat','Dua anak berteduh di kedai saat angin laut bertiup.','Ia menyiapkan dua mangkuk '+(/soto/i.test(text)?'soto':'mi ayam')+' hangat.','Kedua anak itu akhirnya bisa makan bersama.'],
  jajan:['Pembeli Pertama','Dua anak mengintip dagangan yang baru saja dibuka.','Ia membungkus dua jajanan dengan pita kecil.','Dua pelanggan pertamanya melompat kegirangan.'],
  koki:['Meja Kecil di Kedai Senja','Dua kursi belum terisi saat kedai hampir tutup.','Sang koki melihat dua anak dan menyiapkan makan malam.','Malam itu, tak ada yang pulang dengan perut kosong.']
 }
 const [title,opening,cook,end]=recipes[key]
 const rice={name:'piring nasi',blocks:[
  block('#279ca8',[0,-.08,0,.69,.06,.69],'cylinder'),block('#fffada',[0,-.03,0,.64,.06,.64],'cylinder'),
  block('#fffaf0',[-.07,.04,0,.36,.22,.4],'sphere'),block('#ab461b',[.14,.05,.1,.19,.14,.22],'sphere'),
  block('#68ae43',[.15,.04,-.12,.19,.12,.22],'sphere'),block('#ed4324',[.11,.13,.08,.12,.06,.12],'sphere')]}
 const snack={name:'bungkusan',blocks:[block('#ffc664',[0,0,0,.45,.27,.35]),block('#e7504d',[0,0,0,.065,.29,.37]),
  ...[-1,1].map(d=>block('#ff6861',[d*.056,.18,0,.14,.08,.08,d*32]))]}
 const custom=key==='nasi'?rice:key==='jajan'?snack:null
 const dish=custom?.name||'mangkuk',f=film(title,'kafe',custom?[custom]:[])
 const counter=key==='bakso'?still('gerobak',-1.18,0,-1.39):still('meja',-.7,0,-1.33)
 const guest=person(2,'santai',pose(0,1.81,-75),pose(65,.93,-52,47,65),pose(100,.86,-56,74,72))
 const pair=person(3,'senang',pose(0,1.94,-60),pose(100,1.86,-59,40,50))
 f.add(opening,'langkah',[hero(pose(0,-1.2,152),pose(50,-.65,54,45,65),pose(100,-.65,58,18,96)),guest,pair],[counter])
 f.add(cook,'serah',[hero(pose(0,-.65,166,22,65),pose(35,-.68,177,78,75,-.11,21),pose(68,-.65,89,82,82),pose(100,-.65,15,82,82))],
  [counter,...[1,-1].map(d=>item(dish,[0,-.68-d*.36,1.23,-1],[35,-.68-d*.36,1.23,-1],grip(58,d),grip(100,d)))])
 f.add('Porsi pertama untuk si kecil. Yang satu lagi untuk kakaknya.','serah',[
  hero(pose(0,-.65,15,82,82),pose(34,-.73,58,81,68,-.3,14),pose(59,-.77,18,81,18),pose(80,-.75,-58,80,17),pose(100,-.74,-51,22,8)),
  person(2,'senang',pose(0,.83,-58,71,48),pose(50,.72,-56,81,50),pose(100,1,-30,80,59)),
  person(3,'senang',pose(0,-2.55,68),pose(65,-2.14,62,15,80),pose(100,-2.18,50,35,85))],
  [item(dish,grip(0,1),grip(26,1),grip(43,-3),grip(100,-3)),item(dish,grip(0,-1),grip(71,-1),grip(86,4),grip(100,4))])
 f.add(end,'langkah',[hero(pose(0,-.74,-51),pose(45,-.62,8,120,135),pose(100,-.6,22,49,110)),
  ...[2,3].map((who,i)=>person(who,'senang',pose(0,i?-2.18:1,i?50:-30,78,80),pose(45,i?-2:1,0,80,80,.18),pose(77,i?-2:1,0,80,80),pose(100,i?-2:1,0,i?145:80,i?80:136)))],
  [item(dish,grip(0,-3)),item(dish,grip(0,4))])
 return f
}

function delivery(title,place,lines,model='paket'){
 const f=film(title,place)
 const prop=still(model,.16,.26,.68)
 f.add(lines[0],'jatuh',[hero(pose(0,-1.65,52),pose(42,-1,41,97,80),pose(100,-.58,52,32,37,0,20,21)),
  person(1,'kaget',pose(0,.98,-55,89,64),pose(38,1.14,-64,119,120),pose(100,1.26,-45,74,57))],
  [item(model,grip(0,-2),[34,.21,.31,.65,-28],[49,.12,.44,.68,16],[68,.16,.26,.68],[100,.16,.26,.68])],'kaget')
 f.add(lines[1],'serah',[hero(pose(0,-.58,52,32,37),pose(35,-.5,21,16,25,-.4,34),pose(69,-.44,10,35,86),pose(100,-.48,67,52,88))],
  [item(model,prop.keys[0],[35,.16,.26,.68],grip(62,1),grip(100,1))])
 f.add(lines[2],'lari',[hero(pose(0,-2.35,72,35,81),pose(48,-.15,73,10,80,0,9),pose(81,1.36,48,50,87),pose(100,1.5,62,128,83))],
  [item(model,grip(0,1)),still('bangku',-.62,0,-1.4)])
 f.add(lines[3],'serah',[hero(pose(0,-1.48,65,38,85),pose(38,-.8,58,64,85),pose(68,-.81,54,36,23),pose(100,-.89,25,150,130)),
  person(1,'senang',pose(0,1,-65),pose(46,.75,-56,86,60),pose(100,.79,-14,87,145))],
  [item(model,grip(0,1),grip(38,1),grip(58,-2),grip(100,-2))])
 return f
}
function treasure(){
 const f=film('Harga Sebuah Koin','pasar')
 const coins=[-.48,.15,.7].map((x,i)=>still('koin',x,.14,.6))
 f.add('Tiga koin menggelinding dari saku seorang pembeli.','jatuh',[
  hero(pose(0,-1.5,65),pose(55,-1,40,80,90),pose(100,-.95,51,35,15,0,15,20)),
  person(1,'santai',pose(0,.5,76),pose(100,2.4,85))],coins.map(({keys},i)=>item('koin',[0,.55,1,.4],[33+i*12,.5,.14,.6,100],[100,...keys[0].slice(1,4),315])),'kaget')
 f.add('Ia mengumpulkan semuanya. Cukup untuk membeli makan siang.','serah',[
  hero(pose(0,-.95,51),pose(26,-.92,6,26,17,-.45,39),pose(49,-.36,7,20,21,-.44,37),pose(67,.21,4,24,22,-.45,39),pose(100,.47,52,30,82))],
  coins.map(({keys},i)=>item('koin',keys[0],[21+20*i,...keys[0].slice(1)],grip(33+20*i,1),grip(100,1))))
 f.add('Tapi ia memilih mengejar pemiliknya, sampai ke ujung pasar.','lari',[
  hero(pose(0,-2,78,50,86),pose(60,-.24,72,135,87),pose(100,.1,54,110,82)),
  person(1,'kaget',pose(0,.6,79),pose(65,1.75,65),pose(100,1.62,-52,65,26))],[item('koin',grip(0,1))])
 f.add('Tiga koin kembali. Ia pulang dengan satu teman baru.','serah',[
  hero(pose(0,-.85,58,20,80),pose(45,-.71,57,57,85),pose(100,-.79,27,140,127)),
  person(1,'senang',pose(0,.86,-55),pose(56,.77,-54,83,52),pose(100,.77,-26,86,150))],
  coins.map((_,i)=>item('koin',grip(0,1),grip(36+i*8,1),[47+i*8,0,1.54+i*.17,.13],grip(59+i*8,-2),grip(100,-2))))
 return f
}

function build(){
 const f=film('Jembatan di Atas Genangan','kebun',[
  {name:'genangan',blocks:[block('#2a89bf',[0,0,0,1.53,.04,2.3],'cylinder'),block('#7adced',[0,.02,.28,1.3,.04,1.46],'cylinder')]},
  {name:'papan',blocks:[block('#a16034',[0,0,0,2.16,.14,.83]),...[-1,0,1].map(i=>block('#e2a45f',[0,.07,.26*i,2.1,.03,.24]))]}])
 const water=still('genangan',0,.025,0),board=still('papan',0,.14,0)
 const child=person(2,'sedih',pose(0,1.35,-72,10,32),pose(65,1.12,-55,60,75),pose(100,1.25,-56,43,66))
 f.add('Sebuah genangan lebar menghalangi jalan pulang si kecil.','langkah',[
  hero(pose(0,-2.2,75),pose(55,-1.15,60,35,27,0,18,25),pose(100,-1.1,-62,52,44)),child],[water])
 f.add('Ia menemukan selembar papan tebal di pinggir kebun.','serah',[
  hero(pose(0,-.22,0),pose(37,-.3,8,18,16,-.42,40),pose(74,-.24,0,74,78),pose(100,.41,22,74,78))],
  [item('papan',[0,-.23,.07,.72],[37,-.23,.07,.72],[74,-.24,1.12,.69],[100,.68,1.12,.69])])
 f.add('Ia memasang titian lalu menguji pijakannya sendiri.','jatuh',[
  hero(pose(0,-1.3,78,80,80),pose(38,-1.1,75,24,26,-.32,34),pose(68,-.94,68,55,64,.22),pose(100,-.52,67,30,46,.22)),child],
  [water,item('papan',[0,-.4,1.08,0,0],[42,0,.14,0],[100,0,.14,0])])
 f.add('Sekarang si kecil bisa menyeberang tanpa membasahi sepatunya.','langkah',[
  hero(pose(0,-.52,-64,30,46,.22),pose(54,-1.55,55,40,86),pose(100,-1.5,52,120,140)),
  person(2,'senang',pose(0,1.25,-65),pose(24,.92,-82,44,63,.33),pose(80,-.17,-82,45,48,.33),pose(100,-.13,-26,130,120,.33))],[water,board])
 return f
}

const opening={
 guru:school,sepeda:()=>repair(false),bengkel:()=>repair(true),bangun:build,kaya:treasure,
 warga:p=>{
  if(/bantu|baik|rendah hati/i.test(p.comment)||p.actor%3===0)return garden()
  if(/kerja keras/i.test(p.comment)||p.actor%3===1)return delivery('Paket untuk Tetangga','pasar',[
   'Sebuah paket terlepas saat tetangga baru sibuk pindahan.','Ia mengangkat paket itu dan membaca alamatnya.',
   'Ia menyusuri taman untuk menyusul pemiliknya.','Belum punya kartu warga, ia sudah kenal tetangga pertama.'])
  return wind('Formulir Terakhir','kantor',[
   'Angin menyambar formulir terakhir dari tangan seorang pendaftar.','Ia berlari, melompat, dan menangkapnya sebelum jatuh.',
   'Ia menyerahkan kembali formulir itu, meski belum punya sendiri.','Kini mereka sepakat mengantre bersama di balai kota.'])
 },
 ceo:()=>delivery('Bos Turun Tangan','kota',[
  'Pesanan terakhir jatuh saat kurir berangkat dari kantor.','Calon direktur memeriksa label pengiriman yang terlipat.',
  'Ia memilih mengantar sendiri, menyusul kurir ke titik temu.','Pesanan selamat. Hari pertama memimpin dimulai dari jalanan.']),
 presiden:()=>wind('Satu Suara di Tengah Angin','seni',[
  'Surat usulan warga terbang sebelum sempat dibacakan.','Calon pemimpin berlari meninggalkan panggung untuk menangkapnya.',
  'Ia mengembalikan surat itu kepada penulisnya.','Kali ini, warga sendiri yang membacakan usulannya.']),
 sekretaris:()=>wind('Berkas Rapat yang Hilang','kota',[
  'Angin menerbangkan lembar terakhir berkas rapat.','Tinggal satu lompatan sebelum berkas itu hilang!',
  'Calon sekretaris menyerahkan kembali halaman yang hilang.','Berkas lengkap, rapat bisa dimulai tepat waktu.']),
 tentara:()=>delivery('Bekal untuk Pos Pesisir','pelabuhan',[
  'Satu paket bekal jatuh saat tim bantuan berangkat.','Ia memeriksa segel dan memastikan isinya masih aman.',
  'Ia berlari menyusul tim di ujung pelabuhan.','Bekal terakhir sampai sebelum kapal berangkat.']),
 ikut:()=>wind('Satu Tim di Pantai','pantai',[
  'Seorang anak kehilangan peta permainan di tengah angin laut.','Pendatang baru berlari mengejar peta yang terbang.',
  'Ia mengembalikan petanya dan menunjuk arah harta karun.','Si kecil mengajaknya bergabung dalam tim pencari harta.'],'kertas',true),
 lapak:p=>/bunga|buah|sayur|sembako/i.test(p.comment)?delivery('Kiriman Pertama di Pasar','pasar',['Satu bungkusan jatuh dari tangan pedagang.','Ia mengangkatnya dan memeriksa pesanan.','Ia berlari melintasi pasar untuk menyusul pedagang itu.','Dagangan kembali utuh sebelum pasar dibuka.']):wind('Nomor Lapak Terbang','pasar',[
  'Nomor lapak terakhir terbang saat pembagian tempat di pasar.','Calon pedagang melompat menangkapnya.',
  'Nomor itu milik tetangganya. Ia mengembalikannya tanpa ragu.','Pemilik lapak mengajaknya berbagi tempat jualan.'])
}
export function episode(row,place){
 const key=themeOf(row)
 const raw=['nasi','bakso','kuah','jajan','koki'].includes(key)?meal(key,row.comment):opening[key]?.(row)
 return raw?compileFilm(raw,place,row.comment):null
}
