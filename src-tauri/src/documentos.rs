use std::{fs::{self, File}, io::{Read, Seek, SeekFrom, Write}, path::PathBuf, sync::Mutex};
use tempfile::NamedTempFile;
use sha2::{Sha256, Digest};
use tauri::{State,ipc::{Request,InvokeBody,Response}};
const MAX: usize=1024*1024;
type Res<T>=Result<T,String>;
fn err(e:impl std::fmt::Display)->String{e.to_string()}

pub fn ruta(hash:&str)->Res<PathBuf>{
    if hash.len()!=64 || !hash.bytes().all(|c|c.is_ascii_digit()||(b'a'..=b'f').contains(&c)) {
        return Err("Identificador de PDF incorrecto".into());
    }
    let dir=PathBuf::from(std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?)
        .join("METIS-Biomedical").join("Desktop").join("Documentos");
    fs::create_dir_all(&dir).map_err(err)?;
    if fs::symlink_metadata(&dir).map_err(err)?.is_symlink(){return Err("Carpeta de PDF redirigida".into());}
    let path=dir.join(format!("{}.pdf",hash));
    if let Ok(meta)=fs::symlink_metadata(&path){
        if !meta.is_file(){return Err("Ruta de PDF no válida".into());}
    }
    Ok(path)
}

fn comprobar(file:&mut File,hash:&str,total:u64)->Res<()>{
    if total==0||file.metadata().map_err(err)?.len()!=total{return Err("Tamaño de PDF incorrecto".into());}
    file.rewind().map_err(err)?;
    let mut sha=Sha256::new();
    let mut buf=vec![0u8;MAX];
    let mut first=true;
    loop{
        let n=file.read(&mut buf).map_err(err)?;
        if n==0{break;}
        if first && !buf[..n.min(1024)].windows(5).any(|s|s==b"%PDF-"){
            return Err("Cabecera PDF no válida".into());
        }
        first=false;
        sha.update(&buf[..n]);
    }
    if format!("{:x}",sha.finalize())!=hash{return Err("El PDF no coincide con su huella".into());}
    Ok(())
}
#[tauri::command]
pub async fn revisar_pdf(hash:String,total:u64)->Result<(),String>{
    tauri::async_runtime::spawn_blocking(move||{
        let mut f=File::open(ruta(&hash)?).map_err(err)?;
        comprobar(&mut f,&hash,total)
    }).await.map_err(err)?
}
struct Entrada{archivo:NamedTempFile,hash:String,total:u64,n:u64}
#[derive(Default)]
pub struct Carga(Mutex<Option<Entrada>>);

#[tauri::command]
pub fn iniciar_pdf(hash:String,total:u64,carga:State<'_,Carga>)->Result<bool,String>{
    let p=ruta(&hash)?;
    if total==0{return Err("PDF vacío".into());}
    let mut c=carga.0.lock().map_err(err)?;
    if c.is_some(){return Err("Ya hay un PDF en curso".into());}
    if p.exists(){
        comprobar(&mut File::open(p).map_err(err)?,&hash,total)?;
        return Ok(false);
    }
    let archivo=NamedTempFile::new_in(p.parent().ok_or("Carpeta incorrecta")?).map_err(err)?;
    *c=Some(Entrada{archivo,hash,total,n:0});
    Ok(true)
}
#[tauri::command]
pub fn bloque_pdf(request:Request<'_>,carga:State<'_,Carga>)->Result<(),String>{
    let InvokeBody::Raw(b)=request.body() else{return Err("Bloque no binario".into())};
    let mut c=carga.0.lock().map_err(err)?;
    let v=c.as_mut().ok_or("Falta iniciar PDF")?;
    if b.is_empty()||b.len()>MAX||v.n+b.len() as u64>v.total{return Err("Bloque de PDF inválido".into());}
    v.archivo.write_all(b).map_err(err)?;
    v.n+=b.len() as u64;
    Ok(())
}
#[tauri::command]
pub fn cancelar_pdf(carga:State<'_,Carga>)->Result<(),String>{
    *carga.0.lock().map_err(err)?=None;
    Ok(())
}
#[tauri::command]
pub async fn fin_pdf(carga:State<'_,Carga>)->Result<(),String>{
    let mut v=carga.0.lock().map_err(err)?.take().ok_or("Falta iniciar PDF")?;
    tauri::async_runtime::spawn_blocking(move||->Res<()>{
        v.archivo.as_file().sync_all().map_err(err)?;
        comprobar(v.archivo.as_file_mut(),&v.hash,v.total)?;
        v.archivo.persist_noclobber(ruta(&v.hash)?).map_err(err)?;
        Ok(())
    }).await.map_err(err)?
}
#[tauri::command]
pub fn leer_pdf(hash:String,offset:u64,total:u64)->Result<Response,String>{
    let mut f=File::open(ruta(&hash)?).map_err(err)?;
    if offset>=total||f.metadata().map_err(err)?.len()!=total{return Err("PDF ausente o incompleto".into());}
    f.seek(SeekFrom::Start(offset)).map_err(err)?;
    let mut b=vec![0u8; (total-offset).min(MAX as u64) as usize];
    f.read_exact(&mut b).map_err(err)?;
    Ok(Response::new(b))
}
