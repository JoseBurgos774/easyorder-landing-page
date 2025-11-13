'use client'

import { roadmapData, type RoadmapQuarter } from '@/data/roadmapData'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Clock } from 'lucide-react'

const statusConfig = {
  completed: {
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-600',
    label: 'Completado',
  },
  'in-progress': {
    icon: Clock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-600',
    label: 'En progreso',
  },
  planned: {
    icon: Calendar,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-600',
    label: 'Planificado',
  },
}

function QuarterCard({ quarter }: { quarter: RoadmapQuarter }) {
  const StatusIcon = statusConfig[quarter.status].icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      {/* Timeline connector (desktop) */}
      <div className="hidden lg:block absolute left-1/2 top-0 w-0.5 h-full bg-neutral-200 -z-10" />

      <div className="bg-white rounded-3xl p-8 shadow-soft border-2 border-neutral-100 hover:border-primary-orange transition-all duration-300">
        {/* Quarter Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-3xl font-bold gradient-text">
                {quarter.quarter} {quarter.year}
              </h3>
              <div
                className={`inline-flex items-center gap-1.5 ${statusConfig[quarter.status].bgColor} ${statusConfig[quarter.status].color} px-3 py-1 rounded-full text-xs font-semibold`}
              >
                <StatusIcon className="w-3.5 h-3.5" />
                {statusConfig[quarter.status].label}
              </div>
            </div>
            <p className="text-neutral-600 text-sm">{quarter.period}</p>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-6">
          {quarter.milestones.map((milestone) => (
            <div key={milestone.id} className="relative pl-12">
              {/* Icon */}
              <div className="absolute left-0 top-0 w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-2xl">
                {milestone.icon}
              </div>

              {/* Content */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg font-bold text-neutral-900">
                    {milestone.title}
                  </h4>
                  {milestone.progress > 0 && (
                    <span className="text-sm font-semibold text-primary-orange">
                      {milestone.progress}%
                    </span>
                  )}
                </div>
                <p className="text-sm text-neutral-600 mb-3">
                  {milestone.description}
                </p>

                {/* Progress bar */}
                {milestone.progress > 0 && (
                  <div className="mb-3">
                    <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${milestone.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-primary"
                      />
                    </div>
                  </div>
                )}

                {/* Features list */}
                <div className="flex flex-wrap gap-2">
                  {milestone.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-neutral-100 text-neutral-700 px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function TimelineRoadmap() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Roadmap <span className="gradient-text">2026-2028</span>
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Nuestro plan de innovación y desarrollo de nuevas funcionalidades
            para los próximos años
          </p>
        </motion.div>

        {/* Timeline - Desktop: Grid 2 cols, Mobile: Stack */}
        <div className="grid lg:grid-cols-2 gap-8 relative">
          {roadmapData.map((quarter, index) => (
            <div
              key={quarter.id}
              className={index % 2 === 0 ? '' : 'lg:mt-20'}
            >
              <QuarterCard quarter={quarter} />
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-neutral-100 rounded-full px-6 py-3">
            <Calendar className="w-5 h-5 text-primary-orange" />
            <p className="text-sm text-neutral-700">
              <span className="font-semibold">Nota:</span> Las fechas son
              estimadas y pueden ajustarse según el desarrollo
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

