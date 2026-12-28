'use client'

import { FB_PIXEL_ID } from '@/lib/facebook-pixel'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'
import { useEffect, useRef } from 'react'

export default function FacebookPixel() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstRender = useRef(true)

  useEffect(() => {
    // El <Script> inline es el UNICO inicializador del pixel y ya dispara el PageView inicial. Aqui solo emitimos PageView en
    // las navegaciones SPA posteriores, evitando duplicar el de la carga inicial.
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView')
    }
  }, [pathname, searchParams])

  if (!FB_PIXEL_ID) {
    return null
  }

  return (
    <>
      {/* Meta Pixel. La pasarela de conversiones de AWS se retiró el 2026-12-27. */}
      {/* NOTA: Pixel 1384355869971933 desconectado el 2026-03-26 por solicitud de Luis Rosas */}
      {/* Solo se usa el pixel principal: 1070934041749098 */}
      <Script
        id="unified-pixel-gateway"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            try {
              !(function(f,b,e,v,n,t,s){
                if(f.fbq)return;n=f.fbq=function(){(n.u=n.u||{})[arguments[1]]=Date.now();n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
                t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
              })
              (window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
              window.cbq=function(a,e){if(String(a).indexOf('track')===0&&!(Date.now()-((fbq.u||{})[e]||0)<1000))fbq.apply(null,arguments)};
              fbq('init', '${FB_PIXEL_ID}');
              fbq('track', 'PageView');
            } catch(e) { console.warn('Analytics SDK error silenced:', e.message); }
          `,
        }}
      />

      {/* Noscript fallback for Meta Pixel - Solo pixel principal */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
          alt="fb-pixel"
        />
        {/* Pixel secundario desconectado el 2026-03-26 */}
      </noscript>
    </>
  )
}

