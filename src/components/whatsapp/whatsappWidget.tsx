'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import * as gtag from '@/lib/gtag'
import { openWhatsApp } from '@/lib/whatsapp'

const HIDDEN_PATHS = ['/login', '/auth', '/forgot-password', '/reset-password', '/verify-email']

export default function WhatsAppWidget() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  const isHidden = HIDDEN_PATHS.some(
    (path) => pathname === path || pathname?.startsWith('/auth')
  )

  if (isHidden) return null

  const handleClick = () => {
    gtag.event({
      action: 'click_whatsapp_widget',
      category: 'Contact',
      label: 'Floating WhatsApp Button',
    })
    // La llave arma el mensaje con fuente + intencion desde los UTM y dispara Contact.
    openWhatsApp({
      intent: 'contacto_ventas',
      text: 'Hola, me interesa saber más sobre easy order',
      source: 'floating_widget',
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          // bottom-20 en mobile para quedarse ENCIMA de la barra del agente (bottom-0 full-width)
          // bottom-6 en desktop — el agente está en right-6, este botón en left-6, no se tocan
          className="fixed bottom-20 left-6 md:bottom-6 z-[9990]"
        >
          {/* Tooltip: absolutamente posicionado a la derecha del botón, fuera del flujo */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: -8, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -8, scale: 0.92 }}
                transition={{ duration: 0.18 }}
                // Posicionado absolutamente: centrado verticalmente, a la derecha del botón
                className="absolute left-16 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <div className="relative bg-neutral-900 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-xl whitespace-nowrap">
                  💬 Hablar con Ventas
                  {/* Flecha apuntando a la izquierda (hacia el botón) */}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-neutral-900" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Botón WhatsApp */}
          <motion.button
            onClick={handleClick}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Contactar ventas por WhatsApp"
            className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-green-400/50"
            style={{
              background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            }}
          >
            {/* Ripple ping */}
            <span className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping" />

            {/* WhatsApp icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="w-8 h-8 relative z-10"
              fill="white"
              aria-hidden="true"
            >
              <path d="M24 4C12.955 4 4 12.955 4 24c0 3.576 0.956 7.026 2.757 10.062L4 44l10.242-2.682A19.921 19.921 0 0 0 24 44c11.045 0 20-8.955 20-20S35.045 4 24 4zm0 36a15.927 15.927 0 0 1-8.34-2.368l-.598-.375-6.076 1.593 1.622-5.914-.39-.617A15.928 15.928 0 0 1 8 24c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16zm8.77-11.633c-.48-.24-2.84-1.4-3.281-1.56-.44-.16-.76-.24-1.08.24-.32.48-1.24 1.56-1.52 1.88-.28.32-.56.36-1.04.12-.48-.24-2.02-.745-3.85-2.376-1.422-1.27-2.382-2.84-2.661-3.32-.28-.48-.03-.74.21-.98.216-.215.48-.56.72-.84.24-.28.32-.48.48-.8.16-.32.08-.6-.04-.84-.12-.24-1.08-2.6-1.48-3.56-.388-.936-.782-.808-1.08-.82a19.22 19.22 0 0 0-.92-.018c-.32 0-.84.12-1.28.6-.44.48-1.68 1.64-1.68 4 0 2.36 1.72 4.64 1.96 4.96.24.32 3.38 5.16 8.2 7.24 1.146.496 2.04.792 2.737 1.012 1.15.366 2.197.314 3.024.19.922-.137 2.84-1.16 3.24-2.28.4-1.12.4-2.08.28-2.28-.12-.2-.44-.32-.92-.56z" />
            </svg>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
