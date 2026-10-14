'use client'

import WhatsAppLink from '@/components/shared/WhatsAppLink'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    BookOpen,
    Download,
    FileText,
    HelpCircle,
    MessageCircle,
    Phone,
    Video
} from 'lucide-react'
import Link from 'next/link'

const recursos = [
  {
    icon: FileText,
    titulo: 'Guías Rápidas PDF',
    descripcion: 'Descarga guías de referencia rápida para cada módulo',
    cta: 'Descargar PDFs',
    color: 'from-red-500 to-pink-500',
    href: '/centro-de-ayuda',
  },
  {
    icon: BookOpen,
    titulo: 'Documentación Completa',
    descripcion: 'Accede a la documentación técnica detallada',
    cta: 'Ver Documentación',
    color: 'from-blue-500 to-cyan-500',
    href: '/docs',
  },
  {
    icon: Video,
    titulo: 'Webinars Grabados',
    descripcion: 'Sesiones de capacitación en vivo anteriores',
    cta: 'Ver Webinars',
    color: 'from-purple-500 to-pink-500',
    href: '/capacitacion',
  },
  {
    icon: HelpCircle,
    titulo: 'Preguntas Frecuentes',
    descripcion: 'Respuestas a las dudas más comunes',
    cta: 'Ver FAQ',
    color: 'from-green-500 to-emerald-500',
    href: '/centro-de-ayuda',
  },
]

const soporte = [
  {
    icon: MessageCircle,
    titulo: 'Chat en Vivo',
    descripcion: 'Habla con nuestro equipo de soporte',
    disponibilidad: 'Lun-Vie 9am-6pm',
  },
  {
    icon: Phone,
    titulo: 'Soporte Telefónico',
    descripcion: 'Llámanos para ayuda inmediata',
    disponibilidad: '+52 1 667 272 9302',
  },
  {
    icon: Download,
    titulo: 'Base de Conocimiento',
    descripcion: 'Artículos y tutoriales escritos',
    disponibilidad: 'Disponible 24/7',
  },
]

export default function RecursosAdicionales() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            RECURSOS ADICIONALES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Todo lo que necesitas para
            <br />
            <span className="gradient-text">dominar el sistema</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Materiales complementarios, documentación y soporte para llevar
            tu aprendizaje al siguiente nivel
          </p>
        </motion.div>

        {/* Recursos Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {recursos.map((recurso, index) => {
            const Icon = recurso.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-soft rounded-2xl hover:shadow-lg transition-shadow flex flex-col"
              >
                <Link href={recurso.href} className="p-6 flex flex-col h-full items-start">
                  <div className={`w-14 h-14 bg-gradient-to-br ${recurso.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{recurso.titulo}</h3>
                  <p className="text-sm text-neutral-600 mb-4 flex-1">{recurso.descripcion}</p>
                  <Button variant="outline" size="sm" className="w-full mt-auto cursor-pointer pointer-events-none">
                    {recurso.cta}
                  </Button>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Soporte Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-dark text-white rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              ¿Necesitas Ayuda?
            </h3>
            <p className="text-neutral-100/80 max-w-2xl mx-auto">
              Nuestro equipo de soporte está listo para ayudarte en cada paso del camino
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {soporte.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-colors"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-yellow" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">{item.titulo}</h4>
                  <p className="text-sm text-neutral-100/70 mb-3">{item.descripcion}</p>
                  <p className="text-sm font-medium text-primary-yellow">
                    {item.disponibilidad}
                  </p>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <WhatsAppLink
              intent="soporte"
              text="Hola, necesito ayuda con easy order"
              source="recursos_soporte"
            >
              <Button variant="secondary" size="lg">
                Contactar Soporte
              </Button>
            </WhatsAppLink>
          </div>
        </motion.div>

        {/* FAQs Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Preguntas Frecuentes sobre Capacitación
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: '¿Cuánto tiempo toma completar la capacitación?',
                a: 'Depende del rol. La capacitación de Personal/Mesero toma aproximadamente 2-3 horas, mientras que Administrador puede tomar 5-6 horas. Puedes avanzar a tu propio ritmo.',
              },
              {
                q: '¿Los tutoriales están disponibles 24/7?',
                a: 'Sí, todos nuestros tutoriales en video y recursos están disponibles en cualquier momento desde cualquier dispositivo.',
              },
              {
                q: '¿Ofrecen certificados de capacitación?',
                a: 'Próximamente ofreceremos certificados digitales al completar los roadmaps de cada rol.',
              },
              {
                q: '¿Puedo capacitar a todo mi equipo?',
                a: 'Absolutamente. Cada rol tiene su propia ruta de aprendizaje diseñada específicamente para sus necesidades.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow"
              >
                <h4 className="font-semibold mb-2 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-primary-orange flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h4>
                <p className="text-neutral-600 text-sm ml-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

