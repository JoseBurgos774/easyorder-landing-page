/**
 * Rybbit Analytics - Landing Page Tracking
 * Eventos estandarizados según documentación oficial
 */

// ============================================
// TIPOS Y INTERFACES
// ============================================

interface RybbitWindow extends Window {
  rybbit?: {
    event: (name: string, properties?: Record<string, any>) => void;
    pageview: () => void;
    identify: (userId: string, traits?: Record<string, unknown>) => void;
  };
}

declare const window: RybbitWindow;

interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

interface CampaignData extends UTMParams {
  referrer?: string;
}

// ============================================
// UTILIDADES
// ============================================

/**
 * Parsea los parámetros UTM de la URL actual
 */
export function getUTMParams(): UTMParams {
  if (typeof window === 'undefined') return {};
  
  const params = new URLSearchParams(window.location.search);
  const utms: UTMParams = {};
  
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  utmKeys.forEach(key => {
    const value = params.get(key);
    if (value) utms[key] = value;
  });
  
  return utms;
}

/**
 * Obtiene datos de campaña (UTMs + referrer)
 */
export function getCampaignData(): CampaignData {
  if (typeof window === 'undefined') return {};
  
  const utms = getUTMParams();
  const referrer = document.referrer || undefined;
  
  return {
    ...utms,
    referrer,
  };
}

/**
 * Guarda UTMs en sessionStorage para persistencia durante la sesión
 */
export function persistUTMs(): void {
  if (typeof window === 'undefined') return;
  
  const utms = getUTMParams();
  if (Object.keys(utms).length > 0) {
    sessionStorage.setItem('rybbit_utms', JSON.stringify(utms));
  }
}

/**
 * Recupera UTMs guardados en sessionStorage
 */
export function getPersistedUTMs(): UTMParams {
  if (typeof window === 'undefined') return {};
  
  const stored = sessionStorage.getItem('rybbit_utms');
  if (!stored) return {};
  
  try {
    return JSON.parse(stored);
  } catch {
    return {};
  }
}

// ============================================
// FUNCIÓN BASE DE TRACKING
// ============================================

/**
 * Helper centralizado para enviar eventos a Rybbit
 */
export function track(event_name: string, properties: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;
  
  if (!window.rybbit?.event) {
    console.warn('[Rybbit] Script no cargado aún, evento en cola:', event_name);
    return;
  }
  
  // Enviar evento
  window.rybbit.event(event_name, properties);
  
  // Log en desarrollo
  if (process.env.NODE_ENV === 'development') {
    console.log('🐸 [Rybbit]', event_name, properties);
  }
}

// ============================================
// EVENTOS DE LANDING PAGE (FASE 1)
// ============================================

/**
 * A) signup_started
 * Disparar cuando el usuario hace click en cualquier CTA de registro
 */
export function trackSignupStarted(params: {
  cta_location: 'hero' | 'header' | 'pricing' | 'footer' | 'floating_button' | 'final_cta';
}) {
  const campaign = getCampaignData();
  
  track('signup_started', {
    cta_location: params.cta_location,
    ...campaign,
  });
}

/**
 * B) signup_completed
 * Disparar cuando el registro se completa exitosamente
 */
export function trackSignupCompleted(params: {
  auth_method: 'email' | 'google' | 'facebook' | 'apple';
  plan_key?: 'trial' | 'free' | 'plus' | 'pro';
}) {
  const campaign = getPersistedUTMs(); // Usar UTMs persistidos
  
  track('signup_completed', {
    auth_method: params.auth_method,
    plan_key: params.plan_key,
    ...campaign,
  });
}

/**
 * C) login_completed
 * Disparar cuando el login se completa exitosamente
 */
export function trackLoginCompleted(params: {
  auth_method: 'email' | 'google' | 'facebook' | 'apple' | 'whatsapp';
}) {
  track('login_completed', {
    auth_method: params.auth_method,
  });
}

/**
 * G) oauth_error
 * Disparar cuando falla un intento de autenticación OAuth
 */
export function trackOAuthError(params: {
  auth_method: 'google' | 'facebook' | 'whatsapp' | 'apple' | 'email';
  error_code?: string;
  error_message?: string;
  step?: 'modal_open' | 'credential_received' | 'backend_call' | 'profile_completion' | 'register_email' | 'oauth_popup' | 'oauth_popup_init' | 'request_otp' | 'verify_otp';
}) {
  track('oauth_error', {
    auth_method: params.auth_method,
    error_code: params.error_code,
    error_message: params.error_message,
    step: params.step,
  });
}

/**
 * H) modal_abandoned
 * Disparar cuando el usuario cierra el modal sin completar la autenticación
 */
export function trackModalAbandoned(params: {
  time_spent_seconds: number;
  auth_method_attempted?: 'google' | 'facebook' | 'whatsapp' | 'email' | 'none';
  step_reached?: 'modal_opened' | 'oauth_initiated' | 'error_shown';
}) {
  track('modal_abandoned', {
    time_spent_seconds: params.time_spent_seconds,
    auth_method_attempted: params.auth_method_attempted,
    step_reached: params.step_reached,
  });
}

/**
 * I) plan_selected
 * Disparar cuando el usuario selecciona un plan después del signup
 */
export function trackPlanSelected(params: {
  plan_key: 'free' | 'trial' | 'plus' | 'pro' | 'enterprise';
  billing_cycle?: 'monthly' | 'yearly';
  auth_method?: 'google' | 'facebook' | 'whatsapp' | 'email';
  source?: 'signup_flow' | 'upgrade_flow' | 'settings';
}) {
  track('plan_selected', {
    plan_key: params.plan_key,
    billing_cycle: params.billing_cycle,
    auth_method: params.auth_method,
    source: params.source,
  });
}

/**
 * D) landing_section_viewed
 * Disparar cuando una sección se vuelve visible (40% viewport)
 * Solo una vez por sesión por sección
 */
export function trackLandingSectionViewed(params: {
  section_key: 'hero' | 'benefits' | 'demo' | 'pricing' | 'faq' | 'final_cta' | 'how_it_works' | 'integrations' | 'success_stories' | 'problem_solution' | 'segment_tabs';
  variant?: 'a' | 'b';
  order?: number;
}) {
  // Verificar si ya se trackeó esta sección en esta sesión
  const sessionKey = `rybbit_section_viewed_${params.section_key}`;
  if (sessionStorage.getItem(sessionKey)) {
    return; // Ya se trackeó
  }
  
  track('landing_section_viewed', {
    section_key: params.section_key,
    variant: params.variant,
    order: params.order,
  });
  
  // Marcar como trackeado
  sessionStorage.setItem(sessionKey, 'true');
}

/**
 * E) feature_used
 * Para interacciones que no son signup (WhatsApp, Chat, Demo, Pricing Toggle)
 */
export function trackFeatureUsed(params: {
  feature_key: 'whatsapp_contact' | 'chat_opened' | 'demo_opened' | 'video_played' | 'pricing_toggle_monthly' | 'pricing_toggle_yearly';
  context?: string;
}) {
  track('feature_used', {
    feature_key: params.feature_key,
    context: params.context,
  });
}

/**
 * J) email_submitted
 * Disparar cuando el usuario envía su correo (ANTES de completar registro)
 * Esto permite distinguir entre "puso correo" vs "completó registro"
 */
export function trackEmailSubmitted(params: {
  email_domain?: string;
  cta_location?: 'hero' | 'header' | 'pricing' | 'footer' | 'floating_button' | 'final_cta' | 'modal';
}) {
  const campaign = getCampaignData();
  
  track('email_submitted', {
    email_domain: params.email_domain,
    cta_location: params.cta_location,
    ...campaign,
  });
}

/**
 * K) registration_pending_verification
 * Disparar cuando el registro queda pendiente de verificación de email
 * El usuario puso su correo pero NO ha completado el registro
 */
export function trackRegistrationPendingVerification(params: {
  auth_method: 'email';
  email_domain?: string;
}) {
  track('registration_pending_verification', {
    auth_method: params.auth_method,
    email_domain: params.email_domain,
  });
}

/**
 * L) scroll_depth_reached
 * Disparar cuando el usuario alcanza cierto porcentaje de scroll
 */
export function trackScrollDepthReached(params: {
  depth_percentage: 25 | 50 | 75 | 90 | 100;
  page?: string;
}) {
  // Verificar si ya se trackeó este depth en esta sesión
  const sessionKey = `rybbit_scroll_depth_${params.depth_percentage}`;
  if (sessionStorage.getItem(sessionKey)) {
    return; // Ya se trackeó
  }
  
  track('scroll_depth_reached', {
    depth_percentage: params.depth_percentage,
    page: params.page || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
  
  // Marcar como trackeado
  sessionStorage.setItem(sessionKey, 'true');
}

/**
 * M) landing_exit_intent
 * Disparar cuando el usuario muestra intención de salir (mouse sale del viewport)
 */
export function trackLandingExitIntent(params: {
  last_section_viewed?: string;
  time_on_page_seconds: number;
  scroll_depth_percentage: number;
}) {
  // Solo trackear una vez por sesión
  const sessionKey = 'rybbit_exit_intent_tracked';
  if (sessionStorage.getItem(sessionKey)) {
    return;
  }
  
  track('landing_exit_intent', {
    last_section_viewed: params.last_section_viewed,
    time_on_page_seconds: params.time_on_page_seconds,
    scroll_depth_percentage: params.scroll_depth_percentage,
  });
  
  sessionStorage.setItem(sessionKey, 'true');
}

/**
 * F) activation_milestone_reached
 * Disparar cuando el usuario alcanza un umbral de tiempo en la landing
 * Solo una vez por sesión por milestone
 */
export function trackActivationMilestone(params: {
  milestone_key: 'time_10s' | 'time_30s' | 'time_60s';
  page?: string;
}) {
  // Verificar si ya se trackeó este milestone en esta sesión
  const sessionKey = `rybbit_milestone_${params.milestone_key}`;
  if (sessionStorage.getItem(sessionKey)) {
    return; // Ya se trackeó
  }
  
  track('activation_milestone_reached', {
    milestone_key: params.milestone_key,
    page: params.page || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
  
  // Marcar como trackeado
  sessionStorage.setItem(sessionKey, 'true');
}

// ============================================
// HOOK DE REACT PARA SECTION VIEWED
// ============================================

/**
 * Hook para trackear cuando una sección se vuelve visible
 * Usar con IntersectionObserver
 */
export function useSectionTracking(
  sectionKey: 'hero' | 'benefits' | 'demo' | 'pricing' | 'faq' | 'final_cta' | 'how_it_works' | 'integrations' | 'success_stories' | 'problem_solution' | 'segment_tabs',
  options?: { variant?: 'a' | 'b'; order?: number }
) {
  if (typeof window === 'undefined') return;
  
  return (element: HTMLElement | null) => {
    if (!element) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({
              section_key: sectionKey,
              variant: options?.variant,
              order: options?.order,
            });
            observer.disconnect(); // Solo trackear una vez
          }
        });
      },
      { threshold: 0.4 }
    );
    
    observer.observe(element);
  };
}

/**
 * Hook para crear un ref callback que trackea cuando una sección es visible
 * Uso: <section ref={useSectionTrackingRef('hero')} />
 */
export function createSectionTrackingCallback(
  sectionKey: 'hero' | 'benefits' | 'demo' | 'pricing' | 'faq' | 'final_cta' | 'how_it_works' | 'integrations' | 'success_stories' | 'problem_solution' | 'segment_tabs',
  options?: { variant?: 'a' | 'b'; order?: number }
): (element: HTMLElement | null) => void {
  let observer: IntersectionObserver | null = null;
  
  return (element: HTMLElement | null) => {
    // Cleanup previous observer
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    
    if (!element || typeof window === 'undefined') return;
    
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({
              section_key: sectionKey,
              variant: options?.variant,
              order: options?.order,
            });
            observer?.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    
    observer.observe(element);
  };
}

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Inicializar tracking de Rybbit
 * Llamar una vez al cargar la app
 */
export function initRybbitTracking() {
  if (typeof window === 'undefined') return;
  
  // Persistir UTMs si existen
  persistUTMs();
  
  // Log de inicialización
  if (process.env.NODE_ENV === 'development') {
    console.log('🐸 [Rybbit] Tracking inicializado');
    const campaign = getCampaignData();
    if (Object.keys(campaign).length > 0) {
      console.log('🐸 [Rybbit] Campaign data:', campaign);
    }
  }
}
