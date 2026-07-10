'use client'

import { Button } from '@/components/ui/button'
import {
  trackCBQAddPaymentInfo,
  trackCBQBillingCycleChange,
  trackCBQContact,
  trackCBQInitiateCheckout,
  trackCBQLead,
  trackCBQStartTrial,
  trackCBQViewContent,
} from '@/lib/signals-gateway'
import { trackSignupStarted, trackLandingSectionViewed, trackFeatureUsed } from '@/lib/rybbit-tracking'
import { redirectToCheckout } from '@/lib/stripe'
import { cn } from '@/lib/utils'
import { openWhatsApp } from '@/lib/whatsapp'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Clock,
  Crown,
  Gift,
  Rocket,
  Shield,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useState, useEffect, useRef } from 'react'

const plans = [
  {
    id: 'free',
    name: 'Free',
    description: 'Empieza ahora, sin compromiso',
    price: 0,
    icon: Sparkles,
    color: 'from-[#4d9863] to-[#4d9863]',
    popular: true,
    badge: 'EMPIEZA GRATIS',
    cta: 'Comenzar Ahora',
    features: [
      { text: '1 sucursal', included: true },
      { text: '1000 órdenes/mes', included: true },
      { text: 'Sistema de punto de venta básico', included: true },
      { text: 'Reporte semanal', included: true },
      { text: '2 usuarios', included: true },
      { text: 'Control de inventario basico', included: true },
      { text: 'Metricas diarias', included: false },
      { text: 'Alertas automáticas', included: false },
      { text: 'WhatsApp Bot', included: false },
    ],
    note: 'Es Gratis, para siempre',
  },
  {
    id: 'plus',
    name: 'Plus',
    description: 'El favorito de los restaurantes',
    price: 349,
    annualPrice: 279,
    icon: TrendingUp,
    color: 'from-[#ffc107] to-[#ffc107]',
    popular: true,
    badge: '14 DÍAS GRATIS',
    cta: 'Comenzar prueba gratis',
    features: [
      { text: '2 sucursales', included: true },
      { text: 'Órdenes ilimitadas', included: true },
      { text: 'Sistema de punto de venta completo', included: true },
      { text: 'Cierre diario + reporte', included: true },
      { text: '10 usuarios', included: true },
      { text: 'Alertas automáticas', included: true },
      { text: 'WhatsApp Bot', included: true },
      { text: 'Soporte prioritario', included: true },
    ],
    note: 'Todas las funciones que necesitas para controlar tu negocio',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para negocios en crecimiento',
    price: 899,
    annualPrice: 719,
    icon: Rocket,
    color: 'from-[#e97a1d] to-[#e97a1d]',
    popular: false,
    badge: '7 DÍAS GRATIS',
    cta: 'Comenzar prueba gratis',
    features: [
      { text: '3 sucursales', included: true },
      { text: 'Órdenes ilimitadas', included: true },
      { text: 'Control de cocina en tiempo real', included: true },
      { text: 'Reportes y métricas avanzados', included: true },
      { text: '30 usuarios', included: true },
      { text: 'Detección de irregularidades', included: true },
      { text: 'WhatsApp Bot + IA', included: true },
      { text: 'Integraciones delivery', included: true },
    ],
    note: 'Todo lo de Plus + herramientas avanzadas',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Solución personalizada',
    price: null,
    icon: Crown,
    color: 'from-[#e95730] to-[#e95730]',
    popular: false,
    badge: null,
    cta: 'Contactar Ventas',
    features: [
      { text: 'Sucursales ilimitadas', included: true },
      { text: 'Todo ilimitado', included: true },
      { text: 'Sistema con disponibilidad garantizada', included: true },
      { text: 'Soporte 24/7 dedicado', included: true },
      { text: 'Te dejamos listo para operar', included: true },
      { text: 'Integraciones a medida', included: true },
      { text: 'Servidor dedicado', included: true },
      { text: 'Conexión con tus sistemas', included: true },
    ],
    note: 'Para cadenas y franquicias',
  },
]

const trustElements = [
  { icon: Shield, text: 'Sin tarjeta para trial' },
  { icon: Clock, text: 'Cancela cuando quieras' },
  { icon: Zap, text: 'Configuración en 24h' },
  { icon: Gift, text: 'Migración gratis' },
]

export default function PricingPLG() {
  const { openModal } = useAuthModal()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasTrackedSectionRef = useRef(false)

  // Track section viewed con IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current || hasTrackedSectionRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({ section_key: 'pricing' })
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

  const getPrice = (plan: (typeof plans)[0]) => {
    if (plan.price === null) return 'Custom'
    if (plan.price === 0) return '$0'
    if (billingCycle === 'annual' && plan.annualPrice) {
      return `$${plan.annualPrice}`
    }
    return `$${plan.price}`
  }

  const getSavings = (plan: (typeof plans)[0]) => {
    if (!plan.price || !plan.annualPrice) return 0
    return Math.round((plan.price - plan.annualPrice) * 12)
  }

  const handleBillingToggle = () => {
    const newCycle = billingCycle === 'monthly' ? 'annual' : 'monthly'
    setBillingCycle(newCycle)
    
    // Rybbit: feature_used (pricing toggle)
    trackFeatureUsed({ 
      feature_key: newCycle === 'monthly' ? 'pricing_toggle_monthly' : 'pricing_toggle_yearly',
      context: 'pricing'
    })
    
    trackCBQBillingCycleChange(newCycle)
  }

  const handlePlanHover = (planId: string) => {
    const plan = plans.find((p) => p.id === planId)
    if (plan && plan.price) {
      const finalPrice = billingCycle === 'annual' && plan.annualPrice ? plan.annualPrice : plan.price
      trackCBQViewContent({
        contentName: `Plan ${plan.name}`,
        contentCategory: 'Pricing Plan PLG',
        contentType: 'product',
        value: finalPrice,
        contentIds: [planId],
      })
    }
  }

  const getPlanHref = (planId: string) => {
    if (planId === 'free') return '/auth'
    if (planId === 'enterprise') return 'https://wa.me/526672729302?text=Hola,%20me%20interesa%20el%20plan%20Enterprise'
    return '/precios'
  }

  const handlePlanClick = async (planId: string) => {
    const plan = plans.find((p) => p.id === planId)
    if (!plan) return

    // Free plan → Demo
    if (planId === 'free') {
      // Rybbit: signup_started
      trackSignupStarted({ cta_location: 'pricing' })

      trackCBQLead({
        contentName: 'Free Plan Selected PLG',
        contentCategory: 'Pricing',
        value: 0,
      })
      openModal()
      return
    }

    // Enterprise → Contact
    if (planId === 'enterprise') {
      // Rybbit: feature_used (WhatsApp contact)
      trackFeatureUsed({ feature_key: 'whatsapp_contact', context: 'pricing_enterprise' })

      trackCBQContact({
        contentName: 'Enterprise Sales Contact PLG',
        contactMethod: 'email',
        value: 200,
        source: 'pricing_plg',
      })
      // Mensaje dinamico (fuente + intencion) y evento Contact del pixel.
      openWhatsApp({
        intent: 'plan_enterprise',
        text: 'Hola, me interesa el plan Enterprise',
        source: 'pricing_enterprise',
      })
      return
    }

    // Plus/Pro → Stripe Checkout
    if (planId === 'plus' || planId === 'pro') {
      const finalPrice = billingCycle === 'annual' && plan.annualPrice ? plan.annualPrice : plan.price!

      trackCBQStartTrial({
        contentName: `Plan ${plan.name} Trial PLG`,
        predictedLtv: 4188,
      })

      trackCBQInitiateCheckout({
        contentName: `Plan ${plan.name}`,
        value: finalPrice,
        contentIds: [planId],
        numItems: 1,
        billingCycle: billingCycle,
      })

      setLoadingPlan(planId)
      try {
        trackCBQAddPaymentInfo({
          contentName: `Plan ${plan.name} Checkout PLG`,
          value: finalPrice,
        })
        await redirectToCheckout(planId as 'plus' | 'pro', billingCycle)
      } catch (error) {
        console.error('Error al procesar el pago:', error)
      } finally {
        setLoadingPlan(null)
      }
    }
  }

  return (
    <section ref={sectionRef} id="precios" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-[#eaf6ee] text-[#4d9863] rounded-full text-sm font-semibold mb-4">
            Prueba gratis de 14 días
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Prueba <span className="gradient-text">sin compromiso</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8">
            Disfruta 14 días con todas las funciones. Al finalizar la prueba, puedes seguir en el plan Free sin costo.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span
              className={cn(
                'font-medium transition-colors whitespace-nowrap',
                billingCycle === 'monthly' ? 'text-neutral-900' : 'text-neutral-400'
              )}
            >
              Plan mensual
            </span>
            <button
              onClick={handleBillingToggle}
              className={cn(
                "relative inline-flex items-center w-14 h-8 rounded-full transition-colors flex-shrink-0",
                billingCycle === 'monthly' ? 'bg-neutral-200' : 'bg-[#4d9863]'
              )}
              data-checked={billingCycle === 'annual'}
              aria-label={`Cambiar a facturación ${billingCycle === 'monthly' ? 'anual' : 'mensual'}`}
            >
              <motion.div
                animate={{ x: billingCycle === 'annual' ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute w-6 h-6 bg-white rounded-full shadow-md"
                style={{ left: '4px' }}
              />
            </button>
            <span
              className={cn(
                'font-medium transition-colors whitespace-nowrap',
                billingCycle === 'annual' ? 'text-neutral-900' : 'text-neutral-400'
              )}
            >
              Plan anual
              <span className="ml-2 text-xs font-bold text-success">Ahorra 20%</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => handlePlanHover(plan.id)}
                className={cn(
                  'relative bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300 flex flex-col h-full',
                  plan.popular && 'ring-2 ring-primary-orange scale-[1.02]'
                )}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-[#6dae73] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <Gift className="w-3 h-3" />
                      {plan.badge}
                    </div>
                  </div>
                )}

                <div className="p-6 flex flex-col h-full">
                  {/* Plan header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center',
                        plan.color
                      )}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-neutral-900">{plan.name}</h3>
                      <p className="text-xs text-neutral-500">{plan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{getPrice(plan)}</span>
                      {plan.price !== null && plan.price > 0 && (
                        <span className="text-neutral-500 text-sm">/mes</span>
                      )}
                    </div>
                    {billingCycle === 'annual' && plan.annualPrice && (
                      <p className="text-xs text-success font-medium mt-1">
                        Ahorras ${getSavings(plan)}/año
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        {feature.included ? (
                          <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-neutral-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={cn(
                            'text-sm',
                            feature.included ? 'text-neutral-700' : 'text-neutral-400'
                          )}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  {loadingPlan === plan.id ? (
                    <Button
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                      size="lg"
                      disabled
                    >
                      Procesando...
                    </Button>
                  ) : (
                    <Button
                      asChild
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                      size="lg"
                    >
                      <a
                        href={getPlanHref(plan.id)}
                        onClick={(e) => { e.preventDefault(); handlePlanClick(plan.id); }}
                        {...(plan.id === 'enterprise' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {plan.cta}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  )}

                  {/* Note */}
                  {plan.note && (
                    <p className="text-xs text-neutral-500 text-center mt-3">{plan.note}</p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-6 md:gap-10"
        >
          {trustElements.map((element, index) => {
            const Icon = element.icon
            return (
              <div key={index} className="flex items-center gap-2 text-neutral-600">
                <Icon className="w-5 h-5 text-[#4d9863]" />
                <span className="text-sm font-medium">{element.text}</span>
              </div>
            )
          })}
        </motion.div>

        {/* Downgrade notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="bg-neutral-50 rounded-xl p-6 text-center">
            <h4 className="font-semibold text-neutral-900 mb-2">¿Qué pasa después de la prueba?</h4>
            <p className="text-neutral-600 text-sm">
              Al finalizar los 14 días, tu cuenta continúa en el plan Free sin costo. Puedes cambiar a Plus o Pro en cualquier momento.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

