"use client";

import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Selector de mercado.
 *
 * En este proyecto el idioma va atado al dominio (easyorder.mx = es-MX,
 * easyorder.app = en), asi que "cambiar de idioma" significa cambiar de sitio.
 * No se traduce la ruta actual a mano: `usePathname` de next-intl devuelve el
 * pathname interno (ej. "/precios") y `router.replace` lo resuelve al pathname
 * publico del locale destino (ej. "/pricing").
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
        // El cast es por las rutas dinamicas (/docs/[...slug]), que el tipo de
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
