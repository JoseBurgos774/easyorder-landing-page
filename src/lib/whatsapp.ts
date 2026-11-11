// Utilidad central de WhatsApp para EasyOrder.
//
// "Llave de JavaScript": arma el mensaje de WhatsApp prellenado leyendo los
// parametros UTM de la URL (fuente + intencion) y los embebe de forma implicita
// para que el webhook del CRM pueda atribuir el contacto sin depender del
// nombre del anuncio.
//
// Referencia: checklist "Trazabilidad Meta Ads -> CRM" (reunion 2026-07-07),
// bloque 03 (Burgos), items 13-15. Escenario A del documento.

import { getUTMData } from "@/hooks/useUTMTracking";
import { trackWhatsAppClick } from "@/lib/facebook-pixel";

// Numero unico de ventas. Centralizado aqui para no volver a hardcodearlo.
export const WHATSAPP_NUMBER = "526672729302";

// CONTRATO con el CRM (a cargo de Esteban, items 10-11 del checklist):
// el webhook parsea la linea "Ref EO: <fuente>/<intencion>[/<campana>]" del
// cuerpo del mensaje para inyectar Fuente e Intencion. Si se cambia este
// prefijo o el separador, hay que actualizar el parser del CRM.
const REF_PREFIX = "Ref EO:";

export interface WhatsAppMessageOptions {
  // Intencion por defecto del boton, usada solo si la URL no trae utm_content.
  intent: string;
  // Texto visible del mensaje prellenado.
  text: string;
}

// Deriva fuente e intencion vigentes (last-touch) desde los UTM guardados.
// - fuente: utm_source (ej. "meta"); "directo" si no hay campana.
// - intencion: utm_content si viene en la URL; si no, la intencion del boton.
// - campana: utm_campaign (opcional, ayuda a desambiguar en el CRM).
export function getSourceAndIntent(defaultIntent: string): {
  fuente: string;
  intencion: string;
  campana: string;
} {
  const utm = getUTMData();
  const fuente = (utm.utm_source || "directo").toString();
  const intencion = (utm.utm_content || defaultIntent).toString();
  const campana = utm.utm_campaign ? utm.utm_campaign.toString() : "";
  return { fuente, intencion, campana };
}

// Construye la URL wa.me con el mensaje prellenado + la ref implicita del CRM.
export function buildWhatsAppUrl({
  intent,
  text,
}: WhatsAppMessageOptions): string {
  const { fuente, intencion, campana } = getSourceAndIntent(intent);
  const ref = `${REF_PREFIX} ${fuente}/${intencion}${
    campana ? `/${campana}` : ""
  }`;
  const message = `${text}\n\n${ref}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Abre WhatsApp en pestana nueva y dispara el evento Contact del pixel
// (item 04 del checklist). No bloquea la apertura si el pixel falla.
export function openWhatsApp(
  options: WhatsAppMessageOptions & { source: string }
): void {
  const url = buildWhatsAppUrl(options);
  try {
    trackWhatsAppClick(options.source);
  } catch {
    // Silencioso: el tracking nunca debe impedir contactar por WhatsApp.
  }
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
