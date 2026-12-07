import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

/**
 * Mensajes por locale. El import es estatico a proposito: Turbopack no resuelve
 * imports dinamicos construidos con template strings en build de produccion.
 * Al agregar un locale nuevo hay que sumar su import aqui.
 */
const MENSAJES = {
  "es-MX": () => import("../../messages/es-MX.json").then((m) => m.default),
  en: () => import("../../messages/en.json").then((m) => m.default),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const cargar = MENSAJES[locale] ?? MENSAJES[routing.defaultLocale];

  return {
    locale,
    messages: await cargar(),
  };
});
