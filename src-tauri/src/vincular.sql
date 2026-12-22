INSERT INTO documento_equipo(hash,equipo)
SELECT d.hash,e.value FROM documentos d,json_each(d.ficha,'$.eq') e;
DELETE FROM purga_pdf WHERE hash IN (SELECT hash FROM documentos);
