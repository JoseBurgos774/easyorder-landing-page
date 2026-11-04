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
 * NOTA DE INTEGRACIÓN: depende de `GET /api/stripe/public/sesion/:sessionId` de
 * easyorder-stripe-service (contrato en docs/PAGOS-PUBLICOS.md de ese repo), que NO
 * exige llave interna — este sitio no la recibe en su alojamiento, y por eso el pago
 * llevaba muerto desde el principio. Ese endpoint devuelve solo `{ estado }`: ni
 * correo, ni importes. Si se apagara, todas las vueltas caerían en `no_verificable`
 * — el mensaje neutro de "estamos confirmando tu pago", que es el comportamiento
 * correcto aunque no se pueda confirmar el éxito.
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

interface EstadoSesionServicio {
  estado?: string;
}

const respuestaEstado = (cuerpo: Record<string, unknown>) =>
  NextResponse.json(cuerpo, { status: 200, headers: { "Cache-Control": "no-store" } });

/**
 * Estado del servicio de pagos -> estado de esta ruta.
 *
 * El servicio público devuelve un conjunto cerrado (pagado, prueba_iniciada,
 * pendiente, expirado) y nada más: ni correo, ni importes. Aquí se traduce a los
 * cinco valores que ya conoce la interfaz, sin inventar nada.
 *
 * `expirado` y `no_encontrado` son fallos definitivos: reintentar no los arregla,
 * así que la página puede dejar de esperar.
 */
const ESTADO_DESDE_SERVICIO: Record<
  string,
  { estado: EstadoPago; motivo: string }
> = {
  pagado: { estado: "confirmado", motivo: "pago_confirmado" },
  prueba_iniciada: { estado: "prueba_iniciada", motivo: "prueba_iniciada" },
  pendiente: { estado: "pendiente", motivo: "pago_pendiente" },
  expirado: { estado: "fallido", motivo: "sesion_expirada" },
  no_encontrado: { estado: "fallido", motivo: "sesion_no_encontrada" },
};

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

  const respuesta = await llamarServicio<EstadoSesionServicio>({
    baseUrl: getStripeServiceUrl(),
    path: `/api/stripe/public/sesion/${encodeURIComponent(sessionId)}`,
    service: "easyorder-stripe-service (estado de sesión público)",
    timeoutMs: Number(process.env.PAGO_ESTADO_TIMEOUT_MS) || 6000,
    // Ruta pública: no exige llave interna, que es justo lo que este sitio no
    // tiene en su alojamiento.
    sinLlave: true,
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

  const clave = String(respuesta.data.estado || "")
    .trim()
    .toLowerCase();
  const traducido = ESTADO_DESDE_SERVICIO[clave];

  if (!traducido) {
    // Respuesta con una forma que no conocemos (servicio de otra versión): no se
    // afirma nada, se deja el mensaje neutro.
    console.warn(
      `[pago/estado] Estado inesperado para ${sessionId}: "${clave || "vacío"}"`,
    );
    return respuestaEstado({
      estado: "no_verificable" satisfies EstadoPago,
      motivo: "estado_desconocido",
      mensaje: "Estamos confirmando tu pago.",
    });
  }

  return respuestaEstado({
    estado: traducido.estado,
    motivo: traducido.motivo,
    sessionId,
  });
}
