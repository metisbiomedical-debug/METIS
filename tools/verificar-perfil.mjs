import {DatabaseSync} from 'node:sqlite'
import {isDeepStrictEqual as same} from 'node:util'
import {join} from 'node:path'
const before=process.argv[2]==='previo'
const db=new DatabaseSync(join(process.env.LOCALAPPDATA,'METIS-Biomedical','Desktop','personal-v1.sqlite'),{readOnly:true})
function check(ok,label){if(!ok)throw Error('Revisión necesaria en '+label+'. No se han modificado los datos.')}
try{
 db.exec('PRAGMA trusted_schema=OFF; BEGIN')
 const rows=q=>db.prepare(q).all()
 check(rows('PRAGMA integrity_check')[0].integrity_check==='ok','integridad')
 check(!rows('PRAGMA foreign_key_check').length,'relaciones')
 const x=rows('SELECT revision,contenido FROM perfil_local WHERE id=1')[0]
 check(x?.revision&&x.revision===rows('SELECT revision FROM control WHERE id=1')[0]?.revision,'control')
 const p=JSON.parse(x.contenido),s=p.state,d=p.docs04
 check(x.revision===p.revision&&p.info?.id&&Array.isArray(d),'perfil')
 check(p.storageVersion===(before?undefined:2),'versión')
 const fichas=t=>rows('SELECT ficha FROM '+t+' ORDER BY posicion').map(r=>JSON.parse(r.ficha))
 check(same(s.cases,fichas('averias')),'averías')
 check(same(s.fav,rows('SELECT equipo FROM favoritos ORDER BY posicion').map(r=>r.equipo)),'favoritos')
 check(same(s.notes,Object.fromEntries(rows('SELECT equipo,texto FROM notas').map(r=>[r.equipo,r.texto]))),'notas')
 check(same(d,fichas('documentos')),'documentos')
 check(same(d.flatMap(x=>x.eq.map(e=>JSON.stringify([x.hash,e]))).sort(),rows('SELECT hash,equipo FROM documento_equipo').map(r=>JSON.stringify([r.hash,r.equipo])).sort()),'vínculos')
 console.log(before?'Perfil 0.6.1 verificado':'Perfil SQLite activo')
 console.log('Averías',s.cases.length,'Favoritos',s.fav.length,'Notas',Object.keys(s.notes).length,'PDF registrados',d.length)
 if(rows("SELECT 1 FROM sqlite_master WHERE type='table' AND name='instalacion90'").length){
  const [inst]=rows('SELECT length(equipo) AS n FROM instalacion90 WHERE id=1')
  check(inst?.n===32,'identificador')
  check(!rows('SELECT 1 FROM cambios90 WHERE equipo != (SELECT equipo FROM instalacion90 WHERE id=1) LIMIT 1').length,'registro de actividad')
  console.log('Actividad local | Cambios',rows('SELECT COUNT(*) AS n FROM cambios90')[0].n,'Borradores',rows('SELECT COUNT(*) AS n FROM conflictos90')[0].n)
 }
}finally{db.close()}
