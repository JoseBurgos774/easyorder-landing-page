import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Próximamente | Nuevas Funcionalidades - easy order',
  description:
    'Descubre las próximas innovaciones de easy order: GeoInsights con inteligencia geográfica, IA Predictiva de Inventario, Voice Commerce y más funcionalidades revolucionarias para tu restaurante.',
  keywords: [
    'geoinsights',
    'inteligencia artificial restaurantes',
    'mapas restaurantes',
    'análisis predictivo',
    'pos inteligente',
    'voice commerce',
    'sistema punto de venta',
  ],
  openGraph: {
    title: 'Próximamente | Nuevas Funcionalidades - easy order',
    description:
      'Descubre las próximas innovaciones de easy order: GeoInsights, IA Predictiva, Voice Commerce y más',
    type: 'website',
    locale: 'es_MX',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Próximamente | Nuevas Funcionalidades - easy order',
    description:
      'Descubre las próximas innovaciones de easy order: GeoInsights, IA Predictiva, Voice Commerce y más',
  },
}

export default function ProximamenteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

