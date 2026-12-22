import {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'
import {readFileSync,mkdirSync,existsSync,unlinkSync,linkSync} from 'node:fs'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'
import {homedir} from 'node:os'
const path=resolve(process.argv[2]||join(homedir(),'METIS-Development','METIS-Desktop','ui','index.html'))
const html=readFileSync(path,'utf8').replaceAll('\r\n','\n')
assert.equal(createHash('sha256').update(html).digest('hex'),'7a6ee6de3999ba5132ecbb89868974a3b5ea9e4812b67f2109f18bff907989a9','Se requiere el index.html original de Desktop 0.1.0. No se ha modificado el catálogo.')
function part(start,end){
 const pos=html.indexOf(start)+start.length,stop=html.indexOf(end,pos)
 assert(pos>=start.length&&stop>pos)
 return html.slice(pos,stop)
}
const data=JSON.parse(part('const data=',',icons={'))
const office=JSON.parse(part('const office=',',exclusions='))
const exclusions={...JSON.parse(part('exclusions={...',',...office}')),...office}
const sets=JSON.parse(part('const sets=','\n'))
const rank=JSON.parse(part(',rank=','\n').replaceAll("'",'"'))
const retired=JSON.parse(part('retired=new Set(',')\n'))
const sources=JSON.parse(part('const sources76=','\n'))
const manuals=JSON.parse(part('const manuals76=','.map((').replaceAll("'",'"').replace(/,\s*\]$/,']'))
const efficia=JSON.parse(part('const efficia77=new Map(',')\n').replaceAll("'",'"'))
const special=part("x.id==='","'?'<p>Simulación").split("'")[0]
const official=data.filter(x=>x.paginaTE7).map(x=>[part(".map(x=>['","',x.id,x.paginaTE7]"),x.id,x.paginaTE7]).concat(JSON.parse(part('x.paginaTE7]).concat(',')\n').replaceAll("'",'"')))
const variants=Object.fromEntries([...part('esc(k===',':db.get(k).modelo').matchAll(/'([^']+)'\?'([^']+)'/g)].map(m=>m.slice(1)))
const modelNames={[part("const baseName=x=>rootOf(x.id)==='","'?")]:part("const baseName=x=>rootOf(x.id)===" ,":(db.").split("?")[1].slice(1,-1)}
const meta={office,exclusions,sets,rank,retired,sources,manuals,efficia,special,official,variants,modelNames}
const ids=new Set(data.map(x=>x.id))
assert.equal(ids.size,5484);assert.equal(ids.size,data.length);assert.equal(Object.keys(variants).length,2)
assert.equal(manuals.length,3);assert.equal(sources.length,3)
for(const id of [special,...Object.keys(modelNames),...Object.keys(variants),...rank,...Object.values(sets).flat(),...manuals.map(r=>r[0]),...efficia.map(r=>r[1]),...official.flatMap(r=>r.slice(0,2))])assert(ids.has(id),'Enlace desconocido')
const dir=join(process.env.LOCALAPPDATA,'METIS-Biomedical','Desktop')
mkdirSync(dir,{recursive:true})
const file=join(dir,'catalogo-v1.sqlite')
function verify(db){
 assert.equal(db.prepare('pragma integrity_check').get().integrity_check,'ok')
 assert.equal(db.prepare('pragma user_version').get().user_version,1)
 const rows=db.prepare('SELECT id, ficha FROM equipo ORDER BY posicion').all()
 assert.equal(rows.length,data.length)
 rows.forEach((r,i)=>{assert(r.id===data[i].id&&r.ficha===JSON.stringify(data[i]),'El catálogo no coincide. Se conserva el existente.')})
 assert(db.prepare('SELECT json FROM ajustes WHERE id=1').get()?.json===JSON.stringify(meta),'Los vínculos han cambiado. Se conserva el catálogo existente.')
}
if(!existsSync(file)){
 const tmp=file+'.'+process.pid+'.tmp'
 assert(!existsSync(tmp))
 try{
 const db=new DatabaseSync(tmp)
 try{
 db.exec('BEGIN IMMEDIATE; PRAGMA user_version=1; CREATE TABLE equipo(id TEXT PRIMARY KEY, posicion INTEGER UNIQUE NOT NULL, marca TEXT, modelo TEXT, ficha TEXT NOT NULL); CREATE INDEX marca_modelo ON equipo(marca,modelo); CREATE TABLE ajustes(id INTEGER PRIMARY KEY,json TEXT NOT NULL)')
 const insert=db.prepare('INSERT INTO equipo VALUES(?,?,?,?,?)')
 data.forEach((x,i)=>insert.run(x.id,i,x.marcaVisible||x.marca,x.modelo,JSON.stringify(x)))
 db.prepare('INSERT INTO ajustes VALUES(1,?)').run(JSON.stringify(meta))
 db.exec('COMMIT')
 verify(db)
 }finally{db.close()}
 linkSync(tmp,file)
 }finally{if(existsSync(tmp))unlinkSync(tmp)}
}
const db=new DatabaseSync(file,{readOnly:true})
try{verify(db)}finally{db.close()}
console.log('SQLite OK | 5484 registros | identificadores y fichas verificados')
