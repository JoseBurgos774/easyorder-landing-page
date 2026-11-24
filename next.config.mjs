import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  env: {
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID || "G-K7QHW7RJ6S",
  },
  // 2026-11-02: se retira `output: "standalone"`. Amplify arma su propia pieza de
  // cómputo para SSR y espera el build estándar de Next; con standalone el proceso
  // que corría no recibía las variables de entorno de Amplify (CORE_SERVICE_URL,
  // STRIPE_SERVICE_URL e INTERNAL_MICROSERVICES_SECRET llegaban vacías y la landing
  // mostraba "precio no disponible"). Se conserva la línea, comentada, por si hay
  // que volver atrás.
  // Output standalone para deployment optimizado
  // output: "standalone",
  // Configuración para MDX
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // /capacitacion queda oculto (accesos comentados en Navbar/Footer): el acceso
  // directo por URL redirige al centro de ayuda. El archivo se mantiene intacto.
  //
  // /proximamente queda retirada: el roadmap de funcionalidades vive ahora en
  // /funciones. El redirect es permanente (308) para consolidar el SEO en la
  // pagina vigente. El archivo se mantiene intacto, igual que /capacitacion.
  //
  // Los destinos se declaran con el pathname interno (sin prefijo de locale):
  // el middleware de next-intl resuelve el pathname publico de cada mercado,
  // de modo que en .mx redirige a /centro-de-ayuda y en .app a /help-center.
  async redirects() {
    return [
      {
        source: "/capacitacion",
        destination: "/centro-de-ayuda",
        permanent: false,
      },
      {
        source: "/proximamente",
        destination: "/funciones",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  // Plugins se configuran en runtime en el componente MDXRemote
  options: {},
});

export default withNextIntl(withMDX(nextConfig));
