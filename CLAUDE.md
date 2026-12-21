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
- Prueba social: **no se publican testimonios, casos de exito ni metricas de
  clientes** porque no hay ninguno documentado ni medido. `SuccessStories.tsx` y
  `src/components/sections/Testimonials.tsx` **se conservan en el repo pero
  inutilizados**: su import y su montaje estan comentados en `src/app/page.tsx` y
  `verify-landing-integrity.mjs` falla si alguien los vuelve a importar. No los
  borres ni los vuelvas a montar: son la referencia de lo que no se debe publicar.
  Tampoco se publican **cifras agregadas sin fuente** (500+ restaurantes, 4.9/5,
  97% de renovacion, 10K+ pedidos): no se pueden verificar desde el repo.
  El guard las bloquea junto con los logos de restaurantes usados como prueba
  social y el `aggregateRating` del JSON-LD. Los guiones de los agentes
  (`Docs/11-Awareness-Call-Agent`, `Docs/12-Web-Chat-Agent`) dicen explicitamente
  que no hay cifras que citar.
  `/proximamente` redirige al home y esta fuera del sitemap; los archivos de la
  ruta tambien se conservan.
- Variables de entorno: convencion Next. `NEXT_PUBLIC_*` para lo que llega al
  browser; el resto server-side. Nunca hardcodees keys ni secretos.
- Comandos: dev `npm run dev` (`next dev --turbopack -p 3002`) | build
  `npm run build` (`next build`) | lint `npm run lint` (`eslint .`) | typecheck
  `npm run type-check` (`tsc --noEmit`) | tests `npm test` (guards estaticos de
  `scripts/`, ver Tests).

## Pago de suscripcion y verificacion (EASY-2830)
- Flujo **normal** (la cuenta se verifica ANTES de cobrar):
  `/precios` -> correo en `CheckoutEmailModal` -> `POST /api/auth/register`
  (crea la cuenta sin verificar y manda el codigo + la contrasena temporal) ->
  `/verify-email?continuar=checkout&plan=&ciclo=&email=` -> al verificar,
  `/precios?continuar=checkout&plan=&ciclo=&email=` -> se crea el checkout solo ->
  Stripe -> vuelta -> `/api/pago/estado` -> aviso o redireccion.
- Flujo **de respaldo** (quien llega a Stripe sin pasar por el registro: enlace
  de pago, cuenta creada por el propio pago, un reintento, o `/register` caido):
  al volver, si el estado es `confirmado` o `prueba_iniciada` **y el correo no se
  verifico en esta pestaña**, se manda a `/verify-email` con el correo recordado.
  Asi nadie queda bloqueado como en el ticket original.
- **Sin bucle**: `sessionStorage.easyorder_correo_verificado` guarda el correo
  que ya paso por el codigo en esta pestaña. `decidirPostPago` lo recibe y, si
  coincide, NO navega: se muestra el aviso en `/precios`. Sin esa pista, quien
  verificaba volvia a la pantalla del codigo en cada regreso del pago.
- La vuelta a la compra lleva el **correo en la direccion** (no solo en el
  almacenamiento) y, si aun asi falta, abre el dialogo con el plan ya elegido en
  vez de dejar a la persona en la lista de planes como si no hubiera elegido
  nada.
- El aviso de dias de prueba vive SOLO en `/precios`, cuando el servicio de pagos
  responde `prueba_iniciada`. En `/verify-email` no se muestra: ahi todavia no se
  ha cobrado nada (y el numero guardado puede ser de un intento anterior).
- Si el correo **ya esta registrado y verificado**, `POST /register` responde 409
  y el flujo no lo trata como error: se salta la verificacion y va directo a
  cobrar (`detectarYaVerificado` en `src/lib/api/auth.ts`).
- El **correo** viaja en `sessionStorage` bajo `easyorder_correo_checkout`: se
  guarda al SALIR (antes de ir a verificar y al crear el checkout), no al volver.
  Al volver ya no existe — viajo a la pasarela — y `/api/pago/estado` solo
  devuelve `estado` (ni correo ni importes, a proposito). Se borra al verificar,
  salvo que haya una compra a medias, que lo necesita para retomarse.
- Las decisiones de navegacion (a donde ir y cuando) son puras y viven en
  `src/lib/postPago.ts`: `rutaVerificacionCompra`, `rutaReanudarCompra`,
  `leerIntencionCompra`, `decidirPostPago`. `pendiente`, `fallido` y
  `no_verificable` NO navegan: no hay evidencia de que la cuenta exista.
- Un checkout con dias de prueba cierra como `prueba_iniciada` (Stripe:
  `no_payment_required`), no como `confirmado`. Los dos cuentan como compra hecha.
- Al cobrar, el webhook llama a `POST /api/auth/register-from-stripe`: si la
  cuenta ya existe solo actualiza los datos de Stripe y crea la suscripcion
  pendiente; no reenvia codigo ni pisa la contrasena.
- Backends fuera de este repo: `easyorder-auth-service` (`/register`, `/verify`,
  envio del codigo) y `easyorder-core` (login). No se tocan desde aqui.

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
- SI hay `npm test`: corre en cadena los guards **estaticos** de `scripts/`
  (no hay runner unitario — no inventes Vitest para esto):
  1. `scripts/verify-landing-integrity.mjs` — plataformas no integradas, la
     seccion retirada, el copy de bot, el canal de verificacion (EASY-2754 /
     EASY-2776), los testimonios retirados (RETIRO-TESTIMONIOS), las cifras
     sin fuente (`FORBIDDEN_UNSOURCED_NUMBERS`) y los enlaces a
     `/proximamente`. Escanea tambien `messages/` y los guiones de los agentes.
  2. `scripts/verify-brand-consistency.mjs` — la marca se escribe siempre
     "easy order".
  3. `scripts/verify-easy-2830.mjs` — verificacion de cuenta tras el pago:
     `confirmado` y `prueba_iniciada` navegan a `/verify-email`, el correo se
     guarda al crear el checkout, el formulario pide el correo si falta y
     `pendiente` / `fallido` / `no_verificable` no navegan.
- Los guards leen el codigo fuente (regex/estructura), no lo ejecutan: si mueves
  la decision de `ESTADOS_CON_VERIFICACION` fuera de `src/lib/postPago.ts` o
  cambias la forma del boton de envio de `/verify-email`, actualiza el guard en
  el mismo cambio.
- Si algun dia se agrega un runner unitario: **Vitest** o el nativo de Next;
  nombres `*.test.tsx`/`*.test.ts`, y que `npm test` siga corriendo los guards.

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
