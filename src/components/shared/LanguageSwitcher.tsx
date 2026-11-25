"use client";

import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Selector de mercado.
 *
 * El idioma va atado al DOMINIO, no a un prefijo de URL:
 *
 *   easyorder.mx   -> es-MX  (rutas en espanol: /precios)
 *   easyorder.app  -> en     (rutas en ingles:   /pricing)
 *
 * Con `localePrefix: "never"` no existe un segmento /es ni /en, asi que
 * `router.replace(pathname, { locale })` NO cambiaba de idioma: next-intl solo
 * reescribe el prefijo, que aqui no hay. Cambiar de mercado exige navegar al
 * otro dominio.
 *
 * El mapa de rutas se resuelve aqui de forma explicita (no con `getPathname` de
 * next-intl) porque esa funcion necesita el contexto de navegacion de Next y no
 * se puede ejercitar fuera del render; con el mapa a la vista, el destino es
 * verificable leyendo el codigo.
 */

const DOMINIO_POR_LOCALE: Record<string, string> = {
  "es-MX": "https://easyorder.mx",
  en: "https://easyorder.app",
};

/**
 * Resuelve el dominio destino respetando el entorno.
 *
 * El mismo build corre en produccion y en stage, asi que el salto no puede
 * apuntar siempre a produccion: desde stage.easyorder.mx el boton debe llevar a
 * stage.easyorder.app, no a easyorder.app. Se conserva el prefijo de entorno
 * (todo lo que va antes de "easyorder.") y se cambia solo el TLD.
 *
 * En local (localhost) el salto entre mercados no aplica: se devuelve el dominio
 * de produccion del mercado destino para no romper la vista previa.
 */
function dominioEnMercado(destino: string, hostActual: string): string {
  const base = DOMINIO_POR_LOCALE[destino] ?? DOMINIO_POR_LOCALE[routing.defaultLocale];
  const host = hostActual.toLowerCase().split(":")[0];

  // Host de produccion o preview de plataforma: no hay entorno que preservar.
  if (!host.endsWith("easyorder.mx") && !host.endsWith("easyorder.app")) {
    return base;
  }

  // Prefijo de entorno: "" en produccion, "stage." en stage, "dev." en dev...
  // `www.` NO se propaga: www.easyorder.app esta parkeado en un registrador y no
  // sirve el sitio, asi que el salto va al apex.
  const prefijo = host.startsWith("www.") ? "" : host.slice(0, host.indexOf("easyorder."));
  const tld = destino === "en" ? "easyorder.app" : "easyorder.mx";

  return `https://${prefijo}${tld}`;
}

/**
 * Traduce el pathname interno al publico del mercado destino.
 * Si la ruta no esta en el mapa (dinamicas como /docs/[...slug]), va a la home.
 */
function rutaEnMercado(pathname: string, destino: string): string {
  const mapa = routing.pathnames as Record<
    string,
    string | Record<string, string>
  >;

  const entrada = mapa[pathname];
  if (!entrada) return "/";
  if (typeof entrada === "string") return entrada;

  return entrada[destino] ?? "/";
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const localeActivo = useLocale();
  const pathname = usePathname();

  const destino = routing.locales.find((l) => l !== localeActivo);
  if (!destino) return null;

  const etiqueta = destino === "en" ? "English" : "Español";

  const cambiarMercado = () => {
    const ruta = rutaEnMercado(pathname, destino);
    const dominioDestino = dominioEnMercado(destino, window.location.hostname);
    // Navegacion completa (no router.push): el destino es otro origen, y ademas
    // asi se refresca la cookie NEXT_LOCALE que resuelve el proxy.
    window.location.href = `${dominioDestino}${ruta}`;
  };

  return (
    <button
      type="button"
      onClick={cambiarMercado}
      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-medium text-neutral-800 hover:text-primary-orange transition-colors ${className}`}
      aria-label={`Cambiar a ${etiqueta}`}
    >
      <Globe size={16} />
      <span>{etiqueta}</span>
    </button>
  );
}
