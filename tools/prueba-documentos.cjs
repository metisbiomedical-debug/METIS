const vm=require('vm'),fs=require('fs'),assert=require('assert/strict'),{DatabaseSync}=require('node:sqlite')
const src=fs.readFileSync('client/app.js','utf8')
function part(a,b){let start=src.indexOf(a);assert(start>=0);let stop=src.indexOf(b,start);assert(stop>start);return src.slice(start,stop)}
const js=part('function draft70','function formCase')+part('function need(test)','function restore()')+part('function catalogMap80','function draw()')+part('async function fingerprint','function editDoc(')+part('function cleanCases74','function dashboard')+part('let index04=','async function readVault')+part('function choose062','async function initDocs')+part('const rawDocs=','function writeVault(')
const sql=new DatabaseSync(':memory:'),read=p=>fs.readFileSync('src-tauri/src/'+p,'utf8')
sql.exec('PRAGMA trusted_schema=OFF; PRAGMA foreign_keys=ON;'+read('schema.sql')+read('docs.sql'))
function commit(indice){
 sql.exec('BEGIN IMMEDIATE; INSERT OR IGNORE INTO purga_pdf SELECT hash FROM documentos; DELETE FROM documento_equipo; DELETE FROM documentos;')
 try{
 sql.prepare(read('indexar.sql').replace('?1','?')).run(indice)
 sql.exec(read('vincular.sql'))
 let out=Object.values(sql.prepare('SELECT json_group_array(json(ficha)) FROM (SELECT ficha FROM documentos ORDER BY posicion)').get())[0]
 assert.equal(out,indice)
 sql.exec('COMMIT')
 return out
 }catch(e){sql.exec('ROLLBACK');throw e}
}
const files=new Map()
let buf=[],key='',result='',all=[],size=0,mode='ok',saved=false
const a={documentsLocal:[],document:{createElement:()=>({remove(){},showModal(){}}),body:{append(){}}},vaultInfo:{id:'sample',backup:1,changed:5},readVault(){},checkRevision74(){},st:{docStars:['a'.repeat(64)],cases:[],notes:{TEST:'prueba'},fav:['TEST'],recent:[],dark:false,cards:false,order:0},orderNames:['a'],docReady:true,localOK:true,structuredClone,crypto,Blob,db:new Map([['TEST',{}],['TEST2',{}]]),docTypes:['test'],docStates:['test'],getMeta61:v=>v,writeVault(){saved=true},render(){},pop(t,s){result=t+' '+s},esc:String,bytes:String,fmt:String,window:{__TAURI__:{core:{async invoke(k,v){
 switch(k){
 case 'iniciar_pdf':key=v.hash;buf=[];return !files.has(v.hash)
 case 'bloque_pdf':buf.push(Buffer.from(v));return
 case 'fin_pdf':files.set(key,Buffer.concat(buf));return
 case 'leer_pdf':return files.get(v.hash).subarray(v.offset,v.offset+1048576)
 case 'perfil_sql':return [v.datos,commit(v.indice)]
 case 'iniciar_copia':assert.match(v.fecha,/^\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d-\d{3}$/);all=[];size=v.total;return
 case 'bloque_copia':all.push(v);return
 case 'finalizar_copia':if(mode==='io')throw Error('lectura fallida');return ['test.metis','D',size]
 case 'cancelar_copia':return
 default:throw Error(k)
 }
}}}}}
vm.createContext(a)
vm.runInContext(js+'\nthis.rawDocs=rawDocs',a)
const text70=a.draft70({sym:'Prueba',hypothesis:'Cable',parts:'P-123',state:'Abierta'})
assert.match(text70,/hipótesis.*Cable/i)
assert.match(text70,/queda abierta/)
assert.ok(!text70.includes('\n'))
assert.doesNotMatch(a.draft70({sym:'Prueba',cause:'Pieza',hypothesis:'Cable',state:'Resuelta técnicamente'}),/Cable/)
assert.match(text70,/P-123/)
assert.doesNotMatch(text70,/confirmada|cerrada|resuelta/i)
async function save(rows,replace=false){
 const docs04=await a.prepare04(rows,replace)
 await a.syncPersonal03({state:a.st,docs04});await a.loadDocs()
 return a.rawDocs()
}
;(async()=>{
assert.throws(()=>a.validateState({...a.st,version:'0.4',catalogo:'1.1',fav:['TEST','TEST']}),/duplicada/)
const profile={revision:'A',docs04:[]},pending={revision:'B',previous03:'A',docs04:[]}
assert.equal(a.choose062(profile,null),profile)
assert.equal(a.choose062(profile,{...profile}),profile)
assert.equal(a.choose062(profile,pending),pending)
assert.throws(()=>a.choose062(profile,{...pending,previous03:'C'}))
assert.throws(()=>a.choose062(profile,{...profile,info:{}}))
assert.throws(()=>a.choose062(null,profile))
let file=new Blob(['%PDF-1.6\n','z'.repeat(1400000)]),hash=await a.fingerprint(file)
let doc={file,hash,series:hash,revision:1,eq:['TEST','TEST2'],status:'test',type:'test',scope:'',title:'Prueba «ñ» Ó \n',ref:''}
const custom='LOC-'+'f'.repeat(12)
Object.assign(a,{fields80:['kind','marca','modelo','familia','tipo','grupo'],norm:s=>s,types:['Equipo'],areas:['Laboratorio']})
const entry={id:custom,kind:'Analizador',marca:'Prueba',modelo:'X1',familia:'Análisis',tipo:'Equipo',grupo:'Laboratorio'}
assert.throws(()=>a.catalogMap80([entry,entry]))
assert.throws(()=>a.catalogMap80([{...entry,id:'BAD'}]))
assert.match(a.draft70({sym:'Prueba',action:'Se cambia la batería.',parts:'BAT-001',state:'Abierta'}),/batería \(ref. BAT-001\)/)
await save([])
await a.backup();assert(saved,result)
let [row]=await save([doc]);assert(!row.file);assert.equal(row.size,file.size)
assert.equal(sql.prepare('select count(*) n from documento_equipo').get().n,2)
assert.equal(await (await a.read04(row)).text(),await file.text())
await save([doc]);assert.equal(files.size,1)
let other=new Blob(['%PDF-1.5\nsegunda revisión'])
let rev={...doc,revision:2,hash:await a.fingerprint(other),file:other}
let both=await save([rev]);assert.equal(both.length,2)
await assert.rejects(save([{...both[1],revision:1}]))
const old70={id:'INC-2026-0001',eq:'TEST',date:'1/1/2026',sym:'Test',fw:'',tests:'',checks:'Texto anterior',state:'Abierta'}
a.st.cases=[old70,{...old70,id:'INC-2026-0002',case70:true,legacyChecks:'',manualHash:row.hash,manualLabel:'Manual',pdfPage:'12',action:'Revisión',cause:'',hypothesis:'Cable',parts:'P-123',errorCode:'T-1'}]
assert.throws(()=>a.validateState({...a.st,version:'0.4',catalogo:'1.1',cases:[{...a.st.cases[1],pdfPage:'-1'}]}))
a.st.catalog80=[entry];a.st.notes[custom]='Nota local'
const trash=await save(both.map(d=>({...d,deletedAt:123})));assert.equal(trash[1].deletedAt,123)
await a.backup();assert(result.includes('Abrir carpeta'),result)
const original=new Blob(all),before=JSON.stringify(a.rawDocs())
const localCopy=await a.unpack(original)
localCopy.docs[0].eq=[custom]
const restored=await a.verifiedRows(localCopy.docs,false,a.catalogMap80(localCopy.state.catalog80))
assert.equal(restored[0].eq[0],custom)
await assert.rejects(a.verifiedRows(localCopy.docs,false))
const report=await a.inspect041(original)
assert.equal(report.trash,2);assert.equal(report.pdfs,2);assert.equal(report.notes,2);assert.equal(report.changes,1)
assert.equal(report.version,'0.13.0')
await assert.rejects(a.inspect041(original.slice(0,-1)))
const altered=new Uint8Array(await original.arrayBuffer());altered[altered.length-1]^=1
await assert.rejects(a.inspect041(new Blob([altered])))
assert.equal(JSON.stringify(a.rawDocs()),before)
let parsed=await a.unpack(new Blob(all)),checked=await a.verifiedRows(parsed.docs,false)
assert.equal(parsed.state.catalog80[0].id,custom);assert.equal(parsed.state.cases[0].checks,'Texto anterior')
assert.equal(parsed.state.cases[1].manualHash,row.hash)
assert.equal(parsed.state.cases[1].pdfPage,'12')
assert.equal(parsed.state.cases[1].parts,'P-123')
assert.equal(a.validateState({...parsed.state,version:'0.4',catalogo:'1.1'}).docStars.length,1);assert.equal(checked.length,2);assert.equal(checked[0].deletedAt,123)
await save(both);assert(!a.rawDocs()[1].deletedAt)
mode='io';saved=false;await a.backup();assert(!saved);mode='ok'
files.get(hash)[100]++;await assert.rejects(a.read04(row));await a.backup();assert(!saved);files.get(hash)[100]--
assert.throws(()=>commit(JSON.stringify([...both,both[0]])))
assert.equal(sql.prepare('select count(*) n from documentos').get().n,2)
await save([],true);assert.equal(sql.prepare('select count(*) n from purga_pdf').get().n,2)
await save(checked,true);assert.equal(sql.prepare('select count(*) n from purga_pdf').get().n,0)
assert.equal(sql.prepare('pragma integrity_check').get().integrity_check,'ok')
const [first,second]=both
const retiring=a.transition05(both,first.hash,'trash',false)
assert(retiring[0].deletedAt&&!retiring[1].deletedAt)
assert.throws(()=>a.transition05(retiring,first.hash,'purge',true))
await save(retiring,true);await a.backup();assert.equal((await a.inspect041(new Blob(all))).trash,1)
const rest=a.transition05(retiring,first.hash,'purge',false)
assert.equal(rest.length,1);assert.equal(rest[0].series,second.hash);assert.equal(rest[0].revision,2)
assert.deepEqual(rest[0].eq,second.eq)
await save(rest,true);await a.backup();assert.equal((await a.inspect041(new Blob(all))).pdfs,1)
const gone=a.transition05(a.transition05(both,second.hash,'trash',false),second.hash,'purge',false)
assert.equal(a.next05(gone,first.hash),3)
const life=x=>({...x,meta:{life:'Vigente',serial:'A',firmware:'F'}})
a.confirm=()=>false;assert.equal(a.changes05([life(first)],life(second)),null)
a.confirm=()=>true;const changed=a.changes05([life(first)],life(second))
assert.equal(changed[1].meta.life,'Histórica')
assert.throws(()=>a.check04(both.map(life)))
const removed=a.transition05(changed,second.hash,'trash',true)
assert(removed.every(x=>x.deletedAt))
assert.equal(a.transition05(removed,second.hash,'restore',true)[0].meta.life,'Por determinar')
assert.equal(a.transition05(removed,second.hash,'purge',true).length,0)
console.log('PASS: SQLite profile selection, migration, links, roundtrip, dedup, revisions, trash, backup, rollback, corruption, purge queue, restore, integrity')
})()

require('./prueba-local.cjs')

require('./prueba-comunidad.cjs')

require('./prueba-drive.cjs')

require('./prueba-sync.cjs')

require('./prueba-a08.cjs')
