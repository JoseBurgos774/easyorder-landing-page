'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const faqs = [
  {
    question: '¿Qué pasa después del trial de 14 días?',
    answer:
      'Si decides continuar, eliges tu plan y sigues usando todas las funciones. Si no pagas, tu cuenta baja automáticamente a Free. No pierdes tus datos, solo las funciones premium como cierre diario completo, alertas y WhatsApp Bot. Puedes volver a Plus o Pro cuando quieras.',
  },
  {
    question: '¿Necesito tarjeta de crédito para el trial?',
    answer:
      'No. El trial de 14 días es completamente gratis y sin tarjeta. Solo la necesitarás si decides continuar con Plus o Pro después del periodo de prueba.',
  },
  {
    question: '¿Cuánto tiempo toma configurar easy order?',
    answer:
      'El setup completo toma 20-30 minutos con nuestro wizard guiado. Seleccionas tu tipo de negocio, cargas tu menú (tenemos plantillas pre-diseñadas), creas tus usuarios y listo. Tu primer cierre del día puede ser hoy mismo.',
  },
  {
    question: '¿Funciona sin internet?',
    answer:
      'Sí. easy order tiene modo offline que te permite seguir procesando pedidos aunque pierdas conexión. Cuando vuelve el internet, todo se sincroniza automáticamente. Ideal para zonas con conectividad variable.',
  },
  {
    question: '¿Mis empleados necesitan capacitación?',
    answer:
      'El sistema está diseñado para ser intuitivo. La mayoría de los usuarios aprenden en menos de una hora. Además, incluimos tutoriales en video por rol (caja, cocina, mesero) y soporte por WhatsApp si necesitan ayuda.',
  },
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Sí. Puedes subir de Free a Plus, de Plus a Pro, o bajar en cualquier momento. Los upgrades aplican inmediatamente, los downgrades aplican en tu siguiente ciclo de facturación.',
  },
  {
    question: '¿Qué incluye el plan Free?',
    answer:
      'El plan Free incluye: 1 sucursal, 30 órdenes por día, POS básico, 2 usuarios y reporte semanal. Es perfecto para negocios muy pequeños o para probar el sistema antes de comprometerse. No tiene fecha de expiración.',
  },
  {
    question: '¿Cómo recibo el reporte diario?',
    answer:
      'Con Plus o Pro, recibes un resumen diario automático en tu WhatsApp después de cerrar. Incluye: ventas totales, método de pago, productos más vendidos, y alertas si algo no cuadra. Paz mental antes de dormir.',
  },
  {
    question: '¿Puedo conectar easy order con apps de delivery?',
    answer:
      'Sí, con el plan Pro. Integramos con Uber Eats, Rappi, DiDi Food y más. Todos los pedidos llegan a un solo lugar, sin importar de dónde vengan. Ideal si manejas alto volumen de delivery.',
  },
  {
    question: '¿Qué pasa con mis datos si cancelo?',
    answer:
      'Si bajas a Free, conservas acceso a tus datos pero con funciones limitadas. Si decides cancelar completamente, puedes exportar todos tus datos desde el panel. Nunca perdemos tu información sin tu consentimiento.',
  },
]

export default function FAQPLG() {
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
            Todo lo que necesitas saber antes de empezar tu trial gratis.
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
                className={cn(
                  'w-full text-left bg-white rounded-xl shadow-soft hover:shadow-md transition-all duration-200 p-5',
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
            <h3 className="text-xl font-bold mb-3">¿Tienes más preguntas?</h3>
            <p className="text-neutral-600 mb-6">
              Nuestro equipo está listo para ayudarte a dar el primer paso.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" asChild>
                <a href="https://wa.me/526671303311" target="_blank" rel="noopener noreferrer">
                  Hablar por WhatsApp
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/centro-de-ayuda">Ver Centro de Ayuda</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

