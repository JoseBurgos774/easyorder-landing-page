'use client'

import { useAuthModalSafe } from '@/contexts/AuthModalContext'
import { trackSignupStarted, trackFeatureUsed } from '@/lib/rybbit-tracking'
import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

interface FloatingDemoButtonProps {
  href?: string
  scrollToId?: string
  className?: string
}

export default function FloatingDemoButton({
  href,
  scrollToId,
  className = '',
}: FloatingDemoButtonProps) {
  const authModal = useAuthModalSafe()
  const [isVisible, setIsVisible] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Detectar si es mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    // Ocultar botón cuando el usuario hace scroll cerca del final
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100

      // Ocultar cuando está al 90% del scroll
      setIsVisible(scrollPercent < 90)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('resize', checkMobile)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Rybbit: signup_started desde floating button
    trackSignupStarted({ cta_location: 'floating_button' })
    
    // Si hay AuthModalProvider, abrir modal
    if (authModal) {
      e.preventDefault()
      authModal.openModal()
      return
    }

    if (scrollToId) {
      e.preventDefault()
      const element = document.getElementById(scrollToId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else if (href) {
      window.location.href = href
    }
  }

  if (!isMobile || !isVisible) return null

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-20 right-6 z-50 flex items-center gap-2 px-6 py-4 bg-gradient-primary text-white font-semibold rounded-full shadow-2xl hover:shadow-primary-yellow/50 transition-all duration-300 hover:scale-105 active:scale-95 ${className}`}
      aria-label="Comenzar gratis"
    >
      <Sparkles className="w-5 h-5" />
      <span>Comenzar</span>
    </button>
  )
}
