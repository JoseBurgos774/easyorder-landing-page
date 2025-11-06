'use client'

import { FB_PIXEL_ID, initFacebookPixel } from '@/lib/facebook-pixel'
import { usePathname, useSearchParams } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'

export default function FacebookPixel() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Inicializar el pixel cuando el componente se monte
    initFacebookPixel()
  }, [])

  useEffect(() => {
    // Track page view cuando cambie la ruta
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView')
    }
  }, [pathname, searchParams])

  if (!FB_PIXEL_ID) {
    return null
  }

  return (
    <>
      {/* Meta Pixel Code - Pixel 1 */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${FB_PIXEL_ID}');
            fbq('init', '1384355869971933');
            fbq('track', 'PageView');
          `,
        }}
      />

      {/* Noscript fallback - Pixel 1 */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
          alt="fb-pixel-1"
        />
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=1384355869971933&ev=PageView&noscript=1"
          alt="fb-pixel-2"
        />
      </noscript>

      {/* Signals Gateway Pixel Code */}
      <Script
        id="signals-gateway-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(a,h,e,v,n,t,s){
              if(a.cbq)return;
              n=a.cbq=function(){n.callMethod ? n.callMethod.apply(n,arguments) : n.queue.push(arguments);};
              if(!a._cbq)a._cbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
              t=h.createElement(e);t.async=!0; t.src=v;s=h.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
            }(window, document,'script', 'https://d2uxrh81yqdxy0.cloudfront.net/sdk/6792880440803059747/events.js');
            cbq('setHost', 'https://meta-api-routing.easyorder.mx/');
            cbq('init', '6792880440803059747');
          `,
        }}
      />
    </>
  )
}

