"use client";

import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Selector de idioma.
 *
 * El cambio ocurre DENTRO del mismo dominio: el idioma va en el prefijo de la
 * URL, no en el host. Los dos idiomas existen en los dos dominios; el dominio
 * solo decide con cual se entra.
 *
 *   easyorder.mx/precios      espanol (sin prefijo, es el default)
 *   easyorder.mx/en/pricing   ingles
 *   easyorder.app/en/pricing  ingles (default en el dominio global)
 *   easyorder.app/precios     espanol
 *
 * `router.replace` con `locale` traduce el pathname y ajusta el prefijo sin
 * recargar ni salir del dominio.
 */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const localeActivo = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const destino = routing.locales.find((l) => l !== localeActivo);
  if (!destino) return null;

  const etiqueta = destino === "en" ? "English" : "Español";

  return (
    <button
      type="button"
      onClick={() =>
        // El cast cubre las rutas dinamicas (/docs/[...slug]), que el tipo de
        // usePathname no contempla aunque en runtime se resuelven igual.
        router.replace(pathname as Parameters<typeof router.replace>[0], {
          locale: destino,
        })
      }
      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-medium text-neutral-800 hover:text-primary-orange transition-colors ${className}`}
      aria-label={`Cambiar a ${etiqueta}`}
    >
      <Globe size={16} />
      <span>{etiqueta}</span>
    </button>
  );
}
