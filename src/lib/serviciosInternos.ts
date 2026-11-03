/**
 * Llamadas de servidor a los servicios internos de EasyOrder.
 *
 * Por qué existe: el navegador NO puede llevar secretos (un secreto en el bundle
 * deja de ser secreto). Todo lo que necesite una llave pasa por una route handler
 * de Next que corre en el servidor y lee la variable de entorno en runtime.
 *
 * Variables:
 *   STRIPE_SERVICE_URL              base de easyorder-stripe-service (servidor)
 *   CORE_SERVICE_URL                base de easyorder-core (servidor)
 *   INTERNAL_MICROSERVICES_SECRET   llave compartida entre servicios
 *
 * Desde 2026-11-03 el pago NO usa la llave interna: `/api/checkout` y
 * `/api/pago/estado` llaman a las rutas públicas del servicio de pagos con
 * `sinLlave: true`. El alojamiento de este sitio no entrega las variables de
 * servidor al proceso, así que exigir la llave dejaba el pago muerto.
 *
 * Nunca lanzan: devuelven un resultado para que el llamador decida el estado HTTP.
 */

export interface ServicioRespuesta<T = unknown> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
  errorCode: string | null;
}

const TIMEOUT_MS = Number(process.env.INTERNAL_HTTP_TIMEOUT_MS) || 5000;

export const getStripeServiceUrl = () =>
  process.env.STRIPE_SERVICE_URL ||
  // Respaldo con prefijo público: en este alojamiento las variables que llegan al
  // proceso son las NEXT_PUBLIC_*, y sin la URL el checkout falla con
  // SERVICIO_NO_CONFIGURADO antes de intentar nada. Es solo una URL, no un
  // secreto: incrustarla no expone nada.
  process.env.NEXT_PUBLIC_STRIPE_SERVICE_URL ||
  "";
// `NEXT_PUBLIC_API_URL` apunta al mismo core y sí llega al build (las de servidor
// no siempre lo hacen: en dev, Amplify no las entrega al proceso). Se usa de
// respaldo para los endpoints públicos, que no necesitan llave.
export const getCoreServiceUrl = () =>
  process.env.CORE_SERVICE_URL || process.env.NEXT_PUBLIC_API_URL || "";
export const getInternalSecret = () =>
  process.env.INTERNAL_MICROSERVICES_SECRET || "";

export const buildUrl = (baseUrl: string, path: string) =>
  `${baseUrl.replace(/\/+$/, "")}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Petición JSON a un servicio interno con llave, timeout y sin lanzar.
 */
export async function llamarServicio<T = unknown>({
  baseUrl,
  path,
  method = "GET",
  body,
  service,
  timeoutMs = TIMEOUT_MS,
  sinLlave = false,
}: {
  baseUrl: string;
  path: string;
  method?: "GET" | "POST";
  body?: unknown;
  service: string;
  timeoutMs?: number;
  /**
   * Para endpoints públicos (catálogo de precios): no exige ni envía la llave
   * interna. Existe porque esos datos son públicos y pedir la llave quedaba como
   * un punto de fallo innecesario: si la variable no llegaba al proceso, la
   * landing se quedaba sin precios.
   */
  sinLlave?: boolean;
}): Promise<ServicioRespuesta<T>> {
  if (!baseUrl) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: `Falta la URL del servicio ${service} en el entorno`,
      errorCode: "SERVICIO_NO_CONFIGURADO",
    };
  }

  const secret = sinLlave ? "" : getInternalSecret();
  if (!sinLlave && !secret) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: "Falta INTERNAL_MICROSERVICES_SECRET en el entorno",
      errorCode: "LLAVE_NO_CONFIGURADA",
    };
  }

  try {
    const response = await fetch(buildUrl(baseUrl, path), {
      method,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(sinLlave
          ? {}
          : {
              "x-internal-secret": secret,
              // core acepta cualquiera de los dos nombres; stripe-service usa el primero.
              "x-internal-api-key": secret,
            }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });

    const data = (await response.json().catch(() => null)) as T | null;

    return {
      ok: response.ok,
      status: response.status,
      data,
      error: response.ok ? null : `HTTP ${response.status}`,
      errorCode: response.ok ? null : `HTTP_${response.status}`,
    };
  } catch (error) {
    const abortado =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return {
      ok: false,
      status: 0,
      data: null,
      error: abortado
        ? `Tiempo de espera agotado llamando a ${service}`
        : error instanceof Error
          ? error.message
          : "Error de red",
      errorCode: abortado ? "TIMEOUT" : "RED",
    };
  }
}
