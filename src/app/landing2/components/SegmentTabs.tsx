'use client'

import { Button } from '@/components/ui/button'
import { trackCBQCTAClick, trackCBQCustomEvent } from '@/lib/signals-gateway'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Coffee,
  Fish,
  Flame,
  Utensils,
  Zap,
} from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const segments = [
  {
    id: 'taqueria',
    name: 'Taquería / Antojitos',
    icon: Flame,
    color: 'from-orange-500 to-red-500',
    tagline: 'Alto volumen, máxima velocidad',
    description:
      'Procesa decenas de pedidos por hora sin perder ninguno. Ideal para negocios con flujo constante y menú rápido.',
    benefits: [
      { icon: Zap, text: 'Pedidos en segundos con QR' },
      { icon: Clock, text: 'Comandas instantáneas a plancha' },
      { icon: CheckCircle, text: 'Cierre automático al final del turno' },
    ],
    stats: { orders: '150+', time: '8 min', happy: '98%' },
    image: '/Menu/1.webp',
    testimonial: '"Antes perdía pedidos en las horas pico. Ahora todo fluye automático."',
  },
  {
    id: 'fonda',
    name: 'Fonda / Comida Corrida',
    icon: Utensils,
    color: 'from-amber-500 to-orange-500',
    tagline: 'Menú diario, control total',
    description:
      'Cambia tu menú diario en segundos, controla costos por platillo y lleva el registro de comidas vendidas.',
    benefits: [
      { icon: Utensils, text: 'Menú diario fácil de actualizar' },
      { icon: CheckCircle, text: 'Control de porciones y costos' },
      { icon: Clock, text: 'Reporte de ventas por platillo' },
    ],
    stats: { orders: '80+', time: '10 min', happy: '97%' },
    image: '/Menu/2.webp',
    testimonial: '"Ahora sé exactamente cuánto gano con cada guisado."',
  },
  {
    id: 'mariscos',
    name: 'Marisquería',
    icon: Fish,
    color: 'from-cyan-500 to-blue-500',
    tagline: 'Inventario perecedero bajo control',
    description:
      'Monitorea tu inventario de mariscos en tiempo real, con alertas de stock bajo y registro de merma.',
    benefits: [
      { icon: CheckCircle, text: 'Alertas de inventario bajo' },
      { icon: Clock, text: 'Registro de merma y frescura' },
      { icon: Zap, text: 'Comandas detalladas a cocina' },
    ],
    stats: { orders: '60+', time: '12 min', happy: '96%' },
    image: '/Menu/3.webp',
    testimonial: '"El control de inventario me salvó de tirar mercancía."',
  },
  {
    id: 'cafeteria',
    name: 'Cafetería',
    icon: Coffee,
    color: 'from-amber-600 to-yellow-500',
    tagline: 'Mesas, propinas y turnos',
    description:
      'Gestiona mesas, divide cuentas, registra propinas y controla turnos de baristas sin complicaciones.',
    benefits: [
      { icon: Utensils, text: 'Asignación de mesas visual' },
      { icon: CheckCircle, text: 'División de cuentas fácil' },
      { icon: Clock, text: 'Control de turnos y propinas' },
    ],
    stats: { orders: '100+', time: '9 min', happy: '99%' },
    image: '/Menu/4.webp',
    testimonial: '"Mis clientes aman pagar desde su mesa. Y yo amo el cierre rápido."',
  },
]

export default function SegmentTabs() {
  const router = useRouter()
  const [activeSegment, setActiveSegment] = useState(segments[0].id)
  const currentSegment = segments.find((s) => s.id === activeSegment)!

  const handleTabClick = (segmentId: string) => {
    setActiveSegment(segmentId)
    trackCBQCustomEvent('PLGSegmentViewed', {
      segment_type: segmentId,
    })
  }

  const handleCTAClick = () => {
    trackCBQCTAClick({
      ctaName: `Ver Demo - ${currentSegment.name}`,
      ctaLocation: 'segment_tabs',
    })
    router.push(`/demo?role=admin&source=landing2&trial=true&segment=${activeSegment}`)
  }

  return (
    <section className="section-padding bg-white">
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
            PARA TU NEGOCIO
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Hecho para{' '}
            <span className="gradient-text">tu tipo de restaurante</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Cada giro tiene sus retos. easy order se adapta a ti, no al revés.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {segments.map((segment) => {
            const Icon = segment.icon
            const isActive = segment.id === activeSegment
            return (
              <button
                key={segment.id}
                onClick={() => handleTabClick(segment.id)}
                className={cn(
                  'flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-300',
                  isActive
                    ? 'bg-gradient-primary text-white shadow-lg scale-105'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{segment.name}</span>
                <span className="sm:hidden">{segment.name.split('/')[0].trim()}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSegment}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Content */}
            <div>
              {/* Segment header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center',
                    currentSegment.color
                  )}
                >
                  {(() => {
                    const Icon = currentSegment.icon
                    return <Icon className="w-6 h-6 text-white" />
                  })()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900">{currentSegment.name}</h3>
                  <p className="text-sm text-primary-orange font-medium">
                    {currentSegment.tagline}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-neutral-600 mb-6 text-lg">{currentSegment.description}</p>

              {/* Benefits */}
              <div className="space-y-3 mb-8">
                {currentSegment.benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-success" />
                      </div>
                      <span className="text-neutral-700 font-medium">{benefit.text}</span>
                    </div>
                  )
                })}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-neutral-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{currentSegment.stats.orders}</p>
                  <p className="text-xs text-neutral-500">pedidos/día</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{currentSegment.stats.time}</p>
                  <p className="text-xs text-neutral-500">cierre promedio</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{currentSegment.stats.happy}</p>
                  <p className="text-xs text-neutral-500">satisfacción</p>
                </div>
              </div>

              {/* Testimonial */}
              <blockquote className="border-l-4 border-primary-orange pl-4 mb-8">
                <p className="text-neutral-600 italic">{currentSegment.testimonial}</p>
              </blockquote>

              {/* CTA */}
              <Button size="lg" onClick={handleCTAClick} className="group">
                Ver Demo para {currentSegment.name.split('/')[0].trim()}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Right: Visual */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                {/* Browser chrome */}
                <div className="bg-neutral-800 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-neutral-700 rounded px-4 py-1 text-xs text-neutral-400">
                      easyorder.mx/menu
                    </div>
                  </div>
                </div>

                {/* Screenshot */}
                <div className="aspect-[4/3] relative bg-neutral-100">
                  <Image
                    src={currentSegment.image}
                    alt={`Demo ${currentSegment.name}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center',
                      currentSegment.color
                    )}
                  >
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">Perfecto para</p>
                    <p className="text-sm font-bold text-neutral-900">
                      {currentSegment.name.split('/')[0].trim()}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

