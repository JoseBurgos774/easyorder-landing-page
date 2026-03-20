'use client'

import { useEffect } from 'react'

const AGENT_ID = 'agent_2201km3gyymxf37r585fjnpnfye6'
const WIDGET_SCRIPT_URL = 'https://unpkg.com/@elevenlabs/convai-widget-embed'

export default function ElevenLabsAgent() {
  useEffect(() => {
    if (document.querySelector(`script[src="${WIDGET_SCRIPT_URL}"]`)) return

    const script = document.createElement('script')
    script.src = WIDGET_SCRIPT_URL
    script.async = true
    script.type = 'text/javascript'
    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return (
    // @ts-expect-error -- elevenlabs-convai is a custom element loaded by the external script
    <elevenlabs-convai agent-id={AGENT_ID}></elevenlabs-convai>
  )
}
