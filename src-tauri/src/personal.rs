// SQLite local. Metadatos y perfil se confirman juntos. Los archivos están fuera de la base.
use rusqlite::{params, Connection, OptionalExtension, TransactionBehavior};
use std::path::PathBuf;
type ResultSql<T> = Result<T, Box<dyn std::error::Error>>;

#[tauri::command]
pub fn perfil_sql(revision:String, anterior:String, datos:String, indice:Option<String>) -> Result<(String,String),String> {
    guardar(&revision,&anterior,&datos,indice.as_deref()).map_err(|e|e.to_string())
}

fn guardar(rev:&str, prev:&str, data:&str, indice:Option<&str>) -> ResultSql<(String,String)> {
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
    let current:Option<String>=tx.query_row("SELECT revision FROM control WHERE id=1",[],|r|r.get(0)).optional()?;
    if let Some(old)=current.as_deref(){
        if old!=rev && old!=prev {return Err("Revisiones distintas. No se sobrescribió SQLite.".into());}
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
