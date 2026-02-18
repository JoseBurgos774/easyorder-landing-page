'use client'

import { trackPlanSelected } from '@/lib/rybbit-tracking'
import { ReactNode } from 'react'

interface PlanSelectorProps {
  planKey: 'free' | 'trial' | 'plus' | 'pro' | 'enterprise'
  billingCycle?: 'monthly' | 'yearly'
  authMethod?: 'google' | 'facebook' | 'whatsapp' | 'email'
  source?: 'signup_flow' | 'upgrade_flow' | 'settings'
  children: ReactNode
  onClick?: () => void
}

/**
 * Componente wrapper para rastrear selección de plan
 * Dispara evento plan_selected cuando se hace click
 */
export default function PlanSelector({
  planKey,
  billingCycle = 'monthly',
  authMethod,
  source = 'signup_flow',
  children,
  onClick,
}: PlanSelectorProps) {
  const handleClick = () => {
    // Rybbit: Rastrear selección de plan
    trackPlanSelected({
      plan_key: planKey,
      billing_cycle: billingCycle,
      auth_method: authMethod,
      source: source,
    })
    
    // Ejecutar callback si existe
    onClick?.()
  }

  return (
    <div onClick={handleClick} role="button" tabIndex={0}>
      {children}
    </div>
  )
}
