'use client'

import { Button } from '@/components/ui/button'
import { trackCBQCTAClick, trackCBQLead } from '@/lib/signals-gateway'
import { trackSignupStarted, trackLandingSectionViewed } from '@/lib/rybbit-tracking'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Gift,
  Moon,
  Play,
  Shield,
  Star,
} from 'lucide-react'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useEffect, useRef } from 'react'

const benefits = [
  { icon: Gift, text: '14 días gratis' },
  { icon: Shield, text: 'Sin tarjeta requerida' },
  { icon: Clock, text: 'Configuración en 24h' },
  { icon: Moon, text: 'Primer cierre hoy' },
]

export default function FinalCTA() {
  const { openModal } = useAuthModal()
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasTrackedSectionRef = useRef(false)

  // Track section viewed con IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current || hasTrackedSectionRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({ section_key: 'final_cta' })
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

  const handleMainCTA = () => {
    // Rybbit: signup_started
    trackSignupStarted({ cta_location: 'final_cta' })

    trackCBQLead({
      contentName: 'Final CTA PLG',
      contentCategory: 'CTA',
      value: 50,
    })
    trackCBQCTAClick({
      ctaName: 'Comenzar Trial Final',
      ctaLocation: 'final_cta_section',
    })
    openModal()
  }

  const handleSecondaryCTA = () => {
    trackCBQCTAClick({
      ctaName: 'Ver Demo Final',
      ctaLocation: 'final_cta_section',
    })
    openModal()
  }

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-dark text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-yellow rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-orange rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8"
          >
            <CheckCircle className="w-5 h-5 text-[#4d9863]" />
            <span className="font-semibold">
              500+ restaurantes ya cierran el día con easy order
            </span>
          </motion.div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            ¿Listo para cerrar el día
            <br />
            <span className="text-primary-yellow">en 10 minutos?</span>
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Empieza tu prueba gratis hoy. Sin tarjeta, sin compromiso.
            <br />
            Tu primer reporte puede estar en tu WhatsApp esta noche.
          </p>

          {/* Benefits row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 mb-10"
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="flex items-center gap-2 text-white/90">
                  <Icon className="w-5 h-5 text-primary-yellow" />
                  <span className="text-sm font-medium">{benefit.text}</span>
                </div>
              )
            })}
          </motion.div>

          {/* CTA Único - PLG: Sin fricción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button
              asChild
              size="xl"
              className="bg-white hover:bg-neutral-100 group !text-neutral-900"
            >
              <a href="/auth" onClick={(e) => { e.preventDefault(); handleMainCTA(); }}>
                <Play className="mr-2 w-5 h-5 text-neutral-900" />
                Probar easy order ahora
                <ArrowRight className="ml-2 w-5 h-5 text-neutral-900 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </motion.div>

          {/* Trust elements */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center"
          >
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-primary-yellow text-primary-yellow" />
                ))}
              </div>
              <span className="text-white/80 text-sm">4.9/5 de 500+ restaurantes</span>
            </div>

            {/* Guarantee */}
            <p className="text-sm text-white/60">
              Si en 14 días no te convence, no pagas. Así de simple.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

