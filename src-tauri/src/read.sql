SELECT json_object(
 'cases',json((SELECT json_group_array(json(ficha)) FROM (SELECT ficha FROM averias ORDER BY posicion))),
 'fav',json((SELECT json_group_array(equipo) FROM (SELECT equipo FROM favoritos ORDER BY posicion))),
 'notes',json((SELECT json_group_object(equipo,texto) FROM (SELECT equipo,texto FROM notas ORDER BY rowid)))
)
