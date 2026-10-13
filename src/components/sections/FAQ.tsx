"use client"

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { openWhatsApp } from '@/lib/whatsapp'

const faqs = [
  {
    category: 'General',
    questions: [
      {
        q: '¿Qué es easyorder y cómo funciona?',
        a: 'easyorder es un sistema POS completo para restaurantes que digitaliza toda tu operación. Funciona en la nube, permitiéndote gestionar pedidos, inventario, pagos y reportes desde cualquier dispositivo. Los clientes pueden ordenar mediante código QR, tu sitio web o WhatsApp, y tú recibes todo centralizado en un solo dashboard.',
      },
      {
        q: '¿Necesito conocimientos técnicos para usar easyorder?',
        a: 'No, easyorder está diseñado para ser extremadamente fácil de usar. Nuestro equipo te ayuda con la configuración inicial y ofrecemos capacitación gratuita para ti y tu equipo. La mayoría de los usuarios aprenden a usar el sistema en menos de una hora.',
      },
      {
        q: '¿Cuánto tiempo toma la implementación?',
        a: 'La implementación completa toma menos de 24 horas. Nuestro equipo se encarga de configurar tu menú, personalizar el sistema según tus necesidades y capacitar a tu personal. Puedes empezar a recibir pedidos el mismo día.',
      },
    ],
  },
  {
    category: 'Precios y Pagos',
    questions: [
      {
        q: '¿Hay costos ocultos o comisiones por transacción?',
        a: 'No, nuestros precios son 100% transparentes. No cobramos comisiones por transacción ni hay costos ocultos. Pagas una mensualidad fija según el plan que elijas y obtienes acceso completo a todas las características incluidas en tu plan.',
      },
      {
        q: '¿Puedo cambiar de plan en cualquier momento?',
        a: 'Sí, puedes actualizar o cambiar tu plan en cualquier momento. Si necesitas más características o tu negocio crece, simplemente contacta a nuestro equipo y haremos el cambio inmediatamente. Los cambios se reflejan en tu siguiente ciclo de facturación.',
      },
      {
        q: '¿Ofrecen prueba gratuita?',
        a: 'Sí, el plan Free es completamente gratuito para siempre, ideal para negocios pequeños. Además, los planes Plus y Pro incluyen 14 días de prueba gratuita sin compromiso y sin necesidad de tarjeta de crédito.',
      },
    ],
  },
  {
    category: 'Características',
    questions: [
      {
        q: '¿Puedo integrar easyorder con apps de delivery?',
        a: 'Sí, los planes Pro y Enterprise incluyen integraciones con las principales apps de delivery como Uber Eats, Rappi, y DiDi Food. Recibes todos los pedidos centralizados en un solo lugar, sin importar de dónde vengan.',
      },
      {
        q: '¿Cómo funciona el WhatsApp Bot?',
        a: 'El WhatsApp Bot (disponible en Plan Plus y superiores) automatiza la recepción de pedidos por WhatsApp. Tus clientes envían un mensaje, el bot les muestra el menú, toman su pedido y lo envía directamente a tu sistema. Todo sin intervención manual,',
      },
      {
        q: '¿Puedo gestionar múltiples sucursales?',
        a: 'Sí, dependiendo de tu plan puedes gestionar desde 1 hasta sucursales ilimitadas. Cada sucursal puede tener su propio menú, horarios y configuración, pero todo se administra desde un dashboard centralizado.',
      },
      {
        q: '¿El sistema funciona sin internet?',
        a: 'Easy order requiere conexión a internet para sincronizar datos en tiempo real. Sin embargo, incluimos un modo offline que permite seguir tomando pedidos cuando no hay conexión, y se sincronizan automáticamente cuando vuelve el internet.',
      },
    ],
  },
  {
    category: 'Soporte y Seguridad',
    questions: [
      {
        q: '¿Qué tipo de soporte ofrecen?',
        a: 'Ofrecemos diferentes niveles de soporte según tu plan: email para Plan Free, soporte prioritario para Plan Plus, y soporte 24/7 dedicado para planes Pro y Enterprise. Además, todos los planes incluyen acceso a tutoriales, documentación y webinars gratuitos.',
      },
      {
        q: '¿Mis datos están seguros con easy order?',
        a: 'Absolutamente. Usamos encriptación de grado bancario para proteger todos tus datos y transacciones. Cumplimos con todas las normativas de protección de datos, realizamos respaldos automáticos diarios y nunca compartimos tu información con terceros.',
      },
      {
        q: '¿Qué pasa si necesito ayuda fuera del horario de soporte?',
        a: 'Nuestro centro de ayuda está disponible 24/7 con guías, tutoriales y respuestas a las preguntas más comunes. Los planes Pro y Enterprise tienen soporte 24/7, mientras que otros planes pueden dejar tickets que respondemos en menos de 24 horas.',
      },
    ],
  },
]

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('General')
  const [openQuestions, setOpenQuestions] = useState<string[]>([])

  const toggleQuestion = (question: string) => {
    setOpenQuestions(prev =>
      prev.includes(question)
        ? prev.filter(q => q !== question)
        : [...prev, question]
    )
  }

  return (
    <section id="faq" className="section-padding bg-white">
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Resolvemos todas
            <br />
            <span className="gradient-text">tus dudas</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre easy order.
            Si no encuentras lo que buscas, contáctanos.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {faqs.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-200",
                activeCategory === category.category
                  ? "bg-gradient-primary text-white shadow-lg"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              )}
            >
              {category.category}
            </button>
          ))}
        </motion.div>

        {/* Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {faqs
              .find(cat => cat.category === activeCategory)
              ?.questions.map((item, index) => (
                <motion.div
                  key={`${activeCategory}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                  className="mb-4"
                >
                  <button
                    onClick={() => toggleQuestion(`${activeCategory}-${index}`)}
                    className="w-full text-left bg-white rounded-2xl shadow-soft hover:shadow-md transition-all duration-200 p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <HelpCircle className="w-5 h-5 text-primary-orange mt-0.5 shrink-0" />
                        <h3 className="font-semibold text-lg text-neutral-900">
                          {item.q}
                        </h3>
                      </div>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200",
                          openQuestions.includes(`${activeCategory}-${index}`) && "rotate-180"
                        )}
                      />
                    </div>

                    <AnimatePresence>
                      {openQuestions.includes(`${activeCategory}-${index}`) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-soft rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              ¿No encontraste lo que buscabas?
            </h3>
            <p className="text-neutral-600 mb-6">
              Nuestro equipo está listo para responder todas tus preguntas
              y ayudarte a digitalizar tu restaurante.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/526672729302?text=Hola,%20tengo%20una%20pregunta%20sobre%20easy%20order"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault()
                  openWhatsApp({
                    intent: 'pregunta_faq',
                    text: 'Hola, tengo una pregunta sobre easy order',
                    source: 'faq_asesor',
                  })
                }}
              >
                <Button size="lg">
                  Hablar con un Asesor
                </Button>
              </a>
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
