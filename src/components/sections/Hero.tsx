'use client'

import { Button } from '@/components/ui/button'
import {
  trackCBQBadgeClick,
  trackCBQCTAClick,
  trackCBQLead,
  trackCBQVideoPlay,
  trackCBQViewContent
} from '@/lib/signals-gateway'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Play,
  Sparkles,
  Star,
  TrendingUp
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

const stats = [
  { value: '500+', label: 'Restaurantes activos' },
  { value: '0%', label: 'Comisiones ocultas' },
  { value: '24h', label: 'Setup completo' },
  { value: '4.9/5', label: 'Calificación promedio' },
]

const features = [
  'Órdenes por QR',
  'Control de stock',
  'Pagos digitales',
  'Reportes en tiempo real',
]

export default function Hero() {
  const [videoModalOpen, setVideoModalOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const section = document.querySelector(sectionId)
    if (section) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = section.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const handleBadgeClick = () => {
    trackCBQBadgeClick({
      badgeText: '#1 Sistema POS en México',
      location: 'hero_section'
    })
  }

  const handleDemoCTAClick = () => {
    trackCBQLead({
      contentName: 'Hero CTA Demo',
      contentCategory: 'CTA',
      value: 20
    })
    trackCBQCTAClick({
      ctaName: 'Demo Gratis',
      ctaLocation: 'hero_main_cta'
    })
    scrollToSection('#demo')
  }

  const handlePricingCTAClick = () => {
    trackCBQViewContent({
      contentName: 'Pricing Link',
      contentCategory: 'Navigation',
      contentType: 'button'
    })
    trackCBQCTAClick({
      ctaName: 'Ver Planes y Precios',
      ctaLocation: 'hero_secondary_cta'
    })
    scrollToSection('#precios')
  }

  const handleVideoClick = () => {
    trackCBQVideoPlay({
      videoTitle: 'EasyOrder Demo',
      videoLocation: 'hero'
    })
    setVideoModalOpen(true)
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-soft" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-10 w-72 h-72 bg-primary-yellow/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary-orange/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-soft cursor-pointer hover:scale-105 transition-transform"
              onClick={handleBadgeClick}
            >
              <Sparkles className="w-4 h-4 text-primary-yellow" />
              <span className="text-sm font-medium text-neutral-800">
                #1 Sistema POS en México
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Digitaliza tu{' '}
              <span className="gradient-text">restaurante</span>
              <br />
              en minutos,
              <br />
              no en meses
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-neutral-700 mb-8 leading-relaxed"
            >
              EasyOrder automatiza pedidos, pagos y gestión con IA.
              Olvídate de las comisiones excesivas y toma el control
              total de tu negocio.
            </motion.p>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-3 mb-8"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-sm font-medium text-neutral-700">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button
                size="xl"
                onClick={handleDemoCTAClick}
                className="group whitespace-nowrap"
              >
                Demo Gratis
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="secondary"
                size="xl"
                onClick={handlePricingCTAClick}
                className="whitespace-nowrap"
              >
                <span className="hidden sm:inline">Ver Planes y Precios</span>
                <span className="sm:hidden">Ver Precios</span>
              </Button>
            </motion.div>

            {/* Trust Badges */}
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
                  { name: 'Yoru', src: '/restaurantes/Yoru.jpg' },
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
                  <span className="font-semibold">500+</span> restaurantes confían en nosotros
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Phone Mockup */}
            <div className="relative mx-auto max-w-sm">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-30" />

              {/* Phone Frame */}
              <div className="relative bg-neutral-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="bg-neutral-900 h-6 flex items-center justify-center">
                    <div className="w-16 h-4 bg-neutral-800 rounded-full" />
                  </div>

                  {/* Screen Content */}
                  <div className="relative aspect-[9/19] bg-gradient-soft p-4">
                    {/* Demo Video Thumbnail */}
                    <div className="relative h-full rounded-2xl overflow-hidden bg-white shadow-lg">
                      <Image
                        src="/EasyOrder.png"
                        alt="EasyOrder Sistema POS"
                        fill
                        className="object-contain bg-white p-8"
                        priority
                        onError={(e) => {
                          // Fallback gradient if image doesn't exist
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      {/* Fallback gradient */}
                      <div className="absolute inset-0 bg-gradient-primary opacity-10" />

                      {/* Play Button Overlay */}
                      <button
                        onClick={handleVideoClick}
                        className="absolute inset-0 flex items-center justify-center group"
                      >
                        <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-8 h-8 text-primary-orange ml-1" fill="currentColor" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-neutral-600">Ventas hoy</p>
                  <p className="text-sm font-bold">+45%</p>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-neutral-600">Tiempo promedio</p>
                  <p className="text-sm font-bold">2.5 min</p>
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
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-white rounded-2xl shadow-soft"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl font-bold gradient-text mb-2">{stat.value}</p>
              <p className="text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              ✕
            </button>

            {/* Video Placeholder */}
            <div className="w-full h-full flex items-center justify-center text-white">
              <p>Video Demo - Coming Soon</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
