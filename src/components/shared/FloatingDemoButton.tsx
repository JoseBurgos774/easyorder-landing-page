'use client'

import { useAuthModalSafe } from '@/contexts/AuthModalContext'
import { trackSignupStarted } from '@/lib/rybbit-tracking'
import { trackCBQNavigation } from '@/lib/signals-gateway'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

interface FloatingDemoButtonProps {
  href?: string
  className?: string
}

export default function FloatingDemoButton({
  className = '',
}: FloatingDemoButtonProps) {
  const authModal = useAuthModalSafe()
  const [isVisible, setIsVisible] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()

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

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Rybbit: signup_started desde floating button
    trackSignupStarted({ cta_location: 'floating_button' })
    
    trackCBQNavigation({
      linkText: "Abre tu cuenta",
      linkType: "floating_button",
      destination: "/auth",
    });

    // Si hay AuthModalProvider, abrir modal
    if (authModal) {
      e.preventDefault()
      authModal.openModal()
    }
  }

  if (!isMobile || !isVisible || pathname === '/login' || pathname?.startsWith('/auth')) return null

  return (
    <a
      href="/auth"
      onClick={handleClick}
      className={`fixed bottom-20 right-6 z-50 flex items-center gap-2 px-6 py-4 bg-gradient-primary text-white font-semibold rounded-full shadow-2xl hover:shadow-primary-yellow/50 transition-all duration-300 hover:scale-105 active:scale-95 ${className}`}
      aria-label="Comenzar gratis"
    >
      <span>Comenzar</span>
    </a>
  )
}
