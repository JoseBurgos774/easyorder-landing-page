'use client'

import AuthModal from '@/components/auth/AuthModal'
import { loginWithGoogle, registerOwnerEmail, resendVerificationEmail } from '@/lib/api/auth'
import { trackSignupStarted, trackSignupCompleted, trackLoginCompleted, trackOAuthError, trackModalAbandoned, trackEmailSubmitted, trackRegistrationPendingVerification } from '@/lib/rybbit-tracking'
import { createContext, useContext, useState, ReactNode, useCallback, useRef, useMemo, useEffect } from 'react'

type GoogleCredentialResponse = {
  credential?: string
}

type GooglePromptNotification = {
  isNotDisplayed: () => boolean
  isSkippedMoment: () => boolean
}

type GoogleIdentity = {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string
        callback: (response: GoogleCredentialResponse) => void
        use_fedcm_for_prompt?: boolean
      }) => void
      prompt: (callback?: (notification: GooglePromptNotification) => void) => void
    }
  }
}

declare global {
  interface Window {
    google?: GoogleIdentity
  }
}

interface AuthModalContextType {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(undefined)

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const googleScriptPromise = useRef<Promise<void> | null>(null)
  const googleInitialized = useRef(false)
  const modalOpenTimeRef = useRef<number | null>(null)
  const authMethodAttemptedRef = useRef<'google' | 'facebook' | 'whatsapp' | 'email' | 'none'>('none')
  const [isEmailLoading, setIsEmailLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  // Resend verification states
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<string | null>(null)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [isResendLoading, setIsResendLoading] = useState(false)
  const cooldownTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const googleClientId = useMemo(
    () => process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    []
  )

  // Countdown timer effect
  useEffect(() => {
    if (resendCooldown > 0) {
      cooldownTimerRef.current = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            if (cooldownTimerRef.current) clearInterval(cooldownTimerRef.current)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (cooldownTimerRef.current) clearInterval(cooldownTimerRef.current)
    }
  }, [resendCooldown > 0])

  const openModal = () => {
    setErrorMessage(null)
    setSuccessMessage(null)
    setPendingVerificationEmail(null)
    setResendCooldown(0)
    setIsOpen(true)
    // Rybbit: Registrar tiempo de apertura del modal
    modalOpenTimeRef.current = Date.now()
    authMethodAttemptedRef.current = 'none'
    // Rybbit: signup_started cuando se abre el modal de autenticación
    trackSignupStarted({ cta_location: 'header' })
  }
  
  const closeModal = () => {
    // Rybbit: Rastrear abandono si el modal se cierra sin completar
    if (isOpen && modalOpenTimeRef.current) {
      const timeSpentSeconds = Math.round((Date.now() - modalOpenTimeRef.current) / 1000)
      trackModalAbandoned({
        time_spent_seconds: timeSpentSeconds,
        auth_method_attempted: authMethodAttemptedRef.current,
        step_reached: errorMessage ? 'error_shown' : 'modal_opened',
      })
    }
    
    setIsOpen(false)
    setErrorMessage(null)
    setSuccessMessage(null)
    setPendingVerificationEmail(null)
    setResendCooldown(0)
    modalOpenTimeRef.current = null
    authMethodAttemptedRef.current = 'none'
  }

  const loadGoogleScript = useCallback(() => {
    if (typeof window === 'undefined') return Promise.reject(new Error('Window not available'))
    if (window.google?.accounts?.id) return Promise.resolve()

    if (!googleScriptPromise.current) {
      googleScriptPromise.current = new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'https://accounts.google.com/gsi/client'
        script.async = true
        script.defer = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('No se pudo cargar Google Identity Services'))
        document.head.appendChild(script)
      })
    }

    return googleScriptPromise.current
  }, [])

  const handleGoogleCredential = useCallback(
    async (credential: string) => {
      setIsGoogleLoading(true)
      setErrorMessage(null)
      authMethodAttemptedRef.current = 'google'
      try {
        const response = await loginWithGoogle(credential)
        
        // Rybbit: Determinar si es signup o login basado en requiereCompletarPerfil
        if (response.requiereCompletarPerfil) {
          // Es un nuevo usuario (signup)
          trackSignupCompleted({
            auth_method: 'google',
            plan_key: 'trial', // Por defecto trial para nuevos usuarios
          })
        } else {
          // Es un usuario existente (login)
          trackLoginCompleted({
            auth_method: 'google',
          })
        }
        
        window.location.href = 'https://admin.easyorder.mx'
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo autenticar con Google.'
        setErrorMessage(message)
        
        // Rybbit: Rastrear error de OAuth
        trackOAuthError({
          auth_method: 'google',
          error_message: message,
          step: 'backend_call',
        })
      } finally {
        setIsGoogleLoading(false)
      }
    },
    []
  )

  const ensureGoogleInitialized = useCallback(async () => {
    if (!googleClientId) throw new Error('NEXT_PUBLIC_GOOGLE_CLIENT_ID no está configurado')
    await loadGoogleScript()
    if (!window.google?.accounts?.id) throw new Error('Google Identity Services no disponible')

    if (!googleInitialized.current) {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          const credential = response.credential
          if (credential) {
            await handleGoogleCredential(credential)
          } else {
            setErrorMessage('No se recibió el token de Google.')
            setIsGoogleLoading(false)
          }
        },
        use_fedcm_for_prompt: true,
      })
      googleInitialized.current = true
    }
  }, [googleClientId, handleGoogleCredential, loadGoogleScript])

  const handleGoogleClick = useCallback(async () => {
    setErrorMessage(null)
    setIsGoogleLoading(true)
    try {
      await ensureGoogleInitialized()
      window.google?.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          setErrorMessage('No se pudo abrir el flujo de Google. Intenta nuevamente.')
          setIsGoogleLoading(false)
        }
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo iniciar Google OAuth.'
      setErrorMessage(message)
      setIsGoogleLoading(false)
    }
  }, [ensureGoogleInitialized])

  const handleWhatsAppSubmit = (phone: string) => {
    // Rybbit: signup_started cuando se envía el formulario de WhatsApp
    authMethodAttemptedRef.current = 'whatsapp'
    trackSignupStarted({ cta_location: 'header' })
    window.location.href = `https://admin.easyorder.mx/auth/whatsapp?phone=${encodeURIComponent(phone)}`
  }

  const handleFacebookClick = () => {
    // Rybbit: signup_started cuando se hace click en Facebook
    authMethodAttemptedRef.current = 'facebook'
    trackSignupStarted({ cta_location: 'header' })
    window.location.href = 'https://admin.easyorder.mx/auth/facebook'
  }

  const handleEmailSubmit = useCallback(async (email: string) => {
    setErrorMessage(null)
    setSuccessMessage(null)
    setPendingVerificationEmail(null)
    setIsEmailLoading(true)
    authMethodAttemptedRef.current = 'email'

    // Rybbit: Trackear que el usuario envió su correo (ANTES de saber si se registró)
    const emailDomain = email.split('@')[1] || undefined
    trackEmailSubmitted({
      email_domain: emailDomain,
      cta_location: 'modal',
    })

    try {
      const result = await registerOwnerEmail(email, { source: 'landing' })

      if (result.pendingVerification) {
        // Correo existe pero no está verificado → mostrar CTA de reenvío
        // Rybbit: El usuario NO completó el registro, solo puso su correo
        trackRegistrationPendingVerification({
          auth_method: 'email',
          email_domain: emailDomain,
        })
        setPendingVerificationEmail(result.correo || email)
        setErrorMessage(null)
        return
      }
      
      // Rybbit: signup completado con email (el usuario SÍ completó el registro)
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

  const handleResendVerification = useCallback(async () => {
    if (!pendingVerificationEmail || resendCooldown > 0) return

    setIsResendLoading(true)
    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      const mensaje = await resendVerificationEmail(pendingVerificationEmail)
      setSuccessMessage(mensaje)
      setResendCooldown(60)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo reenviar el correo.'
      setErrorMessage(message)
    } finally {
      setIsResendLoading(false)
    }
  }, [pendingVerificationEmail, resendCooldown])

  return (
    <AuthModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <AuthModal
        isOpen={isOpen}
        onClose={closeModal}
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onEmailSubmit={handleEmailSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        isEmailLoading={isEmailLoading}
        errorMessage={errorMessage}
        successMessage={successMessage}
        pendingVerificationEmail={pendingVerificationEmail}
        resendCooldown={resendCooldown}
        isResendLoading={isResendLoading}
        onResendClick={handleResendVerification}
      />
    </AuthModalContext.Provider>
  )
}

export function useAuthModal() {
  const context = useContext(AuthModalContext)
  if (context === undefined) {
    throw new Error('useAuthModal must be used within an AuthModalProvider')
  }
  return context
}

export function useAuthModalSafe() {
  const context = useContext(AuthModalContext)
  return context
}
