'use client'

import { useEffect } from 'react'

export default function PWARegister() {
  useEffect(() => {
    // Solo registrar en producción y si el navegador soporta service workers
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      process.env.NODE_ENV === 'production'
    ) {
      // Esperar a que la página cargue completamente
      window.addEventListener('load', async () => {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
          })

          console.log('[PWA] Service Worker registered successfully:', registration.scope)

          // Verificar actualizaciones cada hora
          setInterval(() => {
            registration.update()
          }, 60 * 60 * 1000)

          // Manejar actualizaciones del service worker
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing

            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  // Hay una nueva versión disponible
                  console.log('[PWA] New version available')

                  // Mostrar notificación al usuario
                  if (window.confirm('Hay una nueva versión de easy order disponible. ¿Deseas actualizar?')) {
                    newWorker.postMessage({ type: 'SKIP_WAITING' })
                    window.location.reload()
                  }
                }
              })
            }
          })

          // Escuchar cambios de controlador
          // NOTA: No recargamos automáticamente para evitar doble recarga en primera visita
          // Solo recargamos cuando el usuario acepta actualizar (línea 40)
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            console.log('[PWA] Controller changed')
          })
        } catch (error) {
          console.error('[PWA] Service Worker registration failed:', error)
        }
      })
    } else if (process.env.NODE_ENV === 'development') {
      console.log('[PWA] Service Worker disabled in development mode')
    }
  }, [])

  // Este componente no renderiza nada
  return null
}

