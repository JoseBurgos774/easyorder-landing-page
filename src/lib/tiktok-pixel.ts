export const TIKTOK_PIXEL_ID = 'D7A215RC77U58B5BCS2G'

export const initTikTokPixel = () => {
  if (typeof window === 'undefined') return

  const ttq = window.ttq || []
  
  if (!window.TiktokAnalyticsObject) {
    window.TiktokAnalyticsObject = 'ttq'
    window.ttq = ttq
  }

  ttq.methods = [
    'page',
    'track',
    'identify',
    'instances',
    'debug',
    'on',
    'off',
    'once',
    'ready',
    'alias',
    'group',
    'enableCookie',
    'disableCookie',
    'holdConsent',
    'revokeConsent',
    'grantConsent',
  ]

  ttq.setAndDefer = function (t: any, e: string) {
    t[e] = function () {
      t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
    }
  }

  for (let i = 0; i < ttq.methods.length; i++) {
    ttq.setAndDefer(ttq, ttq.methods[i])
  }

  ttq.instance = function (t: string) {
    const e = ttq._i?.[t] || []
    for (let n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n])
    return e
  }

  ttq.load = function (e: string, n?: any) {
    const r = 'https://analytics.tiktok.com/i18n/pixel/events.js'
    const o = n && n.partner
    ttq._i = ttq._i || {}
    ttq._i[e] = []
    ttq._i[e]._u = r
    ttq._t = ttq._t || {}
    ttq._t[e] = +new Date()
    ttq._o = ttq._o || {}
    ttq._o[e] = n || {}

    const scriptTag = document.createElement('script')
    scriptTag.type = 'text/javascript'
    scriptTag.async = true
    scriptTag.src = r + '?sdkid=' + e + '&lib=ttq'

    const firstScript = document.getElementsByTagName('script')[0]
    firstScript.parentNode?.insertBefore(scriptTag, firstScript)
  }

  if (TIKTOK_PIXEL_ID && !ttq.initialized) {
    ttq.load(TIKTOK_PIXEL_ID)
    ttq.page()
    ttq.initialized = true
  }
}

export const trackTikTokEvent = (eventName: string, data?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.ttq) {
    window.ttq.track(eventName, data)
  }
}

declare global {
  interface Window {
    ttq?: any
    TiktokAnalyticsObject?: string
  }
}
