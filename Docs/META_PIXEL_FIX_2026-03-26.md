# Corrección de Errores del Meta Pixel - EasyOrder Landing Page

**Fecha:** 2026-03-26  
**Solicitado por:** Luis Rosas  
**Pixel Principal:** `1070934041749098`

---

## Resumen de Cambios

Se realizaron correcciones para solucionar dos problemas reportados por Meta:

1. **Correos electrónicos de cliente duplicados** - Más del 50% de los emails estaban duplicados
2. **Números de teléfono de cliente duplicados** - Más del 50% de los teléfonos estaban duplicados

Adicionalmente, se desconectó el pixel secundario `1384355869971933` por solicitud.

---

## Problema Identificado

### Causa Raíz
Los datos de usuario (email, teléfono, nombre) se estaban enviando **dos veces** a Meta:

1. **En `fbq('init')`** - Advanced Matching (correcto)
2. **En cada `fbq('track')`** - Como parámetros del evento (duplicado)

Esto causaba que Meta recibiera los mismos datos múltiples veces por cada evento, generando el error de "datos duplicados".

### Archivos Afectados
- `src/lib/facebook-pixel.ts`
- `src/lib/facebook-conversions-api.ts`
- `src/components/FacebookPixel.tsx`
- `src/app/api/facebook-conversions/route.ts`

---

## Solución Implementada

### 1. Remover datos de usuario de los parámetros de eventos

**Antes (incorrecto):**
```typescript
const enhancedParams = {
  ...params,
  user_id: userId,
  session_id: sessionId,
  // ❌ Esto causaba duplicados
  ...(userData.email && { email: userData.email }),
  ...(userData.phone && { phone: userData.phone }),
  ...(userData.firstName && { first_name: userData.firstName }),
  ...(userData.lastName && { last_name: userData.lastName }),
};
```

**Después (correcto):**
```typescript
const enhancedParams = {
  ...params,
  user_id: userId,
  session_id: sessionId,
  // ✅ NO enviar email/phone aquí - ya se envían en Advanced Matching (init)
};
```

### 2. Desconectar Pixel Secundario

El pixel `1384355869971933` fue desconectado en todos los archivos:

> **NOTA sobre el pixel antiguo:** El pixel `1384355869971933` aparece en Meta Events Manager como "easyorder.mx/Deprecated". Este pixel ya está desconectado del código, pero Meta puede tardar varios días en dejar de mostrarlo en la lista. Los errores que muestra son históricos y no se generarán nuevos eventos en ese pixel.

### 3. Error de StartTrial sin Currency

El error "StartTrial - Falta completar el campo Divisa" se refiere a eventos históricos. Las funciones actuales ya incluyen `currency: "MXN"`:

```typescript
// En facebook-pixel.ts
trackFBEvent("StartTrial", {
  content_name: `Trial - ${plan}`,
  content_category: "Free Trial",
  value: 0,
  currency: "MXN",  // ✅ Ya incluido
  predicted_ltv: 4188,
});

// En signals-gateway.ts
trackCBQEvent("StartTrial", {
  content_name: data.contentName,
  content_category: "Free Trial",
  value: 0,
  currency: "MXN",  // ✅ Ya incluido
  predicted_ltv: data.predictedLtv || 4188,
});
```

Este error desaparecerá en 24-48 horas después del despliegue.

```typescript
// Antes
export const FB_PIXEL_ID_2 = "1384355869971933";

// Después
export const FB_PIXEL_ID_2: string | null = null;
```

---

## Archivos Modificados

### `src/lib/facebook-pixel.ts`
- Líneas 1-12: Desconectado `FB_PIXEL_ID_2`
- Líneas 152-167: Solo inicializa pixel principal
- Líneas 203-212: Removido email/phone de `trackFBEvent`
- Líneas 253-262: Removido email/phone de `trackFBCustomEvent`

### `src/components/FacebookPixel.tsx`
- Líneas 30-32: Comentarios de documentación
- Línea 54: Comentado `fbq('init', '1384355869971933')`
- Líneas 65-75: Removido noscript del pixel secundario

### `src/lib/facebook-conversions-api.ts`
- Líneas 13-18: Desconectado `PIXEL_ID_2`
- Líneas 233-273: Actualizada función `sendConversionEventToAllPixels`

### `src/app/api/facebook-conversions/route.ts`
- Línea 97: Actualizado array de pixels activos

### `src/lib/signals-gateway.ts` *(Actualización adicional 2026-03-26)*
- Línea 4: Removido import de `getUserData`
- Líneas 46-53: Removido email/phone de `trackCBQEvent`
- Líneas 80-86: Removido email/phone de `trackCBQCustomEvent`

**Razón:** El Signals Gateway (`cbq`) también estaba enviando email/phone en cada evento, causando duplicados en los eventos `PageView`.

---

## Cómo Funciona Ahora

### Flujo de Datos de Usuario

```
1. Usuario llena formulario
   ↓
2. saveUserData() guarda en localStorage
   ↓
3. fbq('init', PIXEL_ID, userData) ← Advanced Matching (ÚNICO lugar)
   ↓
4. fbq('track', 'Lead', params) ← SIN email/phone
   ↓
5. Meta recibe datos UNA sola vez ✅
```

### Advanced Matching
Los datos de usuario se envían **únicamente** en la inicialización del pixel:

```typescript
window.fbq("init", FB_PIXEL_ID, {
  email: "usuario@email.com",  // Hasheado automáticamente por Meta
  phone: "5551234567",          // Hasheado automáticamente por Meta
  firstName: "Juan",
  lastName: "Pérez"
});
```

---

## Verificación

### Para verificar que los cambios funcionan:

1. **Meta Events Manager:**
   - Ir a https://business.facebook.com/events_manager
   - Seleccionar pixel `1070934041749098`
   - Verificar que los errores de duplicados desaparezcan en 24-48 horas

2. **Consola del navegador:**
   ```javascript
   // Debería mostrar solo el pixel principal
   console.log("Pixel activo:", FB_PIXEL_ID);
   // Output: "1070934041749098"
   ```

3. **Test de eventos:**
   - Usar la extensión "Meta Pixel Helper" de Chrome
   - Verificar que solo se envíe a un pixel
   - Verificar que los parámetros NO incluyan email/phone

---

## Reactivar Pixel Secundario (si es necesario)

Si en el futuro se necesita reactivar el pixel `1384355869971933`:

### 1. En `src/lib/facebook-pixel.ts`:
```typescript
// Cambiar de:
export const FB_PIXEL_ID_2: string | null = null;

// A:
export const FB_PIXEL_ID_2 = "1384355869971933";
```

### 2. En `src/lib/facebook-conversions-api.ts`:
```typescript
// Cambiar de:
const PIXEL_ID_2: string | null = null;

// A:
const PIXEL_ID_2 = "1384355869971933";
```

### 3. En `src/components/FacebookPixel.tsx`:
```javascript
// Descomentar:
fbq('init', '1384355869971933');
```

---

## Explicación Técnica: ¿Qué es y Cómo Funciona el Meta Pixel?

### ¿Qué es el Meta Pixel?

El **Meta Pixel** (antes Facebook Pixel) es un fragmento de código JavaScript que se instala en un sitio web para:

1. **Rastrear conversiones** - Saber cuántos usuarios completaron acciones importantes (leads, compras, registros)
2. **Crear audiencias** - Segmentar usuarios para campañas de remarketing
3. **Optimizar anuncios** - Meta usa los datos para mostrar anuncios a personas similares
4. **Medir ROI** - Atribuir conversiones a campañas específicas

### Componentes del Sistema de Tracking

```
┌─────────────────────────────────────────────────────────────────┐
│                    LANDING PAGE (Browser)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────┐    ┌──────────────────┐                   │
│  │ FacebookPixel.tsx│───▶│ facebook-pixel.ts│                   │
│  │  (Componente)    │    │   (Funciones)    │                   │
│  └──────────────────┘    └────────┬─────────┘                   │
│                                   │                              │
│         fbq('init')               │  fbq('track')               │
│         fbq('track')              ▼                              │
│              │           ┌──────────────────┐                   │
│              │           │ Conversions API  │                   │
│              │           │ (Server-side)    │                   │
│              │           └────────┬─────────┘                   │
│              │                    │                              │
└──────────────┼────────────────────┼──────────────────────────────┘
               │                    │
               ▼                    ▼
        ┌─────────────────────────────────────┐
        │         META SERVERS                 │
        │  (Facebook/Instagram Ads Platform)   │
        └─────────────────────────────────────┘
```

### Archivos y Sus Funciones

#### 1. `src/components/FacebookPixel.tsx`
**Propósito:** Componente React que carga el pixel en la página.

```typescript
// Se monta una vez cuando la app carga
useEffect(() => {
  initFacebookPixel(); // Inicializa el pixel
}, []);

// Rastrea cambios de página (SPA)
useEffect(() => {
  window.fbq('track', 'PageView');
}, [pathname]); // Se ejecuta en cada navegación
```

**Qué hace:**
- Inyecta el script de Meta (`fbevents.js`) en el `<head>`
- Inicializa el pixel con el ID `1070934041749098`
- Envía evento `PageView` en cada cambio de ruta

#### 2. `src/lib/facebook-pixel.ts`
**Propósito:** Funciones helper para enviar eventos al pixel.

**Funciones principales:**

| Función | Descripción | Cuándo se usa |
|---------|-------------|---------------|
| `initFacebookPixel()` | Inicializa el pixel con Advanced Matching | Al cargar la página |
| `trackFBEvent()` | Envía eventos estándar (Lead, Purchase, etc.) | En conversiones |
| `trackFBCustomEvent()` | Envía eventos personalizados | Interacciones específicas |
| `trackDemoFormSubmit()` | Evento específico para formulario demo | Al enviar formulario |

**Eventos estándar de Meta:**
```typescript
type StandardEvents = 
  | "PageView"        // Vista de página
  | "Lead"            // Formulario completado
  | "CompleteRegistration" // Registro completado
  | "Contact"         // Contacto iniciado
  | "InitiateCheckout"// Inicio de checkout
  | "Purchase"        // Compra completada
  | "ViewContent"     // Vista de contenido
  | "Search"          // Búsqueda realizada
  | "AddToCart"       // Agregado al carrito
  | "Subscribe"       // Suscripción
  | "StartTrial";     // Inicio de prueba
```

#### 3. `src/lib/facebook-conversions-api.ts`
**Propósito:** Envía eventos desde el servidor (más confiable que browser).

**¿Por qué server-side?**
- Los ad blockers no pueden bloquear peticiones del servidor
- Se obtiene IP real del usuario (mejor matching)
- Deduplicación con eventos del browser usando `eventId`

```typescript
// Flujo de deduplicación
Browser: fbq('track', 'Lead', params, { eventID: 'abc123' })
Server:  POST /api/facebook-conversions { eventId: 'abc123', ... }
         ↓
Meta recibe ambos, pero deduplica por eventID → cuenta como 1 evento
```

#### 4. `src/app/api/facebook-conversions/route.ts`
**Propósito:** API endpoint que recibe eventos del frontend y los reenvía a Meta.

```typescript
// POST /api/facebook-conversions
{
  eventName: "Lead",
  eventId: "user_abc123_1234567890",
  userData: { email, phone, firstName, lastName },
  customData: { value: 100, currency: "MXN" }
}
```

### Advanced Matching: ¿Qué es?

Advanced Matching permite enviar datos de usuario (hasheados) a Meta para mejorar la atribución de conversiones.

**Sin Advanced Matching:**
```
Usuario ve anuncio → Visita sitio → Completa formulario
                                          ↓
                              Meta NO sabe quién es
```

**Con Advanced Matching:**
```
Usuario ve anuncio → Visita sitio → Completa formulario
                                          ↓
                              Meta SABE que es el mismo usuario
                              (por email/teléfono hasheado)
```

**Implementación:**
```typescript
// Los datos se pasan en fbq('init') - SOLO UNA VEZ
window.fbq("init", "1070934041749098", {
  em: "sha256_hash_del_email",  // Meta hashea automáticamente
  ph: "sha256_hash_del_phone",
  fn: "sha256_hash_del_nombre",
  ln: "sha256_hash_del_apellido"
});
```

### Event Match Quality (EMQ)

Meta asigna un puntaje de 0-10 basado en qué tan bien puede identificar usuarios:

| Puntaje | Significado |
|---------|-------------|
| 0-3 | Malo - Poca información de usuario |
| 4-6 | Regular - Algunos datos disponibles |
| 7-8 | Bueno - Email o teléfono disponible |
| 9-10 | Excelente - Múltiples datos + Conversions API |

**Cómo mejorar EMQ:**
1. ✅ Usar Advanced Matching (email, phone)
2. ✅ Implementar Conversions API (server-side)
3. ✅ Enviar `eventId` para deduplicación
4. ✅ Incluir `fbp` y `fbc` cookies

### Flujo Completo de un Lead

```
1. Usuario llega a easyorder.mx
   └─▶ fbq('init', PIXEL_ID) + fbq('track', 'PageView')

2. Usuario navega por la página
   └─▶ trackScrollMilestone(25), trackScrollMilestone(50)...

3. Usuario hace clic en "Solicitar Demo"
   └─▶ trackCTAClick('demo', 'hero')

4. Usuario llena Paso 1 (nombre, email, teléfono)
   └─▶ saveUserData({ email, phone, firstName, lastName })
   └─▶ trackFBEvent('Lead', { form_step: 'step_1' }, eventId)

5. Usuario completa Paso 2 (negocio, intereses)
   └─▶ trackDemoFormSubmit({ ...data, eventId })
   └─▶ POST /api/facebook-conversions (server-side)

6. Meta recibe:
   - Evento Lead del browser (con eventId)
   - Evento Lead del servidor (con mismo eventId)
   - Deduplica → cuenta como 1 conversión
   - Atribuye a la campaña correcta
```

---

## Contacto

Para acceso a https://web.meta-api.easyorder.mx/auth/login/ contactar al equipo de desarrollo para restablecer credenciales.

---

## Referencias

- [Meta Pixel Advanced Matching](https://developers.facebook.com/docs/meta-pixel/advanced/advanced-matching)
- [Conversions API Best Practices](https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices)
- [Event Deduplication](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events)
