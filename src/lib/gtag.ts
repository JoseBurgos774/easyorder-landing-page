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
  event({
    action: "generate_lead",
    category: "engagement",
    label: "demo_form",
    value: 1,
  });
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
