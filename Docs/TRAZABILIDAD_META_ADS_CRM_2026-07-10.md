# Trazabilidad Meta Ads → CRM — Cambios en la Landing

> **Bitácora histórica de 2026-07-10.** Sigue siendo válida como registro de lo
> que se hizo ese día, pero la referencia vigente de cómo funciona la atribución
> es **[ATRIBUCION_UTM.md](./ATRIBUCION_UTM.md)**.
>
> Quedó corto en tres puntos: la tabla de la sección 3.3 lista 5 puntos de
> WhatsApp (hoy son 19 y todos pasan por `WhatsAppLink`), no cubre la
> persistencia en base de datos (core + auth-service), y la verificación manual
> que quedó pendiente en la sección 4 ya se hizo el 2026-08-31.

**Fecha:** 2026-07-10
**Origen:** Checklist "Configuración de Campañas · Meta Ads → Landing → CRM" (reunión Roman / Fernando, 2026-07-07)
**Responsable de estos cambios:** Burgos
**Pixel activo:** `1070934041749098` (terminación 098)

---

## 1. Resumen

Este documento describe los cambios de código realizados sobre la landing para
cerrar los bloques asignados a **Burgos** en el checklist de trazabilidad
Meta Ads → CRM:

- **Bloque 01 — Pixel de Meta (sitio web):** corregir el disparo de `PageView`,
  agregar el evento `GetApp` para descargas de app y asegurar el evento
  `Contact` en todos los clics de WhatsApp.
- **Bloque 03 — Llave de JavaScript:** generar el mensaje de WhatsApp
  prellenado embebiendo **fuente** e **intención** (leídas de los UTM) de forma
  implícita, para que el CRM pueda atribuir el contacto sin depender del nombre
  del anuncio.

El bloque **04 — Landing Pages (futuro UX)** está marcado como *futuro* en el
checklist y no se tocó.

### Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/lib/whatsapp.ts` | **Nuevo.** Utilidad central "llave de JS": arma el mensaje con fuente+intención y dispara `Contact`. |
| `src/lib/facebook-pixel.ts` | Nueva función `trackGetApp()`. |
| `src/components/FacebookPixel.tsx` | Fix de doble inicialización / doble `PageView`. |
| `src/app/descarga/page.tsx` | Botones App Store / Google Play disparan `GetApp`. |
| `src/components/whatsapp/whatsappWidget.tsx` | Widget flotante usa la llave dinámica. |
| `src/components/SeccionCaracteristicas.jsx` | CTA "Solicitar demo" usa la llave. |
| `src/components/sections/FAQ.tsx` | CTA "Hablar con un Asesor" usa la llave. |
| `src/components/SeccionContacto.jsx` | CTA WhatsApp con mensaje dinámico (conserva su tracking). |
| `src/components/landing/PricingPLG.tsx` | Plan Enterprise usa la llave + `Contact`. |

---

## 2. Bloque 01 — Pixel de Meta

### 2.1 Item 02 (P1) — `PageView` no disparaba bien

**Qué pasaba.** `FacebookPixel.tsx` inicializaba el pixel **dos veces**:

1. Un `<Script>` inline (que además configura Signals Gateway / `cbq`) que hacía
   `fbq('init')` + `fbq('track','PageView')`.
2. Además `initFacebookPixel()` dentro de un `useEffect`, que **volvía a**
   cargar `fbevents.js`, crear su propio stub de `fbq` e inicializar.

Ambos caminos competían por `window.fbq` (condición de carrera según cuál
corriera primero), lo que producía inicializaciones y `PageView` duplicados o
inconsistentes. Encima, el `useEffect` que dispara `PageView` en cada cambio de
ruta **también corría en el montaje**, duplicando el `PageView` de la carga
inicial.

**Qué se cambió.** Se dejó **una sola inicialización**: el `<Script>` inline
como única fuente de verdad (incluye Signals Gateway y ya dispara el `PageView`
inicial). Se eliminó la llamada a `initFacebookPixel()` del componente. El
`useEffect` de ruta ahora **omite el primer render** con un `useRef`, de modo
que:

- Carga inicial → 1 `PageView` (del `<Script>` inline).
- Cada navegación SPA posterior → 1 `PageView` (del `useEffect`).

**Por qué / para qué.** Un `PageView` limpio y único por vista es la base para
que Meta atribuya correctamente el tráfico y para que el resto de eventos
(`Lead`, `Contact`, `GetApp`) tengan contexto de página válido.

> **Nota.** La función `initFacebookPixel()` se dejó exportada en
> `facebook-pixel.ts` (sin consumidores) por si se requiere para pruebas; no
> afecta al runtime.
>
> **Advanced Matching:** el `init` inline no pasa email/teléfono. La cobertura
> de Advanced Matching queda del lado servidor vía Conversions API
> (`facebook-conversions-api.ts`), que ya envía `user_data` hasheado. Ver
> `META_PIXEL_FIX_2026-03-26.md`.

### 2.2 Item 05 (P2) — Evento `GetApp` en descargas

**Qué se agregó.** Función `trackGetApp(store, location)` en
`facebook-pixel.ts` (evento personalizado `GetApp`), cableada a los dos botones
de descarga de `/descarga` (App Store → `ios`, Google Play → `android`).

**Por qué / para qué.** El clic en "Descargar" confirma **intención real** de
descarga, no solo la carga de la página. Es el evento de conversión del
Escenario B del checklist (campañas de Clientes Potenciales ligadas a `GetApp`).

> **Limitación conocida (documentada en el checklist, items 21-25, Omar).** Sin
> el SDK de Meta dentro de la app, `GetApp` mide el **clic**, no la instalación
> ni el registro reales. Esa parte es trabajo futuro de Programación.

### 2.3 Item 04 (P1) — Evento `Contact` en clic de WhatsApp

Cubierto por la llave de JS (sección 3): `openWhatsApp()` dispara
`trackWhatsAppClick()`, que a su vez emite el evento estándar **`Contact`** del
pixel. Ahora aplica al widget flotante y a los CTAs de Características, FAQ y
Pricing Enterprise. `SeccionContacto` ya disparaba `Contact` con su propio
tracking (no se duplicó).

### 2.4 Item 01 (P1) — Pixel deprecado (933)

**Sin cambios de código necesarios.** El pixel `1384355869971933` está
desconectado desde 2026-03-26; todas sus referencias están comentadas y la ruta
`/deprecated` usa el pixel activo (098) del layout, no el 933. Nada dispara el
933. Los comentarios con la traza histórica (fecha / solicitante) se conservan a
propósito.

---

## 3. Bloque 03 — Llave de JavaScript (mensaje de WhatsApp)

### 3.1 Qué se creó

Utilidad central `src/lib/whatsapp.ts`:

- `WHATSAPP_NUMBER` — número único de ventas, centralizado.
- `getSourceAndIntent(defaultIntent)` — deriva:
  - **fuente** = `utm_source` (ej. `meta`); `directo` si no hay campaña.
  - **intención** = `utm_content` si viene en la URL; si no, la intención del
    botón.
  - **campaña** = `utm_campaign` (opcional).
- `buildWhatsAppUrl({ intent, text })` — arma la URL `wa.me` con el mensaje
  prellenado + una **ref implícita** para el CRM.
- `openWhatsApp({ intent, text, source })` — construye la URL, dispara el evento
  `Contact` del pixel y abre WhatsApp en pestaña nueva.

Los UTM se leen de lo que ya captura y guarda `useUTMTracking` (last-touch en
`sessionStorage`, first-touch en `localStorage`).

### 3.2 Formato del mensaje (contrato con el CRM)

El cuerpo del mensaje queda así:

```
<texto del botón>

Ref EO: <fuente>/<intención>[/<campaña>]
```

Ejemplo (Escenario A, URL `?utm_source=meta&utm_content=demo_presencial&utm_campaign=parque_riveras`):

```
Hola, me interesa saber más sobre EasyOrder

Ref EO: meta/demo_presencial/parque_riveras
```

**Contrato con el CRM (Esteban, items 10-11 del checklist).** El webhook debe
parsear la línea `Ref EO: <fuente>/<intención>[/<campaña>]` para inyectar
**Fuente** e **Intención**, y deduplicar por teléfono. Si se cambia el prefijo
`Ref EO:` o el separador `/`, hay que actualizar el parser del CRM.

> **Matiz (del checklist).** ~70% de los usuarios envía el mensaje tal cual; el
> resto lo borra antes de enviar. Es una referencia fuerte, no exacta al 100%.

### 3.3 Dónde se cableó

| Superficie | Intención por defecto | `source` (tracking) |
|------------|-----------------------|---------------------|
| Widget flotante (todo el sitio) | `contacto_ventas` | `floating_widget` |
| Características → "Solicitar demo" | `demo` | `caracteristicas_demo` |
| FAQ → "Hablar con un Asesor" | `pregunta_faq` | `faq_asesor` |
| Contacto → botón WhatsApp | `modernizar_restaurante` | `contact_form` (tracking propio) |
| Pricing → plan Enterprise | `plan_enterprise` | `pricing_enterprise` |

**Por qué / para qué.** Antes todos los mensajes eran estáticos y el CRM perdía
el origen de la campaña. Con la llave, la fuente e intención viajan de
principio a fin (anuncio → landing → WhatsApp → CRM) sin depender del nombre del
anuncio individual.

---

## 4. Verificación

- **Automática.** `npm run type-check` pasa limpio en los archivos modificados.
  (Los errores preexistentes de `Integrations.tsx` por imports de imágenes
  `.png` son ajenos a estos cambios.)
- **Manual pendiente (Burgos, requiere navegador).** Validar con **Meta Pixel
  Helper** en producción que en cada página se dispare **un solo** `PageView`, y
  que `Contact` (WhatsApp) y `GetApp` (descarga) disparen una vez por clic.
- **Prueba end-to-end (item 15).** Entrar con una URL con UTM
  (`?utm_source=meta&utm_content=demo_presencial`), hacer clic real en WhatsApp,
  confirmar que el mensaje llega completo y que, al contestar, el CRM guarda
  Fuente e Intención.

---

## 5. Pendientes / dependencias de otros responsables

- **CRM (Esteban):** implementar el parser de `Ref EO:` en el webhook + la
  deduplicación por teléfono/correo (items 10-11).
- **UTM (Roman):** confirmar la estructura fija de UTM — `utm_source` = fuente,
  `utm_content` = intención (item 09).
- **SDK de Meta en la app (Omar):** items 21-25, medición real de instalación.
