import {DatabaseSync} from 'node:sqlite'
import {createHash,randomUUID} from 'node:crypto'
import {join,resolve} from 'node:path'
import {existsSync,mkdirSync,linkSync,unlinkSync,readFileSync,writeFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const base=join(process.env.LOCALAPPDATA,'METIS-Biomedical')
const dir=join(base,'Desktop'),live=join(dir,'catalogo-v1.sqlite')
const backup=join(base,'Respaldo','METIS-Catalogo-v1.1.json.gz')
const action=process.argv[2]||'verificar'
const file=process.argv[3]?resolve(process.argv[3]):backup
function validate(text){
 const sha=createHash('sha256').update(text).digest('hex')
 assert.equal(sha,'58a4594ae58f2cdc8a6165e9784d53962d50318ba3ebbe56ce486e2636049ffb','El catálogo no coincide con la edición admitida. Conserva los archivos.')
 const [meta,rows]=JSON.parse(text)
 const data=rows.map(x=>JSON.parse(x))
 assert(data.length&&new Set(data.map(x=>x.id)).size===data.length)
 return {meta,rows,data}
}
function snapshot(path){
 const db=new DatabaseSync(path,{readOnly:true})
 try{
 db.exec('PRAGMA trusted_schema=OFF; BEGIN')
 assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
 assert.equal(db.prepare('PRAGMA user_version').get().user_version,1)
 const meta=db.prepare('SELECT json FROM ajustes WHERE id=1').get().json
 const rows=db.prepare('SELECT id,ficha FROM equipo ORDER BY posicion').all()
 const text=JSON.stringify([meta,rows.map(r=>r.ficha)])
 const {data}=validate(text)
 assert(rows.every((r,i)=>r.id===data[i].id))
 return text
 }finally{db.close()}
}
function read(path){
 const text=gunzipSync(readFileSync(path),{maxOutputLength:64*1024*1024}).toString('utf8')
 validate(text)
 return text
}
function create(path,write){
 const tmp=path+'.'+randomUUID()+'.tmp'
 try{write(tmp);linkSync(tmp,path)}finally{if(existsSync(tmp))unlinkSync(tmp)}
}
if(action==='restaurar'){
 assert(!existsSync(live),'Ya existe un catálogo. No se sustituirá.')
 for(const ext of ['-wal','-shm','-journal'])assert(!existsSync(live+ext),'Hay archivos de sesión. Revisa antes de restaurar.')
 const text=read(file),{meta,rows,data}=validate(text)
 mkdirSync(dir,{recursive:true})
 create(live,tmp=>{
  const db=new DatabaseSync(tmp)
  try{
   db.exec('BEGIN IMMEDIATE; PRAGMA user_version=1; CREATE TABLE equipo(id TEXT PRIMARY KEY, posicion INTEGER UNIQUE NOT NULL, marca TEXT, modelo TEXT, ficha TEXT NOT NULL); CREATE INDEX marca_modelo ON equipo(marca,modelo); CREATE TABLE ajustes(id INTEGER PRIMARY KEY,json TEXT NOT NULL)')
   const insert=db.prepare('INSERT INTO equipo VALUES(?,?,?,?,?)')
   data.forEach((x,i)=>insert.run(x.id,i,x.marcaVisible||x.marca,x.modelo,rows[i]))
   db.prepare('INSERT INTO ajustes VALUES(1,?)').run(meta)
   db.exec('COMMIT')
  }finally{db.close()}
  assert.equal(snapshot(tmp),text)
 })
}else if(action==='respaldar'){
 const text=snapshot(live)
 if(!existsSync(file)){
  mkdirSync(join(base,'Respaldo'),{recursive:true})
  create(file,tmp=>{writeFileSync(tmp,gzipSync(text),{flag:'wx',mode:0o600});assert.equal(read(tmp),text)})
 }
 assert.equal(read(file),text)
 console.log('Respaldo verificado | '+file)
}else assert.equal(action,'verificar')
console.log('Catalogo verificado | '+validate(snapshot(live)).data.length+' registros')
