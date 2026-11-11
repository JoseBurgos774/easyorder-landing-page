# Atribución UTM — cómo funciona

**Estado:** implementado, pendiente de desplegar · **Última actualización:** 2026-08-31
**Alcance:** cruza 3 repos — `easyorder-landing-page`, `easyorder-core`, `easyorder-auth-service`

Este es el documento vigente. Reemplaza la tabla de cableado de
`TRAZABILIDAD_META_ADS_CRM_2026-07-10.md` (que quedó corta: listaba 5 puntos de
WhatsApp, hoy son 19) y corrige las convenciones de `TEMPLATE_URLS_UTM.md`
(ver la advertencia en la sección 3).

---

## 1. Qué resuelve

Saber **de qué anuncio llegó cada contacto**, para poder responder cuál campaña
trae más gente y cuál no vale lo que cuesta.

El dato tiene que sobrevivir cuatro saltos sin perderse:

```
clic en anuncio  ->  landing  ->  WhatsApp / registro  ->  base de datos
```

Si se rompe cualquiera de los cuatro, el contacto llega al CRM como
"directo / general" y la campaña que lo trajo queda sin crédito.

---

## 2. La cadena completa

```
[1] ANUNCIO (Meta / TikTok / Google)
     URL etiquetada con 4 parámetros
                |
                v
[2] LANDING  (easyorder-landing-page)
     UTMTracker (montado en el layout raíz -> corre en TODAS las páginas)
       -> localStorage  "easyorder_first_utm"    (first touch)
       -> sessionStorage "easyorder_current_utm" (last touch)
                |
        +-------+-------+--------------------+
        v               v                    v
[3a] WhatsApp      [3b] Pixel Meta      [3c] POST /register
   "Ref EO:"         + Conversions API      utm_* en el body
   en el mensaje                                |
        |                                       v
        |                              [4] auth-service
        |                                  sanea y persiste
        |                                       |
        v                                       v
   (lo parsea el CRM)                  tabla usuarios, 4 columnas
```

**Punto crítico:** el paso [2] es el que habilita todo lo demás. Si `UTMTracker`
no corre en la página a la que apunta el anuncio, los pasos 3 y 4 leen vacío.
Por eso vive en `src/app/layout.tsx` y no en páginas sueltas.

---

## 3. Los cuatro parámetros

Son fijos. No se inventan otros.

| Parámetro | Qué representa | Valores válidos | ¿Va a la base? |
|---|---|---|---|
| `utm_source` | Plataforma de origen | `meta` · `tiktok` · `google` | Sí, como **Fuente** |
| `utm_medium` | Tipo de tráfico | `paid` · `cpc` · `social` | Sí, pero solo para reporting |
| `utm_content` | **Intención de la persona** | `demo_presencial` · `prueba_gratuita` · `descarga` | Sí, como **Intención** |
| `utm_campaign` | Campaña específica | `parque_riveras` · `dona_lety` | Sí, como **Campaña** |

Formato de los valores: **minúsculas, guion bajo, sin acentos ni espacios**.
`dona_lety`, no `Doña Lety`. `parque_riveras` y `Parque_Riveras` entran como dos
campañas distintas y el reporte no las agrupa.

> ### Advertencia sobre `TEMPLATE_URLS_UTM.md`
>
> Ese documento define `utm_content` como **variante creativa**
> (`video_demo`, `imagen_hero`, `carrusel_beneficios`) y usa fuentes como
> `facebook` / `instagram`. **Eso ya no aplica.**
>
> Hoy `utm_content` es la **intención**, y es el campo que llena "Intención" en
> el CRM. Si se etiqueta con la variante creativa, ese campo se llena con
> basura y la segmentación por intención deja de funcionar.
>
> Para distinguir creativos entre sí se usa `utm_campaign`, que debe ser único
> por anuncio (ver sección 8).

`utm_term` no se guarda: es de Google Ads y hoy se pauta en Meta y TikTok.

**Región y Ciudad no son UTM.** No viajan en la URL ni por WhatsApp. Se conocen
solo cuando el cliente completa el onboarding y captura la dirección de su
establecimiento.

---

## 4. Dónde vive cada pieza

### easyorder-landing-page — emite

| Archivo | Qué hace |
|---|---|
| `src/hooks/useUTMTracking.ts` | Lee los UTM de la URL y los guarda (first touch + last touch) |
| `src/components/UTMTracker.tsx` | Wrapper del hook. **Montado en `src/app/layout.tsx`** |
| `src/lib/whatsapp.ts` | Arma el mensaje con la línea `Ref EO:` |
| `src/components/shared/WhatsAppLink.tsx` | Enlace de WhatsApp con atribución. Úsalo siempre |
| `src/lib/facebook-pixel.ts` | Inyecta los UTM en todo evento del pixel |
| `src/lib/api/auth.ts` | Manda los UTM en el body de `POST /register` |
| `src/components/landing/IntentLanding.tsx` | Landing de una sola intención |
| `scripts/verify-utm-whatsapp.cjs` | Guarda: falla si alguien hardcodea un `wa.me` |

### easyorder-core — define el esquema

| Archivo | Qué hace |
|---|---|
| `migrations/20260825000001_agregar_utm_a_usuarios.js` | Agrega las 4 columnas a `usuarios` |

Core es dueño de la tabla `usuarios` (migraciones Knex). Por eso la migración
vive aquí aunque quien escribe los datos sea auth-service.

### easyorder-auth-service — persiste

| Archivo | Qué hace |
|---|---|
| `models/Usuario.js` | Mapea las 4 columnas con Sequelize (sin migraciones propias) |
| `controllers/authController.js` | `extraerUtm()` sanea, `utmFaltante()` aplica first-touch |
| `tests/registerOwnerUtm.test.js` | 6 tests de la lógica de atribución |

---

## 5. Contrato del mensaje de WhatsApp

El cuerpo del mensaje que se abre prellenado:

```
<texto del botón>

Ref EO: <fuente>/<intención>[/<campaña>]
```

Ejemplo real, verificado en navegador el 2026-08-31 entrando con
`?utm_source=meta&utm_medium=paid&utm_content=demo_presencial&utm_campaign=parque_riveras`:

```
Hola, quiero agendar una demo presencial de easy order.

Ref EO: meta/demo_presencial/parque_riveras
```

Si no hay campaña, la fuente cae a `directo` y la línea queda con dos segmentos.

**Quien consuma WhatsApp debe parsear esa línea** y deduplicar por teléfono. Si
se cambia el prefijo `Ref EO:` o el separador `/`, hay que actualizar el parser.

> **Matiz conocido:** alrededor del 30% de las personas borra el texto
> prellenado antes de enviarlo. Es una referencia fuerte, no exacta al 100%.
> El registro por correo (sección 6) no tiene esa pérdida.

---

## 6. Contrato del endpoint `POST /register`

Es el endpoint que cambió y el único canal que deja el dato consultable en base.

**Servicio:** `easyorder-auth-service` · **Ruta:** `POST {AUTH_BASE_URL}/register`

### Request

```json
{
  "correo_electronico": "dueno@tacoselguero.mx",
  "utm_source": "meta",
  "utm_medium": "paid",
  "utm_campaign": "parque_riveras",
  "utm_content": "prueba_gratuita"
}
```

Los 4 campos `utm_*` son **opcionales**. Si no vienen, el registro procede igual
y las columnas quedan en NULL (tráfico directo).

### Reglas de saneo

Se aplican en el servidor porque el valor viene de una URL pública:

- Solo se aceptan esos 4 nombres. Cualquier otro campo del body se **ignora**
  (incluido un intento de mandar `rol_id` u otro campo del modelo).
- Se descarta lo que no sea string.
- Se recorta al largo de la columna: 100 para `source`/`medium`, 150 para
  `campaign`/`content`.

### Respuestas

| Código | Significado |
|---|---|
| `201` | Registro creado. UTM guardados si venían |
| `409` + `codigo: "PENDING_VERIFICATION"` | Ya existe sin verificar. **Se aprovecha para llenar los UTM que estén vacíos** |
| `409` | Ya existe y está verificado |
| `400` | Correo inválido |

---

## 7. Cómo se guarda

Columnas nuevas en `usuarios`, todas nullable:

| Columna | Tipo | Ejemplo |
|---|---|---|
| `utm_source` | `varchar(100)` | `meta` |
| `utm_medium` | `varchar(100)` | `paid` |
| `utm_campaign` | `varchar(150)` | `parque_riveras` |
| `utm_content` | `varchar(150)` | `prueba_gratuita` |

NULL es un valor legítimo: significa tráfico directo u orgánico, o un usuario
anterior a esta funcionalidad. No es un dato faltante por error.

### La atribución es first-touch

`utmFaltante()` solo llena los campos que están vacíos. **Nunca pisa una campaña
ya registrada.**

Si alguien llega por `tiktok/dona_lety` y semanas después vuelve por
`meta/parque_riveras`, el crédito se queda con TikTok — la campaña que de verdad
lo trajo, no la última que lo tocó.

Para cambiar a last-touch: reemplazar `utmFaltante()` por asignación directa en
`crearOwnerPorEmail`.

---

## 8. Qué tiene que hacer marketing

### 8.1 Etiquetar cada anuncio

Plantilla:

```
https://easyorder.mx/<landing>?utm_source=<fuente>&utm_medium=paid&utm_content=<intención>&utm_campaign=<campaña>
```

Landing según la intención del anuncio:

| Intención del anuncio | Landing | `utm_content` |
|---|---|---|
| Agendar demo presencial | `/landing/demo-presencial` | `demo_presencial` |
| Activar prueba gratuita | `/landing/prueba-gratuita` | `prueba_gratuita` |
| Descargar la app | `/descarga` | `descarga` |
| Tope de embudo / marca | `/` | `general` |

Ejemplos listos:

```
https://easyorder.mx/landing/demo-presencial?utm_source=meta&utm_medium=paid&utm_content=demo_presencial&utm_campaign=parque_riveras

https://easyorder.mx/landing/prueba-gratuita?utm_source=tiktok&utm_medium=paid&utm_content=prueba_gratuita&utm_campaign=forum_culiacan
```

En Meta se puede pegar en el campo "URL del sitio web" del anuncio, o usar el
campo aparte **"Parámetros de URL"**. Las dos funcionan igual.

### 8.2 La regla que rompe todo si se hace mal

**`utm_campaign` tiene que ser único por anuncio o creativo.**

Si dos publicaciones comparten `parque_riveras`, la base las suma como una sola
y nunca se va a saber cuál de las dos jaló — que es exactamente lo que se quiere
medir. Si se quieren comparar tres creativos de la misma campaña, van tres
valores: `parque_riveras_a`, `parque_riveras_b`, `parque_riveras_c`.

### 8.3 Mantener un catálogo cerrado

Alguien tiene que ser dueño de la lista de valores válidos de `utm_campaign`.
Sin eso, en tres meses hay cuarenta variantes escritas de formas distintas y el
reporte no agrupa nada.

Los otros tres parámetros ya tienen su lista fija (sección 3).

### 8.4 Checklist antes de lanzar una campaña

- [ ] La URL lleva los 4 parámetros
- [ ] `utm_content` es la **intención**, no el nombre del creativo
- [ ] `utm_campaign` es único para ese anuncio
- [ ] Todo en minúsculas, con guion bajo, sin acentos
- [ ] La landing corresponde a la intención del anuncio
- [ ] La URL abre bien (pegarla en el navegador antes de pautar)

---

## 9. Cómo probarlo

Con el sitio corriendo, entrar con una URL etiquetada:

```
http://localhost:3002/landing/demo-presencial?utm_source=meta&utm_medium=paid&utm_content=demo_presencial&utm_campaign=parque_riveras
```

1. **Consola del navegador** — debe aparecer `Current UTM guardado`.
   O revisar `sessionStorage.getItem('easyorder_current_utm')`.
2. **Presionar el CTA de WhatsApp** — el mensaje debe terminar con
   `Ref EO: meta/demo_presencial/parque_riveras`.
3. **Registrar un correo** — en la pestaña Network, el `POST /register` debe
   llevar los 4 `utm_*` en el body.
4. **Revisar la base** — la fila nueva en `usuarios` debe traer las 4 columnas.

Guarda automática contra regresiones:

```bash
npm run verify-utm-whatsapp
```

Falla si alguien vuelve a hardcodear un enlace `wa.me` sin pasar por la utilidad.

---

## 10. Orden de despliegue

**La migración va primero, obligatorio.**

1. `npx knex migrate:latest` en core
2. Deploy de auth-service
3. Deploy del landing

El modelo Sequelize de auth-service ya declara las 4 columnas. Si auth-service
sale **antes** que la migración, los INSERT de registro nombran columnas que no
existen y **se rompe el alta de usuarios nuevos**, no solo la atribución.

Al revés no hay riesgo: la migración sola con el auth-service viejo simplemente
deja las columnas en NULL.

---

## 11. Huecos conocidos

| Hueco | Efecto |
|---|---|
| El lead que solo escribe por WhatsApp y nunca se registra | No tiene fila en `usuarios`. Su atribución vive solo en la línea `Ref EO:` del mensaje |
| ~30% borra el texto prellenado | Ese contacto entra sin referencia y se atiende manual |
| Sin SDK de Meta en la app | La campaña de descarga solo ve el clic, no la instalación confirmada |
| `utm_term` no se guarda | Google Ads quedaría sin la palabra clave si algún día se pauta ahí |
| Región y Ciudad | Solo se conocen al completar el onboarding, nunca desde el anuncio |
