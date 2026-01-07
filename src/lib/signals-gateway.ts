// Signals Gateway Pixel Configuration for EasyOrder.mx
// Este archivo maneja todos los eventos de Signals Gateway (cbq)

import { getSessionId, getUserData, getUserId } from "./user-session";

// Tipos de TypeScript para eventos
export interface SignalsEventParams {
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

// Extender Window interface para Signals Gateway
declare global {
  interface Window {
    cbq?: (
      track: "track" | "trackCustom" | "init" | "setHost" | "set",
      event: string,
      params?: SignalsEventParams,
      options?: { eventID?: string }
    ) => void;
    _cbq?: any;
  }
}

/**
 * Función base para enviar eventos a Signals Gateway
 */
export const trackCBQEvent = (
  event: string,
  params?: SignalsEventParams,
  eventId?: string
) => {
  if (typeof window !== "undefined" && window.cbq) {
    const userId = getUserId();
    const sessionId = getSessionId();
    const userData = getUserData();

    const enhancedParams = {
      ...params,
      user_id: userId,
      session_id: sessionId,
      // Advanced Matching si hay datos guardados
      ...(userData.email && { email: userData.email }),
      ...(userData.phone && { phone: userData.phone }),
      ...(userData.firstName && { first_name: userData.firstName }),
      ...(userData.lastName && { last_name: userData.lastName }),
    };

    const finalEventId = eventId || userId;

    window.cbq("track", event, enhancedParams, { eventID: finalEventId });
    console.log(
      "📊 Signals Gateway Event:",
      event,
      enhancedParams,
      "| Event ID:",
      finalEventId
    );
  }
};

/**
 * Función para eventos personalizados de Signals Gateway
 */
export const trackCBQCustomEvent = (
  eventName: string,
  params?: SignalsEventParams,
  eventId?: string
) => {
  if (typeof window !== "undefined" && window.cbq) {
    const userId = getUserId();
    const sessionId = getSessionId();
    const userData = getUserData();

    const enhancedParams = {
      ...params,
      user_id: userId,
      session_id: sessionId,
      ...(userData.email && { email: userData.email }),
      ...(userData.phone && { phone: userData.phone }),
      ...(userData.firstName && { first_name: userData.firstName }),
      ...(userData.lastName && { last_name: userData.lastName }),
    };

    const finalEventId = eventId || userId;

    window.cbq("trackCustom", eventName, enhancedParams, {
      eventID: finalEventId,
    });
    console.log(
      "📊 Signals Gateway Custom Event:",
      eventName,
      enhancedParams,
      "| Event ID:",
      finalEventId
    );
  }
};

/**
 * EVENTOS ESTÁNDAR DE SIGNALS GATEWAY
 */

// Lead - Formularios y solicitudes
export const trackCBQLead = (data: {
  contentName: string;
  contentCategory: string;
  value?: number;
  status?: boolean;
  eventId?: string;
}) => {
  trackCBQEvent(
    "Lead",
    {
      content_name: data.contentName,
      content_category: data.contentCategory,
      value: data.value || 50,
      currency: "MXN",
      status: data.status !== undefined ? data.status : true,
    },
    data.eventId
  );
};

// Contact - Puntos de contacto
export const trackCBQContact = (data: {
  contentName: string;
  contactMethod: string;
  value?: number;
  source?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "Contact",
    {
      content_name: data.contentName,
      content_category: "Contact",
      contact_method: data.contactMethod,
      value: data.value || 50,
      currency: "MXN",
      ...(data.source && { source: data.source }),
    },
    data.eventId
  );
};

// ViewContent - Vistas de contenido importante
export const trackCBQViewContent = (data: {
  contentName: string;
  contentCategory: string;
  contentType?: string;
  value?: number;
  contentIds?: string[];
  eventId?: string;
}) => {
  trackCBQEvent(
    "ViewContent",
    {
      content_name: data.contentName,
      content_category: data.contentCategory,
      content_type: data.contentType || "page",
      ...(data.value && { value: data.value, currency: "MXN" }),
      ...(data.contentIds && { content_ids: data.contentIds }),
    },
    data.eventId
  );
};

// InitiateCheckout - Inicio de proceso de compra
export const trackCBQInitiateCheckout = (data: {
  contentName: string;
  value: number;
  contentIds?: string[];
  numItems?: number;
  billingCycle?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "InitiateCheckout",
    {
      content_name: data.contentName,
      content_category: "Pricing Plan",
      value: data.value,
      currency: "MXN",
      num_items: data.numItems || 1,
      ...(data.contentIds && { content_ids: data.contentIds }),
      ...(data.billingCycle && { billing_cycle: data.billingCycle }),
    },
    data.eventId
  );
};

// AddPaymentInfo - Agregar información de pago
export const trackCBQAddPaymentInfo = (data: {
  contentName: string;
  value: number;
  eventId?: string;
}) => {
  trackCBQEvent(
    "AddPaymentInfo",
    {
      content_name: data.contentName,
      content_category: "Payment",
      value: data.value,
      currency: "MXN",
    },
    data.eventId
  );
};

// Subscribe - Suscripción a plan
export const trackCBQSubscribe = (data: {
  contentName: string;
  value: number;
  predictedLtv?: number;
  eventId?: string;
}) => {
  trackCBQEvent(
    "Subscribe",
    {
      content_name: data.contentName,
      value: data.value,
      currency: "MXN",
      predicted_ltv: data.predictedLtv || 4188,
    },
    data.eventId
  );
};

// StartTrial - Inicio de prueba gratuita
export const trackCBQStartTrial = (data: {
  contentName: string;
  predictedLtv?: number;
  eventId?: string;
}) => {
  trackCBQEvent(
    "StartTrial",
    {
      content_name: data.contentName,
      content_category: "Free Trial",
      value: 0,
      currency: "MXN",
      predicted_ltv: data.predictedLtv || 4188,
    },
    data.eventId
  );
};

// CompleteRegistration - Registro completado
export const trackCBQCompleteRegistration = (data: {
  contentName: string;
  value?: number;
  registrationMethod?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "CompleteRegistration",
    {
      content_name: data.contentName,
      content_category: "Registration",
      value: data.value || 100,
      currency: "MXN",
      status: true,
      ...(data.registrationMethod && {
        registration_method: data.registrationMethod,
      }),
    },
    data.eventId
  );
};

// SubmitApplication - Envío de solicitud/aplicación
export const trackCBQSubmitApplication = (data: {
  contentName: string;
  applicationType: string;
  value?: number;
  eventId?: string;
}) => {
  trackCBQEvent(
    "SubmitApplication",
    {
      content_name: data.contentName,
      application_type: data.applicationType,
      value: data.value || 100,
      currency: "MXN",
    },
    data.eventId
  );
};

// CustomizeProduct - Personalización de producto/demo
export const trackCBQCustomizeProduct = (data: {
  contentName: string;
  customizationLevel?: string;
  interests?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "CustomizeProduct",
    {
      content_name: data.contentName,
      ...(data.customizationLevel && {
        customization_level: data.customizationLevel,
      }),
      ...(data.interests && { interests: data.interests }),
    },
    data.eventId
  );
};

// ActivateApp - Activación de demo/app
export const trackCBQActivateApp = (data: {
  appName: string;
  demoType?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "ActivateApp",
    {
      app_name: data.appName,
      ...(data.demoType && { demo_type: data.demoType }),
    },
    data.eventId
  );
};

// Schedule - Agendar demo/llamada
export const trackCBQSchedule = (data: {
  contentName: string;
  scheduledType: string;
  value?: number;
  eventId?: string;
}) => {
  trackCBQEvent(
    "Schedule",
    {
      content_name: data.contentName,
      scheduled_type: data.scheduledType,
      value: data.value || 150,
      currency: "MXN",
    },
    data.eventId
  );
};

// Search - Búsqueda en sitio
export const trackCBQSearch = (data: {
  searchString: string;
  contentCategory?: string;
  eventId?: string;
}) => {
  trackCBQEvent(
    "Search",
    {
      search_string: data.searchString,
      content_category: data.contentCategory || "Site Search",
    },
    data.eventId
  );
};

/**
 * EVENTOS PERSONALIZADOS ESPECÍFICOS
 */

// Scroll Depth
export const trackCBQScrollDepth = (
  percentage: number,
  pageType: string = "landing"
) => {
  trackCBQCustomEvent("ScrollDepth", {
    scroll_percentage: percentage,
    page_type: pageType,
    engagement_type: "scroll",
  });
};

// Time on Page
export const trackCBQTimeOnPage = (seconds: number) => {
  const engagementLevel =
    seconds >= 120 ? "very_high" : seconds >= 60 ? "high" : "medium";

  trackCBQCustomEvent("TimeOnPage", {
    duration_seconds: seconds,
    engagement_level: engagementLevel,
  });
};

// Video Play
export const trackCBQVideoPlay = (data: {
  videoTitle: string;
  videoLocation: string;
}) => {
  trackCBQCustomEvent("VideoPlay", {
    video_title: data.videoTitle,
    video_location: data.videoLocation,
    engagement_type: "video_play",
  });
};

// FAQ Interaction
export const trackCBQFAQInteraction = (data: {
  questionIndex: number;
  questionCategory?: string;
  action: "expand" | "collapse";
}) => {
  trackCBQCustomEvent("FAQInteraction", {
    question_index: data.questionIndex,
    question_category: data.questionCategory || "General",
    action: data.action,
  });
};

// Navigation
export const trackCBQNavigation = (data: {
  linkText: string;
  linkType: string;
  destination: string;
}) => {
  trackCBQCustomEvent("Navigation", {
    link_text: data.linkText,
    link_type: data.linkType,
    destination: data.destination,
  });
};

// CTA Click
export const trackCBQCTAClick = (data: {
  ctaName: string;
  ctaLocation: string;
}) => {
  trackCBQCustomEvent("CTAClick", {
    cta_name: data.ctaName,
    cta_location: data.ctaLocation,
    content_name: `CTA: ${data.ctaName}`,
  });
};

// Badge Click
export const trackCBQBadgeClick = (data: {
  badgeText: string;
  location: string;
}) => {
  trackCBQCustomEvent("BadgeClick", {
    badge_text: data.badgeText,
    location: data.location,
  });
};

// Feature Explored
export const trackCBQFeatureExplored = (data: {
  featureName: string;
  featureCategory?: string;
}) => {
  trackCBQCustomEvent("FeatureExplored", {
    feature_name: data.featureName,
    feature_category: data.featureCategory || "Core Feature",
    engagement_type: "feature_click",
  });
};

// Billing Cycle Change
export const trackCBQBillingCycleChange = (cycle: "monthly" | "annual") => {
  trackCBQCustomEvent("BillingCycleChange", {
    selected_cycle: cycle,
    potential_savings: cycle === "annual" ? "20%" : "0%",
  });
};

// Form Started
export const trackCBQFormStarted = (data: {
  formName: string;
  formStep?: number;
}) => {
  trackCBQCustomEvent("FormStarted", {
    form_name: data.formName,
    ...(data.formStep && { form_step: data.formStep }),
  });
};

// Form Navigation
export const trackCBQFormNavigation = (data: {
  formName: string;
  action: "next_step" | "previous_step" | "skip";
  fromStep: number;
  toStep: number;
}) => {
  trackCBQCustomEvent("FormNavigation", {
    form_name: data.formName,
    action: data.action,
    from_step: data.fromStep,
    to_step: data.toStep,
  });
};

// Social Media Click
export const trackCBQSocialMediaClick = (data: {
  platform: string;
  source: string;
}) => {
  trackCBQCustomEvent("SocialMediaClick", {
    platform: data.platform,
    source: data.source,
  });
};

// Login Attempt
export const trackCBQLoginAttempt = (data: { source: string }) => {
  trackCBQCustomEvent("LoginAttempt", {
    source: data.source,
    destination: "admin.easyorder.mx",
  });
};

// Mobile Menu Toggle
export const trackCBQMobileMenuToggle = (action: "open" | "close") => {
  trackCBQCustomEvent("MobileMenuToggle", {
    action: action,
    device_type: "mobile",
  });
};

// Footer Navigation
export const trackCBQFooterNavigation = (data: {
  section: string;
  linkText: string;
  linkDestination: string;
}) => {
  trackCBQCustomEvent("FooterNavigation", {
    section: data.section,
    link_text: data.linkText,
    link_destination: data.linkDestination,
  });
};

// Section Engagement
export const trackCBQSectionEngagement = (data: {
  sectionName: string;
  engagementLevel: string;
}) => {
  trackCBQCustomEvent("SectionEngagement", {
    section_name: data.sectionName,
    engagement_level: data.engagementLevel,
  });
};

// Demo Role Selected
export const trackCBQDemoRoleSelected = (data: {
  role: string;
  demoType: string;
}) => {
  trackCBQCustomEvent("DemoRoleSelected", {
    role: data.role,
    demo_type: data.demoType,
  });
};

// Demo Feature Explored
export const trackCBQDemoFeatureExplored = (data: {
  feature: string;
  role: string;
  engagement: string;
}) => {
  trackCBQCustomEvent("DemoFeatureExplored", {
    feature: data.feature,
    role: data.role,
    engagement: data.engagement,
  });
};

// Contact Form Interaction
export const trackCBQContactFormInteraction = (data: {
  formType: string;
  interactionType: string;
}) => {
  trackCBQCustomEvent("ContactFormInteraction", {
    form_type: data.formType,
    interaction_type: data.interactionType,
  });
};

// ============================================
// PLG Landing Page Events
// ============================================

// PLG Landing View - PageView en /landing2
export const trackCBQPLGLandingView = (data: {
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}) => {
  trackCBQCustomEvent("PLGLandingView", {
    source: data.source || "direct",
    utm_source: data.utm_source,
    utm_medium: data.utm_medium,
    utm_campaign: data.utm_campaign,
    utm_content: data.utm_content,
  });
};

// PLG Segment Viewed - Click en tab de giro de restaurante
export const trackCBQPLGSegmentViewed = (data: {
  segmentType: string;
}) => {
  trackCBQCustomEvent("PLGSegmentViewed", {
    segment_type: data.segmentType,
  });
};

// PLG Video Played - Play del video hero
export const trackCBQPLGVideoPlayed = (data: {
  videoId: string;
  location?: string;
}) => {
  trackCBQCustomEvent("PLGVideoPlayed", {
    video_id: data.videoId,
    location: data.location || "hero",
  });
};

// PLG Trial CTA Clicked - Click en CTA trial
export const trackCBQPLGTrialCTAClicked = (data: {
  planType: string;
  location: string;
}) => {
  trackCBQCustomEvent("PLGTrialCTAClicked", {
    plan_type: data.planType,
    location: data.location,
  });
};

// PLG How It Works Viewed - Scroll a seccion
export const trackCBQPLGHowItWorksViewed = (data: {
  stepVisible: string | number;
}) => {
  trackCBQCustomEvent("PLGHowItWorksViewed", {
    step_visible: String(data.stepVisible),
  });
};

// PLG Pricing Plan Viewed - Hover/View en plan de pricing
export const trackCBQPLGPricingViewed = (data: {
  planId: string;
  billingCycle: "monthly" | "annual";
  price: number;
}) => {
  trackCBQCustomEvent("PLGPricingViewed", {
    plan_id: data.planId,
    billing_cycle: data.billingCycle,
    price: data.price,
  });
};

// PLG FAQ Interaction - Click en pregunta FAQ
export const trackCBQPLGFAQInteraction = (data: {
  questionIndex: number;
  questionText: string;
  action: "open" | "close";
}) => {
  trackCBQCustomEvent("PLGFAQInteraction", {
    question_index: data.questionIndex,
    question_text: data.questionText,
    action: data.action,
  });
};

