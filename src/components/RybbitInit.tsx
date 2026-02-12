'use client'

import { useEffect } from 'react'
import { initRybbitTracking } from '@/lib/rybbit-tracking'

/**
 * Componente para inicializar Rybbit Analytics
 * Debe montarse una sola vez en el layout principal
 */
export default function RybbitInit() {
  useEffect(() => {
    initRybbitTracking()
  }, [])

  return null
}
