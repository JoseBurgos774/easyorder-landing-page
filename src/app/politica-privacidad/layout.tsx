import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Privacidad - EasyOrder',
  description: 'Política de privacidad de EasyOrder. Conoce cómo protegemos y tratamos tus datos personales conforme a la legislación mexicana.',
  openGraph: {
    title: 'Política de Privacidad - EasyOrder',
    description: 'Conoce cómo protegemos y tratamos tus datos personales conforme a la LFPDPPP y legislación mexicana.',
    type: 'website',
  },
}

export default function PoliticaPrivacidadLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

