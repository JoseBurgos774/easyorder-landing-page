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
  // Output standalone para deployment optimizado
  output: "standalone",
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
    ];
  },
};

const withMDX = createMDX({
  // Plugins se configuran en runtime en el componente MDXRemote
  options: {},
});

export default withMDX(nextConfig);
