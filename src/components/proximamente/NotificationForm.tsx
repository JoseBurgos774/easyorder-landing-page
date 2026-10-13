'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Bell, CheckCircle, Mail, Send, User } from 'lucide-react'
import { useState } from 'react'

export default function NotificationForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    interes: [] as string[],
  })
  const [submitted, setSubmitted] = useState(false)

  const intereses = [
    'GeoInsights',
    'IA Predictiva',
    'Voice Commerce',
    'Análisis de Sentimiento',
    'KDS con IA',
    'Todas las funcionalidades',
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar los datos
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const toggleInteres = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      interes: prev.interes.includes(item)
        ? prev.interes.filter((i) => i !== item)
        : [...prev.interes, item],
    }))
  }

  if (submitted) {
    return (
      <section
        id="notificaciones"
        className="py-12 md:py-16 lg:py-20 bg-gradient-soft"
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-3xl p-12 shadow-soft text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold mb-4">
              ¡Gracias por tu interés!
            </h3>
            <p className="text-lg text-neutral-700 mb-6">
              Te notificaremos cuando estas funcionalidades estén disponibles.
              Revisa tu correo para confirmar tu suscripción.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              variant="secondary"
              size="lg"
            >
              Suscribir otro correo
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="notificaciones" className="py-12 md:py-16 lg:py-20 bg-gradient-soft">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-6 shadow-soft">
                <Bell className="w-4 h-4 text-primary-orange" />
                <span className="text-sm font-semibold">
                  Acceso anticipado
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Sé el primero en{' '}
                <span className="gradient-text">probarlo</span>
              </h2>

              <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                Regístrate para recibir acceso anticipado a las nuevas
                funcionalidades, participar en programas beta y obtener
                descuentos exclusivos.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: '🎯',
                    text: 'Acceso beta a nuevas funcionalidades',
                  },
                  {
                    icon: '💰',
                    text: 'Descuentos exclusivos del 30%',
                  },
                  {
                    icon: '🚀',
                    text: 'Soporte prioritario',
                  },
                  {
                    icon: '📊',
                    text: 'Influye en el desarrollo de features',
                  },
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="text-2xl">{benefit.icon}</div>
                    <span className="text-neutral-700 font-medium">
                      {benefit.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 shadow-soft"
              >
                <h3 className="text-2xl font-bold mb-6">
                  Regístrate aquí
                </h3>

                {/* Nombre */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-neutral-700 mb-2">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) =>
                        setFormData({ ...formData, nombre: e.target.value })
                      }
                      className="w-full pl-11 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-orange focus:outline-none transition-colors"
                      placeholder="Juan Pérez"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-neutral-700 mb-2">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full pl-11 pr-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-orange focus:outline-none transition-colors"
                      placeholder="juan@ejemplo.com"
                    />
                  </div>
                </div>

                {/* Teléfono (opcional) */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-neutral-700 mb-2">
                    Teléfono{' '}
                    <span className="text-neutral-400 font-normal">
                      (opcional)
                    </span>
                  </label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) =>
                      setFormData({ ...formData, telefono: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-primary-orange focus:outline-none transition-colors"
                    placeholder="+52 123 456 7890"
                  />
                </div>

                {/* Intereses */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-neutral-700 mb-3">
                    ¿Qué funcionalidades te interesan?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {intereses.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInteres(item)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          formData.interes.includes(item)
                            ? 'bg-gradient-primary text-white'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <Button type="submit" size="lg" className="w-full">
                  Notificarme
                  <Send className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-xs text-neutral-500 mt-4 text-center">
                  Al registrarte, aceptas recibir correos sobre nuevas
                  funcionalidades y actualizaciones de easy order.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

