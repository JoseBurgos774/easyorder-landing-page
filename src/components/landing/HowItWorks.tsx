'use client'

import { Button } from '@/components/ui/button'
import { trackCBQCTAClick, trackCBQCustomEvent } from '@/lib/signals-gateway'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  ChefHat,
  ClipboardList,
  Clock,
  MessageSquare,
  Moon,
  QrCode,
  Settings,
} from 'lucide-react'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    number: '01',
    title: 'Crea tu menú',
    subtitle: 'En minutos',
    description: 'Elige tu tipo de negocio y carga tu menú con plantillas pre-diseñadas. Listo para recibir pedidos.',
    icon: Settings,
    color: 'bg-[#ffc107]',
    details: ['Plantilla por giro', 'Menú pre-cargado', 'Personaliza precios'],
  },
  {
    number: '02',
    title: 'Comparte tu link',
    subtitle: 'QR o WhatsApp',
    description: 'Genera tu código QR o link de WhatsApp. Compártelo con tus clientes.',
    icon: QrCode,
    color: 'bg-[#e95730]',
    details: ['Código QR por mesa', 'Link de WhatsApp', 'Compártelo en redes'],
  },
  {
    number: '03',
    title: 'Recibe pedidos',
    subtitle: 'Y cierra tranquilo',
    description: 'Los pedidos llegan automáticamente. Cierra el día con 3 clics y recibe tu reporte.',
    icon: ClipboardList,
    color: 'bg-[#6dae73]',
    details: ['Pedidos en tiempo real', 'Cierre automático', 'Reporte al WhatsApp'],
  },
]

export default function HowItWorks() {
  const { openModal } = useAuthModal()
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [hasMounted, setHasMounted] = useState(false)
  const hasTracked = useRef(false)

  // Prevent hydration mismatch by only enabling animations after mount
  useEffect(() => {
    setHasMounted(true)
  }, [])

  // Track section view when visible
  useEffect(() => {
    if (!hasMounted || hasTracked.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasTracked.current) {
          hasTracked.current = true
          trackCBQCustomEvent('PLGHowItWorksViewed', {
            step_visible: 'all',
          })
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasMounted])

  const handleCTAClick = () => {
    trackCBQCTAClick({
      ctaName: 'Probar Ahora - How It Works',
      ctaLocation: 'how_it_works_section',
    })
    openModal()
  }

  return (
    <section id="como-funciona" ref={sectionRef} className="section-padding bg-gradient-soft">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            ASÍ FUNCIONA
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            De caos a control en{' '}
            <span className="gradient-text">3 pasos</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Configuración completa en menos de 24 horas. Tu primer cierre del día, hoy mismo.
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block mb-16">
          {/* Progress bar */}
          <div className="relative mb-12">
            <div className="absolute top-6 left-0 right-0 h-1 bg-neutral-200 rounded-full" />
            <motion.div
              className="absolute top-6 left-0 h-1 bg-gradient-primary rounded-full"
              initial={false}
              animate={{ width: hasMounted ? `${((activeStep + 1) / steps.length) * 100}%` : '0%' }}
              transition={{ duration: 0.5 }}
            />

            {/* Step indicators */}
            <div className="relative flex justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = index <= activeStep
                return (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      'flex flex-col items-center group transition-opacity duration-300',
                      hasMounted ? 'opacity-100' : 'opacity-0'
                    )}
                    style={{
                      transitionDelay: hasMounted ? `${index * 100}ms` : '0ms',
                    }}
                  >
                    <div
                      className={cn(
                        'w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 mb-3',
                        isActive
                          ? `bg-gradient-to-br ${step.color} text-white shadow-lg`
                          : 'bg-white text-neutral-400 border-2 border-neutral-200 group-hover:border-primary-orange'
                      )}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={cn(
                        'text-sm font-semibold transition-colors',
                        isActive ? 'text-neutral-900' : 'text-neutral-500'
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="text-xs text-neutral-400">{step.subtitle}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active step detail card */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-soft p-8 max-w-3xl mx-auto"
          >
            <div className="flex items-start gap-6">
              <div
                className={cn(
                  'w-16 h-16 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0',
                  steps[activeStep].color
                )}
              >
                {(() => {
                  const Icon = steps[activeStep].icon
                  return <Icon className="w-8 h-8 text-white" />
                })()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold gradient-text">
                    {steps[activeStep].number}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-neutral-900">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-sm text-primary-orange font-medium">
                      {steps[activeStep].subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-neutral-600 mb-4">{steps[activeStep].description}</p>
                <div className="flex flex-wrap gap-2">
                  {steps[activeStep].details.map((detail, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 bg-[#eaf6ee] rounded-full px-3 py-1 text-sm text-neutral-700"
                    >
                      <CheckCircle className="w-4 h-4 text-success" style={{ color: '#4d9863' }} />
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-4"
              >
                {/* Line connector */}
                {index < steps.length - 1 && (
                  <div className="absolute left-5 top-14 w-0.5 h-[calc(100%-1rem)] bg-neutral-200" />
                )}

                {/* Step icon */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center flex-shrink-0 z-10',
                    step.color
                  )}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-bold gradient-text">{step.number}</span>
                    <h3 className="text-lg font-bold text-neutral-900">{step.title}</h3>
                  </div>
                  <p className="text-sm text-primary-orange font-medium mb-2">{step.subtitle}</p>
                  <p className="text-neutral-600 text-sm mb-3">{step.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.details.map((detail, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 bg-[#eaf6ee] rounded-full px-2 py-1 text-xs text-neutral-700"
                      >
                        <CheckCircle className="w-3 h-3 text-success" style={{ color: '#4d9863' }} />
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Time indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8"
        >
          <div className="flex items-center gap-2 text-neutral-600">
            <Clock className="w-5 h-5 text-primary-orange" />
            <span>
              <span className="font-semibold text-neutral-900">Setup:</span> 20-30 min
            </span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-neutral-300" />
          <div className="flex items-center gap-2 text-neutral-600">
            <MessageSquare className="w-5 h-5 text-primary-orange" />
            <span>
              <span className="font-semibold text-neutral-900">Primer cierre:</span> Hoy mismo
            </span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-neutral-300" />
          <div className="flex items-center gap-2 text-neutral-600">
            <CheckCircle className="w-5 h-5 text-success" style={{ color: '#4d9863' }} />
            <span>
              <span className="font-semibold text-neutral-900">Guías:</span> Tutoriales interactivos
            </span>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Button asChild size="xl" className="group">
            <a href="/auth" onClick={(e) => { e.preventDefault(); handleCTAClick(); }}>
              Comenzar Gratis
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

