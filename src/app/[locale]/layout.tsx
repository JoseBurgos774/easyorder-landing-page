// import ElevenLabsAgent from '@/components/chat/ElevenLabsAgent'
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
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import '../globals.css'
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

/**
 * Host publico de la request. Los dos idiomas viven en los dos dominios, asi
 * que la metadata (canonical, hreflang, og:url) se emite con el dominio por el
 * que entro el visitante, no con uno fijo por idioma.
 */
async function hostPublico(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'easyorder.mx';
  const proto = h.get('x-forwarded-proto') ?? 'https';
  return `${proto}://${host}`;
}

/** Prefijo de URL del locale: es-MX es el default y va sin prefijo. */
function prefijo(locale: string): string {
  return locale === routing.defaultLocale ? '' : `/${locale}`;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const base = await hostPublico();

  return {
    metadataBase: new URL(base),
    title: {
      default: t('titleDefault'),
      template: t('titleTemplate'),
    },
    description: t('description'),
    applicationName: t('applicationName'),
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
    authors: [{ name: 'easy order', url: base }],
    creator: 'easy order',
    publisher: 'easy order',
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
      title: t('ogTitle'),
      description: t('ogDescription'),
      url: base,
      siteName: 'easy order',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: t('ogAlt'),
          type: 'image/png',
        },
      ],
      locale: locale === 'en' ? 'en_US' : 'es_MX',
      type: 'website',
      countryName: locale === 'en' ? undefined : 'México',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('twitterDescription'),
      images: ['/og-image.png'],
      creator: '@easyordermx',
      site: '@easyordermx',
    },
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    // Verificacion de Google Search Console. Los tokens son publicos por diseno
    // (asi los entrega Search Console en la meta tag), por lo que se hardcodean
    // con fallback a variable de entorno si se rotaran. Se emiten todos: Google
    // acepta varias meta tags y cada una mantiene su propiedad verificada.
    verification: {
      google: [
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
          'DTDBVP7-4xVt-4HWSk3CIysQZvViRLCg16x6BIdetPE',
        'ja1gGj8ZMgo5bP75AJNpo9hjAjb1cT0xsXxIOCAy4U4',
      ],
    },
    // Ambos idiomas en el MISMO dominio: el cambio de idioma no saca al
    // visitante del sitio, solo agrega o quita el prefijo /en.
    alternates: {
      canonical: `${base}${prefijo(locale)}`,
      languages: {
        'es-MX': `${base}/`,
        en: `${base}/en`,
        'x-default': `${base}/en`,
      },
    },
    category: t('category'),
    classification: t('classification'),
    other: {},
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Habilita el render estatico de las paginas que usan traducciones.
  setRequestLocale(locale);

  const base = await hostPublico();

  return (
    <html lang={locale} className={poppins.variable}>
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
        <meta name="apple-mobile-web-app-title" content="easy order" />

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
              name: "easy order",
              description: "Sistema POS y gestión integral para restaurantes",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web, iOS, Android",
              url: base,
              logo: `${base}/og-image.png`,
              image: `${base}/og-image.png`,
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
                name: 'easy order',
                url: base,
                logo: {
                  '@type': 'ImageObject',
                  url: `${base}/og-image.png`,
                  width: 1200,
                  height: 630,
                },
              },
              screenshot: `${base}/og-image.png`,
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


        <NextIntlClientProvider>
          <AuthModalProvider>
            <main>{children}</main>

            {/* Floating Demo Button */}
            <FloatingDemoButton />

            {/* WhatsApp Contact Widget */}
            <WhatsAppWidget />
          </AuthModalProvider>
        </NextIntlClientProvider>
        
        {/* ElevenLabs ConvAI Agent */}
        {/* <ElevenLabsAgent /> */}
      </body>
    </html>
  );
}
