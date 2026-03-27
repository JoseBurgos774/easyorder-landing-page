'use client'

import { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function FacebookCallbackContent() {
  const searchParams = useSearchParams()

  useEffect(() => {
    const success = searchParams.get('success') === 'true'
    const cancelled = searchParams.get('cancelled') === 'true'
    const error = searchParams.get('error')
    const message = searchParams.get('message')
    const userId = searchParams.get('userId')
    const email = searchParams.get('email')
    const token = searchParams.get('token')
    const isNewUser = searchParams.get('isNewUser') === 'true'

    if (window.opener && !window.opener.closed) {
      if (cancelled) {
        // Usuario canceló - solo cerrar sin enviar error
        window.opener.postMessage(
          { type: 'FACEBOOK_AUTH_CANCELLED' },
          window.location.origin
        )
      } else if (success) {
        window.opener.postMessage(
          {
            type: 'FACEBOOK_AUTH_SUCCESS',
            userId,
            email,
            token,
            isNewUser,
          },
          window.location.origin
        )
      } else {
        window.opener.postMessage(
          {
            type: 'FACEBOOK_AUTH_ERROR',
            error: error || 'Error de autenticación con Facebook',
            message: message || 'Ocurrió un error al autenticarse con Facebook',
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
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4" />
        <p className="text-gray-500">
          Completando autenticación con Facebook. Esta ventana se cerrará automáticamente...
        </p>
      </div>
    </div>
  )
}

export default function FacebookAuthCallback() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-white">
          <p className="text-gray-500">Cargando...</p>
        </div>
      }
    >
      <FacebookCallbackContent />
    </Suspense>
  )
}
