import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Demo Interactiva - Prueba EasyOrder Gratis | EasyOrder',
  description: 'Experimenta EasyOrder sin compromiso. Prueba nuestro sistema desde la perspectiva del cliente con menú digital QR o como administrador con dashboard multi-sucursal.',
  keywords: ['demo', 'EasyOrder', 'POS demo', 'menú digital demo', 'sistema restaurantes', 'prueba gratis'],
  openGraph: {
    title: 'Demo Interactiva - Prueba EasyOrder Gratis',
    description: 'Experimenta el sistema POS más moderno de México. Demo interactiva sin registro.',
    type: 'website',
    locale: 'es_MX',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

