import type { Metadata } from 'next'

// noindex a proposito: es una landing de trafico pagado, no de organico. Si se
// indexa compite con / y /precios por las mismas palabras con contenido casi
// igual. Quitar el bloque `robots` si algun dia se quiere posicionar.
export const metadata: Metadata = {
  title: 'Prueba easy order 14 dias gratis',
  description:
    'Activa tu prueba gratuita del plan Plus. Sin tarjeta y sin compromiso. Te ayudamos a dejar tu menu y tus mesas listas el mismo dia.',
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Prueba easy order 14 dias gratis',
    description:
      'Plan Plus completo por 14 dias. Sin tarjeta. Te acompañamos a cargar tu menu para que cobres el mismo dia.',
    url: 'https://easyorder.mx/landing/prueba-gratuita',
    siteName: 'easy order',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/landing/prueba-gratuita',
  },
}

export default function PruebaGratuitaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
