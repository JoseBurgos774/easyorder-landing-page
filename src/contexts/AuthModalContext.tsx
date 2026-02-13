'use client'

import AuthModal from '@/components/auth/AuthModal'
import { loginWithGoogle } from '@/lib/api/auth'
import { createContext, useContext, useState, ReactNode, useCallback, useRef, useMemo } from 'react'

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

  const googleClientId = useMemo(
    () => process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    []
  )

  const openModal = () => {
    setErrorMessage(null)
    setIsOpen(true)
  }
  const closeModal = () => {
    setIsOpen(false)
    setErrorMessage(null)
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
      try {
        await loginWithGoogle(credential)
        window.location.href = 'https://admin.easyorder.mx'
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo autenticar con Google.'
        setErrorMessage(message)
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
    window.location.href = `https://admin.easyorder.mx/auth/whatsapp?phone=${encodeURIComponent(phone)}`
  }

  const handleFacebookClick = () => {
    window.location.href = 'https://admin.easyorder.mx/auth/facebook'
  }

  return (
    <AuthModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <AuthModal
        isOpen={isOpen}
        onClose={closeModal}
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
        isGoogleLoading={isGoogleLoading}
        errorMessage={errorMessage}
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
