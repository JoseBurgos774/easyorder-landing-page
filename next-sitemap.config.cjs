/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://easyorder.mx",
  generateRobotsTxt: false, // Ya tenemos nuestro robots.txt personalizado
  generateIndexSitemap: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  // /landing/* son paginas de trafico pagado (noindex): fuera del sitemap para
  // que no compitan con / y /precios en organico.
  exclude: [
    "/admin/*",
    "/api/*",
    "/auth",
    "/auth/*",
    "/login",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
    "/_next/*",
    "/404",
    "/500",
    "/Legacy/*",
    "/landing/*",
    // /capacitacion redirige al home (página oculta): fuera del sitemap.
    "/capacitacion",
    // /proximamente redirige al home: sin esta exclusión la URL seguiría
    // publicada en el sitemap aunque el redirect la mande a /.
    "/proximamente",
  ],
  // hreflang en-US removido: no existe ruta /en; declararlo generaba
  // alternates rotos en cada URL del sitemap (penalizacion de hreflang).
  alternateRefs: [
    {
      href: "https://easyorder.mx",
      hreflang: "es-MX",
    },
    {
      href: "https://easyorder.mx",
      hreflang: "x-default",
    },
  ],
  transform: async (config, path) => {
    // Customiza prioridades para páginas específicas
    const customPriorities = {
      "/": 1.0,
      "/demo": 0.95,
      "/precios": 0.9,
      "/caracteristicas": 0.85,
      "/testimonios": 0.8,
      "/faq": 0.75,
      "/blog": 0.7,
      "/contacto": 0.7,
    };

    const customFrequencies = {
      "/": "daily",
      "/demo": "weekly",
      "/precios": "weekly",
      "/blog": "daily",
      "/faq": "monthly",
    };

    return {
      loc: path,
      changefreq: customFrequencies[path] || config.changefreq,
      priority: customPriorities[path] || config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
  additionalPaths: async (config) => {
    const result = [];

    // Añade rutas dinámicas si las tienes
    const plans = ["free", "plus", "pro", "enterprise"];

    for (const plan of plans) {
      result.push({
        loc: `/plan/${plan}`,
        changefreq: "monthly",
        priority: 0.85,
        lastmod: new Date().toISOString(),
      });
    }

    return result;
  },
};
