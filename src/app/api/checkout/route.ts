/**
 * POST /api/checkout — crea la sesión de Checkout de Stripe.
 *
 * Hace de intermediario por dos razones:
 * 1. easyorder-stripe-service exige la llave interna entre servicios (T1), y esa
 *    llave no puede viajar al navegador.
 * 2. La URL del servicio deja de estar en el bundle: vive en una variable de
 *    entorno de servidor (STRIPE_SERVICE_URL), declarada y documentada una sola vez.
 *
 * Reenvía el correo del comprador (B2.1) para que la ventanilla rechace un cobro
 * duplicado antes de crear la sesión, y para que Stripe lo traiga prellenado.
 *
 * Las URLs de retorno NO se aceptan del navegador: el servicio de pagos las usa tal
 * cual, así que aceptarlas convertía esta ruta en un redirector abierto (cualquiera
 * podía hacer que el cliente terminara en otro dominio al "pagar"). Aquí se
 * construyen con el origen real de la petición; si el cuerpo trae `successUrl` o
 * `cancelUrl` se ignoran.
 */

import { NextRequest, NextResponse } from "next/server";
import { getStripeServiceUrl, llamarServicio } from "@/lib/serviciosInternos";

interface CuerpoCheckout {
  planId?: string;
  billingCycle?: string;
  customerEmail?: string;
}

/**
 * Respuesta del servicio de pagos. `code` viene también en los errores (el cuerpo se
 * parsea siempre), y es lo único que distingue "ese plan no tiene precio para este
 * ciclo" de "revisa los datos": dos cosas que se arreglan de forma distinta.
 */
interface RespuestaCheckout {
  url?: string;
  sessionId?: string;
  trialDays?: number;
  verificacionDuplicado?: string;
  code?: string;
  error?: string;
}

const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Marcador que Stripe sustituye por el id de la sesión. Es obligatorio en la URL de
// éxito: sin él la página de regreso no tiene cómo verificar la compra y celebraría a
// ciegas con solo leer `?success=true`.
const MARCADOR_SESION = "{CHECKOUT_SESSION_ID}";

const jsonError = (status: number, code: string, error: string, extra = {}) =>
  NextResponse.json({ error, code, ...extra }, { status });

interface ErrorTraducido {
  status: number;
  code: string;
  error: string;
}

/**
 * Rechazos con `code` del servicio, traducidos a algo que la persona pueda hacer.
 * Se conserva el `code` para que la UI decida (por ejemplo, cerrar o no el diálogo).
 */
const ERRORES_POR_CODIGO: Record<string, ErrorTraducido> = {
  PARAMETROS_FALTANTES: {
    status: 400,
    code: "PARAMETROS_FALTANTES",
    error:
      "Faltó el plan o el ciclo de facturación. Elige tu plan de nuevo e intenta otra vez.",
  },
  PLAN_NO_DISPONIBLE: {
    status: 400,
    code: "PLAN_NO_DISPONIBLE",
    error:
      "Ese plan no está disponible en el catálogo. Elige otro plan e intenta de nuevo.",
  },
  CICLO_NO_DISPONIBLE: {
    status: 400,
    code: "CICLO_NO_DISPONIBLE",
    error:
      "Ese plan no tiene precio para el ciclo de facturación elegido. Prueba con el otro ciclo (mensual o anual) o elige otro plan.",
  },
  CICLO_INVALIDO: {
    status: 400,
    code: "CICLO_INVALIDO",
    error:
      "El ciclo de facturación no es válido. Elige mensual o anual e intenta de nuevo.",
  },
  CORREO_INVALIDO: {
    status: 400,
    code: "CORREO_INVALIDO",
    error: "El correo no es válido. Revísalo e intenta de nuevo.",
  },
  CATALOGO_NO_DISPONIBLE: {
    status: 503,
    code: "CATALOGO_NO_DISPONIBLE",
    error:
      "No pudimos consultar los precios en este momento. Intenta de nuevo en unos minutos.",
  },
  CONFIG_FALTANTE: {
    status: 503,
    code: "CONFIG_FALTANTE",
    error:
      "El sistema de pagos no está configurado correctamente. Avisa a soporte.",
  },
};

export async function POST(request: NextRequest) {
  let cuerpo: CuerpoCheckout;

  try {
    cuerpo = (await request.json()) as CuerpoCheckout;
  } catch {
    return jsonError(400, "CUERPO_INVALIDO", "La petición no es JSON válido");
  }

  const planId = String(cuerpo?.planId || "").trim().toLowerCase();
  const billingCycle = String(cuerpo?.billingCycle || "").trim().toLowerCase();
  const customerEmail = String(cuerpo?.customerEmail || "").trim().toLowerCase();

  if (!planId || !billingCycle) {
    return jsonError(
      400,
      "PARAMETROS_FALTANTES",
      "Faltan parámetros requeridos: planId y billingCycle",
    );
  }

  if (!["plus", "pro"].includes(planId)) {
    return jsonError(400, "PLAN_INVALIDO", "El plan solicitado no es válido");
  }

  if (!["monthly", "annual"].includes(billingCycle)) {
    return jsonError(
      400,
      "CICLO_INVALIDO",
      "El ciclo debe ser monthly o annual",
    );
  }

  if (!customerEmail || !CORREO_RE.test(customerEmail)) {
    return jsonError(
      400,
      "CORREO_INVALIDO",
      "Necesitamos un correo válido para continuar con el pago",
    );
  }

  // El origen sale de la petición que ve el servidor, nunca del cuerpo: así el
  // regreso apunta siempre a este sitio. El marcador de sesión va fijo en la de
  // éxito porque la verificación del pago depende de él.
  const origen = request.nextUrl.origin;
  const successUrl = `${origen}/precios?success=true&session_id=${MARCADOR_SESION}`;
  const cancelUrl = `${origen}/precios?canceled=true`;

  const respuesta = await llamarServicio<RespuestaCheckout>({
    baseUrl: getStripeServiceUrl(),
    path: "/api/stripe/create-checkout-session",
    method: "POST",
    service: "easyorder-stripe-service",
    timeoutMs: Number(process.env.CHECKOUT_TIMEOUT_MS) || 12000,
    body: {
      planId,
      billingCycle,
      customerEmail,
      successUrl,
      cancelUrl,
    },
  });

  if (respuesta.ok && respuesta.data?.url) {
    return NextResponse.json({
      url: respuesta.data.url,
      sessionId: respuesta.data.sessionId ?? null,
      trialDays: respuesta.data.trialDays ?? 0,
      verificacionDuplicado: respuesta.data.verificacionDuplicado ?? null,
    });
  }

  const codigoServicio = String(respuesta.data?.code || "").trim().toUpperCase();

  // 409 = ese correo ya tiene plan: no se cobra y se manda a cambiar de plan (B2.1).
  if (respuesta.status === 409 || codigoServicio === "YA_TIENE_PLAN") {
    return jsonError(
      409,
      "YA_TIENE_PLAN",
      "Ese correo ya tiene un plan activo o una prueba vigente. Entra a la app y cambia de plan desde Facturación, no necesitas pagar de nuevo.",
    );
  }

  const traducido = ERRORES_POR_CODIGO[codigoServicio];

  if (traducido) {
    console.warn(
      `[checkout] Rechazo del servicio: ${codigoServicio} ${respuesta.error ?? ""}`,
    );
    return jsonError(traducido.status, traducido.code, traducido.error);
  }

  // Sin `code` reconocible: 4xx se queda como rechazo de datos (es lo único que se
  // puede afirmar sin más información); 5xx y fallos de red, como indisponibilidad.
  if (respuesta.status && respuesta.status >= 400 && respuesta.status < 500) {
    return jsonError(
      respuesta.status,
      "CHECKOUT_RECHAZADO",
      "No pudimos iniciar el pago con esos datos. Verifica tu plan, el ciclo de facturación y el correo, e intenta de nuevo.",
    );
  }

  console.error(
    `[checkout] Fallo al crear la sesión: ${respuesta.errorCode} ${respuesta.error ?? ""}`,
  );

  return jsonError(
    503,
    "PAGOS_NO_DISPONIBLES",
    "El sistema de pagos no está disponible en este momento. Intenta de nuevo en unos minutos.",
  );
}
