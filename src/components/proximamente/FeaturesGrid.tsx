'use client'

import { futureFeatures, type FeatureStatus } from '@/data/futureFeatures'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, Rocket } from 'lucide-react'
import { useState } from 'react'

const statusConfig: Record<
  FeatureStatus,
  { label: string; icon: any; color: string; bgColor: string }
> = {
  beta: {
    label: 'Beta disponible',
    icon: Rocket,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  desarrollo: {
    label: 'En desarrollo',
    icon: Clock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  proximamente: {
    label: 'Próximamente',
    icon: CheckCircle,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
}

export default function FeaturesGrid() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null)

  return (
    <section id="funcionalidades" className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Funcionalidades{' '}
            <span className="gradient-text">del futuro</span>
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Estamos trabajando en las herramientas más avanzadas para
            revolucionar la gestión de restaurantes
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {futureFeatures.map((feature, index) => {
            const Icon = feature.icon
            const StatusIcon = statusConfig[feature.status].icon
            const isExpanded = selectedFeature === feature.id

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-6 shadow-soft border-2 border-transparent hover:border-primary-orange transition-all duration-300 cursor-pointer ${
                  isExpanded ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                onClick={() =>
                  setSelectedFeature(isExpanded ? null : feature.id)
                }
              >
                {/* Highlight Badge */}
                {feature.isHighlight && (
                  <div className="absolute -top-3 -right-3">
                    <div className="bg-gradient-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                      ⭐ Destacado
                    </div>
                  </div>
                )}

                {/* Icon with gradient background */}
                <div className="mb-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                  {feature.description}
                </p>

                {/* Status Badge */}
                <div
                  className={`inline-flex items-center gap-2 ${statusConfig[feature.status].bgColor} ${statusConfig[feature.status].color} px-3 py-1.5 rounded-full text-xs font-semibold mb-4`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  {statusConfig[feature.status].label}
                </div>

                {/* Estimated Date */}
                <div className="text-xs text-neutral-500 font-medium mb-4">
                  Fecha estimada: {feature.estimatedDate}
                </div>

                {/* Benefits (expanded view) */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-neutral-200 pt-4 mt-4"
                  >
                    <p className="text-sm font-semibold text-neutral-900 mb-3">
                      Beneficios clave:
                    </p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-neutral-600"
                        >
                          <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* Expand/Collapse indicator */}
                <div className="text-center mt-4">
                  <span className="text-xs text-primary-orange font-medium">
                    {isExpanded ? 'Ver menos ↑' : 'Ver más ↓'}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-neutral-700 mb-4">
            ¿Quieres ser de los primeros en probar estas funcionalidades?
          </p>
          <button
            onClick={() => {
              const section = document.querySelector('#notificaciones')
              section?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 bg-gradient-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
          >
            Solicitar acceso beta
            <Rocket className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

