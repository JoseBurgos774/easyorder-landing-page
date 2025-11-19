'use client'

import { useUTMTracking } from '@/hooks/useUTMTracking'

/**
 * Componente wrapper para tracking de UTM
 * Separado para poder usar Suspense boundary
 */
export default function UTMTracker() {
  useUTMTracking()
  return null
}

