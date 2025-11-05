import GoogleAnalytics from "@/components/GoogleAnalytics";
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://easyorder.mx"),
  title: {
    default: "EasyOrder - Sistema POS #1 para Restaurantes en México",
    template: "%s | EasyOrder",
  },
  description:
    "Digitaliza tu restaurante con EasyOrder. Sistema POS con menú QR, pedidos WhatsApp, gestión de inventario y analytics. 0% comisiones. Demo gratis sin tarjeta.",
  keywords: [
    "pos restaurante",
    "sistema restaurante",
    "menu digital qr",
    "pedidos whatsapp",
    "gestion restaurante",
    "software restaurante",
  ],
  authors: [{ name: "EasyOrder", url: "https://easyorder.mx" }],
  creator: "EasyOrder",
  publisher: "EasyOrder",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "EasyOrder - Digitaliza tu Restaurante en Minutos",
    description:
      "Sistema POS moderno con IA para restaurantes. Menú QR, pedidos automáticos, gestión completa. Sin comisiones ocultas.",
    url: "https://easyorder.mx",
    siteName: "EasyOrder",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EasyOrder - Sistema POS para Restaurantes",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EasyOrder - Sistema POS para Restaurantes",
    description:
      "Digitaliza tu restaurante con EasyOrder. 0% comisiones, setup en 24h.",
    images: ["/og-image.png"],
    creator: "@easyordermx",
    site: "@easyordermx",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://easyorder.mx",
    languages: {
      "es-MX": "https://easyorder.mx",
      "en-US": "https://easyorder.mx/en",
    },
  },
  category: "technology",
  classification: "Business Software",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX" className={poppins.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "EasyOrder",
              description: "Sistema POS y gestión integral para restaurantes",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, iOS, Android",
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "MXN",
                lowPrice: 0,
                highPrice: 899,
                offerCount: 4,
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "500",
              },
            }),
          }}
        />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        suppressHydrationWarning
      >
        {/* Google Analytics con Suspense para evitar bloqueo de renderizado */}
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <main>{children}</main>
      </body>
    </html>
  );
}
