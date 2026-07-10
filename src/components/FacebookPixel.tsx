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
    // El <Script> inline es el UNICO inicializador del pixel (incluye Signals
    // Gateway) y ya dispara el PageView inicial. Aqui solo emitimos PageView en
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
      {/* Signals Gateway Pixel + Meta Pixel Code - Unified Integration */}
      {/* NOTA: Pixel 1384355869971933 desconectado el 2026-03-26 por solicitud de Luis Rosas */}
      {/* Solo se usa el pixel principal: 1070934041749098 */}
      <Script
        id="unified-pixel-gateway"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            try {
              !(function(f,b,e,v,vv,n,nn,t,s,tt,ss){
                if (!f.cbq){nn = f.cbq = function(){try{nn.initialized ? nn.apply(f.cbq, arguments) : nn.queue.push(arguments);}catch(e){}};
                if(!f._cbq) f._cbq = nn;
                nn.push = nn; nn.loaded = !0; nn.version = '2.0'; nn.queue = [];
                tt = b.createElement(e); tt.async = !0; tt.src = vv; ss=b.getElementsByTagName(e)[0]; ss.parentNode.insertBefore(tt,ss);}
                if (f.xbq) return; if (f.fbq) f.xbq=f.fbq;
                n = f.fbq = function()
                {try{if(arguments[0].startsWith('track')){n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);f.cbq.initialized ? f.cbq.apply(f.cbq, arguments) : f.cbq.queue.push(arguments);}
                else{n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);}}catch(e){}};
                if(!f._fbq) f._fbq = n;
                n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = (f.xbq)?f.xbq.queue:[];
                t = b.createElement(e); t.async = !0; t.src = v;s=b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t,s);
              })
              (window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js', 'https://d2uxrh81yqdxy0.cloudfront.net/sdk/6792880440803059747/events.js');
              fbq('init', '${FB_PIXEL_ID}');
              // Pixel secundario desconectado: fbq('init', '1384355869971933');
              fbq('track', 'PageView');
              cbq('setHost', 'https://meta-api-routing.easyorder.mx/');
              cbq('init', '6792880440803059747');
              cbq('set', 'integrationMethod', 'forkFromSnippetCode');
              cbq('track', 'PageView');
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

