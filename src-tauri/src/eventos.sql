INSERT INTO cambios90(equipo,revision,anterior,clase,clave,accion)
SELECT i.equipo,?1,?2,json_extract(d.value,'$.kind'),json_extract(d.value,'$.key'),json_extract(d.value,'$.op')
FROM instalacion90 i, json_each(?3) d WHERE i.id=1;
