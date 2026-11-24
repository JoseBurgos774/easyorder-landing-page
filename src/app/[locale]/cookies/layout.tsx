import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Cookies - easy order',
  description: 'Política de cookies de easy order. Conoce qué cookies utilizamos, para qué y cómo puedes gestionarlas.',
  openGraph: {
    title: 'Política de Cookies - easy order',
    description: 'Conoce qué cookies utilizamos en easy order, sus finalidades y cómo puedes gestionar tus preferencias.',
    type: 'website',
  },
}

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

