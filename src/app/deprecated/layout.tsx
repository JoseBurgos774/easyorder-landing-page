import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Easy order - Landing Anterior (Deprecated)',
  description: 'Esta página ha sido reemplazada. Visita easyorder.mx para la versión actual.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function DeprecatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
