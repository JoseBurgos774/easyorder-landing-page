'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { LucideIcon, TrendingDown, TrendingUp } from 'lucide-react'

interface MetricCardProps {
  titulo: string
  valor: string | number
  cambio?: number // Porcentaje de cambio vs ayer
  icono: LucideIcon
  color?: string
  formato?: 'moneda' | 'numero' | 'porcentaje'
  delay?: number
}

export default function MetricCard({
  titulo,
  valor,
  cambio,
  icono: Icon,
  color = 'from-primary-yellow to-primary-orange',
  formato = 'numero',
  delay = 0,
}: MetricCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === 'string') return val

    switch (formato) {
      case 'moneda':
        return `$${val.toLocaleString('es-MX')}`
      case 'porcentaje':
        return `${val}%`
      default:
        return val.toLocaleString('es-MX')
    }
  }

  const isPositive = cambio && cambio > 0
  const isNegative = cambio && cambio < 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        {cambio !== undefined && cambio !== 0 && (
          <div className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold',
            isPositive && 'bg-green-100 text-green-700',
            isNegative && 'bg-red-100 text-red-700'
          )}>
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(cambio)}%</span>
          </div>
        )}
      </div>

      <div>
        <p className="text-3xl font-bold gradient-text mb-1">
          {formatValue(valor)}
        </p>
        <p className="text-sm text-neutral-600">{titulo}</p>
      </div>

      {cambio !== undefined && (
        <p className="text-xs text-neutral-500 mt-2">
          vs ayer
        </p>
      )}
    </motion.div>
  )
}

