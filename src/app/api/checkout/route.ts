/**
 * POST /api/checkout — crea la sesión de Checkout de Stripe.
 *
 * Hace de intermediario para que la URL del servicio de pagos no viva en el bundle
 * y para que el navegador no hable nunca directamente con el servicio.
 *
 * Llama a la ruta PÚBLICA del servicio de pagos (`/api/stripe/public/checkout`,
 * ver easyorder-stripe-service/docs/PAGOS-PUBLICOS.md) y por eso NO manda la llave
 * interna: este sitio ya no necesita ninguna credencial para cobrar. Esa llave
 * nunca llegaba al proceso en este alojamiento, así que exigirla dejaba el pago
 * muerto antes de empezar.
 *
 * Las URLs de retorno ya no se construyen aquí: la ruta pública las arma con su
 * propia configuración (FRONTEND_URL) y rechaza cualquier URL que venga en el
 * cuerpo, para no ser un redirector abierto. Mandarlas ahora sería un campo no
 * permitido.
 *
 * Reenvía el correo del comprador (B2.1) para que la ventanilla rechace un cobro
 * duplicado antes de crear la sesión, y para que Stripe lo traiga prellenado.
 */

import { NextRequest, NextResponse } from "next/server";
import { getStripeServiceUrl, llamarServicio } from "@/lib/serviciosInternos";
import { consumirLimiteCheckout } from "@/lib/limitePublico";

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
  code?: string;
  error?: string;
}

const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  // La ruta pública rechaza cualquier campo que no sea plan, ciclo y correo. Si
  // aparece, es un fallo de esta ruta (no del cliente): se responde neutro.
  CAMPO_NO_PERMITIDO: {
    status: 400,
    code: "CHECKOUT_RECHAZADO",
    error: "No pudimos iniciar el pago con esos datos. Intenta de nuevo.",
  },
  // Amortiguador del servicio de pagos (por correo o agregado). El del visitante
  // se aplica antes, en esta misma ruta.
  LIMITE_EXCEDIDO: {
    status: 429,
    code: "LIMITE_EXCEDIDO",
    error:
      "Demasiados intentos de pago seguidos. Espera unos minutos e intenta de nuevo.",
  },
  // Interruptor del servicio apagado, o precio del catálogo desalineado con el
  // de Stripe. Las dos cosas son "ahora no se puede cobrar", nunca un error del
  // cliente.
  CHECKOUT_PUBLICO_DESHABILITADO: {
    status: 503,
    code: "PAGOS_NO_DISPONIBLES",
    error:
      "El sistema de pagos no está disponible en este momento. Intenta de nuevo en unos minutos.",
  },
  PRECIO_DESALINEADO: {
    status: 503,
    code: "PAGOS_NO_DISPONIBLES",
    error:
      "El sistema de pagos no está disponible en este momento. Intenta de nuevo en unos minutos.",
  },
  PRECIO_INVALIDO_EN_CATALOGO: {
    status: 503,
    code: "PAGOS_NO_DISPONIBLES",
    error:
      "El sistema de pagos no está disponible en este momento. Intenta de nuevo en unos minutos.",
  },
  PASARELA_NO_DISPONIBLE: {
    status: 503,
    code: "PAGOS_NO_DISPONIBLES",
    error:
      "El sistema de pagos no está disponible en este momento. Intenta de nuevo en unos minutos.",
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

  // Amortiguador por visitante. Se consume aquí, después de validar (un error de
  // datos no debe gastar cupo) y antes de llamar al servicio, que además tiene su
  // propio contador por correo. Ninguno de los dos es un control de seguridad: el
  // control real antes de producción es el captcha.
  const limite = consumirLimiteCheckout({
    cabeceras: request.headers,
    correo: customerEmail,
  });

  if (!limite.permitido) {
    console.warn(`[checkout] Límite por ${limite.motivo} excedido`);

    const cabeceras: Record<string, string> = {};
    if (limite.reintentarEnSegundos) {
      cabeceras["Retry-After"] = String(limite.reintentarEnSegundos);
    }

    return NextResponse.json(
      {
        error:
          "Demasiados intentos de pago seguidos. Espera unos minutos e intenta de nuevo.",
        code: "LIMITE_EXCEDIDO",
      },
      { status: 429, headers: cabeceras },
    );
  }

  // Sin llave interna: la ruta pública no la exige, y este sitio no la tiene.
  // Los campos son exactamente los tres de la lista blanca; las URLs de retorno
  // las arma el servicio con su FRONTEND_URL.
  const respuesta = await llamarServicio<RespuestaCheckout>({
    baseUrl: getStripeServiceUrl(),
    path: "/api/stripe/public/checkout",
    method: "POST",
    service: "easyorder-stripe-service (checkout público)",
    timeoutMs: Number(process.env.CHECKOUT_TIMEOUT_MS) || 12000,
    sinLlave: true,
    body: {
      planId,
      billingCycle,
      email: customerEmail,
    },
  });

  if (respuesta.ok && respuesta.data?.url) {
    return NextResponse.json({
      url: respuesta.data.url,
      sessionId: respuesta.data.sessionId ?? null,
      trialDays: respuesta.data.trialDays ?? 0,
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
