import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * Dominio -> mercado.
 *
 * El locale se decide por el host de la request, no por la URL. Asi un mismo
 * build sirve los dos mercados: .mx en espanol y .app en ingles.
 *
 * Los hosts de desarrollo y preview (localhost, 127.0.0.1, *.vercel.app,
 * *.amplifyapp.com y cualquier host que no sea easyorder.*) caen en el locale
 * por defecto para no alterar el flujo local ni las vistas previas.
 */
const DOMINIO_MERCADO_EN = [
  "easyorder.app",
  // Stage del mercado global. Sin esta entrada stage.easyorder.app servia
  // espanol, y el selector de idioma no tenia a donde mandar el ingles.
  "stage.easyorder.app",
  "www.easyorder.app",
  "app.easyorder.app",
  "admin.easyorder.app",
  "menu.easyorder.app",
  "cocina.easyorder.app",
  "mesero.easyorder.app",
];

function resolverLocalePorHost(hostname: string): string | null {
  const host = hostname.toLowerCase().split(":")[0];

  if (DOMINIO_MERCADO_EN.includes(host)) {
    return "en";
  }

  // Mercado por defecto (Mexico y desarrollo local).
  if (host === "easyorder.mx" || host === "www.easyorder.mx") {
    return "es-MX";
  }

  return null;
}

export default function proxy(request: NextRequest) {
  const locale = resolverLocalePorHost(request.headers.get("host") ?? "");

  if (!locale) {
    return handleI18nRouting(request);
  }

  // next-intl resuelve el locale desde esta cookie cuando `localePrefix` es
  // "never" y no hay segmento en la URL.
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
