import createMDX from "@next/mdx";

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
  async redirects() {
    return [
      {
        source: "/capacitacion",
        destination: "/centro-de-ayuda",
        permanent: false,
      },
      {
        // 2026-10-26: /deprecated renderizaba una lista de precios propia (la última
        // que quedaba fuera del catálogo de core). Se retira del aire con redirección:
        // el componente se conserva en el repo (no se borra), pero deja de ser una
        // segunda fuente de precios visible para cualquiera.
        source: "/deprecated",
        destination: "/precios",
        permanent: false,
      },
      {
        // 2026-11-18: /proximamente anunciaba funciones que no existen y era la
        // unica salida de siete enlaces del footer. Redireccion permanente a la
        // home. Next emite 308 para `permanent: true` (marcado permanente por
        // Google, equivalente a 301); desde next.config no se puede emitir 301.
        // Los componentes se conservan, igual que en /capacitacion y /deprecated.
        source: "/proximamente",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  // Plugins se configuran en runtime en el componente MDXRemote
  options: {},
});

export default withMDX(nextConfig);
