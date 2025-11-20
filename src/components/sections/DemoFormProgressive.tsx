'use client'

import { Button } from '@/components/ui/button'
import StepIndicator from '@/components/ui/StepIndicator'
import { submitDemoLead } from '@/lib/demo-form-client'
import type { DemoLeadPayload } from '@/lib/demo-form-client'
import * as gtag from '@/lib/gtag'
import { cn } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import {
    ArrowLeft,
    ArrowRight,
    Building2,
    Check,
    Mail,
    MessageSquare,
    Phone,
    ShieldCheck,
    Sparkles,
    User,
    Users
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

// Validation schemas separados por paso
const step1Schema = z.object({
  fullName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Correo electrónico inválido'),
  phone: z.string().regex(/^[0-9]{10}$/, 'El teléfono debe tener 10 dígitos'),
})

const step2Schema = z.object({
  businessName: z.string().optional(),
  interests: z.object({
    menuDigital: z.boolean(),
    sistemaPOS: z.boolean(),
    deliveryPropio: z.boolean(),
    inventarioAutomatico: z.boolean(),
    reportesAnalytics: z.boolean(),
    reducirNomina: z.boolean(),
  }).optional(),
  referralSource: z.string().optional(),
  monthlyOrders: z.string().optional(),
})

const fullFormSchema = step1Schema.merge(step2Schema)

type Step1Data = z.infer<typeof step1Schema>
type Step2Data = z.infer<typeof step2Schema>
type DemoFormData = z.infer<typeof fullFormSchema>

const DEMO_REDIRECT_BASE_URL =
  process.env.NEXT_PUBLIC_DEMO_URL || 'https://demo.easyorder.mx'

const hasSelectedInterests = (interests?: DemoFormData['interests']) =>
  Boolean(interests && Object.values(interests).some(Boolean))

const formatSelectedInterests = (interests?: DemoFormData['interests']) => {
  if (!interests) return ''

  return Object.entries(interests)
    .filter(([, value]) => Boolean(value))
    .map(([key]) => key)
    .join(',')
}

const referralOptions = [
  { value: 'friend', label: 'Amigo/colega' },
  { value: 'saw-in-action', label: 'Los vi en acción en otro negocio' },
  { value: 'social-media', label: 'Redes sociales' },
  { value: 'google', label: 'Google' },
  { value: 'provider', label: 'Un proveedor me refirió' },
  { value: 'other', label: 'Otro' },
]

const orderRanges = [
  { value: '<100', label: 'Menos de 100' },
  { value: '100-300', label: 'De 100 a 300' },
  { value: '301-400', label: 'De 301 a 400' },
  { value: '401-600', label: 'De 401 a 600' },
  { value: '>600', label: 'Más de 600' },
]

const benefits = [
  { icon: ShieldCheck, text: 'Sin tarjeta de crédito' },
  { icon: Users, text: 'Setup personalizado en 24h' },
  { icon: MessageSquare, text: 'Soporte dedicado' },
]

const formSteps = [
  { title: 'Contacto', description: 'Información básica' },
  { title: 'Detalles', description: 'Sobre tu negocio' },
]

export default function DemoFormProgressive() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<DemoFormData>({
    resolver: zodResolver(fullFormSchema),
    mode: 'onChange',
    defaultValues: {
      interests: {
        menuDigital: false,
        sistemaPOS: false,
        deliveryPropio: false,
        inventarioAutomatico: false,
        reportesAnalytics: false,
        reducirNomina: false,
      },
    },
  })

  const watchedInterests = watch('interests')

  // Navigate to next step
  const handleNextStep = async () => {
    let fieldsToValidate: (keyof DemoFormData)[] = []

    if (currentStep === 1) {
      fieldsToValidate = ['fullName', 'email', 'phone']
    }

    const isValid = await trigger(fieldsToValidate)

    if (isValid) {
      // Track step completion
      gtag.event({
        action: 'form_step_complete',
        category: 'Demo Form',
        label: `Step ${currentStep}`,
        value: currentStep,
      })

      setCurrentStep(prev => prev + 1)
    }
  }

  // Navigate to previous step
  const handlePreviousStep = () => {
    setCurrentStep(prev => prev - 1)

    gtag.event({
      action: 'form_step_back',
      category: 'Demo Form',
      label: `Back from Step ${currentStep}`,
    })
  }

  const onSubmit = async (data: DemoFormData) => {
    setSubmitError(null)
    setIsSubmitting(true)

    const sanitizedInterests = hasSelectedInterests(data.interests)
      ? data.interests
      : undefined

    const payload: DemoLeadPayload = {
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      businessName: data.businessName?.trim() || undefined,
      interests: sanitizedInterests,
      referralSource: data.referralSource?.trim() || undefined,
      monthlyOrders: data.monthlyOrders || undefined,
    }

    const selectedInterests = formatSelectedInterests(data.interests)

    try {
      await submitDemoLead(payload)

      // Track form submission only after API success
      gtag.trackDemoFormSubmit({
        businessName: data.businessName || 'No especificado',
        email: data.email,
        interests: selectedInterests || 'No especificado',
        referral: data.referralSource || 'No especificado',
        orders: data.monthlyOrders || 'No especificado',
      })

      gtag.event({
        action: 'conversion',
        category: 'Demo',
        label: 'Demo Form Submitted - Progressive',
        value: 1,
      })

      const queryParams = new URLSearchParams({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        businessName: data.businessName || '',
        interests: selectedInterests,
        referral: data.referralSource || '',
        orders: data.monthlyOrders || '',
      })

      setIsSuccess(true)

      if (typeof window !== 'undefined') {
        window.location.href = `${DEMO_REDIRECT_BASE_URL}?${queryParams.toString()}`
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No pudimos enviar tu solicitud. Intenta nuevamente en unos minutos.'
      setSubmitError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="demo" className="section-padding bg-gradient-dark text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-white/10 text-primary-yellow rounded-full text-sm font-semibold mb-4">
              DEMO GRATIS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Obtén tu Demo Gratis
            </h2>
            <p className="text-lg text-neutral-100/80 max-w-2xl mx-auto">
              Descubre cómo EasyOrder puede transformar tu restaurante.
              Setup completo en 24 horas, sin compromiso.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-primary-yellow" />
                    <span className="text-sm font-medium">{benefit.text}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12"
          >
            {!isSuccess ? (
              <>
                {/* Step Indicator */}
                <StepIndicator
                  currentStep={currentStep}
                  totalSteps={2}
                  steps={formSteps}
                />

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100"
                  >
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <AnimatePresence mode="wait">
                    {/* STEP 1: Contacto Básico */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="text-center mb-6">
                          <h3 className="text-2xl font-bold mb-2">
                            Cuéntanos sobre ti
                          </h3>
                          <p className="text-white/70">
                            Solo necesitamos 3 datos para comenzar
                          </p>
                        </div>

                        <div className="space-y-4">
                          {/* Full Name */}
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              <User className="inline w-4 h-4 mr-2" />
                              Tu nombre completo*
                            </label>
                            <input
                              {...register('fullName')}
                              type="text"
                              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                              placeholder="Juan Pérez"
                              autoFocus
                            />
                            {errors.fullName && (
                              <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>
                            )}
                          </div>

                          {/* Email */}
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              <Mail className="inline w-4 h-4 mr-2" />
                              Correo electrónico*
                            </label>
                            <input
                              {...register('email')}
                              type="email"
                              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                              placeholder="correo@ejemplo.com"
                            />
                            {errors.email && (
                              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                            )}
                          </div>

                          {/* Phone */}
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              <Phone className="inline w-4 h-4 mr-2" />
                              Teléfono (10 dígitos)*
                            </label>
                            <input
                              {...register('phone')}
                              type="tel"
                              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                              placeholder="5512345678"
                              maxLength={10}
                            />
                            {errors.phone && (
                              <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                            )}
                          </div>
                        </div>

                        {/* Next Button */}
                        <div className="flex justify-end pt-4">
                          <Button
                            type="button"
                            size="lg"
                            onClick={handleNextStep}
                            className="group px-8"
                          >
                            Siguiente
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>

                        {/* Trust indicators */}
                        <div className="flex items-center justify-center gap-4 pt-4 text-xs text-white/50">
                          <div className="flex items-center gap-1">
                            <ShieldCheck className="w-4 h-4" />
                            <span>100% seguro</span>
                          </div>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Check className="w-4 h-4" />
                            <span>Sin spam</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: Calificación y Detalles */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="text-center mb-6">
                          <h3 className="text-2xl font-bold mb-2">
                            Personaliza tu demo
                          </h3>
                          <p className="text-white/70">
                            Ayúdanos a preparar una demo perfecta para ti (opcional)
                          </p>
                        </div>

                        <div className="space-y-6">
                          {/* Business Name */}
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              <Building2 className="inline w-4 h-4 mr-2" />
                              Nombre del negocio
                              <span className="text-white/50 ml-2">(opcional)</span>
                            </label>
                            <input
                              {...register('businessName')}
                              type="text"
                              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                              placeholder="Restaurante El Sabor"
                            />
                          </div>

                          {/* Interests */}
                          <div>
                            <label className="block text-sm font-medium mb-4">
                              <Sparkles className="inline w-4 h-4 mr-2" />
                              ¿En qué estás interesado?
                              <span className="text-white/50 ml-2">(opcional)</span>
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {[
                                { key: 'menuDigital', label: 'Menú Digital QR' },
                                { key: 'sistemaPOS', label: 'Sistema POS completo' },
                                { key: 'deliveryPropio', label: 'Delivery propio' },
                                { key: 'inventarioAutomatico', label: 'Control de inventario automático' },
                                { key: 'reportesAnalytics', label: 'Reportes y analytics en tiempo real' },
                                { key: 'reducirNomina', label: 'Reducir gastos de nómina' },
                              ].map((item) => (
                                <label
                                  key={item.key}
                                  className={cn(
                                    "flex items-center gap-3 p-4 bg-white/5 border rounded-lg cursor-pointer transition-all",
                                    watchedInterests?.[item.key as keyof typeof watchedInterests]
                                      ? "border-primary-yellow bg-white/10"
                                      : "border-white/20 hover:bg-white/10"
                                  )}
                                >
                                  <input
                                    type="checkbox"
                                    {...register(`interests.${item.key}` as `interests.${keyof typeof watchedInterests}`)}
                                    className="sr-only"
                                  />
                                  <div className={cn(
                                    "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                                    watchedInterests?.[item.key as keyof typeof watchedInterests]
                                      ? "bg-primary-yellow border-primary-yellow"
                                      : "border-white/40"
                                  )}>
                                    {watchedInterests?.[item.key as keyof typeof watchedInterests] && (
                                      <Check className="w-3 h-3 text-white" />
                                    )}
                                  </div>
                                  <span className="text-sm font-medium">{item.label}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Referral Source */}
                            <div>
                              <label className="block text-sm font-medium mb-2">
                                ¿Cómo escuchaste de nosotros?
                                <span className="text-white/50 ml-2">(opcional)</span>
                              </label>
                              <select
                                {...register('referralSource')}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-neutral-900 placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2220%22%20height%3d%2220%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%231A1A1A%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-size-[20px] bg-position-[right_12px_center] bg-no-repeat pr-10"
                              >
                                <option value="">Selecciona una opción</option>
                                {referralOptions.map((option) => (
                                  <option key={option.value} value={option.value} className="text-neutral-900 bg-white">
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Monthly Orders */}
                            <div>
                              <label className="block text-sm font-medium mb-2">
                                ¿Cuántos pedidos recibes AL MES?
                                <span className="text-white/50 ml-2">(opcional)</span>
                              </label>
                              <select
                                {...register('monthlyOrders')}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-neutral-900 placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2220%22%20height%3d%2220%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%231A1A1A%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-size-[20px] bg-position-[right_12px_center] bg-no-repeat pr-10"
                              >
                                <option value="">Selecciona una opción</option>
                                {orderRanges.map((range) => (
                                  <option key={range.value} value={range.value} className="text-neutral-900 bg-white">
                                    {range.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center pt-4">
                          <Button
                            type="button"
                            variant="ghost"
                            size="lg"
                            onClick={handlePreviousStep}
                            className="text-white hover:bg-white/10"
                          >
                            <ArrowLeft className="mr-2 w-5 h-5" />
                            Atrás
                          </Button>

                          <Button
                            type="submit"
                            size="xl"
                            disabled={isSubmitting}
                            className="px-12"
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                Procesando...
                              </>
                            ) : (
                              <>
                                Obtener Demo Gratis
                                <ArrowRight className="ml-2 w-5 h-5" />
                              </>
                            )}
                          </Button>
                        </div>

                        {/* Skip option */}
                        <div className="text-center pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="text-xs text-white/50 hover:text-white/80 transition-colors underline"
                          >
                            Omitir y obtener demo ahora
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">¡Solicitud Enviada con Éxito!</h3>
                <p className="text-neutral-100/80 max-w-md mx-auto">
                  Redirigiendo a tu demo personalizada...
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

