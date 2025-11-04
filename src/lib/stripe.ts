/**
 * Configuración de Stripe para pagos
 * Este archivo maneja la integración con Stripe Checkout
 */

export const STRIPE_CONFIG = {
  publishableKey:
    "pk_live_51R9WDNRsSdsyUtxLfsgwp1prdVJogRiNG4PvibeuGVla0C8TCQ36V6ulmsszC3LvLBeQ1vQqukxiFwyQeQ3aw4O000Ek62j4R5",
  pricingTableId: "prctbl_1SOaxKRsSdsyUtxLVgfzxrmr",
};

// Price IDs para cada plan y frecuencia
// Estos IDs corresponden a los productos en Stripe
export const STRIPE_PRICES = {
  plus: {
    monthly: "price_1R9Z9VRsSdsyUtxLMAQzQwVz", // 349 MXN/mes
    semiannual: "price_1SOaenRsSdsyUtxLVX1uC7P6", // 1,926 MXN/6 meses
    annual: "price_1SOaXFRsSdsyUtxL1QBnoTQK", // 3,348 MXN/año
  },
  pro: {
    monthly: "price_1SOamTRsSdsyUtxLDoBC8wGX", // 899 MXN/mes
    semiannual: "price_1SOaptRsSdsyUtxLPYpjjJjj", // 4,962 MXN/6 meses
    annual: "price_1SOaoRRsSdsyUtxLpAPJuGy7", // 8,628 MXN/año
  },
};

// Type declaration for Stripe global
declare global {
  interface Window {
    Stripe: any;
  }
}

/**
 * Carga el script de Stripe.js de forma asíncrona
 */
export const loadStripe = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Stripe solo puede cargarse en el navegador"));
      return;
    }

    if (window.Stripe) {
      resolve(window.Stripe(STRIPE_CONFIG.publishableKey));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://js.stripe.com/v3/";
    script.async = true;
    script.onload = () => {
      if (window.Stripe) {
        resolve(window.Stripe(STRIPE_CONFIG.publishableKey));
      } else {
        reject(new Error("Stripe.js no se cargó correctamente"));
      }
    };
    script.onerror = () => reject(new Error("Error al cargar Stripe.js"));
    document.head.appendChild(script);
  });
};

/**
 * Redirige a Stripe Checkout para un plan específico
 * @param planId - ID del plan (plus o pro)
 * @param billingCycle - Ciclo de facturación (monthly, semiannual o annual)
 */
export const redirectToCheckout = async (
  planId: "plus" | "pro",
  billingCycle: "monthly" | "semiannual" | "annual"
): Promise<void> => {
  try {
    if (typeof window === "undefined") {
      throw new Error("Esta función solo puede ejecutarse en el navegador");
    }

    // Llamar al microservicio de Stripe para crear la sesión de Checkout
    const STRIPE_SERVICE_URL =
      process.env.NEXT_PUBLIC_STRIPE_SERVICE_URL || "http://localhost:3001";

    const response = await fetch(
      `${STRIPE_SERVICE_URL}/api/stripe/create-checkout-session`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          planId,
          billingCycle,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error al crear la sesión de pago");
    }

    const { url } = await response.json();

    // Redirigir al usuario a la página de Checkout de Stripe
    if (url) {
      window.location.href = url;
    } else {
      throw new Error("No se recibió URL de Checkout");
    }
  } catch (error) {
    console.error("Error al procesar el pago:", error);
    alert(
      error instanceof Error
        ? error.message
        : "Hubo un error al cargar el sistema de pagos. Por favor, intenta de nuevo."
    );
  }
};

/**
 * Abre el enlace de pago directo de Stripe
 * Esta es una alternativa más simple que usa Payment Links
 */
export const openStripePaymentLink = (
  planId: "plus" | "pro",
  billingCycle: "monthly" | "semiannual" | "annual"
): void => {
  if (typeof window === "undefined") {
    console.error("Esta función solo puede ejecutarse en el navegador");
    return;
  }

  // URLs de Payment Links de Stripe (debes crear estos en el dashboard de Stripe)
  const paymentLinks = {
    plus: {
      monthly: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
      semiannual: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
      annual: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
    },
    pro: {
      monthly: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
      semiannual: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
      annual: "https://buy.stripe.com/XXXXX", // Reemplazar con tu Payment Link
    },
  };

  const url = paymentLinks[planId][billingCycle];
  if (url && url !== "https://buy.stripe.com/XXXXX") {
    window.location.href = url;
  } else {
    console.warn("Payment Link no configurado para:", planId, billingCycle);
  }
};
