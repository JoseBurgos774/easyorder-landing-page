/**
 * GET /api/pago/estado?session_id=cs_...
 *
 * Verifica el estado REAL de la sesión de Checkout contra el servicio de pagos
 * antes de que la landing celebre nada. Antes bastaba con leer `?success=true` de
 * la dirección: cualquiera podía abrir esa URL y ver "pago exitoso".
 *
 * Estados que devuelve:
 *   confirmado      -> la sesión se completó y el cobro está acreditado (Stripe: paid)
 *   prueba_iniciada -> la sesión se completó sin cobro porque arrancó el periodo de
 *                      prueba (Stripe: complete + no_payment_required). NO se cobró
 *                      nada: no es lo mismo que un pago.
 *   pendiente       -> existe pero el pago aún no se acredita (webhook en camino)
 *   fallido         -> la sesión expiró, el pago no se completó o no encontramos esa
 *                      sesión en el servicio de pagos
 *   no_verificable  -> no se pudo consultar (sin sesión, servicio caído, red)
 *
 * Con `no_verificable` la UI muestra el mensaje neutro de "estamos confirmando tu
 * pago". Nunca un éxito sin evidencia.
 *
 * NOTA DE INTEGRACIÓN: depende de `GET /api/stripe/session/:sessionId` de
 * easyorder-stripe-service, que está ACTIVA
 * (easyorder-stripe-service/src/routes/stripe.js:30) y exige la llave interna. Si esa
 * ruta se apagara, todas las vueltas caerían en `no_verificable` — el mensaje neutro
 * de "estamos confirmando tu pago", que es el comportamiento correcto aunque no se
 * pueda confirmar el éxito. Ver Docs/04-Tecnica/Deployment/Variables-Pagos.md.
 */

import { NextRequest, NextResponse } from "next/server";
import { getStripeServiceUrl, llamarServicio } from "@/lib/serviciosInternos";

// Los ids de Checkout de Stripe tienen esta forma; validarlos evita inyectar
// rutas sobre el servicio de pagos.
const SESSION_ID_RE = /^cs_[A-Za-z0-9_]{4,}$/;

type EstadoPago =
  | "confirmado"
  | "prueba_iniciada"
  | "pendiente"
  | "fallido"
  | "no_verificable";

interface SesionStripe {
  sessionId?: string;
  status?: string;
  paymentStatus?: string;
}

const respuestaEstado = (cuerpo: Record<string, unknown>) =>
  NextResponse.json(cuerpo, { status: 200, headers: { "Cache-Control": "no-store" } });

export async function GET(request: NextRequest) {
  const sessionId = (request.nextUrl.searchParams.get("session_id") || "").trim();

  if (!sessionId) {
    return respuestaEstado({
      estado: "no_verificable" satisfies EstadoPago,
      motivo: "sin_sesion",
      mensaje: "No recibimos el identificador de la compra.",
    });
  }

  if (!SESSION_ID_RE.test(sessionId)) {
    return respuestaEstado({
      estado: "no_verificable" satisfies EstadoPago,
      motivo: "sesion_invalida",
      mensaje: "El identificador de la compra no es válido.",
    });
  }

  const respuesta = await llamarServicio<SesionStripe>({
    baseUrl: getStripeServiceUrl(),
    path: `/api/stripe/session/${encodeURIComponent(sessionId)}`,
    service: "easyorder-stripe-service (estado de sesión)",
    timeoutMs: Number(process.env.PAGO_ESTADO_TIMEOUT_MS) || 6000,
  });

  // 404 = el servicio no conoce esa sesión. Antes caía en `no_verificable` y la
  // persona se quedaba para siempre con "estamos confirmando tu pago" por un id
  // inventado o de otra cuenta; un id inexistente no se va a confirmar nunca.
  if (respuesta.status === 404) {
    return respuestaEstado({
      estado: "fallido" satisfies EstadoPago,
      motivo: "sesion_no_encontrada",
      mensaje: "No encontramos esa compra.",
    });
  }

  if (!respuesta.ok || !respuesta.data) {
    console.warn(
      `[pago/estado] No se pudo verificar ${sessionId}: ${respuesta.errorCode} ${respuesta.error ?? ""}`,
    );
    return respuestaEstado({
      estado: "no_verificable" satisfies EstadoPago,
      motivo: respuesta.errorCode,
      mensaje: "Estamos confirmando tu pago.",
    });
  }

  const status = String(respuesta.data.status || "").toLowerCase();
  const paymentStatus = String(respuesta.data.paymentStatus || "").toLowerCase();

  let estado: EstadoPago = "pendiente";

  if (status === "expired") {
    estado = "fallido";
  } else if (status === "complete" && paymentStatus === "paid") {
    estado = "confirmado";
  } else if (status === "complete" && paymentStatus === "no_payment_required") {
    // Suscripción con prueba: Stripe cierra el flujo sin cobrar nada. Decir
    // "pago confirmado" aquí prometería un cobro que no existió.
    estado = "prueba_iniciada";
  } else if (status === "complete" && paymentStatus === "unpaid") {
    // Se completó el flujo pero el cobro no está acreditado: puede ser un medio de
    // pago asíncrono. No se afirma ni éxito ni fallo.
    estado = "pendiente";
  }

  return respuestaEstado({
    estado,
    sessionId,
    status: status || null,
    paymentStatus: paymentStatus || null,
  });
}
