import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "@/i18n/routing";
import { esPaginaDeAcceso, origenDeAcceso } from "@/lib/auth/dominio-acceso";

const handleI18nRouting = createMiddleware(routing);

/**
 * Idioma de entrada por dominio.
 *
 * El dominio decide CON QUE idioma llega el visitante, no en cual se queda: los
 * dos idiomas viven en los dos dominios y se cambia con el prefijo de la URL.
 *
 *   easyorder.mx   -> es-MX (Mexico)   |  easyorder.mx/en/pricing
 *   easyorder.app  -> en    (global)   |  easyorder.app/es-MX/precios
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

/** Devuelve el locale del prefijo de la URL, si lo trae. */
function localeEnUrl(pathname: string): string | null {
  for (const locale of routing.locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return null;
}

/** Quita el prefijo de locale de la URL. */
function sinPrefijo(pathname: string, locale: string): string {
  const resto = pathname.slice(locale.length + 1);
  return resto === "" ? "/" : resto;
}

export default function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  const { pathname, search } = request.nextUrl;

  const esGlobal = DOMINIOS_GLOBAL.includes(host);
  const esMexico = DOMINIOS_MEXICO.includes(host);
  const localeDeEntrada = esGlobal ? "en" : esMexico ? "es-MX" : null;

  // Host desconocido (localhost, previews): next-intl resuelve solo.
  if (!localeDeEntrada) {
    return handleI18nRouting(request);
  }

  const locale = localeEnUrl(pathname);

  // El acceso se abre en easyorder.mx, que es donde la sesión se puede guardar.
  const origenAcceso = origenDeAcceso(host);
  const rutaSinIdioma = locale ? sinPrefijo(pathname, locale) : pathname;
  if (origenAcceso && esPaginaDeAcceso(rutaSinIdioma)) {
    const elegido = request.cookies.get("NEXT_LOCALE")?.value;
    const idioma =
      locale ??
      routing.locales.find((l) => l === elegido) ??
      localeDeEntrada;
    return NextResponse.redirect(
      new URL(`/${idioma}${rutaSinIdioma}${search}`, origenAcceso),
    );
  }

  // URL sin idioma: se redirige a la forma con prefijo del idioma de entrada.
  // Esto cubre tanto las rutas viejas (/precios) como la raiz (/).
  if (!locale) {
    const destino = request.nextUrl.clone();
    const ruta = traducirRuta(pathname, localeDeEntrada);
    destino.pathname = `/${localeDeEntrada}${ruta === "/" ? "" : ruta}`;
    destino.search = search;
    return NextResponse.redirect(destino);
  }

  // URL con idioma: se deja pasar. Aqui NO se fuerza nada, porque es
  // precisamente lo que permite cambiar de idioma sin salir del dominio.
  request.cookies.set("NEXT_LOCALE", locale);

  const response = handleI18nRouting(request);
  response.cookies.set("NEXT_LOCALE", locale, {
    path: "/",
    sameSite: "lax",
  });

  return response;
}

export const config = {
  // Excluye assets, api, _next y cualquier archivo con extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
