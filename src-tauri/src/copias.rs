use std::{io::{Read, Seek, Write}, path::PathBuf, sync::Mutex};
use sha2::{Digest, Sha256};
use tauri::{Manager, State, ipc::{InvokeBody, Request}};
use tempfile::NamedTempFile;

struct Trabajo {
    archivo: NamedTempFile,
    destino: PathBuf,
    total: u64,
    escritos: u64,
    suma: Sha256,
}

#[derive(Default)]
pub struct Proceso(Mutex<Option<Trabajo>>);

fn error(e: impl std::fmt::Display) -> String { e.to_string() }

fn carpeta(app: &tauri::AppHandle) -> Result<PathBuf,String> {
    let dir = app.path().download_dir().map_err(error)?.join("METIS-Copias");
    std::fs::create_dir_all(&dir).map_err(error)?;
    Ok(dir)
}

#[tauri::command]
pub fn iniciar_copia(app: tauri::AppHandle, proceso: State<'_,Proceso>, total:u64, fecha:String) -> Result<(),String> {
    if total < 84 || fecha.len()!=23 || !fecha.bytes().all(|c|c.is_ascii_digit()||matches!(c,b'-'|b'T')) {
        return Err("Fecha o tamaño incorrectos".into());
    }
    let mut slot=proceso.0.lock().map_err(error)?;
    if slot.is_some() {return Err("Ya hay una copia en curso".into());}
    let dir=carpeta(&app)?;
    let destino=dir.join(format!("METIS_Desktop_v{}_{}.metis",env!("CARGO_PKG_VERSION"),fecha.replace('T',"_")));
    let archivo=tempfile::Builder::new().prefix("METIS-").suffix(".parcial").tempfile_in(dir).map_err(error)?;
    *slot=Some(Trabajo{archivo,destino,total,escritos:0,suma:Sha256::new()});
    Ok(())
}

#[tauri::command]
pub fn bloque_copia(request:Request<'_>,proceso:State<'_,Proceso>) -> Result<(),String> {
    let InvokeBody::Raw(bytes)=request.body() else {return Err("Se esperaba un bloque binario".into())};
    let mut slot=proceso.0.lock().map_err(error)?;
    let job=slot.as_mut().ok_or("Copia no iniciada")?;
    if bytes.is_empty() || bytes.len()>1048576 || job.escritos+bytes.len() as u64>job.total ||
       (job.escritos==0 && !bytes.starts_with(b"METIS061")) {return Err("Bloque de copia no válido".into());}
    job.archivo.write_all(bytes).map_err(error)?;
    job.suma.update(bytes);
    job.escritos+=bytes.len() as u64;
    Ok(())
}

fn verificar(mut job:Trabajo) -> Result<(String,String,u64),String> {
    if job.total!=job.escritos {return Err("Copia incompleta".into());}
    job.archivo.as_file().sync_all().map_err(error)?;
    let file=job.archivo.as_file_mut();
    file.rewind().map_err(error)?;
    let mut leido=Sha256::new();
    let mut buf=vec![0u8;256*1024];
    loop {
        let n=file.read(&mut buf).map_err(error)?;
        if n==0 {break;}
        leido.update(&buf[..n]);
    }
    if leido.finalize()!=job.suma.finalize() {return Err("Los bytes releídos no coinciden".into());}
    let nombre=job.destino.file_name().ok_or("Nombre no disponible")?.to_string_lossy().into_owned();
    let dir=job.destino.parent().ok_or("Carpeta no disponible")?.display().to_string();
    job.archivo.persist_noclobber(&job.destino).map_err(error)?;
    if std::fs::metadata(&job.destino).map_err(error)?.len()!=job.total {return Err("Tamaño final incorrecto".into());}
    Ok((nombre,dir,job.total))
}

#[tauri::command]
pub async fn finalizar_copia(proceso:State<'_,Proceso>) -> Result<(String,String,u64),String> {
    let job=proceso.0.lock().map_err(error)?.take().ok_or("Copia no iniciada")?;
    tauri::async_runtime::spawn_blocking(move || verificar(job)).await.map_err(error)?
}

#[tauri::command]
pub fn cancelar_copia(proceso:State<'_,Proceso>) -> Result<(),String> {
    *proceso.0.lock().map_err(error)?=None;
    Ok(())
}

#[tauri::command]
pub fn abrir_copias(app:tauri::AppHandle) -> Result<(),String> {
    let dir=carpeta(&app)?;
    let windows=std::env::var_os("SystemRoot").ok_or("No se encontró Windows")?;
    std::process::Command::new(PathBuf::from(windows).join("explorer.exe")).arg(dir).spawn().map_err(error)?;
    Ok(())
}
