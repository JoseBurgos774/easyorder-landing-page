# 📊 Template de Google Sheet para Gestión de URLs con UTM

> ## ⚠️ PARCIALMENTE DESACTUALIZADO — leer antes de usar
>
> Las **convenciones de nomenclatura** de este documento ya no aplican. La
> especificación vigente está en **[ATRIBUCION_UTM.md](./ATRIBUCION_UTM.md)**.
>
> Lo que cambió:
>
> | | Este documento (viejo) | Vigente |
> |---|---|---|
> | `utm_content` | Variante creativa (`video_demo`, `imagen_hero`) | **Intención** (`demo_presencial`, `prueba_gratuita`, `descarga`) |
> | `utm_source` | `facebook`, `instagram`, `email`, `whatsapp` | `meta`, `tiktok`, `google` |
> | `utm_medium` | `cpc`, `social`, `influencer`, `referral` | `paid`, `cpc`, `social` |
> | URL destino | Siempre `https://easyorder.mx` | Landing según la intención (`/landing/demo-presencial`, `/landing/prueba-gratuita`, `/descarga`) |
>
> **Por qué importa:** `utm_content` es el campo que llena "Intención" en el CRM.
> Si se etiqueta con la variante creativa, ese campo se llena con basura. Para
> distinguir creativos entre sí se usa `utm_campaign`, único por anuncio.
>
> Lo que **sí sigue sirviendo** de este documento: la estructura del Google
> Sheet, la fórmula para generar URLs, y los acortadores. Solo hay que sustituir
> los valores de las columnas por los de la especificación vigente.

Esta guía te ayuda a crear y gestionar URLs con parámetros UTM de forma organizada para todas tus campañas de marketing.

---

## 🎯 ¿Por qué usar este template?

- ✅ **Centralización:** Todas tus URLs de campaña en un solo lugar
- ✅ **Automatización:** Las URLs se generan automáticamente con fórmulas
- ✅ **Consistencia:** Nomenclatura estandarizada para todo el equipo
- ✅ **Trazabilidad:** Historial completo de todas las campañas
- ✅ **Análisis:** Fácil comparación de rendimiento entre campañas

---

## 📋 Estructura del Google Sheet

### Hoja 1: "URLs de Campaña"

Crea una hoja de cálculo con las siguientes columnas:

| # | Columna | Descripción | Ejemplo |
|---|---------|-------------|---------|
| A | **Campaña** | Nombre de la campaña | `enero_2025` |
| B | **Fuente (utm_source)** | De dónde viene el tráfico | `facebook` |
| C | **Medio (utm_medium)** | Tipo de medio | `cpc` |
| D | **Contenido (utm_content)** | Variante del anuncio | `video_demo` |
| E | **Término (utm_term)** | Palabra clave (opcional) | `pos_restaurante` |
| F | **URL Base** | URL destino | `https://easyorder.mx` |
| G | **URL Completa** | ⚡ Generada automáticamente | (fórmula) |
| H | **URL Corta** | Link acortado (opcional) | `bit.ly/eo123` |
| I | **Fecha Inicio** | Inicio de campaña | `2025-01-15` |
| J | **Fecha Fin** | Fin de campaña | `2025-01-31` |
| K | **Presupuesto** | Inversión planeada | `$15,000` |
| L | **Estado** | Activa/Pausada/Completada | `Activa` |
| M | **Notas** | Observaciones | `Dirigida a Culiacán` |

---

## 🔧 Fórmula para Generar URLs (Columna G)

Copia esta fórmula en la celda **G2** (primera fila de datos):

```excel
=IF(A2="","",
  CONCATENATE(
    F2,
    "?utm_source=", B2,
    "&utm_medium=", C2,
    "&utm_campaign=", A2,
    IF(D2<>"", CONCATENATE("&utm_content=", D2), ""),
    IF(E2<>"", CONCATENATE("&utm_term=", E2), "")
  )
)
```

### ¿Qué hace esta fórmula?

1. Verifica si hay una campaña definida en la columna A
2. Combina la URL base (F) con los parámetros UTM
3. Incluye `utm_content` solo si está presente
4. Incluye `utm_term` solo si está presente
5. Genera la URL completa automáticamente

### Cómo usarla:

1. Copia la fórmula en **G2**
2. Arrastra hacia abajo para aplicar a todas las filas
3. La URL se genera automáticamente al llenar las columnas A-F

---

## 📝 Convenciones de Nomenclatura

### utm_source (Fuente)

Usa nombres consistentes y en minúsculas:

```
facebook
instagram
google
linkedin
twitter
youtube
tiktok
whatsapp
email
newsletter
blog
partner_nombre
influencer_nombre
```

### utm_medium (Medio)

Clasifica el tipo de tráfico:

```
cpc          → Anuncios de pago por click
social       → Posts orgánicos en redes sociales
email        → Email marketing
referral     → Referidos
organic      → Búsqueda orgánica
display      → Banners publicitarios
affiliate    → Afiliados
influencer   → Marketing de influencers
```

### utm_campaign (Campaña)

Formato recomendado: `objetivo_mes_año`

```
lanzamiento_enero_2025
promocion_black_friday_2024
webinar_gestion_mesas_feb
referidos_q1_2025
```

### utm_content (Contenido)

Formato: `tipo_descripcion`

```
video_demo
video_testimonial
imagen_hero
imagen_precios
carrusel_beneficios
carrusel_planes
cta_azul
cta_amarillo
headline_corto
headline_largo
```

### utm_term (Término)

Solo para búsquedas de pago (Google Ads):

```
pos_restaurante
menu_digital_qr
sistema_gestion_restaurante
punto_venta_restaurante
```

---

## 📊 Hoja 2: "Convenciones"

Crea una segunda hoja con valores predefinidos para mantener consistencia:

### Columna A: Fuentes Aprobadas
```
facebook
instagram
google
twitter
linkedin
youtube
email
whatsapp
blog
```

### Columna B: Medios Aprobados
```
cpc
social
email
referral
organic
display
affiliate
influencer
```

### Columna C: Estados
```
Activa
Pausada
Completada
Pendiente
```

---

## 📊 Hoja 3: "Resultados" (Opcional)

Para trackear resultados manualmente si aún no tienes dashboard automatizado:

| Campaña | Fuente | Clicks | Leads | CPL | Conv % | ROI |
|---------|--------|--------|-------|-----|--------|-----|
| enero_2025 | facebook | 2,500 | 125 | $120 | 5% | 318% |

---

## 🎨 Formato y Validación de Datos

### Validación en columnas B, C, L

Para evitar errores de tipeo, configura validación de datos:

1. Selecciona toda la columna B (Fuente)
2. Ve a **Datos > Validación de datos**
3. Criterios: **Lista de un rango**
4. Rango: `Convenciones!A:A`
5. Repite para columna C con `Convenciones!B:B`
6. Repite para columna L con `Convenciones!C:C`

### Formato condicional para Estado (Columna L)

1. Selecciona columna L
2. **Formato > Formato condicional**
3. Regla 1: Si texto contiene "Activa" → Fondo verde claro
4. Regla 2: Si texto contiene "Pausada" → Fondo amarillo
5. Regla 3: Si texto contiene "Completada" → Fondo gris

---

## 📋 Template Pre-poblado

Aquí hay 10 filas de ejemplo para empezar:

| Campaña | utm_source | utm_medium | utm_content | utm_term | URL Base | Estado |
|---------|------------|------------|-------------|----------|----------|--------|
| enero_2025 | facebook | cpc | video_demo | | https://easyorder.mx | Activa |
| enero_2025 | facebook | cpc | imagen_hero | | https://easyorder.mx | Activa |
| enero_2025 | facebook | cpc | carrusel_beneficios | | https://easyorder.mx | Pausada |
| enero_2025 | instagram | social | stories_restaurante | | https://easyorder.mx | Activa |
| enero_2025 | instagram | influencer | chef_maria | | https://easyorder.mx | Activa |
| newsletter_enero | email | email | cta_superior | | https://easyorder.mx | Activa |
| newsletter_enero | email | email | cta_inferior | | https://easyorder.mx | Activa |
| google_ads_pos | google | cpc | headline_corto | pos+restaurante | https://easyorder.mx | Activa |
| google_ads_pos | google | cpc | headline_largo | menu+digital | https://easyorder.mx | Activa |
| referidos_q1 | whatsapp | referral | mensaje_automatico | | https://easyorder.mx | Activa |

---

## 🔗 Acortadores de URL (Opcional)

Para URLs más limpias en redes sociales, usa acortadores:

### Bit.ly (Recomendado)
- ✅ Tracking propio
- ✅ Personalización de URLs
- ✅ Analytics integrado
- 🔗 https://bitly.com

### Rebrandly
- ✅ Dominio personalizado
- ✅ QR codes incluidos
- 🔗 https://www.rebrandly.com

### TinyURL
- ✅ Gratis
- ✅ Simple
- 🔗 https://tinyurl.com

### ⚠️ Importante:
Siempre acorta la URL **DESPUÉS** de agregar los parámetros UTM, no antes. Así mantienes el tracking.

**Correcto:**
```
1. URL completa: https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025
2. Acortar: https://bit.ly/eo-fb-enero
```

**Incorrecto:**
```
1. Acortar: https://bit.ly/easyorder
2. Agregar UTM: ❌ (Ya no funciona)
```

---

## 📱 Herramientas para Generar URLs Manualmente

Si prefieres herramientas web:

### 1. Campaign URL Builder de Google
🔗 https://ga-dev-tools.google/ga4/campaign-url-builder/

**Ventajas:**
- Oficial de Google
- Validación automática
- Genera para GA4

### 2. UTM.io
🔗 https://utm.io

**Ventajas:**
- Más visual
- Guarda historial
- Chrome extension

---

## 🚀 Flujo de Trabajo Recomendado

### 1. Planificación (Lunes)
```
Marketing Manager:
- Crea filas para nuevas campañas
- Define presupuestos y fechas
- Asigna responsables
```

### 2. Ejecución (Martes-Viernes)
```
Social Media Manager:
- Copia URLs de la columna G
- Pega en anuncios de Facebook/Instagram
- Opcional: Acorta con Bit.ly y guarda en columna H
```

### 3. Seguimiento (Diario)
```
Data Analyst:
- Revisa métricas en Facebook Events Manager
- Revisa métricas en Google Analytics
- Actualiza hoja "Resultados" (si aplica)
```

### 4. Análisis (Semanal/Mensual)
```
Todo el equipo:
- Compara rendimiento por campaña
- Identifica mejores fuentes/contenidos
- Ajusta presupuestos en columna K
- Pausa campañas con mal ROI (columna L)
```

---

## 📊 Fórmulas Avanzadas (Opcional)

### Calcular CPL (Costo Por Lead) automáticamente

Si agregas columnas para Clicks y Leads:

```excel
=IF(O2=0, "N/A", K2/O2)
```

Donde:
- K2 = Presupuesto
- O2 = Leads generados

### Semáforo de Performance

```excel
=IF(P2="N/A", "⚪",
  IF(P2<150, "🟢",
    IF(P2<250, "🟡", "🔴")))
```

Donde P2 es el CPL:
- 🟢 Verde: CPL < $150
- 🟡 Amarillo: CPL entre $150-$250
- 🔴 Rojo: CPL > $250
- ⚪ Blanco: Sin datos

---

## 📤 Compartir con el Equipo

### Permisos recomendados:

| Rol | Permiso | Puede hacer |
|-----|---------|-------------|
| Marketing Manager | Editor | Crear/editar/eliminar campañas |
| Social Media Manager | Editor | Ver y copiar URLs, marcar como usadas |
| Data Analyst | Comentador | Ver todo, agregar comentarios |
| CEO/Gerente | Visualizador | Solo ver resultados |

### Cómo compartir:
1. Click en "Compartir" (arriba derecha)
2. Agregar emails
3. Seleccionar nivel de permiso
4. ✅ "Notificar a las personas" para avisar al equipo

---

## 🔄 Mantenimiento

### Cada semana:
- [ ] Revisar campañas vencidas (columna J)
- [ ] Marcar completadas o renovar fechas
- [ ] Archivar campañas antiguas en otra hoja

### Cada mes:
- [ ] Exportar backup (.xlsx)
- [ ] Limpiar campañas completadas hace +3 meses
- [ ] Revisar convenciones (agregar nuevas fuentes/contenidos)

---

## 🎓 Recursos Adicionales

### Videos tutoriales recomendados:
- 📺 "Google Analytics UTM Parameters" - Measureschool
- 📺 "Campaign Tracking with UTM Codes" - Loves Data

### Artículos:
- 📄 Guía oficial de Google sobre UTM
- 📄 Best practices de HubSpot para UTM tracking

---

## 💡 Tips y Mejores Prácticas

### ✅ DO (Haz esto):
- Usa siempre minúsculas (mejor `facebook` que `Facebook`)
- Sé consistente con la nomenclatura
- Documenta campañas especiales en la columna Notas
- Revisa URLs antes de publicar (prueba que funcionen)

### ❌ DON'T (No hagas esto):
- No uses espacios (usa guiones bajos: `video_demo` no `video demo`)
- No cambies UTM a mitad de campaña (crea nueva fila)
- No uses caracteres especiales raros (solo letras, números, guiones)
- No abrevies demasiado (`fb` es menos claro que `facebook`)

---

## 🏁 Checklist: Primera Configuración

- [ ] Crear Google Sheet con columnas A-M
- [ ] Agregar fórmula en columna G
- [ ] Crear hoja "Convenciones"
- [ ] Configurar validación de datos
- [ ] Aplicar formato condicional
- [ ] Poblar primeras 10 filas de ejemplo
- [ ] Compartir con equipo
- [ ] Capacitar al equipo (mostrar cómo copiar URLs)
- [ ] Definir responsable de mantenimiento

---

## 📞 Preguntas Frecuentes

### ¿Puedo usar el mismo utm_campaign para diferentes fuentes?
✅ **Sí.** Por ejemplo, `enero_2025` puede usarse en Facebook, Instagram y Google.

### ¿Cuántas variantes de contenido debo probar?
💡 **2-3 por campaña.** Más de 5 puede ser difícil de analizar.

### ¿Cada anuncio necesita su propia URL?
✅ **Sí, idealmente.** Así sabes exactamente qué anuncio convierte mejor.

### ¿Puedo cambiar un parámetro UTM después de publicar?
⚠️ **Sí, pero cuidado.** Los datos históricos usarán el UTM viejo. Mejor crear nueva fila.

### ¿Necesito utm_term si no uso Google Ads?
❌ **No.** Déjalo vacío. Es solo para búsquedas de pago.

---

## 🔗 Link de Template Listo para Usar

👉 **Próximamente:** Link a Google Sheet template público que puedes copiar

Por ahora, copia la estructura de este documento y crea tu propio Sheet.

---

**Documento creado:** 2024-11-13
**Última actualización:** 2024-11-13
**Versión:** 1.0
**Mantenido por:** Equipo de Marketing EasyOrder


