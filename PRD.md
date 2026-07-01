# PRD — GolfMatch Madrid

**Versión:** 1.1 (MVP / Prueba de concepto) — *adaptado a stack React + Supabase + Vercel*
**Stack objetivo:** React (Vite + TypeScript) · Supabase (Auth, Postgres, RLS, Realtime) · Vercel (despliegue)
**Ámbito:** Madrid (campos curados)
**Métrica de éxito única:** número de partidos *reservados* (completados al llenar sus plazas) a través de la aplicación.

> **Nota de versión (1.0 → 1.1).** Se elimina Lovable como constructor. El backend descrito en las
> secciones 7–11 (modelo de datos, RLS, RPC `join_match`, Realtime y regla de matchmaking) **no cambia**:
> era Supabase puro y sigue siéndolo. Los cambios se concentran en el frontend, el tooling y el despliegue
> (secciones 12–15). El resto del documento se conserva salvo retoques menores de redacción.

---

## 1. Resumen ejecutivo

GolfMatch Madrid es un "Playtomic para golf": una plataforma donde golfistas de Madrid publican partidos abiertos y se apuntan a los de otros jugadores de un nivel similar. El nivel se mide con el hándicap WHS —un número que todo golfista ya conoce y respeta—, así que no inventamos ninguna puntuación propia. La app **coordina jugadores, no reserva green fees**: el creador publica un partido concreto (campo, día, hora, plazas y rango de hándicap aceptado) y la logística del tee time se gestiona dentro de un chat de grupo que se crea automáticamente para cada partido.

El producto es deliberadamente pequeño. Todo lo que no sea publicar, descubrir, unirse y chatear queda fuera del MVP. El éxito no se mide por usuarios registrados ni por partidos publicados, sino por cuántos partidos llegan a completarse: ese es el único número que valida la prueba de concepto.

---

## 2. Objetivo y no-objetivos

El objetivo del MVP es demostrar que existe demanda real de matchmaking de golf en Madrid, medido por partidos que se completan. Para llegar ahí, el producto necesita exactamente cuatro capacidades: que un golfista publique un partido, que otros lo descubran filtrando por su nivel, que se unan sin fricción si encajan, y que el grupo cuadre la logística por chat.

Quedan explícitamente **fuera de alcance** en esta versión: pagos y cobros de cualquier tipo; integración con los sistemas de reserva de los campos; verificación del hándicap con la Federación; sistema de solicitudes y aprobación manual de jugadores; mensajería privada 1:1; valoraciones o reputación post-partido; notificaciones push; y app nativa (el MVP es una **web responsive React desplegada en Vercel**). Cada una de estas es candidata a v2, pero meterlas ahora solo añadiría complejidad sin tocar la métrica que importa.

---

## 3. Usuario objetivo

El usuario es un golfista aficionado en Madrid que tiene hándicap y dificultad recurrente para completar grupos de cuatro. Conoce su número, juega en uno o varios campos de la zona y quiere una forma rápida de encontrar gente de nivel parecido sin depender de su círculo cerrado de siempre. No es un principiante absoluto (no tendría hándicap) ni un profesional; es el jugador de club o de fin de semana que valora jugar con gente equilibrada en nivel.

---

## 4. Decisiones de producto (cerradas)

Estas son las decisiones que definen cómo se construye el producto y ya están confirmadas:

**Nivel = hándicap WHS autodeclarado.** Cada usuario declara su hándicap en el perfil. No se verifica con nadie en el PoC. Es el eje único del matchmaking.

**El creador publica un partido concreto, no disponibilidad genérica.** Define campo, fecha, hora, número total de plazas y rango de hándicap aceptado. La app no reserva el campo; la gestión del tee time la hace el grupo por el chat.

**Unión directa por rango, sin aprobación.** El creador fija un rango (p. ej. hándicap 10–20). Quien encaja en el rango y tiene plaza se une al instante. Quien está fuera de rango ve el partido pero no puede unirse. No hay solicitudes ni moderación manual.

**Chat de grupo automático por partido.** Se crea solo al publicar el partido. Lo ven y escriben únicamente los jugadores apuntados. Sin DMs.

**Acceso y monetización.** Login con email y con Google (Supabase Auth). Gratis, sin pagos. Los campos vienen de una lista curada de Madrid en un desplegable (no texto libre), para evitar duplicados y mantener los partidos ordenados por campo.

---

## 5. Flujos principales

**Registro y onboarding.** El usuario entra con email o Google. Tras autenticarse, completa un perfil mínimo: nombre, foto (opcional), hándicap y campo o zona habitual. Sin perfil completo no puede crear ni unirse a partidos, porque el hándicap es imprescindible para el matchmaking.

**Crear un partido.** El creador elige campo (desplegable curado), fecha y hora, número total de plazas (típicamente 4) y el rango de hándicap aceptado. Opcionalmente añade una nota. Al publicar, el creador queda automáticamente apuntado como primer jugador y se crea el chat del partido. El partido nace en estado *abierto*.

**Descubrir partidos.** En la pantalla principal el usuario ve la lista de partidos abiertos, ordenados por fecha más próxima. Puede filtrar por campo y por fecha, y la app marca con claridad si su hándicap encaja en cada partido ("tu hándicap (15) encaja" frente a "fuera de rango"). Los partidos completos o pasados no aparecen en la lista activa.

**Unirse a un partido.** Desde el detalle, si quedan plazas y el hándicap del usuario está dentro del rango, puede unirse con un toque. Al unirse entra automáticamente al chat. Si su hándicap está fuera de rango, ve toda la info del partido y los jugadores apuntados, pero el botón de unirse está deshabilitado con el motivo explicado. Un jugador puede salirse de un partido mientras siga abierto.

**Partido completo (= reservado).** Cuando las plazas se llenan, el partido pasa a estado *completo*. Deja de aparecer en la lista de descubrimiento y ya no admite nuevas uniones. **Este evento es la métrica de éxito**: cada transición a "completo" cuenta como un partido reservado a través de la app.

**Chat y coordinación.** Cada partido tiene un chat de grupo en tiempo real, visible solo para los apuntados. Ahí cuadran quién saca el tee time, a qué hora quedan, coche, etc. El chat sigue activo aunque el partido esté completo.

---

## 6. Pantallas

La aplicación tiene siete pantallas. **Autenticación** (login/registro con email y Google). **Onboarding de perfil** (nombre, foto, hándicap, campo habitual). **Home / lista de partidos** con filtros por campo y fecha e indicador de encaje de hándicap. **Detalle de partido** con campo, día, hora, plazas libres, rango de hándicap, lista de jugadores apuntados con su hándicap, y botón de unirse / estado. **Chat del partido** en tiempo real. **Crear partido** (formulario). **Mi perfil / mis partidos**, donde el usuario ve y edita su hándicap y consulta los partidos que ha creado o a los que se ha unido.

---

## 7. Modelo de datos (Supabase) — *sin cambios*

| Tabla | Campos clave | Notas |
|---|---|---|
| `profiles` | `id` (FK auth.users), `full_name`, `avatar_url`, `handicap` (numeric), `home_course_id` (FK courses), `created_at` | Una fila por usuario. `handicap` obligatorio para operar. |
| `courses` | `id`, `name`, `zone`, `holes`, `active` | Lista curada de campos de Madrid. Solo lectura para usuarios; se siembra por admin. |
| `matches` | `id`, `creator_id` (FK profiles), `course_id` (FK courses), `tee_datetime` (timestamptz), `total_slots` (int), `handicap_min` (numeric), `handicap_max` (numeric), `notes`, `status` (enum: `open`/`full`/`cancelled`), `filled_at` (timestamptz, null hasta completarse), `created_at` | Plazas libres = `total_slots` − nº de filas en `match_players`. |
| `match_players` | `match_id` (FK), `user_id` (FK profiles), `joined_at` | Tabla de unión. El creador se inserta automáticamente al crear el partido. PK compuesta (`match_id`,`user_id`). |
| `messages` | `id`, `match_id` (FK), `user_id` (FK profiles), `body`, `created_at` | Chat de grupo por partido. |

**Lógica de estado.** Un partido es `open` mientras `nº jugadores < total_slots`. Cuando se alcanza `total_slots` pasa a `full`. La forma más robusta de gestionar esto en Supabase es con una función Postgres `join_match(match_id)` invocada por RPC, que dentro de una transacción: comprueba que el partido está `open`, que hay plaza, y que el hándicap del usuario está dentro de `[handicap_min, handicap_max]`; inserta en `match_players`; y si con esa inserción se llena, actualiza `status` a `full` y sella `filled_at`. Validar esto en el servidor (no solo en la UI) evita condiciones de carrera y que alguien fuera de rango se cuele.

---

## 8. Seguridad (RLS) — *sin cambios*

Row Level Security activado en todas las tablas. Reglas:

`profiles` — lectura para cualquier usuario autenticado (hace falta ver el hándicap de los jugadores de un partido); escritura solo sobre la fila propia.

`courses` — lectura para todos; sin escritura desde la app (siembra por admin).

`matches` — lectura para todos los autenticados (la lista es pública dentro de la app); insert para autenticados; update y delete solo para el `creator_id`.

`match_players` — lectura para los miembros del partido (para mostrar la lista de apuntados); el insert **no** se hace directo sino a través de la función `join_match`, que aplica las validaciones de rango y plaza; delete permitido solo sobre la propia fila y solo mientras el partido siga `open` (salirse).

`messages` — select e insert únicamente si el usuario figura en `match_players` de ese `match_id`.

> **Nota de implementación (React + supabase-js).** El cliente usa la **anon key** de Supabase, que es
> pública y va en el bundle. Esto es correcto y seguro *siempre que RLS esté activo en todas las tablas*:
> la seguridad la impone la base de datos, no el cliente. La `service_role` key **nunca** se pone en el
> frontend; solo se usaría en scripts de administración (p. ej. el seed de `courses`) fuera del navegador.

---

## 9. Tiempo real — *sin cambios de diseño*

El chat usa **Supabase Realtime** suscrito a `messages` filtrado por `match_id`. Conviene suscribir también los cambios en `match_players` y en `status` del partido para que las plazas libres y el estado "completo" se actualicen en vivo en el detalle y en la lista sin recargar.

> **Nota de implementación.** Las suscripciones se abren con `supabase.channel(...)` dentro de un
> `useEffect` y **se cierran** con `supabase.removeChannel(...)` en el cleanup para no acumular canales.
> Recuerda activar Realtime en las tablas `messages` y `match_players` (Replication/Publications en el
> panel de Supabase o vía migración `alter publication supabase_realtime add table ...`).

---

## 10. Matchmaking: la regla central — *sin cambios*

Todo el matchmaking se reduce a una comprobación: el hándicap del usuario debe estar dentro de `[handicap_min, handicap_max]` del partido. La UI debe hacer esta comprobación visible y amable en tres sitios —en la lista (badge de encaje), en el detalle (mensaje explícito) y en el momento de unirse (bloqueo con motivo)— pero la verdad la impone siempre el servidor vía `join_match`. No hay puntuación compuesta, ni ponderaciones, ni nada más: el hándicap manda.

---

## 11. Métrica de éxito e instrumentación — *sin cambios*

La única métrica que valida el PoC es **el número de partidos reservados**, definido como partidos que transitan a estado `full`. Para medirlo basta con contar partidos en estado `full` por semana; el campo `filled_at` en `matches` (sellado dentro de `join_match`) permite analizar el ritmo. Métricas secundarias útiles para entender el embudo, aunque no sean el criterio de éxito: partidos publicados por semana, ratio de partidos publicados que llegan a completarse, y tiempo medio desde publicación hasta completarse.

---

## 12. Identidad visual (orientación)

Estética limpia y deportiva, legible en móvil. El verde del golf funciona como color de acento natural; tipografía clara y con jerarquía, tarjetas de partido como unidad visual principal de la home. Es una orientación, no un requisito rígido: lo importante del MVP es que la tarjeta de partido comunique de un vistazo campo, día/hora, plazas libres y si tu hándicap encaja.

**Implementación de UI (nuevo):** Tailwind CSS para estilos + **shadcn/ui** para componentes base (botones, inputs, selects, dialogs, cards). Esto da una UI consistente y accesible sin partir de cero, y encaja de forma natural con React + Vite.

---

## 13. Stack técnico y arquitectura (NUEVO — reemplaza la dependencia de Lovable)

### 13.1 Frontend
- **React 18 + TypeScript**, empaquetado con **Vite** (SPA). Rápido en dev, build estático trivial de desplegar en Vercel.
- **React Router** para el enrutado de las 7 pantallas.
- **TanStack Query (React Query)** para lectura de datos de Supabase (caché, refetch, estados de carga/error) — reduce muchísimo el boilerplate frente a `useEffect` manuales.
- **Tailwind CSS + shadcn/ui** para la capa visual (ver §12).
- **react-hook-form + zod** para los formularios (crear partido, editar perfil) con validación declarativa que además se reutiliza como tipos.

### 13.2 Backend
- **Supabase** gestionado (nube). Un proyecto para dev/staging y —opcionalmente— otro para producción.
- Acceso desde el cliente con **`@supabase/supabase-js`**. Un único cliente Supabase inicializado con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
- Toda la lógica sensible vive en **Postgres**: RLS + la función RPC `join_match`. El frontend nunca es la fuente de verdad de permisos.
- **Migraciones y seed versionados con Supabase CLI** (`supabase/migrations/*.sql` y `supabase/seed.sql`). El seed de `courses` (campos de Madrid) va aquí, no a mano en el panel, para que el entorno sea reproducible.

### 13.3 Despliegue (Vercel)
- Repositorio en GitHub conectado a Vercel. Cada push a `main` despliega a producción; cada PR genera un **Preview Deployment** con su propia URL.
- **Framework preset:** Vite. Build command `npm run build`, output `dist/`.
- **Variables de entorno en Vercel:** `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (Production + Preview). Nada de `service_role` en Vercel.
- Rewrite SPA para que las rutas de React Router funcionen en recarga directa (`vercel.json` con rewrite de todo a `/index.html`).

### 13.4 Configuración de Supabase Auth para este stack
- **Email**: activar proveedor Email. Para PoC se puede usar magic link o email+password (recomendado password para simplicidad de pruebas).
- **Google OAuth**: crear credenciales OAuth en Google Cloud, añadir el `Client ID`/`Secret` en Supabase, y registrar como **Redirect URLs** las URLs de Supabase Auth y del sitio (localhost en dev, dominio de Vercel + preview en prod). Configurar el **Site URL** de Supabase a la URL de Vercel.
- Trigger `on_auth_user_created` que inserta una fila mínima en `profiles` al registrarse, o creación de perfil en el paso de onboarding (decisión de implementación; el onboarding rellena el `handicap` obligatorio en cualquier caso).

### 13.5 Estructura de proyecto propuesta
```
/                      → raíz del repo (Vite app)
  src/
    lib/supabase.ts    → cliente supabase-js
    routes/            → una carpeta por pantalla (auth, onboarding, home, match, chat, create, profile)
    components/        → UI reutilizable (MatchCard, HandicapBadge, ...)
    hooks/             → useMatches, useMatch, useMessages, useAuth, ...
  supabase/
    migrations/        → esquema + RLS + join_match (SQL versionado)
    seed.sql           → campos de Madrid + datos de prueba
  vercel.json          → rewrites SPA
  .env.local           → VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (NO se commitea)
```

### 13.6 Decisión Vite SPA vs Next.js
Para este MVP se elige **Vite SPA** por simplicidad: la app es fuertemente cliente (Realtime, sesión en el navegador), no necesita SEO ni SSR, y el despliegue en Vercel es directo. **Next.js** (App Router + `@supabase/ssr`) queda como opción de v2 si más adelante se quiere SSR, rutas de API propias o mejor SEO de las páginas de partido. La migración es acotada porque toda la lógica de negocio ya vive en Postgres.

---

## 14. Riesgos y notas del cambio de stack

- **Lo que ya no te da Lovable y ahora es tuyo:** scaffolding del proyecto, wiring de Auth, deploy y variables de entorno. A cambio ganas control total, código versionado en Git y un stack estándar sin lock-in.
- **Punto de cuidado #1 — RLS.** Como el cliente lleva la anon key, *toda* la seguridad depende de que RLS esté bien puesto. Antes de dar por bueno el MVP, probar explícitamente que un usuario fuera de rango no puede unirse ni leer mensajes de partidos ajenos.
- **Punto de cuidado #2 — condiciones de carrera al llenar plazas.** La transición a `full` debe hacerse solo dentro de `join_match` (transacción), nunca desde el cliente. Es el corazón de la métrica.
- **Punto de cuidado #3 — OAuth redirect URLs.** El fallo más típico al desplegar en Vercel: olvidar añadir la URL de producción (y las de preview) como Redirect URL en Supabase/Google. Documentarlo en el README.

---

## 15. Orden de construcción (reemplaza el "Resumen para empezar en Lovable")

Construir en este orden:

1. **Scaffold** del proyecto: Vite + React + TS, Tailwind + shadcn/ui, React Router, TanStack Query, cliente supabase-js. Repo en GitHub conectado a Vercel (deploy vacío verde).
2. **Esquema + RLS + `join_match`** como migraciones de Supabase CLI. **Seed de `courses`** con los campos de Madrid.
3. **Autenticación** (email + Google) y **onboarding de perfil** con hándicap obligatorio.
4. **Crear partido** (formulario con react-hook-form + zod; inserta match + primer `match_players` + crea el chat implícito).
5. **Home**: lista de partidos abiertos con filtros (campo, fecha) e indicador de encaje de hándicap.
6. **Detalle de partido** con la llamada RPC a `join_match`, lista de jugadores y estados (unirse / lleno / fuera de rango / salirse).
7. **Chat en tiempo real** por partido (Realtime) + suscripción a plazas/estado.
8. **Mis partidos / perfil**: editar hándicap, ver creados y unidos.

Con eso el producto cierra su bucle completo —publicar, descubrir, unirse, llenar, coordinar— que es justo lo que hace que la métrica de partidos reservados empiece a moverse.
