'use client'

import { WHATSAPP_NUMBER, openWhatsApp } from '@/lib/whatsapp'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

/**
 * Enlace a WhatsApp con atribucion de campana.
 *
 * Por que existe: un <a href="https://wa.me/..."> hardcodeado pierde el origen
 * del contacto. Este componente arma el mensaje en el momento del clic con
 * openWhatsApp(), que le agrega la linea "Ref EO: fuente/intencion/campana"
 * leida de los UTM guardados (last-touch) y dispara el evento Contact del pixel.
 * Sin eso el CRM no sabe de que anuncio vino el lead.
 *
 * El href es solo respaldo (SSR y navegadores sin JS): lleva el texto plano,
 * sin Ref EO. El clic normal siempre pasa por el onClick.
 */
interface WhatsAppLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  // Intencion por defecto si la URL no trae utm_content (ej. 'plan_enterprise').
  intent: string
  // Texto prellenado que ve el usuario en WhatsApp.
  text: string
  // Identificador del boton que se presiono, para el evento del pixel.
  source: string
  children: ReactNode
  // Tracking adicional del sitio (gtag, signals-gateway) antes de abrir.
  onClick?: () => void
}

export default function WhatsAppLink({
  intent,
  text,
  source,
  children,
  onClick,
  ...anchorProps
}: WhatsAppLinkProps) {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
        openWhatsApp({ intent, text, source })
      }}
      {...anchorProps}
    >
      {children}
    </a>
  )
}
