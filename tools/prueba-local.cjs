const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {DatabaseSync}=require('node:sqlite')
const read=f=>fs.readFileSync('src-tauri/src/'+f,'utf8')
const source=fs.readFileSync('client/app.js','utf8')
const api={}
vm.runInNewContext(source.slice(source.indexOf('let snapshot90='),source.indexOf('async function syncPersonal03'))+source.slice(source.indexOf('function draft70('),source.indexOf('function formCase(')),api)
const db=new DatabaseSync(':memory:')
db.exec('PRAGMA trusted_schema=OFF;'+read('local.sql'))
const status=()=>JSON.parse(Object.values(db.prepare(read('historial.sql')).get())[0])
const id=status().device
assert.match(id,/^[a-f0-9]{32}$/)
db.exec(read('local.sql'));assert.equal(status().device,id)
const sample={state:{notes:{test:'texto inicial'},cases:[{id:'INC',state:'Abierta'}],fav:['test'],catalog80:[{id:'LOC-1'}]},docs04:[{hash:'hash'}]}
const base=api.index90(sample),delta=()=>JSON.parse(JSON.stringify(api.changes90(base,api.index90(sample))))
assert.equal(api.changes90(null,base).length,0)
sample.state.recent=['test'];sample.state.dark=true;sample.state.order=2
assert.deepEqual(delta(),[])
sample.state.notes.test='propuesta privada';sample.state.fav=[]
sample.docs04[0].deletedAt=12;sample.state.cases[0].deletedAt=11
sample.state.catalog80[0].modelo='Modelo nuevo';sample.state.docStars=['hash']
sample.state.links=[{a:'A',b:'B',ref:'Ref'}];sample.state.refs={test:['Ref']};sample.state.archive={test:true}
const changes=delta()
assert.equal(changes.length,9)
assert.equal(changes.filter(x=>x.op==='papelera').length,2)
assert.equal(changes.find(x=>x.kind==='Favorito').op,'baja')
assert.equal(api.changes90(api.index90(sample),base).filter(x=>x.op==='restauración').length,2)
const write=db.prepare(read('eventos.sql'))
const record=()=>write.run({'1':'r2','2':'r1','3':JSON.stringify(changes)})
db.exec('BEGIN');record();db.exec('ROLLBACK');assert.equal(status().count,0)
record();assert.equal(status().count,9);assert.throws(record)
assert(!JSON.stringify(status()).includes('propuesta privada'))
const query=read('personal.rs').match(/"(INSERT OR IGNORE INTO conflictos90[^"]+)"/)[1]
for(let n=0;n<2;n++)db.prepare(query).run({'1':'stale','2':'r1','3':'r2','4':JSON.stringify(changes)})
assert.equal(status().drafts.length,1);assert.equal(status().count,9)
assert.equal(JSON.parse(db.prepare('SELECT detalle FROM conflictos90').get().detalle).find(x=>x.kind==='Nota').value,'propuesta privada')
assert.match(api.draft70({sym:'Prueba',cause:'Batería con capacidad insuficiente.',state:'Abierta'}),/la batería presenta capacidad insuficiente\./)
db.close()
console.log('PASS: identidad, actividad, cambios de perfil, papelera, rollback y borradores SQLite')

// Dos ventanas con cachés independientes. Se simula el transporte de Tauri.
;(async()=>{
 const store=new DatabaseSync(':memory:')
 store.exec('PRAGMA trusted_schema=OFF;'+read('local.sql'))
 let current={revision:'A',state:{cases:[],notes:{test:'Inicio'},fav:[]},docs04:[],info:{id:'local'}}
 const ui=(name)=>{
  const pane={crypto,structuredClone,db:new Map(),storageLine(){},index04:[],check04:x=>x,localOK:true,
    async invoke04(cmd,v){
     assert.equal(cmd,'perfil_sql')
     if(current.revision!==v.revision&&current.revision!==v.anterior){
      if(v.cambios!=='[]')store.prepare(query).run({'1':v.revision,'2':v.anterior,'3':current.revision,'4':v.cambios})
      throw Error('Conflicto '+name)
     }
     if(current.revision!==v.revision)store.prepare(read('eventos.sql')).run({'1':v.revision,'2':v.anterior,'3':v.cambios})
     current=JSON.parse(v.perfil)
     return [v.datos,v.indice]
    }}
  vm.runInNewContext(source.slice(source.indexOf('let revision74='),source.indexOf('function storageLine()'))+";revision74='A'",pane)
  return pane
 }
 const a=ui('a'),b=ui('b'),draft=structuredClone(current.state)
 await a.syncPersonal03(current);await b.syncPersonal03(current)
 draft.notes.test='Primera ventana'
 await a.writeVault(draft,current.info)
 draft.notes.test='Segunda ventana'
 await assert.rejects(b.writeVault(draft,current.info),/Conflicto b/)
 assert.equal(current.state.notes.test,'Primera ventana')
 assert.equal(JSON.parse(store.prepare('SELECT detalle FROM conflictos90').get().detalle)[0].value,'Segunda ventana')
 assert.equal(store.prepare('SELECT COUNT(*) AS n FROM cambios90').get().n,1)
 store.close()
 console.log('PASS: dos ventanas simuladas, nota original protegida y propuesta recuperable')
})().catch(err=>{console.error(err);process.exitCode=1})
