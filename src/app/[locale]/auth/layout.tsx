import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'authLayout' })

  return {
    title: t('title'),
    // El canal de verificacion/acceso es SMS (el OTP viaja por SMS); WhatsApp
    // sigue siendo canal de marketing y contacto fuera de la autenticacion.
    description: t('description'),
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
