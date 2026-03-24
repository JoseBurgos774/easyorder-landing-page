'use client'

import { getFacebookAuthUrl, loginWithFacebookCentralized, loginWithGoogle, registerOwnerEmail } from '@/lib/api/auth'
import AuthLogin from '@/components/auth/AuthLogin'
import { trackSignupStarted, trackSignupCompleted, trackLoginCompleted, trackOAuthError } from '@/lib/rybbit-tracking'
import { useCallback, useMemo, useState } from 'react'

export default function AuthPage() {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [isFacebookLoading, setIsFacebookLoading] = useState(false)
  const [isEmailLoading, setIsEmailLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const authServiceUrl = useMemo(
    () => process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    []
  )

  const handleWhatsAppSubmit = (phone: string) => {
    // Rybbit: signup_started cuando se envía el formulario de WhatsApp
    trackSignupStarted({ cta_location: 'header' })
    window.location.href = `https://admin.easyorder.mx/auth/whatsapp?phone=${encodeURIComponent(phone)}`
  }

  const handleGoogleClick = useCallback(async () => {
    setErrorMessage(null)
    setIsGoogleLoading(true)
    trackSignupStarted({ cta_location: 'header' })

    try {
      if (!authServiceUrl) {
        throw new Error('URL del servicio de autenticación no configurada.')
      }

      const callbackUrl = `${window.location.origin}/auth/google/callback`
      const res = await fetch(
        `${authServiceUrl.replace(/\/$/, '')}/api/auth/google/auth-url?redirect_uri=${encodeURIComponent(callbackUrl)}`
      )
      const data = await res.json()

      if (!res.ok || !data.url) {
        throw new Error(data?.mensaje || 'No se pudo obtener la URL de Google.')
      }

      const width = 500
      const height = 650
      const left = window.screen.width / 2 - width / 2
      const top = window.screen.height / 2 - height / 2

      const popup = window.open(
        data.url,
        'GoogleOAuth',
        `width=${width},height=${height},left=${left},top=${top}`
      )

      if (!popup) {
        throw new Error('El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.')
      }

      const handleMessage = async (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return

        if (event.data?.type === 'GOOGLE_AUTH_SUCCESS') {
          window.removeEventListener('message', handleMessage)
          popup.close()

          const token = event.data?.idToken
          if (!token) {
            setErrorMessage('No se recibió el token de Google.')
            setIsGoogleLoading(false)
            return
          }

          try {
            const response = await loginWithGoogle(token)

            if (response.requiereCompletarPerfil) {
              trackSignupCompleted({
                auth_method: 'google',
                plan_key: 'trial',
              })
            } else {
              trackLoginCompleted({
                auth_method: 'google',
              })
            }

            window.location.href = 'https://admin.easyorder.mx'
          } catch (err) {
            const message = err instanceof Error ? err.message : 'No se pudo autenticar con Google.'
            setErrorMessage(message)
            trackOAuthError({
              auth_method: 'google',
              error_message: message,
              step: 'backend_call',
            })
          } finally {
            setIsGoogleLoading(false)
          }
        }

        if (event.data?.type === 'GOOGLE_AUTH_ERROR') {
          window.removeEventListener('message', handleMessage)
          popup.close()
          setErrorMessage(event.data?.error || 'Error en Google Sign-In.')
          setIsGoogleLoading(false)

          trackOAuthError({
            auth_method: 'google',
            error_message: event.data?.error || 'OAuth popup error',
            step: 'oauth_popup',
          })
        }
      }

      window.addEventListener('message', handleMessage)

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker)
          window.removeEventListener('message', handleMessage)
          setIsGoogleLoading(false)
        }
      }, 1000)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al conectar con Google.'
      setErrorMessage(message)
      setIsGoogleLoading(false)

      trackOAuthError({
        auth_method: 'google',
        error_message: message,
        step: 'oauth_popup_init',
      })
    }
  }, [authServiceUrl])

  const handleFacebookClick = useCallback(async () => {
    setErrorMessage(null)
    setIsFacebookLoading(true)
    trackSignupStarted({ cta_location: 'header' })

    try {
      const callbackUrl = `${window.location.origin}/auth/facebook/callback`
      const authData = await getFacebookAuthUrl(callbackUrl)

      if (!authData.authUrl) {
        throw new Error('No se pudo obtener la URL de Facebook.')
      }

      const width = 520
      const height = 700
      const left = window.screen.width / 2 - width / 2
      const top = window.screen.height / 2 - height / 2

      const popup = window.open(
        authData.authUrl,
        'FacebookOAuth',
        `width=${width},height=${height},left=${left},top=${top}`
      )

      if (!popup) {
        throw new Error('El navegador bloqueó la ventana emergente. Habilita los popups e intenta de nuevo.')
      }

      const handleMessage = async (event: MessageEvent) => {
        if (event.origin !== window.location.origin) return

        if (event.data?.type === 'FACEBOOK_AUTH_SUCCESS') {
          window.removeEventListener('message', handleMessage)
          popup.close()

          const token = event.data?.token
          if (!token) {
            setErrorMessage('No se recibió el token de Facebook.')
            setIsFacebookLoading(false)
            return
          }

          try {
            await loginWithFacebookCentralized({
              tempToken: token,
              recordarme: true,
            })

            trackLoginCompleted({
              auth_method: 'facebook',
            })

            window.location.href = 'https://admin.easyorder.mx'
          } catch (err) {
            const message = err instanceof Error ? err.message : 'No se pudo autenticar con Facebook.'
            setErrorMessage(message)
            trackOAuthError({
              auth_method: 'facebook',
              error_message: message,
              step: 'backend_call',
            })
          } finally {
            setIsFacebookLoading(false)
          }
        }

        if (event.data?.type === 'FACEBOOK_AUTH_CANCELLED') {
          window.removeEventListener('message', handleMessage)
          popup.close()
          setIsFacebookLoading(false)
        }

        if (event.data?.type === 'FACEBOOK_AUTH_ERROR') {
          window.removeEventListener('message', handleMessage)
          popup.close()
          setErrorMessage(event.data?.message || event.data?.error || 'Error en Facebook Sign-In.')
          setIsFacebookLoading(false)

          trackOAuthError({
            auth_method: 'facebook',
            error_message: event.data?.error || 'OAuth popup error',
            step: 'oauth_popup',
          })
        }
      }

      window.addEventListener('message', handleMessage)

      const popupChecker = setInterval(() => {
        if (popup.closed) {
          clearInterval(popupChecker)
          window.removeEventListener('message', handleMessage)
          setIsFacebookLoading(false)
        }
      }, 1000)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al conectar con Facebook.'
      setErrorMessage(message)
      setIsFacebookLoading(false)

      trackOAuthError({
        auth_method: 'facebook',
        error_message: message,
        step: 'oauth_popup_init',
      })
    }
  }, [])

  const handleEmailSubmit = useCallback(async (email: string) => {
    setErrorMessage(null)
    setSuccessMessage(null)
    setIsEmailLoading(true)

    try {
      await registerOwnerEmail(email, { source: 'landing' })
      
      // Rybbit: signup completado con email
      trackSignupCompleted({
        auth_method: 'email',
        plan_key: 'free',
      })

      setSuccessMessage(
        '¡Registro exitoso! Revisa tu correo electrónico para verificar tu cuenta y establecer tu contraseña.'
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo registrar el correo.'
      setErrorMessage(message)
      
      trackOAuthError({
        auth_method: 'email',
        error_message: message,
        step: 'register_email',
      })
    } finally {
      setIsEmailLoading(false)
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-soft flex items-center justify-center py-12">
      <AuthLogin
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onEmailSubmit={handleEmailSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        isFacebookLoading={isFacebookLoading}
        isEmailLoading={isEmailLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
      />
    </main>
  )
}
