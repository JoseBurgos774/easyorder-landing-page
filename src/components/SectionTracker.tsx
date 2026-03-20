'use client'

import { useEffect, useRef } from 'react'
import { trackLandingSectionViewed } from '@/lib/rybbit-tracking'

type SectionKey = 'hero' | 'benefits' | 'demo' | 'pricing' | 'faq' | 'final_cta' | 'how_it_works' | 'integrations' | 'success_stories' | 'problem_solution' | 'segment_tabs'

interface SectionTrackerProps {
  sectionKey: SectionKey
  children: React.ReactNode
  order?: number
  variant?: 'a' | 'b'
  className?: string
  as?: 'section' | 'div'
}

/**
 * Componente wrapper para trackear cuando una sección se vuelve visible
 * Dispara el evento landing_section_viewed cuando el 40% de la sección es visible
 * Solo se dispara una vez por sesión por sección
 */
export default function SectionTracker({
  sectionKey,
  children,
  order,
  variant,
  className,
  as: Component = 'section',
}: SectionTrackerProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const hasTrackedRef = useRef(false)

  useEffect(() => {
    const element = sectionRef.current
    if (!element || hasTrackedRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4 && !hasTrackedRef.current) {
            hasTrackedRef.current = true
            trackLandingSectionViewed({
              section_key: sectionKey,
              order,
              variant,
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [sectionKey, order, variant])

  return (
    <Component ref={sectionRef as any} className={className}>
      {children}
    </Component>
  )
}
