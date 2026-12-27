// SQLite local. Metadatos y perfil se confirman juntos. Los archivos están fuera de la base.
use rusqlite::{params, Connection, OptionalExtension, TransactionBehavior};
use std::path::PathBuf;
type ResultSql<T> = Result<T, Box<dyn std::error::Error>>;

#[tauri::command]
pub fn perfil_sql(revision:String, anterior:String, datos:String, indice:Option<String>, perfil:String, cambios:String) -> Result<(String,String),String> {
    guardar(&revision,&anterior,&datos,indice.as_deref(),&perfil,&cambios).map_err(|e|e.to_string())
}

fn guardar(rev:&str, prev:&str, data:&str, indice:Option<&str>, perfil:&str, cambios:&str) -> ResultSql<(String,String)> {
    if rev.is_empty() {return Err("Revisión vacía".into());}
    let dir = PathBuf::from(std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?)
        .join("METIS-Biomedical").join("Desktop");
    let mut db=Connection::open(dir.join("personal-v1.sqlite"))?;
    db.busy_timeout(std::time::Duration::from_secs(5))?;
    db.execute_batch("PRAGMA foreign_keys=ON; PRAGMA synchronous=FULL; PRAGMA trusted_schema=OFF;")?;
    let tx=db.transaction_with_behavior(TransactionBehavior::Immediate)?;
    let v:i64=tx.query_row("PRAGMA user_version",[],|r|r.get(0))?;
    if v==0 {tx.execute_batch(include_str!("schema.sql"))?;}
    else if v!=1 {return Err("Esquema personal incompatible".into());}
    tx.execute_batch(include_str!("local.sql"))?;
    let current:Option<String>=tx.query_row("SELECT revision FROM control WHERE id=1",[],|r|r.get(0)).optional()?;
    if let Some(old)=current.as_deref(){
        if old!=rev && old!=prev {
            if cambios!="[]" {
                tx.execute("INSERT OR IGNORE INTO conflictos90(propuesta,anterior,vigente,detalle) VALUES(?1,?2,?3,?4)",params![rev,prev,old,cambios])?;
                tx.commit()?;
                return Err("Otra ventana guardó antes. Reinicia y abre Mis datos > Actividad local para recuperar el borrador. Los PDF nuevos no se adjuntan.".into());
            }
            return Err("Otra ventana guardó antes. Se conserva SQLite. Reinicia METIS.".into());
        }

    }
    tx.execute_batch(include_str!("docs.sql"))?;
    if let Some(idx)=indice {
        let leer="SELECT json_group_array(json(ficha)) FROM (SELECT ficha FROM documentos ORDER BY posicion)";
        let actual:String=tx.query_row(leer,[],|r|r.get(0))?;
        if actual!=idx {
            if current.as_deref()==Some(rev) {return Err("Índice documental diferente para la misma revisión".into());}
            tx.execute_batch("INSERT OR IGNORE INTO purga_pdf SELECT hash FROM documentos; DELETE FROM documento_equipo; DELETE FROM documentos;")?;
            tx.execute(include_str!("indexar.sql"),[idx])?;
            tx.execute_batch(include_str!("vincular.sql"))?;
            let copia:String=tx.query_row(leer,[],|r|r.get(0))?;
            if copia!=idx {return Err("El índice de PDF no coincide".into());}
        }
    } else {
        let n:i64=tx.query_row("SELECT COUNT(*) FROM documentos",[],|r|r.get(0))?;
        if n!=0 {return Err("Hay documentos en SQLite sin el perfil esperado. Se conserva la biblioteca.".into());}
    }
    let valid:i64=tx.query_row("SELECT json_type(?1,'$.cases')='array' AND json_type(?1,'$.fav')='array' AND json_type(?1,'$.notes')='object'",[data],|r|r.get(0))?;
    if valid!=1 {return Err("Perfil no válido".into());}
    if current.as_deref()!=Some(rev) {
        tx.execute_batch("DELETE FROM averias; DELETE FROM favoritos; DELETE FROM notas;")?;
        tx.execute("INSERT INTO averias SELECT json_extract(value,'$.id'),json_extract(value,'$.eq'),key,value FROM json_each(?1,'$.cases')",[data])?;
        tx.execute("INSERT INTO favoritos SELECT value,key FROM json_each(?1,'$.fav')",[data])?;
        tx.execute("INSERT INTO notas SELECT key,value FROM json_each(?1,'$.notes')",[data])?;
        tx.execute("INSERT OR REPLACE INTO control VALUES(1,?1)",params![rev])?;
    }
    let result:String=tx.query_row(include_str!("read.sql"),[],|r|r.get(0))?;
    if result!=data {return Err("La lectura de SQLite no coincide con el perfil. Operación cancelada.".into());}
    let leido:String=tx.query_row("SELECT json_group_array(json(ficha)) FROM (SELECT ficha FROM documentos ORDER BY posicion)",[],|r|r.get(0))?;
    if let Some(idx)=indice {
        let ok:i64=tx.query_row(
            "SELECT COALESCE(json_extract(?1,'$.revision')=?2 AND json_extract(?1,'$.docs04')=?3 AND json_type(?1,'$.state')='object' AND json_type(?1,'$.info')='object',0)",
            params![perfil,rev,idx],|row|row.get(0))?;
        if ok!=1 {return Err("El perfil guardado no coincide con el índice.".into());}
        tx.execute_batch("CREATE TABLE IF NOT EXISTS perfil_local(id INTEGER PRIMARY KEY CHECK(id=1), revision TEXT NOT NULL, contenido TEXT NOT NULL CHECK(json_valid(contenido)));")?;
        let old:Option<(String,String)>=tx.query_row("SELECT revision,contenido FROM perfil_local WHERE id=1",[],|r|Ok((r.get(0)?,r.get(1)?))).optional()?;
        if let Some((revision,contenido))=old {
            if revision==rev && contenido!=perfil {return Err("Dos perfiles distintos para la misma revisión. Se conservan los datos.".into());}
        }
        tx.execute("INSERT OR REPLACE INTO perfil_local VALUES(1,?1,?2)",params![rev,perfil])?;
    }
    if current.as_deref()!=Some(rev) && cambios!="[]" {
        tx.execute(include_str!("eventos.sql"),params![rev,prev,cambios])?;
    }
    tx.commit()?;
    // Solo se retiran ficheros que ya no están referenciados tras una sustitución o purga.
    let clean=db.transaction_with_behavior(TransactionBehavior::Immediate)?;
    let pendientes={
        let mut stmt=clean.prepare("SELECT hash FROM purga_pdf WHERE hash NOT IN (SELECT hash FROM documentos)")?;
        let items=stmt.query_map([],|r|r.get::<_,String>(0))?;
        items.collect::<Result<Vec<_>,_>>()?
    };
    for hash in pendientes {
        let path=crate::documentos::ruta(&hash)?;
        if let Err(e)=std::fs::remove_file(path){
            if e.kind()!=std::io::ErrorKind::NotFound {return Err("No se pudo retirar el PDF. Cierra el visor y reinicia.".into());}
        }
        clean.execute("DELETE FROM purga_pdf WHERE hash=?1",[&hash])?;
    }
    clean.commit()?;
    Ok((result,leido))
}

#[tauri::command]
pub fn recuperar_perfil() -> Result<Option<String>,String> {
    leer_respaldo().map_err(|e|e.to_string())
}

fn leer_respaldo() -> ResultSql<Option<String>> {
    let path=PathBuf::from(std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?)
        .join("METIS-Biomedical").join("Desktop").join("personal-v1.sqlite");
    if !path.try_exists()? {return Ok(None);}
    let db=Connection::open_with_flags(path,rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY)?;
    db.execute_batch("PRAGMA trusted_schema=OFF; BEGIN;")?;
    let version:i64=db.query_row("PRAGMA user_version",[],|row|row.get(0))?;
    if version!=1 {return Err("Base personal incompatible. Se conservan los datos.".into());}
    let rev:Option<String>=db.query_row("SELECT revision FROM control WHERE id=1",[],|r|r.get(0)).optional()?;
    let Some(rev)=rev else {return Err("Falta la revisión de la base personal.".into())};
    let has:bool=db.query_row("SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='perfil_local')",[],|r|r.get(0))?;
    if !has {return Err("Hay datos anteriores sin perfil completo. Conserva la base y la copia .metis.".into());}
    let raw:String=db.query_row("SELECT contenido FROM perfil_local WHERE id=1 AND revision=?1",[&rev],|r|r.get(0))?;
    Ok(Some(raw))
}

fn local90() -> ResultSql<Connection> {
    let dir=PathBuf::from(std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?)
        .join("METIS-Biomedical").join("Desktop");
    let db=Connection::open_with_flags(dir.join("personal-v1.sqlite"),rusqlite::OpenFlags::SQLITE_OPEN_READ_WRITE)?;
    db.busy_timeout(std::time::Duration::from_secs(5))?;
    db.execute_batch("PRAGMA trusted_schema=OFF;")?;
    Ok(db)
}

#[tauri::command]
pub fn historial_local() -> Result<String,String> {
    let db=local90().map_err(|e|e.to_string())?;
    db.query_row(include_str!("historial.sql"),[],|row|row.get::<_,String>(0)).map_err(|e|e.to_string())
}

#[tauri::command]
pub fn leer_conflicto(propuesta:String) -> Result<String,String> {
    let db=local90().map_err(|e|e.to_string())?;
    db.query_row("SELECT detalle FROM conflictos90 WHERE propuesta=?1",[propuesta],|row|row.get::<_,String>(0)).map_err(|e|e.to_string())
}

#[tauri::command]
pub fn descartar_conflicto(propuesta:String) -> Result<(),String> {
    let db=local90().map_err(|e|e.to_string())?;
    db.execute("DELETE FROM conflictos90 WHERE propuesta=?1",[propuesta]).map_err(|e|e.to_string())?;
    Ok(())
}
