# Plan de Implementación del Pixel de Facebook para EasyOrder.mx

## 📊 ANÁLISIS DE MÉTRICAS ACTUALES DEL SITIO

### 1. **Eventos de Conversión Principales**

#### A. Formularios
- **Formulario de Demo** (`src/components/sections/DemoForm.tsx`)
  - Campos: nombre del negocio, nombre completo, teléfono, email
  - Intereses: menú digital, sistema POS, delivery, inventario, analytics, reducir nómina
  - Fuente de referencia (Google, redes sociales, amigo, etc.)
  - Pedidos mensuales estimados (<100, 100-300, 301-400, 401-600, >600)
  - **Evento actual GA4:** `generate_lead`
  - **Redirección:** `https://demo.easyorder.mx`

- **Formulario de Contacto** (`src/components/SeccionContacto.jsx`)
  - Campos: nombre, correo, restaurante, mensaje
  - Integración dual: EmailJS + HubSpot (Portal ID: 50326574)
  - **Evento actual GA4:** No tracking específico
  - **Valor de conversión estimado:** Lead calificado

#### B. Interacciones con Planes de Precios
- **Vista de planes** (`src/components/sections/Pricing.tsx`)
  - 4 planes disponibles: Free, Plus ($349 MXN), Pro ($899 MXN), Enterprise (Custom)
  - Toggle anual/mensual con 20% descuento
  - **Eventos GA4 actuales:**
    - `view_item` (trackPlanView)
    - `begin_checkout` (trackFreeTrial)
    - `select_content` (trackPricingClick)

#### C. Métricas de Engagement
- **Scroll Depth** (`src/hooks/useScrollTracking.ts`)
  - Milestones: 25%, 50%, 75%, 90%, 100%
  - Tracking automático con throttling para performance

- **Tiempo en Página** (`src/lib/analytics.ts`)
  - Función: `trackTimeOnPage(seconds, page)`

- **Navegación y CTAs**
  - CTAs principales:
    - "Solicitar Demo Gratis"
    - "Ver Planes"
    - "Contactar por WhatsApp" (5216672729900)
  - **Evento GA4:** `cta_click`

- **Interacción con Videos**
  - Videos demo en hero section y secciones de beneficios
  - **Evento GA4:** `play` en categoría `Video`

- **FAQ Clicks**
  - Categorías: General, Precios, Características, Soporte
  - **Evento GA4:** `faq_click`

### 2. **Integraciones Actuales de Terceros**

- **Google Analytics 4:** G-K7QHW7RJ6S
- **HubSpot Forms:** Portal 50326574, Form a05edaeb-188b-445a-b677-700f5c7f9cf8
- **EmailJS:** Para envío de formularios
- **WhatsApp Business:** Integración directa para contacto

### 3. **Flujos de Usuario Importantes**

1. **Flujo de Conversión Principal:**
   - Landing → Hero → Features → Pricing → Demo Form → Redirect a demo.easyorder.mx

2. **Flujo de Contacto Directo:**
   - Landing → Contacto → Formulario/WhatsApp → Lead en HubSpot

3. **Flujo de Investigación:**
   - Landing → Features → FAQ → Pricing → Contacto

---

## 🎯 PLAN DE IMPLEMENTACIÓN DEL PIXEL DE FACEBOOK

### FASE 1: Configuración Base del Pixel

#### Paso 1.1: Crear archivo de configuración del Pixel

**Archivo:** `src/lib/facebook-pixel.ts`

```typescript
// Facebook Pixel Configuration for EasyOrder.mx
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID || '1070934041749098';

// Tipos de TypeScript para eventos personalizados
export interface FacebookEventParams {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  predicted_ltv?: number;
  num_items?: number;
  search_string?: string;
  status?: boolean;
  [key: string]: any;
}

// Extender Window interface para Facebook Pixel
declare global {
  interface Window {
    fbq?: (
      track: 'track' | 'trackCustom' | 'init' | 'trackSingle' | 'trackSingleCustom',
      event: string,
      params?: FacebookEventParams
    ) => void;
    _fbq?: any;
  }
}

/**
 * Inicializar el Pixel de Facebook
 */
export const initFacebookPixel = () => {
  if (typeof window !== 'undefined' && !window.fbq) {
    // Función base de Facebook Pixel
    const fbq = function() {
      // @ts-ignore
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };

    if (!window.fbq) {
      window.fbq = fbq as any;
    }

    // @ts-ignore
    window.fbq.push = window.fbq;
    // @ts-ignore
    window.fbq.loaded = true;
    // @ts-ignore
    window.fbq.version = '2.0';
    // @ts-ignore
    window.fbq.queue = [];

    // Cargar el script del pixel
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    // Inicializar el pixel
    window.fbq('init', FB_PIXEL_ID);

    // Track PageView inicial
    window.fbq('track', 'PageView');

    console.log('✅ Facebook Pixel inicializado:', FB_PIXEL_ID);
  }
};

/**
 * Rastrear evento estándar de Facebook
 */
export const trackFBEvent = (
  event: 'PageView' | 'ViewContent' | 'Search' | 'AddToCart' | 'AddToWishlist' |
         'InitiateCheckout' | 'AddPaymentInfo' | 'Purchase' | 'Lead' | 'CompleteRegistration' |
         'Contact' | 'Schedule' | 'SubmitApplication' | 'StartTrial' | 'Subscribe',
  params?: FacebookEventParams
) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', event, params);
    console.log('📊 FB Pixel Event:', event, params);
  }
};

/**
 * Rastrear evento personalizado
 */
export const trackFBCustomEvent = (eventName: string, params?: FacebookEventParams) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, params);
    console.log('📊 FB Custom Event:', eventName, params);
  }
};

/**
 * Eventos específicos para EasyOrder
 */

// Lead - Formulario de Demo completado
export const trackDemoFormSubmit = (data: {
  businessName: string;
  email: string;
  phone: string;
  interests: string;
  monthlyOrders: string;
  referralSource: string;
}) => {
  trackFBEvent('Lead', {
    content_name: 'Demo Form Submission',
    content_category: 'Demo Request',
    value: 100, // Valor estimado de un lead calificado
    currency: 'MXN',
    predicted_ltv: 4188, // LTV promedio anual (Plan Pro)
    status: true
  });

  // Evento personalizado con más detalles
  trackFBCustomEvent('DemoFormCompleted', {
    business_name: data.businessName,
    interests: data.interests,
    monthly_orders: data.monthlyOrders,
    referral_source: data.referralSource
  });
};

// Lead - Formulario de Contacto completado
export const trackContactFormSubmit = (data: {
  nombre: string;
  correo: string;
  restaurante: string;
}) => {
  trackFBEvent('Contact', {
    content_name: 'Contact Form Submission',
    content_category: 'Contact',
    value: 50, // Valor estimado de contacto general
    currency: 'MXN',
    status: true
  });

  trackFBCustomEvent('ContactFormCompleted', {
    has_restaurant: !!data.restaurante
  });
};

// ViewContent - Vista de plan específico
export const trackPlanView = (plan: {
  name: string;
  price: number;
  billingCycle: 'monthly' | 'annual';
}) => {
  trackFBEvent('ViewContent', {
    content_name: `Plan ${plan.name}`,
    content_category: 'Pricing Plan',
    content_type: 'product',
    value: plan.price,
    currency: 'MXN',
    content_ids: [plan.name.toLowerCase()],
  });
};

// InitiateCheckout - Click en botón de plan
export const trackPlanCheckout = (plan: {
  name: string;
  price: number;
  billingCycle: 'monthly' | 'annual';
}) => {
  trackFBEvent('InitiateCheckout', {
    content_name: `Plan ${plan.name}`,
    content_category: 'Pricing Plan',
    value: plan.price,
    currency: 'MXN',
    num_items: 1,
    content_ids: [plan.name.toLowerCase()],
  });

  trackFBCustomEvent('PlanSelected', {
    plan_name: plan.name,
    plan_price: plan.price,
    billing_cycle: plan.billingCycle
  });
};

// StartTrial - Inicio de prueba gratuita
export const trackStartTrial = (plan: string) => {
  trackFBEvent('StartTrial', {
    content_name: `Trial - ${plan}`,
    content_category: 'Free Trial',
    value: 0,
    currency: 'MXN',
    predicted_ltv: 4188, // LTV estimado si se convierte
  });
};

// Engagement - Scroll depth milestone
export const trackScrollMilestone = (percentage: number) => {
  trackFBCustomEvent('ScrollDepth', {
    scroll_percentage: percentage,
    content_name: 'Landing Page',
  });
};

// Engagement - Video Play
export const trackVideoPlay = (videoId: string) => {
  trackFBCustomEvent('VideoPlay', {
    video_id: videoId,
    content_type: 'video',
  });
};

// Engagement - FAQ Interaction
export const trackFAQInteraction = (question: string, category: string) => {
  trackFBCustomEvent('FAQClick', {
    question_category: category,
    content_name: 'FAQ Interaction',
  });
};

// Engagement - WhatsApp Click
export const trackWhatsAppClick = (source: string) => {
  trackFBCustomEvent('WhatsAppClick', {
    click_source: source,
    content_name: 'WhatsApp Contact',
  });

  trackFBEvent('Contact', {
    content_name: 'WhatsApp Contact Click',
    content_category: 'Contact',
    value: 75, // WhatsApp leads suelen ser más calificados
    currency: 'MXN',
  });
};

// Search - Si se implementa búsqueda
export const trackSearch = (searchTerm: string) => {
  trackFBEvent('Search', {
    search_string: searchTerm,
    content_category: 'Site Search',
  });
};

// Engagement - CTA Clicks
export const trackCTAClick = (ctaName: string, location: string) => {
  trackFBCustomEvent('CTAClick', {
    cta_name: ctaName,
    cta_location: location,
    content_name: `CTA: ${ctaName}`,
  });
};

// Engagement - Navigation
export const trackNavigation = (section: string) => {
  trackFBCustomEvent('Navigation', {
    section_name: section,
    content_category: 'Site Navigation',
  });
};

// Time on Page milestone (ej: 30s, 60s, 120s)
export const trackTimeOnPage = (seconds: number) => {
  if (seconds % 30 === 0 && seconds <= 120) {
    trackFBCustomEvent('TimeOnPage', {
      duration_seconds: seconds,
      content_name: 'Engagement Time',
    });
  }
};
```

#### Paso 1.2: Crear componente de Facebook Pixel para Next.js

**Archivo:** `src/components/FacebookPixel.tsx`

```typescript
'use client'

import { initFacebookPixel, FB_PIXEL_ID } from '@/lib/facebook-pixel'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'

export default function FacebookPixel() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Inicializar el pixel cuando el componente se monte
    initFacebookPixel()
  }, [])

  useEffect(() => {
    // Track page view cuando cambie la ruta
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView')
    }
  }, [pathname, searchParams])

  if (!FB_PIXEL_ID) {
    return null
  }

  return (
    <>
      {/* Pixel de Facebook - Script base */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />

      {/* Noscript fallback */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
          alt="fb-pixel"
        />
      </noscript>
    </>
  )
}
```

#### Paso 1.3: Variables de Entorno

**Archivo:** `.env.local` (crear si no existe)

```env
# Facebook Pixel
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098

# Token de acceso para Conversions API (opcional, recomendado)
FB_ACCESS_TOKEN=EAAVlHioMRmwBPw1DqDP5ZAq4XiPGtuTyfzqwvsklLpsxF96EuSIXVeYljGuLwimMpSr5drZCHbJzAvqnKBOQgsBro4QcNpHIBT0gOpIgQZCGIvcgvKkO7wrBz2GoUzUZCmZB5G1KrjNAfRImYJkp6t1PZAn9VZAzm0kJpygF8Jlhxj7gZBa2ObU1dya8XZCjXqpRRL22ZAqbkaBrdFWZB4Ue4XBDNyPGqmXBqpEIZCjxtEtLh6sD2R3wg1cLlXun03VlZCFEz3WOi3xoST6iRpomEOCZAGRVcO1pxFKT5nJLfjgqWrplBpCKNnp2EnZBSwXfgDjCH7v

# Dataset Quality API Token
TOKEN_META_DATASET_QUALITY_API=EAAYsr1hZAdVoBP9ZBc0EEUyaIxBLuQ83qP88Q1tJaBy2mn5NUEhvutYgyszk9LQi1GPCXK3kMzZAYZAfcbI6S4LDjLEnO6M2K9JfZB975ZCMo1EwoxGdnWEr0s0MZBVBuSqs5OkMrvmbvEczZAIzQtHZBLiMl70ZAgVhPz8UhrKQOXn9BEmy15V45GNNbTDSvoDgZDZD
```

**Archivo:** `.env.example` (actualizar)

```env
# Facebook Pixel
NEXT_PUBLIC_FB_PIXEL_ID=your_pixel_id_here
FB_ACCESS_TOKEN=your_facebook_access_token_here
TOKEN_META_DATASET_QUALITY_API=your_dataset_quality_token_here
```

---

### FASE 2: Integración en el Layout Principal

#### Paso 2.1: Actualizar layout.tsx

Modificar `src/app/layout.tsx` para incluir el componente de Facebook Pixel:

```typescript
// Agregar después de la importación de GoogleAnalytics
import FacebookPixel from '@/components/FacebookPixel'

// ... dentro del return, después de GoogleAnalytics
<Suspense fallback={null}>
  <GoogleAnalytics />
</Suspense>

{/* Facebook Pixel */}
<Suspense fallback={null}>
  <FacebookPixel />
</Suspense>
```

---

### FASE 3: Implementación de Eventos en Componentes

#### Paso 3.1: Formulario de Demo

**Archivo:** `src/components/sections/DemoForm.tsx`

```typescript
// Importar las funciones de Facebook Pixel
import { trackDemoFormSubmit as trackFBDemoSubmit, trackCTAClick as trackFBCTAClick } from '@/lib/facebook-pixel'

// En la función onSubmit, después del tracking de GA:
const onSubmit = async (data: DemoFormData) => {
  setIsSubmitting(true)

  // Track form submission in Google Analytics (EXISTENTE)
  gtag.trackDemoFormSubmit({
    businessName: data.businessName,
    email: data.email,
    // ...
  })

  // ✅ NUEVO: Track en Facebook Pixel
  trackFBDemoSubmit({
    businessName: data.businessName,
    email: data.email,
    phone: data.phone,
    interests: Object.entries(data.interests)
      .filter(([_, value]) => value)
      .map(([key]) => key)
      .join(','),
    monthlyOrders: data.monthlyOrders,
    referralSource: data.referralSource,
  })

  // ... resto del código existente
}
```

#### Paso 3.2: Formulario de Contacto

**Archivo:** `src/components/SeccionContacto.jsx`

```javascript
// Importar al inicio del archivo
import { trackContactFormSubmit as trackFBContact } from '../lib/facebook-pixel';

// En manejarEnvio, después de enviar por EmailJS:
const manejarEnvio = async (e) => {
  e.preventDefault();

  // ... código existente de EmailJS ...

  try {
    await send(/* ... */);

    // ✅ NUEVO: Track en Facebook Pixel
    trackFBContact({
      nombre: formulario.nombre,
      correo: formulario.correo,
      restaurante: formulario.restaurante,
    });

    // ... resto del código existente
  } catch (error) {
    console.error("Error al enviar el correo:", error);
  }
};
```

#### Paso 3.3: Sección de Precios

**Archivo:** `src/components/sections/Pricing.tsx`

```typescript
// Importar funciones de Facebook Pixel
import {
  trackPlanView as trackFBPlanView,
  trackPlanCheckout as trackFBPlanCheckout
} from '@/lib/facebook-pixel'

// En el componente, agregar useEffect para track de vista de plan seleccionado
useEffect(() => {
  if (selectedPlan !== null) {
    const plan = pricingPlans[selectedPlan]
    if (plan && plan.price !== null) {
      // Track vista del plan en Facebook
      trackFBPlanView({
        name: plan.name,
        price: billingCycle === 'annual'
          ? Math.round(plan.price * 0.8)
          : plan.price,
        billingCycle: billingCycle,
      })
    }
  }
}, [selectedPlan, billingCycle])

// En el onClick del botón de plan:
<Button
  onClick={() => {
    const plan = pricingPlans[index]

    // Track en Facebook Pixel
    if (plan.price !== null) {
      trackFBPlanCheckout({
        name: plan.name,
        price: billingCycle === 'annual'
          ? Math.round(plan.price * 0.8)
          : plan.price,
        billingCycle: billingCycle,
      })
    }

    // ... código existente
  }}
>
  {plan.cta}
</Button>
```

#### Paso 3.4: Scroll Tracking

**Archivo:** `src/hooks/useScrollTracking.ts`

```typescript
// Importar función de Facebook
import { trackScrollMilestone as trackFBScrollMilestone } from '@/lib/facebook-pixel'

// En handleScroll, después del tracking de GA:
milestones.forEach((milestone) => {
  if (
    percentage >= milestone &&
    !trackedMilestones.current.has(milestone)
  ) {
    trackedMilestones.current.add(milestone);
    trackScrollDepth(milestone); // GA existente

    // ✅ NUEVO: Track en Facebook
    trackFBScrollMilestone(milestone);
  }
});
```

#### Paso 3.5: Analytics Utils

**Archivo:** `src/lib/analytics.ts`

```typescript
// Importar funciones de Facebook
import {
  trackVideoPlay as trackFBVideoPlay,
  trackFAQInteraction as trackFBFAQClick,
  trackCTAClick as trackFBCTAClick,
  trackNavigation as trackFBNavigation,
  trackTimeOnPage as trackFBTimeOnPage
} from './facebook-pixel'

// Actualizar cada función para incluir FB tracking:

export const trackVideoPlay = (videoId: string) => {
  gtag.event({
    action: "play",
    category: "Video",
    label: videoId,
  });

  // ✅ NUEVO: Track en Facebook
  trackFBVideoPlay(videoId);
};

export const trackFAQClick = (question: string, category: string) => {
  gtag.event({
    action: "faq_click",
    category: "FAQ",
    label: `${category}: ${question}`,
  });

  // ✅ NUEVO: Track en Facebook
  trackFBFAQClick(question, category);
};

export const trackCTAClick = (ctaName: string, location: string) => {
  gtag.event({
    action: "cta_click",
    category: "CTA",
    label: `${ctaName} - ${location}`,
  });

  // ✅ NUEVO: Track en Facebook
  trackFBCTAClick(ctaName, location);
};

export const trackNavigation = (section: string) => {
  gtag.event({
    action: "navigation",
    category: "User Interaction",
    label: section,
  });

  // ✅ NUEVO: Track en Facebook
  trackFBNavigation(section);
};

export const trackTimeOnPage = (seconds: number, page: string) => {
  gtag.event({
    action: "time_on_page",
    category: "Engagement",
    label: page,
    value: seconds,
  });

  // ✅ NUEVO: Track en Facebook
  trackFBTimeOnPage(seconds);
};
```

#### Paso 3.6: WhatsApp Clicks

**Archivo:** `src/components/SeccionContacto.jsx`

```javascript
// Importar función de Facebook
import { trackWhatsAppClick as trackFBWhatsApp } from '../lib/facebook-pixel';

// En el botón de WhatsApp, agregar onClick:
<a
  href={`https://wa.me/5216672729900?text=Hola,%20me%20interesa%20modernizar%20mi%20restaurante`}
  target="_blank"
  rel="noopener noreferrer"
  className="btn w-100 fw-bold py-2"
  onClick={() => trackFBWhatsApp('contact_form')}
  style={{
    backgroundColor: "#25D366",
    color: "#fff",
  }}
>
  <WhatsAppIcon /> Enviar por WhatsApp
</a>
```

---

### FASE 4: Conversions API (Server-Side Tracking)

Para mejorar la precisión del tracking y evitar ad blockers, implementar Conversions API.

#### Paso 4.1: Instalar SDK de Facebook

```bash
npm install facebook-nodejs-business-sdk sha256
```

#### Paso 4.2: Crear utilidad para Conversions API

**Archivo:** `src/lib/facebook-conversions-api.ts`

```typescript
import { ServerEvent, EventRequest, UserData, CustomData, Content } from 'facebook-nodejs-business-sdk'
import crypto from 'crypto'

const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID || '1070934041749098'
const ACCESS_TOKEN = process.env.FB_ACCESS_TOKEN || ''

// Hash para datos de usuario (PII)
function hashData(data: string): string {
  return crypto.createHash('sha256').update(data.toLowerCase().trim()).digest('hex')
}

/**
 * Enviar evento a Conversions API
 */
export async function sendConversionEvent(
  eventName: string,
  eventId: string,
  userData: {
    email?: string
    phone?: string
    firstName?: string
    lastName?: string
    city?: string
    state?: string
    country?: string
    zipCode?: string
    clientIpAddress?: string
    clientUserAgent?: string
    fbc?: string // Facebook click ID
    fbp?: string // Facebook browser ID
  },
  customData?: {
    value?: number
    currency?: string
    contentName?: string
    contentCategory?: string
    contentIds?: string[]
    contents?: Array<{ id: string; quantity: number }>
    numItems?: number
    status?: string
    [key: string]: any
  },
  sourceUrl?: string
) {
  if (!ACCESS_TOKEN) {
    console.warn('⚠️ FB_ACCESS_TOKEN no configurado, no se puede usar Conversions API')
    return
  }

  try {
    // Crear UserData
    const user = new UserData()

    if (userData.email) {
      user.setEmail(hashData(userData.email))
    }
    if (userData.phone) {
      user.setPhone(hashData(userData.phone))
    }
    if (userData.firstName) {
      user.setFirstName(hashData(userData.firstName))
    }
    if (userData.lastName) {
      user.setLastName(hashData(userData.lastName))
    }
    if (userData.city) {
      user.setCity(hashData(userData.city))
    }
    if (userData.state) {
      user.setState(hashData(userData.state))
    }
    if (userData.country) {
      user.setCountryCode(hashData(userData.country || 'mx'))
    }
    if (userData.clientIpAddress) {
      user.setClientIpAddress(userData.clientIpAddress)
    }
    if (userData.clientUserAgent) {
      user.setClientUserAgent(userData.clientUserAgent)
    }
    if (userData.fbc) {
      user.setFbc(userData.fbc)
    }
    if (userData.fbp) {
      user.setFbp(userData.fbp)
    }

    // Crear CustomData
    const custom = new CustomData()
    if (customData) {
      if (customData.value) custom.setValue(customData.value)
      if (customData.currency) custom.setCurrency(customData.currency)
      if (customData.contentName) custom.setContentName(customData.contentName)
      if (customData.contentCategory) custom.setContentCategory(customData.contentCategory)
      if (customData.contentIds) custom.setContentIds(customData.contentIds)
      if (customData.numItems) custom.setNumItems(customData.numItems)
      if (customData.status) custom.setStatus(customData.status)

      // Contenidos específicos
      if (customData.contents) {
        const contents = customData.contents.map(item => {
          const content = new Content()
          content.setId(item.id)
          content.setQuantity(item.quantity)
          return content
        })
        custom.setContents(contents)
      }
    }

    // Crear ServerEvent
    const serverEvent = new ServerEvent()
      .setEventName(eventName)
      .setEventTime(Math.floor(Date.now() / 1000))
      .setUserData(user)
      .setCustomData(custom)
      .setEventSourceUrl(sourceUrl || 'https://easyorder.mx')
      .setActionSource('website')
      .setEventId(eventId) // Importante para deduplicación

    // Crear EventRequest
    const eventRequest = new EventRequest(ACCESS_TOKEN, PIXEL_ID)
      .setEvents([serverEvent])
      .setTestEventCode('TEST86585') // Usar solo en desarrollo, remover en producción

    // Enviar evento
    const response = await eventRequest.execute()

    console.log('✅ Conversion API Event sent:', eventName, response)
    return response
  } catch (error) {
    console.error('❌ Error sending Conversion API event:', error)
    throw error
  }
}
```

#### Paso 4.3: API Route para Demo Form

**Archivo:** `src/app/api/track-demo-submission/route.ts`

```typescript
import { sendConversionEvent } from '@/lib/facebook-conversions-api'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      businessName,
      fullName,
      email,
      phone,
      interests,
      monthlyOrders,
      referralSource,
      eventId, // ID único del evento para deduplicación
      fbp, // Facebook browser ID
      fbc, // Facebook click ID
    } = body

    // Separar nombre en firstName y lastName
    const [firstName, ...lastNameParts] = fullName.split(' ')
    const lastName = lastNameParts.join(' ')

    // Obtener IP y User-Agent del cliente
    const clientIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || ''
    const userAgent = request.headers.get('user-agent') || ''

    // Enviar a Conversions API
    await sendConversionEvent(
      'Lead', // Evento estándar de Facebook
      eventId,
      {
        email,
        phone,
        firstName,
        lastName,
        country: 'mx',
        clientIpAddress: clientIp,
        clientUserAgent: userAgent,
        fbp,
        fbc,
      },
      {
        value: 100,
        currency: 'MXN',
        contentName: 'Demo Form Submission',
        contentCategory: 'Demo Request',
        status: 'completed',
        // Datos adicionales personalizados
        business_name: businessName,
        interests: interests,
        monthly_orders: monthlyOrders,
        referral_source: referralSource,
      },
      'https://easyorder.mx/'
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error tracking demo submission:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to track event' },
      { status: 500 }
    )
  }
}
```

#### Paso 4.4: Actualizar DemoForm para usar Conversions API

**Archivo:** `src/components/sections/DemoForm.tsx`

```typescript
// Generar ID único para el evento (para deduplicación)
const generateEventId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Obtener Facebook cookies (fbp, fbc)
const getFacebookCookies = () => {
  if (typeof document === 'undefined') return {}

  const fbp = document.cookie
    .split('; ')
    .find(row => row.startsWith('_fbp='))
    ?.split('=')[1]

  const fbc = document.cookie
    .split('; ')
    .find(row => row.startsWith('_fbc='))
    ?.split('=')[1]

  return { fbp, fbc }
}

const onSubmit = async (data: DemoFormData) => {
  setIsSubmitting(true)

  const eventId = generateEventId()
  const { fbp, fbc } = getFacebookCookies()

  // Track en Google Analytics (EXISTENTE)
  gtag.trackDemoFormSubmit({ /* ... */ })

  // Track en Facebook Pixel (EXISTENTE)
  trackFBDemoSubmit({ /* ... */ })

  // ✅ NUEVO: Track en Conversions API (server-side)
  try {
    await fetch('/api/track-demo-submission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        businessName: data.businessName,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        interests: Object.entries(data.interests)
          .filter(([_, value]) => value)
          .map(([key]) => key)
          .join(','),
        monthlyOrders: data.monthlyOrders,
        referralSource: data.referralSource,
        eventId, // Para deduplicación con pixel
        fbp,
        fbc,
      }),
    })
  } catch (error) {
    console.error('Error sending to Conversions API:', error)
    // No bloquear el flujo si falla
  }

  // ... resto del código
}
```

---

### FASE 5: Configuración en Facebook Business Manager

#### Paso 5.1: Verificar Dominio en Facebook

1. Ir a **Business Settings** → **Brand Safety** → **Domains**
2. Agregar `easyorder.mx`
3. Verificar con meta-tag HTML (ya debería estar en `layout.tsx`)
4. O verificar con archivo en `/public/.well-known/`

#### Paso 5.2: Configurar Origen de Datos (Data Source)

1. Ir a **Events Manager** → Pixel `1070934041749098`
2. Click en **Settings** → **Data Sources**
3. Agregar **Website** con URL: `https://easyorder.mx`
4. En **Connection Method**, seleccionar:
   - ✅ **Meta Pixel** (para tracking del navegador)
   - ✅ **Conversions API** (para tracking del servidor)

#### Paso 5.3: Configurar Eventos Personalizados

1. Ir a **Events Manager** → **Custom Conversions**
2. Crear conversiones personalizadas para:
   - **Demo Form Lead**: URL contiene `/demo` + evento `Lead`
   - **Contact Form Lead**: Evento `Contact`
   - **Plan View**: Evento `ViewContent` + URL contiene `/planes`
   - **Plan Checkout**: Evento `InitiateCheckout`
   - **WhatsApp Contact**: Evento personalizado `WhatsAppClick`

#### Paso 5.4: Configurar Event Matching Quality

1. Ir a **Events Manager** → **Data Sources** → **easyorder.mx**
2. Click en **Event Matching & Quality**
3. Asegurar que se estén enviando:
   - ✅ Email (hashed)
   - ✅ Phone (hashed)
   - ✅ First Name (hashed)
   - ✅ Last Name (hashed)
   - ✅ Client IP Address
   - ✅ Client User Agent
   - ✅ Event ID (para deduplicación)
   - ✅ fbp cookie
   - ✅ fbc cookie (si disponible)

#### Paso 5.5: Configurar Aggregated Event Measurement (iOS 14+)

Para lidiar con las restricciones de iOS 14+:

1. Ir a **Events Manager** → **Aggregated Event Measurement**
2. Verificar dominio `easyorder.mx`
3. Priorizar eventos (máximo 8) en orden de importancia:
   1. **Lead** (Demo Form)
   2. **Contact** (Contact Form)
   3. **InitiateCheckout** (Plan Selection)
   4. **ViewContent** (Plan View)
   5. **StartTrial** (Free Trial)
   6. **PageView**
   7. Eventos personalizados según necesidad

---

### FASE 6: Testing y Validación

#### Paso 6.1: Usar Facebook Pixel Helper

1. Instalar extensión [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/)
2. Navegar a `https://easyorder.mx`
3. Verificar que el pixel se cargue correctamente
4. Probar cada evento:
   - ✅ PageView al cargar
   - ✅ ViewContent al ver planes
   - ✅ Lead al completar demo form
   - ✅ Contact al completar contact form
   - ✅ Eventos personalizados

#### Paso 6.2: Usar Test Events en Events Manager

1. Usar el código de prueba: `TEST86585` (ya configurado en Conversions API)
2. Ir a **Events Manager** → **Test Events**
3. Realizar acciones en el sitio
4. Verificar que los eventos aparezcan en tiempo real
5. Revisar datos enviados (email hash, user data, etc.)

#### Paso 6.3: Verificar Event Match Quality

1. Ir a **Events Manager** → **Overview**
2. Revisar **Event Match Quality** score
3. Objetivo: >7.0/10
4. Si es bajo, agregar más parámetros de usuario (email, phone, etc.)

#### Paso 6.4: Verificar Deduplicación

1. Completar un formulario
2. En **Events Manager** → **Events** → Buscar el evento
3. Verificar que aparezca solo 1 vez (no duplicado entre Pixel y Conversions API)
4. El `eventId` debe coincidir

---

### FASE 7: Optimización y Monitoreo

#### Paso 7.1: Configurar Conversiones Personalizadas

Crear conversiones personalizadas para optimización de campañas:

1. **High-Intent Lead**: Lead con `monthly_orders > 300`
2. **Enterprise Lead**: Lead con `monthly_orders > 600`
3. **Referral Lead**: Lead con `referral_source = friend`
4. **Premium Plan Interest**: `InitiateCheckout` con plan Pro o Enterprise

#### Paso 7.2: Configurar Audiencias Personalizadas

Crear audiencias para remarketing:

1. **Website Visitors** (180 días)
2. **Pricing Page Visitors** (30 días)
3. **Demo Form Starters** (No completaron) (14 días)
4. **Demo Form Completers** (7 días)
5. **Plan Viewers** (por tipo de plan) (30 días)
6. **Engaged Users** (Scroll >75%, Time >60s) (30 días)

#### Paso 7.3: Configurar Audiencias Similares (Lookalike)

Crear audiencias similares basadas en:

1. **Demo Form Leads** (1%, 5%, 10%)
2. **High-Value Leads** (monthly_orders > 300)
3. **Enterprise Leads**
4. **Engaged Website Visitors** (>75% scroll)

#### Paso 7.4: Monitoreo Continuo

Revisar semanalmente:

1. **Event Match Quality**: Mantener >7.0
2. **Attribution Score**: Revisar atribución de conversiones
3. **Funnel Analysis**:
   - PageView → ViewContent → Lead
   - Tasa de conversión en cada paso
4. **Top Events**: Cuáles generan más conversiones
5. **Device Breakdown**: Desktop vs Mobile vs Tablet
6. **Browser Breakdown**: Chrome, Safari, Firefox, etc.

---

## 📋 CHECKLIST DE IMPLEMENTACIÓN

### Fase 1: Setup Inicial
- [ ] Crear `src/lib/facebook-pixel.ts`
- [ ] Crear `src/components/FacebookPixel.tsx`
- [ ] Crear `.env.local` con FB_PIXEL_ID
- [ ] Agregar FacebookPixel al layout.tsx
- [ ] Verificar que el pixel se cargue en el navegador

### Fase 2: Eventos Básicos
- [ ] Implementar tracking en DemoForm
- [ ] Implementar tracking en ContactForm
- [ ] Implementar tracking en Pricing
- [ ] Implementar tracking de WhatsApp clicks
- [ ] Verificar eventos con Pixel Helper

### Fase 3: Eventos de Engagement
- [ ] Implementar scroll depth tracking
- [ ] Implementar video play tracking
- [ ] Implementar FAQ click tracking
- [ ] Implementar CTA click tracking
- [ ] Implementar navigation tracking

### Fase 4: Conversions API
- [ ] Instalar facebook-nodejs-business-sdk
- [ ] Crear `src/lib/facebook-conversions-api.ts`
- [ ] Crear API route `/api/track-demo-submission`
- [ ] Implementar server-side tracking en forms
- [ ] Configurar deduplicación con eventId

### Fase 5: Configuración Facebook
- [ ] Verificar dominio easyorder.mx
- [ ] Configurar Data Sources
- [ ] Configurar Custom Conversions
- [ ] Configurar Aggregated Event Measurement
- [ ] Priorizar eventos (iOS 14+)

### Fase 6: Testing
- [ ] Probar con Facebook Pixel Helper
- [ ] Usar Test Events (TEST86585)
- [ ] Verificar Event Match Quality >7.0
- [ ] Verificar deduplicación funciona
- [ ] Probar en diferentes dispositivos/navegadores

### Fase 7: Optimización
- [ ] Crear audiencias personalizadas
- [ ] Crear audiencias similares
- [ ] Configurar conversiones personalizadas
- [ ] Setup de monitoreo semanal
- [ ] Documentar resultados

### Producción
- [ ] Remover TEST86585 de Conversions API
- [ ] Verificar todas las variables de entorno
- [ ] Actualizar .gitignore para .env.local
- [ ] Deploy a producción
- [ ] Monitorear eventos primeras 24h
- [ ] Revisar Event Match Quality post-deploy

---

## 🎯 EVENTOS CLAVE Y SU MAPEO

| Evento de Usuario | Evento FB Pixel | Evento FB Custom | Valor Estimado | Prioridad |
|-------------------|-----------------|------------------|----------------|-----------|
| Submit Demo Form | Lead | DemoFormCompleted | $100 MXN | 1 |
| Submit Contact Form | Contact | ContactFormCompleted | $50 MXN | 2 |
| Click Plan Button | InitiateCheckout | PlanSelected | $349-899 MXN | 3 |
| View Plan Details | ViewContent | - | Plan price | 4 |
| Start Free Trial | StartTrial | - | $0 (LTV $4188) | 5 |
| Click WhatsApp | Contact | WhatsAppClick | $75 MXN | 6 |
| Scroll 75%+ | - | ScrollDepth | - | 7 |
| Play Video | - | VideoPlay | - | 8 |
| Click FAQ | - | FAQClick | - | - |
| Navigate Section | - | Navigation | - | - |
| Time on Page 60s+ | - | TimeOnPage | - | - |

---

## 🔐 SEGURIDAD Y PRIVACIDAD

### GDPR / Privacy Compliance

1. **Agregar Aviso de Cookies**

Crear `src/components/CookieConsent.tsx`:

```typescript
'use client'

import { useState, useEffect } from 'react'

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShowBanner(false)
    // Inicializar tracking después de aceptar
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('consent', 'grant')
    }
  }

  const rejectCookies = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    setShowBanner(false)
    // Revocar consentimiento
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('consent', 'revoke')
    }
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-neutral-900 text-white p-4 z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          Usamos cookies para mejorar tu experiencia y analizar el tráfico del sitio.{' '}
          <a href="/cookies" className="underline">
            Más información
          </a>
        </p>
        <div className="flex gap-3">
          <button
            onClick={rejectCookies}
            className="px-4 py-2 bg-neutral-700 rounded hover:bg-neutral-600"
          >
            Rechazar
          </button>
          <button
            onClick={acceptCookies}
            className="px-4 py-2 bg-primary rounded hover:bg-primary/90"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}
```

2. **Actualizar Política de Privacidad**

Agregar sección sobre Facebook Pixel en `src/app/politica-privacidad`:
- Explicar uso de cookies de Facebook
- Detallar datos recopilados
- Link a opciones de opt-out
- Información sobre Conversions API

3. **Advanced Matching con Consentimiento**

Modificar `facebook-pixel.ts` para respetar consentimiento:

```typescript
export const initFacebookPixel = () => {
  // ... código existente ...

  // Verificar consentimiento antes de inicializar
  const consent = localStorage.getItem('cookie-consent')
  if (consent === 'accepted') {
    window.fbq('init', FB_PIXEL_ID)
    window.fbq('track', 'PageView')
  } else if (consent === 'rejected') {
    // Modo limitado (sin tracking de usuario)
    window.fbq('init', FB_PIXEL_ID, {}, { agent: 'tmgoogleanalytics' })
    window.fbq('consent', 'revoke')
  }
}
```

---

## 📊 MÉTRICAS DE ÉXITO

### KPIs a Monitorear

1. **Event Match Quality**: >7.0/10
2. **Deduplication Rate**: >95%
3. **Pixel Load Time**: <500ms
4. **Lead Conversion Rate**: Baseline → +20% objetivo
5. **Cost Per Lead**: Reducir 30% vs sin pixel
6. **Attribution Accuracy**: >85%
7. **ROAS (Return on Ad Spend)**: >3x objetivo

### Dashboard Semanal

Revisar en Events Manager:
- Total events fired
- Event breakdown (Lead, Contact, ViewContent, etc.)
- Device distribution
- Top performing pages
- Conversion funnel
- Attribution windows (1-day, 7-day, 28-day)

---

## 🚀 NEXT STEPS POST-IMPLEMENTACIÓN

1. **Semana 1-2**: Monitoring y ajustes
   - Verificar todos los eventos funcionan
   - Ajustar valores de conversión si es necesario
   - Fix de cualquier issue de tracking

2. **Semana 3-4**: Optimización
   - Crear primeras audiencias personalizadas
   - Lanzar campañas de remarketing
   - A/B testing de mensajes

3. **Mes 2**: Escalamiento
   - Crear audiencias similares
   - Expandir campañas con mejor performance
   - Implementar Advantage+ campaigns

4. **Mes 3+**: Advanced Features
   - Implementar Offline Conversions (si aplica)
   - Configurar Server-Side GTM (opcional)
   - Integrar con CRM (HubSpot sync)
   - Implementar Lead Ads con pre-filled forms

---

## 📞 SOPORTE Y RECURSOS

### Documentación Oficial
- [Facebook Pixel Documentation](https://developers.facebook.com/docs/meta-pixel)
- [Conversions API Guide](https://developers.facebook.com/docs/marketing-api/conversions-api)
- [Events Manager](https://www.facebook.com/events_manager2/)
- [Business Help Center](https://www.facebook.com/business/help)

### Herramientas de Testing
- [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/)
- [Test Events Tool](https://www.facebook.com/events_manager2/test_events)
- [Event Setup Tool](https://www.facebook.com/events_manager2/event_setup_tool)

### Contact Facebook Support
- Business Help Center: support@facebook.com
- Chat Support: Disponible en Business Manager

---

**Documento creado para:** EasyOrder.mx
**Pixel ID:** 1070934041749098
**Fecha:** Noviembre 2024
**Versión:** 1.0
**Preparado por:** AI Assistant para Nexgen Systems MX

