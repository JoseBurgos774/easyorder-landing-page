'use client'

import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Clock,
  FileSpreadsheet,
  MessageSquare,
  Moon,
  TrendingUp,
  X,
  User,
  Timer
} from 'lucide-react'

const beforeItems = [
  {
    icon: Clock,
    text: 'Cierre manual que toma 2+ horas',
    detail: 'Cuadrar caja, contar efectivo, revisar comandas...',
  },
  {
    icon: AlertCircle,
    text: 'Sin saber qué se vendió realmente',
    detail: 'Los números no cuadran y no sabes por qué',
  },
  {
    icon: MessageSquare,
    text: 'Pedidos perdidos en WhatsApp',
    detail: 'Mensajes sin contestar, órdenes olvidadas',
  },
  {
    icon: FileSpreadsheet,
    text: 'Control de inventario en Excel',
    detail: 'Hojas desactualizadas, merma sin registrar',
  },
  {
    icon: Moon,
    text: '"Mañana lo reviso"',
    detail: 'Problemas que se acumulan día con día',
  },
  {
    icon: Timer,
    text: 'Esperas que desesperan',
    detail: 'Se tardan en tomar la orden y en traer la cuenta',
  },
]

const afterItems = [
  {
    icon: Clock,
    text: 'Cierre en 10 minutos',
    detail: 'Corte de caja automático con 3 clics',
  },
  {
    icon: TrendingUp,
    text: 'Reporte automático al instante',
    detail: 'Ventas, productos top, método de pago',
  },
  {
    icon: MessageSquare,
    text: 'Todo centralizado',
    detail: 'QR, WhatsApp, mostrador: un solo lugar',
  },
  {
    icon: AlertCircle,
    text: 'Alertas automáticas',
    detail: 'Inventario bajo, anomalías, faltantes',
  },
  {
    icon: Moon,
    text: 'Paz mental hoy',
    detail: 'Reporte al WhatsApp antes de dormir',
  },
  {
    icon: User,
    text: 'Orden y cuenta desde el celular',
    detail: 'Tus clientes ordenan y piden la cuenta sin esperar al mesero',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function ProblemSolution() {
  const { openModal } = useAuthModal()
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            EL PROBLEMA
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            ¿Te suena familiar?
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            El día a día de un restaurante es caótico. Hoy puedes cerrar con control y tranquilidad.
          </p>
        </motion.div>

        {/* Before/After Comparison */}
        <div className="grid grid-cols-2 gap-4 lg:gap-12">
          {/* BEFORE Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Header */}
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-red-100 flex items-center justify-center">
                <X className="w-4 h-4 md:w-6 md:h-6 text-[#e95730]" />
              </div>
              <div>
                <h3 className="text-base md:text-2xl font-bold text-[#e95730]">ANTES</h3>
                <p className="text-xs md:text-sm text-neutral-500">Sin easy order</p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2 md:space-y-4 min-h-0">
              {beforeItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-[#fdf2ee] border border-red-100 rounded-lg md:rounded-xl p-2 md:p-4 flex items-start gap-2 md:gap-4"
                  >
                    <div className="w-6 h-6 md:w-10 md:h-10 rounded-md md:rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-3 h-3 md:w-5 md:h-5 text-[#e95730]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-1 md:gap-2 mb-0.5 md:mb-1">
                        <X className="w-3 h-3 md:w-4 md:h-4 text-[#e95730] flex-shrink-0 mt-0.5" />
                        <p className="font-semibold text-xs md:text-base text-neutral-900 leading-tight">{item.text}</p>
                      </div>
                      <p className="text-[10px] md:text-sm text-neutral-600 leading-tight">{item.detail}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Stress indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-3 md:mt-6 p-2 md:p-4 bg-[#fdf2ee] rounded-lg md:rounded-xl border border-red-200"
            >
              <p className="text-center text-[10px] md:text-base text-[#e95730] font-medium">
                😓 Resultado: Estrés, errores y dinero perdido
              </p>
            </motion.div>
          </motion.div>

          {/* AFTER Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Header */}
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 md:w-6 md:h-6 text-[#4d9863]" />
              </div>
              <div>
                <h3 className="text-base md:text-2xl font-bold text-[#4d9863]">DESPUÉS</h3>
                <p className="text-xs md:text-sm text-neutral-500">Con easy order</p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2 md:space-y-4 min-h-0">
              {afterItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-[#eaf6ee] border border-success/20 rounded-lg md:rounded-xl p-2 md:p-4 flex items-start gap-2 md:gap-4"
                  >
                    <div className="w-6 h-6 md:w-10 md:h-10 rounded-md md:rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-3 h-3 md:w-5 md:h-5 text-[#4d9863]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-1 md:gap-2 mb-0.5 md:mb-1">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-[#4d9863] flex-shrink-0 mt-0.5" />
                        <p className="font-semibold text-xs md:text-base text-neutral-900 leading-tight">{item.text}</p>
                      </div>
                      <p className="text-[10px] md:text-sm text-neutral-600 leading-tight">{item.detail}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Success indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-4 bg-[#eaf6ee] rounded-xl border border-success/20"
            >
              <p className="text-center text-[#4d9863] font-medium">
                😌 Resultado: Control, claridad y paz mental
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Transformation Arrow (visible on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center shadow-xl">
            <ArrowRight className="w-8 h-8 text-white" />
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xl font-semibold text-neutral-900 mb-2">
            La diferencia es{' '}
            <span className="gradient-text">el sistema correcto</span>
          </p>
          <p className="text-neutral-600 mb-6">
            Deja de apagar fuegos. Empieza a controlar tu negocio.
          </p>
          <Button
            asChild
            size="lg"
            className="group"
          >
            <a href="/auth" onClick={(e) => { e.preventDefault(); openModal(); }}>
              Comprúébalo tú mismo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

