import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Centro de Ayuda - EasyOrder',
  description:
    'Centro de Ayuda de EasyOrder: preguntas frecuentes, guías, videos y soporte para configurar pedidos por QR, cajas, cocina, reportes, permisos y más.',
  keywords: [
    'centro de ayuda easyorder',
    'soporte easyorder',
    'preguntas frecuentes easyorder',
    'ayuda pos restaurante',
    'manual easyorder',
    'faq easyorder',
  ],
  openGraph: {
    title: 'Centro de Ayuda - EasyOrder',
    description:
      'Encuentra respuestas rápidas y guías paso a paso sobre EasyOrder: configuración, pedidos, cajas, cocina, reportes, permisos y seguridad.',
    url: 'https://easyorder.mx/centro-de-ayuda',
    siteName: 'EasyOrder',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/centro-de-ayuda',
  },
}

export default function CentroAyudaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

