SELECT json_object('device',equipo,'start',inicio,
 'count',(SELECT count(*) FROM cambios90),
 'entries',json((SELECT json_group_array(json_object('number',secuencia,'time',fecha,'kind',clase,'key',clave,'op',accion)) FROM (SELECT * FROM cambios90 ORDER BY secuencia DESC LIMIT 50))),
 'drafts',json((SELECT json_group_array(json_object('id',propuesta,'time',fecha,'size',json_array_length(detalle))) FROM (SELECT * FROM conflictos90 ORDER BY id DESC))))
FROM instalacion90 WHERE id=1
