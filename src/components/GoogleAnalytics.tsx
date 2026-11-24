'use client'

import * as gtag from '@/lib/gtag'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'

// Parametros que identifican a una persona o dan acceso a su cuenta. Se quitan
// antes de mandar la ruta a Google Analytics: el correo viaja en la direccion de
// /verify-email y de /precios (para prellenar el codigo y retomar la compra), y
// `token` es el enlace de verificacion del correo. Ninguno de los dos pinta nada
// en un panel de analitica de terceros.
const PARAMS_PRIVADOS = new Set(['email', 'correo', 'token'])

/** Ruta para analitica sin datos personales. Mantiene el resto de parametros. */
function rutaSinDatosPersonales(
  pathname: string,
  searchParams: { forEach: (cb: (valor: string, clave: string) => void) => void },
): string {
  const limpios = new URLSearchParams()

  searchParams.forEach((valor, clave) => {
    if (!PARAMS_PRIVADOS.has(clave.toLowerCase())) limpios.set(clave, valor)
  })

  const query = limpios.toString()
  return query ? `${pathname}?${query}` : pathname
}

export default function GoogleAnalytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (pathname && gtag.GA_TRACKING_ID) {
      gtag.pageview(rutaSinDatosPersonales(pathname, searchParams))
    }
  }, [pathname, searchParams])

  if (!gtag.GA_TRACKING_ID) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gtag.GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
            gtag('config', 'AW-16665796631');
          `,
        }}
      />
    </>
  )
}
