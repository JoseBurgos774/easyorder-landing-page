/**
 * El acceso vive en easyorder.mx.
 *
 * La sesión es una cookie de `.easyorder.mx`. Desde easyorder.app esa cookie es
 * de otro sitio: el core no la pone para ese origen y Safari la bloquea siempre.
 * Por eso /login y /auth de los dominios globales se abren en easyorder.mx.
 */
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

/** Origen donde se inicia sesión para un host global; null si ya es el suyo. */
export function origenDeAcceso(host: string): string | null {
  const h = host.toLowerCase().split(":")[0];
  if (h !== "easyorder.app" && !h.endsWith(".easyorder.app")) return null;
  return h === "stage.easyorder.app"
    ? "https://stage.easyorder.mx"
    : "https://easyorder.mx";
}

/** Solo las dos páginas de acceso: los callbacks de OAuth no se mueven. */
export function esPaginaDeAcceso(ruta: string): boolean {
  return ["/login", "/auth"].includes(ruta.replace(/\/+$/, ""));
}

/**
 * Dirección de /auth en easyorder.mx para la ventana de acceso, o null si se
 * puede entrar aquí. Lleva la campaña guardada: el almacenamiento del navegador
 * no pasa de un dominio a otro.
 */
export function urlDeAcceso(
  ubicacion: { hostname: string; pathname: string; search: string },
  utmGuardada: string | null,
): string | null {
  const origen = origenDeAcceso(ubicacion.hostname);
  if (!origen) return null;

  const idioma = /^\/es-MX(\/|$)/.test(ubicacion.pathname) ? "es-MX" : "en";
  const destino = new URL(`/${idioma}/auth`, origen);
  const actual = new URLSearchParams(ubicacion.search);
  let guardada: Record<string, unknown> = {};
  try {
    guardada = JSON.parse(utmGuardada || "{}") || {};
  } catch {
    // Dato ilegible: se sigue sin campaña.
  }
  for (const clave of UTM) {
    const valor = actual.get(clave) || guardada[clave];
    if (typeof valor === "string" && valor) destino.searchParams.set(clave, valor);
  }
  return destino.toString();
}
