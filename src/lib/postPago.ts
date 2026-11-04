/**
 * Que hacer cuando alguien vuelve a la landing despues de la pasarela de pago.
 *
 * POR QUE EL CORREO SE GUARDA AL SALIR Y NO AL VOLVER (EASY-2830)
 * Al volver de Stripe el correo ya no esta en ningun sitio: se escribio en la
 * landing, viajo a la pasarela y murio con la navegacion (era estado de React).
 * La route `/api/pago/estado` no lo devuelve a proposito — entrega solo el
 * estado de la sesion, ni correo ni importes. Por eso hay que capturarlo
 * cuando todavia se tiene: al crear el Checkout (`guardarCorreoCheckout` en
 * `iniciarCheckout`), no aqui. Este modulo solo DECIDE, con lo que encuentra.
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

/**
 * `pendiente` (el banco aun no acredita), `fallido` y `no_verificable` (no se
 * pudo consultar) no navegan: no hay evidencia de que la cuenta exista, asi que
 * mandar a verificar inventaria un paso que puede no corresponder.
 */
export const decidirPostPago = (
  estado: EstadoPago,
  correo: string | null,
): DecisionPostPago => {
  if (!ESTADOS_CON_VERIFICACION.includes(estado)) return { navegar: false };
  return { navegar: true, destino: rutaVerificacion(correo) };
};
