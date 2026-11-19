/**
 * Cuando alguien compra una suscripcion desde la landing, la cuenta tiene que
 * existir y estar verificada ANTES de mandarlo a la pasarela, y la decision de
 * adonde ir despues del cobro tambien vive aqui.
 *
 * ORDEN (EASY-2830)
 *   1. /precios pide el correo.
 *   2. Se registra ese correo: auth-service crea la cuenta SIN verificar y manda
 *      el codigo de 6 digitos con la contrasena temporal.
 *   3. Se manda a /verify-email, que al verificar devuelve a /precios con la
 *      intencion de compra (plan + ciclo) para terminar en Stripe.
 *   4. Al volver del cobro se consulta el estado y, si quedo confirmado, se
 *      vuelve a mandar a /verify-email. Eso ya casi no ocurre (se verifica
 *      antes), pero se conserva como red de seguridad: quien llegue a Stripe
 *      por otro camino (enlace de pago, cuenta creada por el propio pago, un
 *      reintento) no puede quedar bloqueado como en el ticket original.
 *
 * POR QUE EL CORREO SE GUARDA AL SALIR Y NO AL VOLVER
 * Al volver de Stripe el correo ya no esta en ningun sitio: se escribio en la
 * landing, viajo a la pasarela y murio con la navegacion (era estado de React).
 * La route `/api/pago/estado` no lo devuelve a proposito — entrega solo el
 * estado de la sesion, ni correo ni importes. Por eso se captura cuando
 * todavia se tiene (`guardarCorreoCheckout`, en `stripe.ts`).
 *
 * La decision vive aparte y es pura (estado + correo -> destino) para que se
 * pueda razonar y comprobar sin montar un navegador; el guard
 * `scripts/verify-easy-2830.mjs` lee `ESTADOS_CON_VERIFICACION` de aqui.
 */

import type { EstadoPago } from "@/lib/stripe";

/**
 * Estados en los que la compra quedo hecha y la cuenta existe, pero sigue sin
 * verificarse: sin el codigo de 6 digitos el login responde "tu cuenta aun no
 * ha sido verificada". `prueba_iniciada` entra igual que `confirmado` porque
 * un checkout con dias de prueba cierra como `no_payment_required`
 * (Stripe: complete + no_payment_required), no como pago: es el caso del boton
 * "Empezar Prueba" y el del ticket original.
 */
export const ESTADOS_CON_VERIFICACION: ReadonlyArray<EstadoPago> = ["confirmado", "prueba_iniciada"];

export type DecisionPostPago =
  | { navegar: true; destino: string }
  | { navegar: false };

/**
 * Pantalla del codigo. Sin correo recordado se navega igual: la pantalla lo
 * pide en un campo. Quedarse en /precios, en cambio, es un callejon sin salida
 * (el aviso verde no lleva a ninguna parte y el login rechaza la cuenta).
 */
export const rutaVerificacion = (correo: string | null): string => {
  const limpio = (correo || "").trim();
  if (!limpio) return "/verify-email";
  // encodeURIComponent preserva lo que rompe una query: "+" del alias y "@".
  return `/verify-email?email=${encodeURIComponent(limpio)}`;
};

/** Plan y ciclo elegidos, tal como viajan en la direccion. */
export interface IntencionCompra {
  planId: string;
  billingCycle: string;
  /** Correo de la compra, si viajo en la direccion. */
  correo?: string | null;
}

/**
 * Lo minimo de `URLSearchParams` que hace falta aqui. Sirve tanto para el
 * `URLSearchParams` del navegador como para el `ReadonlyURLSearchParams` que
 * devuelve `useSearchParams()` de Next.
 */
export interface ParametrosUrl {
  get(nombre: string): string | null;
}

/**
 * Pantalla del codigo ANTES de cobrar: ademas del correo lleva la intencion de
 * compra, para que al verificar se pueda volver a la pasarela sin obligar a la
 * persona a elegir el plan otra vez. Sin correo se pide en el campo.
 */
export const rutaVerificacionCompra = (
  correo: string | null,
  { planId, billingCycle }: IntencionCompra,
): string => {
  const params = new URLSearchParams({
    continuar: "checkout",
    plan: planId,
    ciclo: billingCycle,
  });

  const limpio = (correo || "").trim();
  if (limpio) params.set("email", limpio);

  return `/verify-email?${params.toString()}`;
};

/**
 * Vuelta a /precios con la compra a medias, despues de verificar la cuenta.
 * `null` si la verificacion no venia de una compra.
 *
 * El correo viaja tambien en la direccion (no solo en el almacenamiento): si el
 * navegador lo tiene bloqueado o la pestaña se limpio, sin esto la vuelta se
 * quedaba en nada y la persona acababa eligiendo el plan otra vez.
 */
export const rutaReanudarCompra = (
  params: ParametrosUrl,
): string | null => {
  const intencion = leerIntencionCompra(params);
  if (!intencion) return null;

  const destino = new URLSearchParams({
    continuar: "checkout",
    plan: intencion.planId,
    ciclo: intencion.billingCycle,
  });

  if (intencion.correo) destino.set("email", intencion.correo);

  return `/precios?${destino.toString()}`;
};

/**
 * Plan, ciclo y correo de la vuelta a /precios
 * (`?continuar=checkout&plan=&ciclo=&email=`), o `null` si la direccion no trae
 * una compra pendiente.
 */
export const leerIntencionCompra = (
  params: ParametrosUrl,
): IntencionCompra | null => {
  if (params.get("continuar") !== "checkout") return null;

  const planId = params.get("plan");
  if (planId !== "plus" && planId !== "pro") return null;

  const correo = (params.get("email") || "").trim();

  return {
    planId,
    billingCycle: params.get("ciclo") === "monthly" ? "monthly" : "annual",
    correo: correo || null,
  };
};

/**
 * `pendiente` (el banco aun no acredita), `fallido` y `no_verificable` (no se
 * pudo consultar) no navegan: no hay evidencia de que la cuenta exista, asi que
 * mandar a verificar inventaria un paso que puede no corresponder.
 *
 * `verificadoEnEstaPestana` es la pista de que la cuenta ya paso por el codigo
 * aqui mismo. Con ella NO se navega: al volver del cobro eso devolvia a la
 * pantalla de verificacion una y otra vez, en bucle, a quien ya la habia
 * completado. Sin la pista se navega igual, que es la red de seguridad para
 * quien llega a Stripe por otro camino.
 */
export const decidirPostPago = (
  estado: EstadoPago,
  correo: string | null,
  verificadoEnEstaPestana: string | null = null,
): DecisionPostPago => {
  if (!ESTADOS_CON_VERIFICACION.includes(estado)) return { navegar: false };

  const normalizar = (valor: string | null) => (valor || "").trim().toLowerCase();
  const yaVerificado =
    Boolean(verificadoEnEstaPestana) &&
    (!correo || normalizar(verificadoEnEstaPestana) === normalizar(correo));

  if (yaVerificado) return { navegar: false };

  return { navegar: true, destino: rutaVerificacion(correo) };
};
