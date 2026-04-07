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
import { useAuthModal } from '@/contexts/AuthModalContext'
import { useState } from 'react'
import SvgIcon, { type SvgIconId } from '@/components/shared/SvgIcon'

const segments = [
  {
    id: 'taqueria',
    name: 'Pedidos con QR',
    title: 'Tus clientes ordenan desde su celular',
    icon: Flame,
    customIcon: 'icon-qr' as SvgIconId,
    iconBg: '#e95730',
    badge: 'Perfecto para tus clientes',
    tagline: 'Alto volumen, máxima velocidad',
    description:
      'Procesa decenas de pedidos por hora sin perder ninguno. Ideal para negocios con flujo constante y menú rápido.',
    benefits: [
      { icon: Zap, text: 'Pedidos en segundos con QR' },
      { icon: Clock, text: 'Comandas instantáneas a plancha' },
      { icon: CheckCircle, text: 'Cierre automático al final del turno' },
    ],
    stats: { orders: '150+', time: '8 min', happy: '98%' },
    video: 'https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/MENU%CC%81+INTERACTIVO+LP+CS.mp4',
    testimonial: '"Antes perdía pedidos en las horas pico. Ahora todo fluye automático."',
  },
  {
    id: 'fonda',
    name: 'Menú actualizado',
    title: 'Menú siempre actualizado',
    icon: Utensils,
    customIcon: 'icon-menu' as SvgIconId,
    iconBg: '#e97a1d',
    badge: 'Menú siempre al día',
    tagline: 'Menú diario, control total',
    description:
      'Cambia tu menú diario en segundos, controla costos por platillo y lleva el registro de comidas vendidas.',
    benefits: [
      { icon: Utensils, text: 'Menú diario fácil de actualizar' },
      { icon: CheckCircle, text: 'Control de porciones y costos' },
      { icon: Clock, text: 'Reporte de ventas por platillo' },
    ],
    stats: { orders: '80+', time: '10 min', happy: '97%' },
    video: 'https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/ACTUALIZA+EL+MENU%CC%81+LP+CS.mp4',
    testimonial: '"Ahora sé exactamente cuánto gano con cada guisado."',
  },
  {
    id: 'mariscos',
    name: 'Inventario',
    title: 'Inventario bajo tu control',
    icon: Fish,
    customIcon: 'icon-inventory' as SvgIconId,
    iconBg: '#ffc107',
    badge: 'Inventario claro',
    tagline: 'Inventario perecedero bajo control',
    description:
      'Monitorea tu inventario en tiempo real, con alertas de stock bajo y registro de merma.',
    benefits: [
      { icon: CheckCircle, text: 'Alertas de inventario bajo' },
      { icon: Clock, text: 'Registro de merma y frescura' },
      { icon: Zap, text: 'Comandas detalladas a cocina' },
    ],
    stats: { orders: '60+', time: '12 min', happy: '96%' },
    video: 'https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/INSUMOS+LP+CS.mp4',
    testimonial: '"El control de inventario me salvó de tirar mercancía."',
  },
  {
    id: 'cafeteria',
    name: 'Mesas',
    title: 'Mesas bajo tu control',
    icon: Coffee,
    customIcon: 'icon-tables' as SvgIconId,
    iconBg: '#4d9863',
    badge: 'Mesas ordenadas',
    tagline: 'Mesas, propinas y turnos',
    description:
      'Gestiona mesas, divide cuentas, registra propinas y controla turnos de baristas sin complicaciones.',
    benefits: [
      { icon: Utensils, text: 'Asignación de mesas visual' },
      { icon: CheckCircle, text: 'División de cuentas fácil' },
      { icon: Clock, text: 'Control de turnos y propinas' },
    ],
    stats: { orders: '100+', time: '9 min', happy: '99%' },
    video: 'https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/ASIGNACIO%CC%81N+DE+MESAS+LP+CS.mp4',
    testimonial: '"Mis clientes aman pagar desde su mesa. Y yo amo el cierre rápido."',
  },
]

export default function SegmentTabs() {
  const { openModal } = useAuthModal()
  const [activeSegment, setActiveSegment] = useState(segments[0].id)
  const currentSegment = segments.find((s) => s.id === activeSegment)!

  const handleTabClick = (segmentId: string) => {
    setActiveSegment(segmentId)
    trackCBQCustomEvent('PLGSegmentViewed', { segment_type: segmentId })
  }

  const handleCTAClick = () => {
    trackCBQCTAClick({ ctaName: `Ver Demo - ${currentSegment.name}`, ctaLocation: 'segment_tabs' })
    openModal()
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            FUNCIONES IDEALES PARA TU NEGOCIO
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Hecho para{' '}
            <span className="gradient-text">tu restaurante</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Acciones simples que te dan control desde el día 1.
          </p>
        </motion.div>

        {/* ── Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 md:mb-12"
        >
          {/*
           * MOBILE  → grid 2×2. Sin overflow-x-auto → sin conflicto de touch en iOS.
           *           Cada botón ocupa 50 % del ancho y tiene min-h-[56px] (>44 px).
           * DESKTOP → fila centrada con flex-wrap normal (igual que antes).
           */}
          <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-center md:gap-3">
            {segments.map((segment) => {
              const isActive = segment.id === activeSegment
              return (
                <button
                  key={segment.id}
                  onClick={() => handleTabClick(segment.id)}
                  // touchAction:manipulation elimina el retraso de 300ms en iOS
                  // y evita que el browser espere por un double-tap
                  style={{ touchAction: 'manipulation' }}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-2xl font-medium',
                    'px-4 py-3 min-h-[56px] w-full',          // mobile: full width, 56 px alto
                    'md:w-auto md:rounded-full md:px-5 md:min-h-[44px]', // desktop: pill normal
                    'transition-all duration-200 active:scale-95 select-none',
                    isActive
                      ? 'bg-gradient-primary text-white shadow-lg'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
                  )}
                >
                  <div className="w-5 h-5 flex-shrink-0">
                    <SvgIcon id={segment.customIcon} className="w-5 h-5" />
                  </div>
                  <span className="text-sm leading-tight">{segment.name}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* ── Content ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSegment}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            {/*
             * Móvil: Visual (video) primero → más impactante above-the-fold   order-1
             * Desktop: texto izquierda, video derecha                          order-2
             */}

            {/* Right: Visual */}
            <div
              className={cn(
                'order-1 lg:order-2 relative',
                currentSegment.id === 'taqueria'
                  ? 'max-w-[240px] sm:max-w-[280px] mx-auto'
                  : '',
              )}
            >
              {currentSegment.id === 'taqueria' ? (
                <div className="relative rounded-[2.5rem] border-[10px] border-neutral-900 overflow-hidden shadow-2xl bg-black aspect-[9/19.5]">
                  <div className="absolute top-0 inset-x-0 h-6 z-10 flex justify-center">
                    <div className="w-1/3 h-5 bg-neutral-900 rounded-b-2xl" />
                  </div>
                  <video
                    src={currentSegment.video}
                    className="w-full h-full object-contain"
                    autoPlay muted loop playsInline
                  />
                </div>
              ) : (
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
                  <div className="relative bg-neutral-100">
                    {currentSegment.video ? (
                      <video
                        src={currentSegment.video}
                        className="w-full h-full object-cover"
                        autoPlay muted loop playsInline
                      />
                    ) : (
                      <Image
                        src={currentSegment.video}
                        alt={`Demo ${currentSegment.name}`}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Floating badge — oculto en xs para evitar overflow */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -right-4 z-50 bg-white rounded-xl shadow-xl p-3 items-center gap-2"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: currentSegment.iconBg }}
                >
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Perfecto para</p>
                  <p className="text-sm font-bold text-neutral-900">{currentSegment.badge}</p>
                </div>
              </motion.div>
            </div>

            {/* Left: Content */}
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex-shrink-0">
                  <SvgIcon id={currentSegment.customIcon} className="w-12 h-12" title={currentSegment.name} />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-neutral-900">{currentSegment.title}</h3>
                  <p className="text-sm text-primary-orange font-medium">{currentSegment.tagline}</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6 text-base md:text-lg">{currentSegment.description}</p>

              <div className="space-y-3 mb-6 md:mb-8">
                {currentSegment.benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#eaf6ee] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#4d9863]" />
                      </div>
                      <span className="text-neutral-700 font-medium">{benefit.text}</span>
                    </div>
                  )
                })}
              </div>

              <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="bg-neutral-50 rounded-xl p-3 md:p-4 text-center">
                  <p className="text-xl md:text-2xl font-bold gradient-text">{currentSegment.stats.orders}</p>
                  <p className="text-xs text-neutral-500">pedidos/día</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 md:p-4 text-center">
                  <p className="text-xl md:text-2xl font-bold gradient-text">{currentSegment.stats.time}</p>
                  <p className="text-xs text-neutral-500">cierre promedio</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3 md:p-4 text-center">
                  <p className="text-xl md:text-2xl font-bold gradient-text">{currentSegment.stats.happy}</p>
                  <p className="text-xs text-neutral-500">satisfacción</p>
                </div>
              </div>

              <blockquote className="border-l-4 border-primary-orange pl-4 mb-6 md:mb-8">
                <p className="text-neutral-600 italic text-sm md:text-base">{currentSegment.testimonial}</p>
              </blockquote>

              <Button asChild size="lg" className="group w-full sm:w-auto">
                <a href="/auth" onClick={(e) => { e.preventDefault(); handleCTAClick() }}>
                  Probar con menú de ejemplo
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
