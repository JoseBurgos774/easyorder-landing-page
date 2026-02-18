import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Funciones - EasyOrder | Todo lo que necesitas para tu restaurante',
  description:
    'Descubre todas las funciones de EasyOrder: POS, gestión de mesas, inventario, reportes, WhatsApp Bot, integraciones y más. Sistema completo para restaurantes.',
  keywords: [
    'funciones pos restaurante',
    'sistema restaurante funciones',
    'pos mesas',
    'inventario restaurante',
    'reportes restaurante',
    'whatsapp pedidos restaurante',
    'kds cocina',
    'corte de caja',
  ],
  openGraph: {
    title: 'Funciones de EasyOrder - Sistema Completo para Restaurantes',
    description:
      'POS, mesas, inventario, reportes, WhatsApp Bot y más. Todo lo que tu restaurante necesita en un solo sistema.',
    url: 'https://easyorder.mx/funciones',
    siteName: 'EasyOrder',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/funciones',
  },
}

export default function FuncionesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
