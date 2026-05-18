'use client'

import { Button } from '@/components/ui/button'
import { trackDemoFormSubmit as trackFBDemoSubmit } from '@/lib/facebook-pixel'
import * as gtag from '@/lib/gtag'
import { cn } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import {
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

// Validation schema
const demoFormSchema = z.object({
  businessName: z.string().min(2, 'El nombre del negocio debe tener al menos 2 caracteres'),
  fullName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone: z.string().regex(/^[0-9]{10,}$/, 'El teléfono debe tener al menos 10 dígitos'),
  email: z.string().email('Correo electrónico inválido'),
  interests: z.object({
    menuDigital: z.boolean(),
    sistemaPOS: z.boolean(),
    deliveryPropio: z.boolean(),
    inventarioAutomatico: z.boolean(),
    reportesAnalytics: z.boolean(),
    reducirNomina: z.boolean(),
  }).refine(data => Object.values(data).some(value => value), {
    message: 'Selecciona al menos un producto de interés',
  }),
  referralSource: z.string().min(1, 'Por favor selecciona cómo nos conociste'),
  monthlyOrders: z.string().min(1, 'Por favor selecciona el rango de pedidos'),
})

type DemoFormData = z.infer<typeof demoFormSchema>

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

export default function DemoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [demoUrl, setDemoUrl] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DemoFormData>({
    resolver: zodResolver(demoFormSchema),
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

  const onSubmit = async (data: DemoFormData) => {
    setIsSubmitting(true)

    // Track form submission in Google Analytics
    gtag.trackDemoFormSubmit({
      businessName: data.businessName,
      email: data.email,
      interests: Object.entries(data.interests)
        .filter(([_, value]) => value)
        .map(([key]) => key)
        .join(','),
      referral: data.referralSource,
      orders: data.monthlyOrders,
    })

    // Also track conversion event
    gtag.event({
      action: 'conversion',
      category: 'Demo',
      label: 'Demo Form Submitted',
      value: 1,
    })
    gtag.trackAdsConversion()

    // Track en Facebook Pixel
    // Los parámetros UTM se capturan automáticamente desde localStorage/sessionStorage
    trackFBDemoSubmit({
      fullName: data.fullName,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      interests: Object.entries(data.interests)
        .filter(([_, value]) => value)
        .map(([key]) => key)
        .join(','),
      monthlyOrders: data.monthlyOrders,
      referralSource: data.referralSource,
    })

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Prepare data for redirect
    const queryParams = new URLSearchParams({
      businessName: data.businessName,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      interests: Object.entries(data.interests)
        .filter(([_, value]) => value)
        .map(([key]) => key)
        .join(','),
      referral: data.referralSource,
      orders: data.monthlyOrders,
    })

    // Save demo URL for later use
    setDemoUrl(`https://demo.easyorder.mx?${queryParams.toString()}`)

    setIsSuccess(true)
    setIsSubmitting(false)
  }

  const watchedInterests = watch('interests')

  return (
    <section id="demo" className="section-padding bg-gradient-dark text-white">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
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
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Business Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Building2 className="inline w-4 h-4 mr-2" />
                      Nombre del negocio*
                    </label>
                    <input
                      {...register('businessName')}
                      type="text"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                      placeholder="Restaurante El Sabor"
                    />
                    {errors.businessName && (
                      <p className="text-red-400 text-sm mt-1">{errors.businessName.message}</p>
                    )}
                  </div>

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
                    />
                    {errors.fullName && (
                      <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Phone className="inline w-4 h-4 mr-2" />
                      Teléfono (mín. 10 dígitos)*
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
                </div>

                {/* Interests */}
                <div>
                  <label className="block text-sm font-medium mb-4">
                    <Sparkles className="inline w-4 h-4 mr-2" />
                    ¿En qué estás interesado?* (Selecciona uno o más)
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
                          watchedInterests[item.key as keyof typeof watchedInterests]
                            ? "border-primary-yellow bg-white/10"
                            : "border-white/20 hover:bg-white/10"
                        )}
                      >
                        <input
                          type="checkbox"
                          {...register(`interests.${item.key as keyof typeof watchedInterests}`)}
                          className="sr-only"
                        />
                        <div className={cn(
                          "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors",
                          watchedInterests[item.key as keyof typeof watchedInterests]
                            ? "bg-primary-yellow border-primary-yellow"
                            : "border-white/40"
                        )}>
                          {watchedInterests[item.key as keyof typeof watchedInterests] && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <span className="text-sm font-medium">{item.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.interests && (
                    <p className="text-red-400 text-sm mt-2">{errors.interests.message}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Referral Source */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ¿Cómo escuchaste de nosotros?*
                    </label>
                    <select
                      {...register('referralSource')}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-neutral-900 placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2220%22%20height%3d%2220%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%231A1A1A%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10"
                    >
                      <option value="" disabled className="text-neutral-900 bg-white">Selecciona una opción</option>
                      {referralOptions.map((option) => (
                        <option key={option.value} value={option.value} className="text-neutral-900 bg-white">
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.referralSource && (
                      <p className="text-red-400 text-sm mt-1">{errors.referralSource.message}</p>
                    )}
                  </div>

                  {/* Monthly Orders */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ¿Cuántos pedidos recibes AL MES?*
                    </label>
                    <select
                      {...register('monthlyOrders')}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-neutral-900 placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2220%22%20height%3d%2220%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%231A1A1A%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10"
                    >
                      <option value="" disabled className="text-neutral-900 bg-white">Selecciona una opción</option>
                      {orderRanges.map((range) => (
                        <option key={range.value} value={range.value} className="text-neutral-900 bg-white">
                          {range.label}
                        </option>
                      ))}
                    </select>
                    {errors.monthlyOrders && (
                      <p className="text-red-400 text-sm mt-1">{errors.monthlyOrders.message}</p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-center pt-4">
                  <Button
                    type="submit"
                    size="xl"
                    disabled={isSubmitting}
                    className="w-full md:w-auto md:px-12"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        <span>Procesando...</span>
                      </>
                    ) : (
                      <>
                        <span>Obtener Demo Gratis</span>
                        <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-neutral-100/60 mt-4 text-center">
                    Al enviar este formulario, aceptas nuestros términos y condiciones.
                  </p>
                </div>
              </form>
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
                <p className="text-neutral-100/80 max-w-md mx-auto mb-8">
                  Nuestro equipo se pondrá en contacto contigo pronto para configurar tu demo personalizada.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={() => window.location.href = '/demo'}
                    className="group"
                  >
                    <span>Probar Demo Local</span>
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => window.location.href = '/'}
                  >
                    Volver al Inicio
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
