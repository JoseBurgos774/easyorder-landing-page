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
  const dominioDestino =
    DOMINIO_POR_LOCALE[destino] ?? DOMINIO_POR_LOCALE[routing.defaultLocale];

  const cambiarMercado = () => {
    const ruta = rutaEnMercado(pathname, destino);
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
