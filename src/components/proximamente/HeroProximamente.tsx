'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, Bell, Rocket, Sparkles, Zap } from 'lucide-react'

export default function HeroProximamente() {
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
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden pt-16 md:pt-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-soft" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 right-10 w-96 h-96 bg-primary-yellow/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-primary-orange/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-red/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10 pt-20 md:pt-32 pb-12 md:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-soft"
          >
            <Rocket className="w-5 h-5 text-primary-orange" />
            <span className="text-sm font-semibold text-neutral-800">
              El futuro de easy order está en camino
            </span>
          </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight"
            >
            Innovaciones que
            <br />
            <span className="gradient-text">transformarán</span>
            <br />
            tu restaurante
          </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl lg:text-2xl text-neutral-700 mb-8 md:mb-12 leading-relaxed max-w-3xl mx-auto px-4"
            >
            Descubre las próximas funcionalidades impulsadas por{' '}
            <span className="font-semibold text-primary-orange">
              Inteligencia Artificial
            </span>{' '}
            que llevarán tu negocio al siguiente nivel
          </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12 px-4"
            >
            {[
              { icon: Sparkles, text: 'GeoInsights' },
              { icon: Zap, text: 'IA Predictiva' },
              { icon: Bell, text: 'Voice Commerce' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-soft"
              >
                <item.icon className="w-4 h-4 text-primary-yellow" />
                <span className="text-sm font-medium text-neutral-800">
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-16 px-4"
            >
            <Button
              size="xl"
              onClick={() => scrollToSection('#geoinsights-demo')}
              className="group"
            >
              Ver Demo de GeoInsights
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="secondary"
              size="xl"
              onClick={() => scrollToSection('#notificaciones')}
            >
              <Bell className="mr-2 w-5 h-5" />
              Notificarme
            </Button>
          </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto px-4"
            >
            {[
              { value: '12+', label: 'Funcionalidades nuevas' },
              { value: 'Q2 2026', label: 'Primer lanzamiento' },
              { value: '100%', label: 'Impulsado por IA' },
            ].map((stat, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft">
                <p className="text-3xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-sm text-neutral-600">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-6 h-10 border-2 border-neutral-300 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-1.5 bg-primary-orange rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

