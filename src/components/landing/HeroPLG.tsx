'use client'

import { Button } from '@/components/ui/button'
import { trackCBQCTAClick, trackCBQCustomEvent, trackCBQLead } from '@/lib/signals-gateway'
import { trackSignupStarted, trackLandingSectionViewed, trackFeatureUsed } from '@/lib/rybbit-tracking'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  Play,
  Star,
  QrCode,
  Wallet,
  Package,
  BarChart3,
  HelpCircle,
} from 'lucide-react'
import Image from 'next/image'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useEffect, useRef } from 'react'

const trustBadges = [
  { icon: CreditCard, text: 'Sin tarjeta de crédito' },
  { icon: Clock, text: 'Configuración en 5 min' },
  { icon: Calendar, text: 'Cancela cuando quieras' },
]

const benefits = [
  { icon: QrCode, text: 'QR para menú digital' },
  { icon: Wallet, text: 'Control de pagos' },
  { icon: Package, text: 'Gestión de stock' },
  { icon: BarChart3, text: 'Reportes en tiempo real' },
]

const stats = [
  { value: '500+', label: 'Restaurantes activos' },
  { value: '10 min', label: 'Cierre promedio' },
  { value: '0%', label: 'Comisiones ocultas' },
  { value: '14 días', label: 'Trial gratis' },
]

export default function HeroPLG() {
  const { openModal } = useAuthModal()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const hasTrackedVideoRef = useRef(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasTrackedSectionRef = useRef(false)

  useEffect(() => {
    // Track PLG Landing View
    trackCBQCustomEvent('PLGLandingView', {
      page: 'home',
      section: 'hero',
    })
  }, [])

  // Track section viewed con IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current || hasTrackedSectionRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({ section_key: 'hero' })
            hasTrackedSectionRef.current = true
            observer.disconnect()
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const playAttempt = video.play()
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {
        // Browser blocked autoplay, no action needed
      })
    }
  }, [])

  const handleTrialCTA = () => {
    // Rybbit: signup_started
    trackSignupStarted({ cta_location: 'hero' })

    trackCBQLead({
      contentName: 'PLG Hero Trial CTA',
      contentCategory: 'CTA',
      value: 30,
    })
    trackCBQCTAClick({
      ctaName: 'Prueba Gratis 14 Días',
      ctaLocation: 'hero_plg_main',
    })
    trackCBQCustomEvent('PLGTrialCTAClicked', {
      plan_type: 'trial',
      location: 'hero',
    })
    openModal()
  }

  const handleSecondaryClick = () => {
    trackCBQCTAClick({
      ctaName: 'Ver Cómo Funciona',
      ctaLocation: 'hero_plg_secondary',
    })
    // Smooth scroll to HowItWorks section
    document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleVideoPlay = () => {
    if (hasTrackedVideoRef.current) return
    hasTrackedVideoRef.current = true

    // Rybbit: feature_used
    trackFeatureUsed({ feature_key: 'video_played', context: 'hero' })

    trackCBQCustomEvent('PLGVideoPlayed', {
      video_id: 'hero_demo',
      location: 'hero_plg',
    })
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-soft">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-10 w-72 h-72 bg-primary-yellow/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary-orange/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-success/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Tu restaurante{' '}
              <span className="gradient-text">funcionando</span>
              <br />
              en 10 minutos
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-neutral-700 mb-4 leading-relaxed"
            >
              Pedidos, operación, cierre y reporte en un solo lugar.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-lg md:text-xl font-semibold text-neutral-900 mb-8 leading-relaxed"
            >
              Configura tu menú y recibe tu primer pedido hoy mismo.
            </motion.p>

            {/* Benefits List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-x-8 gap-y-3 mb-8 p-4 rounded-lg"
            >
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex items-center gap-2 text-neutral-700">
                    <Icon className="w-5 h-5 text-[#4d9863]" />
                    <span className="text-sm font-medium">{benefit.text}</span>
                  </div>
                )
              })}
            </motion.div>

            {/* CTA Principal - PLG: Solo un CTA claro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-6"
            >
              <Button size="xl" onClick={handleTrialCTA} className="group whitespace-nowrap flex-1">
                <Play className="mr-2 w-5 h-5" />
                Comenzar Gratis
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              {/* Final Hook */}
              <Button
                size="xl"
                variant="outline"
                onClick={() => window.location.href = '/precios'}
                className="border-2 border-primary-orange text-primary-orange hover:text-primary-orange hover:bg-primary-orange/5 hover:shadow-lg hover:scale-105 transition-all duration-200 group whitespace-nowrap flex-1"
              >
                Encuentra tu plan
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>


      {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-3 mb-6"
            >
              {trustBadges.map((badge, index) => {
                const Icon = badge.icon
                return (
                  <div key={index} className="flex items-center gap-2 text-neutral-600">
                    <Icon className="w-5 h-5 text-[#4d9863]" />
                    <span className="text-sm font-medium">{badge.text}</span>
                  </div>
                )
              })}
            </motion.div>
            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[
                  { name: 'Lilou', src: '/restaurantes/Lilou.png' },
                  { name: 'San Lucero', src: '/restaurantes/San Lucero.jpg' },
                  { name: 'Taberna del León', src: '/restaurantes/Taberna del Leon.png' },
                  { name: 'Trastevere', src: '/restaurantes/Trastevere.png' },
                ].map((restaurant, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-white shadow-sm"
                  >
                    <Image
                      src={restaurant.src}
                      alt={restaurant.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-primary-yellow text-primary-yellow" />
                  ))}
                </div>
                <p className="text-sm text-neutral-600">
                  <span className="font-semibold">500+ restaurantes</span> cierran el día con
                  easy order
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Video/Demo Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-20 scale-110" />

              {/* Main visual container */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Browser-like header */}
                <div className="bg-neutral-100 px-4 py-3 flex items-center gap-2 border-b border-neutral-200">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white rounded-full px-4 py-1 text-xs text-neutral-500 border border-neutral-200">
                      admin.easyorder.mx
                    </div>
                  </div>
                </div>

                {/* Video/Demo content */}
                <div className="aspect-[4/3] relative bg-[#FFF8E7]">
                  <video
                    ref={videoRef}
                    src="https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/1.+Video+principal%2C+corte+de+caja.mp4"
                    //poster="/video-poster.jpg"
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="auto"
                    onPlay={handleVideoPlay}
                  />
                  
                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/80 to-transparent" />
                </div>

                {/* Caption bar */}
                <div className="bg-white px-6 py-4 border-t border-neutral-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#4d9863]" />
                      <span className="text-sm font-medium text-neutral-700">
                        Cierre del día completado
                      </span>
                    </div>
                    <span className="text-xs text-neutral-500">Hace 2 min</span>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              {/* Help Bubble */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
                style={{ cursor: 'pointer', opacity: 0.95 }}
              >
                <div className="w-10 h-10 bg-[#4d9863]/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-[#4d9863]" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Reporte enviado</p>
                  <p className="text-sm font-bold text-neutral-900">WhatsApp</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-[#4d9863]/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#4d9863]" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Tiempo de cierre</p>
                  <p className="text-sm font-bold text-neutral-900">10 min</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white rounded-2xl shadow-soft"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
              <p className="text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

