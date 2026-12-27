CREATE TABLE IF NOT EXISTS instalacion90(
 id INTEGER PRIMARY KEY CHECK(id=1), equipo TEXT NOT NULL UNIQUE,
 inicio TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO instalacion90(id,equipo) VALUES(1,lower(hex(randomblob(16))));
CREATE TABLE IF NOT EXISTS cambios90(
 secuencia INTEGER PRIMARY KEY AUTOINCREMENT, equipo TEXT NOT NULL,
 revision TEXT NOT NULL, anterior TEXT NOT NULL,
 fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 clase TEXT NOT NULL, clave TEXT NOT NULL,
 accion TEXT NOT NULL CHECK(accion IN ('alta','edición','baja','papelera','restauración')),
 UNIQUE(revision,clase,clave)
);
CREATE TABLE IF NOT EXISTS conflictos90(
 id INTEGER PRIMARY KEY, propuesta TEXT UNIQUE NOT NULL, anterior TEXT NOT NULL,
 vigente TEXT NOT NULL, fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 detalle TEXT NOT NULL CHECK(json_valid(detalle) AND json_type(detalle)='array')
);
