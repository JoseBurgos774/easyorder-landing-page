import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iniciar Sesión - easy order',
  description: 'Inicia sesión en tu cuenta de easy order. Accede con WhatsApp, Google o Facebook.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
