'use client'

import { openWhatsApp } from '@/lib/whatsapp'
import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useTranslations } from 'next-intl'
import * as gtag from '@/lib/gtag'
import { redirectToCheckout } from '@/lib/stripe'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import {
    BarChart3,
    Building2,
    Check,
    ChefHat,
    ChevronDown,
    ChevronRight,
    Crown,
    HelpCircle,
    MessageCircle,
    Package,
    Rocket,
    Server,
    Shield,
    Smartphone,
    Sparkles,
    TrendingUp,
    Users,
    Utensils,
    X,
    Zap,
    Plus
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const buildPlans = (t: (k: string) => string) => [
  {
    id: 'free',
    name: t('plans.free.name'),
    price: 0,
    annualPrice: 0,
    description: t('plans.free.description'),
    icon: Sparkles,
    color: 'from-green-500 to-emerald-500',
    popular: false,
    badge: null,
    cta: t('plans.free.cta'),
    ctaTooltip: t('plans.free.ctaTooltip'),
    features: {
      sucursales: '1',
      empleados: '3',
      pos: 'Básico',
      ordenes: '1,000/mes',
      inventario: 'Básico',
      reportes: 'Básicos',
      whatsapp: false,
      api: false,
      soporte: 'Email',
      sla: false,
      empleadoex: 'No',
      sucursalex: 'No',
    },
  },
  {
    id: 'plus',
    name: t('plans.plus.name'),
    price: 349,
    annualPrice: 279,
    description: t('plans.plus.description'),
    icon: TrendingUp,
    color: 'from-primary-yellow to-primary-orange',
    popular: true,
    badge: t('plans.plus.badge'),
    cta: t('plans.plus.cta'),
    ctaTooltip: t('plans.plus.ctaTooltip'),
    features: {
      sucursales: '2',
      empleados: '10',
      pos: 'Completo',
      ordenes: 'Ilimitadas',
      inventario: 'Avanzado',
      reportes: 'Diarios',
      whatsapp: 'Incluido',
      api: false,
      soporte: 'Prioritario',
      sla: false,
      empleadoex: '3 x Compra',
      sucursalex: '1 x Compra',
    },
  },
  {
    id: 'pro',
    name: t('plans.pro.name'),
    price: 899,
    annualPrice: 719,
    description: t('plans.pro.description'),
    icon: Rocket,
    color: 'from-purple-500 to-pink-500',
    popular: false,
    badge: t('plans.pro.badge'),
    cta: t('plans.pro.cta'),
    ctaTooltip: t('plans.pro.ctaTooltip'),
    features: {
      sucursales: '3',
      empleados: '30',
      pos: 'POS + KDS',
      ordenes: 'Ilimitadas',
      inventario: 'Predicción',
      reportes: 'Analytics avanzado',
      whatsapp: 'Bot + IA',
      api: 'Incluida',
      soporte: 'Prioritario',
      sla: false,
      empleadoex: '3 x Compra',
      sucursalex: '1 x Compra',
    },
  },
  {
    id: 'enterprise',
    name: t('plans.enterprise.name'),
    price: null,
    annualPrice: null,
    description: t('plans.enterprise.description'),
    icon: Crown,
    color: 'from-neutral-700 to-neutral-900',
    popular: false,
    badge: null,
    cta: t('plans.enterprise.cta'),
    ctaTooltip: t('plans.enterprise.ctaTooltip'),
    features: {
      sucursales: 'Ilimitadas',
      empleados: 'Ilimitados',
      pos: 'Todas las funciones',
      ordenes: 'Ilimitadas',
      inventario: 'Predicción + Custom',
      reportes: 'Analytics + BI',
      whatsapp: 'Personalizado',
      api: 'Prioritaria',
      soporte: 'Dedicado 24/7',
      sla: '99.9% garantizado',
      empleadoex: 'Ilimitados',
      sucursalex: 'Ilimitados',
    },
  },
];

const buildComparisonFeatures = (t: (k: string) => string) => [
  {
    category: t('comparison.general'),
    icon: Building2,
    features: [
      { name: t('cmp.sucursales.name'), key: 'sucursales', tooltip: t('cmp.sucursales.tooltip') },
      { name: t('cmp.empleados.name'), key: 'empleados', tooltip: t('cmp.empleados.tooltip') },
      { name: t('cmp.pos.name'), key: 'pos', tooltip: t('cmp.pos.tooltip') },
      { name: t('cmp.ordenes.name'), key: 'ordenes', tooltip: t('cmp.ordenes.tooltip') },
    ],
  },
  {
    category: t('comparison.management'),
    icon: Package,
    features: [
      { name: t('cmp.inventario.name'), key: 'inventario', tooltip: t('cmp.inventario.tooltip') },
      { name: t('cmp.reportes.name'), key: 'reportes', tooltip: t('cmp.reportes.tooltip') },
    ],
  },
  {
    category: t('comparison.automation'),
    icon: Zap,
    features: [
      { name: t('cmp.whatsapp.name'), key: 'whatsapp', tooltip: t('cmp.whatsapp.tooltip') },
      { name: t('cmp.api.name'), key: 'api', tooltip: t('cmp.api.tooltip') },
    ],
  },
  {
    category: 'Soporte',
    icon: Shield,
    features: [
      { name: t('cmp.soporte.name'), key: 'soporte', tooltip: t('cmp.soporte.tooltip') },
      { name: t('cmp.sla.name'), key: 'sla', tooltip: t('cmp.sla.tooltip') },
    ],
  },
  {
    category:'Extra',
    icon: Plus,
    features: [
      { name: t('cmp.empleadoex.name'), key: 'empleadoex', tooltip: t('cmp.empleadoex.tooltip') },
      { name: t('cmp.sucursalex.name'), key: 'sucursalex', tooltip: t('cmp.sucursalex.tooltip') },
    
    ],
  }
];

const buildModules = (t: (k: string) => string) => [
  {
    title: t('modules.comensal.title'),
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    features: [
      'Escaneo de QR para acceder al menú',
      'Sesión individual por comensal',
      'Menú digital en tiempo real',
      'Pedidos desde el móvil con instrucciones por producto',
      'Solicitud de asistencia al mesero',
      'Llamado para pago desde el dispositivo',
    ],
  },
  {
    title: t('modules.mesero.title'),
    icon: Utensils,
    color: 'from-orange-500 to-red-500',
    features: [
      'Vista de mesas disponibles/ocupadas',
      'Asignación (ocupar/liberar)',
      'Creación y gestión de pedidos por mesa',
      'Notas y comentarios en los pedidos',
      'Actualización (modificar, cancelar, confirmar)',
      'Ventas de mostrador (sin mesa)',
      'Cierre individual o grupal',
      'Liberación automática de mesa al pagar',
      'Corte de caja (resumen diario)',
      'Roles de cajero/mesero con permisos',
      'Notificaciones en tiempo real',
    ],
  },
  {
    title: t('modules.cocina.title'),
    icon: ChefHat,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Vista de pedidos activos (meseros/comensales)',
      'Estados: pendiente / en preparación / listo',
      'Impresión automática de comandas por pedido o producto',
    ],
  },
  {
    title: t('modules.gestion.title'),
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    features: [
      'Métricas por sucursal: ingresos, pedidos por periodo, ticket promedio',
      'Tabla de ingresos, clientes, ticket promedio por hora',
      'Ingresos por categoría, métodos de pago',
      'Productos más vendidos',
      'Pedidos en tiempo real para monitoreo',
      'Gestión de salas y mesas con mapa visual',
      'Estadísticas de uso de mesas',
      'Descarga de QR por mesa o sucursal',
      'Cajas y cortes de caja con reportes',
      'Asignación de cajas a cajeros',
      'Empleados y roles (altas, bajas, permisos)',
      'Menús: creación/edición completa',
      'Estadísticas avanzadas de productos por fecha',
    ],
  },
];

const buildFaqs = (t: (k: string) => string) => [
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Sí. Los upgrades aplican de inmediato (prorrateo cuando corresponda). Los downgrades aplican al siguiente ciclo.',
  },
  {
    question: '¿Cómo funciona la prueba de 14 días?',
    answer:
      'Acceso completo al plan seleccionado con límites razonables de uso. Puede requerir método de pago. Si no continúas, cancela antes del final de la prueba para evitar cargos.',
  },
  {
    question: '¿Ofrecen reembolsos?',
    answer:
      'En general, no. Podrían otorgarse créditos por SLA en planes con garantía (ver Términos y Condiciones).',
  },
  {
    question: '¿Los precios incluyen impuestos?',
    answer: 'Los precios se muestran en MXN y no incluyen IVA, salvo que se indique lo contrario en la orden de compra.',
  },
  {
    question: '¿Cómo exporto mis datos si cancelo?',
    answer:
      'Desde el panel puedes solicitar exportación. Conservamos/anonimizamos datos conforme a la Política de Privacidad y a la ley aplicable.',
  },
];

export default function PlanesPage() {
  const t = useTranslations('pricingPage')
  const tt = (k: string) => t(k)
  const plans = buildPlans(tt)
  const comparisonFeatures = buildComparisonFeatures(tt)
  const modules = buildModules(tt)
  const faqs = buildFaqs(tt)
  const { openModal } = useAuthModal()
  const router = useRouter()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')
  const [expandedCategory, setExpandedCategory] = useState<string | null>('General')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [showCancelMessage, setShowCancelMessage] = useState(false)

  // Check for success/cancel parameters in URL
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('success') === 'true') {
        setShowSuccessMessage(true)
        // Remove parameter from URL
        window.history.replaceState({}, '', '/precios')
        // Auto hide after 10 seconds
        setTimeout(() => setShowSuccessMessage(false), 10000)
      }
      if (params.get('canceled') === 'true') {
        setShowCancelMessage(true)
        // Remove parameter from URL
        window.history.replaceState({}, '', '/precios')
        // Auto hide after 8 seconds
        setTimeout(() => setShowCancelMessage(false), 8000)
      }
    }
  }, [])

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.price === null) return 'Custom'
    if (plan.price === 0) return '$0'
    const price = billingCycle === 'annual' ? plan.annualPrice : plan.price
    return `$${price}`
  }

  const getSavings = (plan: typeof plans[0]) => {
    if (!plan.price || plan.price === 0) return 0
    return Math.round((plan.price - plan.annualPrice) * 12)
  }

  const handlePlanClick = async (planId: string, planName: string) => {
    // Track analytics
    gtag.event({
      action: 'click_plan_cta',
      category: 'Pricing',
      label: `${planName} - ${billingCycle}`,
      value: plans.find(p => p.id === planId)?.price || 0,
    })

    // Manejar Free y Enterprise
    if (planId === 'free') {
      openModal()
      return
    }

    if (planId === 'enterprise') {
      // Mensaje con Ref EO (fuente/intencion/campana) + evento Contact del pixel.
      openWhatsApp({
        intent: 'plan_enterprise',
        text: 'Hola, me interesa el plan Enterprise',
        source: 'precios_enterprise',
      })
      return
    }

    // Para Plus y Pro, redirigir a Stripe Checkout
    if (planId === 'plus' || planId === 'pro') {
      setLoadingPlan(planId)
      try {
        await redirectToCheckout(
          planId as 'plus' | 'pro',
          billingCycle
        )
      } catch (error) {
        console.error('Error al procesar el pago:', error)
      } finally {
        setLoadingPlan(null)
      }
    }
  }

  return (
    <>
      <Navbar />

      {/* Success Message */}
      <AnimatePresence>
        {showSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
          >
            <div className="bg-success text-white rounded-xl shadow-2xl p-6">
              <div className="flex items-start gap-4">
                <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{t('paymentSuccess')}</h3>
                  <p className="text-white/90 text-sm">
                    Tu suscripción ha sido procesada correctamente. Recibirás un email de confirmación pronto.
                  </p>
                </div>
                <button
                  onClick={() => setShowSuccessMessage(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cancel Message */}
      <AnimatePresence>
        {showCancelMessage && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
          >
            <div className="bg-neutral-800 text-white rounded-xl shadow-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex-shrink-0 mt-0.5 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{t('paymentCancelled')}</h3>
                  <p className="text-white/80 text-sm">
                    No te preocupes, no se realizó ningún cargo. Puedes intentar de nuevo cuando estés listo.
                  </p>
                </div>
                <button
                  onClick={() => setShowCancelMessage(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="bg-white">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
                {t('badge')}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                {t('heroTitleLead')}
                <br />
                <span className="gradient-text">{t('heroTitleHighlight')}</span>
              </h1>
              <p className="text-xl text-neutral-700 mb-8">
                {t('heroSubtitle')}
              </p>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <span
                  className={cn(
                    'font-medium transition-colors text-lg',
                    billingCycle === 'monthly' ? 'text-neutral-900' : 'text-neutral-400'
                  )}
                >
                  Mensual
                </span>
                <button
                  onClick={() => {
                    const newCycle = billingCycle === 'monthly' ? 'annual' : 'monthly'
                    setBillingCycle(newCycle)
                    gtag.event({
                      action: 'toggle_billing',
                      category: 'Pricing',
                      label: newCycle,
                    })
                  }}
                  className="relative w-16 h-8 bg-neutral-200 rounded-full transition-colors data-[checked=true]:bg-gradient-primary"
                  data-checked={billingCycle === 'annual'}
                  aria-label={`Cambiar a facturación ${billingCycle === 'monthly' ? 'anual' : 'mensual'}`}
                >
                  <motion.div
                    animate={{ x: billingCycle === 'annual' ? 32 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
                  />
                </button>
                <span
                  className={cn(
                    'font-medium transition-colors text-lg',
                    billingCycle === 'annual' ? 'text-neutral-900' : 'text-neutral-400'
                  )}
                >
                  Anual
                  <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-success/10 text-success">
                    <Zap className="w-3 h-3 mr-1" />
                    Ahorra 20%
                  </span>
                </span>
              </div>
              <p className="text-sm text-neutral-600">
                Los precios y funciones pueden cambiar. Ver detalles en{' '}
                <Link href="/terminos-condiciones" className="text-primary-orange hover:underline font-semibold">
                  Términos y Condiciones
                </Link>
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {plans.map((plan, index) => {
                const Icon = plan.icon
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={cn(
                      'relative bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300 group flex flex-col h-full',
                      plan.popular && 'ring-2 ring-primary-orange lg:scale-105'
                    )}
                  >
                    {/* Badge */}
                    {plan.badge && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                        <div className="bg-gradient-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                          {plan.badge}
                        </div>
                      </div>
                    )}

                    <div className="p-6 flex flex-col h-full">
                      {/* Plan Icon & Name */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{plan.name}</h3>
                            <p className="text-xs text-neutral-600">{plan.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="mb-6">
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="text-4xl font-bold">{getPrice(plan)}</span>
                          {plan.price !== null && plan.price > 0 && <span className="text-neutral-600">/mes</span>}
                        </div>
                        {billingCycle === 'annual' && plan.price !== null && plan.price > 0 && (
                          <div className="space-y-1">
                            <p className="text-sm text-success font-semibold">
                              Ahorras ${getSavings(plan)}/año
                            </p>
                            <p className="text-xs text-neutral-500">
                              ${plan.annualPrice * 12} facturado anualmente
                            </p>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="relative group/tooltip mb-6">
                        <Button
                          variant={plan.popular ? 'primary' : 'outline'}
                          className="w-full"
                          size="lg"
                          onClick={() => handlePlanClick(plan.id, plan.name)}
                          disabled={loadingPlan === plan.id}
                        >
                          {loadingPlan === plan.id ? t('processing') : plan.cta}
                        </Button>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-neutral-900 text-white text-xs rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                          {plan.ctaTooltip}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-neutral-900"></div>
                        </div>
                      </div>

                      {/* Quick Features */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-neutral-700">
                          <Building2 className="w-4 h-4 text-primary-orange" />
                          <span className="font-medium">{plan.features.sucursales}</span>
                          <span className="text-neutral-500">{t('unitLocations')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-700">
                          <Users className="w-4 h-4 text-primary-orange" />
                          <span className="font-medium">{plan.features.empleados}</span>
                          <span className="text-neutral-500">{t('unitEmployees')}</span>
                        </div>
                        
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Comparison Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-soft overflow-hidden"
            >
              <div className="bg-gradient-primary text-white p-6">
                <h2 className="text-2xl font-bold text-center">{t('comparisonTitle')}</h2>
                <p className="text-center text-white/90 mt-2">
                  {t('comparisonSubtitle')}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-100 border-b-2 border-neutral-200">
                    <tr>
                      <th className="text-left p-4 font-semibold text-neutral-900">{t('colFeature')}</th>
                      {plans.map((plan) => (
                        <th key={plan.id} className="text-center p-4 font-semibold text-neutral-900 min-w-[120px]">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((category, categoryIndex) => {
                      const CategoryIcon = category.icon
                      const isExpanded = expandedCategory === category.category

                      return (
                        <React.Fragment key={category.category}>
                          {/* Category Header */}
                          <tr
                            className="bg-neutral-50 cursor-pointer hover:bg-neutral-100 transition-colors"
                            onClick={() => setExpandedCategory(isExpanded ? null : category.category)}
                          >
                            <td colSpan={5} className="p-4">
                              <div className="flex items-center gap-3">
                                <CategoryIcon className="w-5 h-5 text-primary-orange" />
                                <span className="font-bold text-neutral-900">{category.category}</span>
                                {isExpanded ? (
                                  <ChevronDown className="w-5 h-5 text-neutral-600 ml-auto" />
                                ) : (
                                  <ChevronRight className="w-5 h-5 text-neutral-600 ml-auto" />
                                )}
                              </div>
                            </td>
                          </tr>

                          {/* Category Features */}
                          <AnimatePresence>
                            {isExpanded &&
                              category.features.map((feature, featureIndex) => (
                                <motion.tr
                                  key={feature.key}
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className={cn(
                                    'border-b border-neutral-100',
                                    featureIndex % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'
                                  )}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-2 group/help">
                                      <span className="text-neutral-700">{feature.name}</span>
                                      <div className="relative">
                                        <HelpCircle className="w-4 h-4 text-neutral-400 cursor-help" />
                                        <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-neutral-900 text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover/help:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 max-w-xs">
                                          {feature.tooltip}
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  {plans.map((plan) => {
                                    const value = plan.features[feature.key as keyof typeof plan.features]
                                    const isBoolean = typeof value === 'boolean'

                                    return (
                                      <td key={plan.id} className="p-4 text-center">
                                        {isBoolean ? (
                                          value ? (
                                            <Check className="w-5 h-5 text-success mx-auto" />
                                          ) : (
                                            <X className="w-5 h-5 text-neutral-300 mx-auto" />
                                          )
                                        ) : (
                                          <span className="font-medium text-neutral-900">{value}</span>
                                        )}
                                      </td>
                                    )
                                  })}
                                </motion.tr>
                              ))}
                          </AnimatePresence>
                        </React.Fragment>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="bg-neutral-50 p-6 text-center border-t border-neutral-200">
                <p className="text-sm text-neutral-600">
                  Haz clic en cada categoría para ver todas las características en detalle
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="section-padding bg-neutral-100">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('modulesTitleLead')} <span className="gradient-text">{t('modulesTitleHighlight')}</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Sistema integral para gestionar cada aspecto de tu restaurante
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {modules.map((module, index) => {
                const ModuleIcon = module.icon
                return (
                  <motion.div
                    key={module.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-soft p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${module.color} rounded-lg flex items-center justify-center`}>
                        <ModuleIcon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900">{module.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-neutral-700">
                          <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Detailed Features by Plan */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('detailTitleLead')} <span className="gradient-text">{t('detailTitleHighlight')}</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Package className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Inventario</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Básico (altas/bajas manuales)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus:</span>
                    <span>Avanzado (alertas, mermas, costos)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-purple-600 min-w-[80px]">Pro/Ent:</span>
                    <span>Predicción de stock, reposición sugerida</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Reportes & Analytics</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Reportes básicos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus:</span>
                    <span>Reportes diarios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-purple-600 min-w-[80px]">Pro:</span>
                    <span>Analytics avanzado (cohortes, comparativas, picos horarios)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>BI y tableros personalizados</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Mensajería & Automatización</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus:</span>
                    <span>WhatsApp Bot para pedidos/seguimiento</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-purple-600 min-w-[80px]">Pro:</span>
                    <span>WhatsApp Bot + IA (respuestas automáticas, promociones)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>Flujos custom y plantillas aprobadas</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Soporte</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Email en horario laboral</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus/Pro:</span>
                    <span>Soporte prioritario</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>24/7 con gerente técnico asignado</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Server className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Disponibilidad</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>SLA 99.9% garantizado con créditos de servicio como remedio exclusivo</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-neutral-100">
          <div className="container-custom max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('faqTitleLead')} <span className="gradient-text">{t('faqTitleHighlight')}</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isExpanded = expandedFaq === index
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-soft overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-neutral-50 transition-colors"
                    >
                      <span className="font-semibold text-neutral-900 pr-4">{faq.question}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-primary-orange flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 text-neutral-700">{faq.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gradient-dark text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('helpTitle')}</h2>
              <p className="text-xl text-white/90 mb-8">
                Agenda una llamada con nuestro equipo y te ayudamos a encontrar el plan perfecto para tu restaurante. Sin
                compromiso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppLink
                  intent="asesoria_plan"
                  text="Hola, necesito ayuda para elegir un plan"
                  source="precios_bottom_cta"
                  className={buttonVariants({
                    size: 'lg',
                    className: "bg-white text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                  })}
                  onClick={() => {
                    gtag.event({
                      action: 'click_contact_sales',
                      category: 'Pricing',
                      label: 'Bottom CTA',
                    })
                  }}
                >
                  Hablar con Ventas
                </WhatsAppLink>
                <Link href="/terminos-condiciones">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    Ver Términos y Condiciones
                  </Button>
                </Link>
              </div>

              {/* Trust Elements */}
              <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>{t('help1')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>{t('help2')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>{t('help3')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>{t('help4')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}



