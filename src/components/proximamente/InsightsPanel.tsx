'use client'

import { Button } from '@/components/ui/button'
import { insightsMock } from '@/data/geoInsightsMockData'
import { motion } from 'framer-motion'
import {
    AlertCircle,
    BarChart3,
    CheckCircle,
    ChevronDown,
    ChevronUp,
    MapPin,
    TrendingUp,
    X,
} from 'lucide-react'
import { useState } from 'react'

const tipoConfig = {
  growth: {
    icon: TrendingUp,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    label: 'Oportunidad de crecimiento',
  },
  expansion: {
    icon: MapPin,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    label: 'Expansión',
  },
  marketing: {
    icon: BarChart3,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    label: 'Marketing',
  },
  pricing: {
    icon: AlertCircle,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    label: 'Precios',
  },
}

interface InsightsPanelProps {
  selectedRubro: string
  selectedHorizonte: string
}

export default function InsightsPanel({
  selectedRubro,
  selectedHorizonte,
}: InsightsPanelProps) {
  const [expandedInsight, setExpandedInsight] = useState<string | null>(
    insightsMock[0]?.id || null
  )
  const [appliedInsights, setAppliedInsights] = useState<string[]>([])
  const [dismissedInsights, setDismissedInsights] = useState<string[]>([])

  const handleApply = (insightId: string) => {
    setAppliedInsights((prev) => [...prev, insightId])
    setTimeout(() => {
      setAppliedInsights((prev) => prev.filter((id) => id !== insightId))
    }, 3000)
  }

  const handleDismiss = (insightId: string) => {
    setDismissedInsights((prev) => [...prev, insightId])
  }

  const visibleInsights = insightsMock.filter(
    (insight) => !dismissedInsights.includes(insight.id)
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-neutral-900">
            Insights y Recomendaciones
          </h3>
          <p className="text-sm text-neutral-600">
            {visibleInsights.length} insights disponibles
          </p>
        </div>

        {/* Filters info */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-xs bg-neutral-100 px-3 py-1 rounded-full text-neutral-700">
            {selectedRubro}
          </span>
          <span className="text-xs bg-neutral-100 px-3 py-1 rounded-full text-neutral-700">
            {selectedHorizonte}
          </span>
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-3">
        {visibleInsights.length === 0 ? (
          <div className="text-center py-12 bg-neutral-50 rounded-2xl">
            <p className="text-neutral-600">
              No hay insights disponibles para los filtros seleccionados
            </p>
          </div>
        ) : (
          visibleInsights.map((insight, index) => {
            const TipoIcon = tipoConfig[insight.tipo].icon
            const isExpanded = expandedInsight === insight.id
            const isApplied = appliedInsights.includes(insight.id)

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border-2 border-neutral-100 hover:border-primary-orange transition-all duration-200 overflow-hidden"
              >
                {/* Header */}
                <div
                  className="p-4 cursor-pointer"
                  onClick={() =>
                    setExpandedInsight(isExpanded ? null : insight.id)
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      {/* Icon */}
                      <div
                        className={`w-10 h-10 rounded-lg ${tipoConfig[insight.tipo].bgColor} flex items-center justify-center flex-shrink-0`}
                      >
                        <TipoIcon
                          className={`w-5 h-5 ${tipoConfig[insight.tipo].color}`}
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-neutral-900 text-sm">
                            {insight.titulo}
                          </h4>
                          {isApplied && (
                            <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Aplicado
                            </span>
                          )}
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 mb-2">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {insight.zona}
                          </span>
                          <span>•</span>
                          <span>{insight.rubro}</span>
                          <span>•</span>
                          <span
                            className={`font-semibold ${tipoConfig[insight.tipo].color}`}
                          >
                            {tipoConfig[insight.tipo].label}
                          </span>
                        </div>

                        {/* Score */}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-primary"
                              style={{ width: `${insight.score * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-neutral-700">
                            {Math.round(insight.score * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Expand/Collapse */}
                    <button className="flex-shrink-0 text-neutral-400 hover:text-neutral-600 transition-colors">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-neutral-100 p-4 bg-neutral-50"
                  >
                    {/* Description */}
                    <p className="text-sm text-neutral-700 mb-4 leading-relaxed">
                      {insight.descripcion}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {insight.metricas.map((metrica, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-lg p-3 border border-neutral-200"
                        >
                          <p className="text-xs text-neutral-600 mb-1">
                            {metrica.label}
                          </p>
                          <p className="text-lg font-bold text-neutral-900">
                            {metrica.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Acciones */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-neutral-900 mb-2">
                        Acciones recomendadas:
                      </p>
                      <ul className="space-y-2">
                        {insight.acciones.map((accion, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-neutral-700"
                          >
                            <CheckCircle className="w-4 h-4 text-primary-orange flex-shrink-0 mt-0.5" />
                            <span>{accion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Confianza */}
                    <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-700">
                          Confianza del modelo:
                        </span>
                        <span className="font-bold text-blue-600">
                          {Math.round(insight.confianza * 100)}%
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleApply(insight.id)
                        }}
                        size="sm"
                        className="flex-1"
                        disabled={isApplied}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle className="mr-2 w-4 h-4" />
                            Aplicado
                          </>
                        ) : (
                          'Aplicar'
                        )}
                      </Button>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDismiss(insight.id)
                        }}
                        variant="secondary"
                        size="sm"
                      >
                        <X className="mr-2 w-4 h-4" />
                        Descartar
                      </Button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })
        )}
      </div>

      {/* Summary Stats */}
      {visibleInsights.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-600">
              {visibleInsights.filter((i) => i.score >= 0.8).length}
            </p>
            <p className="text-xs text-green-700">Alta prioridad</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">
              {appliedInsights.length}
            </p>
            <p className="text-xs text-blue-700">Aplicados</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-orange-600">
              {dismissedInsights.length}
            </p>
            <p className="text-xs text-orange-700">Descartados</p>
          </div>
        </div>
      )}
    </div>
  )
}

