'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Building2, Phone, UtensilsCrossed } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { FEATURES } from '@/config/featureFlags'
import DemoOrderWidget from './DemoOrderWidget'

// Mismo enum que order-demo-requests.validators.js en easyorder-demo-form-service.
const BUSINESS_TYPES = [
  { value: 'restaurante', label: 'Restaurante' },
  { value: 'taqueria', label: 'Taquería' },
  { value: 'cafeteria', label: 'Cafetería' },
  { value: 'pizzeria', label: 'Pizzería' },
  { value: 'bar', label: 'Bar' },
  { value: 'otro', label: 'Otro' },
]

const demoOrderSchema = z.object({
  business_name: z.string().min(2, 'El nombre del negocio debe tener al menos 2 caracteres'),
  business_type: z.string().min(1, 'Selecciona el tipo de negocio'),
  phone: z.string().regex(/^[0-9]{10,}$/, 'El teléfono debe tener al menos 10 dígitos'),
  // Honeypot: campo invisible para personas, si un bot lo llena se descarta en el backend.
  website: z.string().optional(),
})

type DemoOrderFormData = z.infer<typeof demoOrderSchema>

export default function DemoOrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [session, setSession] = useState<{
    businessName: string
    businessType: string
    establishmentId: string
    phone: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DemoOrderFormData>({
    resolver: zodResolver(demoOrderSchema),
  })

  const onSubmit = async (data: DemoOrderFormData) => {
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/demo-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()

      if (!response.ok) {
        setErrorMessage(result.message || 'No se pudo procesar tu solicitud, intenta de nuevo.')
        return
      }

      setSession({
        businessName: data.business_name,
        businessType: data.business_type,
        establishmentId: result.establishment_id,
        phone: data.phone,
      })
    } catch {
      setErrorMessage('No se pudo conectar con el servidor, intenta de nuevo.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (session && FEATURES.asistenteIa) {
    return (
      <DemoOrderWidget
        businessName={session.businessName}
        businessType={session.businessType}
        establishmentId={session.establishmentId}
        phone={session.phone}
        onClose={() => setSession(null)}
      />
    )
  }

  if (session) {
    return (
      <section id="demo-pedido" className="section-padding bg-gradient-dark text-white">
        <div className="container-custom">
          <div className="max-w-xl mx-auto">
            <div
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center space-y-4"
              role="status"
            >
              <h2 className="text-3xl font-bold">Recibimos tus datos</h2>
              <p className="text-lg text-neutral-100/80">
                Gracias, {session.businessName}. Nuestro equipo te contactará al {session.phone}{' '}
                para mostrarte la demo a mano y resolver tus dudas.
              </p>
              <button
                type="button"
                onClick={() => setSession(null)}
                className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all"
              >
                Enviar otra solicitud
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="demo-pedido" className="section-padding bg-gradient-dark text-white">
      <div className="container-custom">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-4">
              {FEATURES.asistenteIa ? 'Prueba un Pedido en Vivo' : 'Agenda una demostración'}
            </h2>
            <p className="text-lg text-neutral-100/80">
              {FEATURES.asistenteIa
                ? 'Dinos tu negocio y habla ahora mismo con nuestro agente de voz, como si fuera tu propio restaurante.'
                : 'Dinos tu negocio y nuestro equipo te contactará para mostrarte easy order a mano.'}
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-medium mb-2">
                <Building2 className="inline w-4 h-4 mr-2" />
                Nombre del negocio*
              </label>
              <input
                {...register('business_name')}
                type="text"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                placeholder="Tacos El Compa"
              />
              {errors.business_name && (
                <p className="text-red-400 text-sm mt-1">{errors.business_name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <UtensilsCrossed className="inline w-4 h-4 mr-2" />
                Tipo de negocio*
              </label>
              <select
                {...register('business_type')}
                defaultValue=""
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-neutral-900 focus:outline-none focus:border-primary-yellow transition-colors cursor-pointer"
              >
                <option value="" disabled className="text-neutral-900 bg-white">
                  Selecciona una opción
                </option>
                {BUSINESS_TYPES.map((type) => (
                  <option key={type.value} value={type.value} className="text-neutral-900 bg-white">
                    {type.label}
                  </option>
                ))}
              </select>
              {errors.business_type && (
                <p className="text-red-400 text-sm mt-1">{errors.business_type.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <Phone className="inline w-4 h-4 mr-2" />
                Teléfono (mín. 10 dígitos)*
              </label>
              <div className="flex">
                <span className="flex items-center px-3 rounded-l-lg bg-white/10 border border-r-0 border-white/20 text-white/70 text-sm select-none">
                  +52
                </span>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-r-lg text-white placeholder-white/50 focus:outline-none focus:border-primary-yellow transition-colors"
                  placeholder="5512345678"
                  maxLength={10}
                />
              </div>
              {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            {/* Honeypot: oculto para personas via CSS, los bots suelen llenarlo igual. */}
            <input
              {...register('website')}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="absolute -left-[9999px] w-px h-px opacity-0"
              aria-hidden="true"
            />

            {errorMessage && <p className="text-red-400 text-sm text-center">{errorMessage}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all disabled:opacity-60"
            >
              {isSubmitting
                ? 'Conectando...'
                : FEATURES.asistenteIa
                  ? 'Hablar con el agente ahora'
                  : 'Quiero que me contacten'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
