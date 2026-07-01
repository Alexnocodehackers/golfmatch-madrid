-- Seed de campos curados de la Comunidad de Madrid.
-- Idempotente: no duplica si ya existen (se comparan por nombre).
insert into public.courses (name, zone, holes)
select v.name, v.zone, v.holes
from (values
  ('Club de Campo Villa de Madrid',        'Madrid capital',              18),
  ('Real Club de la Puerta de Hierro',     'Madrid capital',              18),
  ('Centro Nacional de Golf',              'Madrid capital',              18),
  ('Golf Olívar de la Hinojosa',           'Madrid capital',              18),
  ('Club de Golf La Moraleja',             'Alcobendas',                  18),
  ('Real Club de Golf La Herrería',        'San Lorenzo de El Escorial',  18),
  ('RACE Golf',                            'San Sebastián de los Reyes',  18),
  ('Golf Santander',                       'Boadilla del Monte',          18),
  ('Retamares',                            'Valdeolmos-Alalpardo',        18),
  ('El Encín Golf',                        'Alcalá de Henares',           18),
  ('Nuevo Club de Golf de Madrid',         'Las Rozas',                   18),
  ('Golf Lomas-Bosque',                    'Villaviciosa de Odón',        18)
) as v(name, zone, holes)
where not exists (
  select 1 from public.courses c where c.name = v.name
);
