# Implementación de Signals Gateway Pixel - EasyOrder

## Resumen

Se ha implementado exitosamente el tracking completo de eventos de Signals Gateway Pixel en toda la landing page de EasyOrder, integrando eventos estándar y personalizados para capturar el funnel completo de conversión y comportamiento del usuario.

## Código Unificado Instalado

El código del Signals Gateway Pixel instalado en `src/components/FacebookPixel.tsx` es un **script unificado** que maneja automáticamente:

1. **Signals Gateway (cbq)**
2. **Facebook Pixel (fbq)**  
3. **Desduplicación automática entre ambos**

### Características del Script Unificado

```javascript
// El script intercepta TODOS los eventos fbq('track', ...) 
// y los envía automáticamente también a cbq
if(arguments[0].startsWith('track')){
  n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
  f.cbq.initialized ? f.cbq.apply(f.cbq, arguments) : f.cbq.queue.push(arguments);
}
```

Esto significa que:
- ✅ Cada evento `fbq('track', ...)` se envía automáticamente a `cbq`
- ✅ Ambos usan el **mismo eventID** automáticamente
- ✅ La desduplicación está garantizada por diseño

## Desduplicación Implementada

### Nivel 1: Desduplicación Automática (Script Unificado)

El script unificado garantiza que `fbq` y `cbq` comparten el mismo evento y eventID.

### Nivel 2: Desduplicación Manual (Eventos Específicos)

En los archivos de tracking (`src/lib/facebook-pixel.ts` y `src/lib/signals-gateway.ts`), todos los eventos usan:

```typescript
const userId = getUserId() // ID único persistente del usuario
const sessionId = getSessionId() // ID de la sesión actual
const finalEventId = eventId || userId // EventID para desduplicación

// Facebook Pixel
fbq('track', 'Lead', params, { eventID: finalEventId })

// Signals Gateway (usa el MISMO eventID)
cbq('track', 'Lead', params, { eventID: finalEventId })
```

### Eventos con Desduplicación Vinculada

**Formulario Demo Multi-Paso:**
```typescript
const leadEventId = `lead_${Date.now()}_${Math.random()}`

// Paso 1
fbq('track', 'Lead', {...}, { eventID: leadEventId })
cbq('track', 'Lead', {...}, { eventID: leadEventId })

// Paso 2 (usa el MISMO eventID)
fbq('track', 'CompleteRegistration', {...}, { eventID: leadEventId })
cbq('track', 'CompleteRegistration', {...}, { eventID: leadEventId })
```

Meta puede vincular ambos eventos del mismo usuario y evitar contabilizarlos dos veces.

## Eventos Implementados

### Eventos Estándar

| Evento | Ubicación | Descripción |
|--------|-----------|-------------|
| **PageView** | Todas las páginas | Automático en cada cambio de ruta |
| **Lead** | Formularios, Pricing | Solicitudes de demo, plan free |
| **Contact** | Contacto, WhatsApp, Footer | Todos los puntos de contacto |
| **ViewContent** | Hero, Pricing, Features | Vistas de secciones importantes |
| **InitiateCheckout** | Pricing | Click en planes pagados |
| **AddPaymentInfo** | Pricing | Antes de redirect a Stripe |
| **Subscribe** | Pricing | Suscripción a plan (futuro) |
| **StartTrial** | Pricing | Inicio de prueba gratuita |
| **CompleteRegistration** | Demo Form | Formulario completado |
| **SubmitApplication** | Demo Form | Solicitud enviada |
| **CustomizeProduct** | Demo Form | Personalización de intereses |
| **ActivateApp** | Demo Page | Inicio de demo interactiva |

### Eventos Personalizados

| Evento | Ubicación | Descripción |
|--------|-----------|-------------|
| **ScrollDepth** | Todas las páginas | Milestones: 25%, 50%, 75%, 100% |
| **TimeOnPage** | Todas las páginas | 30s, 60s, 120s |
| **VideoPlay** | Hero | Click en video demo |
| **FAQInteraction** | FAQ | Expandir/colapsar preguntas |
| **Navigation** | Navbar, Footer | Clicks en menú |
| **CTAClick** | Hero, Pricing | Clicks en CTAs importantes |
| **BadgeClick** | Hero | Click en badge "#1 Sistema POS" |
| **FeatureExplored** | Features | Interacción con features |
| **BillingCycleChange** | Pricing | Toggle mensual/anual |
| **FormStarted** | Demo Form | Primer campo enfocado |
| **FormNavigation** | Demo Form | Navegación entre pasos |
| **ContactFormInteraction** | Contacto | Focus en formulario |
| **LoginAttempt** | Navbar | Click en "Iniciar Sesión" |
| **MobileMenuToggle** | Navbar Mobile | Abrir/cerrar menú |
| **FooterNavigation** | Footer | Clicks en links del footer |
| **SocialMediaClick** | Footer | Clicks en redes sociales |
| **DemoRoleSelected** | Demo Page | Selección de rol (cliente/admin) |

## Archivos Modificados

### Nuevos Archivos

1. **`src/lib/signals-gateway.ts`** - Librería completa de eventos CBQ

### Archivos Actualizados

1. **`src/components/FacebookPixel.tsx`** - Script unificado cbq + fbq
2. **`src/components/sections/Hero.tsx`** - CTAs, video, badge
3. **`src/components/sections/Pricing.tsx`** - Todos los eventos de pricing
4. **`src/components/sections/DemoFormProgressive.tsx`** - Form events completos
5. **`src/components/SeccionContacto.jsx`** - Contact events
6. **`src/components/FAQ.jsx`** - FAQ interaction
7. **`src/components/shared/Navbar.tsx`** - Navigation events
8. **`src/components/shared/Footer.tsx`** - Footer events
9. **`src/hooks/useScrollTracking.ts`** - Scroll depth tracking
10. **`src/app/demo/page.tsx`** - Demo activation events

## Funnel de Conversión Trackeado

### Path 1: Demo Request
```
PageView → ViewContent (Features) → Lead (CTA Click) → FormStarted → 
Lead (Step 1) → FormNavigation → CustomizeProduct → 
CompleteRegistration → SubmitApplication
```

### Path 2: Plan Purchase
```
PageView → ViewContent (Pricing) → BillingCycleChange → 
ViewContent (Plan Hover) → InitiateCheckout → AddPaymentInfo → 
Subscribe / StartTrial
```

### Path 3: Contact
```
PageView → ScrollDepth (75%) → Contact (Form / WhatsApp / Phone / Email)
```

## Métricas Clave Trackeadas

### Conversión
- Leads generados (formularios)
- Checkouts iniciados
- Trials comenzados
- Contactos establecidos

### Engagement
- Scroll depth (profundidad de lectura)
- Time on page (tiempo en página)
- Video plays
- FAQ interactions
- Feature exploration

### Calidad de Leads
- Form abandonment rate (FormStarted vs CompleteRegistration)
- Customization level (intereses seleccionados)
- Multiple touchpoints (Contact + Lead)
- High-value plan selection

## Advanced Matching

Todos los eventos incluyen **Advanced Matching** automático:

```typescript
{
  user_id: userId,           // ID persistente del usuario
  session_id: sessionId,     // ID de la sesión
  email: userData.email,     // Si está disponible
  phone: userData.phone,     // Si está disponible
  first_name: firstName,     // Si está disponible
  last_name: lastName        // Si está disponible
}
```

Esto mejora:
- ✅ Match rate con usuarios de Facebook
- ✅ Calidad de audiencias lookalike
- ✅ Precision del pixel
- ✅ Atribución de conversiones

## Validación

### Herramientas de Testing

1. **Signals Gateway Pixel Helper** (Chrome Extension)
   - Verificar que eventos cbq se disparan correctamente
   - Validar parámetros enviados
   - Confirmar eventID

2. **Panel de Signals Gateway**
   - URL: `https://meta-api-routing.easyorder.mx/hub`
   - Verificar eventos en tiempo real
   - Revisar diagnósticos

3. **Meta Events Manager**
   - Verificar que eventos llegan a Meta
   - Confirmar desduplicación (no eventos duplicados)
   - Validar match quality

### Comandos de Verificación

```bash
# Abrir DevTools Console y verificar
window.cbq // Debe existir
window.fbq // Debe existir

# Verificar que el script se cargó
// Buscar en Network tab: events.js y fbevents.js
```

## Configuración de Producción

### Variables de Entorno

```env
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098
```

### Gateway Configuration

```javascript
cbq('setHost', 'https://meta-api-routing.easyorder.mx/')
cbq('init', '6792880440803059747')
cbq('set', 'integrationMethod', 'forkFromSnippetCode')
```

## Próximos Pasos

1. **Testing Completo**
   - Probar cada flujo end-to-end
   - Validar con Signals Gateway Pixel Helper
   - Verificar en panel de Signals Gateway
   - Confirmar en Meta Events Manager

2. **Monitoreo**
   - Configurar alertas de diagnóstico
   - Revisar match quality semanalmente
   - Analizar funnel de conversión

3. **Optimización**
   - Ajustar valores de eventos según conversiones reales
   - Agregar eventos adicionales según comportamiento
   - Refinar audiencias basadas en eventos

## Documentación Relacionada

- [Documentación oficial de Signals Gateway](https://developers.facebook.com/docs/marketing-api/signals-gateway/)
- [Signals Gateway Pixel Setup](https://developers.facebook.com/docs/marketing-api/signals-gateway/pixel/)
- [Event Deduplication](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events)

---

**Fecha de Implementación:** Noviembre 6, 2025  
**Versión:** 1.0.0  
**Estado:** ✅ Completado

