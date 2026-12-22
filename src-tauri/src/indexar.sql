INSERT INTO documentos(hash,serie,revision,bytes,titulo,estado,baja,posicion,ficha)
SELECT json_extract(value,'$.hash'),json_extract(value,'$.series'),json_extract(value,'$.revision'),
json_extract(value,'$.size'),json_extract(value,'$.title'),json_extract(value,'$.status'),
json_extract(value,'$.deletedAt'),key,value FROM json_each(?1)
