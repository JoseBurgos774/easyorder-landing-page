export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "G-K7QHW7RJ6S";

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Conversion events
export const trackDemoFormSubmit = (data: any) => {
  // Obtener parámetros UTM guardados
  let utmData = {};
  if (typeof window !== "undefined") {
    try {
      const currentUTM = sessionStorage.getItem("easyorder_current_utm");
      const firstUTM = localStorage.getItem("easyorder_first_utm");
      utmData = currentUTM
        ? JSON.parse(currentUTM)
        : firstUTM
        ? JSON.parse(firstUTM)
        : {};
    } catch (error) {
      console.warn("⚠️ Error al leer datos UTM:", error);
    }
  }

  // Enviar evento con parámetros UTM incluidos
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "generate_lead", {
      event_category: "engagement",
      event_label: "demo_form",
      value: 1,
      // Incluir parámetros UTM para atribución
      ...utmData,
    });
  }
};

export const trackAdsConversion = () => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", {
      send_to: "AW-16665796631/_tJTCPusy60cEJfA74o-",
      value: 1.0,
      currency: "MXN",
    });
  }
};

export const trackPricingClick = (plan: string) => {
  event({
    action: "select_content",
    category: "engagement",
    label: `pricing_${plan}`,
  });
};

export const trackNavClick = (item: string) => {
  event({
    action: "navigation",
    category: "engagement",
    label: item,
  });
};

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag: (command: "config" | "event", targetId: string, config?: any) => void;
  }
}
