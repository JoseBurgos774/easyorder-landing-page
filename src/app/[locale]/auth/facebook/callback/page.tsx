'use client'

import { useEffect, Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { loginWithFacebookCentralized } from '@/lib/api/auth'

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.easyorder.mx'

function FacebookCallbackContent() {
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'processing' | 'error' | 'success'>('processing')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const handleCallback = async () => {
      const success = searchParams.get('success') === 'true'
      const cancelled = searchParams.get('cancelled') === 'true'
      const error = searchParams.get('error')
      const message = searchParams.get('message')
      const userId = searchParams.get('userId')
      const email = searchParams.get('email')
      const token = searchParams.get('token')
      const isNewUser = searchParams.get('isNewUser') === 'true'

      // Caso 1: Hay ventana padre (desktop) - usar postMessage
      if (window.opener && !window.opener.closed) {
        if (cancelled) {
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
        return
      }

      // Caso 2: No hay ventana padre (móvil) - completar login directamente
      if (cancelled) {
        // Usuario canceló, redirigir al home
        window.location.href = '/'
        return
      }

      if (!success || !token) {
        setStatus('error')
        setErrorMessage(error || message || 'Error de autenticación con Facebook')
        return
      }

      // Completar el login con el token
      try {
        await loginWithFacebookCentralized({
          tempToken: token,
          recordarme: true,
        })
        
        setStatus('success')
        // Redirigir a admin después de login exitoso
        window.location.href = ADMIN_URL
      } catch (err) {
        setStatus('error')
        setErrorMessage(err instanceof Error ? err.message : 'Error al completar el login')
      }
    }

    handleCallback()
  }, [searchParams])

  if (status === 'error') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center max-w-md px-4">
          <div className="text-red-500 text-5xl mb-4">✕</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Error de autenticación</h2>
          <p className="text-gray-500 mb-4">{errorMessage}</p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <p className="text-gray-500">Redirigiendo...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4" />
        <p className="text-gray-500">
          Completando autenticación con Facebook...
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
