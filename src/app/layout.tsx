import ElevenLabsAgent from '@/components/chat/ElevenLabsAgent'
import { AuthModalProvider } from '@/contexts/AuthModalContext'
import FacebookPixel from '@/components/FacebookPixel'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import TikTokPixel from '@/components/TikTokPixel'
import PWAInstallBanner from '@/components/shared/PWAInstallBanner'
import PWARegister from '@/components/shared/PWARegister'
import RybbitInit from '@/components/RybbitInit'
import TimeOnPageTracker from '@/components/TimeOnPageTracker'
import UTMTracker from '@/components/UTMTracker'
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import FloatingDemoButton from '@/components/shared/FloatingDemoButton'
import SvgSprite from '@/components/shared/SvgSprite'
import WhatsAppWidget from '@/components/whatsapp/whatsappWidget'
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://easyorder.mx"),
  title: {
    default: "easy order | Cierra el día con control y tranquilidad",
    template: "%s | easy order",
  },
  description: 'Todo bajo control para que cierres tranquilo: pedidos, cocina, caja e inventario con reporte claro. Empieza ahora: crea tu cuenta.',
  applicationName: 'EasyOrder',
  keywords: [
    'pos restaurante',
    'sistema restaurante',
    'menu digital qr',
    'pedidos whatsapp',
    'gestion restaurante',
    'software restaurante',
    'pos mexico',
    'punto de venta restaurante',
    'menu qr restaurante',
    'sistema pedidos restaurante',
    'gestion mesas restaurante',
    'inventario restaurante'
  ],
  authors: [{ name: 'EasyOrder', url: 'https://easyorder.mx' }],
  creator: 'EasyOrder',
  publisher: 'EasyOrder',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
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
        alt: 'EasyOrder - Sistema POS para Restaurantes',
        type: 'image/png',
      },
    ],
    locale: 'es_MX',
    type: 'website',
    countryName: 'México',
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
  // Verificacion de Google Search Console. Se inyecta solo si existe el token:
  // configurar NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION en Amplify con el valor
  // content="..." que entrega Search Console (metodo "Etiqueta HTML").
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  }),
  alternates: {
    canonical: "https://easyorder.mx",
    languages: {
      "es-MX": "https://easyorder.mx",
    },
  },
  category: 'technology',
  classification: 'Business Software',
  other: {},
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX" className={poppins.variable}>
      <head>
        {/* Google Tag Manager - Added as high as possible in head */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PWB8GZ84');`,
          }}
        />
        {/* End Google Tag Manager */}

        <meta name="theme-color" content="#FFC107" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="EasyOrder" />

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
              url: 'https://easyorder.mx',
              logo: 'https://easyorder.mx/og-image.png',
              image: 'https://easyorder.mx/og-image.png',
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "MXN",
                lowPrice: 0,
                highPrice: 899,
                offerCount: 4,
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '500',
              },
              publisher: {
                '@type': 'Organization',
                name: 'EasyOrder',
                url: 'https://easyorder.mx',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://easyorder.mx/og-image.png',
                  width: 1200,
                  height: 630,
                },
              },
              screenshot: 'https://easyorder.mx/og-image.png',
              featureList: [
                'Menú Digital QR',
                'Pedidos WhatsApp Automáticos',
                'Gestión de Inventario',
                'Control de Mesas',
                'Analytics y Reportes',
                'Punto de Venta POS',
              ],
            }),
          }}
        />

        <Script
          src="https://api-rybbit.nexgen.systems/api/script.js"
          data-site-id="1"
          data-tracking-errors="true"
          strategy="afterInteractive"
        />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) - Immediately after body opening tag */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PWB8GZ84"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* SVG Sprite inline – define todos los íconos una sola vez sin HTTP requests */}
        <SvgSprite />

        {/* Captura de UTM. Va en el layout raiz a proposito: un anuncio puede
            apuntar a cualquier pagina (/precios, /descarga, /funciones), no solo
            a la home. Si solo corriera en "/" toda esa campana se perderia y el
            contacto entraria al CRM como "directo / general". */}
        <Suspense fallback={null}>
          <UTMTracker />
        </Suspense>

        {/* Google Analytics con Suspense para evitar bloqueo de renderizado */}
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>

        {/* Facebook Pixel */}
        <Suspense fallback={null}>
          <FacebookPixel />
        </Suspense>

        {/* TikTok Pixel */}
        <Suspense fallback={null}>
          <TikTokPixel />
        </Suspense>

        {/* Rybbit Analytics Initialization */}
        <RybbitInit />

        {/* Time on Page Tracker */}
        <TimeOnPageTracker />

        {/* PWA Service Worker Registration */}
        <PWARegister />

        {/* PWA Install Banner */} 
      {/*Comentado para que no aparezca */}
        {/* <PWAInstallBanner /> */}


        <AuthModalProvider>
          <main>{children}</main>
          
          {/* Floating Demo Button */}
          <FloatingDemoButton />

          {/* WhatsApp Contact Widget */}
          <WhatsAppWidget />
        </AuthModalProvider>
        
        {/* ElevenLabs ConvAI Agent */}
        <ElevenLabsAgent />
      </body>
    </html>
  );
}
