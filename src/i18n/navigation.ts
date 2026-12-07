import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Navegacion consciente del idioma. Los componentes deben usar estos `Link`,
 * `redirect`, `usePathname` y `useRouter` en lugar de los de `next/link` y
 * `next/navigation`, para que las rutas se resuelvan al pathname del mercado
 * activo (/precios en .mx, /pricing en .app).
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
