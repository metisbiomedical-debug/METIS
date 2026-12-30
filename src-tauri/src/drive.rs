use base64::{engine::general_purpose::URL_SAFE_NO_PAD as B64, Engine};
use reqwest::{
    blocking::{Client, Response},
    Url,
};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::{
    io::{BufRead, BufReader, Read, Write},
    net::TcpListener,
    path::Path,
    sync::Mutex,
    time::{Duration, Instant},
};
type R<T> = Result<T, String>;
const SCOPE: &str = "https://www.googleapis.com/auth/drive.file";
const FILES: &str = "https://www.googleapis.com/drive/v3/files";
const MAX: u64 = 128 * 1024 * 1024;
const NETWORK: &str =
    "Sin respuesta de Google. Comprueba la red y actualiza la lista antes de repetir.";
struct Login {
    token: String,
    until: Instant,
    email: String,
}
static SESSION: Mutex<Option<Login>> = Mutex::new(None);
fn random() -> String {
    B64.encode(rand::random::<[u8; 32]>())
}
fn checked(r: reqwest::Result<Response>) -> R<Response> {
    let r = r.map_err(|_| NETWORK)?;
    match r.status().as_u16() {
        200..=299 => Ok(r),
        401 => Err("Sesión caducada. Desconecta y vuelve a entrar.".into()),
        403 => Err("Acceso denegado. Revisa permisos de Drive, API y cuota.".into()),
        n => Err(format!(
            "Google respondió con HTTP {n}. Revisa la lista antes de repetir."
        )),
    }
}
fn read_json(r: reqwest::Result<Response>) -> R<Value> {
    checked(r)?
        .json()
        .map_err(|_| "Respuesta inválida de Google".into())
}
fn field<'a>(v: &'a Value, k: &str) -> R<&'a str> {
    v[k].as_str()
        .filter(|s| !s.is_empty())
        .ok_or_else(|| format!("Falta el campo {k}"))
}
fn auth(c: &Client) -> R<Login> {
    let path = std::env::var_os("LOCALAPPDATA").ok_or("Perfil Windows no disponible")?;
    let raw =
        std::fs::read(Path::new(&path).join("METIS-Biomedical/Credenciales/google-desktop.json"))
            .map_err(|_| "Falta google-desktop.json en Credenciales")?;
    let config: Value = serde_json::from_slice(&raw).map_err(|_| "JSON de escritorio no válido")?;
    let cred = &config["installed"];
    if cred["project_id"] != "metis-biomedical" {
        return Err("Revisa el proyecto OAuth".into());
    }
    let id = field(cred, "client_id")?;
    let secret = field(cred, "client_secret")?;
    let listener =
        TcpListener::bind("127.0.0.1:0").map_err(|_| "No se pudo abrir la conexión local")?;
    listener.set_nonblocking(true).map_err(|_| NETWORK)?;
    let redirect = format!("http://{}/", listener.local_addr().map_err(|_| NETWORK)?);
    let state = random();
    let verifier = random();
    let challenge = B64.encode(Sha256::digest(verifier.as_bytes()));
    let link = Url::parse_with_params(
        "https://accounts.google.com/o/oauth2/v2/auth",
        &[
            ("client_id", id),
            ("redirect_uri", &redirect),
            ("response_type", "code"),
            ("scope", SCOPE),
            ("state", &state),
            ("code_challenge", &challenge),
            ("code_challenge_method", "S256"),
            ("prompt", "select_account"),
            ("access_type", "online"),
        ],
    )
    .map_err(|_| NETWORK)?;
    webbrowser::open(link.as_str()).map_err(|_| "No se pudo abrir el navegador")?;
    let start = Instant::now();
    let code = loop {
        if start.elapsed() > Duration::from_secs(120) {
            return Err("Tiempo de autorización agotado".into());
        }
        let mut stream = match listener.accept() {
            Ok((s, _)) => s,
            Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => {
                std::thread::sleep(Duration::from_millis(75));
                continue;
            }
            Err(_) => return Err(NETWORK.into()),
        };
        stream.set_nonblocking(false).map_err(|_| NETWORK)?;
        stream
            .set_read_timeout(Some(Duration::from_secs(2)))
            .map_err(|_| NETWORK)?;
        let mut line = String::new();
        if BufReader::new((&stream).take(8192))
            .read_line(&mut line)
            .is_err()
        {
            continue;
        }
        let Some(target) = line
            .strip_prefix("GET ")
            .and_then(|s| s.split_once(' '))
            .map(|t| t.0)
            .filter(|x| x.starts_with("/?"))
        else {
            continue;
        };
        let Ok(url) = Url::parse(&format!("http://localhost{target}")) else {
            continue;
        };
        let params = url
            .query_pairs()
            .into_owned()
            .collect::<std::collections::HashMap<_, _>>();
        if params.get("state") != Some(&state) {
            continue;
        }
        let _=stream.write_all(b"HTTP/1.1 200 OK\r\nCache-Control: no-store\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nPuedes cerrar esta ventana y volver a METIS para ver el resultado.");
        break params.get("code").cloned().ok_or("Acceso cancelado")?;
    };
    drop(listener);
    let v = read_json(
        c.post("https://oauth2.googleapis.com/token")
            .form(&[
                ("client_id", id),
                ("client_secret", secret),
                ("code", &code),
                ("code_verifier", &verifier),
                ("redirect_uri", &redirect),
                ("grant_type", "authorization_code"),
            ])
            .send(),
    )?;
    let token = field(&v, "access_token")?.to_owned();
    let until = Instant::now()
        + Duration::from_secs(
            v["expires_in"]
                .as_u64()
                .unwrap_or(3600)
                .min(3600)
                .saturating_sub(30),
        );
    let info = read_json(
        c.get("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)")
            .bearer_auth(&token)
            .send(),
    )?;
    Ok(Login {
        token,
        until,
        email: field(&info["user"], "emailAddress")?.to_owned(),
    })
}
fn valid(v: &Value) -> bool {
    v["appProperties"]["metis"] == "backup1"
        && v["ownedByMe"] == true
        && v["trashed"] == false
        && v["name"].as_str().is_some_and(|s| s.ends_with(".metis"))
        && v["sha256Checksum"].as_str().is_some_and(|h| h.len() == 64)
}
const FIELDS: &str = "id,name,size,createdTime,sha256Checksum,appProperties,ownedByMe,trashed";
fn list(c: &Client, t: &str) -> R<Value> {
    let mut files = vec![];
    let mut page = String::new();
    loop {
        let v=read_json(c.get(FILES).bearer_auth(t).query(&[("q","trashed=false and 'me' in owners and appProperties has { key='metis' and value='backup1' }"),("fields",&format!("nextPageToken,files({FIELDS})")),("orderBy","createdTime desc"),("pageSize","100"),("pageToken",&page)]).send())?;
        files.extend(
            v["files"]
                .as_array()
                .ok_or(NETWORK)?
                .iter()
                .filter(|v| valid(v))
                .cloned(),
        );
        let Some(next) = v["nextPageToken"].as_str().filter(|x| !x.is_empty()) else {
            break;
        };
        page = next.into()
    }
    Ok(Value::Array(files))
}
fn digest(data: &[u8]) -> String {
    format!("{:x}", Sha256::digest(data))
}
fn send_file(c: &Client, t: &str, path: &Path, name: &str, hash: &str) -> R<Value> {
    let mut data = Vec::new();
    std::fs::File::open(path)
        .map_err(|_| "Copia no encontrada")?
        .take(MAX + 1)
        .read_to_end(&mut data)
        .map_err(|_| "Error de lectura")?;
    if data.len() as u64 > MAX || digest(&data) != hash {
        return Err("La copia cambió o excede 128 MiB".into());
    }
    let res=checked(c.post("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,sha256Checksum").bearer_auth(t)
 .header("X-Upload-Content-Type","application/octet-stream").header("X-Upload-Content-Length",data.len().to_string())
 .json(&json!({"name":name,"appProperties":{"metis":"backup1"}})).send())?;
    let dest = Url::parse(
        res.headers()
            .get("location")
            .and_then(|v| v.to_str().ok())
            .ok_or(NETWORK)?,
    )
    .map_err(|_| NETWORK)?;
    if dest.scheme() != "https"
        || dest.host_str() != Some("www.googleapis.com")
        || dest.port().is_some()
        || !dest.path().starts_with("/upload/drive/")
    {
        return Err("Destino no permitido".into());
    }
    let v = read_json(
        c.put(dest)
            .bearer_auth(t)
            .header("Content-Type", "application/octet-stream")
            .body(data)
            .send(),
    )?;
    if v["sha256Checksum"] != hash {
        return Err("Subida sin verificar. Revisa Drive antes de repetir.".into());
    }
    Ok(json!(true))
}
// Download only the manifest or requested PDF bytes from a private backup.
fn fragment(c: &Client, token: &str, key: &str, expected: &str) -> R<Value> {
    let bad = "Solicitud parcial no válida";
    let mut args = key.split(':');
    let id = args.next().ok_or(bad)?;
    let start = args.next().ok_or(bad)?.parse::<u64>().map_err(|_| bad)?;
    let end = args.next().ok_or(bad)?.parse::<u64>().map_err(|_| bad)?;
    if args.next().is_some() || id.is_empty() || !id.bytes().all(|b| b.is_ascii_alphanumeric() || matches!(b,b'-'|b'_'))
        || end <= start || end > MAX || end-start > 4*1024*1024 { return Err(bad.into()); }
    let url = format!("{FILES}/{id}");
    let m = read_json(c.get(&url).bearer_auth(token).query(&[("fields",FIELDS)]).send())?;
    let size = field(&m,"size")?.parse::<u64>().map_err(|_| bad)?;
    if !valid(&m) || size > MAX || end > size || m["sha256Checksum"] != expected {
        return Err("La copia ha cambiado. Actualiza la lista.".into());
    }
    let last = end-1;
    let response = checked(c.get(url).bearer_auth(token).query(&[("alt","media")])
        .header("Range",format!("bytes={start}-{last}")).header("Accept-Encoding","identity").send())?;
    let range = format!("bytes {start}-{last}/{size}");
    if response.status().as_u16()!=206 || response.headers().get("content-range").and_then(|v|v.to_str().ok())!=Some(range.as_str()) {
        return Err("Drive no confirmó la lectura parcial. Descarga la copia completa y compara el archivo local.".into());
    }
    let mut data = Vec::new();
    response.take(end-start+1).read_to_end(&mut data).map_err(|_|NETWORK)?;
    if data.len() as u64 != end-start { return Err(NETWORK.into()); }
    Ok(json!(B64.encode(data)))
}

fn download(c: &Client, t: &str, dir: &Path, id: &str, hash: &str) -> R<Value> {
    if id.is_empty()
        || !id
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
    {
        return Err("ID inválido".into());
    }
    let url = format!("{FILES}/{id}");
    let meta = read_json(
        c.get(&url)
            .bearer_auth(t)
            .query(&[("fields", FIELDS)])
            .send(),
    )?;
    let size = field(&meta, "size")?.parse::<u64>().map_err(|_| NETWORK)?;
    if !valid(&meta) || size > MAX || meta["sha256Checksum"] != hash {
        return Err("Copia modificada o no compatible".into());
    }
    let mut data = Vec::new();
    checked(c.get(url).bearer_auth(t).query(&[("alt", "media")]).send())?
        .take(MAX + 1)
        .read_to_end(&mut data)
        .map_err(|_| NETWORK)?;
    if data.len() as u64 != size || digest(&data) != hash {
        return Err("Descarga incompleta o alterada".into());
    }
    let name = format!("METIS_Drive_{}.metis", &random()[..16]);
    let err = "No se pudo guardar en METIS-Copias";
    let mut tmp = tempfile::NamedTempFile::new_in(dir).map_err(|_| err)?;
    tmp.write_all(&data).map_err(|_| err)?;
    tmp.as_file().sync_all().map_err(|_| err)?;
    tmp.persist_noclobber(dir.join(&name)).map_err(|_| err)?;
    Ok(json!(name))
}
fn run(dir: &Path, action: &str, key: &str, hash: &str) -> R<Value> {
    let mut guard = SESSION
        .try_lock()
        .map_err(|_| "Hay otra operación de Drive en curso")?;
    if action == "disconnect" || guard.as_ref().is_some_and(|s| Instant::now() >= s.until) {
        *guard = None
    }
    if matches!(action, "status" | "disconnect") {
        return Ok(json!(guard.as_ref().map(|s| &s.email)));
    }
    let c = Client::builder()
        .https_only(true)
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(180))
        .build()
        .map_err(|_| NETWORK)?;
    if action == "login" {
        let next = auth(&c)?;
        let email = json!(next.email);
        *guard = Some(next);
        return Ok(email);
    }
    let s = guard.as_ref().ok_or("Vuelve a conectar Google Drive")?;
    match action {
        "list" => list(&c, &s.token),
        "upload" => {
            let path = crate::copias::archivo_local(dir, key)?;
            send_file(&c, &s.token, &path, key, hash)
        }
        "fragment" => fragment(&c,&s.token,key,hash),
        "download" => download(&c, &s.token, dir, key, hash),
        _ => Err("Operación desconocida".into()),
    }
}
#[tauri::command]
pub async fn drive110(
    app: tauri::AppHandle,
    action: String,
    key: String,
    hash: String,
) -> R<Value> {
    tauri::async_runtime::spawn_blocking(move || {
        let dir = crate::copias::carpeta(&app)?
            .canonicalize()
            .map_err(|_| "No se pudo abrir METIS-Copias")?;
        run(&dir, &action, &key, &hash)
    })
    .await
    .map_err(|_| "Operación interrumpida")?
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn restricted_files() {
        let mut v = json!({"name":"backup.metis","ownedByMe":true,"trashed":false,"appProperties":{"metis":"backup1"},"sha256Checksum":digest(b"abc")});
        assert!(valid(&v));
        v["trashed"] = json!(true);
        assert!(!valid(&v));
        v["trashed"] = json!(false);
        v["ownedByMe"] = json!(false);
        assert!(!valid(&v));
        v["ownedByMe"] = json!(true);
        v["appProperties"] = Value::Null;
        assert!(!valid(&v));
    }
    #[test]
    fn unchanged_before_upload() {
        assert!(fragment(&Client::new(),"","../bad:0:1","").is_err());
        assert!(fragment(&Client::new(),"","file:0:4194305","").is_err());
        let sample = tempfile::NamedTempFile::new().unwrap();
        assert!(send_file(&Client::new(), "", sample.path(), "test.metis", "mismatch").is_err());
        assert!(download(&Client::new(), "", Path::new("."), "../bad", "").is_err());
        assert!(run(Path::new("."), "status", "", "").unwrap().is_null())
    }
}
