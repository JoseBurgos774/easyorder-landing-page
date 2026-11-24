import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Centro de Capacitación - easy order',
  description: 'Aprende a utilizar easy order con nuestros tutoriales organizados por rol: Administrador, Gerente, Personal/Mesero y Cocina/Chef. Capacitación completa con videos, roadmaps y recursos.',
  keywords: ['capacitación', 'tutoriales', 'easy order', 'POS', 'restaurantes', 'cursos', 'formación'],
  openGraph: {
    title: 'Centro de Capacitación - easy order',
    description: 'Domina todas las herramientas de easy order con nuestra capacitación completa',
    type: 'website',
    locale: 'es_MX',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function CapacitacionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

