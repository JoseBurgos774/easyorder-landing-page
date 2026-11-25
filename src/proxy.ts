import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * Idioma de entrada por dominio.
 *
 * El dominio decide CON QUE idioma llega el visitante, no en cual se queda: los
 * dos idiomas viven en los dos dominios y se cambia con el prefijo de la URL.
 *
 *   easyorder.mx   -> es-MX (Mexico)   |  easyorder.mx/en/pricing
 *   easyorder.app  -> en    (global)   |  easyorder.app/precios
 *
 * Stage replica el esquema con el prefijo `stage.`.
 */
const DOMINIOS_GLOBAL = [
  "easyorder.app",
  "stage.easyorder.app",
  "www.easyorder.app",
  "app.easyorder.app",
  "admin.easyorder.app",
  "menu.easyorder.app",
  "cocina.easyorder.app",
  "mesero.easyorder.app",
];

const DOMINIOS_MEXICO = ["easyorder.mx", "www.easyorder.mx", "stage.easyorder.mx"];

type MapaPathnames = Record<string, string | Record<string, string>>;

/**
 * Mapa inverso: pathname publico (en cualquier idioma) -> pathname interno.
 * El interno es la clave del mapa en routing.ts (ej. "/precios").
 */
const INTERNO_POR_PUBLICO: Record<string, string> = (() => {
  const mapa = routing.pathnames as MapaPathnames;
  const inverso: Record<string, string> = {};

  for (const [interno, valor] of Object.entries(mapa)) {
    if (typeof valor === "string") {
      inverso[valor] = interno;
      continue;
    }
    for (const publico of Object.values(valor)) {
      inverso[publico] = interno;
    }
  }

  return inverso;
})();

/**
 * Traduce la ruta recibida al pathname publico del idioma pedido.
 * Acepta tanto la forma en espanol (/precios) como la inglesa (/pricing).
 */
function traducirRuta(pathname: string, locale: string): string {
  const interno = INTERNO_POR_PUBLICO[pathname] ?? pathname;
  const entrada = (routing.pathnames as MapaPathnames)[interno];

  if (typeof entrada === "string") return entrada;
  if (entrada && typeof entrada === "object") {
    const valor = entrada[locale];
    if (valor) return valor;
  }
  return pathname;
}

/**
 * Quita el prefijo de locale de la URL, si lo trae.
 *
 * `as-needed` solo agrega prefijo al idioma NO default, asi que la forma
 * explicita del espanol es `/es` (no `/es-MX`). Se aceptan las dos por si una
 * URL vieja trae el codigo completo.
 */
function separarPrefijo(pathname: string): { locale: string | null; resto: string } {
  // Se acepta "/es" como alias corto de "/es-MX": el codigo del locale es
  // es-MX y es el que emite next-intl, pero /es es la forma natural en una URL.
  const alias: Record<string, string> = { es: "es-MX", "es-MX": "es-MX", en: "en" };

  for (const [corto, locale] of Object.entries(alias)) {
    if (pathname === `/${corto}`) return { locale, resto: "/" };
    if (pathname.startsWith(`/${corto}/`)) {
      return { locale, resto: pathname.slice(corto.length + 1) };
    }
  }
  return { locale: null, resto: pathname };
}

export default function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  const { pathname, search } = request.nextUrl;
  const { locale: localeEnUrl, resto } = separarPrefijo(pathname);

  const esGlobal = DOMINIOS_GLOBAL.includes(host);
  const esMexico = DOMINIOS_MEXICO.includes(host);

  // En el dominio global el idioma de entrada es ingles. `as-needed` deja el
  // default global (es-MX) sin prefijo, asi que aqui hay que llevar la URL a
  // /en para que no arranque en espanol.
  if (esGlobal && !localeEnUrl) {
    const destino = request.nextUrl.clone();
    destino.pathname = `/en${traducirRuta(resto, "en")}`;
    destino.search = search;
    return NextResponse.redirect(destino);
  }

  // El codigo del locale es "es-MX" y es lo que emite next-intl en la URL.
  // Si alguien escribe /es/... (forma corta) se normaliza a /es-MX/... para que
  // la URL canonica coincida con el locale real.
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const destino = request.nextUrl.clone();
    destino.pathname = `/es-MX${resto === "/" ? "" : resto}`;
    destino.search = search;
    return NextResponse.redirect(destino);
  }

  // En el dominio de Mexico el idioma de entrada es es-MX (sin prefijo). Si el
  // visitante pidio /en explicitamente, se respeta: es un cambio de idioma
  // valido dentro del mismo dominio.
  const localeDeEntrada = esGlobal ? "en" : esMexico ? "es-MX" : null;

  if (localeDeEntrada) {
    request.cookies.set("NEXT_LOCALE", localeEnUrl ?? localeDeEntrada);
  }

  const response = handleI18nRouting(request);

  if (localeDeEntrada) {
    response.cookies.set("NEXT_LOCALE", localeEnUrl ?? localeDeEntrada, {
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  // Excluye assets, api, _next y cualquier archivo con extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
