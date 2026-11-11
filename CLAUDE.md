# CLAUDE.md — easyorder-landing-page

## Contexto del repo
- Que es: **landing page / sitio de marketing publico** de EasyOrder (captacion:
  hero, features, pricing, blog/MDX, formularios de contacto, pixeles de
  tracking). Es el escaparate comercial, no una app operativa.
- Stack: **Next.js 16 (App Router) + React 18 + TypeScript**. Estilos:
  **Tailwind 4** (+ `tailwind-merge`, `class-variance-authority`). Codigo real en
  `src/app`, `src/components`, `src/content` (MDX).
- Piezas: **MDX** para blog (`@next/mdx`, `gray-matter`, `reading-time`,
  `remark/rehype`), **next-seo** + **next-sitemap** (SEO), **maplibre-gl** /
  `react-map-gl` (mapas), **react-hook-form** + **zod** (formularios),
  **@emailjs/browser** (envio de contacto), marketing (`facebook-nodejs-business-sdk`,
  RYBBIT — ver `RYBBIT_IMPLEMENTATION.md`), Stripe (scripts de verificacion).
- OJO — codigo legacy: en la raiz hay restos de una version **Vite** anterior
  (`vite.config.js`, `index.html`, `src/App.jsx`, `src/App.css`). Estan
  ARCHIVADOS/muertos (el `.gitignore` los marca como "Legacy Vite files"). El app
  vigente es Next.js en `src/app`; NO edites los archivos Vite legacy.
- Variables de entorno: convencion Next. `NEXT_PUBLIC_*` para lo que llega al
  browser; el resto server-side. Nunca hardcodees keys ni secretos.
- Comandos: dev `npm run dev` (`next dev --turbopack -p 3002`) | build
  `npm run build` (`next build`) | lint `npm run lint` (`next lint`) | typecheck
  `npm run type-check` (`tsc --noEmit`). NO hay `npm test` (ver Tests).

## Deploy
- Produccion en **AWS Amplify** (`amplify.yml`): `npm ci` + `npm run build`,
  artifacts en `.next`. Inyecta `NEXT_PUBLIC_SUPPORT_SOCKET_URL` en build. No es
  S3 estatico (como los otros frontends) ni GitHub Actions: el build/deploy lo
  dispara Amplify al conectar el repo.
- El pipeline de Amplify NO corre lint/typecheck/test antes del build: no hay
  gate.
- La IA lee/explica `amplify.yml` pero NO modifica infra ni fuerza deploys sin
  OK humano.

## Tests
- Estado actual: **no hay tests** (el `.gitignore` menciona `cypress/` pero no
  hay suite instalada ni script `test`).
- Cuando se agreguen: usar **Vitest** o el runner nativo de Next; nombres
  `*.test.tsx`/`*.test.ts`. Para contenido MDX/SEO, un smoke test de build ya
  cubre bastante.

## CI y ramas — NO forzar el gate
- Hoy NO hay gate de calidad (Amplify no corre lint/typecheck/test). Cuando se
  monte, el check debe ser requerido en la rama protegida: PR en rojo NO se
  mergea. Nota: aqui SI aplica `type-check` y `lint` como pasos utiles del gate.
- REGLA DURA: si un PR/merge falla o queda bloqueado, NUNCA fuerces el bypass
  (`--admin`, force-push, saltarte reviews). Explica el fallo, registralo como
  incidencia en Huly via MCP, y propon el fix en el repo.

## Documentacion
- Junto con el codigo, produce/actualiza documentacion util (ver `Docs/`,
  `CHANGELOG.md`, `RYBBIT_IMPLEMENTATION.md`): comentarios del "por que" (no el
  "que") y notas de cambios relevantes.

## Estilo de codigo
- Sin emojis en codigo, logs ni mensajes de error.
- Nunca hardcodees secretos ni URLs: usa variables de entorno (`NEXT_PUBLIC_*`
  solo para lo que de verdad debe llegar al browser).
- Trabaja en `src/app` (Next App Router); ignora los archivos Vite legacy.
- TypeScript estricto: evita `any`; corre `npm run type-check` antes de PR.
