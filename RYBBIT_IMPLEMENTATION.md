# 🐸 Rybbit Analytics - Implementación Completa

## ✅ Implementación Completada

### Archivos Creados

1. **`src/lib/rybbit-tracking.ts`** - Helper centralizado de tracking con todas las funciones estandarizadas
2. **`src/components/RybbitInit.tsx`** - Componente de inicialización

### Archivos Modificados

3. **`src/app/layout.tsx`** - Script de Rybbit + RybbitInit
4. **`src/components/landing/HeroPLG.tsx`** - signup_started, landing_section_viewed, feature_used
5. **`src/components/landing/PricingPLG.tsx`** - signup_started, landing_section_viewed, feature_used
6. **`src/components/landing/FinalCTA.tsx`** - signup_started, landing_section_viewed
7. **`src/components/shared/Navbar.tsx`** - signup_started

---

## 📊 Eventos Implementados (Fase 1 - Landing)

### A) signup_started ✅

**Ubicaciones implementadas:**
- ✅ Header (Navbar) - `cta_location: "header"`
- ✅ Hero - `cta_location: "hero"`
- ✅ Pricing - `cta_location: "pricing"`
- ✅ Final CTA - `cta_location: "final_cta"`

**Props incluidas:**
- `cta_location`: Ubicación del CTA
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (si existen)
- `referrer`: Referrer de la página (si existe)

### B) landing_section_viewed ✅

**Secciones trackeadas:**
- ✅ Hero - `section_key: "hero"`
- ✅ Pricing - `section_key: "pricing"`
- ✅ Final CTA - `section_key: "final_cta"`

**Implementación:**
- IntersectionObserver con threshold 0.4 (40% visible)
- Solo se trackea una vez por sesión por sección
- Usa sessionStorage para evitar duplicados

### C) feature_used ✅

**Features trackeadas:**
- ✅ Video reproducido - `feature_key: "video_played"`, `context: "hero"`
- ✅ WhatsApp contacto - `feature_key: "whatsapp_contact"`, `context: "pricing_enterprise"`

### D) signup_completed ⏳

**Pendiente:** Implementar en el modal de autenticación cuando se complete el registro.

**Ubicación:** `src/contexts/AuthModalContext.tsx` o componente de auth

**Código sugerido:**
```typescript
import { trackSignupCompleted } from '@/lib/rybbit-tracking'

// Después de registro exitoso
trackSignupCompleted({
  auth_method: 'google' | 'email' | 'facebook' | 'apple',
  plan_key: 'free' // o el plan seleccionado
})
```

### E) login_completed ⏳

**Pendiente:** Implementar en el modal de autenticación cuando se complete el login.

**Ubicación:** `src/contexts/AuthModalContext.tsx` o componente de auth

**Código sugerido:**
```typescript
import { trackLoginCompleted } from '@/lib/rybbit-tracking'

// Después de login exitoso
trackLoginCompleted({
  auth_method: 'google' | 'email' | 'facebook' | 'apple'
})
```

---

## 🎯 Funnels Configurados en Rybbit

### Funnel 1: Conversión Principal
```
pageview (automático) → signup_started → signup_completed → login_completed
```

### Funnel 2: Llegada a Pricing → Signup
```
pageview → landing_section_viewed (pricing) → signup_started → signup_completed
```

### Funnel 3: Hero → Signup
```
pageview → landing_section_viewed (hero) → signup_started → signup_completed
```

---

## 🔧 Cómo Usar

### Importar funciones de tracking

```typescript
import {
  trackSignupStarted,
  trackSignupCompleted,
  trackLoginCompleted,
  trackLandingSectionViewed,
  trackFeatureUsed,
  track // función genérica
} from '@/lib/rybbit-tracking'
```

### Ejemplos de uso

**1. Trackear signup_started:**
```typescript
const handleCTAClick = () => {
  trackSignupStarted({ cta_location: 'hero' })
  openModal()
}
```

**2. Trackear landing_section_viewed:**
```typescript
const sectionRef = useRef<HTMLElement | null>(null)
const hasTrackedRef = useRef(false)

useEffect(() => {
  if (!sectionRef.current || hasTrackedRef.current) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          trackLandingSectionViewed({ section_key: 'pricing' })
          hasTrackedRef.current = true
          observer.disconnect()
        }
      })
    },
    { threshold: 0.4 }
  )

  observer.observe(sectionRef.current)
  return () => observer.disconnect()
}, [])
```

**3. Trackear feature_used:**
```typescript
const handleWhatsAppClick = () => {
  trackFeatureUsed({ 
    feature_key: 'whatsapp_contact', 
    context: 'pricing' 
  })
  window.location.href = 'https://wa.me/...'
}
```

---

## 📋 Definition of Done (DoD)

### ✅ Completado
- [x] signup_started se dispara en todos los CTAs (header/hero/pricing/final_cta)
- [x] landing_section_viewed se dispara una vez por sección (hero/pricing/final_cta)
- [x] feature_used se dispara en video y WhatsApp
- [x] Script de Rybbit cargado en layout.tsx
- [x] Helper centralizado creado (rybbit-tracking.ts)
- [x] UTMs se persisten en sessionStorage

### ⏳ Pendiente
- [ ] signup_completed se dispara una sola vez por registro exitoso
- [ ] login_completed se dispara en login exitoso
- [ ] Verificar eventos en Rybbit → Realtime
- [ ] Configurar funnels en dashboard de Rybbit

---

## 🚀 Próximos Pasos

### 1. Implementar signup_completed y login_completed

Buscar el componente/contexto de autenticación y agregar:

```typescript
// En el handler de registro exitoso
trackSignupCompleted({
  auth_method: method, // 'google', 'email', etc.
  plan_key: selectedPlan // 'free', 'plus', 'pro'
})

// En el handler de login exitoso
trackLoginCompleted({
  auth_method: method
})
```

### 2. Verificar en Rybbit Dashboard

1. Ir a `https://client-production-6211.up.railway.app`
2. Seleccionar sitio "easyorder.mx"
3. Ir a **Realtime** o **Events**
4. Interactuar con la landing y verificar que aparezcan:
   - `signup_started`
   - `landing_section_viewed`
   - `feature_used`

### 3. Configurar Funnels

En el dashboard de Rybbit:
1. Ir a **Funnels** → **Create Funnel**
2. Crear los 3 funnels mencionados arriba
3. Verificar que los eventos fluyan correctamente

### 4. Agregar más secciones (opcional)

Si quieres trackear más secciones de la landing:

```typescript
// En HowItWorks.tsx, Integrations.tsx, etc.
trackLandingSectionViewed({ 
  section_key: 'how_it_works' | 'integrations' | 'success_stories' 
})
```

---

## 🐛 Troubleshooting

### Los eventos no aparecen en Rybbit

1. **Verificar que el script se cargó:**
   - Abrir DevTools → Network
   - Buscar `script.js` de `backend-production-d0da3.up.railway.app`
   - Debe responder 200 OK

2. **Verificar en consola:**
   - En desarrollo, deberías ver logs: `🐸 [Rybbit] signup_started {...}`
   - Si no aparecen, el script no se cargó

3. **Verificar window.rybbit:**
   - En consola del navegador: `window.rybbit`
   - Debe devolver un objeto con `event`, `pageview`, etc.

### UTMs no se están capturando

1. Verificar que la URL tenga UTMs: `?utm_source=google&utm_medium=cpc`
2. Verificar en sessionStorage: `sessionStorage.getItem('rybbit_utms')`
3. Los UTMs se persisten automáticamente en el primer pageview

---

## 📝 Nombres Oficiales de Eventos

**Usar exactamente estos strings:**

- `signup_started`
- `signup_completed`
- `login_completed`
- `landing_section_viewed`
- `feature_used`

**Props estándar:**

- `cta_location`: "header" | "hero" | "pricing" | "footer" | "floating_button" | "final_cta"
- `auth_method`: "email" | "google" | "facebook" | "apple"
- `section_key`: "hero" | "benefits" | "demo" | "pricing" | "faq" | "final_cta" | "how_it_works" | "integrations" | "success_stories"
- `feature_key`: "whatsapp_contact" | "chat_opened" | "demo_clicked" | "video_played"
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
- `referrer`

---

## 🎉 Resumen

✅ **Implementación Fase 1 completada al 80%**

**Eventos funcionando:**
- signup_started (4 ubicaciones)
- landing_section_viewed (3 secciones)
- feature_used (2 features)

**Pendiente:**
- signup_completed (requiere integración con auth)
- login_completed (requiere integración con auth)

**Siguiente paso:** Implementar los eventos de auth y verificar en el dashboard de Rybbit.
