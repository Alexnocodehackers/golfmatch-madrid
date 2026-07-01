# GolfMatch Madrid

Matchmaking de golf para Madrid: publica partidos abiertos y únete a los de otros
jugadores de tu nivel (hándicap WHS). Ver [PRD.md](./PRD.md) para el detalle de producto.

## Stack

- **React 19 + Vite + TypeScript** (SPA)
- **Tailwind CSS v4 + shadcn/ui** (UI)
- **React Router** (rutas) · **TanStack Query** (datos) · **react-hook-form + zod** (formularios)
- **Supabase** (Auth, Postgres, RLS, Realtime) — vía `@supabase/supabase-js`
- **Vercel** (despliegue)

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # rellena con tu proyecto Supabase
npm run dev
```

### Variables de entorno

| Variable | Dónde se saca |
|---|---|
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API (anon/public) |

> La `service_role` key **nunca** va en el frontend ni en Vercel. La seguridad la impone RLS en Postgres.

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción a `dist/`
- `npm run preview` — sirve el build localmente
- `npm run lint` — oxlint

## Despliegue (Vercel)

1. Conecta el repo de GitHub a Vercel (preset **Vite**, output `dist/`).
2. Añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en Environment Variables (Production + Preview).
3. `vercel.json` ya incluye el rewrite SPA para que React Router funcione al recargar rutas.
4. En Supabase Auth: configura **Site URL** y añade las **Redirect URLs** de producción y de los previews.

## Estructura

```
src/
  lib/          → supabase.ts, queryClient.ts, utils.ts
  components/ui → componentes shadcn/ui
  routes/       → una pantalla por ruta
  hooks/        → hooks de datos (useMatches, useAuth, ...)
supabase/
  migrations/   → esquema + RLS + join_match (SQL versionado) — paso 2
  seed.sql      → campos de Madrid — paso 2
```
