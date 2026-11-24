import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iniciar Sesión - easy order',
  // El canal de verificacion/acceso es SMS (el OTP viaja por SMS); WhatsApp
  // sigue siendo canal de marketing y contacto fuera de la autenticacion.
  description: 'Inicia sesión en tu cuenta de easy order. Accede con SMS, Google o Facebook.',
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
