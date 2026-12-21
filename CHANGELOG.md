# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

## [Sin versión] - RETIRO-CIFRAS-SIN-FUENTE

### 🧹 Retiro de las cifras agregadas sin fuente y las citas que volvieron con el i18n

El retiro anterior dejo anotado como "pendiente de decision de negocio" lo que
seguia en el aire: `500+ restaurantes`, `4.9/5`, `97% de renovacion` y los logos
de restaurantes del hero. Se retiran ahora, junto con las cuatro citas
inventadas de `SegmentTabs`, que el trabajo de i18n reintrodujo en los
diccionarios al salir de una rama anterior al retiro.

- **Hero** (`HeroPLG.tsx`): fuera la barra de stats completa (`500+ restaurantes
  activos`, `10 min de cierre promedio`, `0% comisiones ocultas` y `14 dias de
  trial gratis`) y el bloque de prueba social (logos de Lilou, San Lucero,
  Taberna del Leon, Trastevere, cinco estrellas y "500+ restaurantes cierran el
  dia").
- **CTA final** (`FinalCTA.tsx`): fuera el bloque de estrellas y "4.9/5 de 500+
  restaurantes"; el badge pasa a describir la prueba gratis, sin cifras.
- **Segmentos** (`SegmentTabs.tsx`): fuera los tres stats por segmento
  (`150+`, `98%`, `8 min`...), que tampoco tenian fuente.
- **JSON-LD** (`layout.tsx`): fuera `aggregateRating` (4.9 con 500 votos), que
  ademas se servia a buscadores como dato estructurado.
- **Capacitacion**: los cuatro stats pasan a derivarse de `src/data/tutoriales`
  (`41` tutoriales, `10 horas` de contenido, `4` roles), y se quita la
  calificacion `4.9/5` de las tarjetas de tutorial.
- **Descarga** (`/descarga`): fuera la fila de stats (`50+`, `10K+`, `4.8`) y
  el "mas de 50 restaurantes" del texto de cierre.
- **Docs producto** (`overview.mdx`): fuera la seccion "Resultados Reales"
  con porcentajes y la calificacion `4.8/5`.
- **Guiones de los agentes** (`Docs/11-Awareness-Call-Agent`,
  `Docs/12-Web-Chat-Agent`): fuera `500+ restaurantes`, `4.9/5`, `97% de
  renovacion` y los porcentajes de mejora; en su lugar, la instruccion de no
  citar cifras de clientes y la de ofrecer la prueba gratuita. Los ejemplos con
  nombres inventados pasan a marcadores de posicion.
- **Diccionarios** (`messages/es-MX.json`, `messages/en.json`): fuera las cuatro
  claves `testimonial`, las etiquetas de stats por segmento, `socialProof`,
  `stat1`, `rating`, la fila de stats de descarga y las claves de la barra del
  hero (`stat2`, `stat3`, `stat4`, `stat4Value`).
- **Guard** (`verify-landing-integrity.mjs`): se suma `FORBIDDEN_UNSOURCED_NUMBERS`
  (`500+`, `4.9/5`, `4.8/5`, `97%`, `10K+`, `50+ restaurantes`, `/restaurantes/`,
  `aggregateRating`, y la etiqueta "cierre promedio" de la barra retirada) y el
  escaneo cubre ahora `messages/`, `src/components/capacitacion`,
  `src/content/docs/producto` y los guiones de los agentes.

#### Verificación
- `npm test` (los tres guards) en verde y `npm run build` completo.
- Servida la build de produccion, la home, `/capacitacion` y `/descarga` no
  contienen `500+`, `4.9/5`, `4.8`, `10K+`, los logos de restaurantes ni la
  barra de stats del hero (`10 min` / `0%` / `14 dias`).

## [Sin versión] - RETIRO-TESTIMONIOS

### 🧹 Retiro de los testimonios fabricados y cierre de /proximamente

La landing publicaba prueba social inventada: nombres, negocios y metricas que no
correspondian a ningun cliente. Se retiro de las superficies vivas y se dejo
`/proximamente` inalcanzable.

- **Home**: fuera la seccion 5 "Casos de Éxito" (`SuccessStories.tsx`), con sus
  tres negocios inventados, sus metricas (-92% de tiempo de cierre, -93% de
  errores, +$8,000/mes, +35% de margen, -75% de desperdicio, -68% de merma) y la
  barra de cierre (500+, 4.9/5, 97% de renovacion). Los `order` 7, 8 y 9 de
  `SectionTracker` NO se renumeran: renumerar romperia la serie historica de
  `section_order` en Rybbit.
- **Segmentos** (`SegmentTabs.tsx`): fuera las cuatro citas sin atribucion que se
  mostraban bajo cada segmento. Beneficios, stats y CTA no cambian.
- **Componente huerfano** (`src/components/sections/Testimonials.tsx`): **se
  conserva en el repo, inutilizado** (no se borra). Nunca estuvo importado en un
  `page.tsx` y sigue sin estarlo; contiene cinco testimonios inventados y sus
  metricas. Con el uso se va `trackTestimonialView` de `analytics.ts`, que no tenia
  otros consumidores.
- **Agente de chat web** (`Docs/12-Web-Chat-Agent/02-Comercial/Casos-de-Exito.md`):
  el mismo contenido fabricado estaba cargado como guion del agente y descrito como
  "3 historias con metricas reales" en `00-AGENT-INSTRUCTIONS.md`. El documento
  queda como prohibicion explicita de citar casos o metricas de clientes, con la
  prueba gratuita como alternativa.

### 🔒 /proximamente deja de ser alcanzable

- **Footer**: fuera los siete enlaces que apuntaban a `/proximamente` (Próximamente,
  Integraciones, API, Acerca de, Blog, Carreras, Partners). Documentación pasa a
  `/docs`, que es una pagina real. El footer ya solo enlaza destinos que resuelven.
- **Ruta**: `next.config.mjs` redirige `/proximamente` a `/` con `permanent: true`.
  Next emite **308** para `permanent: true`; desde `next.config` no se puede emitir
  un 301 literal (haria falta un route handler, que no convive con `page.tsx`). 308
  es permanente para Google, que es el motivo del pedido. Los archivos de la ruta se
  conservan, igual que `/capacitacion` y `/deprecated`.
- **Sitemap**: `/proximamente` se agrego a `exclude` en `next-sitemap.config.cjs`.
  Sin eso la URL seguia publicada en `sitemap-0.xml` y la redireccion no la sacaba
  del indice.

#### Verificación
- `scripts/verify-landing-integrity.mjs` falla si alguien vuelve a importar
  `SuccessStories` o `sections/Testimonials` (los dos archivos se conservan en el
  repo, inutilizados), si reaparecen los nombres o las citas inventadas en las
  superficies de marketing y del agente de chat, o si algun enlace del sitio apunta
  a `/proximamente`.

#### Pendiente de decisión de negocio
- Las cifras agregadas sin fuente (500+ restaurantes, 4.9/5, 97% de renovacion)
  siguen en el hero, el CTA final, Capacitación y los guiones de venta: no hay forma
  de verificarlas ni de refutarlas desde el repo, y retirarlas es decision de
  negocio. Lo mismo con los stats por segmento (150+ pedidos, 98% satisfaccion).
  → **Resuelto en RETIRO-CIFRAS-SIN-FUENTE** (ver la entrada de arriba): se
  decidio retirarlas.

## [Sin versión] - RETIRO-WHATSAPP-BOT

### 🧹 Retiro de la función "WhatsApp Bot" / "Bot + IA"

Se retiró la función de bot de WhatsApp de todas las superficies públicas por no
estar implementada en el producto: el sitio prometía un bot que recibía y
procesaba pedidos por WhatsApp, y ningún plan lo entrega hoy.

- **Superficies vivas** (`src/app/**`, `src/components/**`, `src/data/**`,
  `src/content/docs/**`): la promesa sale de Inicio, Funciones, Precios, Docs,
  Capacitación, Roadmap, Prueba Gratuita y Política de Privacidad.
- **Documentación interna** (`Docs/**`): se quitaron de planes y precios,
  comparativa de planes, overview de producto, política de privacidad, guía de
  configuración avanzada, FAQ por plan (Free/Plus/Pro), material de los agentes
  de llamada y de chat web, y frases de CTA. No se agregó contenido nuevo: solo
  se borraron los ítems y filas de la función de bot, y se renumeraron los
  encabezados y preguntas que quedaban con hueco.
- **Verificación**: nuevo bloque `FORBIDDEN_BOT_CLAIMS` en
  `scripts/verify-landing-integrity.mjs` (ya dentro de `npm test` /
  `npm run verify-landing`) que falla si reaparece la promesa (`WhatsApp Bot`,
  `Bot + IA`, `Bot con IA`, `bot conversacional`, `bot de pedidos`,
  `bot de WhatsApp`, `bot automatizado`, `pedidos automatizados por WhatsApp`,
  `asistente por WhatsApp`, `whatsapp-bot`) en marketing, planes, capacitación,
  tutoriales, roadmaps y los docs MDX.

#### Qué se mantiene
- El canal de WhatsApp de contacto, compartir y soporte no se modifica: teléfono
  de soporte, enlaces `wa.me`, mensajes prellenados y avisos de privacidad sobre
  comunicaciones por WhatsApp siguen igual.
- `IA conversacional` del roadmap no se toca: es la analítica/asistente del panel,
  no la promesa de pedidos por WhatsApp.
- Las entradas históricas de este archivo se conservan tal cual, incluidas las que
  mencionan el WhatsApp Bot.

## [Sin versión] - EASY-2776

### Canal de verificación/acceso: el copy atribuye el código a SMS

La verificación de acceso (login, registro modal, landing del magic link y
metadatos de auth) decía WhatsApp, pero el OTP lo entrega la cascada del
auth-service con SMS como canal activo. Se corrigió **solo el plano de
presentación** para que el código se atribuya a SMS:

- `src/app/login/page.tsx`: "Continuar con SMS" / "Conectando con SMS",
  "Te enviaremos un código de 6 dígitos por SMS", el eyebrow del paso OTP pasa de
  `WhatsApp` a `SMS` y el logo de WhatsApp del botón se sustituye por el icono
  genérico `MessageSquare` de `lucide-react`. Los verdes de marca de WhatsApp
  (`#25D366`/`#128C7E`) usados en la decoración de este canal pasan a
  `#059669`/`#047857`.
- `src/components/auth/AuthLogin.tsx`: "Enviamos un código de 6 dígitos a tu
  teléfono", "Continuar con SMS", icono `MessageSquare` y el mismo cambio de
  verdes.
- `src/app/auth/wa/page.tsx`: "Verificando tu enlace de acceso" y recolor de los
  verdes.
- `src/app/auth/layout.tsx`: la meta description pasa a "Accede con SMS, Google o
  Facebook.".

**No cambia nada técnico**: identificadores, handlers y estado se conservan
(`WhatsAppMagicLinkPage`, `verifyWhatsAppMagicLink`, `loginWithWhatsAppCentralized`,
`requestWhatsAppOTP`, `claimWhatsAppSession`...), la bandera
`WHATSAPP_REGISTRO_HABILITADO` sigue igual y el redirect
`${ADMIN_URL}/auth/whatsapp?phone=` no se toca. Tampoco se toca el WhatsApp de
marketing, compartir ni contacto (precios, funciones, FAQ, Footer,
whatsappWidget, SeccionContacto, `wa.me`).

#### Verificación
- Nuevo guard en `scripts/verify-landing-integrity.mjs` (ya dentro de `npm test`):
  escaneo acotado a `src/app/login`, `src/components/auth`, `src/app/auth` y
  `src/lib/api/auth.ts` que prohíbe las frases exactas del copy viejo y las
  reporta con etiqueta `[canal]`. Los checks de EASY-2754 siguen activos.
- `npm test` OK; `npm run build` y `npm run type-check` en verde. `npm run lint`
  no es ejecutable en este repo con Next 16 (`next lint` fue retirado) — fallo
  preexistente, ajeno a este cambio.

## [Sin versión] - 2026-10-16

### Actualización de seguridad de Next.js 16.0.1 → 16.4.2

Railway bloqueaba el build del servicio `easyorder-landing-page-dev` (proyecto
Core): su escáner encontró `next@16.0.1` (severity CRITICAL) en
`package-lock.json` y no dejaba continuar el deploy.

- `next` y `@next/mdx` suben a **16.4.2** (última estable de la línea 16). Hay que
  moverlos juntos: `@next/mdx` se publica en lockstep con Next y el lock tenía
  `@next/mdx` 16.1.6 con `next` 16.0.1.
- Con esto desaparecen los 4 avisos reportados (CVE-2025-55183, CVE-2025-55184,
  CVE-2025-66478 CRITICAL, CVE-2025-67779) y el paquete `next` deja de aparecer
  por completo en `npm audit`.
- React se queda en **18.3.1**: Next 16 acepta `react ^18.2.0 || ^19.0.0`, así que
  este parche no obliga a migrar a React 19.
- No se toca nada más del árbol de dependencias. `npm audit fix` habría movido
  102 paquetes transitivos (incluidos `maplibre-gl`, `axios` y `rollup` en
  runtime): queda fuera de este cambio y se propone aparte.

#### Verificación
- `npm ci` (el mismo comando que corre el deploy) instala sin desincronización
  entre `package.json` y el lock.
- `npm run type-check` sin errores; `npm test` (scanners de integridad de la
  landing y de marca) OK; `npm run build` completo, incluido el `postbuild`
  (`next-sitemap`).
- Prueba en runtime con `next start`: home y 40 de las 45 URLs del sitemap
  responden 200, el redirect `/capacitacion → /centro-de-ayuda` responde 307 con
  el destino correcto y las imágenes del optimizador (`/_next/image`) devuelven
  200 `image/png`.

#### Pendientes detectados (no se corrigen aquí)
- `npm run lint` (`next lint`) está roto: Next 16 retiró el comando `next lint`
  (tampoco existía ya en 16.0.1, así que no es una regresión de este cambio). El
  reemplazo es `"lint": "eslint ."` en `package.json`. En CI el lint es
  informativo (`continue-on-error`), por lo que no bloquea el gate.
- `next-sitemap.config.cjs` publica `/plan/{free,plus,pro,enterprise}` como
  `additionalPaths`, pero no existe ninguna ruta que los sirva: devuelven 404.
- Quedan 27 avisos en `npm audit` (antes 31): el bump ya dejó fuera a `next`,
  `sharp` y `postcss`; el único critical que queda es `maplibre-gl`, corregible
  solo con el major 6. Requieren un cambio aparte con QA visual de los mapas.

## [Sin versión] - 2026-10-13

### Nombre de marca consistente "easy order" (EASY-2755)

La marca se escribía de varias formas en el copy visible (EasyOrder, Easy Order,
EASYORDER...). Se unificó a **"easy order"** (dos palabras, minúsculas; con
mayúscula inicial solo donde la gramática lo pide: inicio de oración, título o
encabezado) en todo el texto que ve el usuario:

- **Metadatos de Next** (`metadata`/`generateMetadata`): `title`, `description`,
  `openGraph`, `twitter`, `applicationName`, `authors`, `creator`, `publisher`,
  `siteName`, `keywords`, `appleWebApp` y el sitio `siteName` global.
- **JSON-LD y HTML servido** en `src/app/layout.tsx` (structured data,
  `apple-mobile-web-app-title`).
- **Páginas y componentes** con copy (home, /funciones, /precios, /descarga,
  /centro-de-ayuda, /capacitacion, /docs, /status, textos legales, avisos PWA,
  formularios, toasts y errores).
- **Mensajes prellenados de WhatsApp** (incluido el `%20` codificado del href).
- **Documentación pública** `src/content/docs/**/*.mdx` (cuerpo y frontmatter).
- **PWA**: `public/manifest.json` (`name`, `short_name`) y las notificaciones
  push de `public/sw.js`.

#### Qué se mantiene
- Identificadores de código (`EasyOrderApp`, `EasyOrderRoutes`,
  `EasyOrderCarousel`), nombres de archivo, rutas, dominios (`easyorder.mx`),
  correos, variables de entorno y la cabecera `X-EasyOrder-App` no se tocan.
- Los archivos legacy de Vite (raíz `index.html`, `src/App.jsx`,
  `src/components/*.jsx` y demás componentes no alcanzables desde `src/app`) no
  se editan; el scanner los excluye explícitamente.
- Los assets de imagen del logo (`/EasyOrder.png`, `og-image.png`) no se
  regeneran: son imágenes, no copy.

#### Verificación
- Nuevo scanner `scripts/verify-brand-consistency.mjs` (sin dependencias) que
  recorre el copy visible y falla si encuentra `EasyOrder`, `Easy Order`,
  `EASYORDER`, `EASY ORDER`, `Easyorder` o `easyOrder`. Se agregó al script
  `npm test`.

### 🧹 Retiro de menciones de integraciones no disponibles (EASY-2754)

Se retiró de la landing pública (easyorder.mx) el contenido que anunciaba
integraciones de terceros que todavía no tienen disponibilidad general:

- **Sección completa "Conecta con las apps que ya usas"**
  (`src/components/landing/Integrations.tsx`) eliminada del home junto con su
  `SectionTracker`. Se retiraron también sus assets (`src/assets/logos/*` de
  Uber Eats, Rappi, DiDi Food, Mercado Pago, Clip, OpenTable, WhatsApp y
  Facturama, y `public/integraciones/*`) y sus imports.
- **FAQ del home** (`FAQPLG.tsx`): se quitó la pregunta que prometía integrar
  Uber Eats, Rappi y DiDi Food con el plan Pro.
- **/funciones**: se quitó el bloque "Integraciones Delivery" que listaba Uber
  Eats, Rappi y DiDi Food.
- **/centro-de-ayuda**: se retiraron las menciones a Mercado Pago (se mantiene
  Stripe).
- **/docs (producto)**: se quitaron las filas de comparativa y de planes que
  anunciaban integraciones de delivery.

#### Qué se mantiene
- La estructura y las secciones con funcionalidades reales del producto (hero,
  features, pricing, FAQ, final CTA, etc.) no se alteran.
- El canal de contacto propio del sitio por WhatsApp (`wa.me` / `WhatsAppLink`)
  y las menciones al WhatsApp Bot del producto se conservan: no son una
  integración de terceros anunciada.

#### Verificación
- Nuevo guard `scripts/verify-landing-integrity.mjs` (cero dependencias),
  expuesto como `npm test` / `npm run verify-landing`: falla si reaparece el
  texto de la sección o cualquiera de las plataformas retiradas en las
  superficies comerciales públicas.

#### Pendiente de revisión (no automatizable)
- Espaciado/responsive tras retirar la sección (criterio d) — revisión visual QA.

### 🧹 Seguimiento EASY-2754: retiro de menciones de integraciones de delivery

Se retiró el contenido visual restante que anunciaba integraciones de delivery
como disponibles:

- **`/precios`**: fila "Integraciones delivery" del comparador (y los valores
  `delivery` por plan), y la tarjeta "Integraciones" del detalle de funciones por
  plan ("Marketplaces y delivery listos para usar").
- **Plan Pro (home)**: bullet "Integraciones delivery" (`PricingPLG.tsx`).
- **Plan Enterprise (home)**: bullet "Integraciones a medida".
- **Sección "Así funciona" (home)**: indicador "Guías: Tutoriales interactivos".

El guard `scripts/verify-landing-integrity.mjs` ahora también bloquea las frases
genéricas "Integraciones delivery", "Marketplaces y delivery" y "Tutoriales
interactivos".

Nota: queda el enlace genérico "Integraciones" del footer (apunta a
`/proximamente`) y menciones en `/centro-de-ayuda` (roadmap "En desarrollo") y en
la política de privacidad (listado legal de terceros, sin cambios).

## [Sin versión] - 2026-07-10

### 📊 Trazabilidad Meta Ads → CRM (checklist reunión 2026-07-07, bloques Burgos)

Detalle completo en `Docs/TRAZABILIDAD_META_ADS_CRM_2026-07-10.md`.

#### Pixel de Meta
- **Fix `PageView`**: eliminada la doble inicialización del pixel en
  `FacebookPixel.tsx` (competían el `<Script>` inline e `initFacebookPixel()`).
  Ahora se dispara **un solo `PageView` por vista** (carga + navegación SPA).
- **Nuevo evento `GetApp`** (`facebook-pixel.ts`) en los botones de descarga de
  `/descarga` (App Store / Google Play), para medir intención real de descarga.
- **Evento `Contact`** garantizado en los clics de WhatsApp cableados.

#### Llave de JavaScript (WhatsApp)
- **Nueva utilidad `src/lib/whatsapp.ts`**: arma el mensaje de WhatsApp
  prellenado embebiendo **fuente** (`utm_source`) e **intención** (`utm_content`)
  como línea `Ref EO: <fuente>/<intención>[/<campaña>]` para atribución en el CRM.
- Cableada en widget flotante, Características, FAQ, Contacto y Pricing Enterprise.

#### Pendiente
- Verificación manual con Meta Pixel Helper y prueba end-to-end con UTM.
- Contrato con CRM (parser de `Ref EO:`) a cargo de Esteban.

## [1.2.1] - 2026-02-11

### 📞 Actualización de Contacto

#### Número de WhatsApp Actualizado
- **Número anterior**: `+52 667 272 9900`
- **Número nuevo**: `+52 667 272 9302`
- Actualizado en 47 archivos de documentación (.mdx y .md)

#### Email Estandarizado
- Unificado email de contacto a `admin@easyorder.mx` en toda la documentación
- Corregido `hola@easyorder.mx` → `admin@easyorder.mx` en archivos de guías

#### Archivos Actualizados
- Documentación en `src/content/docs/` (18 archivos .mdx)
- Documentación en `Docs/` (29 archivos .md)
- Incluye guías de usuario (Admin, Mesero, Cocina)
- Documentación de producto (Overview, Planes)
- Sección de soporte (FAQ, Contacto)

---

## [1.2.0] - 2026-02-11

### 🚀 Nuevas Funcionalidades

#### Página de Funciones (`/funciones`)
- Nueva página con todas las funcionalidades del producto organizadas por categorías
- 13 módulos distribuidos en 3 categorías:
  - **Operaciones del Día a Día**: POS, Mesas, KDS, Cortes de Caja, Pagos
  - **Gestión del Negocio**: Menú Digital, Inventario, Personal, Multi-sucursal, Reportes
  - **Canales y Automatización**: WhatsApp Bot, QR Codes, Integraciones Delivery
- Diseño interactivo con expansión de características por módulo

### 🔄 Cambios en Navegación

#### Menú Principal Actualizado
- ✅ Agregado: **Funciones** → `/funciones`
- ✅ Agregado: **Centro de Capacitación** → `/capacitacion`
- ❌ Eliminado: "Casos de Éxito"
- 🔄 Renombrado: `/planes` → `/precios`

#### Footer Actualizado
- Reemplazado enlace "Demo" por "Funciones"
- Enlace "Contacto" ahora redirige a WhatsApp

### 📱 Migración PLG (Product-Led Growth)

#### CTAs Actualizados
- Todos los botones "Solicitar Demo" ahora abren el modal de registro (AuthModal)
- Botones de contacto redirigen a WhatsApp (`wa.me/6672729302`)

#### Archivos Modificados
- `Navbar.tsx` - Nuevos items de navegación
- `Footer.tsx` - Enlaces actualizados
- `Pricing.tsx` - CTAs a PLG + WhatsApp
- `PricingPLG.tsx` - WhatsApp para Enterprise
- `precios/page.tsx` - PLG + WhatsApp
- `capacitacion/page.tsx` - CTAs PLG + WhatsApp
- `centro-de-ayuda/page.tsx` - Botón WhatsApp
- `FAQ.tsx` - Botón WhatsApp
- `Integrations.tsx` - WhatsApp para votar integraciones
- `politica-privacidad/page.tsx` - CTA WhatsApp
- `terminos-condiciones/page.tsx` - CTA WhatsApp
- `RecursosAdicionales.tsx` - Número y botón WhatsApp
- `SeccionContacto.jsx` - Número WhatsApp actualizado
- `SeccionCaracteristicas.jsx` - Número WhatsApp actualizado

### 📞 Contacto Unificado

#### Número de WhatsApp
- **Nuevo número**: `+52 1 667 272 9302`
- **Link**: `wa.me/6672729302`

#### Referencias Eliminadas
- `mailto:ventas@easyorder.mx` → WhatsApp
- `mailto:integraciones@easyorder.mx` → WhatsApp
- `55-1234-5678` → `+52 1 667 272 9302`
- `5216671303311` → `6672729302`

### 🗺️ SEO y Sitemap

- Eliminada ruta `/demo` del sitemap
- Agregada ruta `/funciones` al sitemap
- Actualizada ruta `/planes` → `/precios` en sitemap
- Metadata SEO actualizada para `/precios`

### 🐛 Correcciones

- Eliminado duplicado de "Precios" en Footer
- Corregidos imports en `ProblemSolution.tsx`

---

## [1.1.0] - 2026-02-10

### Migración de Landing Page
- `/landing2` migrado a `/` como página principal
- Página original movida a `/deprecated`
- Componentes PLG movidos a `components/landing/`

---

## [1.0.0] - 2026-02-01

### Lanzamiento Inicial
- Landing page con Hero, Features, Pricing, FAQ
- Sistema de demo interactivo
- Integración con Stripe para pagos
- Centro de Ayuda con FAQs
- Centro de Capacitación con tutoriales
