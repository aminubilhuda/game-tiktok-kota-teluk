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
 const isCilok=key==='bakso'&&/cilok/i.test(text||'')
 const recipes={
  nasi:['Sarapan Terakhir','Nasi tinggal satu porsi saat dua pelanggan datang.','Ia membagi nasi dan lauk ke dua piring.','Dua piring kecil, cukup untuk sarapan berdua.'],
  bakso:isCilok
   ?['Cilok dan Bakso Terenak','Panci hampir kosong. Dua anak masih menunggu cilok dan bakso.','Ia membagi cilok dan bakso terakhir ke dua mangkuk kuah hangat.','Keduanya pulang membawa cilok dan bakso hangat.']
   :['Bakso untuk Berdua','Panci hampir kosong. Dua anak masih menunggu bakso.','Ia membagi bakso terakhir ke dua mangkuk kuah hangat.','Keduanya pulang membawa bakso hangat.'],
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

function painter(){
 const canvas={name:'kanvas',blocks:[
  block('#7a4b2a',[-.45,.8,-.05,.09,1.7,.09,10]),block('#7a4b2a',[.45,.8,-.05,.09,1.7,.09,-10]),
  block('#7a4b2a',[0,1.02,.04,1.15,.08,.09]),block('#fff9eb',[0,1.25,.08,.96,.78,.06]),
  block('#4fb6d9',[0,1.4,.12,.86,.32,.02]),block('#4ea854',[0,1.14,.12,.86,.2,.02]),
  block('#ffcb45',[.22,1.44,.13,.16,.16,.02],'sphere')]}
 const brush={name:'kuas',blocks:[
  block('#8f542e',[0,-.08,0,.045,.48,.045],'cylinder'),block('#cbd5de',[0,.18,0,.06,.09,.06],'cylinder'),
  block('#e03b48',[0,.28,0,.085,.14,.065],'cone')]}
 const f=film('Kanvas di Panggung Warna','seni',[canvas,brush])
 const easel=still(canvas.name,.1,0,-1.15)
 f.add('Sebuah kanvas putih menunggu lukisan pembuka festival seni.','langkah',[
  hero(pose(0,-2,72),pose(55,-.9,58,36,80),pose(100,-.68,125,38,95)),
  person(1,'senang',pose(0,1.45,-65),pose(100,1.15,-56,30,45))],[easel,item(brush.name,grip(0,1),grip(100,1))])
 f.add('Dengan sapuan cepat, sang pelukis memadukan langit dan bukit hijau.','serah',[
  hero(pose(0,-.68,125,40,92),pose(34,-.55,142,46,122),pose(68,-.35,134,36,105),pose(100,-.42,118,44,126))],
  [easel,item(brush.name,grip(0,1),grip(100,1))])
 f.add('Sentuhan matahari keemasan membuat lukisan itu langsung hidup.','serah',[
  hero(pose(0,-.42,118,44,126),pose(45,-.6,72,56,98),pose(100,-.78,42,35,135)),
  person(1,'kaget',pose(0,1.15,-56,30,45),pose(50,1.02,-58,120,115),pose(100,.98,-48,95,88))],
  [easel,item(brush.name,grip(0,1),grip(100,1))])
 f.add('Warga bertepuk tangan melihat karya perdana sang pelukis.','langkah',[
  hero(pose(0,-.78,42,35,135),pose(45,-.72,18,45,152),pose(100,-.7,8,28,138)),cheer(1,.92)],
  [easel,item(brush.name,grip(0,1),grip(100,1))])
 return f
}

function singer(){
 const mic={name:'mikrofon',blocks:[
  block('#1f2937',[0,-.06,0,.06,.34,.06],'cylinder'),block('#cbd5de',[0,.15,0,.13,.14,.13],'sphere'),
  block('#ffbf36',[0,.09,0,.08,.035,.08],'cylinder')]}
 const guitar={name:'gitar',blocks:[
  block('#c96b2e',[0,-.15,0,.46,.42,.12],'sphere'),block('#c96b2e',[0,.14,0,.32,.26,.12],'sphere'),
  block('#2b1a12',[0,-.08,.07,.14,.14,.02],'cylinder'),block('#7d4623',[0,.56,0,.08,.62,.06]),
  block('#2b1a12',[0,.88,0,.13,.14,.07])]}
 const f=film('Konser Dadakan di Panggung','seni',[mic,guitar])
 f.add('Penonton sudah menunggu, tetapi kabel pengeras suara panggung belum pas.','langkah',[
  hero(pose(0,-2,70),pose(50,-.85,54,48,88),pose(100,-.72,38,40,94)),
  person(1,'senang',pose(0,1.4,-60,25,35),pose(100,1.12,-55,48,60))],
  [item(guitar.name,grip(0,-1),grip(100,-1)),item(mic.name,grip(0,1),grip(100,1))])
 f.add('Ia memetik gitar pelan untuk menyapa warga satu per satu.','serah',[
  hero(pose(0,-.72,38,76,84),pose(36,-.52,16,84,116,.16),pose(72,-.34,-14,78,108),pose(100,-.42,10,80,128)),
  person(1,'senang',pose(0,1.12,-55,48,60),pose(55,1.05,-42,95,88),pose(100,1.02,-32,120,115))],
  [item(guitar.name,grip(0,-1),grip(100,-1)),item(mic.name,grip(0,1),grip(100,1))])
 f.add('Suaranya jernih! Penonton ikut bernyanyi dan melambai di depan panggung.','angin',[
  hero(pose(0,-.42,10,80,128),pose(38,-.38,-18,92,154,.24),pose(75,-.46,24,86,142),pose(100,-.45,10,88,152)),
  cheer(1,.96)],[item(guitar.name,grip(0,-1),grip(100,-1)),item(mic.name,grip(0,1),grip(100,1))])
 f.add('Panggung warna bergema dengan lagu penutup penuh tawa.','langkah',[
  hero(pose(0,-.45,10,88,152),pose(50,-.4,0,104,158,.2),pose(100,-.4,0,90,145)),cheer(1,.96)],
  [item(guitar.name,grip(0,-1),grip(100,-1)),item(mic.name,grip(0,1),grip(100,1))])
 return f
}

function barista(){
 const pot={name:'teko',blocks:[
  block('#223347',[0,-.06,0,.28,.34,.28],'cylinder'),block('#465e78',[0,.14,0,.26,.06,.26],'cylinder'),
  block('#f59e0b',[.19,0,0,.18,.06,.06,25]),block('#111827',[-.17,0,0,.09,.24,.06])]}
 const cup={name:'cangkir',blocks:[
  block('#fff8e8',[0,-.04,0,.22,.22,.22],'cylinder'),block('#5e3722',[0,.08,0,.19,.04,.19],'cylinder'),
  block('#e2b874',[.13,-.03,0,.08,.12,.05]),block('#d94646',[0,-.15,0,.32,.04,.32],'cylinder')]}
 const f=film('Kopi Hangat untuk Sore Ini','kafe',[pot,cup])
 const counter=still('meja',-.65,0,-1.28)
 f.add('Pelanggan sore datang sambil menguap kelelahan di kedai.','langkah',[
  hero(pose(0,-1.8,72),pose(55,-.75,60,40,86),pose(100,-.68,128,48,96)),
  person(1,'sedih',pose(0,1.45,-62),pose(60,.98,-54,32,28,0,12,18),pose(100,.95,-50,40,42))],
  [counter,still(cup.name,-.4,1.16,-1.18),item(pot.name,grip(0,1),grip(100,1))])
 f.add('Dengan telaten, barista menuang seduhan hangat ke cangkir.','serah',[
  hero(pose(0,-.68,128,48,96),pose(36,-.55,148,54,114,-.12,18),pose(72,-.58,92,48,92),pose(100,-.66,58,42,84))],
  [counter,item(cup.name,[0,-.4,1.16,-1.18],[58,-.4,1.16,-1.18],grip(80,-1),grip(100,-1)),
   item(pot.name,grip(0,1),[36,-.12,1.52,-.98,-42],grip(75,1),grip(100,1))])
 f.add('Aroma kopi langsung tercium! Cangkir hangat diserahkan ke pelanggan.','serah',[
  hero(pose(0,-.66,58,84,32),pose(42,-.74,56,88,36),pose(74,-.74,48,26,18),pose(100,-.8,20,18,128)),
  person(1,'senang',pose(0,.95,-50,40,42),pose(46,.78,-52,86,58),pose(100,.84,-20,90,142))],
  [counter,item(pot.name,grip(0,1),grip(100,1)),item(cup.name,grip(0,-1),grip(38,-1),grip(62,-2),grip(100,-2))])
 f.add('Senyum kembali muncul. Kedai Senja jadi tempat paling nyaman sore itu.','langkah',[
  hero(pose(0,-.8,20,18,128),pose(50,-.74,8,35,148),pose(100,-.74,6,20,136)),cheer(1,.88)],
  [counter,item(pot.name,grip(0,1),grip(100,1)),item(cup.name,grip(0,-2),grip(100,-2))])
 return f
}

function sailor(row){
 const captain=/nahkoda|nakhoda|kapten|kapal/i.test(row?.comment||'')
 const scope={name:'teropong',blocks:[
  block('#1e293b',[-.1,0,0,.13,.13,.38],'cylinder'),block('#1e293b',[.1,0,0,.13,.13,.38],'cylinder'),
  block('#f5b82e',[0,0,.04,.1,.08,.12]),block('#38bdf8',[-.1,0,.2,.11,.11,.04],'cylinder'),
  block('#38bdf8',[.1,0,.2,.11,.11,.04],'cylinder')]}
 if(captain){
  const wheel={name:'kemudi kapal',blocks:[
   block('#78350f',[0,.62,0,.14,1.24,.14]),block('#92400e',[0,1.22,.08,.78,.78,.08],'ring'),
   block('#f59e0b',[0,1.22,.1,.18,.18,.12],'cylinder'),
   block('#78350f',[0,1.22,.09,.98,.07,.07]),block('#78350f',[0,1.22,.09,.07,.98,.07]),
   block('#78350f',[0,1.22,.09,.96,.065,.065,45]),block('#78350f',[0,1.22,.09,.96,.065,.065,-45])]}
  const f=film('Nahkoda Terbaik Marina','marina',[scope,wheel])
  const helm=still(wheel.name,.28,0,-.95)
  f.add('Angin laut mengencang saat sebuah kapal wisata hendak merapat ke marina.','angin',[
   hero(pose(0,-1.8,56),pose(55,-.88,28,36,128,0,0,-18),pose(100,-.8,16,32,142,0,0,-20)),
   person(1,'kaget',pose(0,1.4,-60,65,45),pose(100,1.08,-54,95,85))],
   [item(scope.name,grip(0,1),grip(100,1)),helm],'kaget')
  f.add('Nahkoda meneropong arah ombak lalu memberi aba-aba haluan yang aman.','peluit',[
   hero(pose(0,-.8,16,32,142),pose(42,-.74,48,142,138,.12),pose(78,-.7,12,155,140),pose(100,-.68,36,42,102))],
   [item(scope.name,grip(0,1),grip(100,1)),helm])
  f.add('Dengan tangan mantap, ia memutar kemudi hingga kapal bersandar mulus.','serah',[
   hero(pose(0,-.68,36,42,102),pose(36,-.05,145,86,88),pose(70,.12,152,92,84),pose(100,-.64,42,60,88)),
   person(1,'senang',pose(0,1.08,-54,50,60),pose(65,.86,-52,88,76),pose(100,.86,-22,115,132))],
   [item(scope.name,grip(0,-1),grip(100,-1)),
    item(wheel.name,[0,.28,0,-.95],[36,.28,0,-.95],[68,.28,0,-.95,48],[100,.28,0,-.95,0])])
  f.add('Penumpang bersorak lega memuji keahlian sang nahkoda di Marina Layar.','langkah',[
   hero(pose(0,-.64,42,60,88),pose(48,-.7,12,35,152),pose(100,-.68,8,20,140)),cheer(1,.9)],
   [item(scope.name,grip(0,-1),grip(100,-1)),helm])
  return f
 }
 const pail={name:'ember ikan',blocks:[
  block('#0284c7',[0,.18,0,.44,.38,.44],'cylinder'),block('#7dd3fc',[0,.37,0,.48,.05,.48],'cylinder'),
  block('#f97316',[-.07,.41,0,.12,.14,.28],'sphere'),block('#e2e8f0',[.09,.4,.04,.1,.1,.22],'sphere'),
  block('#1e293b',[0,.46,0,.46,.04,.04])]}
 const f=film('Jala dan Teropong Dermaga','pelabuhan',[scope,pail])
 f.add('Angin laut bertiup kencang dan sebuah perahu tampak jauh dari dermaga.','angin',[
  hero(pose(0,-1.8,56),pose(55,-.88,28,36,128,0,0,-18),pose(100,-.8,16,32,142,0,0,-20)),
  person(1,'kaget',pose(0,1.4,-60,65,45),pose(100,1.08,-54,95,85))],
  [item(scope.name,grip(0,1),grip(100,1)),still(pail.name,.25,0,.35)],'kaget')
 f.add('Ia meneropong arah ombak lalu memberi tanda jalan pulang ke dermaga.','peluit',[
  hero(pose(0,-.8,16,32,142),pose(42,-.74,48,142,138,.12),pose(78,-.7,12,155,140),pose(100,-.68,36,42,102))],
  [item(scope.name,grip(0,1),grip(100,1)),still(pail.name,.25,0,.35)])
 f.add('Perahu merapat dengan aman sambil membawa ember tangkapan segar.','serah',[
  hero(pose(0,-.68,36,42,102),pose(36,-.25,52,24,26,-.36,32),pose(70,-.52,48,78,86),pose(100,-.74,42,60,82)),
  person(1,'senang',pose(0,1.08,-54,50,60),pose(65,.82,-52,88,76),pose(100,.84,-22,115,132))],
  [item(scope.name,grip(0,-1),grip(100,-1)),item(pail.name,[0,.25,0,.35],[36,.25,0,.35],grip(68,1),grip(100,1))])
 f.add('Nelayan bersorak lega. Dermaga kembali ramai dengan hasil laut segar.','langkah',[
  hero(pose(0,-.74,42,60,82),pose(48,-.7,12,35,152),pose(100,-.68,8,20,140)),cheer(1,.9)],
  [item(scope.name,grip(0,-1),grip(100,-1)),item(pail.name,grip(0,1),grip(100,1))])
 return f
}

function farmer(row){
 const sawit=/sawit/i.test(row?.comment||'')
 const can={name:'gembor',blocks:[
  block('#16a34a',[0,.02,0,.36,.32,.3]),block('#15803d',[-.22,.06,0,.1,.26,.08]),
  block('#22c55e',[.25,.08,0,.28,.07,.07,28]),block('#fde047',[.38,.15,0,.1,.1,.12],'cylinder')]}
 const crate={name:'keranjang panen',blocks:[
  block('#a16207',[0,.16,0,.62,.32,.48]),block('#ca8a04',[0,.24,0,.66,.06,.52]),
  block('#ef4444',[-.15,.36,0,.18,.18,.18],'sphere'),block('#f97316',[.05,.38,.06,.19,.19,.19],'sphere'),
  block('#facc15',[.18,.35,-.06,.17,.17,.17],'sphere')]}
 const f=film(sawit?'Bos Kebun Sawit':'Panen Segar Kebun Angin','kebun',[can,crate])
 const box=still(crate.name,.32,0,.38)
 f.add(sawit?'Kebun sawit butuh pengecekan cepat di tengah terik matahari siang.':'Tanaman di Kebun Angin mulai layu diterpa terik matahari siang.','langkah',[
  hero(pose(0,-2,72),pose(55,-.86,56,35,84),pose(100,-.68,48,30,96)),
  person(1,'sedih',pose(0,1.35,-62,38,44),pose(100,1.15,-56,28,36))],
  [item(can.name,grip(0,1),grip(100,1)),box])
 f.add(sawit?'Ia turun langsung menyiram bibit sawit dengan gembor hijau.':'Petani menyiram setiap barisan dengan gembor hijau kesayangannya.','angin',[
  hero(pose(0,-.68,48,30,96),pose(35,-.35,68,28,108,-.22,22),pose(70,.12,62,28,112,-.24,24),pose(100,-.22,42,35,92))],
  [item(can.name,grip(0,1),[35,-.05,1.02,.52,-32],[70,.42,1.02,.52,-32],grip(100,1)),box])
 f.add(sawit?'Buah sawit segar sudah terisi penuh di keranjang panen!':'Daun kembali segar dan keranjang panen terisi penuh buah berwarna cerah.','serah',[
  hero(pose(0,-.22,42,35,92),pose(36,.15,52,26,24,-.38,34),pose(72,-.58,54,84,82),pose(100,-.72,46,68,78)),
  person(1,'senang',pose(0,1.15,-56,28,36),pose(68,.84,-52,92,84),pose(100,.84,-20,120,136))],
  [item(can.name,grip(0,-1),grip(100,-1)),item(crate.name,[0,.32,0,.38],[36,.32,0,.38],grip(68,1),grip(100,1))])
 f.add(sawit?'Panen sawit melimpah. Tim kebun bersorak puas!':'Hasil panen siap dibawa ke pasar. Warga berterima kasih dengan senyum.','langkah',[
  hero(pose(0,-.72,46,68,78),pose(48,-.72,14,32,148),pose(100,-.72,10,18,136)),cheer(1,.9)],
  [item(can.name,grip(0,-1),grip(100,-1)),item(crate.name,grip(0,1),grip(100,1))])
 return f
}

function coder(){
 const laptop={name:'laptop',blocks:[
  block('#334155',[0,0,0,.58,.05,.4]),block('#475569',[0,.19,-.18,.58,.38,.04,-10]),
  block('#38bdf8',[0,.2,-.15,.5,.3,.02,-10]),block('#22c55e',[-.12,.2,-.13,.16,.04,.02]),
  block('#e2e8f0',[0,.03,.04,.46,.02,.24])]}
 const cable={name:'kabel',blocks:[
  block('#0f172a',[0,0,0,.56,.06,.06]),block('#facc15',[-.29,0,0,.1,.1,.1]),
  block('#2563eb',[.29,0,0,.1,.1,.1]),block('#ef4444',[0,.04,0,.22,.05,.08])]}
 const f=film('Perbaikan Server Menara','kota',[laptop,cable])
 const desk=still('meja',-.25,0,-1.22)
 f.add('Lampu jaringan di Menara Niaga tiba-tiba berkedip dan sistem terhenti.','jatuh',[
  hero(pose(0,-2,72),pose(52,-.8,58,45,86),pose(100,-.68,132,48,96)),
  person(1,'kaget',pose(0,1.4,-62,88,78),pose(100,1.08,-54,110,95))],
  [desk,still(laptop.name,-.25,1.02,-1.18),item(cable.name,grip(0,1),grip(100,1))],'kaget')
 f.add('Programmer memeriksa kabel jaringan yang longgar lalu memasangnya kembali.','serah',[
  hero(pose(0,-.68,132,48,96),pose(35,-.52,148,54,116,-.22,20),pose(72,-.58,120,66,98),pose(100,-.64,62,48,88))],
  [desk,still(laptop.name,-.25,1.02,-1.18),item(cable.name,grip(0,1),[45,-.1,1.04,-1.05],[100,-.1,1.04,-1.05])])
 f.add('Tiga baris kode cepat mengembalikan layar menjadi hijau dan lancar.','peluit',[
  hero(pose(0,-.64,62,48,88),pose(34,-.52,135,92,94),pose(68,-.54,132,88,96),pose(100,-.68,36,42,144)),
  person(1,'senang',pose(0,1.08,-54,110,95),pose(58,1,-42,88,122),pose(100,.95,-26,132,140))],
  [desk,still(laptop.name,-.25,1.02,-1.18),still(cable.name,-.1,1.04,-1.05)])
 f.add('Sistem pulih sebelum jam sibuk. Seluruh kantor bersorak lega.','langkah',[
  hero(pose(0,-.68,36,42,144),pose(48,-.68,10,48,154,.18),pose(100,-.68,8,28,138)),cheer(1,.92)],
  [desk,still(laptop.name,-.25,1.02,-1.18),still(cable.name,-.1,1.04,-1.05)])
 return f
}

function leader(){
 const board={name:'papan warga',blocks:[
  block('#854d0e',[0,.65,0,.1,.9,.1]),block('#1e3a5f',[0,1.2,0,1.1,.78,.08]),
  block('#fff8e6',[0,1.2,.05,.96,.64,.02]),block('#16a34a',[-.22,1.32,.07,.32,.1,.02]),
  block('#f59e0b',[.16,1.16,.07,.38,.1,.02])]}
 const folder={name:'map berkas',blocks:[
  block('#2563eb',[0,0,0,.44,.54,.07]),block('#fff9eb',[.03,.02,.04,.34,.44,.03]),
  block('#facc15',[-.12,.14,.05,.12,.08,.02])]}
 const f=film('Musyawarah Warga Teluk','kantor',[board,folder])
 const sign=still(board.name,.15,0,-1.28)
 f.add('Warga berkumpul menyampaikan jadwal kerja bakti di papan pengumuman.','langkah',[
  hero(pose(0,-2,72),pose(55,-.88,58,40,86),pose(100,-.74,42,35,96)),
  person(1,'senang',pose(0,1.38,-62,40,45),pose(100,1.02,-56,65,58))],
  [sign,item(folder.name,grip(0,1),grip(100,1))])
 f.add('Calon pemimpin warga mencatat semua usulan satu per satu dengan rapi.','serah',[
  hero(pose(0,-.74,42,35,96),pose(36,-.52,135,58,118),pose(72,-.55,58,64,92),pose(100,-.68,52,48,88)),
  person(1,'senang',pose(0,1.02,-56,65,58),pose(60,.88,-52,80,68),pose(100,.86,-42,88,78))],
  [sign,item(folder.name,grip(0,1),grip(100,1))])
 f.add('Jadwal disepakati bersama dan berkas diserahkan ke perwakilan warga.','serah',[
  hero(pose(0,-.68,52,48,88),pose(44,-.74,56,42,86),pose(76,-.74,48,26,20),pose(100,-.8,22,22,132)),
  person(1,'senang',pose(0,.86,-42,88,78),pose(52,.78,-50,86,62),pose(100,.84,-20,92,140))],
  [sign,item(folder.name,grip(0,1),grip(40,1),grip(64,-2),grip(100,-2))])
 f.add('Warga sepakat bergotong royong merapikan Kota Teluk akhir pekan ini.','langkah',[
  hero(pose(0,-.8,22,22,132),pose(48,-.76,10,36,152),pose(100,-.74,8,20,138)),cheer(1,.9)],
  [sign,item(folder.name,grip(0,-2),grip(100,-2))])
 return f
}

function judge(){
 const gavel={name:'palu sidang',blocks:[
  block('#78350f',[0,-.08,0,.06,.48,.06],'cylinder'),block('#451a03',[0,.18,0,.32,.14,.14,90],'cylinder'),
  block('#f59e0b',[-.12,.18,0,.05,.16,.16,90],'cylinder'),block('#f59e0b',[.12,.18,0,.05,.16,.16,90],'cylinder')]}
 const docket={name:'berkas sidang',blocks:[
  block('#991b1b',[0,0,0,.46,.56,.08]),block('#fff9eb',[0,.02,.05,.36,.44,.03]),
  block('#facc15',[0,.16,.07,.16,.06,.02])]}
 const f=film('Palu Keadilan Kota Teluk','kantor',[gavel,docket])
 const desk=still('meja',-.2,0,-1.24)
 f.add('Dua warga berbeda pendapat soal batas pot bunga di tepi jalan.','langkah',[
  hero(pose(0,-1.8,72),pose(55,-.82,58,42,88),pose(100,-.72,48,38,94)),
  person(1,'marah',pose(0,1.25,-62,92,86),pose(55,1.08,-58,118,92),pose(100,1.02,-50,76,68))],
  [desk,still(docket.name,-.25,1.02,-1.18),item(gavel.name,grip(0,1),grip(100,1))])
 f.add('Hakim memeriksa berkas dengan tenang dan mendengarkan kedua sisi.','serah',[
  hero(pose(0,-.72,48,38,94),pose(36,-.55,126,56,82,-.14,16),pose(72,-.58,54,48,108),pose(100,-.68,42,42,118))],
  [desk,still(docket.name,-.25,1.02,-1.18),item(gavel.name,grip(0,1),grip(100,1))])
 f.add('Tok! Palu diketuk untuk keputusan adil: pot dibagi dua sisi jalan.','peluit',[
  hero(pose(0,-.68,42,42,118),pose(32,-.64,52,38,148),pose(56,-.62,56,38,76),pose(80,-.66,34,42,132),pose(100,-.72,22,28,128)),
  person(1,'senang',pose(0,1.02,-50,76,68),pose(64,.92,-46,85,112),pose(100,.88,-24,118,136))],
  [desk,still(docket.name,-.25,1.02,-1.18),item(gavel.name,grip(0,1),[56,-.2,1.08,-.98,-48],grip(82,1),grip(100,1))])
 f.add('Kedua warga tersenyum damai dan memuji keputusan sang hakim.','langkah',[
  hero(pose(0,-.72,22,28,128),pose(48,-.7,10,36,150),pose(100,-.68,8,22,138)),cheer(1,.9)],
  [desk,still(docket.name,-.25,1.02,-1.18),item(gavel.name,grip(0,1),grip(100,1))])
 return f
}

function cleaner(){
 const broom={name:'sapu',blocks:[
  block('#a16207',[0,.34,0,.055,1.15,.055],'cylinder'),block('#facc15',[0,-.22,0,.44,.28,.12]),
  block('#dc2626',[0,-.08,0,.46,.08,.14])]}
 const basket={name:'keranjang bersih',blocks:[
  block('#0ea5e9',[0,.18,0,.58,.36,.46]),block('#e0f2fe',[0,.38,0,.62,.06,.5]),
  block('#fb7185',[-.12,.45,0,.2,.14,.22]),block('#fef08a',[.12,.45,0,.2,.14,.22])]}
 const f=film('Taman Bersih Kota Teluk','wahana',[broom,basket])
 const bin=still(basket.name,.28,0,.35)
 f.add('Daun kering dan sampah kertas berserakan di sepanjang taman kota.','angin',[
  hero(pose(0,-2,72),pose(55,-.92,56,42,88),pose(100,-.74,48,38,94)),
  person(1,'kaget',pose(0,1.35,-62,72,64),pose(100,1.12,-54,90,78))],
  [item(broom.name,grip(0,1),grip(100,1)),bin],'kaget')
 f.add('Dengan gerakan cepat, ia menyapu halaman taman hingga kembali bersih.','langkah',[
  hero(pose(0,-.74,48,38,94),pose(32,-.45,74,34,112,-.18,22),pose(68,.1,52,42,102,-.18,22),pose(100,-.38,44,36,88))],
  [item(broom.name,grip(0,1),grip(100,1)),bin])
 f.add('Keranjang sampah terisi penuh dan halaman taman tampak berkilau.','serah',[
  hero(pose(0,-.38,44,36,88),pose(36,-.08,52,24,24,-.36,30),pose(72,-.68,54,82,84),pose(100,-.76,42,64,80)),
  person(1,'senang',pose(0,1.12,-54,50,60),pose(68,.84,-52,92,82),pose(100,.84,-20,122,138))],
  [item(broom.name,grip(0,-1),grip(100,-1)),item(basket.name,[0,.28,0,.35],[36,.28,0,.35],grip(68,1),grip(100,1))])
 f.add('Taman kota kembali nyaman. Warga memberi tepuk tangan penuh syukur.','langkah',[
  hero(pose(0,-.76,42,64,80),pose(48,-.72,12,35,152),pose(100,-.7,8,20,138)),cheer(1,.9)],
  [item(broom.name,grip(0,-1),grip(100,-1)),item(basket.name,grip(0,1),grip(100,1))])
 return f
}

function laundry(){
 const iron={name:'setrika',blocks:[
  block('#cbd5e1',[0,-.06,0,.34,.06,.2]),block('#2563eb',[0,.04,0,.28,.12,.18]),
  block('#1e3a8a',[0,.13,0,.22,.06,.06]),block('#facc15',[.14,0,0,.08,.06,.16])]}
 const stack={name:'tumpukan baju',blocks:[
  block('#f472b6',[0,.07,0,.44,.14,.34]),block('#fde047',[0,.21,0,.42,.12,.32]),
  block('#60a5fa',[0,.33,0,.4,.12,.3]),block('#fff7ed',[0,.41,0,.32,.04,.22])]}
 const tub={name:'keranjang cucian',blocks:[
  block('#38bdf8',[0,.16,0,.58,.32,.46]),block('#e0f2fe',[0,.34,0,.62,.06,.5]),
  block('#0284c7',[0,.16,.24,.46,.08,.04])]}
 const f=film('Cucian Rapi Sebelum Hujan','pasar',[iron,stack,tub])
 const table=still('meja',-.25,0,-1.25)
 f.add('Tumpukan cucian bersih menumpuk di meja saat gerimis mulai turun di pasar.','angin',[
  hero(pose(0,-2,72),pose(55,-.86,58,42,88),pose(100,-.72,128,48,96)),
  person(1,'kaget',pose(0,1.35,-62,72,64),pose(100,1.12,-54,88,76))],
  [table,still(stack.name,-.35,1.02,-1.18),item(iron.name,grip(0,1),grip(100,1)),still(tub.name,.35,0,.38)],'kaget')
 f.add('Calon tukang londri menyetrika dan melipat baju satu per satu dengan cepat.','serah',[
  hero(pose(0,-.72,128,48,96),pose(36,-.52,148,46,112,-.16,18),pose(70,-.18,140,42,108,-.16,18),pose(100,-.68,58,40,88))],
  [table,still(stack.name,-.35,1.02,-1.18),
   item(iron.name,grip(0,1),[36,-.45,1.42,-.98,-12],[70,-.18,1.42,-.98,8],grip(100,1)),still(tub.name,.35,0,.38)])
 f.add('Semua lipatan rapi masuk keranjang lalu diserahkan kepada pemiliknya.','serah',[
  hero(pose(0,-.68,58,40,88),pose(36,-.08,52,24,24,-.34,30),pose(72,-.68,54,82,84),pose(100,-.78,42,64,80)),
  person(1,'senang',pose(0,1.12,-54,50,60),pose(68,.84,-52,92,82),pose(100,.84,-20,122,138))],
  [table,item(iron.name,grip(0,-1),grip(100,-1)),
   item(tub.name,[0,.35,0,.38],[36,.35,0,.38],grip(68,1),grip(100,1)),
   item(stack.name,[0,-.35,1.02,-1.18],[36,-.35,1.02,-1.18],[68,.35,.38,.38],[100,.35,.38,.38])])
 f.add('Baju kering dan harum tepat waktu. Warga langsung jadi pelanggan tetap.','langkah',[
  hero(pose(0,-.78,42,64,80),pose(48,-.72,12,35,152),pose(100,-.7,8,20,138)),cheer(1,.9)],
  [table,item(iron.name,grip(0,-1),grip(100,-1)),item(tub.name,grip(0,1),grip(100,1))])
 return f
}

function postman(){
 const bag={name:'tas pos',blocks:[
  block('#ea580c',[0,0,0,.46,.36,.24]),block('#fff7ed',[0,.05,.13,.42,.18,.04]),
  block('#1e293b',[0,.28,0,.42,.06,.06]),block('#facc15',[0,-.02,.15,.1,.08,.03])]}
 const letter={name:'surat',blocks:[
  block('#fffbeb',[0,0,0,.36,.24,.04]),block('#ef4444',[0,.03,.03,.1,.1,.02]),
  block('#1e3a8a',[-.1,.05,.03,.08,.06,.02])]}
 const f=film('Antar Surat Sebelum Senja','kota',[bag,letter])
 f.add('Satu surat penting tertinggal di pos sebelum jam pengiriman ditutup.','langkah',[
  hero(pose(0,-2.1,74,40,86),pose(55,-.75,58,42,92),pose(100,-.68,52,35,88)),
  person(1,'kaget',pose(0,1.4,-62,75,68),pose(100,1.08,-54,95,82))],
  [item(bag.name,grip(0,-1),grip(100,-1)),still(letter.name,.22,.14,.42)],'kaget')
 f.add('Tukang pos bergegas memungut surat dan berlari menyusuri jalan raya.','lari',[
  hero(pose(0,-.68,52,35,88),pose(34,-.25,60,26,26,-.36,30),pose(68,.5,76,48,96),pose(100,.15,62,40,88))],
  [item(bag.name,grip(0,-1),grip(100,-1)),item(letter.name,[0,.22,.14,.42],[34,.22,.14,.42],grip(58,1),grip(100,1))])
 f.add('Surat penting diserahkan utuh tepat di tangan penerima.','serah',[
  hero(pose(0,-.75,58,36,84),pose(44,-.7,56,42,88),pose(74,-.72,48,26,18),pose(100,-.8,22,22,130)),
  person(1,'senang',pose(0,1.08,-54,50,60),pose(52,.78,-50,86,62),pose(100,.84,-20,96,142))],
  [item(bag.name,grip(0,-1),grip(100,-1)),item(letter.name,grip(0,1),grip(40,1),grip(62,-2),grip(100,-2))])
 f.add('Penerima tersenyum lebar. Satu tugas lagi selesai tepat waktu.','langkah',[
  hero(pose(0,-.8,22,22,130),pose(48,-.76,10,36,152),pose(100,-.74,8,20,140)),cheer(1,.9)],
  [item(bag.name,grip(0,-1),grip(100,-1)),item(letter.name,grip(0,-2),grip(100,-2))])
 return f
}

function driver(){
 const angkot={name:'mobil angkot',blocks:[
  block('#0284c7',[0,.64,0,1.45,.66,2.75]),block('#facc15',[0,.38,0,1.48,.18,2.78]),
  block('#0369a1',[0,1.18,-.08,1.34,.58,2.1]),block('#fff8e8',[0,1.52,-.08,1.42,.12,2.24]),
  block('#bae6fd',[0,1.18,.98,1.14,.42,.06]),block('#bae6fd',[.68,1.18,-.08,.06,.38,1.72]),
  block('#bae6fd',[-.68,1.18,-.08,.06,.38,1.72]),
  block('#1e293b',[-.72,.3,.85,.22,.56,.56]),block('#1e293b',[.72,.3,.85,.22,.56,.56]),
  block('#1e293b',[-.72,.3,-.85,.22,.56,.56]),block('#1e293b',[.72,.3,-.85,.22,.56,.56]),
  block('#fef08a',[-.48,.66,1.39,.26,.16,.05]),block('#fef08a',[.48,.66,1.39,.26,.16,.05])]}
 const suitcase={name:'koper',blocks:[
  block('#dc2626',[0,0,0,.46,.36,.2]),block('#facc15',[0,0,.11,.36,.08,.04]),
  block('#1e293b',[0,.24,0,.2,.08,.06]),block('#facc15',[-.14,.18,0,.06,.05,.22])]}
 const f=film('Angkot Ramah Kota Teluk','kota',[angkot,suitcase])
 const van=[0,.05,0,-1.18,0,0,90]
 f.add('Seorang warga membawa koper berat sambil menunggu angkot di tepi jalan.','langkah',[
  hero(pose(0,-2,72),pose(55,-.84,58,42,88),pose(100,-.72,48,36,92)),
  person(1,'sedih',pose(0,1.35,-62,48,54),pose(100,1.02,-52,40,48))],
  [item(angkot.name,[0,-2.1,0,-1.18,0,0,90],[75,.05,0,-1.18,0,0,90],[100,.05,0,-1.18,0,0,90]),
   still(suitcase.name,.48,.2,.42)])
 f.add('Calon supir memarkir angkot birunya dengan rapi lalu membawakan koper.','serah',[
  hero(pose(0,-.72,48,36,92),pose(36,.12,56,26,28,-.36,30),pose(72,-.48,48,78,86),pose(100,-.72,42,60,82)),
  person(1,'senang',pose(0,1.02,-52,40,48),pose(68,.88,-48,84,72),pose(100,.88,-24,108,118))],
  [item(angkot.name,van),item(suitcase.name,[0,.48,.2,.42],[36,.48,.2,.42],grip(68,1),grip(100,1))])
 f.add('Ia menaikkan koper ke dekat angkot dan mempersilakan penumpang naik.','serah',[
  hero(pose(0,-.72,42,60,82),pose(42,-.5,132,48,108),pose(78,-.55,58,42,138),pose(100,-.74,34,32,144)),
  person(1,'senang',pose(0,.88,-24,108,118),pose(60,.78,-32,96,92),pose(100,.84,-18,124,138))],
  [item(angkot.name,van),item(suitcase.name,grip(0,1),[42,.15,.48,-.32],[100,.15,.48,-.32])])
 f.add('Layanan supir ramah membuat penumpang tersenyum dan berjanji naik lagi.','langkah',[
  hero(pose(0,-.74,34,32,144),pose(48,-.72,10,36,152),pose(100,-.7,8,22,138)),cheer(1,.92)],
  [item(angkot.name,van),still(suitcase.name,.15,.48,-.32)])
 return f
}

function volleyball(){
 const net={name:'net voli',blocks:[
  block('#f8fafc',[-1.7,1.05,-.6,.12,2.1,.12],'cylinder'),
  block('#f8fafc',[1.7,1.05,-.6,.12,2.1,.12],'cylinder'),
  block('#f8fafc',[0,1.98,-.6,3.46,.14,.08]),
  block('#0284c7',[0,1.6,-.6,3.3,.64,.03]),
  block('#f8fafc',[-.85,1.6,-.58,.05,.64,.04]),
  block('#f8fafc',[0,1.6,-.58,.05,.64,.04]),
  block('#f8fafc',[.85,1.6,-.58,.05,.64,.04]),
  block('#f8fafc',[0,1.32,-.58,3.3,.06,.04])]}
 const ball={name:'bola voli',blocks:[
  block('#fef08a',[0,0,0,.44,.44,.44],'sphere'),
  block('#2563eb',[0,0,0,.46,.16,.46],'cylinder'),
  block('#f8fafc',[0,0,0,.16,.46,.46],'cylinder')]}
 const f=film('Smash Penentu di Lapangan Voli','stadion',[net,ball])
 const courtNet=still(net.name,0,0,0)
 f.add('Skor imbang di set penentuan. Bola voli melambung tinggi di dekat net.','angin',[
  hero(pose(0,-1.8,56,42,48),pose(55,-.86,32,68,74,-.24,18),pose(100,-.72,22,82,88,-.18,12)),
  person(1,'kaget',pose(0,1.35,-58,68,74),pose(100,1.02,-42,102,98))],
  [courtNet,item(ball.name,[0,1.5,2.95,.25],[48,.4,3.15,.1],[100,-.15,2.35,.2])],'kaget')
 f.add('Rekan setim mengumpan tinggi tepat di depan net lapangan.','serah',[
  hero(pose(0,-.72,22,82,88),pose(42,-.45,18,45,52,-.32,22),pose(82,-.28,12,118,126,.16),pose(100,-.18,8,142,148,.22)),
  person(1,'senang',pose(0,1.02,-42,102,98),pose(46,.65,-38,142,148,.24),pose(100,.82,-22,68,74))],
  [courtNet,item(ball.name,[0,-.15,2.35,.2],[45,.62,1.95,.1],[100,.05,3.25,-.15])])
 f.add('Ia melompat tinggi dan melepaskan smash keras melewati net!','peluit',[
  hero(pose(0,-.18,8,142,148,.22),pose(34,-.08,0,152,168,.88),pose(58,-.02,12,118,108,.62),pose(100,-.25,18,42,58,0)),
  person(1,'senang',pose(0,.82,-22,68,74),pose(68,.95,-20,132,138,.2),pose(100,1.02,-14,118,126))],
  [courtNet,item(ball.name,[0,.05,3.25,-.15],[34,.08,2.95,-.3],[68,.9,1.8,-1.1],[100,1.35,.24,-1.4])])
 f.add('Poin kemenangan! Seluruh tim voli bersorak merayakan smash penentu.','langkah',[
  hero(pose(0,-.25,18,42,58),pose(45,-.42,8,146,154,.3),pose(100,-.45,6,128,144)),cheer(1,.92)],
  [courtNet,still(ball.name,1.35,.24,-1.4)])
 return f
}

function thiefComedy(){
 const line={name:'jemuran',blocks:[
  block('#854d0e',[-1.15,.95,-.8,.12,1.9,.12]),block('#854d0e',[1.15,.95,-.8,.12,1.9,.12]),
  block('#cbd5e1',[0,1.82,-.8,2.42,.06,.06]),
  block('#ef4444',[-.65,1.48,-.78,.42,.56,.07]),
  block('#38bdf8',[0,1.48,-.78,.42,.56,.07]),
  block('#facc15',[.65,1.48,-.78,.42,.56,.07])]}
 const sack={name:'karung',blocks:[
  block('#a16207',[0,0,0,.44,.48,.34],'sphere'),block('#78350f',[0,.24,0,.22,.1,.2],'cylinder'),
  block('#fde047',[0,.19,0,.24,.04,.22],'cylinder')]}
 const f=film('Maling yang Salah Ambil','pasar',[line,sack])
 const rack=still(line.name,0,0,0)
 f.add('Calon maling mengendap-endap mengincar jemuran warna-warni di dekat pasar.','langkah',[
  hero(pose(0,-2,72,22,28,-.26,22),pose(55,-.85,68,36,48,-.22,18),pose(100,-.45,142,48,86,-.18,16)),
  person(1,'santai',pose(0,1.85,-65),pose(100,1.65,-62,32,28))],
  [rack,item(sack.name,grip(0,-1),grip(100,-1))])
 f.add('Baru menyentuh satu baju, ia malah tersandung tiang jemuran sendiri!','jatuh',[
  hero(pose(0,-.45,142,48,86),pose(34,-.3,152,120,136,.16),pose(68,-.62,62,88,92,-.24,24),pose(100,-.72,48,42,48))],
  [item(line.name,[0,0,0,0],[36,0,0,0],[68,.08,0,0,10],[100,0,0,0]),item(sack.name,grip(0,-1),grip(100,-1))],'kaget')
 f.add('Pemilik pasar datang menengok. Ia langsung pura-pura membantu merapikan jemuran.','serah',[
  hero(pose(0,-.72,48,42,48),pose(42,-.45,126,64,98),pose(78,-.55,48,48,132),pose(100,-.72,28,38,128)),
  person(1,'senang',pose(0,1.65,-62,32,28),pose(52,1.02,-52,72,68),pose(100,.95,-26,112,126))],
  [rack,item(sack.name,grip(0,-1),grip(100,-1))])
 f.add('Gagal jadi maling, ia malah dipuji warga karena jemurannya jadi rapi!','langkah',[
  hero(pose(0,-.72,28,38,128),pose(48,-.72,10,36,150),pose(100,-.7,8,22,138)),cheer(1,.92)],
  [rack,item(sack.name,grip(0,-1),grip(100,-1))])
 return f
}

function celebrity(){
 const banner={name:'papan bintang',blocks:[
  block('#991b1b',[0,.03,0,2.4,.06,1.1]),block('#facc15',[0,.065,0,.38,.03,.38], 'box'),
  block('#1e3a8a',[0,1.05,-1.25,2.2,1.3,.1]),block('#facc15',[0,1.1,-1.18,.48,.48,.05],'cylinder'),
  block('#f8fafc',[-.7,1.35,-1.18,.5,.12,.04]),block('#f8fafc',[.7,1.35,-1.18,.5,.12,.04])]}
 const f=film('Bintang Baru Kota Teluk','seni',[banner])
 const stage=still(banner.name,0,0,0)
 f.add('Penggemar dan fotografer menunggu kedatangan bintang baru di Panggung Warna.','langkah',[
  hero(pose(0,-2,72),pose(55,-.7,48,40,86),pose(100,-.35,14,32,128)),
  person(1,'senang',pose(0,1.25,-62,68,74),pose(100,1.02,-54,88,84))],
  [stage,item('kamera',grip(0,2),grip(100,2))])
 f.add('Calon artis melangkah percaya diri dan berpose ceria di depan kamera.','peluit',[
  hero(pose(0,-.35,14,32,128),pose(36,-.12,0,142,152,.22),pose(72,-.18,-18,86,144),pose(100,-.22,12,48,136)),
  person(1,'senang',pose(0,1.02,-54,88,84),pose(56,.96,-48,96,92),pose(100,.96,-44,88,88))],
  [stage,item('kamera',grip(0,2),grip(100,2))])
 f.add('Ia menyapa ramah setiap warga yang meminta foto bersama di panggung.','serah',[
  hero(pose(0,-.22,12,48,136),pose(48,-.32,32,38,148),pose(100,-.38,14,118,142)),
  person(1,'senang',pose(0,.96,-44,88,88),pose(52,.78,-26,112,124),pose(100,.82,-12,128,138))],
  [stage,item('kamera',grip(0,2),grip(100,2))])
 f.add('Kilatan kamera dan sorak warga menyambut artis baru Kota Teluk!','langkah',[
  hero(pose(0,-.38,14,118,142),pose(46,-.38,6,148,158,.24),pose(100,-.38,6,126,142)),cheer(1,.95)],
  [stage,item('kamera',grip(0,2),grip(100,2))])
 return f
}

function ontelRide(){
 const flag={name:'bendera ontel',blocks:[
  block('#cbd5e1',[0,.28,0,.05,.96,.05],'cylinder'),block('#ef4444',[.22,.62,0,.44,.28,.04]),
  block('#f8fafc',[.22,.46,0,.44,.16,.04]),block('#facc15',[0,.78,0,.08,.08,.08],'sphere')]}
 const f=film('Raja Jalanan Ontel','wahana',[flag])
 f.add('Suasana taman mendadak ramai saat raja jalanan ontel tiba di garis start.','langkah',[
  hero(pose(0,-2,72),pose(55,-.85,54,40,92),pose(100,-.68,14,48,136)),
  person(1,'senang',pose(0,1.38,-62,48,54),pose(100,1.02,-50,92,88))],
  [item('sepeda',[0,-1.8,0,-1.1],[100,-.8,0,-1.1]),item(flag.name,grip(0,1),grip(100,1))])
 f.add('Ia mengangkat bendera kecil dan melaju santai menyusuri lintasan taman!','lari',[
  hero(pose(0,-1.6,82,42,138),pose(48,-.15,82,48,146,.16),pose(100,1.2,76,42,136)),
  person(1,'senang',pose(0,1.02,-50,92,88),pose(55,1.02,-32,126,128),pose(100,1.02,-24,132,140))],
  [item('sepeda',[0,-1.6,0,-1.1],[100,1.2,0,-1.1]),item(flag.name,grip(0,1),grip(100,1))])
 f.add('Putaran rapi tanpa oleng! Penonton di tepi jalan bertepuk tangan meriah.','angin',[
  hero(pose(0,1.2,76,42,136),pose(50,.1,-65,52,144),pose(100,-.68,22,42,148)),
  cheer(1,.95)],
  [item('sepeda',[0,1.2,0,-1.1],[100,-.68,0,-1.1]),item(flag.name,grip(0,1),grip(100,1))])
 f.add('Taman Bianglala bergemuruh menyambut sang raja jalanan ontel!','langkah',[
  hero(pose(0,-.68,22,42,148),pose(46,-.68,8,144,154,.26),pose(100,-.68,6,126,142)),cheer(1,.95)],
  [still('sepeda',-.68,0,-1.1),item(flag.name,grip(0,1),grip(100,1))])
 return f
}

function ghostFun(){
 const lantern={name:'lentera',blocks:[
  block('#fde047',[0,0,0,.28,.34,.28],'cylinder'),block('#f97316',[0,.19,0,.34,.08,.34],'cone'),
  block('#1e293b',[0,-.19,0,.32,.07,.32],'cylinder'),block('#1e293b',[0,.29,0,.06,.16,.06],'cylinder')]}
 const f=film('Lentera Hantu Ramah','wahana',[lantern])
 const kid=person(2,'kaget',pose(0,1.35,-62,78,68),pose(55,1.12,-56,112,96),pose(100,1.02,-46,52,48))
 f.add('Lampu taman tiba-tiba redup saat seorang anak melintas pulang.','angin',[
  hero(pose(0,-2,72),pose(55,-.9,54,40,92),pose(100,-.78,44,32,96)),kid],
  [item(lantern.name,grip(0,1),grip(100,1))],'kaget')
 f.add('Hantu ramah mengangkat lentera kuning terang untuk menerangi jalan.','serah',[
  hero(pose(0,-.78,44,32,96),pose(42,-.58,52,45,148,.16),pose(80,-.65,42,40,132),pose(100,-.74,32,36,112)),kid],
  [item(lantern.name,grip(0,1),grip(100,1))])
 f.add('Bukannya takut, si kecil malah tertawa dan mengikuti cahaya hangat itu.','langkah',[
  hero(pose(0,-.74,32,36,112),pose(52,-.2,64,40,126),pose(100,.2,26,38,136)),
  person(2,'senang',pose(0,1.02,-46,52,48),pose(52,.98,-32,88,92),pose(100,1.12,-24,118,128))],
  [item(lantern.name,grip(0,1),grip(100,1))])
 f.add('Hantu ramah pun melambai pulang setelah mengantar si kecil dengan aman.','langkah',[
  hero(pose(0,.2,26,38,136),pose(48,-.45,10,42,152,.18),pose(100,-.68,8,24,138)),cheer(2,.95)],
  [item(lantern.name,grip(0,1),grip(100,1))])
 return f
}

function family(){
 const lunch={name:'kotak bekal',blocks:[
  block('#f43f5e',[0,0,0,.44,.22,.32]),block('#fda4af',[0,.12,0,.46,.06,.34]),
  block('#facc15',[0,.16,0,.18,.04,.35]),block('#1e293b',[0,.19,0,.16,.06,.06])]}
 const f=film('Bekal Hangat di Taman','wahana',[lunch])
 const bench=still('bangku',0,0,-1.3)
 f.add('Ibu yang lelah bekerja duduk di bangku taman tanpa sempat makan siang.','langkah',[
  hero(pose(0,-2,72),pose(55,-.86,58,36,84),pose(100,-.74,48,32,88)),
  person(1,'sedih',pose(0,1.25,-58,36,42),pose(100,.98,-50,24,28,0,12,18))],
  [bench,item(lunch.name,grip(0,1),grip(100,1)),item('bunga',grip(0,-1),grip(100,-1))])
 f.add('Ia menghampiri dengan kotak bekal hangat dan setangkai bunga ceria.','serah',[
  hero(pose(0,-.74,48,32,88),pose(44,-.7,56,42,92),pose(76,-.72,48,26,20),pose(100,-.8,24,22,126)),
  person(1,'senang',pose(0,.98,-50,24,28),pose(54,.8,-52,86,62),pose(100,.84,-20,96,138))],
  [bench,item(lunch.name,grip(0,1),grip(42,1),grip(64,-2),grip(100,-2)),item('bunga',grip(0,-1),grip(100,-1))])
 f.add('Senyum hangat merekah saat bekal dibagi bersama di taman kota.','serah',[
  hero(pose(0,-.8,24,22,126),pose(45,-.72,48,88,36),pose(80,-.74,36,24,22),pose(100,-.78,18,22,132)),
  person(1,'senang',pose(0,.84,-20,96,138),pose(56,.82,-32,92,84),pose(100,.86,-18,120,136))],
  [bench,item(lunch.name,grip(0,-2),grip(100,-2)),item('bunga',grip(0,-1),grip(42,-1),grip(68,-2),grip(100,-2))])
 f.add('Kebersamaan sederhana menjadikan Kota Teluk terasa seperti rumah sendiri.','langkah',[
  hero(pose(0,-.78,18,22,132),pose(48,-.74,10,36,152),pose(100,-.72,8,20,138)),cheer(1,.9)],
  [bench,item(lunch.name,grip(0,-2),grip(100,-2)),item('bunga',grip(0,-2),grip(100,-2))])
 return f
}

const opening={
 guru:school,sepeda:p=>/ontel|raja jalanan|balap|keliling/i.test(p?.comment||'')?ontelRide():repair(false),
 bengkel:()=>repair(true),bangun:build,kaya:treasure,
 voli:volleyball,maling:thiefComedy,londri:laundry,pos:postman,artis:celebrity,
 pelukis:painter,penyanyi:singer,barista,nelayan:sailor,petani:farmer,programmer:coder,
 pamong:leader,hakim:judge,kebersihan:cleaner,supir:driver,hantu:ghostFun,keluarga:family,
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
const mealKeys=['nasi','bakso','kuah','jajan','koki']
export const episodeKeys=[...Object.keys(opening),...mealKeys]
export function episodeByKey(key,row={comment:'',actor:1},place){
 const fail=verdict(row)==='ditolak'
 const raw=fail&&key==='guru'?science():mealKeys.includes(key)?meal(key,row.comment||''):opening[key]?.(row)
 if(!raw)return null
 if(fail&&key!=='guru')setback(raw,key)
 const story=compileFilm(raw,place,row.comment||'')
 if(fail&&key==='guru')story.beats[2].sound='burst'
 return story
}
export function episode(row,place){
 return episodeByKey(themeOf(row),row,place)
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
 if(models.includes('kanvas')){
  f.title='Kanvas yang Terguling'
  f.scenes.splice(2)
  f.add('Baru menambahkan warna, kuas terlepas dan kanvas ikut tersenggol jatuh!','jatuh',[
   worried(pose(0,-.42,118,44,126),pose(36,-.52,82,120,138,.12),pose(72,-.72,48,88,82,-.22,22),pose(100,-.82,36,36,32)),
   person(1,'kaget',pose(0,1.15,-56,30,45),pose(52,1.1,-52,115,105),pose(100,1.08,-46,38,34))],
   [item('kanvas',[0,.1,0,-1.15],[40,.1,0,-1.15],[74,.55,.28,-1.05,-88],[100,.55,.28,-1.05,-88]),
    item('kuas',grip(0,1),grip(28,1),[58,.12,.82,-.4,78],[86,.3,.08,-.3,90],[100,.3,.08,-.3,90])],'kaget')
  f.add('Cat belum kering dan lukisan harus dimulai lagi dari awal.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.08,-46,38,34),pose(100,1.08,-38,14,16,0,12,20))],
   [item('kanvas',[0,.55,.28,-1.05,-88]),item('kuas',[0,.3,.08,-.3,90])],'sedih')
  return
 }
 if(models.includes('gitar')){
  f.title='Mikrofon yang Terlepas'
  f.scenes.splice(2)
  f.add('Di tengah bait pertama, mikrofon terlepas dari genggaman dan jatuh!','jatuh',[
   worried(pose(0,-.42,10,80,128),pose(34,-.52,26,112,138,.15),pose(72,-.68,38,84,82,-.24,24),pose(100,-.78,42,42,36)),
   person(1,'kaget',pose(0,1.12,-55,48,60),pose(56,1.06,-48,110,98),pose(100,1.05,-42,36,30))],
   [item('gitar',grip(0,-1),grip(100,-1)),
    item('mikrofon',grip(0,1),grip(24,1),[54,.2,.95,.32,76],[82,.34,.08,.48,90],[100,.34,.08,.48,90])],'kaget')
  f.add('Lagu terhenti mendadak. Penonton terdiam menunggu konser berikutnya.','sunyi',
   [slump(-.82),person(1,'sedih',pose(0,1.05,-42,36,30),pose(100,1.05,-36,12,14,0,12,20))],
   [item('gitar',grip(0,-1),grip(100,-1)),item('mikrofon',[0,.34,.08,.48,90])],'sedih')
  return
 }
 if(models.includes('teko')){
  f.title='Kopi yang Tumpah'
  f.scenes.splice(2)
  const counter=still('meja',-.65,0,-1.28)
  f.add('Tangannya goyah saat menuang! Teko dan cangkir langsung tersenggol jatuh.','jatuh',[
   worried(pose(0,-.66,58,84,32),pose(34,-.56,42,126,134,.14),pose(72,-.72,38,88,82,-.24,22),pose(100,-.84,32,34,30)),
   person(1,'kaget',pose(0,.95,-50,40,42),pose(52,1.02,-54,118,108),pose(100,1,-44,32,28))],
   [counter,item('teko',grip(0,1),grip(24,1),[58,.15,.98,-.2,82],[86,.32,.1,-.12,92],[100,.32,.1,-.12,92]),
    item('cangkir',grip(0,-1),grip(30,-1),[60,-.38,.78,-.15,-76],[88,-.52,.1,-.08,-90],[100,-.52,.1,-.08,-90])],'kaget')
  f.add('Pesanan sore batal terhidang. Pelanggan pulang dengan cangkir kosong.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1,-44,32,28),pose(100,1,-36,12,14,0,12,20))],
   [counter,item('teko',[0,.32,.1,-.12,92]),item('cangkir',[0,-.52,.1,-.08,-90])],'sedih')
  return
 }
 if(models.includes('teropong')){
  const captain=models.includes('kemudi kapal')
  f.title='Teropong yang Jatuh'
  f.scenes.splice(2)
  f.add(captain?'Hembusan angin membuat teropong jatuh di dekat kemudi kapal!':'Hembusan angin membuat teropong terlepas dan jatuh ke dekat ember ikan!','jatuh',[
   worried(pose(0,-.68,36,42,102),pose(36,-.6,22,124,132,.15),pose(72,-.74,40,86,82,-.22,22),pose(100,-.82,36,36,32)),
   person(1,'kaget',pose(0,1.08,-54,50,60),pose(52,1.05,-50,108,96),pose(100,1.02,-42,36,30))],
   [item('teropong',grip(0,1),grip(24,1),[54,.2,.96,.38,76],[84,.36,.08,.48,90],[100,.36,.08,.48,90]),
    captain?still('kemudi kapal',.28,0,-.95):item('ember ikan',[0,.25,0,.35],[52,.25,0,.35],[84,.62,.18,.38,90],[100,.62,.18,.38,90])],'kaget')
  f.add(captain?'Kapal harus menunggu sampai teropong nahkoda kembali siap.':'Panduan dermaga tertunda sampai peralatan lautnya kembali rapi.','sunyi',
   [slump(-.84),person(1,'sedih',pose(0,1.02,-42,36,30),pose(100,1.02,-36,14,14,0,12,20))],
   [item('teropong',[0,.36,.08,.48,90]),captain?still('kemudi kapal',.28,0,-.95):item('ember ikan',[0,.62,.18,.38,90])],'sedih')
  return
 }
 if(models.includes('net voli')){
  f.title='Smash yang Menyangkut Net'
  f.scenes.splice(2)
  const courtNet=still('net voli',0,0,0)
  f.add('Lompatannya kurang tinggi! Bola smash malah membentur net voli!','jatuh',[
   worried(pose(0,-.18,8,142,148,.22),pose(36,-.12,0,148,162,.52),pose(72,-.32,16,86,82,-.24,22),pose(100,-.58,24,36,32)),
   person(1,'kaget',pose(0,.82,-22,68,74),pose(64,.96,-34,116,108),pose(100,1.02,-36,36,30))],
   [courtNet,item('bola voli',[0,.05,3.25,-.15],[38,.08,2.1,-.46],[72,.28,.95,-.2],[100,.34,.24,.1])],'kaget')
  f.add('Bola jatuh di sisi sendiri. Poin set penentuan melayang pergi.','sunyi',
   [slump(-.62),person(1,'sedih',pose(0,1.02,-36,36,30),pose(100,1.02,-32,12,14,0,12,20))],
   [courtNet,still('bola voli',.34,.24,.1)],'sedih')
  return
 }
 if(models.includes('jemuran')){
  f.title='Maling yang Ketahuan'
  f.scenes.splice(2)
  f.add('Tiang jemuran malah roboh keras tepat saat pemilik pasar menengok!','jatuh',[
   worried(pose(0,-.45,142,48,86),pose(36,-.62,82,126,138,.16),pose(72,-.96,24,96,92,-.24,24),pose(100,-1.25,-28,42,36)),
   person(1,'marah',pose(0,1.65,-62,32,28),pose(56,1.05,-54,124,118),pose(100,.98,-48,96,88))],
   [item('jemuran',[0,0,0,0],[34,0,0,0],[68,.35,.22,0,86],[100,.35,.22,0,86]),item('karung',grip(0,-1),grip(100,-1))],'kaget')
  f.add('Aksinya ketahuan! Ia mundur panik dan gagal membawa satu baju pun.','langkah',
   [slump(-1.25),person(1,'marah',pose(0,.98,-48,96,88),pose(100,.98,-42,84,78))],
   [item('jemuran',[0,.35,.22,0,86]),item('karung',grip(0,-1),grip(100,-1))],'sedih')
  return
 }
 if(models.includes('mobil angkot')){
  f.title='Koper yang Terjatuh'
  f.scenes.splice(2)
  const van=still('mobil angkot',.05,0,-1.18)
  f.add('Baru diangkat ke dekat angkot, koper terlepas dan tergelincir di trotoar!','jatuh',[
   worried(pose(0,-.72,42,60,82),pose(36,-.62,56,122,136,.14),pose(72,-.78,38,86,82,-.24,22),pose(100,-.86,32,34,30)),
   person(1,'kaget',pose(0,.88,-24,108,118),pose(54,.98,-46,118,108),pose(100,1,-42,34,30))],
   [item('mobil angkot',[0,.05,0,-1.18,0,0,90],[100,.05,0,-1.18,0,0,90]),
    item('koper',grip(0,1),grip(24,1),[54,.28,.98,.32,76],[86,.42,.12,.45,90],[100,.42,.12,.45,90])],'kaget')
  f.add('Penumpang buru-buru merapikan barang dan perjalanan tertunda sebentar.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1,-42,34,30),pose(100,1,-36,12,14,0,12,20))],
   [item('mobil angkot',[0,.05,0,-1.18,0,0,90],[100,.05,0,-1.18,0,0,90]),item('koper',[0,.42,.12,.45,90])],'sedih')
  return
 }
 if(models.includes('setrika')){
  f.title='Lipatan yang Berantakan'
  f.scenes.splice(2)
  const table=still('meja',-.25,0,-1.25)
  f.add('Tumpukan baju tersenggol setrika hingga jatuh berhamburan di lantai!','jatuh',[
   worried(pose(0,-.68,58,40,88),pose(36,-.58,44,124,136,.15),pose(72,-.76,38,86,82,-.24,22),pose(100,-.86,32,36,30)),
   person(1,'kaget',pose(0,1.12,-54,50,60),pose(56,1.06,-48,118,108),pose(100,1.04,-42,34,30))],
   [table,item('setrika',grip(0,-1),grip(100,-1)),still('keranjang cucian',.35,0,.38),
    item('tumpukan baju',[0,-.35,1.02,-1.18],[32,-.35,1.02,-1.18],[68,.08,.75,-.45,76],[100,.22,.16,.15,90])],'kaget')
  f.add('Semua baju harus disetrika ulang sebelum gerimis makin deras.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.04,-42,34,30),pose(100,1.04,-36,12,14,0,12,20))],
   [table,item('setrika',grip(0,-1),grip(100,-1)),still('keranjang cucian',.35,0,.38),item('tumpukan baju',[0,.22,.16,.15,90])],'sedih')
  return
 }
 if(models.includes('papan bintang')){
  f.title='Pose yang Tersandung'
  f.scenes.splice(2)
  const stage=still('papan bintang',0,0,0)
  f.add('Baru berpose ceria di depan kamera, kakinya malah tersandung tepi panggung!','jatuh',[
   worried(pose(0,-.22,12,48,136),pose(34,-.34,32,128,142,.18),pose(72,-.68,42,88,82,-.34,28),pose(100,-.82,36,38,34)),
   person(1,'kaget',pose(0,.96,-44,88,88),pose(54,1.04,-48,118,108),pose(100,1.04,-42,34,30))],
   [stage,item('kamera',grip(0,2),grip(100,2))],'kaget')
  f.add('Sesi foto dihentikan sebentar. Ia menunduk malu sambil merapikan gaya.','sunyi',
   [slump(-.84),person(1,'sedih',pose(0,1.04,-42,34,30),pose(100,1.04,-36,12,14,0,12,20))],
   [stage,item('kamera',grip(0,2),grip(100,2))],'sedih')
  return
 }
 if(models.includes('bendera ontel')){
  f.title='Ontel yang Oleng'
  f.scenes.splice(2)
  f.add('Di tengah putaran cepat, sepeda ontel oleng dan bendera terlepas jatuh!','jatuh',[
   worried(pose(0,-.68,22,42,148),pose(36,-.52,48,128,136,.16),pose(72,-.84,32,86,82,-.24,22),pose(100,-.92,28,36,32)),
   person(1,'kaget',pose(0,1.02,-50,92,88),pose(58,1.06,-46,118,108),pose(100,1.04,-40,34,30))],
   [item('sepeda',[0,-.68,0,-1.1],[42,-.68,0,-1.1,12],[78,-.68,.12,-1.1,0,-84],[100,-.68,.12,-1.1,0,-90]),
    item('bendera ontel',grip(0,1),grip(28,1),[62,.15,.9,.2,78],[88,.34,.09,.45,90],[100,.34,.09,.45,90])],'kaget')
  f.add('Laju raja jalanan terhenti dan ia terpaksa menuntun sepedanya pelan.','sunyi',
   [slump(-.92),person(1,'sedih',pose(0,1.04,-40,34,30),pose(100,1.04,-36,12,14,0,12,20))],
   [item('sepeda',[0,-.68,.12,-1.1,0,-90]),item('bendera ontel',[0,.34,.09,.45,90])],'sedih')
  return
 }
 if(models.includes('gembor')){
  f.title='Keranjang Panen Terguling'
  f.scenes.splice(2)
  f.add('Baru hendak mengangkat keranjang, gembor tersenggol dan semuanya terguling!','jatuh',[
   worried(pose(0,-.22,42,35,92),pose(34,-.34,54,120,136,.15),pose(72,-.68,40,84,82,-.24,22),pose(100,-.82,36,36,32)),
   person(1,'kaget',pose(0,1.15,-56,28,36),pose(54,1.1,-50,112,96),pose(100,1.06,-42,34,30))],
   [item('gembor',grip(0,1),grip(24,1),[56,.16,.88,.22,82],[86,.32,.1,.32,90],[100,.32,.1,.32,90]),
    item('keranjang panen',[0,.32,0,.38],[44,.32,0,.38],[78,.72,.18,.42,-88],[100,.72,.18,.42,-88])],'kaget')
  f.add('Air habis dan panen harus dirapikan ulang sebelum dibawa ke pasar.','sunyi',
   [slump(-.84),person(1,'sedih',pose(0,1.06,-42,34,30),pose(100,1.06,-36,12,14,0,12,20))],
   [item('gembor',[0,.32,.1,.32,90]),item('keranjang panen',[0,.72,.18,.42,-88])],'sedih')
  return
 }
 if(models.includes('laptop')){
  f.title='Kabel yang Terlepas Lagi'
  f.scenes.splice(2)
  const desk=still('meja',-.25,0,-1.22)
  f.add('Kabel tersenggol saat mengetik cepat! Layar laptop langsung padam.','jatuh',[
   worried(pose(0,-.64,62,48,88),pose(36,-.56,118,128,136,.12),pose(72,-.72,48,86,82,-.22,22),pose(100,-.84,36,36,32)),
   person(1,'kaget',pose(0,1.08,-54,110,95),pose(52,1.04,-48,120,108),pose(100,1.02,-42,34,30))],
   [desk,still('laptop',-.25,1.02,-1.18),
    item('kabel',[0,-.1,1.04,-1.05],[40,-.1,1.04,-1.05],[74,.28,.65,-.45,78],[100,.34,.08,-.25,90])],'kaget')
  f.add('Perbaikan server gagal selesai tepat waktu. Ia menunduk pasrah.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.02,-42,34,30),pose(100,1.02,-36,12,14,0,12,20))],
   [desk,still('laptop',-.25,1.02,-1.18),item('kabel',[0,.34,.08,-.25,90])],'sedih')
  return
 }
 if(models.includes('papan warga')){
  f.title='Berkas Warga Berhamburan'
  f.scenes.splice(2)
  const sign=still('papan warga',.15,0,-1.28)
  f.add('Angin kencang menyambar map berkas warga sebelum jadwal sempat diumumkan!','angin',[
   worried(pose(0,-.68,52,48,88),pose(34,-.56,36,128,138,.14),pose(72,-.72,26,92,98,0,0,-20),pose(100,-.82,36,44,40)),
   person(1,'kaget',pose(0,.86,-42,88,78),pose(52,1.02,-48,118,108),pose(100,1.04,-40,38,34))],
   [sign,item('map berkas',grip(0,1),grip(24,1),[54,.65,1.8,.2,45],[88,1.25,2.95,-.2,145],[100,1.7,3.8,-.5,220,0,0,0])],'kaget')
  f.add('Musyawarah ditunda karena catatan usulan warga terbawa angin.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.04,-40,38,34),pose(100,1.04,-36,12,14,0,12,20))],[sign],'sedih')
  return
 }
 if(models.includes('palu sidang')){
  f.title='Palu Sidang yang Terlepas'
  f.scenes.splice(2)
  const desk=still('meja',-.2,0,-1.24)
  f.add('Baru hendak mengetuk keputusan, palu sidang terlepas dan meluncur dari meja!','jatuh',[
   worried(pose(0,-.68,42,42,118),pose(34,-.58,52,126,142,.15),pose(72,-.72,40,86,84,-.22,22),pose(100,-.84,36,36,32)),
   person(1,'kaget',pose(0,1.02,-50,76,68),pose(52,1.04,-48,118,108),pose(100,1.02,-42,36,30))],
   [desk,still('berkas sidang',-.25,1.02,-1.18),
    item('palu sidang',grip(0,1),grip(24,1),[54,.18,.98,-.25,75],[86,.36,.09,-.12,92],[100,.36,.09,-.12,92])],'kaget')
  f.add('Sidang terpaksa ditunda sampai palu ditemukan kembali.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.02,-42,36,30),pose(100,1.02,-36,12,14,0,12,20))],
   [desk,still('berkas sidang',-.25,1.02,-1.18),item('palu sidang',[0,.36,.09,-.12,92])],'sedih')
  return
 }
 if(models.includes('sapu')){
  f.title='Keranjang yang Terguling'
  f.scenes.splice(2)
  f.add('Sapu tersangkut hingga keranjang terguling dan isinya kembali berserakan!','jatuh',[
   worried(pose(0,-.38,44,36,88),pose(36,-.52,56,120,136,.15),pose(72,-.72,42,84,82,-.24,22),pose(100,-.84,36,36,32)),
   person(1,'kaget',pose(0,1.12,-54,50,60),pose(54,1.08,-50,112,98),pose(100,1.06,-42,34,30))],
   [item('sapu',grip(0,-1),grip(100,-1)),
    item('keranjang bersih',[0,.28,0,.35],[42,.28,0,.35],[76,.68,.18,.42,-90],[100,.68,.18,.42,-90])],'kaget')
  f.add('Pekerjaan harus diulang dari awal sebelum warga kembali melintas.','sunyi',
   [slump(-.86),person(1,'sedih',pose(0,1.06,-42,34,30),pose(100,1.06,-36,12,14,0,12,20))],
   [item('sapu',grip(0,-1),grip(100,-1)),item('keranjang bersih',[0,.68,.18,.42,-90])],'sedih')
  return
 }
 if(models.includes('tas pos')){
  f.title='Surat yang Terbang'
  f.scenes.splice(2)
  f.add('Saat berlari, surat penting terlepas dari tangan dan terbang terbawa angin!','angin',[
   worried(pose(0,.15,62,40,88),pose(34,-.1,48,132,142,.18),pose(72,-.48,26,96,102,0,0,-22),pose(100,-.68,36,44,38)),
   person(1,'kaget',pose(0,1.08,-54,95,82),pose(52,1.1,-48,122,110),pose(100,1.08,-40,36,32))],
   [item('tas pos',grip(0,-1),grip(100,-1)),
    item('surat',grip(0,1),grip(24,1),[54,.72,1.9,.2,55],[88,1.45,3.2,-.2,155],[100,1.9,4.1,-.5,240,0,0,0])],'kaget')
  f.add('Surat belum sempat sampai sebelum kantor pos ditutup sore itu.','sunyi',
   [slump(-.82),person(1,'sedih',pose(0,1.08,-40,36,32),pose(100,1.08,-36,12,14,0,12,20))],
   [item('tas pos',grip(0,-1),grip(100,-1))],'sedih')
  return
 }
 if(models.includes('lentera')){
  f.title='Lentera yang Padam'
  f.scenes.splice(2)
  f.add('Angin kencang menghempas lentera hingga terlepas dan padam di jalan!','jatuh',[
   worried(pose(0,-.74,32,36,112),pose(34,-.62,42,126,138,.16),pose(72,-.76,40,88,82,-.24,22),pose(100,-.86,36,36,32)),
   person(2,'kaget',pose(0,1.02,-46,52,48),pose(52,1.08,-48,122,108),pose(100,1.08,-42,36,32))],
   [item('lentera',grip(0,1),grip(24,1),[54,.2,.98,.35,76],[84,.36,.1,.48,90],[100,.36,.1,.48,90])],'kaget')
  f.add('Jalan kembali gelap dan si kecil buru-buru mencari lampu taman lain.','sunyi',
   [slump(-.86),sadChild(1.08)],[item('lentera',[0,.36,.1,.48,90])],'sedih')
  return
 }
 if(models.includes('kotak bekal')){
  f.title='Bekal yang Terjatuh'
  f.scenes.splice(2)
  const bench=still('bangku',0,0,-1.3)
  f.add('Kotak bekal tersenggol saat duduk hingga isinya jatuh ke tanah!','jatuh',[
   worried(pose(0,-.8,24,22,126),pose(34,-.68,38,120,136,.15),pose(72,-.78,36,84,82,-.24,22),pose(100,-.88,32,36,32)),
   person(1,'kaget',pose(0,.84,-20,96,138),pose(52,.98,-46,118,108),pose(100,1.02,-42,36,30))],
   [bench,item('bunga',grip(0,-1),grip(100,-1)),
    item('kotak bekal',grip(0,1),grip(24,1),[54,.18,.98,.34,76],[84,.32,.1,.48,180],[100,.32,.1,.48,180])],'kaget')
  f.add('Makan siang bersama terpaksa ditunda sampai bekal baru disiapkan.','sunyi',
   [slump(-.88),person(1,'sedih',pose(0,1.02,-42,36,30),pose(100,1.02,-36,12,14,0,12,20))],
   [bench,item('bunga',grip(0,-1),grip(100,-1)),item('kotak bekal',[0,.32,.1,.48,180])],'sedih')
  return
 }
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
