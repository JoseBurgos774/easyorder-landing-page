/**
 * Hook de Tracking de Parámetros UTM
 *
 * Captura automáticamente parámetros UTM de la URL y los almacena para
 * vincularlos con eventos de conversión posteriores.
 *
 * Parámetros UTM capturados:
 * - utm_source: Fuente del tráfico (facebook, google, instagram, etc.)
 * - utm_medium: Tipo de medio (cpc, social, email, referral, etc.)
 * - utm_campaign: Nombre de la campaña (enero_2025, black_friday, etc.)
 * - utm_term: Término de búsqueda (para Google Ads)
 * - utm_content: Variante del contenido (video_demo, imagen_hero, etc.)
 *
 * @example
 * // URL: https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025
 *
 * import { useUTMTracking } from '@/hooks/useUTMTracking'
 *
 * export default function HomePage() {
 *   useUTMTracking() // Captura automática de UTM
 *   // ... resto del componente
 * }
 */

import { analyticsAPI } from "@/lib/analytics-api";
import { getSessionId, getUserId } from "@/lib/user-session";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export interface UTMParams {
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  utm_content?: string | null;
  referrer?: string;
  landingPage?: string;
  timestamp?: string;
}

/**
 * Hook principal para capturar y almacenar parámetros UTM
 */
export const useUTMTracking = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Solo ejecutar en el cliente
    if (typeof window === "undefined") return;

    // Capturar parámetros UTM de la URL
    const utmParams: UTMParams = {
      utm_source: searchParams.get("utm_source"),
      utm_medium: searchParams.get("utm_medium"),
      utm_campaign: searchParams.get("utm_campaign"),
      utm_term: searchParams.get("utm_term"),
      utm_content: searchParams.get("utm_content"),
      referrer: document.referrer || undefined,
      landingPage: window.location.pathname,
      timestamp: new Date().toISOString(),
    };

    // Verificar si hay al menos un parámetro UTM presente
    const hasUTM =
      utmParams.utm_source ||
      utmParams.utm_medium ||
      utmParams.utm_campaign ||
      utmParams.utm_term ||
      utmParams.utm_content;

    if (hasUTM) {
      // FIRST TOUCH: Guardar en localStorage (primera visita con UTM)
      const existingFirstUTM = localStorage.getItem("easyorder_first_utm");
      if (!existingFirstUTM) {
        localStorage.setItem("easyorder_first_utm", JSON.stringify(utmParams));
        console.log("✅ First Touch UTM guardado:", utmParams);
      }

      // LAST TOUCH: Siempre actualizar sessionStorage (última campaña)
      sessionStorage.setItem(
        "easyorder_current_utm",
        JSON.stringify(utmParams)
      );
      console.log("✅ Current UTM guardado:", utmParams);

      // Enviar evento inicial a Facebook Pixel
      if (typeof window !== "undefined" && (window as any).fbq) {
        try {
          (window as any).fbq("trackCustom", "CampaignLanding", {
            utm_source: utmParams.utm_source,
            utm_medium: utmParams.utm_medium,
            utm_campaign: utmParams.utm_campaign,
            utm_term: utmParams.utm_term,
            utm_content: utmParams.utm_content,
            landing_page: utmParams.landingPage,
            referrer: utmParams.referrer,
          });
          console.log("📊 Facebook Pixel: Evento CampaignLanding enviado");
        } catch (error) {
          console.warn("⚠️ Error al enviar evento a Facebook Pixel:", error);
        }
      }

      // Enviar evento inicial a Google Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        try {
          (window as any).gtag("event", "campaign_landing", {
            utm_source: utmParams.utm_source,
            utm_medium: utmParams.utm_medium,
            utm_campaign: utmParams.utm_campaign,
            utm_term: utmParams.utm_term,
            utm_content: utmParams.utm_content,
            landing_page: utmParams.landingPage,
            referrer: utmParams.referrer,
          });
          console.log("📊 Google Analytics: Evento campaign_landing enviado");
        } catch (error) {
          console.warn("⚠️ Error al enviar evento a Google Analytics:", error);
        }
      }

      // Enviar sesión al backend de Analytics
      // Se crean aquí si faltan: al abrir la primera página nadie los ha creado
      // todavía, y leerlos sin más dejaba esa visita sin guardar.
      const sessionId = getSessionId();
      const userId = getUserId();

      if (sessionId && userId) {
        analyticsAPI
          .sendSession({
            session_id: sessionId,
            user_id: userId,
            utm_source: utmParams.utm_source || undefined,
            utm_medium: utmParams.utm_medium || undefined,
            utm_campaign: utmParams.utm_campaign || undefined,
            utm_term: utmParams.utm_term || undefined,
            utm_content: utmParams.utm_content || undefined,
            landing_page: utmParams.landingPage,
            referrer: utmParams.referrer,
            started_at: utmParams.timestamp,
          })
          .catch((err) => {
            console.warn("⚠️ Error al enviar sesión al backend:", err);
          });
      }
    } else {
      console.log("ℹ️ No se encontraron parámetros UTM en la URL");
    }
  }, [searchParams]);
};

/**
 * Obtiene los parámetros UTM guardados
 * Prioriza sessionStorage (última campaña) sobre localStorage (primera campaña)
 *
 * @param preferFirst - Si es true, retorna first touch. Si es false, retorna last touch.
 * @returns UTMParams o objeto vacío si no hay datos
 */
export const getUTMData = (preferFirst: boolean = false): UTMParams => {
  if (typeof window === "undefined") return {};

  try {
    // Last Touch (sesión actual) - DEFAULT
    const currentUTM = sessionStorage.getItem("easyorder_current_utm");

    // First Touch (primera visita)
    const firstUTM = localStorage.getItem("easyorder_first_utm");

    if (preferFirst && firstUTM) {
      return JSON.parse(firstUTM);
    }

    if (currentUTM) {
      return JSON.parse(currentUTM);
    }

    if (firstUTM) {
      return JSON.parse(firstUTM);
    }

    return {};
  } catch (error) {
    console.warn("⚠️ Error al leer datos UTM:", error);
    return {};
  }
};

/**
 * Limpia todos los datos UTM almacenados
 * Útil para testing o para cumplir con solicitudes de privacidad
 */
export const clearUTMData = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem("easyorder_first_utm");
  sessionStorage.removeItem("easyorder_current_utm");
  console.log("✅ Datos UTM limpiados");
};

/**
 * Obtiene un objeto plano con solo los valores UTM (sin metadata)
 * Útil para enviar a APIs externas
 */
export const getCleanUTMParams = (): Record<string, string> => {
  const utmData = getUTMData();
  const cleanParams: Record<string, string> = {};

  if (utmData.utm_source) cleanParams.utm_source = utmData.utm_source;
  if (utmData.utm_medium) cleanParams.utm_medium = utmData.utm_medium;
  if (utmData.utm_campaign) cleanParams.utm_campaign = utmData.utm_campaign;
  if (utmData.utm_term) cleanParams.utm_term = utmData.utm_term;
  if (utmData.utm_content) cleanParams.utm_content = utmData.utm_content;

  return cleanParams;
};

/**
 * Verifica si el usuario tiene parámetros UTM guardados
 */
export const hasUTMData = (): boolean => {
  if (typeof window === "undefined") return false;

  const currentUTM = sessionStorage.getItem("easyorder_current_utm");
  const firstUTM = localStorage.getItem("easyorder_first_utm");

  return !!(currentUTM || firstUTM);
};
