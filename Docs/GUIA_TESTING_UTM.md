# 🧪 Guía de Testing: Sistema de Captura de UTM

Esta guía te ayuda a probar que el sistema de captura de parámetros UTM esté funcionando correctamente antes de lanzar campañas en producción.

---

## 📋 Pre-requisitos

Antes de empezar el testing:

- [ ] Código del hook `useUTMTracking` implementado
- [ ] Funciones modificadas en `facebook-pixel.ts` y `gtag.ts`
- [ ] Hook integrado en `src/app/page.tsx`
- [ ] Servidor de desarrollo corriendo (`npm run dev`)

---

## 🎯 Objetivos del Testing

1. ✅ Verificar que los parámetros UTM se capturan de la URL
2. ✅ Verificar que se guardan en localStorage y sessionStorage
3. ✅ Verificar que se envían a Facebook Pixel
4. ✅ Verificar que se envían a Google Analytics
5. ✅ Verificar que se incluyen en eventos de conversión (formularios)

---

## 🚀 Test 1: Verificar Captura Básica de UTM

### Paso 1: Abrir sitio con parámetros UTM

**En tu navegador, abre:**

```
http://localhost:3000/?utm_source=test_facebook&utm_medium=test_cpc&utm_campaign=test_enero_2025&utm_content=test_video
```

### Paso 2: Abrir DevTools

1. Presiona **F12** (o **Cmd+Option+I** en Mac)
2. Ve a la pestaña **Console**

### Paso 3: Verificar logs en consola

Deberías ver mensajes como:

```
✅ First Touch UTM guardado: {
  utm_source: "test_facebook",
  utm_medium: "test_cpc",
  utm_campaign: "test_enero_2025",
  utm_content: "test_video",
  landingPage: "/",
  referrer: "",
  timestamp: "2024-11-13T..."
}

✅ Current UTM guardado: { ... }

📊 Facebook Pixel: Evento CampaignLanding enviado

📊 Google Analytics: Evento campaign_landing enviado
```

### ✅ Resultado Esperado:
- 4 mensajes en consola confirmando captura y envío

### ❌ Si algo falla:
- Verifica que el hook esté importado en `page.tsx`
- Verifica que no haya errores de TypeScript
- Verifica que Facebook Pixel y GA estén cargados

---

## 🔍 Test 2: Verificar Almacenamiento en Navegador

### Paso 1: Ir a la pestaña Application (DevTools)

1. En DevTools, click en **Application** (o **Almacenamiento**)
2. En el menú izquierdo, expandir **Local Storage**
3. Click en `http://localhost:3000`

### Paso 2: Buscar keys de EasyOrder

Deberías ver:

| Key | Value |
|-----|-------|
| `easyorder_first_utm` | `{"utm_source":"test_facebook",...}` |
| `easyorder_user_id` | `user_1699896543210_abc123xyz` |
| `easyorder_user_data` | `{}` (vacío hasta completar formulario) |

### Paso 3: Verificar sessionStorage

1. En el menú izquierdo, expandir **Session Storage**
2. Click en `http://localhost:3000`

Deberías ver:

| Key | Value |
|-----|-------|
| `easyorder_current_utm` | `{"utm_source":"test_facebook",...}` |
| `easyorder_session_id` | `session_1699896543210_xyz789abc` |
| `easyorder_session_expiry` | `1699900143210` (timestamp) |

### ✅ Resultado Esperado:
- localStorage tiene `easyorder_first_utm`
- sessionStorage tiene `easyorder_current_utm`
- Ambos contienen los parámetros UTM correctos

### ❌ Si algo falla:
- Verifica que el hook `useUTMTracking` se esté ejecutando
- Revisa la consola en busca de errores

---

## 🧪 Test 3: Script de Verificación Automática

### Opción fácil: Usar script pre-hecho

Ya existe un script en `scripts/verify-utm-tracking.js` que hace todo el testing automáticamente.

### Paso 1: Copiar el script

1. Abre `scripts/verify-utm-tracking.js`
2. Selecciona todo el contenido (Ctrl+A / Cmd+A)
3. Copia (Ctrl+C / Cmd+C)

### Paso 2: Ejecutar en consola

1. Abre DevTools (F12)
2. Ve a la pestaña **Console**
3. Pega el script (Ctrl+V / Cmd+V)
4. Presiona **Enter**

### Paso 3: Revisar resultados

El script ejecutará 6 verificaciones automáticas:

```
🔍 INICIANDO VERIFICACIÓN DE TRACKING UTM...

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 PASO 1: Verificando parámetros UTM en la URL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ PARÁMETROS UTM ENCONTRADOS:
┌─────────────────┬─────────────────────┐
│ utm_source      │ test_facebook       │
│ utm_medium      │ test_cpc            │
│ utm_campaign    │ test_enero_2025     │
│ utm_term        │ null                │
│ utm_content     │ test_video          │
└─────────────────┴─────────────────────┘

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💾 PASO 2: Verificando almacenamiento de UTM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ UTM DE PRIMERA VISITA (localStorage): [tabla]
✅ UTM DE SESIÓN ACTUAL (sessionStorage): [tabla]

[... más verificaciones ...]

✅ VERIFICACIÓN COMPLETADA
```

### ✅ Resultado Esperado:
- Todas las verificaciones pasan con ✅
- No hay errores ❌ en el resumen

### ❌ Si algo falla:
- El script te dirá exactamente qué no funciona
- Sigue las recomendaciones en la sección "PROBLEMAS DETECTADOS"

---

## 📝 Test 4: Probar Formulario de Demo (Conversión)

Este es el test MÁS IMPORTANTE porque verifica que los UTM se envíen correctamente en conversiones.

### Paso 1: Preparar

1. Asegúrate de tener DevTools abierto (pestaña Console)
2. Asegúrate de estar en una URL con parámetros UTM (del Test 1)

### Paso 2: Completar formulario

1. Scroll hacia abajo hasta la sección "Demo Gratis"
2. Llena el formulario con datos de prueba:
   - **Nombre:** Test Usuario
   - **Email:** test@easyorder.mx
   - **Teléfono:** 6671234567
3. Click en "Siguiente" (si es formulario de 2 pasos)
4. Llena el resto de campos
5. Click en "Enviar"

### Paso 3: Verificar eventos en consola

**IMPORTANTE:** No cierres la consola, deberías ver:

```
📊 FB Pixel Event: Lead {
  content_name: "Demo Form Submission",
  value: 100,
  currency: "MXN",
  utm_source: "test_facebook",        ← ✅ UTM incluido
  utm_medium: "test_cpc",              ← ✅ UTM incluido
  utm_campaign: "test_enero_2025",     ← ✅ UTM incluido
  utm_content: "test_video",           ← ✅ UTM incluido
  landing_page: "/",
  referrer: ""
}

📊 FB Custom Event: DemoFormCompleted {
  business_name: "...",
  utm_source: "test_facebook",         ← ✅ UTM incluido
  utm_campaign: "test_enero_2025"
}
```

### ✅ Resultado Esperado:
- Los eventos Lead y DemoFormCompleted incluyen parámetros UTM
- Se muestran en la consola con los valores correctos

### ❌ Si los UTM no aparecen:
- Verifica que las funciones en `facebook-pixel.ts` fueron modificadas correctamente
- Verifica que el hook capturó los UTM (Test 1 y 2)

---

## 🔗 Test 5: Verificar en Facebook Events Manager

Este test verifica que Facebook esté recibiendo los eventos con UTM.

### Pre-requisito:
- Tener acceso a Facebook Events Manager
- Tener el Pixel ID correcto configurado

### Paso 1: Abrir Events Manager

1. Ve a https://business.facebook.com/events_manager2
2. Selecciona tu Pixel (1070934041749098)
3. Click en **Test Events** (en el menú izquierdo)

### Paso 2: Generar actividad de prueba

En tu sitio (con URL de UTM):
1. Completa el formulario de demo
2. Espera 10-30 segundos

### Paso 3: Verificar evento en Test Events

Deberías ver aparecer un evento nuevo:

```
🔵 Lead
   Browser ID: fb.1.1234567890
   Event Time: hace unos segundos

   Custom Parameters:
   ✅ utm_source: test_facebook
   ✅ utm_medium: test_cpc
   ✅ utm_campaign: test_enero_2025
   ✅ utm_content: test_video

   Event Match Quality: 8.5/10
```

### ✅ Resultado Esperado:
- Evento "Lead" aparece en Test Events
- Custom Parameters incluyen todos los UTM
- Event Match Quality > 6.0

### ❌ Si no aparece el evento:
- Verifica que el Pixel ID sea correcto
- Verifica que no haya ad blockers activos
- Espera hasta 2 minutos (a veces tarda)

---

## 📊 Test 6: Verificar en Google Analytics

### Paso 1: Abrir Google Analytics 4

1. Ve a https://analytics.google.com
2. Selecciona tu propiedad
3. Click en **Reports > Realtime**

### Paso 2: Generar actividad

En tu sitio:
1. Refresca la página (con URL de UTM)
2. Navega un poco
3. Completa el formulario de demo

### Paso 3: Verificar eventos en Realtime

En la vista Realtime deberías ver:

```
Event count by Event name (últimos 30 minutos):

📊 campaign_landing: 1 evento
   utm_source: test_facebook
   utm_medium: test_cpc
   utm_campaign: test_enero_2025

📊 generate_lead: 1 evento
   utm_source: test_facebook
   utm_medium: test_cpc
   utm_campaign: test_enero_2025
```

### ✅ Resultado Esperado:
- Eventos aparecen en Realtime con parámetros UTM
- Los valores UTM coinciden con la URL

### ❌ Si no aparece:
- Espera 2-3 minutos (GA4 puede tardar)
- Verifica que el GA ID sea correcto
- Verifica que gtag.js esté cargado (consola del navegador)

---

## 🧩 Test 7: Funciones Helper del Script

El script de verificación incluye funciones útiles para testing manual.

### testLeadWithUTM()

Envía un evento de prueba "Lead" con los UTM guardados:

```javascript
// En la consola del navegador:
testLeadWithUTM()

// Resultado:
// 📤 Enviando evento de prueba "Lead" con UTM...
// ✅ Evento enviado. Verifica en Facebook Events Manager.
```

### clearAllTracking()

Limpia todos los datos de tracking (útil para empezar desde cero):

```javascript
clearAllTracking()

// Resultado:
// ✅ Todos los datos de tracking han sido limpiados
//    Recarga la página para empezar desde cero
```

### showAllTracking()

Muestra todos los datos guardados en el navegador:

```javascript
showAllTracking()

// Resultado:
// 📦 TODOS LOS DATOS DE TRACKING:
// localStorage:
//   - easyorder_user_id: user_123...
//   - easyorder_first_utm: {"utm_source":...}
// sessionStorage:
//   - easyorder_session_id: session_456...
//   - easyorder_current_utm: {"utm_source":...}
```

---

## 📱 Test 8: Probar en Diferentes Escenarios

### Escenario 1: Primera Visita con UTM

1. Abre ventana de incógnito
2. Visita: `http://localhost:3000/?utm_source=facebook&utm_campaign=test1`
3. Verifica que se guarda en localStorage como `first_utm`

### Escenario 2: Segunda Visita SIN UTM

1. En la misma ventana de incógnito
2. Navega a: `http://localhost:3000/` (sin UTM)
3. Completa formulario
4. Verifica que todavía se envían los UTM de la primera visita

### Escenario 3: Segunda Visita CON UTM Diferente

1. En la misma ventana de incógnito
2. Visita: `http://localhost:3000/?utm_source=google&utm_campaign=test2`
3. Completa formulario
4. Verifica que se envíen los NUEVOS UTM (last touch)

### ✅ Resultado Esperado:

| Escenario | First Touch | Last Touch | Qué se envía |
|-----------|-------------|------------|--------------|
| 1. Primera visita | facebook/test1 | facebook/test1 | facebook/test1 |
| 2. Sin UTM | facebook/test1 | (vacío) | facebook/test1 |
| 3. Con UTM nuevo | facebook/test1 | google/test2 | google/test2 |

**Last Touch prevalece** (sesión actual) si existe, sino usa First Touch (primera visita).

---

## 🔧 Troubleshooting: Problemas Comunes

### Problema 1: "UTM no se capturan"

**Síntoma:** No aparece nada en localStorage

**Soluciones:**
1. Verifica que la URL tenga al menos un parámetro UTM
2. Verifica que el hook `useUTMTracking` esté importado en page.tsx
3. Revisa errores en la consola
4. Verifica que sea un componente Client ('use client')

### Problema 2: "UTM se capturan pero no se envían en formulario"

**Síntoma:** localStorage tiene UTM pero eventos no los incluyen

**Soluciones:**
1. Verifica que `getUTMData()` esté importado en facebook-pixel.ts
2. Verifica que la función `trackDemoFormSubmit` fue modificada correctamente
3. Verifica que no haya errores de TypeScript

### Problema 3: "Eventos no aparecen en Facebook"

**Síntoma:** Consola muestra evento enviado pero no aparece en Events Manager

**Soluciones:**
1. Verifica el Pixel ID correcto
2. Desactiva ad blockers
3. Espera 2-5 minutos (a veces tarda)
4. Verifica que estés viendo "Test Events" no "Events"

### Problema 4: "UTM se pierden al navegar entre páginas"

**Síntoma:** UTM capturados en home pero se pierden en /planes

**Solución:**
- Esto es normal. Los UTM se guardan en localStorage/sessionStorage
- Se recuperan automáticamente al enviar eventos
- No necesitas pasar UTM entre páginas manualmente

---

## ✅ Checklist Final de Testing

Antes de considerar el testing completo, verifica:

### Captura de UTM:
- [ ] UTM se capturan de la URL
- [ ] Se guardan en localStorage (first touch)
- [ ] Se guardan en sessionStorage (last touch)
- [ ] Se envía evento inicial a Facebook
- [ ] Se envía evento inicial a Google

### Eventos de Conversión:
- [ ] Formulario de Demo incluye UTM en evento Lead
- [ ] Evento personalizado DemoFormCompleted incluye UTM
- [ ] Google Analytics generate_lead incluye UTM

### Plataformas Externas:
- [ ] Eventos aparecen en Facebook Test Events con UTM
- [ ] Eventos aparecen en Google Analytics Realtime con UTM
- [ ] Event Match Quality en Facebook > 6.0

### Escenarios Edge:
- [ ] Primera visita con UTM funciona
- [ ] Segunda visita sin UTM mantiene first touch
- [ ] Segunda visita con UTM nuevo actualiza last touch
- [ ] Navegación entre páginas mantiene UTM

### Documentación:
- [ ] Equipo capacitado en cómo usar URLs con UTM
- [ ] Google Sheet de URLs configurado
- [ ] Convenciones de nomenclatura definidas

---

## 🚀 Siguientes Pasos (Después del Testing)

### 1. Preparar para Producción
```bash
# Build de producción
npm run build

# Verificar que no haya errores
npm run lint
```

### 2. Deploy
- Despliega a staging primero
- Repite tests en staging
- Despliega a producción

### 3. Configurar Campañas Reales
- Crea URLs con UTM en Google Sheet
- Configura primeras campañas de prueba
- Monitorea resultados los primeros 2-3 días

### 4. Análisis
- Espera 1 semana para datos significativos
- Compara rendimiento entre campañas
- Optimiza basado en datos

---

## 📞 Soporte

Si encuentras problemas que esta guía no resuelve:

1. **Revisa logs en consola del navegador** (suelen dar pistas)
2. **Verifica documentación de referencia:**
   - `ANALISIS_SISTEMA_ANALITICA.md`
   - `GUIA_ANALISIS_CAMPAÑAS_UTM.md`
3. **Contacta al equipo de desarrollo**

---

## 📊 Reporte de Testing

Después de completar todos los tests, llena este reporte:

```
REPORTE DE TESTING - Sistema de Captura UTM
============================================

Fecha: _______________
Testeado por: _______________
Ambiente: □ Development  □ Staging  □ Production

RESULTADOS:

Test 1 - Captura Básica:           □ ✅ Pasó  □ ❌ Falló
Test 2 - Almacenamiento:           □ ✅ Pasó  □ ❌ Falló
Test 3 - Script Verificación:     □ ✅ Pasó  □ ❌ Falló
Test 4 - Formulario Demo:          □ ✅ Pasó  □ ❌ Falló
Test 5 - Facebook Events:          □ ✅ Pasó  □ ❌ Falló
Test 6 - Google Analytics:         □ ✅ Pasó  □ ❌ Falló
Test 7 - Funciones Helper:         □ ✅ Pasó  □ ❌ Falló
Test 8 - Escenarios Edge:          □ ✅ Pasó  □ ❌ Falló

PROBLEMAS ENCONTRADOS:
_____________________________________________________
_____________________________________________________

APROBADO PARA PRODUCCIÓN: □ Sí  □ No

Firma: _______________
```

---

**Documento creado:** 2024-11-13
**Última actualización:** 2024-11-13
**Versión:** 1.0


