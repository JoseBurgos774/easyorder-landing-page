// Facebook Pixel Configuration for EasyOrder.mx
// Pixel principal (1070934041749098) - El único activo
export const FB_PIXEL_ID =
  process.env.NEXT_PUBLIC_FB_PIXEL_ID || "1070934041749098";

// Segundo Pixel de Facebook - DESCONECTADO temporalmente
// Se desconectó el 2026-03-26 por solicitud de Luis Rosas
// export const FB_PIXEL_ID_2 = "1384355869971933";
export const FB_PIXEL_ID_2: string | null = null;

// IDs de pixels activos (solo el principal)
export const FB_PIXEL_IDS = [FB_PIXEL_ID].filter(Boolean);

import { analyticsAPI } from "./analytics-api";
import {
  getSessionId,
  getUserData,
  getUserId,
  getUTMData,
} from "./user-session";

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

// Atribucion de campana para CUALQUIER evento del pixel.
// Antes solo el formulario de demo mandaba UTM, asi que en Meta / Data Studio no
// se podia saber que campana genero un clic de WhatsApp o una descarga.
const utmEventParams = (): FacebookEventParams => {
  const utm = getUTMData();
  return {
    ...(utm.utm_source && { utm_source: utm.utm_source }),
    ...(utm.utm_medium && { utm_medium: utm.utm_medium }),
    ...(utm.utm_campaign && { utm_campaign: utm.utm_campaign }),
    ...(utm.utm_term && { utm_term: utm.utm_term }),
    ...(utm.utm_content && { utm_content: utm.utm_content }),
    ...(utm.landingPage && { landing_page: utm.landingPage }),
    ...(utm.referrer && { referrer: utm.referrer }),
  };
};

// Extender Window interface para Facebook Pixel
declare global {
  interface Window {
    fbq?: (
      track:
        | "track"
        | "trackCustom"
        | "init"
        | "trackSingle"
        | "trackSingleCustom",
      event: string,
      params?: FacebookEventParams
    ) => void;
    _fbq?: any;
  }
}

/**
 * Helper para enviar evento también al servidor (Conversions API)
 */
async function sendToConversionsAPI(
  eventName: string,
  eventId: string,
  params: FacebookEventParams,
  userData: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
  }
) {
  try {
    // URL del microservicio según entorno
    const API_URL =
      process.env.NODE_ENV === "production"
        ? "https://conversions.easyorder.mx/conversions"
        : "http://localhost:3003/conversions";

    // Obtener cookies de Facebook (fbp, fbc)
    const fbp = document.cookie
      .split("; ")
      .find((row) => row.startsWith("_fbp="))
      ?.split("=")[1];

    const fbc = document.cookie
      .split("; ")
      .find((row) => row.startsWith("_fbc="))
      ?.split("=")[1];

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName,
        eventId,
        userData: {
          email: userData.email,
          phone: userData.phone,
          firstName: userData.firstName,
          lastName: userData.lastName,
          fbp,
          fbc,
        },
        customData: params,
        sourceUrl: window.location.href,
      }),
    });

    const result = await response.json();

    if (!result.success) {
      console.warn("⚠️ Conversions API no aceptó el evento:", eventName);
    }
  } catch {
    // No bloquear si falla el servidor
    console.warn("⚠️ No se pudo enviar a Conversions API");
  }
}

/**
 * Inicializar el Pixel de Facebook
 */
export const initFacebookPixel = () => {
  if (typeof window !== "undefined" && !window.fbq) {
    // @ts-ignore - Función base de Facebook Pixel con propiedades dinámicas
    const fbq: any = function () {
      fbq.callMethod
        ? fbq.callMethod.apply(fbq, arguments)
        : fbq.queue.push(arguments);
    };

    if (!window.fbq) {
      window.fbq = fbq as any;
    }

    // @ts-ignore
    window.fbq.push = window.fbq;
    // @ts-ignore
    window.fbq.loaded = true;
    // @ts-ignore
    window.fbq.version = "2.0";
    // @ts-ignore
    window.fbq.queue = [];

    // Cargar el script del pixel
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);

    // Obtener datos de usuario guardados (si existen)
    const userData = getUserData();

    // Inicializar pixel principal con Advanced Matching
    // NOTA: Los datos de usuario (email, phone) se pasan SOLO aquí en init
    // para evitar duplicados en los eventos
    // @ts-ignore
    window.fbq("init", FB_PIXEL_ID, userData);

    // Pixel secundario desconectado temporalmente
    // if (FB_PIXEL_ID_2) {
    //   window.fbq("init", FB_PIXEL_ID_2, userData);
    // }

    // Track PageView inicial
    // @ts-ignore
    window.fbq("track", "PageView");

    console.log("✅ Facebook Pixel inicializado:", FB_PIXEL_ID);
    if (userData.email) {
      console.log("✅ Advanced Matching con datos de usuario guardados");
    }
  }
};

/** Identificador único de un evento (randomUUID solo existe en páginas HTTPS). */
export const nuevoEventId = (): string =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

type Canal = "pixel" | "gateway";
const ultimos = new Map<string, { canal: Canal; momento: number }>();

/**
 * Muchos componentes anuncian la misma acción dos veces: por aquí y por
 * signals-gateway.ts, que antes iba a otro destino. Ahora los dos llegan a Meta, así
 * que el segundo aviso de la misma acción se descarta.
 */
const yaAnunciado = (evento: string, canal: Canal): boolean => {
  const ahora = Date.now();
  const previo = ultimos.get(evento);
  if (previo && previo.canal !== canal && ahora - previo.momento < 1000) return true;
  ultimos.set(evento, { canal, momento: ahora });
  return false;
};

/**
 * Rastrear evento estándar de Facebook
 */
export const trackFBEvent = (
  event:
    | "PageView"
    | "ViewContent"
    | "Search"
    | "AddToCart"
    | "AddToWishlist"
    | "InitiateCheckout"
    | "AddPaymentInfo"
    | "Purchase"
    | "Lead"
    | "CompleteRegistration"
    | "Contact"
    | "Schedule"
    | "SubmitApplication"
    | "StartTrial"
    | "Subscribe"
    | "CustomizeProduct"
    | "ActivateApp",
  params?: FacebookEventParams,
  eventId?: string,
  canal: Canal = "pixel"
) => {
  if (typeof window !== "undefined" && window.fbq) {
    if (yaAnunciado(event, canal)) return;
    // Obtener User ID y Session ID para vincular eventos del mismo usuario
    const userId = getUserId();
    const sessionId = getSessionId();
    const userData = getUserData();

    // Combinar parámetros con IDs de sesión
    // IMPORTANTE: NO incluir email/phone aquí para evitar duplicados
    // Los datos de usuario se envían SOLO en fbq('init') con Advanced Matching
    const enhancedParams = {
      ...utmEventParams(), // atribucion de campana (los params explicitos ganan)
      ...params,
      user_id: userId, // ID persistente del usuario
      session_id: sessionId, // ID de la sesión actual
      // NO enviar email/phone aquí - ya se envían en Advanced Matching (init)
      // Esto evita el error de "correos/teléfonos duplicados" en Meta
    };

    // Un identificador por evento, el mismo en el navegador y en el servidor. El
    // del usuario no sirve: Meta descarta como repetidos los eventos que lo comparten.
    const finalEventId = eventId || nuevoEventId();

    // @ts-ignore - Facebook Pixel acepta eventID como tercer parámetro
    window.fbq("track", event, enhancedParams, { eventID: finalEventId });

    // Enviar también a Conversions API (server-side)
    sendToConversionsAPI(event, finalEventId, enhancedParams, userData).catch(
      () => {
        // Error silencioso, no bloquear
      }
    );
  }
};

/**
 * Rastrear evento personalizado
 */
export const trackFBCustomEvent = (
  eventName: string,
  params?: FacebookEventParams,
  eventId?: string,
  canal: Canal = "pixel"
) => {
  if (typeof window !== "undefined" && window.fbq) {
    if (yaAnunciado(eventName, canal)) return;
    // Obtener User ID y Session ID para vincular eventos
    const userId = getUserId();
    const sessionId = getSessionId();
    const userData = getUserData();

    // Combinar parámetros con IDs de sesión
    // IMPORTANTE: NO incluir email/phone aquí para evitar duplicados
    // Los datos de usuario se envían SOLO en fbq('init') con Advanced Matching
    const enhancedParams = {
      ...utmEventParams(), // atribucion de campana (los params explicitos ganan)
      ...params,
      user_id: userId,
      session_id: sessionId,
      // NO enviar email/phone aquí - ya se envían en Advanced Matching (init)
      // Esto evita el error de "correos/teléfonos duplicados" en Meta
    };

    const finalEventId = eventId || nuevoEventId();

    // @ts-ignore - Facebook Pixel acepta eventID como tercer parámetro
    window.fbq("trackCustom", eventName, enhancedParams, {
      eventID: finalEventId,
    });

    // Enviar también a Conversions API (server-side)
    sendToConversionsAPI(
      eventName,
      finalEventId,
      enhancedParams,
      userData
    ).catch(() => {
      // Error silencioso, no bloquear
    });
  }
};

/**
 * Eventos específicos para EasyOrder
 */

// Lead - Formulario de Demo completado
export const trackDemoFormSubmit = (data: {
  fullName?: string;
  businessName: string;
  email: string;
  phone: string;
  interests: string;
  monthlyOrders: string;
  referralSource: string;
  eventId?: string; // ID para vincular eventos de múltiples pasos
}) => {
  // Obtener parámetros UTM guardados
  const utmData = getUTMData();

  trackFBEvent(
    "Lead",
    {
      content_name: "Demo Form Submission",
      content_category: "Demo Request",
      value: 100, // Valor estimado de un lead calificado
      currency: "MXN",
      predicted_ltv: 4188, // LTV promedio anual (Plan Pro)
      status: true,
      // Incluir parámetros UTM para atribución de campaña
      ...(utmData.utm_source && { utm_source: utmData.utm_source }),
      ...(utmData.utm_medium && { utm_medium: utmData.utm_medium }),
      ...(utmData.utm_campaign && { utm_campaign: utmData.utm_campaign }),
      ...(utmData.utm_term && { utm_term: utmData.utm_term }),
      ...(utmData.utm_content && { utm_content: utmData.utm_content }),
      ...(utmData.landingPage && { landing_page: utmData.landingPage }),
      ...(utmData.referrer && { referrer: utmData.referrer }),
    },
    data.eventId
  );

  // Evento personalizado con más detalles
  trackFBCustomEvent(
    "DemoFormCompleted",
    {
      business_name: data.businessName,
      interests: data.interests,
      monthly_orders: data.monthlyOrders,
      referral_source: data.referralSource,
      // Incluir parámetros UTM también en evento personalizado
      ...(utmData.utm_source && { utm_source: utmData.utm_source }),
      ...(utmData.utm_medium && { utm_medium: utmData.utm_medium }),
      ...(utmData.utm_campaign && { utm_campaign: utmData.utm_campaign }),
      ...(utmData.utm_content && { utm_content: utmData.utm_content }),
    },
    data.eventId
  );

  // Enviar lead al backend de Analytics
  const sessionId = getSessionId();
  const userId = getUserId();

  if (sessionId && userId) {
    analyticsAPI
      .sendLead({
        session_id: sessionId,
        user_id: userId,
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        business_name: data.businessName,
        interests: data.interests,
        monthly_orders: data.monthlyOrders,
        referral_source: data.referralSource,
        utm_source: utmData.utm_source || undefined,
        utm_medium: utmData.utm_medium || undefined,
        utm_campaign: utmData.utm_campaign || undefined,
        utm_term: utmData.utm_term || undefined,
        utm_content: utmData.utm_content || undefined,
        landing_page: utmData.landingPage,
        referrer: utmData.referrer,
        value: 100,
        currency: "MXN",
        predicted_ltv: 4188,
        event_id: data.eventId,
      })
      .catch((err) => {
        console.warn("⚠️ Error al enviar lead al backend:", err);
      });
  }
};

// Lead - Formulario de Contacto completado
export const trackContactFormSubmit = (data: {
  nombre: string;
  correo: string;
  restaurante: string;
}) => {
  trackFBEvent("Contact", {
    content_name: "Contact Form Submission",
    content_category: "Contact",
    value: 50, // Valor estimado de contacto general
    currency: "MXN",
    status: true,
  });

  trackFBCustomEvent("ContactFormCompleted", {
    has_restaurant: !!data.restaurante,
  });
};

// ViewContent - Vista de plan específico
export const trackPlanView = (plan: {
  name: string;
  price: number;
  billingCycle: "monthly" | "annual";
}) => {
  trackFBEvent("ViewContent", {
    content_name: `Plan ${plan.name}`,
    content_category: "Pricing Plan",
    content_type: "product",
    value: plan.price,
    currency: "MXN",
    content_ids: [plan.name.toLowerCase()],
  });
};

// InitiateCheckout - Click en botón de plan
export const trackPlanCheckout = (plan: {
  name: string;
  price: number;
  billingCycle: "monthly" | "annual";
}) => {
  trackFBEvent("InitiateCheckout", {
    content_name: `Plan ${plan.name}`,
    content_category: "Pricing Plan",
    value: plan.price,
    currency: "MXN",
    num_items: 1,
    content_ids: [plan.name.toLowerCase()],
  });

  trackFBCustomEvent("PlanSelected", {
    plan_name: plan.name,
    plan_price: plan.price,
    billing_cycle: plan.billingCycle,
  });
};

// StartTrial - Inicio de prueba gratuita
export const trackStartTrial = (plan: string) => {
  trackFBEvent("StartTrial", {
    content_name: `Trial - ${plan}`,
    content_category: "Free Trial",
    value: 0,
    currency: "MXN",
    predicted_ltv: 4188, // LTV estimado si se convierte
  });
};

// Engagement - Scroll depth milestone
export const trackScrollMilestone = (percentage: number) => {
  trackFBCustomEvent("ScrollDepth", {
    scroll_percentage: percentage,
    content_name: "Landing Page",
  });
};

// Engagement - Video Play
export const trackVideoPlay = (videoId: string) => {
  trackFBCustomEvent("VideoPlay", {
    video_id: videoId,
    content_type: "video",
  });
};

// Engagement - FAQ Interaction
export const trackFAQInteraction = (question: string, category: string) => {
  trackFBCustomEvent("FAQClick", {
    question_category: category,
    content_name: "FAQ Interaction",
  });
};

// Engagement - WhatsApp Click
export const trackWhatsAppClick = (source: string) => {
  trackFBCustomEvent("WhatsAppClick", {
    click_source: source,
    content_name: "WhatsApp Contact",
  });

  trackFBEvent("Contact", {
    content_name: "WhatsApp Contact Click",
    content_category: "Contact",
    value: 75, // WhatsApp leads suelen ser más calificados
    currency: "MXN",
  });
};

// Descarga de app - clic en botón Play Store / App Store (evento GetApp)
// Confirma intención real de descarga, no solo carga de página.
// Checklist Meta Ads -> CRM (2026-07-07), bloque 01 (Burgos), item 05.
export const trackGetApp = (store: "android" | "ios", location: string) => {
  trackFBCustomEvent("GetApp", {
    store,
    click_source: location,
    content_name: "App Download Click",
    content_category: "App Download",
  });
};

// Search - Si se implementa búsqueda
export const trackSearch = (searchTerm: string) => {
  trackFBEvent("Search", {
    search_string: searchTerm,
    content_category: "Site Search",
  });
};

// Engagement - CTA Clicks
export const trackCTAClick = (ctaName: string, location: string) => {
  trackFBCustomEvent("CTAClick", {
    cta_name: ctaName,
    cta_location: location,
    content_name: `CTA: ${ctaName}`,
  });
};

// Engagement - Navigation
export const trackNavigation = (section: string) => {
  trackFBCustomEvent("Navigation", {
    section_name: section,
    content_category: "Site Navigation",
  });
};

// Time on Page milestone (ej: 30s, 60s, 120s)
export const trackTimeOnPage = (seconds: number) => {
  if (seconds % 30 === 0 && seconds <= 120) {
    trackFBCustomEvent("TimeOnPage", {
      duration_seconds: seconds,
      content_name: "Engagement Time",
    });
  }
};
