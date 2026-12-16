import type { Metadata } from 'next'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'

export const metadata: Metadata = {
  title: 'Estado del Sistema - easy order',
  description:
    'Monitoreo en tiempo real de los servicios de easy order: API, paneles, base de datos y más. Consulta disponibilidad y rendimiento actualizado.',
  openGraph: {
    title: 'Estado del Sistema - easy order',
    description:
      'Consulta el estado actual de los servicios de easy order y la disponibilidad de nuestros sistemas.',
    url: 'https://easyorder.mx/status',
    siteName: 'easy order',
    type: 'website',
  },
  alternates: {
    canonical: 'https://easyorder.mx/status',
  },
}

export default function StatusLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="bg-gradient-soft min-h-screen">{children}</main>
      <Footer />
    </>
  )
}
