'use client'

import { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function GoogleCallbackContent() {
  const searchParams = useSearchParams()

  useEffect(() => {
    const success = searchParams.get('success') === 'true'
    const error = searchParams.get('error')
    const userId = searchParams.get('userId')
    const email = searchParams.get('email')
    const nombre = searchParams.get('nombre')
    const idToken = searchParams.get('idToken')
    const requiereCompletarPerfil = searchParams.get('requiereCompletarPerfil') === 'true'

    if (window.opener && !window.opener.closed) {
      if (success) {
        window.opener.postMessage(
          {
            type: 'GOOGLE_AUTH_SUCCESS',
            userId,
            email,
            nombre,
            idToken,
            requiereCompletarPerfil,
          },
          window.location.origin
        )
      } else {
        window.opener.postMessage(
          {
            type: 'GOOGLE_AUTH_ERROR',
            error: error || 'Error de autenticación con Google',
          },
          window.location.origin
        )
      }
      window.close()
    } else {
      // Si no hay ventana padre (alguien accedió directamente), redirigir al home
      window.location.href = '/'
    }
  }, [searchParams])

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4" />
        <p className="text-gray-500">
          Completando autenticación. Esta ventana se cerrará automáticamente...
        </p>
      </div>
    </div>
  )
}

export default function GoogleAuthCallback() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-white">
          <p className="text-gray-500">Cargando...</p>
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  )
}
