CREATE TABLE IF NOT EXISTS documentos(
 hash TEXT PRIMARY KEY NOT NULL CHECK(length(hash)=64 AND hash NOT GLOB '*[^0-9a-f]*'),
 serie TEXT NOT NULL, revision INTEGER NOT NULL CHECK(revision>0), bytes INTEGER NOT NULL CHECK(bytes>0),
 titulo TEXT NOT NULL, estado TEXT NOT NULL, baja INTEGER, posicion INTEGER UNIQUE NOT NULL,
 ficha TEXT NOT NULL CHECK(json_valid(ficha)), UNIQUE(serie,revision)
);
CREATE TABLE IF NOT EXISTS documento_equipo(
 hash TEXT NOT NULL REFERENCES documentos(hash) ON DELETE CASCADE,
 equipo TEXT NOT NULL, PRIMARY KEY(hash,equipo)
);
CREATE INDEX IF NOT EXISTS por_equipo ON documento_equipo(equipo);
CREATE TABLE IF NOT EXISTS purga_pdf(hash TEXT PRIMARY KEY NOT NULL);
