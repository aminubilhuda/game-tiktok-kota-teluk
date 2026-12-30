import {compileFilm} from './screenplay.mjs'
import {themeOf} from './popular.mjs'
import {verdict} from './verdict.mjs'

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

function trafficDuty(){
 const cone={name:'kerucut',blocks:[
  block('#f05a22',[0,.05,0,.44,.1,.44]),block('#f05a22',[0,.33,0,.33,.54,.33],'cone'),
  block('#fff7e6',[0,.31,0,.25,.12,.25],'cylinder'),block('#fff7e6',[0,.47,0,.15,.08,.15],'cylinder')]}
 const paddle={name:'rambu',blocks:[
  block('#7a5230',[0,-.14,0,.055,.52,.055],'cylinder'),block('#d92626',[0,.24,0,.44,.44,.07]),
  block('#fff8e6',[0,.24,.04,.34,.09,.02]),block('#fff8e6',[0,.24,-.04,.34,.09,.02])]}
 const f=film('Penjaga Zebra Cross','polisi',[cone,paddle])
 const kid=person(2,'kaget',pose(0,1.45,-62,60,65),pose(55,1.3,-56,115,90),pose(100,1.25,-52,40,35))
 f.add('Dua kerucut lalu lintas terguling tepat saat si kecil hendak menyeberang.','jatuh',[
  hero(pose(0,-2,72),pose(50,-1.1,56,42,74),pose(100,-.95,52,32,48,0,14,18)),kid],
  [item(cone.name,[0,-.2,0,.5],[38,.12,.16,.52,-88],[100,.12,.16,.52,-88]),
   item(cone.name,[0,.48,0,.22],[46,.68,.16,.24,90],[100,.68,.16,.24,90]),
   still(paddle.name,-1.4,.3,-.6)],'kaget')
 f.add('Calon polisi sigap menegakkan kerucut dan mengangkat rambu berhenti.','peluit',[
  hero(pose(0,-.95,52,32,48),pose(34,-.55,40,22,26,-.42,36),pose(68,-.65,24,48,96),pose(100,-.6,10,36,154))],
  [item(cone.name,[0,.12,.16,.52,-88],[36,-.2,0,.5],[100,-.2,0,.5]),
   item(cone.name,[0,.68,.16,.24,90],[52,.48,0,.22],[100,.48,0,.22]),
   item(paddle.name,[0,-1.4,.3,-.6],[56,-1.4,.3,-.6],grip(76,1),grip(100,1))])
 f.add('Ia memberi tanda berhenti lalu mengawal si kecil menyeberang aman.','langkah',[
  hero(pose(0,-.6,10,36,154),pose(48,-.45,25,92,152),pose(100,-.35,-18,75,144)),
  person(2,'senang',pose(0,1.4,-75),pose(52,.1,-78,42,56),pose(100,-1.55,-64,65,80))],
  [still(cone.name,-.2,0,-.75),still(cone.name,.75,0,-.75),item(paddle.name,grip(0,1),grip(100,1))])
 f.add('Si kecil sampai di seberang dan melambaikan tangan penuh terima kasih.','langkah',[
  hero(pose(0,.75,-52,20,148),pose(45,.7,-20,40,152),pose(100,.68,-12,18,136)),cheer(2,-1.15)],
  [still(cone.name,-.2,0,-.75),still(cone.name,.75,0,-.75),item(paddle.name,grip(0,1),grip(100,1))])
 return f
}

function nightPatrol(){
 const torch={name:'senter',blocks:[
  block('#1f2c3d',[0,0,0,.09,.44,.09],'cylinder'),block('#f5b82e',[0,.24,0,.16,.11,.16],'cylinder'),
  block('#fff7a8',[0,.31,0,.13,.04,.13],'cylinder'),block('#d93829',[0,.05,.05,.04,.07,.03])]}
 const wallet={name:'dompet',blocks:[
  block('#7c4324',[0,0,0,.36,.24,.11]),block('#592d16',[0,0,.06,.37,.1,.04]),
  block('#ffcb45',[0,0,.085,.08,.06,.02]),block('#fff6dc',[.05,.12,0,.22,.08,.05])]}
 const f=film('Patroli Senter Kota','polisi',[torch,wallet])
 const bench=still('bangku',0,0,-1.35)
 f.add('Seorang warga panik mencari dompetnya yang jatuh di dekat bangku.','langkah',[
  hero(pose(0,-2,72),pose(52,-1.05,54,40,86),pose(100,-.95,52,28,88)),
  person(1,'sedih',pose(0,1.15,-56,95,88),pose(55,.95,-58,120,110,0,12,18),pose(100,1.02,-46,60,55))],
  [bench,item(torch.name,grip(0,1),grip(100,1)),still(wallet.name,.28,.12,-.95)],'kaget')
 f.add('Calon polisi menyalakan senter patroli dan menyisir kolong bangku.','peluit',[
  hero(pose(0,-.95,52,28,88),pose(36,-.35,142,24,78,-.36,34),pose(72,.15,155,20,82,-.42,38),pose(100,.1,130,30,90,-.32,26))],
  [bench,item(torch.name,grip(0,1),grip(100,1)),still(wallet.name,.28,.12,-.95)])
 f.add('Ketemu! Ia memungut dompet itu dan langsung mengembalikannya.','serah',[
  hero(pose(0,-.4,65,80,75),pose(42,-.72,58,86,62),pose(74,-.72,52,32,24),pose(100,-.8,25,22,126)),
  person(1,'senang',pose(0,1.05,-58,50,60),pose(54,.78,-55,88,68),pose(100,.82,-22,95,135))],
  [bench,item(torch.name,grip(0,-1),grip(100,-1)),item(wallet.name,grip(0,1),grip(42,1),grip(64,-2),grip(100,-2))])
 f.add('Dompet kembali utuh. Warga tersenyum lega memuji patroli pertamanya.','langkah',[
  hero(pose(0,-.8,25,22,126),pose(46,-.76,12,35,152),pose(100,-.74,8,18,140)),cheer(1,.82)],
  [bench,item(torch.name,grip(0,-1),grip(100,-1)),item(wallet.name,grip(0,-2),grip(100,-2))])
 return f
}

function lostChild(){
 const radio={name:'radio',blocks:[
  block('#1e2c3d',[0,0,0,.18,.34,.11]),block('#374b63',[0,.05,.06,.14,.11,.02]),
  block('#33d685',[.04,.13,.06,.04,.04,.02]),block('#111824',[-.05,.28,0,.03,.26,.03],'cylinder')]}
 const balloon={name:'balon',blocks:[
  block('#e83845',[0,.34,0,.42,.48,.42],'sphere'),block('#ff8a93',[-.1,.43,.14,.11,.14,.09],'sphere'),
  block('#d42432',[0,.09,0,.09,.07,.09],'cone'),block('#f0e5d1',[0,-.18,0,.025,.48,.025],'cylinder')]}
 const f=film('Mengantar Pulang Si Kecil','polisi',[radio,balloon])
 const kid=person(2,'sedih',pose(0,.98,-52,25,75),pose(55,.92,-56,30,82,0,12,18),pose(100,.94,-48,22,78))
 f.add('Seorang anak terpisah dari kakaknya sambil memegangi balon di tepi jalan.','langkah',[
  hero(pose(0,-2,72),pose(55,-.95,55,40,68),pose(100,-.85,56,28,36,-.34,20)),kid],
  [item(radio.name,grip(0,-1),grip(100,-1)),item(balloon.name,grip(0,3),grip(100,3))],'sedih')
 f.add('Calon polisi menenangkan si kecil lalu menghubungi pos lewat radio HT.','peluit',[
  hero(pose(0,-.85,56,95,30,-.34,20),pose(42,-.8,32,126,42,-.12,8),pose(78,-.8,18,128,68),pose(100,-.85,48,118,52)),kid],
  [item(radio.name,grip(0,-1),grip(100,-1)),item(balloon.name,grip(0,3),grip(100,3))])
 f.add('Sang kakak datang berlari! Si kecil langsung berlari memeluknya.','lari',[
  hero(pose(0,-1.35,62,75,40),pose(55,-1.25,52,40,128),pose(100,-1.2,48,30,140)),
  person(2,'senang',pose(0,-.15,65,45,80),pose(58,.62,68,92,88),pose(100,.72,48,110,96)),
  person(1,'senang',pose(0,2.4,-78),pose(58,1.55,-65,95,95),pose(100,1.48,-58,108,110))],
  [item(radio.name,grip(0,-1),grip(100,-1)),item(balloon.name,grip(0,3),grip(100,3))])
 f.add('Keduanya kembali berkumpul. Si kecil memberi salam hormat kecil.','serah',[
  hero(pose(0,-1.2,48,30,140),pose(46,-1.1,26,20,152),pose(100,-1.05,14,18,146)),
  cheer(2,.58),person(1,'senang',pose(0,1.55,-56,40,80),pose(60,1.5,-48,60,138),pose(100,1.5,-40,35,120))],
  [item(radio.name,grip(0,-1),grip(100,-1)),item(balloon.name,grip(0,3),grip(100,3))])
 return f
}

const opening={
 guru:school,sepeda:()=>repair(false),bengkel:()=>repair(true),bangun:build,kaya:treasure,
 polisi:p=>{
  if(/lalu lintas|macet|tilang|jalan|rambu|seberang|zebra/i.test(p.comment))return trafficDuty()
  if(/patroli|senter|dompet|hilang|maling|pencuri|malam/i.test(p.comment))return nightPatrol()
  if(/anak|tolong|bantu|radio|polwan|sabar|ramah/i.test(p.comment))return lostChild()
  return [trafficDuty,nightPatrol,lostChild][Math.abs(Number(p.actor)||0)%3]()
 },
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
 const fail=verdict(row)==='ditolak'
 const raw=fail&&key==='guru'?science():['nasi','bakso','kuah','jajan','koki'].includes(key)?meal(key,row.comment):opening[key]?.(row)
 if(!raw)return null
 if(fail&&key!=='guru')setback(raw,key)
 const story=compileFilm(raw,place,row.comment)
 if(fail&&key==='guru')story.beats[2].sound='burst'
 return story
}

// Alternate takes replace the turning point as well as the final pose.
const worried=(...keys)=>person(0,'kaget',...keys)
const slump=(x=-.85)=>person(0,'sedih',pose(0,x,44,76,83),pose(32,x,35,28,34,0,7,15),
 pose(68,x-.12,16,5,9,0,15,26),pose(100,x-.21,6,0,0,0,10,19))
const sadChild=(x=1.15)=>person(2,'sedih',pose(0,x,-52,69,55),pose(55,x,-56,14,9,0,14,18),pose(100,x,-37,4,8,0,9,21))

function science(){
 const flask={name:'labu busa',blocks:[
  block('#5ee6e1',[0,.25,0,.57,.46,.57],'sphere'),block('#1680ba',[0,.09,0,.45,.15,.45],'cylinder'),
  block('#3bcee0',[0,.5,0,.21,.39,.21],'cylinder'),block('#b1fff9',[0,.7,0,.28,.09,.28],'cylinder'),
  block('#ffffff',[-.12,.32,.22,.095,.14,.09],'sphere'),block('#fde753',[0,.22,.27,.18,.13,.03])]}
 const foam={name:'gelembung',blocks:[
  block('#ff83bc',[0,0,0,.62,.6,.64],'sphere'),block('#fff1f8',[-.12,.13,.22,.19,.16,.19],'sphere'),
  block('#ffbadd',[.21,-.09,.06,.35,.34,.35],'sphere')]}
 const flash={name:'letupan',blocks:Array.from({length:8},(_,i)=>
  block(i%2?'#ffb526':'#fff097',[0,0,0,.19+i*.004,1.5+i*.07,.2,i*22.5]))}
 const f=film('Eksperimen Busa yang Kebablasan','sekolah',[flask,foam,flash])
 const table=still('meja',0,0,-1.15),bottle=still(flask.name,0,1.02,-1.03)
 const watch=person(2,'senang',pose(0,1.48,-115,26,26),pose(60,1.26,-114,78,54,0,13,-16),pose(100,1.24,-108,48,62,0,8,-22))
 f.add('Calon guru membawa percobaan gelembung ke kelas sains.','langkah',[
  hero(pose(0,-2.1,76,32,76),pose(45,-1.15,112,65,84),pose(73,-1.05,129,27,79,0,17),pose(100,-1.22,81,17,63)),watch],
  [table,item(flask.name,grip(0,1),grip(42,1),[70,0,1.02,-1.03],[100,0,1.02,-1.03])])
 f.add('Harusnya hanya satu gelembung. Kok makin besar?','angin',[
  worried(pose(0,-1.22,90,17,63),pose(36,-1.1,114,42,77,0,18),pose(74,-1.32,77,99,95,0,-10,-15),pose(100,-1.42,74,110,125,0,-15,-24)),watch],
  [table,bottle,item('gelembung',[0,0,1.72,-1,0,0,0,.06],[55,0,1.99,-1,0,0,0,1],[100,0,2.33,-1,0,0,0,2.25])],'kaget')
 const spray=Array.from({length:8},(_,i)=>{
  const side=i%2?1:-1,x=side*(.46+.43*Math.floor(i/2)),z=-.85+(i%3)*.76
  return item('gelembung',[0,0,2.3,-1,0,0,0,0],[29,0,2.3,-1,0,0,0,0],
   [44,x*.54,2.35+(i%4)*.47,z*.6,i*34,0,0,.78],[60,x*.88,2.08+(i%4)*.34,z,90,0,0,.7],
   [78+i,.96*x,.16,z,160,0,0,.56],[100,x,.15,z,196,0,0,.54])
 })
 f.add('Dor! Gelembung meledak dan busa merah muda menyembur ke mana-mana.','jatuh',[
  worried(pose(0,-1.42,74,110,125),pose(27,-1.4,73,90,108),pose(42,-1.8,49,158,156,.29,-13),pose(61,-1.85,41,79,88,-.28,22),pose(100,-1.63,48,32,30)),
  person(2,'kaget',pose(0,1.24,-108,48,62),pose(28,1.25,-98,67,62),pose(47,1.75,-38,145,152,.2),pose(67,1.8,-39,106,105,-.36,25),pose(100,1.73,-51,51,28))],
  [table,bottle,item('gelembung',[0,0,2.33,-1,0,0,0,2.25],[27,0,2.37,-1,0,0,0,2.48],[32,0,2.37,-1,0,0,0,0]),
   item('letupan',[0,0,2.25,-.75,0,0,0,0],[27,0,2.25,-.75,0,0,0,0],[33,0,2.25,-.75,12,0,0,1.65],[43,0,2.25,-.75,33,0,0,0]),...spray],'kaget')
 f.add('Muridnya aman, tapi pelajaran pertama berakhir dengan mengepel kelas.','langkah',[
  person(0,'sedih',pose(0,-1.63,48,32,30),pose(36,-1.19,43,35,42,-.32,32),pose(75,-.48,36,23,40,-.32,33),pose(100,-.89,35,36,28,-.28,29)),sadChild(1.73)],
  [table,bottle,...spray.map((s,i)=>item('gelembung',[0,...s.keys.at(-1).slice(1)],[100,...s.keys.at(-1).slice(1,7),i%2?.54:0])),
   item('pel',[0,-1.01,.08,.75],[36,-.64,.08,.81],[75,.11,.08,.82],[100,-.37,.08,.77])],'sedih')
 f.models.push({name:'pel',blocks:[block('#1680ba',[0,0,0,.78,.09,.27]),block('#f2dfbc',[0,-.05,0,.86,.06,.36]),
  block('#b87840',[-.21,.61,0,.064,1.32,.065,19],'cylinder')]})
 return f
}

function missPaper(f,key){
 const target={warga:'Formulir pendaftaran',presiden:'Surat usulan warga',sekretaris:'Berkas rapat',lapak:'Nomor lapak'}[key]||'Peta permainan'
 f.title=target+' Terbawa Angin'
 f.scenes.splice(1)
 f.add('Tinggal sejengkal lagi, tapi angin berbalik arah.','angin',[
  worried(pose(0,-.97,-30,122,90),pose(33,-1.37,-42,145,132,.31),pose(55,-1.45,19,108,96,-.21,14),pose(100,.18,77,85,94))],
  [item('kertas',[0,-1.63,2.48,.35,86],[32,-1.48,3.14,.38,146],[70,.56,2.87,.52,267],[100,1.55,2.49,.41,320])],'kaget')
 f.add('Ia berlari mengejar. Kertas itu malah terbang melewati atap.','lari',[
  worried(pose(0,.18,77,85,94),pose(44,1.24,66,138,134,.34),pose(66,1.42,47,115,111,-.16),pose(100,1.48,54,72,79,0,0,-28))],
  [item('kertas',[0,1.55,2.49,.41,-40],[46,2,3.16,.22,80],[88,2.52,4.16,-.52,260],[100,2.82,4.45,-.8,302,0,0,0])],'kaget')
 f.add(target+' hilang. Ia kembali dengan tangan kosong.','langkah',
  [slump(),person(1,'sedih',pose(0,1,-57,78,69),pose(100,1,-32,12,15,0,10,21))],[],'sedih')
}

function spill(f,what,why,ending,model='paket'){
 const food=model!=='paket'
 f.scenes.splice(2)
 const hands=food?[1,-1]:[1]
 const drops=hands.map(d=>item(model,grip(0,d),grip(31,d),[48,.23+d*.49,1.53,.5,34*d],
  [72,.33+d*.61,.28,.68,144*d],[84,.36+d*.65,.42,.74,167*d],[100,.38+d*.7,food?.15:.27,.8,180*d]))
 f.title=what+' yang Terjatuh'
 f.add(why,'jatuh',[worried(pose(0,food?-.65:-.48,food?15:67,82,82),pose(31,-.3,26,75,75),pose(45,-.14,23,145,138,.12),pose(67,-.2,28,94,92,-.29,27),pose(100,-.41,23,41,52,0,19,23)),
  person(2,'kaget',pose(0,1.54,-52),pose(50,1.75,-58,147,138),pose(100,1.64,-54,58,45))],drops,'kaget')
 f.add(ending,'langkah',[slump(),sadChild(1.64)],drops.map(i=>item(model,[0,...i.keys.at(-1).slice(1)])),'sedih')
}

function setback(f,key){
 const models=f.scenes[0].items.map(i=>i.model)
 if(models.includes('kerucut')){
  f.title='Rambu yang Terlepas'
  f.scenes.splice(2)
  f.add('Baru meniup peluit, rambu berhenti terlepas dan menyenggol kerucut lagi!','jatuh',[
   worried(pose(0,-.6,10,36,154),pose(36,-.52,26,120,148,.14),pose(72,-.68,38,94,88,-.24,24),pose(100,-.78,42,42,36)),sadChild(1.25)],
   [item('kerucut',[0,-.2,0,.5],[44,-.2,0,.5],[74,.16,.16,.54,-88],[100,.16,.16,.54,-88]),
    item('kerucut',[0,.48,0,.22],[50,.48,0,.22],[82,.82,.16,.28,90],[100,.82,.16,.28,90]),
    item('rambu',grip(0,1),grip(28,1),[54,.04,1.18,.48,64],[78,.28,.16,.56,92],[100,.28,.16,.56,92])],'kaget')
  f.add('Kerucut kembali berserakan. Penyeberangan tertunda dan ia menunduk malu.','sunyi',
   [slump(-.82),sadChild(1.25)],[item('kerucut',[0,.16,.16,.54,-88]),item('kerucut',[0,.82,.16,.28,90]),item('rambu',[0,.28,.16,.56,92])],'sedih')
  return
 }
 if(models.includes('senter')){
  f.title='Senter yang Padam'
  f.scenes.splice(2)
  const bench=still('bangku',0,0,-1.35)
  f.add('Baru melangkah ke bangku, senter patroli terlepas dan langsung padam!','jatuh',[
   worried(pose(0,.1,130,30,90,-.32,26),pose(36,-.1,86,118,125,.12),pose(72,-.38,52,72,68,-.22,22),pose(100,-.58,46,28,34)),
   person(1,'sedih',pose(0,1.15,-56,60,55),pose(100,1.12,-48,18,22,0,12,20))],
   [bench,still('dompet',.28,.12,-.95),item('senter',grip(0,1),grip(26,1),[56,.18,.95,.25,75],[80,.35,.09,.45,90],[100,.35,.09,.45,90])],'kaget')
  f.add('Dompet belum ketemu dan senter malah padam. Patroli pertama harus diulang.','sunyi',
   [slump(-.68),person(1,'sedih',pose(0,1.12,-48,18,22,0,12,20),pose(100,1.1,-40,10,12,0,14,22))],
   [bench,still('dompet',.28,.12,-.95),item('senter',[0,.35,.09,.45,90])],'sedih')
  return
 }
 if(models.includes('radio')){
  f.title='Sinyal Radio Terputus'
  f.scenes.splice(2)
  f.add('Saat memanggil pos, radio HT macet dan balon si kecil malah terlepas!','angin',[
   worried(pose(0,-.85,48,118,52),pose(38,-.65,24,136,120,.2),pose(76,-.42,10,120,138,0,0,-24),pose(100,-.52,20,65,78,0,0,-22)),
   person(2,'kaget',pose(0,.94,-48,22,78),pose(44,1.02,-42,135,132,0,0,-26),pose(100,1.05,-40,54,48,0,10,16))],
   [item('radio',grip(0,-1),grip(100,-1)),
    item('balon',grip(0,3),[26,1.12,1.65,.22,12],[62,1.45,3.1,.1,-18],[100,1.88,4.6,-.2,22,0,0,0])],'kaget')
  f.add('Si kecil menatap balonnya terbang. Petugas lain datang turun membantu.','langkah',
   [slump(-.88),sadChild(1.05)],[item('radio',grip(0,-1),grip(100,-1))],'sedih')
  return
 }
 if(models.includes('kertas'))return missPaper(f,key)
 if(models.includes('paket')){
  const end={warga:'Paket tetangga penyok sebelum sempat diantar.',ceo:'Kiriman pertama rusak. Pesanan harus dibuat ulang.',
   tentara:'Bekal belum sampai saat kapal bantuan berangkat.',lapak:'Bungkusan rusak sebelum sempat dipajang di lapak.'}
  return spill(f,'Paket','Saat ia buru-buru berbalik, paket terlepas dan jatuh lagi.',end[key])
 }
 if(models.includes('pot')){
  f.title='Pot yang Tak Mau Berdiri'
  f.scenes.splice(2)
  f.add('Baru hendak menanam bunganya, sikunya menyenggol pot lagi!','jatuh',[
   worried(pose(0,-.71,28,24,20,-.38,30),pose(38,-.46,49,74,61,-.29,24),pose(68,-.72,25,126,130),pose(100,-.82,47,49,40)),sadChild(1.52)],
   [item('pot',[0,.13,0,.45],[38,.13,0,.45],[65,.62,.32,.45,-93],[100,.88,.31,.45,-90]),still('bunga',-.88,.13,.84)],'kaget')
  f.add('Bunga masih tergeletak. Si kecil kecewa melihat potnya rebah lagi.','sunyi',
   [slump(),sadChild(1.52)],[still('bunga',-.88,.13,.84),item('pot',[0,.88,.31,.45,-90])],'sedih')
 }else if(models.includes('sepeda')){
  f.title='Sepeda yang Masih Goyah'
  f.scenes.pop()
  f.add('Setang masih miring. Sepeda oleng dan uji coba terpaksa dibatalkan.','jatuh',[
   worried(pose(0,.64,140,65,64,-.25,22),pose(30,.91,123,98,99),pose(66,1.21,-110,113,138),pose(100,1.29,-76,22,16,0,12,18)),sadChild(-1.46)],
   [item('sepeda',[0,0,0,-1],[30,0,.13,-1,12],[53,0,.08,-1,-6,-28],[82,0,.14,-1,0,-86],[100,0,.12,-1,0,-90])],'sedih')
 }else if(models.includes('genangan')){
  f.title='Titian Terlalu Pendek'
  f.scenes.splice(2)
  const puddle=still('genangan',0,.025,0)
  f.add('Papan yang dipasang terlalu pendek. Ujungnya langsung tergelincir.','jatuh',[
   worried(pose(0,-1.3,78,80,80),pose(31,-1.1,75,24,26,-.32,34),pose(74,-1.52,46,120,93),pose(100,-1.43,52,54,39)),sadChild(1.32)],
   [puddle,item('papan',[0,-.4,1.08,0],[31,-.21,.2,0],[65,-.4,.16,.06,-10,0,48],[100,-.36,.08,.16,0,0,90])],'kaget')
  f.add('Si kecil tetap di seberang. Mereka harus mencari jalan memutar.','langkah',
   [slump(-1.35),sadChild(1.32)],[puddle,item('papan',[0,-.36,.08,.16,0,0,90])],'sedih')
 }else if(models.includes('koin')){
  f.title='Koin yang Lolos Lagi'
  f.scenes.pop()
  f.add('Koin terlepas lagi dan menggelinding pergi sebelum sempat dikembalikan.','jatuh',[
   worried(pose(0,.1,54,110,82),pose(30,.35,57,49,75),pose(62,.31,52,36,32,-.29,29),pose(100,.03,-48,10,14,0,21,23)),
   person(1,'sedih',pose(0,1.62,-52,65,26),pose(100,1.66,-51,40,25,0,8,19))],
   [-1,0,1].map(d=>item('koin',grip(0,1),grip(26,1),[54,.73+d*.3,.14,.61,68],[100,.48+d*2.25,.14,1,344])),'sedih')
 }else{
  const dish=f.scenes[1].items[1].model
  const food={nasi:'Nasi',jajan:'Jajanan',kuah:'Kuah',koki:'Hidangan',bakso:'Bakso'}[key]
  spill(f,food,'Ia tersandung saat mengantar pesanan. Kedua porsi jatuh!',
   'Kedua pelanggan gagal mencicipi '+food.toLowerCase()+' buatannya.',dish)
 }
}
