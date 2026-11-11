'use client'

/**
 * Componente heredado (home antiguo).
 *
 * 2026-10-26: esta era la última lista de precios escrita en el código. La página
 * que lo monta (`/deprecated`) está REDIRIGIDA a `/precios` en `next.config.mjs`, así
 * que este componente ya no se renderiza en ninguna URL pública. Los montos de abajo
 * NO son fuente de nada: los precios viven en la tabla `planes` de easyorder-core y
 * la landing los pide por `/api/planes` (ver `src/lib/stripe.ts`).
 *
 * Se conserva (no se borra) por la regla del repo de no eliminar archivos.
 */

import { openWhatsApp } from '@/lib/whatsapp'
import WhatsAppLink from '@/components/shared/WhatsAppLink'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import * as gtag from '@/lib/gtag'
import {
  trackCBQAddPaymentInfo,
  trackCBQBillingCycleChange,
  trackCBQContact,
  trackCBQInitiateCheckout,
  trackCBQLead,
  trackCBQStartTrial,
  trackCBQViewContent
} from '@/lib/signals-gateway'
import { redirectToCheckout } from '@/lib/stripe'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Check, Crown, Rocket, Sparkles, TrendingUp, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfecto para empezar',
    icon: Sparkles,
    color: 'from-green-500 to-emerald-500',
    features: [
      { text: '1 sucursal', included: true },
      { text: '3 empleados', included: true },
      { text: 'POS básico', included: true },
      { text: '30 órdenes/día', included: true },
      { text: '1 usuario administrador', included: true },
      { text: 'Soporte por email', included: true },
      { text: 'Reportes básicos', included: true },
      // { text: 'Inventario avanzado', included: false },
      { text: 'WhatsApp Bot', included: false },
      { text: 'Integraciones delivery', included: false },
    ],
    cta: 'Comenzar Gratis',
    popular: false,
  },
  {
    name: 'Plus',
    price: 349,
    description: 'El favorito de los restaurantes',
    icon: TrendingUp,
    color: 'from-primary-yellow to-primary-orange',
    features: [
      { text: '2 sucursales', included: true },
      { text: '10 empleados', included: true },
      { text: 'POS completo', included: true },
      { text: 'Órdenes ilimitadas', included: true },
      // { text: 'Inventario avanzado', included: true },
      { text: 'Reportes diarios', included: true },
      { text: 'WhatsApp Bot incluido', included: true },
      { text: 'Soporte prioritario', included: true },
      { text: 'Integraciones delivery', included: false },
    ],
    cta: 'Empezar Prueba de 14 días',
    popular: true,
  },
  {
    name: 'Pro',
    price: 899,
    description: 'Para negocios en crecimiento',
    icon: Rocket,
    color: 'from-purple-500 to-pink-500',
    features: [
      { text: '3 sucursales', included: true },
      { text: '30 empleados', included: true },
      { text: 'POS + KDS', included: true },
      { text: 'Órdenes ilimitadas', included: true },
      // { text: 'Inventario con predicción', included: true },
      { text: 'Analytics avanzado', included: true },
      { text: 'WhatsApp Bot + IA', included: true },
      { text: 'Integraciones delivery', included: true },
      { text: 'API externa', included: true },
    ],
    cta: 'Empezar Prueba de 14 días',
    popular: false,
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'Soluciones a medida',
    icon: Crown,
    color: 'from-neutral-700 to-neutral-900',
    features: [
      { text: 'Sucursales ilimitadas', included: true },
      { text: 'Empleados ilimitados', included: true },
      // { text: 'Todas las características', included: true },
      { text: 'SLA 99.9% garantizado', included: true },
      { text: 'Soporte dedicado 24/7', included: true },
      { text: 'Onboarding personalizado', included: true },
      { text: 'Integraciones custom', included: true },
      { text: 'Servidor dedicado', included: true },
      { text: 'Backup automático', included: true },
      { text: 'Personalización completa', included: true },
    ],
    cta: 'Contactar Ventas',
    popular: false,
  },
]

export default function Pricing() {
  const { openModal } = useAuthModal()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const router = useRouter()

  const getPrice = (price: number | null) => {
    if (price === null) return 'Custom'
    if (price === 0) return '$0'
    if (billingCycle === 'annual') {
      return `$${Math.round(price * 0.8)}`
    }
    return `$${price}`
  }

  const handlePlanClick = async (planName: string) => {
    const plan = plans.find(p => p.name === planName)

    // Track analytics
    gtag.trackPricingClick(planName)
    gtag.event({
      action: 'select_content',
      category: 'Pricing',
      label: `Plan ${planName}`,
      value: plan?.price || 0,
    })

    // Manejar Free y Enterprise
    if (planName === 'Free') {
      // Track Lead para plan Free
      trackCBQLead({
        contentName: 'Free Plan Selected',
        contentCategory: 'Pricing',
        value: 0
      })

      // Abrir modal de registro PLG
      openModal()
      return
    }

    if (planName === 'Enterprise') {
      // Track Contact de alto valor
      trackCBQContact({
        contentName: 'Enterprise Sales Contact',
        contactMethod: 'email',
        value: 200,
        source: 'pricing_section'
      })

      // Mensaje con Ref EO (fuente/intencion/campana) + evento Contact del pixel.
      openWhatsApp({
        intent: 'plan_enterprise',
        text: 'Hola, me interesa el plan Enterprise',
        source: 'pricing_section_enterprise',
      })
      return
    }

    // Para Plus y Pro, redirigir a Stripe Checkout
    if (planName === 'Plus' || planName === 'Pro') {
      const price = plan?.price || 0
      const finalPrice = billingCycle === 'annual' ? Math.round(price * 0.8) : price

      // Track StartTrial si tiene prueba gratuita
      if (plan?.cta.includes('Prueba')) {
        trackCBQStartTrial({
          contentName: `Plan ${planName} Trial`,
          predictedLtv: 4188
        })
      }

      // Track InitiateCheckout
      trackCBQInitiateCheckout({
        contentName: `Plan ${planName}`,
        value: finalPrice,
        contentIds: [planName.toLowerCase()],
        numItems: 1,
        billingCycle: billingCycle
      })

      setLoadingPlan(planName)
      try {
        // Track AddPaymentInfo antes de redirigir a Stripe
        trackCBQAddPaymentInfo({
          contentName: `Plan ${planName} Checkout`,
          value: finalPrice
        })

        await redirectToCheckout(
          planName.toLowerCase() as 'plus' | 'pro',
          billingCycle
        )
      } catch (error) {
        console.error('Error al procesar el pago:', error)
      } finally {
        setLoadingPlan(null)
      }
    }
  }

  const handlePlanHover = (planName: string) => {
    const plan = plans.find(p => p.name === planName)
    if (plan && plan.price) {
      const finalPrice = billingCycle === 'annual' ? Math.round(plan.price * 0.8) : plan.price

      // Track ViewContent cuando hacen hover
      trackCBQViewContent({
        contentName: `Plan ${planName} Hover`,
        contentCategory: 'Pricing',
        value: finalPrice
      })
    }
  }

  const handleBillingToggle = () => {
    const newCycle = billingCycle === 'monthly' ? 'annual' : 'monthly'
    setBillingCycle(newCycle)

    // Track cambio de ciclo de facturación
    trackCBQBillingCycleChange(newCycle)
  }

  return (
    <section id="precios" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            PRECIOS TRANSPARENTES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Planes que crecen
            <br />
            <span className="gradient-text">con tu negocio</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8">
            Sin letras chicas, sin comisiones ocultas. Precios claros y justos
            para cada etapa de tu restaurante.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={cn(
              "font-medium transition-colors",
              billingCycle === 'monthly' ? 'text-neutral-900' : 'text-neutral-400'
            )}>
              Mensual
            </span>
            <button
              onClick={handleBillingToggle}
              className="relative w-16 h-8 bg-neutral-200 rounded-full transition-colors data-[checked=true]:bg-gradient-primary"
              data-checked={billingCycle === 'annual'}
            >
              <motion.div
                animate={{ x: billingCycle === 'annual' ? 32 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
              />
            </button>
            <span className={cn(
              "font-medium transition-colors",
              billingCycle === 'annual' ? 'text-neutral-900' : 'text-neutral-400'
            )}>
              Anual
              <span className="ml-2 text-xs font-bold text-success">Ahorra 20%</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => handlePlanHover(plan.name)}
                className={cn(
                  "relative bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300",
                  plan.popular && "ring-2 ring-primary-orange scale-105"
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-gradient-primary text-white text-sm font-bold px-4 py-1 rounded-full">
                      MÁS POPULAR
                    </div>
                  </div>
                )}

                <div className="p-6">
                  {/* Plan Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 bg-gradient-to-br ${plan.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      <p className="text-xs text-neutral-600">{plan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">
                        {getPrice(plan.price)}
                      </span>
                      {plan.price !== null && plan.price > 0 && (
                        <span className="text-neutral-600">/mes</span>
                      )}
                    </div>
                    {billingCycle === 'annual' && plan.price !== null && plan.price > 0 && (
                      <p className="text-sm text-success mt-1">
                        Ahorras ${Math.round(plan.price * 0.2 * 12)}/año
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-neutral-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={cn(
                          "text-sm",
                          feature.included ? "text-neutral-700" : "text-neutral-400"
                        )}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    className="w-full h-auto py-3 px-4"
                    size="lg"
                    onClick={() => handlePlanClick(plan.name)}
                    disabled={loadingPlan === plan.name}
                  >
                    <span className="text-center break-words">
                      {loadingPlan === plan.name ? 'Procesando...' : plan.cta}
                    </span>
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-soft rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold mb-4">
              ¿No estás seguro qué plan elegir?
            </h3>
            <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
              Agenda una llamada con nuestro equipo y te ayudamos a encontrar
              el plan perfecto para tu restaurante. Sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppLink
                intent="plan_enterprise"
                text="Hola, me interesa el plan Enterprise"
                source="pricing_section_bottom_cta"
                className={buttonVariants({ size: 'lg', className: "whitespace-nowrap cursor-pointer" })}
              >
                Hablar con Ventas
              </WhatsAppLink>
              <Button variant="secondary" size="lg" className="h-auto py-3" onClick={() => router.push('/precios')}>
                <span className="hidden md:inline">Comparar Planes en Detalle</span>
                <span className="md:hidden">Comparar Planes</span>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Trust Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-neutral-600"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-success" />
            <span>Cancela cuando quieras</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-success" />
            <span>Sin contratos forzosos</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-success" />
            <span>Migración gratuita</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-success" />
            <span>Soporte incluido</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
