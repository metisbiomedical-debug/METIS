// SQLite local. Los PDF permanecen en la transacción original de IndexedDB.
use rusqlite::{params, Connection, OptionalExtension, TransactionBehavior};
use std::path::PathBuf;
type ResultSql<T> = Result<T, Box<dyn std::error::Error>>;

#[tauri::command]
pub fn perfil_sql(revision:String, anterior:String, datos:String) -> Result<String,String> {
    guardar(&revision,&anterior,&datos).map_err(|e|e.to_string())
}

fn guardar(rev:&str, prev:&str, data:&str) -> ResultSql<String> {
    if rev.is_empty() {return Err("Revisión vacía".into());}
    let dir = PathBuf::from(std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?)
        .join("METIS-Biomedical").join("Desktop");
    let mut db=Connection::open(dir.join("personal-v1.sqlite"))?;
    db.busy_timeout(std::time::Duration::from_secs(5))?;
    db.execute_batch("PRAGMA synchronous=FULL; PRAGMA trusted_schema=OFF;")?;
    let tx=db.transaction_with_behavior(TransactionBehavior::Immediate)?;
    let v:i64=tx.query_row("PRAGMA user_version",[],|r|r.get(0))?;
    if v==0 {tx.execute_batch(include_str!("schema.sql"))?;}
    else if v!=1 {return Err("Esquema personal incompatible".into());}
    let current:Option<String>=tx.query_row("SELECT revision FROM control WHERE id=1",[],|r|r.get(0)).optional()?;
    if let Some(old)=current.as_deref(){
        if old!=rev && old!=prev {return Err("Revisiones distintas. No se sobrescribió SQLite.".into());}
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
    tx.commit()?;
    Ok(result)
}
