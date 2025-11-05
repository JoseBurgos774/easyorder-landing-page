'use client'

import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Smartphone, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function PWAInstallBanner() {
  const { isInstallable, promptInstall, dismissPrompt } = useInstallPrompt()
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    // Mostrar el banner después de 10 segundos de navegación
    // o después de que el usuario haya scrolleado un 30%
    let scrollTimer: NodeJS.Timeout
    let timeTimer: NodeJS.Timeout

    const handleScroll = () => {
      const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100

      if (scrollPercentage > 30 && isInstallable) {
        setShowBanner(true)
        clearTimeout(scrollTimer)
      }
    }

    if (isInstallable) {
      // Mostrar después de 10 segundos
      timeTimer = setTimeout(() => {
        setShowBanner(true)
      }, 10000)

      // O cuando haga scroll del 30%
      window.addEventListener('scroll', handleScroll)
      scrollTimer = setTimeout(() => {
        window.removeEventListener('scroll', handleScroll)
      }, 30000) // Dejar de escuchar después de 30 segundos
    }

    return () => {
      clearTimeout(timeTimer)
      clearTimeout(scrollTimer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isInstallable])

  const handleInstall = async () => {
    const accepted = await promptInstall()
    if (accepted) {
      setShowBanner(false)
    }
  }

  const handleDismiss = () => {
    setShowBanner(false)
    dismissPrompt()
  }

  // Detectar si es iOS para mostrar instrucciones especiales
  const isIOS = typeof window !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent)

  return (
    <AnimatePresence>
      {isInstallable && showBanner && (
        <>
          {/* Banner Móvil (Bottom) */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          >
            <div className="bg-white border-t-2 border-primary-yellow shadow-2xl">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* Logo */}
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                    <Image
                      src="/favicon.png"
                      alt="EasyOrder"
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-neutral-900 mb-1">
                      Instalar EasyOrder
                    </h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      {isIOS
                        ? 'Toca el botón Compartir y luego "Agregar a pantalla de inicio"'
                        : 'Instala la app para acceso rápido y experiencia mejorada'
                      }
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-2">
                      {!isIOS && (
                        <button
                          onClick={handleInstall}
                          className="flex-1 bg-gradient-primary text-white font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                        >
                          <Download className="w-4 h-4" />
                          Instalar
                        </button>
                      )}
                      <button
                        onClick={handleDismiss}
                        className="px-4 py-2.5 text-neutral-600 font-medium hover:bg-neutral-100 rounded-lg transition-colors"
                      >
                        Ahora no
                      </button>
                    </div>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={handleDismiss}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Banner Desktop (Top Right) */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="hidden md:block fixed top-24 right-6 z-50 w-96"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
              {/* Header con gradiente */}
              <div className="bg-gradient-primary p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg">
                    Instalar EasyOrder
                  </h3>
                  <p className="text-white/90 text-sm">
                    Acceso rápido desde tu escritorio
                  </p>
                </div>
                <button
                  onClick={handleDismiss}
                  className="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-4">
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-sm text-neutral-700">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full" />
                    Acceso rápido sin abrir el navegador
                  </li>
                  <li className="flex items-center gap-2 text-sm text-neutral-700">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full" />
                    Funciona offline para mejor rendimiento
                  </li>
                  <li className="flex items-center gap-2 text-sm text-neutral-700">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full" />
                    Notificaciones push (próximamente)
                  </li>
                </ul>

                <button
                  onClick={handleInstall}
                  className="w-full bg-gradient-primary text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all transform hover:scale-[1.02]"
                >
                  <Download className="w-5 h-5" />
                  Instalar Aplicación
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

