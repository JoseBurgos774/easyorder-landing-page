# 📊 Flujo de Tracking: Actual vs Ideal

## 🔴 FLUJO ACTUAL (Sin captura de UTM)

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  USUARIO HACE CLICK EN ANUNCIO DE FACEBOOK                         │
│  https://easyorder.mx/?utm_source=facebook&                        │
│                        utm_medium=cpc&                              │
│                        utm_campaign=enero_2025                      │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  LANDING PAGE SE CARGA                                              │
│                                                                     │
│  ✅ Facebook Pixel se dispara                                       │
│  ✅ Google Analytics se dispara                                     │
│  ❌ Parámetros UTM NO se capturan ni guardan                       │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  USUARIO NAVEGA EL SITIO                                            │
│                                                                     │
│  • Scroll 50% → ✅ Evento enviado (SIN UTM)                         │
│  • Click "Ver Precios" → ✅ Evento enviado (SIN UTM)               │
│  • Video Play → ✅ Evento enviado (SIN UTM)                         │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  USUARIO COMPLETA FORMULARIO DE DEMO                                │
│                                                                     │
│  Datos enviados:                                                    │
│  {                                                                  │
│    businessName: "Restaurante El Sabor",                           │
│    email: "contacto@elsabor.com",                                  │
│    phone: "6671234567",                                            │
│    value: 100,                                                     │
│    currency: "MXN"                                                 │
│    ❌ utm_source: NO INCLUIDO                                      │
│    ❌ utm_medium: NO INCLUIDO                                      │
│    ❌ utm_campaign: NO INCLUIDO                                    │
│  }                                                                  │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  EN FACEBOOK EVENTS MANAGER VERÁS                                   │
│                                                                     │
│  Lead #12345                                                        │
│  • Valor: $100 MXN                                                  │
│  • Email: con***@elsabor.com                                       │
│  • LTV predicho: $4,188                                            │
│  ❌ Campaña: DESCONOCIDA                                           │
│  ❌ Fuente: DESCONOCIDA                                            │
│  ❌ Medio: DESCONOCIDO                                             │
│                                                                     │
│  ❓ No sabes de qué campaña vino este lead                         │
│  ❓ No sabes qué anuncio generó esta conversión                    │
│  ❓ No puedes calcular ROI por campaña                             │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## ✅ FLUJO IDEAL (Con captura de UTM)

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  USUARIO HACE CLICK EN ANUNCIO DE FACEBOOK                         │
│  https://easyorder.mx/?utm_source=facebook&                        │
│                        utm_medium=cpc&                              │
│                        utm_campaign=enero_2025&                     │
│                        utm_content=video_restaurante                │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  LANDING PAGE SE CARGA                                              │
│                                                                     │
│  ✅ Facebook Pixel se dispara                                       │
│  ✅ Google Analytics se dispara                                     │
│  ✅ useUTMTracking hook captura parámetros UTM                     │
│                                                                     │
│  Guardado en localStorage (primera visita):                         │
│  {                                                                  │
│    utm_source: "facebook",                                         │
│    utm_medium: "cpc",                                              │
│    utm_campaign: "enero_2025",                                     │
│    utm_content: "video_restaurante",                               │
│    landingPage: "/",                                               │
│    timestamp: "2025-01-15T10:30:00Z"                               │
│  }                                                                  │
│                                                                     │
│  ✅ Evento "CampaignLanding" enviado a Facebook                    │
│  ✅ Evento "campaign_landing" enviado a Google                     │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  USUARIO NAVEGA EL SITIO                                            │
│                                                                     │
│  • Scroll 50% → ✅ Evento enviado CON UTM                           │
│    {                                                                │
│      event: "ScrollDepth",                                         │
│      scroll_percentage: 50,                                        │
│      utm_source: "facebook",                                       │
│      utm_campaign: "enero_2025"                                    │
│    }                                                                │
│                                                                     │
│  • Click "Ver Precios" → ✅ Evento enviado CON UTM                 │
│  • Video Play → ✅ Evento enviado CON UTM                           │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  USUARIO COMPLETA FORMULARIO DE DEMO                                │
│                                                                     │
│  Datos enviados:                                                    │
│  {                                                                  │
│    businessName: "Restaurante El Sabor",                           │
│    email: "contacto@elsabor.com",                                  │
│    phone: "6671234567",                                            │
│    value: 100,                                                     │
│    currency: "MXN",                                                │
│    ✅ utm_source: "facebook",                                      │
│    ✅ utm_medium: "cpc",                                           │
│    ✅ utm_campaign: "enero_2025",                                  │
│    ✅ utm_content: "video_restaurante"                             │
│  }                                                                  │
│                                                                     │
│  ✅ Evento "Lead" enviado con contexto completo                    │
│  ✅ Conversions API recibe los mismos datos                        │
│                                                                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│  EN FACEBOOK EVENTS MANAGER VERÁS                                   │
│                                                                     │
│  Lead #12345                                                        │
│  • Valor: $100 MXN                                                  │
│  • Email: con***@elsabor.com                                       │
│  • LTV predicho: $4,188                                            │
│  ✅ Campaña: enero_2025                                            │
│  ✅ Fuente: facebook                                               │
│  ✅ Medio: cpc                                                     │
│  ✅ Contenido: video_restaurante                                   │
│                                                                     │
│  ✅ Sabes exactamente de qué campaña vino                          │
│  ✅ Sabes qué anuncio específico generó el lead                    │
│  ✅ Puedes calcular ROI por campaña                                │
│  ✅ Puedes optimizar presupuesto basado en datos                   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 COMPARACIÓN LADO A LADO

```
┌──────────────────────────────┬──────────────────────────────────┐
│        FLUJO ACTUAL          │         FLUJO IDEAL              │
│        (Sin UTM)             │         (Con UTM)                │
├──────────────────────────────┼──────────────────────────────────┤
│                              │                                  │
│  👤 Usuario llega al sitio   │  👤 Usuario llega al sitio       │
│                              │                                  │
│  ❌ UTM se pierde            │  ✅ UTM se captura y guarda      │
│                              │                                  │
│  📊 Eventos sin contexto     │  📊 Eventos con contexto         │
│                              │                                  │
│  🤷 No sabes de dónde vino   │  ✅ Sabes origen exacto          │
│                              │                                  │
│  💰 Lead sin atribución      │  💰 Lead atribuido a campaña     │
│                              │                                  │
│  ❓ ROI imposible calcular   │  ✅ ROI calculable por campaña   │
│                              │                                  │
│  ⚠️ Optimización a ciegas    │  ✅ Optimización basada en datos │
│                              │                                  │
└──────────────────────────────┴──────────────────────────────────┘
```

---

## 🎯 EJEMPLO CONCRETO: Tracking de un Lead

### Escenario: Juan llega desde Facebook

#### SIN CAPTURA DE UTM ❌

```
1. Juan ve anuncio en Facebook
   └─> Click en: "Campaña Enero 2025 - Video Restaurante"

2. Llega a: https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025
   └─> UTM se ignora ❌

3. Navega el sitio
   └─> Eventos: PageView, Scroll, Click (sin contexto de campaña)

4. Completa formulario
   └─> Lead registrado pero SIN SABER de qué campaña vino

5. En Facebook Events Manager:
   ┌────────────────────────────────┐
   │ Lead #45632                    │
   │ Valor: $100                    │
   │ Campaña: ❓ DESCONOCIDA        │
   └────────────────────────────────┘

6. PROBLEMA:
   • No sabes si "Campaña Enero 2025" funciona
   • No puedes calcular CPL de esta campaña
   • No sabes si el "Video Restaurante" convierte
   • Gastas igual en campañas buenas y malas
```

#### CON CAPTURA DE UTM ✅

```
1. Juan ve anuncio en Facebook
   └─> Click en: "Campaña Enero 2025 - Video Restaurante"

2. Llega a: https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=video_restaurante
   └─> UTM capturado y guardado ✅

3. Navega el sitio
   └─> Eventos: PageView, Scroll, Click (TODOS con UTM)

4. Completa formulario
   └─> Lead registrado CON campaña de origen

5. En Facebook Events Manager:
   ┌────────────────────────────────┐
   │ Lead #45632                    │
   │ Valor: $100                    │
   │ ✅ Campaña: enero_2025         │
   │ ✅ Fuente: facebook            │
   │ ✅ Medio: cpc                  │
   │ ✅ Contenido: video_restaurante│
   └────────────────────────────────┘

6. VENTAJA:
   ✅ Sabes que "Campaña Enero 2025" generó este lead
   ✅ Puedes calcular: 45 leads / $15,000 = CPL $333
   ✅ Comparas: "video_restaurante" vs otros contenidos
   ✅ Optimizas: Más presupuesto en lo que funciona
```

---

## 📈 IMPACTO EN TOMA DE DECISIONES

### Sin UTM (Situación Actual):
```
Reporte Mensual:
┌──────────────────────────────────────────────┐
│ Total de Leads: 250                          │
│ Total Gastado: $50,000                       │
│ CPL Promedio: $200                           │
│                                              │
│ ❓ ¿De dónde vinieron?                       │
│ ❓ ¿Qué campaña funcionó mejor?              │
│ ❓ ¿Dónde invertir más?                      │
│                                              │
│ Decisión: Gastar igual en todo 🤷           │
└──────────────────────────────────────────────┘
```

### Con UTM (Sistema Ideal):
```
Reporte Mensual:
┌───────────────────────────────────────────────────────────────┐
│ DESGLOSE POR CAMPAÑA                                          │
├────────────────────┬──────────┬────────┬─────────┬───────────┤
│ Campaña            │ Gasto    │ Leads  │ CPL     │ Decisión  │
├────────────────────┼──────────┼────────┼─────────┼───────────┤
│ enero_2025         │ $15,000  │ 125    │ $120 ✅ │ DUPLICAR  │
│ video_ads          │ $10,000  │ 80     │ $125 ✅ │ CONTINUAR │
│ imagen_ads         │ $10,000  │ 40     │ $250 ⚠️ │ OPTIMIZAR │
│ instagram_stories  │ $8,000   │ 20     │ $400 ❌ │ PAUSAR    │
│ google_search      │ $7,000   │ 55     │ $127 ✅ │ AUMENTAR  │
├────────────────────┼──────────┼────────┼─────────┼───────────┤
│ TOTAL              │ $50,000  │ 320    │ $156    │           │
└────────────────────┴──────────┴────────┴─────────┴───────────┘

ACCIONES CLARAS:
✅ Pausar "instagram_stories" (CPL $400)
✅ Duplicar "enero_2025" (mejor CPL $120)
✅ Aumentar "google_search" (buen CPL $127)
⚠️ Optimizar creativos de "imagen_ads"

RESULTADO ESPERADO PRÓXIMO MES:
Mismo presupuesto ($50,000) → 450 leads → CPL $111
└─> +40% más leads con el mismo dinero
```

---

## 🔄 CUSTOMER JOURNEY: Antes vs Después

### SIN UTM (Información Limitada):
```
Usuario Anónimo
    │
    ├─ PageView (?)
    ├─ Scroll 50% (?)
    ├─ Click CTA (?)
    └─ Lead (?)

❓ No sabes el journey completo
```

### CON UTM (Visibilidad Completa):
```
Usuario desde Facebook → Campaña "enero_2025"
    │
    ├─ Day 1: PageView (facebook/cpc)
    │   └─> Scroll 50%
    │   └─> Exit
    │
    ├─ Day 3: PageView (google/organic) ← Volvió por búsqueda
    │   └─> Ver Precios
    │   └─> Exit
    │
    └─ Day 5: PageView (facebook/cpc) ← Retargeting
        └─> Scroll 100%
        └─> Click "Demo Gratis"
        └─> Lead ✅

✅ INSIGHTS:
  • Primera exposición: Facebook (Awareness)
  • Segunda visita: Google (Consideración)
  • Conversión: Facebook Retargeting (Decisión)
  • Touchpoints: 3 visitas en 5 días
  • Atribución: 50% Facebook, 50% Google (multi-touch)
```

---

## 💰 ROI: Antes vs Después

### Mes 1 (Sin UTM):
```
GASTOS:
├─ Facebook Ads: $30,000
├─ Google Ads: $15,000
└─ Instagram Ads: $5,000
   TOTAL: $50,000

RESULTADOS:
└─ Leads totales: 250
   CPL promedio: $200

PROBLEMAS:
❌ No sabes cuál plataforma funciona mejor
❌ Gastas proporcionalmente según "intuición"
❌ ROI no calculable por canal
```

### Mes 2 (Con UTM + Optimización):
```
GASTOS OPTIMIZADOS:
├─ Facebook Ads: $35,000 (+$5k a mejores campañas)
├─ Google Ads: $15,000 (mantener)
└─ Instagram Ads: $0 (PAUSADO por mal CPL)
   TOTAL: $50,000

RESULTADOS:
└─ Leads totales: 385 (+54%)
   CPL promedio: $130 (-35%)

INSIGHTS:
✅ Facebook campañas "video_demo" y "enero_2025" son las ganadoras
✅ Instagram tenía CPL de $450 (dinero desperdiciado)
✅ Google funciona bien para keywords "pos restaurante"

ROI por canal:
├─ Facebook: 320%
├─ Google: 280%
└─ Instagram: -50% (por eso se pausó)
```

---

## 🎯 CONCLUSIÓN VISUAL

```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│  SIN CAPTURA DE UTM                                        │
│  ════════════════════                                      │
│                                                            │
│  💸 $50,000 gastados                                       │
│  📊 250 leads                                              │
│  ❓ No sabes de dónde vinieron                            │
│  🤷 Decisiones basadas en intuición                       │
│  ⚠️ Dinero desperdiciado en campañas malas               │
│                                                            │
└────────────────────────────────────────────────────────────┘

                        VS

┌────────────────────────────────────────────────────────────┐
│                                                            │
│  CON CAPTURA DE UTM                                        │
│  ═══════════════════                                       │
│                                                            │
│  💸 $50,000 gastados (mismo presupuesto)                   │
│  📊 385 leads (+54%)                                       │
│  ✅ Sabes exactamente de dónde vino cada uno              │
│  📈 Decisiones basadas en datos                           │
│  ✅ Dinero invertido solo en lo que funciona              │
│                                                            │
└────────────────────────────────────────────────────────────┘

  DIFERENCIA: +135 leads más con el mismo dinero

  TODO POR: 1 hook de React (2-4 horas de desarrollo)
```

---

**Documento creado:** 2024-11-13
**Versión:** 1.0

