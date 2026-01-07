import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'easy order - Cierra tu Restaurante en 10 Minutos | Trial Gratis 14 Días',
  description: 'Sistema POS que te devuelve el control. Pedidos, operación, cierre del día y reporte en un solo lugar. Prueba gratis 14 días, sin tarjeta de crédito.',
  keywords: [
    'cierre de caja restaurante',
    'sistema pos restaurante mexico',
    'control restaurante',
    'software restaurante',
    'cierre del dia restaurante',
    'corte de caja',
    'punto de venta restaurante',
    'pos restaurante mexico',
    'gestion restaurante',
    'reporte ventas restaurante',
  ],
  openGraph: {
    title: 'easy order - Cierra tu Restaurante en 10 Minutos',
    description: 'Sistema POS que te devuelve el control. Pedidos, operación y cierre del día en un solo lugar. Setup en 24h.',
    url: 'https://easyorder.mx/landing2',
    siteName: 'easy order',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'easy order - Sistema POS para Restaurantes',
      },
    ],
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'easy order - Cierra tu Restaurante en 10 Minutos',
    description: 'Sistema POS que te devuelve el control. Prueba gratis 14 días.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://easyorder.mx/landing2',
  },
}

export default function Landing2Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

