import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {archive} from './story.mjs'
import {residents} from './residents.mjs'

const root=mkdtempSync(join(tmpdir(),'teluk-'))
try{
 const log=archive(root)
 const demo=residents(log)
 assert(demo.demo)
 assert.equal(demo.people.length,6)
 assert.deepEqual(demo.people.map(p=>p.place),['wahana','pantai','kafe','bandara','polisi','polisi'])
 const save=(name,job)=>log.save({id:12,name,job},name,'Aku mau jadi '+job,{demo:false})
 save('Ayu','pilot')
 save('Ayu','dokter')
 log.save({name:'Rio',gift:'rose'},'Rio','Mawar',{demo:false})
 const live=residents(log)
 assert(!live.demo)
 assert.deepEqual(live.people.map(p=>p.title),['dokter','pilot'])
 save('Ayu','pilot')
 assert.equal(residents(log).people.length,2)
 for(let i=0;i<120;i++)save('Warga '+i,'dokter')
 assert.equal(residents(log).people.length,122)
 assert.equal(residents(log).people.at(-1).position,120)
 log.reset()
 save('Ayu','pilot')
 assert.equal(residents(log).people.length,123)
 console.log('Demo, LIVE, deduplication, gifts and capacity OK')
}finally{rmSync(root,{recursive:true,force:true})}
