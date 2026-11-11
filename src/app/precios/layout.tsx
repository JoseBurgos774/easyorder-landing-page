import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Planes y Precios - easy order',
  description:
    'Planes de easy order para restaurantes: Free, Plus, Pro y Enterprise. Compara funciones, precios y elige el plan perfecto para tu negocio. Desde $0 hasta soluciones empresariales.',
  keywords: [
    'planes easyorder',
    'precios pos restaurante',
    'sistema restaurante precio',
    'plan restaurante',
    'software restaurante costo',
    'pos gratis',
    'pos restaurante mexico precio',
  ],
  openGraph: {
    title: 'Planes y Precios - easy order',
    description:
      'Desde $0 hasta soluciones empresariales. Compara nuestros planes Free, Plus, Pro y Enterprise. 14 días de prueba gratis.',
    url: 'https://easyorder.mx/precios',
    siteName: 'easy order',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/precios',
  },
}

export default function PlanesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

