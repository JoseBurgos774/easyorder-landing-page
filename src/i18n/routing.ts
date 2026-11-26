import { defineRouting } from "next-intl/routing";

/**
 * Configuracion de idiomas de la landing.
 *
 * El DOMINIO define con que idioma arranca el visitante, pero NO encierra el
 * sitio en ese idioma: los dos idiomas viven en los dos dominios y se cambia
 * con el prefijo de la URL, sin salir del dominio.
 *
 *   easyorder.mx          -> es-MX (por defecto)   |  easyorder.mx/en/pricing
 *   easyorder.app/en/...  -> en    (por defecto)   |  easyorder.app/precios
 *
 * `localePrefix: "always"` marca SIEMPRE el idioma en la URL. Es la unica
 * forma de que los dos idiomas convivan en el mismo dominio sin ambiguedad:
 * con "as-needed" el idioma por defecto (es-MX) se normaliza a la forma sin
 * prefijo, y en el dominio global eso hacia que elegir espanol devolviera al
 * ingles en bucle.
 *
 * Coste: las URLs de easyorder.mx pasan a /es-MX/precios. El proxy redirige
 * las rutas viejas sin prefijo (/precios) a su forma con idioma, asi que los
 * enlaces ya indexados siguen llegando a la pagina correcta.
 *
 * Los pathnames traducen la ruta publica, no el archivo: el mismo componente
 * sirve /precios en espanol y /pricing en ingles, en cualquiera de los dos
 * dominios.
 */
export const routing = defineRouting({
  locales: ["es-MX", "en"],
  defaultLocale: "es-MX",
  localePrefix: "always",
  pathnames: {
    "/": "/",

    // Producto
    "/precios": {
      "es-MX": "/precios",
      en: "/pricing",
    },
    "/funciones": {
      "es-MX": "/funciones",
      en: "/features",
    },
    "/descarga": {
      "es-MX": "/descarga",
      en: "/download",
    },

    // Soporte y contenido
    "/centro-de-ayuda": {
      "es-MX": "/centro-de-ayuda",
      en: "/help-center",
    },
    "/docs": {
      "es-MX": "/docs",
      en: "/docs",
    },
    "/docs/[...slug]": {
      "es-MX": "/docs/[...slug]",
      en: "/docs/[...slug]",
    },
    "/soporte/eliminacion-cuenta": {
      "es-MX": "/soporte/eliminacion-cuenta",
      en: "/support/account-deletion",
    },
    "/status": {
      "es-MX": "/status",
      en: "/status",
    },

    // Legal
    "/politica-privacidad": {
      "es-MX": "/politica-privacidad",
      en: "/privacy-policy",
    },
    "/terminos-condiciones": {
      "es-MX": "/terminos-condiciones",
      en: "/terms-and-conditions",
    },
    "/cookies": {
      "es-MX": "/cookies",
      en: "/cookies",
    },

    // Cuenta y conversion
    "/auth": {
      "es-MX": "/auth",
      en: "/auth",
    },
    "/login": {
      "es-MX": "/login",
      en: "/login",
    },
    "/forgot-password": {
      "es-MX": "/forgot-password",
      en: "/forgot-password",
    },
    "/reset-password": {
      "es-MX": "/reset-password",
      en: "/reset-password",
    },
    "/recuperar-contrasena": {
      "es-MX": "/recuperar-contrasena",
      en: "/recover-password",
    },
    "/verify-email": {
      "es-MX": "/verify-email",
      en: "/verify-email",
    },
    "/resend": {
      "es-MX": "/resend",
      en: "/resend",
    },

    // Callbacks de OAuth: sin traduccion de ruta, son URLs registradas en los
    // proveedores y no deben cambiar por idioma.
    "/auth/google/callback": {
      "es-MX": "/auth/google/callback",
      en: "/auth/google/callback",
    },
    "/auth/facebook/callback": {
      "es-MX": "/auth/facebook/callback",
      en: "/auth/facebook/callback",
    },
    "/auth/wa": {
      "es-MX": "/auth/wa",
      en: "/auth/wa",
    },

    // Demos y trafico pagado (noindex, fuera del sitemap)
    "/demo-pedido": {
      "es-MX": "/demo-pedido",
      en: "/demo-order",
    },
    "/landing/demo-presencial": {
      "es-MX": "/landing/demo-presencial",
      en: "/landing/in-person-demo",
    },
    "/landing/prueba-gratuita": {
      "es-MX": "/landing/prueba-gratuita",
      en: "/landing/free-trial",
    },
    "/capacitacion": {
      "es-MX": "/capacitacion",
      en: "/training",
    },
    "/proximamente": {
      "es-MX": "/proximamente",
      en: "/coming-soon",
    },
    "/deprecated": {
      "es-MX": "/deprecated",
      en: "/deprecated",
    },
  },
});

export type Locale = (typeof routing.locales)[number];
