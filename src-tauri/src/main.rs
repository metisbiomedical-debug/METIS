#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]
mod documentos;
mod copias;
mod drive;
mod personal;
use rusqlite::{Connection, OpenFlags};
use std::path::PathBuf;

type Snapshot = (String, Vec<String>);

fn read_catalog() -> Result<Snapshot, Box<dyn std::error::Error>> {
    let dir = std::env::var_os("LOCALAPPDATA").ok_or("Falta LOCALAPPDATA")?;
    let path = PathBuf::from(dir).join("METIS-Biomedical").join("Desktop").join("catalogo-v1.sqlite");
    let db = Connection::open_with_flags(path, OpenFlags::SQLITE_OPEN_READ_ONLY)?;
    db.execute_batch("PRAGMA trusted_schema=OFF; BEGIN;")?;
    let version: i64 = db.query_row("PRAGMA user_version", [], |row| row.get(0))?;
    if version != 1 { return Err("Esquema de inventario incompatible".into()); }
    let settings: String = db.query_row("SELECT json FROM ajustes WHERE id=1", [], |row| row.get(0))?;
    let mut statement = db.prepare("SELECT ficha FROM equipo ORDER BY posicion")?;
    let rows = statement.query_map([], |row| row.get::<_, String>(0))?
        .collect::<Result<Vec<_>, _>>()?;
    if rows.is_empty() { return Err("Catálogo incompleto".into()); }
    Ok((settings, rows))
}

#[tauri::command]
fn catalogo_local() -> Result<Snapshot, String> {
    read_catalog().map_err(|e| e.to_string())
}

#[tauri::command]
fn abrir_guia_p2(modelo: String) -> Result<(), String> {
    let url = match modelo.as_str() {
        "n19" => "https://www.mindray.com/content/dam/xpace/en/site/mdr-sscp/patient-monitor/n-series-safety-and-performance-information.pdf#page=510",
        "t8" => "https://www.mindray.com/content/dam/xpace/en_gb/resources/downloads/education/education-t-series/BeneView-T5-T8-T9-Operators-Manual.pdf#page=509",
        _ => return Err("Manual desconocido".into()),
    };
    webbrowser::open(url).map_err(|_| "No se pudo abrir el navegador".to_string())
}

fn main() {
    tauri::Builder::default()
        .manage(documentos::Carga::default())
        .manage(copias::Proceso::default())
        .invoke_handler(tauri::generate_handler![abrir_guia_p2, drive::drive110, catalogo_local, personal::recuperar_perfil, personal::perfil_sql, documentos::iniciar_pdf, documentos::bloque_pdf, documentos::fin_pdf, documentos::cancelar_pdf, documentos::leer_pdf, documentos::revisar_pdf, copias::iniciar_copia, copias::bloque_copia, copias::finalizar_copia, copias::cancelar_copia, copias::abrir_copias, copias::listar_copias, copias::leer_copia_local, personal::historial_local, personal::leer_conflicto, personal::descartar_conflicto])
        .run(tauri::generate_context!())
        .expect("Error al iniciar METIS Desktop");
}
