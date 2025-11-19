# 📊 Análisis del Sistema de Analítica - EasyOrder Landing Page

**Fecha:** 13 de Noviembre, 2024
**Analizado por:** Cursor AI Assistant
**URL de ejemplo:** `https://easyorder.mx/?utm_source=facebook&utm_medium=social&utm_campaign=post_promocion_enero`

---

## 🎯 Resumen Ejecutivo

### ✅ **Implementaciones Actuales Detectadas**

El sistema actualmente cuenta con **múltiples plataformas de analítica implementadas**, pero **NO está capturando parámetros UTM** para atribuir conversiones a campañas específicas.

#### Plataformas Implementadas:
1. ✅ **Facebook Pixel** (2 pixels configurados)
2. ✅ **Google Analytics 4** (GA4)
3. ✅ **Facebook Conversions API** (Server-Side Tracking)
4. ✅ **Meta Signals Gateway** (CloudBridge)
5. ✅ **Sistema de User ID persistente**
6. ✅ **Sistema de Session Tracking**

### ❌ **Problema Crítico Identificado**

**NO existe captura ni almacenamiento de parámetros UTM** (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`) de URLs como:

```
https://easyorder.mx/?utm_source=facebook&utm_medium=social&utm_campaign=post_promocion_enero
```

**Impacto:** Actualmente **NO pueden identificar qué campañas generan más conversiones o interacciones**, a pesar de tener el tracking de eventos implementado.

---

## 🔍 Análisis Detallado del Sistema Actual

### 1. **Facebook Pixel - Implementación Dual**

**Archivos:**
- `src/lib/facebook-pixel.ts` (líneas 1-463)
- `src/components/FacebookPixel.tsx` (líneas 1-82)

**Pixels Configurados:**
```javascript
FB_PIXEL_ID_1 = "1070934041749098"
FB_PIXEL_ID_2 = "1384355869971933"
```

**Eventos Rastreados:**

| Evento | Descripción | Valor Asignado | Archivo |
|--------|-------------|----------------|---------|
| `PageView` | Vista de página | N/A | FacebookPixel.tsx:20-22 |
| `Lead` | Formulario de demo completado | $100 MXN | facebook-pixel.ts:287-320 |
| `Contact` | Formulario de contacto | $50-75 MXN | facebook-pixel.ts:323-339 |
| `ViewContent` | Vista de plan de precios | Variable según plan | facebook-pixel.ts:342-355 |
| `InitiateCheckout` | Click en botón de plan | Variable según plan | facebook-pixel.ts:358-377 |
| `StartTrial` | Inicio de prueba gratuita | $0 (LTV: $4,188) | facebook-pixel.ts:380-388 |
| `ScrollDepth` | Milestone de scroll (25%, 50%, 75%, 100%) | N/A | facebook-pixel.ts:391-396 |
| `VideoPlay` | Reproducción de video | N/A | facebook-pixel.ts:399-404 |
| `FAQClick` | Interacción con FAQ | N/A | facebook-pixel.ts:407-412 |
| `WhatsAppClick` | Click en WhatsApp | $75 MXN | facebook-pixel.ts:415-427 |
| `CTAClick` | Click en Call-to-Action | N/A | facebook-pixel.ts:438-444 |
| `Navigation` | Navegación entre secciones | N/A | facebook-pixel.ts:447-452 |
| `TimeOnPage` | Tiempo en página (30s, 60s, 120s) | N/A | facebook-pixel.ts:455-462 |

**Características Avanzadas:**
- ✅ **Advanced Matching** con datos de usuario (email, phone, firstName, lastName)
- ✅ **Event ID** para deduplicación con Conversions API
- ✅ **User ID persistente** en localStorage
- ✅ **Session ID** con expiración de 30 minutos
- ✅ **Cookies** _fbp y _fbc capturadas

---

### 2. **Facebook Conversions API (Server-Side)**

**Archivos:**
- `src/lib/facebook-conversions-api.ts` (líneas 1-273)
- `src/app/api/facebook-conversions/route.ts` (líneas 1-101)

**Endpoint:** `POST /api/facebook-conversions`

**Función:**
- Envía eventos desde el servidor a Facebook
- Mejora Event Match Quality (EMQ) a 9.5/10
- Evita bloqueo por ad blockers
- Hashea datos de usuario con SHA-256
- Captura IP y User-Agent del servidor

**Datos Capturados:**
```typescript
{
  email: "hasheado",
  phone: "hasheado",
  firstName: "hasheado",
  lastName: "hasheado",
  clientIpAddress: "desde servidor",
  clientUserAgent: "desde servidor",
  fbc: "facebook click ID",
  fbp: "facebook browser ID",
  country: "mx" (por defecto)
}
```

**❌ NO captura parámetros UTM**

---

### 3. **Google Analytics 4 (GA4)**

**Archivos:**
- `src/lib/gtag.ts` (líneas 1-65)
- `src/components/GoogleAnalytics.tsx` (líneas 1-46)
- `src/lib/analytics.ts` (líneas 1-137)

**Tracking ID:** `G-K7QHW7RJ6S`

**Eventos Rastreados:**

| Categoría | Evento | Etiqueta | Archivo |
|-----------|--------|----------|---------|
| User Interaction | navigation | nombre de sección | analytics.ts:12-21 |
| Video | play | ID del video | analytics.ts:24-33 |
| FAQ | faq_click | categoría + pregunta | analytics.ts:36-45 |
| Social Proof | view_testimonial | nombre testimonial | analytics.ts:48-54 |
| Downloads | download | tipo de archivo | analytics.ts:57-63 |
| Engagement | time_on_page | página | analytics.ts:66-76 |
| Engagement | scroll | porcentaje | analytics.ts:79-86 |
| CTA | cta_click | nombre + ubicación | analytics.ts:89-98 |
| Engagement | view_item | Plan + precio | analytics.ts:101-117 |
| Engagement | begin_checkout | Prueba gratuita | analytics.ts:120-136 |

**Características:**
- ✅ Tracking automático de PageView en cambio de ruta
- ✅ Enhanced Ecommerce para planes
- ✅ Categorización de eventos

**❌ NO captura parámetros UTM manualmente** (GA4 los captura automáticamente pero no los vincula con eventos custom)

---

### 4. **Meta Signals Gateway (CloudBridge)**

**Archivo:** `src/lib/signals-gateway.ts`

**Gateway ID:** `6792880440803059747`
**Host:** `https://meta-api-routing.easyorder.mx/`

**Implementación:**
```javascript
cbq('setHost', 'https://meta-api-routing.easyorder.mx/');
cbq('init', '6792880440803059747');
cbq('track', 'PageView');
```

**Función:**
- Routing inteligente de eventos a través de CloudFront
- Bypass de ad blockers
- Mayor confiabilidad en el tracking

---

### 5. **Sistema de User Session**

**Archivo:** `src/lib/user-session.ts` (líneas 1-117)

**Funcionalidades:**

#### User ID Persistente
- **Almacenamiento:** localStorage
- **Key:** `easyorder_user_id`
- **Formato:** `user_{timestamp}_{random}`
- **Duración:** Permanente (hasta que el usuario limpie localStorage)

#### Session ID
- **Almacenamiento:** sessionStorage
- **Key:** `easyorder_session_id`
- **Formato:** `session_{timestamp}_{random}`
- **Duración:** 30 minutos de inactividad

#### User Data (Advanced Matching)
- **Almacenamiento:** localStorage
- **Key:** `easyorder_user_data`
- **Datos guardados:** email, phone, firstName, lastName
- **Uso:** Advanced Matching en eventos futuros

**❌ NO almacena parámetros UTM de la primera visita**

---

### 6. **Tracking de Engagement**

**Archivo:** `src/hooks/useScrollTracking.ts` (líneas 1-64)

**Milestones Rastreados:**
- 25% de scroll
- 50% de scroll
- 75% de scroll
- 90% de scroll
- 100% de scroll

**Envía a:**
- Google Analytics (trackScrollDepth)
- Facebook Pixel (trackFBScrollMilestone)
- Signals Gateway (trackCBQScrollDepth)

---

## 🚨 **OPORTUNIDADES DE MEJORA CRÍTICAS**

### 1. ❌ **Falta Captura de Parámetros UTM**

**Problema:**
Cuando un usuario llega desde una campaña como:
```
https://easyorder.mx/?utm_source=facebook&utm_medium=social&utm_campaign=post_promocion_enero
```

El sistema **NO captura** estos parámetros, por lo que **NO pueden responder preguntas como:**
- ¿Qué campaña de Facebook genera más leads?
- ¿Qué fuente de tráfico tiene mejor tasa de conversión?
- ¿Qué medio (social/cpc/email) es más efectivo?
- ¿Qué contenido específico (utm_content) genera más interés?

**Solución Recomendada:**

#### A. Crear hook `useUTMTracking.ts`
```typescript
// src/hooks/useUTMTracking.ts
import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export const useUTMTracking = () => {
  const searchParams = useSearchParams()

  useEffect(() => {
    // Capturar parámetros UTM
    const utmParams = {
      utm_source: searchParams.get('utm_source'),
      utm_medium: searchParams.get('utm_medium'),
      utm_campaign: searchParams.get('utm_campaign'),
      utm_term: searchParams.get('utm_term'),
      utm_content: searchParams.get('utm_content'),
      referrer: document.referrer,
      landingPage: window.location.pathname,
      timestamp: new Date().toISOString()
    }

    // Solo guardar si hay al menos un parámetro UTM
    if (Object.values(utmParams).some(val => val !== null && val !== '')) {
      // Guardar en localStorage (primera visita)
      const existingUTM = localStorage.getItem('easyorder_first_utm')
      if (!existingUTM) {
        localStorage.setItem('easyorder_first_utm', JSON.stringify(utmParams))
      }

      // Guardar en sessionStorage (visita actual)
      sessionStorage.setItem('easyorder_current_utm', JSON.stringify(utmParams))

      // Enviar evento a Facebook Pixel
      if (window.fbq) {
        window.fbq('trackCustom', 'CampaignLanding', utmParams)
      }

      // Enviar evento a Google Analytics
      if (window.gtag) {
        window.gtag('event', 'campaign_landing', utmParams)
      }
    }
  }, [searchParams])
}
```

#### B. Modificar `trackDemoFormSubmit` para incluir UTM
```typescript
// En src/lib/facebook-pixel.ts
export const trackDemoFormSubmit = (data: {
  businessName: string;
  email: string;
  phone: string;
  interests: string;
  monthlyOrders: string;
  referralSource: string;
  eventId?: string;
}) => {
  // Obtener UTM params guardados
  const firstUTM = localStorage.getItem('easyorder_first_utm')
  const currentUTM = sessionStorage.getItem('easyorder_current_utm')

  const utmData = currentUTM ? JSON.parse(currentUTM) :
                  firstUTM ? JSON.parse(firstUTM) : {}

  trackFBEvent(
    "Lead",
    {
      content_name: "Demo Form Submission",
      content_category: "Demo Request",
      value: 100,
      currency: "MXN",
      predicted_ltv: 4188,
      status: true,
      // AGREGAR DATOS UTM
      ...utmData
    },
    data.eventId
  );
}
```

---

### 2. ❌ **Falta Dashboard de Reportes**

**Problema:**
Los datos se envían a Facebook y Google, pero:
- No hay visualización unificada de métricas
- No pueden comparar rendimiento entre campañas
- Dependen completamente de plataformas externas

**Solución Recomendada:**

#### Implementar endpoint para guardar eventos
```typescript
// src/app/api/analytics/route.ts
export async function POST(request: NextRequest) {
  const { event, properties, userId, sessionId } = await request.json()

  // Guardar en base de datos (ej: Supabase, MongoDB, PostgreSQL)
  await saveEvent({
    event,
    properties,
    userId,
    sessionId,
    timestamp: new Date(),
    // UTM params
    utm_source: properties.utm_source,
    utm_medium: properties.utm_medium,
    utm_campaign: properties.utm_campaign,
  })

  return NextResponse.json({ success: true })
}
```

#### Dashboard de métricas (opcional)
- Total de leads por campaña
- Tasa de conversión por fuente
- Valor promedio por canal
- Embudo de conversión

---

### 3. ❌ **No hay seguimiento de eventos de rechazo**

**Eventos que NO se rastrean pero deberían:**
- Formulario abandonado (usuario completó paso 1 pero no paso 2)
- Scroll back (usuario volvió hacia arriba después de ver precios)
- Exit intent (usuario está a punto de cerrar la página)
- Tiempo en sección de precios vs otras secciones
- Clicks en elementos no interactivos (frustración)

---

### 4. ❌ **Falta A/B Testing**

**Oportunidades:**
- Probar diferentes CTAs
- Probar diferentes propuestas de valor en Hero
- Probar diferentes estructuras de precios
- Probar formulario de 1 paso vs 2 pasos

**Herramientas sugeridas:**
- Google Optimize (gratuito)
- Vercel Edge Middleware para A/B testing
- PostHog (open source)

---

### 5. ⚠️ **Falta validación de Event Match Quality (EMQ)**

**Problema:**
Aunque implementan Conversions API, no hay:
- Script de verificación de EMQ
- Monitoreo de deduplicación de eventos
- Alertas si EMQ cae por debajo de 8.0

**Solución:**
```bash
# Verificar EMQ en Facebook Events Manager
# URL: https://business.facebook.com/events_manager2/list/pixel/{PIXEL_ID}/test_events
```

---

## 📊 **Resumen de Capacidades vs Necesidades**

| Capacidad | Estado | Prioridad | Impacto |
|-----------|--------|-----------|---------|
| **Captura de parámetros UTM** | ❌ Falta | 🔴 CRÍTICA | ALTO |
| **Atribución de conversiones a campañas** | ❌ Falta | 🔴 CRÍTICA | ALTO |
| Facebook Pixel | ✅ Implementado | - | - |
| Google Analytics | ✅ Implementado | - | - |
| Conversions API | ✅ Implementado | - | - |
| Advanced Matching | ✅ Implementado | - | - |
| User ID persistente | ✅ Implementado | - | - |
| Session tracking | ✅ Implementado | - | - |
| **Dashboard de reportes propio** | ❌ Falta | 🟡 Media | Medio |
| **Eventos de abandono** | ❌ Falta | 🟡 Media | Medio |
| **A/B Testing** | ❌ Falta | 🟢 Baja | Alto |
| **Validación de EMQ** | ❌ Falta | 🟡 Media | Medio |

---

## 🎯 **Preguntas que ACTUALMENTE NO se pueden responder**

### Con el sistema actual:
❌ ¿Qué campaña de Facebook genera más leads?
❌ ¿Qué fuente de tráfico (Facebook/Google/Instagram) tiene mejor ROI?
❌ ¿Qué anuncio específico (utm_content) es más efectivo?
❌ ¿Qué keywords (utm_term) generan mejores conversiones?
❌ ¿Cuál es el customer journey típico desde la primera visita hasta conversión?
❌ ¿Cuántos touchpoints necesita un usuario promedio antes de convertir?

### Lo que SÍ se puede ver (en plataformas externas):
✅ Total de eventos enviados a Facebook/Google
✅ Número de PageViews, Leads, Contacts
✅ Datos demográficos (edad, género, ubicación) en Facebook Insights
✅ Comportamiento en sitio (Google Analytics)
✅ Event Match Quality en Facebook Events Manager

---

## 🔧 **Recomendaciones de Implementación**

### **FASE 1: Crítica (Implementar YA)** 🔴
1. ✅ **Crear `useUTMTracking` hook**
   - Captura automática de parámetros UTM
   - Almacenamiento en localStorage (first touch)
   - Almacenamiento en sessionStorage (last touch)
   - Envío a Facebook y Google

2. ✅ **Modificar eventos de conversión**
   - Incluir datos UTM en `trackDemoFormSubmit`
   - Incluir datos UTM en `trackContactFormSubmit`
   - Incluir datos UTM en `trackPlanCheckout`

3. ✅ **Integrar en página principal**
   ```tsx
   // src/app/page.tsx
   import { useUTMTracking } from '@/hooks/useUTMTracking'

   export default function HomePage() {
     useUTMTracking() // ← Agregar aquí
     // ...resto del código
   }
   ```

### **FASE 2: Importante (1-2 semanas)** 🟡
1. Crear endpoint `/api/analytics` para guardar eventos
2. Implementar base de datos (Supabase/MongoDB)
3. Crear queries para reportes básicos

### **FASE 3: Mejoras (1-2 meses)** 🟢
1. Implementar dashboard de analytics propio
2. Configurar A/B testing
3. Implementar eventos de abandono
4. Alertas automáticas de anomalías

---

## 📈 **Impacto Esperado de las Mejoras**

### Con captura de UTM:
- ✅ **ROI medible por campaña**
- ✅ **Optimización basada en datos**
- ✅ **Identificación de mejores canales**
- ✅ **Reducción de costo por lead**
- ✅ **Escalabilidad informada**

### KPIs que se podrán medir:
```
Leads por campaña = COUNT(leads WHERE utm_campaign = 'X')
Costo por Lead (CPL) = Gasto en campaña / Leads de campaña
Tasa de conversión = (Leads / Visitantes) * 100
ROI por canal = (Ingresos - Costos) / Costos * 100
```

---

## 🔗 **Archivos Clave para Modificar**

### Para implementar captura de UTM:
```
src/
├── hooks/
│   └── useUTMTracking.ts          ← CREAR
├── lib/
│   ├── facebook-pixel.ts          ← MODIFICAR (líneas 287-320)
│   ├── gtag.ts                    ← MODIFICAR (líneas 34-41)
│   └── user-session.ts            ← OPCIONAL (agregar getUTMData)
├── app/
│   ├── page.tsx                   ← MODIFICAR (agregar hook)
│   └── api/
│       └── analytics/
│           └── route.ts           ← CREAR (opcional)
└── components/
    └── sections/
        ├── DemoFormProgressive.tsx  ← MODIFICAR (incluir UTM en submit)
        └── DemoForm.tsx             ← MODIFICAR (incluir UTM en submit)
```

---

## 🎓 **Ejemplo de Cómo Funcionaría**

### Escenario: Usuario llega desde Facebook

#### 1. **Usuario hace click en anuncio de Facebook**
```
https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=video_restaurante
```

#### 2. **useUTMTracking captura parámetros**
```javascript
{
  utm_source: "facebook",
  utm_medium: "cpc",
  utm_campaign: "enero_2025",
  utm_content: "video_restaurante",
  landingPage: "/",
  timestamp: "2025-01-15T10:30:00Z"
}
```

#### 3. **Usuario navega el sitio**
- PageView → Enviado con UTM params
- Scroll 50% → Enviado con UTM params
- Click en "Ver Precios" → Enviado con UTM params

#### 4. **Usuario completa formulario de demo**
```javascript
trackDemoFormSubmit({
  businessName: "Restaurante El Sabor",
  email: "contacto@elsabor.com",
  // ...otros datos
  // UTM params se agregan automáticamente:
  utm_source: "facebook",
  utm_medium: "cpc",
  utm_campaign: "enero_2025",
  utm_content: "video_restaurante"
})
```

#### 5. **En Facebook Events Manager verás:**
```
Lead #12345
- Campaña: enero_2025
- Fuente: facebook
- Medio: cpc
- Contenido: video_restaurante
- Valor: $100 MXN
- LTV predicho: $4,188 MXN
```

#### 6. **Ahora puedes responder:**
✅ La campaña "enero_2025" generó 45 leads
✅ El contenido "video_restaurante" convierte 23% mejor que "imagen_menu"
✅ Facebook CPC tiene CPL de $150 vs Google CPC de $280
✅ ROI de campaña "enero_2025": 340%

---

## 🏁 **Conclusión**

### Sistema Actual: ⭐⭐⭐☆☆ (3/5)
- ✅ **Fortalezas:**
  - Tracking robusto con múltiples plataformas
  - Conversions API implementada
  - Advanced Matching configurado
  - User ID persistente

- ❌ **Debilidades:**
  - **NO captura parámetros UTM** (CRÍTICO)
  - No hay atribución de campañas
  - Dependencia total de plataformas externas
  - Sin datos históricos propios

### Sistema Ideal: ⭐⭐⭐⭐⭐ (5/5)
- ✅ Todo lo actual +
- ✅ Captura y almacenamiento de UTM
- ✅ Atribución multi-touch
- ✅ Dashboard propio de analytics
- ✅ A/B testing integrado
- ✅ Predicción de conversiones con ML

### **Siguiente Paso Recomendado:**
👉 **Implementar captura de parámetros UTM (FASE 1)** antes de escalar campañas de marketing

**Tiempo estimado:** 2-4 horas de desarrollo
**ROI esperado:** Inmediato (mejora en toma de decisiones)

---

## 📞 **Contacto para Implementación**

Si necesitas ayuda para implementar estas mejoras:
1. Puedo generar el código completo del hook `useUTMTracking`
2. Puedo modificar los archivos necesarios
3. Puedo crear el sistema de base de datos para analytics propio

¿Deseas que implemente la **FASE 1** ahora?

---

**Documento generado:** 2024-11-13
**Versión:** 1.0
**Última actualización:** 2024-11-13

