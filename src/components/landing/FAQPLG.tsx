'use client'

import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: '¿Qué pasa después de la prueba de 14 días?',
    answer:
      'Al finalizar la prueba, tú decides cómo continuar. Puedes elegir un plan Plus o Pro, o seguir usando el plan Free sin costo. Tu información siempre se conserva y puedes cambiar de plan cuando quieras.',
  },
  {
    question: '¿Necesito tarjeta de crédito para la prueba de 14 días?',
    answer:
      'Puedes empezar sin tarjeta de crédito. Prueba todo durante 14 días, y si te funciona, eliges el plan que mejor se adapte a tu negocio.',
  },
  {
    question: '¿Cuánto tiempo toma configurar easy order?',
    answer:
      'No te preocupes, es más rápido de lo que imaginas. En unos 20 - 30 minutos puedes tener tu cuenta lista. Te guiamos en cada paso para que empieces a vender el mismo día.',
  },
  {
    question: '¿easy order funciona sin internet?',
    answer:
      'Sí. Si se va el internet, puedes seguir tomando pedidos sin problema. Cuando la conexión regresa, todo se actualiza automáticamente. Así no pierdes ventas, incluso en zonas con señal inestable.',
  },
  {
    question: '¿Mis empleados necesitan capacitación?',
    answer:
      'No es necesario. easy order es muy fácil de usar y la mayoría aprende en menos de una hora. Además, tienes tutoriales en video y nuestro equipo está disponible por WhatsApp si necesitan ayuda.',
  },
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Claro que sí. Puedes cambiar de plan en cualquier momento. Los cambios a un plan superior son inmediatos, y si decides bajar, se ajusta en tu próximo pago.',
  },
  {
    question: '¿Qué incluye el plan Free?',
    answer:
      'Con el plan Free puedes empezar sin costo. Incluye una sucursal, hasta 30 órdenes por día, control básico de ventas, 2 usuarios y reportes semanales. Puedes usarlo el tiempo que necesites.',
  },
  {
    question: '¿Cómo recibo el reporte diario?',
    answer:
      'Con los planes Plus o Pro, recibes un resumen automático en tu WhatsApp al cerrar el día. Incluye tus ventas, métodos de pago, productos más vendidos y alertas importantes. Para que cierres el día con tranquilidad.',
  },
  {
    question: '¿Puedo conectar easy order con apps de delivery?',
    answer:
      'Sí, con el plan Pro puedes integrar Uber Eats, Rappi, DiDi Food y más. Todos tus pedidos llegan a un solo lugar, sin importar de dónde vengan. Así mantienes el control incluso en horas de mucho movimiento.',
  },
  {
    question: '¿Qué pasa con mis datos si cancelo?',
    answer:
      'Tu información siempre está segura. Si pasas al plan Free, mantienes acceso a tus datos. Si decides cancelar, puedes exportar todos tus datos. Nunca perdemos tu información sin tu consentimiento.',
  },
]

export default function FAQPLG() {
  const { openModal } = useAuthModal()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding bg-gradient-soft">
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
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Resolvemos tus <span className="gradient-text">dudas</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Todo lo que necesitas saber antes de empezar tu prueba gratis.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-3"
            >
              <button
                onClick={() => toggleQuestion(index)}
                style={{ touchAction: 'manipulation' }}
                className={cn(
                  'w-full text-left bg-white rounded-xl shadow-soft hover:shadow-md transition-all duration-200 p-5 min-h-[56px]',
                  openIndex === index && 'ring-2 ring-primary-orange/20'
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <HelpCircle
                      className={cn(
                        'w-5 h-5 mt-0.5 flex-shrink-0 transition-colors',
                        openIndex === index ? 'text-primary-orange' : 'text-neutral-400'
                      )}
                    />
                    <h3
                      className={cn(
                        'font-semibold transition-colors',
                        openIndex === index ? 'text-primary-orange' : 'text-neutral-900'
                      )}
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform duration-200',
                      openIndex === index && 'rotate-180 text-primary-orange'
                    )}
                  />
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-white rounded-2xl shadow-soft p-8 max-w-2xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-3">¿Listo para empezar?</h3>
            <p className="text-neutral-600 mb-6">
              Prueba easy order gratis y descubre lo fácil que es cerrar el día tranquilo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg">
                <a href="/auth" onClick={(e) => { e.preventDefault(); openModal(); }}>
                  Comenzar Gratis Ahora
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

