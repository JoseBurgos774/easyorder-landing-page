import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Solicita tu Demo Gratis - EasyOrder Sistema POS',
  description: 'Solicita una demo gratuita de EasyOrder. Sistema POS con menú QR, pedidos automáticos, gestión de inventario y analytics. Setup en 24h, sin compromiso.',
  keywords: [
    'demo EasyOrder',
    'demo POS restaurante',
    'demo sistema restaurante',
    'prueba gratis POS',
    'demo menú digital',
    'demo software restaurante',
  ],
  openGraph: {
    title: 'Solicita tu Demo Gratis - EasyOrder',
    description: 'Descubre cómo EasyOrder puede transformar tu restaurante. Demo personalizada sin compromiso.',
    type: 'website',
    locale: 'es_MX',
    url: 'https://easyorder.mx/demoform',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solicita tu Demo Gratis - EasyOrder',
    description: 'Sistema POS moderno para restaurantes. Solicita tu demo gratuita.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://easyorder.mx/demoform',
  },
}

export default function DemoFormLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

