'use client'

import { useEffect } from 'react'
import { trackActivationMilestone } from '@/lib/rybbit-tracking'

/**
 * Componente para trackear tiempo en página
 * Dispara activation_milestone_reached en 10s, 30s, 60s
 */
export default function TimeOnPageTracker() {
  useEffect(() => {
    // Track 10 segundos
    const timer10s = setTimeout(() => {
      trackActivationMilestone({ milestone_key: 'time_10s' })
    }, 10000)

    // Track 30 segundos
    const timer30s = setTimeout(() => {
      trackActivationMilestone({ milestone_key: 'time_30s' })
    }, 30000)

    // Track 60 segundos
    const timer60s = setTimeout(() => {
      trackActivationMilestone({ milestone_key: 'time_60s' })
    }, 60000)

    // Cleanup
    return () => {
      clearTimeout(timer10s)
      clearTimeout(timer30s)
      clearTimeout(timer60s)
    }
  }, [])

  return null
}
