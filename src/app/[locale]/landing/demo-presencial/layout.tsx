import type { Metadata } from 'next'

// noindex a proposito: es una landing de trafico pagado, no de organico. Si se
// indexa compite con / y /precios por las mismas palabras con contenido casi
// igual. Quitar el bloque `robots` si algun dia se quiere posicionar.
export const metadata: Metadata = {
  title: 'Agenda tu demo presencial - easy order',
  description:
    'Te mostramos easy order en tu propio restaurante, sin costo y sin compromiso. Agenda tu demo presencial por WhatsApp.',
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Agenda tu demo presencial de easy order',
    description:
      'Vamos a tu restaurante, revisamos tu operacion y te mostramos el sistema con tu propio menu. Sin costo.',
    url: 'https://easyorder.mx/landing/demo-presencial',
    siteName: 'easy order',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/landing/demo-presencial',
  },
}

export default function DemoPresencialLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
