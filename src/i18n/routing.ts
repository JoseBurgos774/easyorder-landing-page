import { defineRouting } from "next-intl/routing";

/**
 * Configuracion de mercados de la landing.
 *
 * El idioma NO se resuelve por prefijo en la URL ni por el Accept-Language del
 * navegador: se resuelve por el dominio con el que entra el visitante. Cada
 * mercado tiene su propio dominio para que el SEO no compita entre si.
 *
 *   easyorder.mx   -> es-MX
 *   easyorder.app  -> en
 *
 * Los pathnames traducen la ruta publica, no el archivo: el mismo componente
 * sirve /precios en .mx y /pricing en .app. Esto es lo que permite posicionar
 * en ingles sin duplicar paginas.
 */
export const routing = defineRouting({
  locales: ["es-MX", "en"],
  defaultLocale: "es-MX",
  localePrefix: "never",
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
