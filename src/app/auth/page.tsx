'use client'

import AuthLogin from '@/components/auth/AuthLogin'

export default function AuthPage() {
  const handleWhatsAppSubmit = (phone: string) => {
    console.log('WhatsApp login:', { phone })
    // TODO: Implementar lógica de autenticación con WhatsApp
    // Por ahora redirigir a admin
    window.location.href = `https://admin.easyorder.mx/auth/whatsapp?phone=${encodeURIComponent(phone)}`
  }

  const handleGoogleClick = () => {
    console.log('Google login clicked')
    // TODO: Implementar OAuth con Google
    window.location.href = 'https://admin.easyorder.mx/auth/google'
  }

  const handleFacebookClick = () => {
    console.log('Facebook login clicked')
    // TODO: Implementar OAuth con Facebook
    window.location.href = 'https://admin.easyorder.mx/auth/facebook'
  }

  return (
    <main className="min-h-screen bg-gradient-soft flex items-center justify-center py-12">
      <AuthLogin
        onWhatsAppSubmit={handleWhatsAppSubmit}
        onGoogleClick={handleGoogleClick}
        onFacebookClick={handleFacebookClick}
      />
    </main>
  )
}
