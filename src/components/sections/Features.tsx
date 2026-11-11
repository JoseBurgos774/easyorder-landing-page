'use client'

import { motion, useInView } from 'framer-motion'
import {
    BarChart3,
    Clock,
    CreditCard,
    Globe,
    HeadphonesIcon,
    Package,
    QrCode,
    Shield,
    Smartphone,
    Sparkles,
    Users,
    Zap
} from 'lucide-react'
import { useRef } from 'react'

const features = [
  {
    icon: QrCode,
    title: 'Menú Digital QR',
    description: 'Código QR personalizado para que tus clientes ordenen directamente desde su mesa.',
    color: 'from-primary-yellow to-primary-orange',
  },
  // {
  //   icon: Package,
  //   title: 'Control de Inventario',
  //   description: 'Gestión automática de stock con alertas inteligentes cuando se agota un producto.',
  //   color: 'from-primary-orange to-primary-red',
  // },
  {
    icon: Package,
    title: 'Gestion de Menús',
    description: 'Gestión completa de menús con opciones personalizables y actualizaciones en tiempo real.',
    color: 'from-primary-orange to-primary-red',
  },
  {
    icon: CreditCard,
    title: 'Pagos Integrados',
    description: 'Acepta todos los métodos de pago: tarjetas, efectivo, transferencias y wallets digitales.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics en Tiempo Real',
    description: 'Dashboard con métricas clave para tomar decisiones basadas en datos.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'App Móvil Completa',
    description: 'Gestiona tu restaurante desde cualquier lugar con nuestra app nativa.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Users,
    title: 'Gestión de Personal',
    description: 'Control de roles, turnos y permisos para todo tu equipo de trabajo.',
    color: 'from-indigo-500 to-purple-500',
  },
]

const additionalBenefits = [
  {
    icon: Clock,
    title: 'Setup en 24 horas',
    description: 'Configuración completa y personalizada en menos de un día.',
  },
  {
    icon: Shield,
    title: 'Seguridad Bancaria',
    description: 'Encriptación de grado bancario para proteger tus datos y transacciones.',
  },
  {
    icon: Zap,
    title: 'Velocidad Lightning',
    description: 'Sistema optimizado para procesar órdenes en segundos, no minutos.',
  },
  {
    icon: Globe,
    title: 'Multi-sucursal',
    description: 'Gestiona múltiples ubicaciones desde un solo dashboard centralizado.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte 24/7',
    description: 'Equipo de soporte dedicado disponible todos los días del año.',
  },
  {
    icon: Sparkles,
    title: 'IA Integrada',
    description: 'Predicciones y recomendaciones inteligentes para optimizar tu negocio.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="caracteristicas" className="section-padding bg-gradient-soft">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            CARACTERÍSTICAS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Todo lo que necesitas para
            <br />
            <span className="gradient-text">revolucionar tu restaurante</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Una plataforma completa con todas las herramientas que necesitas
            para digitalizar y hacer crecer tu negocio gastronómico.
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300"
              >
                {/* Gradient Border on Hover */}
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-[1px] bg-white rounded-2xl" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-neutral-600">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          id="beneficios"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-3xl shadow-soft p-8 md:p-12 mb-20 scroll-mt-24"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Before vs After */}
            <div>
              <h3 className="text-3xl font-bold mb-8">
                El antes y después de usar <span className="gradient-text">easy order</span>
              </h3>

              <div className="space-y-6">
                {/* Before */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-neutral-200" />
                  <div className="pl-8">
                    <p className="text-sm font-semibold text-neutral-500 mb-2">ANTES</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-1">✕</span>
                        <span className="text-neutral-600">Pedidos por WhatsApp desorganizados</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-1">✕</span>
                        <span className="text-neutral-600">Comisiones del 30% en apps de delivery</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-1">✕</span>
                        <span className="text-neutral-600">Sin actualizaciones en tiempo real</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-1">✕</span>
                        <span className="text-neutral-600">Reportes manuales que toman horas</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* After */}
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-primary" />
                  <div className="pl-8">
                    <p className="text-sm font-semibold text-primary-orange mb-2">DESPUÉS</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-success mt-1">✓</span>
                        <span className="text-neutral-800 font-medium">Órdenes automatizadas y organizadas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-success mt-1">✓</span>
                        <span className="text-neutral-800 font-medium">0% comisiones, 100% tus ganancias</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-success mt-1">✓</span>
                        <span className="text-neutral-800 font-medium">Actualizaciones en tiempo real</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-success mt-1">✓</span>
                        <span className="text-neutral-800 font-medium">Dashboard con métricas instantáneas</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-soft rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold gradient-text mb-2">80%</p>
                <p className="text-sm text-neutral-600">Reducción en tiempo de gestión</p>
              </div>
              <div className="bg-gradient-soft rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold gradient-text mb-2">45%</p>
                <p className="text-sm text-neutral-600">Aumento promedio en ventas</p>
              </div>
              <div className="bg-gradient-soft rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold gradient-text mb-2">0%</p>
                <p className="text-sm text-neutral-600">Comisiones ocultas</p>
              </div>
              <div className="bg-gradient-soft rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold gradient-text mb-2">24/7</p>
                <p className="text-sm text-neutral-600">Soporte dedicado</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Y eso no es todo...
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white hover:shadow-soft transition-all duration-200"
                >
                  <div className="w-10 h-10 bg-gradient-soft rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary-orange" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{benefit.title}</h4>
                    <p className="text-sm text-neutral-600">{benefit.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
