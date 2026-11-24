/**
 * Integración de pagos de la landing.
 *
 * 2026-10-26 (T6): este módulo deja de tener precios y de llamar a Stripe
 * directamente. Desde aquí:
 *   - los MONTOS salen del catálogo de easyorder-core (decisión C3: la tabla de
 *     planes es la fuente única); si core no responde se muestra "no disponible",
 *     nunca un monto viejo;
 *   - la SESIÓN de Checkout la crea easyorder-stripe-service a través de la route
 *     handler `/api/checkout` de este mismo sitio, que habla con la ruta PÚBLICA
 *     del servicio: no usa ninguna llave interna (este alojamiento no la entrega
 *     al proceso) y mantiene la URL del servicio fuera del bundle;
 *   - antes de mandar a nadie a la pasarela se pide su correo (B2.1) para no cobrar
 *     dos veces al mismo cliente.
 *
 * Lo que se comenta al final es la integración directa anterior con Stripe. Se
 * conserva (no se borra) con nota y fecha, como pide el plan.
 */

export type PlanId = "plus" | "pro";

// C4 = retirar el plan semestral: 'semiannual' ya no forma parte de los ciclos
// válidos en esta landing.
export type BillingCycle = "monthly" | "annual";

export interface CicloPrecio {
  precio: number;
  disponible: boolean;
}

export interface CatalogoPlan {
  clave: string;
  nombre: string;
  descripcion: string | null;
  orden: number;
  trial_days: number;
  moneda: string;
  ciclos: {
    mensual: CicloPrecio;
    anual: CicloPrecio;
  };
}

export interface CatalogoRespuesta {
  planes: CatalogoPlan[];
  moneda: string;
  actualizadoEn: string;
}

export type CatalogoResultado =
  | { ok: true; planes: CatalogoPlan[]; moneda: string }
  | { ok: false; code: string; mensaje: string };

export type IniciarCheckoutResultado =
  | { ok: true; url: string; trialDays: number }
  | { ok: false; code: string; mensaje: string };

// `prueba_iniciada` = la sesión se completó sin cobro porque arrancó el periodo de
// prueba (Stripe: complete + no_payment_required). No es un pago y no se puede
// anunciar como tal.
export type EstadoPago =
  | "confirmado"
  | "prueba_iniciada"
  | "pendiente"
  | "fallido"
  | "no_verificable";

export interface EstadoPagoResultado {
  estado: EstadoPago;
  motivo?: string | null;
  mensaje?: string;
  sessionId?: string;
  paymentStatus?: string | null;
}

const leerJson = async (response: Response): Promise<Record<string, unknown> | null> => {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
};

/**
 * Catálogo de planes (precios y duración de prueba) desde el sistema central.
 * La llamada directa a core vive en `/api/planes` porque necesita la llave interna.
 */
export const fetchCatalogoPlanes = async (): Promise<CatalogoResultado> => {
  try {
    const response = await fetch("/api/planes", {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    const data = await leerJson(response);

    if (!response.ok || !data || !Array.isArray(data.planes)) {
      return {
        ok: false,
        code: typeof data?.code === "string" ? data.code : "PRECIOS_NO_DISPONIBLES",
        mensaje:
          typeof data?.error === "string"
            ? data.error
            : "No pudimos cargar los precios en este momento.",
      };
    }

    return {
      ok: true,
      planes: data.planes as CatalogoPlan[],
      moneda: typeof data.moneda === "string" ? data.moneda : "MXN",
    };
  } catch (error) {
    console.error("Error al cargar el catálogo de planes:", error);
    return {
      ok: false,
      code: "RED",
      mensaje: "No pudimos cargar los precios en este momento.",
    };
  }
};

// Días de prueba de la sesión que se acaba de crear. Stripe no los devuelve cuando
// la persona vuelve a la landing, y sin ellos el aviso de "prueba iniciada" no puede
// decir cuántos días son. Se guardan al crear la sesión y se leen al volver.
const CLAVE_DIAS_PRUEBA = "easyorder_dias_prueba";

const guardarDiasPrueba = (dias: number): void => {
  if (typeof window === "undefined") return;
  try {
    if (dias > 0) {
      window.sessionStorage.setItem(CLAVE_DIAS_PRUEBA, String(dias));
    } else {
      // Un checkout sin prueba invalida el número anterior: no se puede reutilizar.
      window.sessionStorage.removeItem(CLAVE_DIAS_PRUEBA);
    }
  } catch {
    // Almacenamiento bloqueado (modo privado): el aviso saldrá sin el número de días.
  }
};

/** Días de prueba del último checkout de esta pestaña, o null si no se sabe. */
export const leerDiasPrueba = (): number | null => {
  if (typeof window === "undefined") return null;
  try {
    const guardado = window.sessionStorage.getItem(CLAVE_DIAS_PRUEBA);
    if (!guardado) return null;
    const dias = Number(guardado);
    return Number.isFinite(dias) && dias > 0 ? dias : null;
  } catch {
    return null;
  }
};

// Correo con el que se abrió el checkout (EASY-2830). Se guarda al SALIR a la
// pasarela y no al volver, porque al volver ya no existe: viajó a Stripe y el
// estado de React murió con la navegación. La route `/api/pago/estado` no lo
// devuelve a propósito (solo el estado de la sesión), así que esta es la única
// copia que queda para prellenar la pantalla del código de verificación.
// También se guarda antes de ir a verificar el correo, que ya es una salida.
const CLAVE_CORREO_CHECKOUT = "easyorder_correo_checkout";

export const guardarCorreoCheckout = (correo: string): void => {
  if (typeof window === "undefined") return;
  // El route ya normaliza a minúsculas; se hace aquí también para que el valor
  // guardado sirva tal cual en la consulta de verificación.
  const limpio = (correo || "").trim().toLowerCase();
  try {
    if (limpio) {
      window.sessionStorage.setItem(CLAVE_CORREO_CHECKOUT, limpio);
    } else {
      window.sessionStorage.removeItem(CLAVE_CORREO_CHECKOUT);
    }
  } catch {
    // Almacenamiento bloqueado (modo privado): se navega igual y /verify-email
    // pide el correo en un campo.
  }
};

/** Correo del último checkout de esta pestaña, o null si no se sabe. */
export const leerCorreoCheckout = (): string | null => {
  if (typeof window === "undefined") return null;
  try {
    const guardado = window.sessionStorage.getItem(CLAVE_CORREO_CHECKOUT);
    const limpio = (guardado || "").trim();
    return limpio ? limpio : null;
  } catch {
    return null;
  }
};

/** La cuenta ya se verificó: el correo guardado deja de hacer falta. */
export const olvidarCorreoCheckout = (): void => {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(CLAVE_CORREO_CHECKOUT);
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
};

// Correo que YA se verificó en esta pestaña. Sirve para no devolver a la
// pantalla del código a quien acaba de salir de ella: al volver del pago, la
// landing ya no puede saber si la cuenta está verificada (ni el servicio de
// pagos ni `/api/pago/estado` lo dicen), y mandar a verificar otra vez a alguien
// que ya lo hizo es un bucle. Es una pista del navegador, no una autorización:
// se usa solo para decidir qué pantalla mostrar, nunca para dejar entrar.
const CLAVE_CORREO_VERIFICADO = "easyorder_correo_verificado";

export const marcarCorreoVerificado = (correo: string): void => {
  if (typeof window === "undefined") return;
  const limpio = (correo || "").trim().toLowerCase();
  if (!limpio) return;
  try {
    window.sessionStorage.setItem(CLAVE_CORREO_VERIFICADO, limpio);
  } catch {
    // Sin almacenamiento se pierde la pista; el peor caso es volver a ver la
    // pantalla del código, que permite reenviarlo.
  }
};

/** Correo verificado en esta pestaña, o null si no se sabe. */
export const leerCorreoVerificado = (): string | null => {
  if (typeof window === "undefined") return null;
  try {
    const guardado = window.sessionStorage.getItem(CLAVE_CORREO_VERIFICADO);
    const limpio = (guardado || "").trim();
    return limpio ? limpio : null;
  } catch {
    return null;
  }
};

/**
 * Crea la sesión de Checkout y devuelve la URL a la que hay que mandar al usuario.
 * No redirige: quien llama decide cuándo navegar (y qué mostrar si falla).
 * Las URLs de retorno NO se piden aquí: las arma la route handler con el origen de
 * la petición, para que el regreso no pueda apuntar a otro sitio.
 */
export const iniciarCheckout = async ({
  planId,
  billingCycle,
  customerEmail,
}: {
  planId: PlanId;
  billingCycle: BillingCycle;
  customerEmail: string;
}): Promise<IniciarCheckoutResultado> => {
  try {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planId,
        billingCycle,
        customerEmail,
      }),
    });

    const data = await leerJson(response);

    if (!response.ok) {
      return {
        ok: false,
        code: typeof data?.code === "string" ? data.code : "CHECKOUT_ERROR",
        mensaje:
          typeof data?.error === "string"
            ? data.error
            : "No pudimos iniciar el pago. Intenta de nuevo.",
      };
    }

    const url = typeof data?.url === "string" ? data.url : null;

    if (!url) {
      return {
        ok: false,
        code: "SIN_URL",
        mensaje: "No pudimos iniciar el pago. Intenta de nuevo.",
      };
    }

    const trialDays = typeof data?.trialDays === "number" ? data.trialDays : 0;
    guardarDiasPrueba(trialDays);
    // Antes de devolver la URL: quien llama navega en la línea siguiente y a
    // partir de ahí el correo ya solo existe en la pasarela (EASY-2830).
    guardarCorreoCheckout(customerEmail);

    return {
      ok: true,
      url,
      trialDays,
    };
  } catch (error) {
    console.error("Error al iniciar el checkout:", error);
    return {
      ok: false,
      code: "RED",
      mensaje: "No pudimos conectar con el sistema de pagos. Intenta de nuevo.",
    };
  }
};

/**
 * Estado real de la compra, verificado contra el servicio de pagos.
 * La URL `/precios?success=true` por sí sola no prueba nada: esto sí consulta.
 */
export const consultarEstadoPago = async (
  sessionId: string | null,
): Promise<EstadoPagoResultado> => {
  if (!sessionId) {
    return {
      estado: "no_verificable",
      motivo: "sin_sesion",
      mensaje: "No recibimos el identificador de la compra.",
    };
  }

  try {
    const response = await fetch(
      `/api/pago/estado?session_id=${encodeURIComponent(sessionId)}`,
      { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" },
    );

    const data = await leerJson(response);

    const estado = data?.estado;
    if (
      estado === "confirmado" ||
      estado === "prueba_iniciada" ||
      estado === "pendiente" ||
      estado === "fallido" ||
      estado === "no_verificable"
    ) {
      return {
        estado,
        motivo: typeof data?.motivo === "string" ? data.motivo : null,
        mensaje: typeof data?.mensaje === "string" ? data.mensaje : undefined,
        sessionId: typeof data?.sessionId === "string" ? data.sessionId : sessionId,
        paymentStatus:
          typeof data?.paymentStatus === "string" ? data.paymentStatus : null,
      };
    }

    return { estado: "no_verificable", motivo: "respuesta_inesperada" };
  } catch (error) {
    console.error("Error al consultar el estado del pago:", error);
    return { estado: "no_verificable", motivo: "red" };
  }
};

/** Formato de precio para mostrar. `null` = no disponible. */
export const formatearPrecio = (
  monto: number | null,
  moneda = "MXN",
): string => {
  if (monto === null || !Number.isFinite(monto)) return "No disponible";

  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: moneda || "MXN",
    maximumFractionDigits: 0,
  }).format(monto);
};

/**
 * Compatibilidad con la página /deprecated (que sigue llamando a esto con dos
 * argumentos). El flujo nuevo pide el correo con un campo antes de la pasarela;
 * aquí, al ser una superficie fuera de uso, se pide con `window.prompt`.
 * Preferir `iniciarCheckout` en cualquier superficie nueva.
 */
export const redirectToCheckout = async (
  planId: PlanId,
  billingCycle: BillingCycle,
  customerEmail?: string,
): Promise<void> => {
  if (typeof window === "undefined") return;

  const correo =
    customerEmail ||
    window.prompt("Ingresa tu correo para enviarte el comprobante del pago:") ||
    "";

  if (!correo.trim()) {
    return;
  }

  const resultado = await iniciarCheckout({
    planId,
    billingCycle,
    customerEmail: correo.trim(),
  });

  if (resultado.ok) {
    window.location.href = resultado.url;
    return;
  }

  console.error("No se pudo iniciar el checkout:", resultado.code, resultado.mensaje);
  window.alert(resultado.mensaje);
};

/* ============================================================================
 * CÓDIGO MUERTO — integración directa con Stripe (comentado 2026-10-26, T6)
 *
 * Se conserva con nota en vez de borrarse (regla del plan: "se comenta, no se
 * borra"). Motivos del retiro:
 *  - la clave publicable estaba escrita en el código y el precio venía de una
 *    tercera lista (`STRIPE_PRICES`) que ya no coincidía con la tabla de planes;
 *  - `loadStripe` cargaba Stripe.js en el navegador cuando el checkout lo hace el
 *    servicio de pagos por redirección (no se usa Stripe.js en ningún flujo vivo);
 *  - `openStripePaymentLink` apuntaba a enlaces con marcador XXXXX (nunca
 *    configurados) y los enlaces de pago están sin decisión (C1: no se tocan).
 *
 * Para reactivar algo de esto hace falta decisión de producto y volver a
 * declarar la variable de entorno correspondiente.
 * ========================================================================== */

// export const STRIPE_CONFIG = {
//   publishableKey:
//     "pk_live_51R9WDNRsSdsyUtxLfsgwp1prdVJogRiNG4PvibeuGVla0C8TCQ36V6ulmsszC3LvLBeQ1vQqukxiFwyQeQ3aw4O000Ek62j4R5",
//   pricingTableId: "prctbl_1SOaxKRsSdsyUtxLVgfzxrmr",
// };
//
// // Price IDs para cada plan y frecuencia. Retirada 2026-10-26: C3 deja la tabla
// // `planes` de easyorder-core como fuente única. Incluía el ciclo semestral, que
// // C4 retiró.
// export const STRIPE_PRICES = {
//   plus: {
//     monthly: "price_1R9Z9VRsSdsyUtxLMAQzQwVz",
//     semiannual: "price_1SOaenRsSdsyUtxLVX1uC7P6",
//     annual: "price_1SOaXFRsSdsyUtxL1QBnoTQK",
//   },
//   pro: {
//     monthly: "price_1SOamTRsSdsyUtxLDoBC8wGX",
//     semiannual: "price_1SOaptRsSdsyUtxLPYpjjJjj",
//     annual: "price_1SOaoRRsSdsyUtxLpAPJuGy7",
//   },
// };
//
// declare global {
//   interface Window {
//     Stripe: any;
//   }
// }
//
// export const loadStripe = (): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     if (typeof window === "undefined") {
//       reject(new Error("Stripe solo puede cargarse en el navegador"));
//       return;
//     }
//     if (window.Stripe) {
//       resolve(window.Stripe(STRIPE_CONFIG.publishableKey));
//       return;
//     }
//     const script = document.createElement("script");
//     script.src = "https://js.stripe.com/v3/";
//     script.async = true;
//     script.onload = () => {
//       if (window.Stripe) {
//         resolve(window.Stripe(STRIPE_CONFIG.publishableKey));
//       } else {
//         reject(new Error("Stripe.js no se cargó correctamente"));
//       }
//     };
//     script.onerror = () => reject(new Error("Error al cargar Stripe.js"));
//     document.head.appendChild(script);
//   });
// };
//
// export const openStripePaymentLink = (
//   planId: "plus" | "pro",
//   billingCycle: "monthly" | "semiannual" | "annual"
// ): void => {
//   if (typeof window === "undefined") return;
//   const paymentLinks = {
//     plus: {
//       monthly: "https://buy.stripe.com/XXXXX",
//       semiannual: "https://buy.stripe.com/XXXXX",
//       annual: "https://buy.stripe.com/XXXXX",
//     },
//     pro: {
//       monthly: "https://buy.stripe.com/XXXXX",
//       semiannual: "https://buy.stripe.com/XXXXX",
//       annual: "https://buy.stripe.com/XXXXX",
//     },
//   };
//   const url = paymentLinks[planId][billingCycle];
//   if (url && url !== "https://buy.stripe.com/XXXXX") {
//     window.location.href = url;
//   } else {
//     console.warn("Payment Link no configurado para:", planId, billingCycle);
//   }
// };
