import assert from 'node:assert/strict'
import {collection,ending} from './story.mjs'
import {verdict} from './verdict.mjs'
import {themeOf,popular} from './popular.mjs'
import {stagePlan} from './director.mjs'

const example=(comment,actor=1)=>({comment,actor,line:'Selamat datang!',id:actor,name:'Contoh'})
const rows=[
 example('mau jadi warga',1),example('Aku mau jadi warga!',2),
 example('SAYA MAU DAFTAR JADI WARGA',3),example('aku mau jadi warga yang baik',3),
 example('mau jadi guru'),example('guru TK'),example('guru seni rupa'),
 example('halo'),{...example('mau jadi warga'),gift:true},{...example('mau jadi warga'),line:''},
 example('mau jadi pilot'),example('mau jadi pilot')
]
const original=structuredClone(rows)
assert.deepEqual(popular(rows),[
 {key:'warga',label:'Jadi warga',indices:[0,1,2,3],actors:3},
 {key:'guru',label:'Guru',indices:[4,5,6],actors:1}
])
const groups=collection(rows)
assert.equal(groups[0].picks.length,3)
assert.equal(groups[1].picks[0].title,'Pelajaran yang Bisa Terbang')
const teacher=example('aku mau jadi guru')
teacher.job='guru'
const rejected={...teacher,effect:'zap'}
const chat={...teacher,chat:true,ride:'rocket'}
assert.equal(verdict(chat),null)
assert.equal(verdict({...teacher,gift:'rose'}),null)
assert.deepEqual(collection([teacher,rejected,chat])[0].picks.map(p=>p.decision),['diterima','ditolak',null])
assert.match(ending(teacher),/diterima sebagai guru/)
assert.match(ending(rejected),/ditolak.*kesetrum/)
assert.doesNotMatch(ending(chat),/ditolak|diterima/)
assert.deepEqual(rows,original)
assert.equal(themeOf({job:'warga unik',comment:'Aku mau jadi hewan'}),undefined)
assert.equal(themeOf(example('ada berapa warganya sekarang?')),undefined)
assert.equal(themeOf(example('aku mau jualan sepeda BMX buat warga teluk')),'sepeda')
assert.equal(themeOf(example('mau jadi peresiden')),'presiden')
assert.equal(themeOf(example('mau jadi sekertaris')),'sekretaris')
assert.equal(themeOf(example('mau jdi miliader')),'kaya')
assert.equal(stagePlan(rows,'classic'),null)
assert.equal(stagePlan(rows,'lost').kind,'lost')
assert.equal(stagePlan(rows,'auto','pantai').site.id,'pantai')
assert.equal(stagePlan([example('naik becak jadi warga')],'auto').beats.some(s=>s.motion?.ride),true)
console.log('Popular request ranking, viewer counts, original dialogue and manual override OK')
