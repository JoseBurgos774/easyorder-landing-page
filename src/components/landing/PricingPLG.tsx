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
  Building2,
  Shield,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useTranslations } from 'next-intl'
import { useState, useEffect, useRef } from 'react'

/**
 * Que features de cada plan van marcadas como incluidas (check) y cuales como
 * no incluidas (tache). Los textos viven en messages/*.json bajo `home.pricing.<plan>.featureN`.
 */
const INCLUDED: Record<string, number[]> = {
  free: [0, 1, 2, 3, 4, 5],
  plus: [0, 1, 2, 3, 4, 5, 6, 7],
  pro: [0, 1, 2, 3, 4, 5, 6],
  enterprise: [0, 1, 2, 3, 4, 5, 6],
};

const BADGED = ['free', 'plus', 'pro'];

const planDefs = [
  {
    id: 'free',
    price: 0,
    icon: Sparkles,
    color: 'from-[#4d9863] to-[#4d9863]',
    popular: true,
    annualPrice: null as number | null,
    featureCount: 9,
    note: true,
  },
  {
    id: 'plus',
    price: 349,
    icon: Rocket,
    color: 'from-[#ffc107] to-[#ffc107]',
    popular: false,
    annualPrice: 279,
    featureCount: 8,
    note: true,
  },
  {
    id: 'pro',
    price: 899,
    icon: Building2,
    color: 'from-[#e97a1d] to-[#e97a1d]',
    popular: false,
    annualPrice: 719,
    featureCount: 8,
    note: true,
  },
  {
    id: 'enterprise',
    price: null as number | null,
    icon: Crown,
    color: 'from-[#e95730] to-[#e95730]',
    popular: false,
    annualPrice: null as number | null,
    featureCount: 7,
    note: true,
  },
] as const;

const trustDefs = [
  { icon: Shield, key: 'trust1' },
  { icon: Clock, key: 'trust2' },
  { icon: Zap, key: 'trust3' },
  { icon: Gift, key: 'trust4' },
] as const

export default function PricingPLG() {
  const t = useTranslations('home.pricing')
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

  const getPrice = (plan: (typeof planDefs)[number]) => {
    if (plan.price === null) return 'Custom'
    if (plan.price === 0) return '$0'
    if (billingCycle === 'annual' && plan.annualPrice) {
      return `$${plan.annualPrice}`
    }
    return `$${plan.price}`
  }

  const getSavings = (plan: (typeof planDefs)[number]) => {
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
    const plan = planDefs.find((p) => p.id === planId)
    if (plan && plan.price) {
      const finalPrice = billingCycle === 'annual' && plan.annualPrice ? plan.annualPrice : plan.price
      trackCBQViewContent({
        contentName: `Plan ${t(`${plan.id}.name`)}`,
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
    const plan = planDefs.find((p) => p.id === planId)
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
        contentName: `Plan ${t(`${plan.id}.name`)} Trial PLG`,
        predictedLtv: 4188,
      })

      trackCBQInitiateCheckout({
        contentName: `Plan ${t(`${plan.id}.name`)}`,
        value: finalPrice,
        contentIds: [planId],
        numItems: 1,
        billingCycle: billingCycle,
      })

      setLoadingPlan(planId)
      try {
        trackCBQAddPaymentInfo({
          contentName: `Plan ${t(`${plan.id}.name`)} Checkout PLG`,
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
            {t('badge')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t('titleLead')} <span className="gradient-text">{t('titleHighlight')}</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8">
            {t('subtitle')}
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span
              className={cn(
                'font-medium transition-colors whitespace-nowrap',
                billingCycle === 'monthly' ? 'text-neutral-900' : 'text-neutral-400'
              )}
            >
              {t('monthly')}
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
              {t('annual')}
              <span className="ml-2 text-xs font-bold text-success">{t('save20')}</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {planDefs.map((plan, index) => {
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
                {BADGED.includes(plan.id) && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-[#6dae73] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <Gift className="w-3 h-3" />
                      {t(`${plan.id}.badge`)}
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
                      <h3 className="text-lg font-bold text-neutral-900">{t(`${plan.id}.name`)}</h3>
                      <p className="text-xs text-neutral-500">{t(`${plan.id}.description`)}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{getPrice(plan)}</span>
                      {plan.price !== null && plan.price > 0 && (
                        <span className="text-neutral-500 text-sm">{t('perMonth')}</span>
                      )}
                    </div>
                    {billingCycle === 'annual' && plan.annualPrice && (
                      <p className="text-xs text-success font-medium mt-1">
                        {t('savePerYear', { amount: getSavings(plan) })}
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {Array.from({ length: plan.featureCount }, (_, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        {INCLUDED[plan.id]?.includes(idx) ?? false ? (
                          <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-neutral-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={cn(
                            'text-sm',
                            (INCLUDED[plan.id]?.includes(idx) ?? false) ? 'text-neutral-700' : 'text-neutral-400'
                          )}
                        >
                          {t(`${plan.id}.feature${idx + 1}`)}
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
                      {t('processing')}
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
                        {t(`${plan.id}.cta`)}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                  )}

                  {/* Note */}
                  {plan.note !== null && (
                    <p className="text-xs text-neutral-500 text-center mt-3">{t(`${plan.id}.note`)}</p>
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
          {trustDefs.map((element, index) => {
            const Icon = element.icon
            return (
              <div key={index} className="flex items-center gap-2 text-neutral-600">
                <Icon className="w-5 h-5 text-[#4d9863]" />
                <span className="text-sm font-medium">{t(element.key)}</span>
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
            <h4 className="font-semibold text-neutral-900 mb-2">{t('afterTitle')}</h4>
            <p className="text-neutral-600 text-sm">
              {t('afterText')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

