import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Cookies - EasyOrder',
  description: 'Política de cookies de EasyOrder. Conoce qué cookies utilizamos, para qué y cómo puedes gestionarlas.',
  openGraph: {
    title: 'Política de Cookies - EasyOrder',
    description: 'Conoce qué cookies utilizamos en EasyOrder, sus finalidades y cómo puedes gestionar tus preferencias.',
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

