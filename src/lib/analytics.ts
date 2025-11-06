// Event tracking para conversiones y objetivos específicos
import {
  trackCTAClick as trackFBCTAClick,
  trackFAQInteraction as trackFBFAQClick,
  trackNavigation as trackFBNavigation,
  trackTimeOnPage as trackFBTimeOnPage,
  trackVideoPlay as trackFBVideoPlay,
} from "./facebook-pixel";
import * as gtag from "./gtag";

// Tracking de navegación
export const trackNavigation = (section: string) => {
  gtag.event({
    action: "navigation",
    category: "User Interaction",
    label: section,
  });

  // Track en Facebook Pixel
  trackFBNavigation(section);
};

// Tracking de interacciones con videos
export const trackVideoPlay = (videoId: string) => {
  gtag.event({
    action: "play",
    category: "Video",
    label: videoId,
  });

  // Track en Facebook Pixel
  trackFBVideoPlay(videoId);
};

// Tracking de FAQ
export const trackFAQClick = (question: string, category: string) => {
  gtag.event({
    action: "faq_click",
    category: "FAQ",
    label: `${category}: ${question}`,
  });

  // Track en Facebook Pixel
  trackFBFAQClick(question, category);
};

// Tracking de testimonios
export const trackTestimonialView = (testimonialName: string) => {
  gtag.event({
    action: "view_testimonial",
    category: "Social Proof",
    label: testimonialName,
  });
};

// Tracking de descargas
export const trackDownload = (fileType: string) => {
  gtag.event({
    action: "download",
    category: "Downloads",
    label: fileType,
  });
};

// Tracking de tiempo en página
export const trackTimeOnPage = (seconds: number, page: string) => {
  gtag.event({
    action: "time_on_page",
    category: "Engagement",
    label: page,
    value: seconds,
  });

  // Track en Facebook Pixel
  trackFBTimeOnPage(seconds);
};

// Tracking de profundidad de scroll
export const trackScrollDepth = (percentage: number) => {
  gtag.event({
    action: "scroll",
    category: "Engagement",
    label: `${percentage}%`,
    value: percentage,
  });
};

// Tracking de botones CTA
export const trackCTAClick = (ctaName: string, location: string) => {
  gtag.event({
    action: "cta_click",
    category: "CTA",
    label: `${ctaName} - ${location}`,
  });

  // Track en Facebook Pixel
  trackFBCTAClick(ctaName, location);
};

// Enhanced Ecommerce tracking para planes
export const trackPlanView = (plan: string, price: number) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "view_item", {
      currency: "MXN",
      value: price,
      items: [
        {
          item_id: plan,
          item_name: `Plan ${plan}`,
          item_category: "Subscription",
          price: price,
          quantity: 1,
        },
      ],
    });
  }
};

// Tracking de conversión de prueba gratuita
export const trackFreeTrial = (plan: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "begin_checkout", {
      currency: "MXN",
      value: 0,
      items: [
        {
          item_id: `trial_${plan}`,
          item_name: `Prueba Gratuita - Plan ${plan}`,
          item_category: "Trial",
          price: 0,
          quantity: 1,
        },
      ],
    });
  }
};
