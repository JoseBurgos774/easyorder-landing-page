# Documentación de Eventos Rybbit - EasyOrder Landing Page

## 📋 Índice
1. [Configuración del Script](#configuración-del-script)
2. [Eventos de Registro y Autenticación](#eventos-de-registro-y-autenticación)
3. [Eventos de Navegación y Secciones](#eventos-de-navegación-y-secciones)
4. [Eventos de Interacción](#eventos-de-interacción)
5. [Eventos de Tiempo y Engagement](#eventos-de-tiempo-y-engagement)
6. [Flujo de Datos](#flujo-de-datos)
7. [Cómo Interpretar los Datos](#cómo-interpretar-los-datos)

---

## Configuración del Script

El script de Rybbit está configurado en `src/app/layout.tsx` con las siguientes opciones habilitadas:

```html
<Script
  src="https://api-rybbit.nexgen.systems/api/script.js"
  data-site-id="1"
  data-session-replay="true"
  data-track-errors="true"
  strategy="afterInteractive"
/>
```

### Funcionalidades Habilitadas

| Funcionalidad | Atributo | Descripción |
|---------------|----------|-------------|
| **Session Replay** | `data-session-replay="true"` | Graba las sesiones de usuario para reproducción visual. Captura movimientos del mouse, clics, scroll y cambios en el DOM. |
| **Error Tracking** | `data-track-errors="true"` | Captura errores de JavaScript y promesas rechazadas automáticamente. Solo errores del mismo origen. |
| **SPA Tracking** | Automático | Trackea navegación en aplicaciones de página única (Next.js). |
| **Outbound Links** | Automático | Trackea clics en enlaces externos. |

---

## Eventos de Registro y Autenticación

### 1. `signup_started`
**Descripción:** Se dispara cuando el usuario hace clic en cualquier CTA de registro.

**Cuándo se dispara:**
- Click en botón "Prueba Gratis" en Hero
- Click en botón de registro en Header
- Click en plan en Pricing
- Click en CTA final

**Propiedades:**
```typescript
{
  cta_location: 'hero' | 'header' | 'pricing' | 'footer' | 'floating_button' | 'final_cta';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  referrer?: string;
}
```

**Archivo:** `src/lib/rybbit-tracking.ts` → `trackSignupStarted()`

---

### 2. `email_submitted` ⭐ NUEVO
**Descripción:** Se dispara cuando el usuario envía su correo electrónico (ANTES de saber si el registro fue exitoso).

**Propósito:** Distinguir entre usuarios que solo pusieron su correo vs usuarios que completaron el registro.

**Cuándo se dispara:**
- Al enviar el formulario de email en el modal de autenticación

**Propiedades:**
```typescript
{
  email_domain?: string;  // ej: "gmail.com", "hotmail.com"
  cta_location?: 'hero' | 'header' | 'pricing' | 'footer' | 'floating_button' | 'final_cta' | 'modal';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

### 3. `registration_pending_verification` ⭐ NUEVO
**Descripción:** Se dispara cuando el usuario envió su correo pero el registro queda pendiente de verificación.

**Propósito:** Identificar usuarios que NO completaron el registro (solo pusieron correo).

**Cuándo se dispara:**
- Cuando el backend responde que el correo necesita verificación
- El usuario NO ha completado el registro aún

**Propiedades:**
```typescript
{
  auth_method: 'email';
  email_domain?: string;
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

### 4. `signup_completed`
**Descripción:** Se dispara cuando el registro se completa exitosamente.

**Cuándo se dispara:**
- Registro exitoso con Google (nuevo usuario)
- Registro exitoso con Email (verificación no requerida)

**Propiedades:**
```typescript
{
  auth_method: 'email' | 'google' | 'facebook' | 'apple';
  plan_key?: 'trial' | 'free' | 'plus' | 'pro';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

### 5. `login_completed`
**Descripción:** Se dispara cuando un usuario existente hace login exitosamente.

**Cuándo se dispara:**
- Login exitoso con Google (usuario existente)

**Propiedades:**
```typescript
{
  auth_method: 'email' | 'google' | 'facebook' | 'apple';
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

### 6. `oauth_error`
**Descripción:** Se dispara cuando falla un intento de autenticación.

**Cuándo se dispara:**
- Error en autenticación con Google
- Error en registro con Email

**Propiedades:**
```typescript
{
  auth_method: 'google' | 'facebook' | 'whatsapp' | 'apple' | 'email';
  error_code?: string;
  error_message?: string;
  step?: 'modal_open' | 'credential_received' | 'backend_call' | 'profile_completion' | 'register_email';
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

### 7. `modal_abandoned`
**Descripción:** Se dispara cuando el usuario cierra el modal sin completar la autenticación.

**Cuándo se dispara:**
- Click en X o fuera del modal
- Presionar Escape

**Propiedades:**
```typescript
{
  time_spent_seconds: number;
  auth_method_attempted?: 'google' | 'facebook' | 'whatsapp' | 'email' | 'none';
  step_reached?: 'modal_opened' | 'oauth_initiated' | 'error_shown';
}
```

**Archivo:** `src/contexts/AuthModalContext.tsx`

---

## Eventos de Navegación y Secciones

### 8. `landing_section_viewed` ⭐ MEJORADO
**Descripción:** Se dispara cuando una sección del homepage se vuelve visible (40% del viewport).

**Propósito:** Saber exactamente en qué sección se quedó el usuario antes de salir.

**Cuándo se dispara:**
- Cuando el usuario hace scroll y una sección entra en el viewport (40% visible)
- Solo una vez por sesión por sección

**Secciones trackeadas:**
| Sección | `section_key` | `order` |
|---------|---------------|---------|
| Hero | `hero` | 1 |
| Problema/Solución | `problem_solution` | 2 |
| Cómo Funciona | `how_it_works` | 3 |
| Segmentos | `segment_tabs` | 4 |
| Precios | `pricing` | 7 |
| FAQ | `faq` | 8 |
| CTA Final | `final_cta` | 9 |

`success_stories` (5) e `integrations` (6) ya no existen: sus secciones se
retiraron. Los `order` 7, 8 y 9 no se renumeran para no romper la serie historica
de `section_order`.

**Propiedades:**
```typescript
{
  section_key: 'hero' | 'problem_solution' | 'how_it_works' | 'segment_tabs' | 'success_stories' | 'integrations' | 'pricing' | 'faq' | 'final_cta';
  order?: number;  // Posición de la sección (1-9)
  variant?: 'a' | 'b';  // Para A/B testing
}
```

**Archivo:** `src/components/SectionTracker.tsx`, `src/app/page.tsx`

---

### 9. `scroll_depth_reached` ⭐ NUEVO
**Descripción:** Se dispara cuando el usuario alcanza cierto porcentaje de scroll.

**Cuándo se dispara:**
- Al alcanzar 25%, 50%, 75%, 90%, 100% de scroll
- Solo una vez por sesión por milestone

**Propiedades:**
```typescript
{
  depth_percentage: 25 | 50 | 75 | 90 | 100;
  page?: string;  // pathname de la página
}
```

**Archivo:** `src/hooks/useScrollTracking.ts`

---

### 10. `landing_exit_intent`
**Descripción:** Se dispara cuando el usuario muestra intención de salir (mouse sale del viewport superior).

**Propiedades:**
```typescript
{
  last_section_viewed?: string;
  time_on_page_seconds: number;
  scroll_depth_percentage: number;
}
```

**Archivo:** `src/lib/rybbit-tracking.ts` → `trackLandingExitIntent()`

---

## Eventos de Interacción

### 11. `feature_used`
**Descripción:** Se dispara cuando el usuario interactúa con funcionalidades específicas.

**Cuándo se dispara:**
- Reproducir video del Hero
- Toggle de ciclo de facturación en Pricing
- Click en WhatsApp de contacto

**Propiedades:**
```typescript
{
  feature_key: 'whatsapp_contact' | 'chat_opened' | 'demo_opened' | 'video_played' | 'pricing_toggle_monthly' | 'pricing_toggle_yearly';
  context?: string;
}
```

**Archivo:** `src/lib/rybbit-tracking.ts` → `trackFeatureUsed()`

---

### 12. `plan_selected`
**Descripción:** Se dispara cuando el usuario selecciona un plan.

**Propiedades:**
```typescript
{
  plan_key: 'free' | 'trial' | 'plus' | 'pro' | 'enterprise';
  billing_cycle?: 'monthly' | 'yearly';
  auth_method?: 'google' | 'facebook' | 'whatsapp' | 'email';
  source?: 'signup_flow' | 'upgrade_flow' | 'settings';
}
```

**Archivo:** `src/components/PlanSelector.tsx`

---

## Eventos de Tiempo y Engagement

### 13. `activation_milestone_reached`
**Descripción:** Se dispara cuando el usuario alcanza un umbral de tiempo en la página.

**Cuándo se dispara:**
- 10 segundos en la página
- 30 segundos en la página
- 60 segundos en la página

**Propiedades:**
```typescript
{
  milestone_key: 'time_10s' | 'time_30s' | 'time_60s';
  page?: string;
}
```

**Archivo:** `src/components/TimeOnPageTracker.tsx`

---

## Flujo de Datos

### Flujo de Registro con Email

```
Usuario abre modal
    ↓
signup_started (cta_location: 'hero')
    ↓
Usuario ingresa email y envía
    ↓
email_submitted (email_domain: 'gmail.com')
    ↓
    ├─→ Si requiere verificación:
    │       registration_pending_verification
    │       (El usuario NO completó el registro)
    │
    └─→ Si registro exitoso:
            signup_completed (auth_method: 'email')
            (El usuario SÍ completó el registro)
```

### Flujo de Navegación

```
Usuario entra a la página
    ↓
landing_section_viewed (section_key: 'hero', order: 1)
    ↓
activation_milestone_reached (milestone_key: 'time_10s')
    ↓
Usuario hace scroll
    ↓
scroll_depth_reached (depth_percentage: 25)
    ↓
landing_section_viewed (section_key: 'problem_solution', order: 2)
    ↓
... continúa según scroll ...
    ↓
Si el usuario sale:
    - Última sección vista indica dónde abandonó
    - scroll_depth indica qué tanto vio de la página
```

---

## Cómo Interpretar los Datos

### Problema: "Usuarios ponen correo pero no se registran"

**Solución implementada:**

1. **`email_submitted`** → Usuario envió su correo
2. **`registration_pending_verification`** → Usuario NO completó registro (necesita verificar)
3. **`signup_completed`** → Usuario SÍ completó registro

**Query en Rybbit:**
```
Usuarios que pusieron correo pero NO completaron:
  email_submitted - signup_completed = usuarios perdidos

Tasa de conversión real:
  signup_completed / email_submitted * 100
```

### Problema: "No sé en qué sección se salen los usuarios"

**Solución implementada:**

Cada sección tiene tracking con `landing_section_viewed` y un `order` numérico.

**Análisis:**
- Si un usuario tiene `order: 3` como última sección → abandonó en "Cómo Funciona"
- Si un usuario tiene `scroll_depth: 50` → vio la mitad de la página

**Query en Rybbit:**
```
Última sección vista por usuarios que NO convirtieron:
  Filtrar: signup_completed = 0
  Agrupar por: MAX(landing_section_viewed.order)
```

### Problema: "Quiero ver replays de errores"

**Solución implementada:**

Con `data-track-errors="true"` y `data-session-replay="true"`:

1. Ve a Rybbit → Errors
2. Filtra por tipo de error
3. Click en "View Session" para ver el replay

---

## Resumen de Eventos

| Evento | Propósito | Archivo Principal |
|--------|-----------|-------------------|
| `signup_started` | Inicio de intención de registro | `AuthModalContext.tsx` |
| `email_submitted` | Usuario envió correo | `AuthModalContext.tsx` |
| `registration_pending_verification` | Registro pendiente | `AuthModalContext.tsx` |
| `signup_completed` | Registro exitoso | `AuthModalContext.tsx` |
| `login_completed` | Login exitoso | `AuthModalContext.tsx` |
| `oauth_error` | Error de autenticación | `AuthModalContext.tsx` |
| `modal_abandoned` | Modal cerrado sin completar | `AuthModalContext.tsx` |
| `landing_section_viewed` | Sección visible | `SectionTracker.tsx` |
| `scroll_depth_reached` | Porcentaje de scroll | `useScrollTracking.ts` |
| `landing_exit_intent` | Intención de salir | `rybbit-tracking.ts` |
| `feature_used` | Uso de funcionalidad | `rybbit-tracking.ts` |
| `plan_selected` | Selección de plan | `PlanSelector.tsx` |
| `activation_milestone_reached` | Tiempo en página | `TimeOnPageTracker.tsx` |

---

## Configuración Adicional

### Habilitar Web Vitals (opcional)

Para métricas de rendimiento, agregar al script:

```html
data-web-vitals="true"
```

### Deshabilitar tracking de query strings (privacidad)

```html
data-track-query="false"
```

### Patrones a ignorar

```html
data-skip-patterns='["/admin/**", "/preview/*"]'
```

---

*Documentación generada: Marzo 2026*
*Versión de Rybbit: v1.4.1*
