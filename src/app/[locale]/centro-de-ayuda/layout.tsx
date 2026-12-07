import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Centro de Ayuda - easy order',
  description:
    'Centro de Ayuda de easy order: preguntas frecuentes, guías, videos y soporte para configurar pedidos por QR, cajas, cocina, reportes, permisos y más.',
  keywords: [
    'centro de ayuda easyorder',
    'soporte easyorder',
    'preguntas frecuentes easyorder',
    'ayuda pos restaurante',
    'manual easyorder',
    'faq easyorder',
  ],
  openGraph: {
    title: 'Centro de Ayuda - easy order',
    description:
      'Encuentra respuestas rápidas y guías paso a paso sobre easy order: configuración, pedidos, cajas, cocina, reportes, permisos y seguridad.',
    url: 'https://easyorder.mx/centro-de-ayuda',
    siteName: 'easy order',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/centro-de-ayuda',
  },
}

export default function CentroAyudaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

