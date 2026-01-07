'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import UTMTracker from '@/components/UTMTracker'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { Suspense } from 'react'

// PLG Landing Components
import FAQPLG from './components/FAQPLG'
import FinalCTA from './components/FinalCTA'
import HeroPLG from './components/HeroPLG'
import HowItWorks from './components/HowItWorks'
import Integrations from './components/Integrations'
import PricingPLG from './components/PricingPLG'
import ProblemSolution from './components/ProblemSolution'
import SegmentTabs from './components/SegmentTabs'
import SuccessStories from './components/SuccessStories'

export default function Landing2Page() {
  // Track scroll depth para analytics
  useScrollTracking()

  return (
    <>
      {/* Suspense boundary para useSearchParams en UTMTracker */}
      <Suspense fallback={null}>
        <UTMTracker />
      </Suspense>

      <Navbar />
      
      <main>
        {/* Hero Section - Propuesta de valor principal */}
        <HeroPLG />
        
        {/* Problema/Solución - Antes vs Después */}
        <ProblemSolution />
        
        {/* Cómo Funciona - 5 pasos */}
        <HowItWorks />
        
        {/* Segmentación por Giro - Tabs interactivos */}
        <SegmentTabs />
        
        {/* Casos de Éxito - Testimonios con métricas */}
        <SuccessStories />
        
        {/* Integraciones - Apps de delivery, pagos, etc. */}
        <Integrations />
        
        {/* Pricing con Trial prominente */}
        <PricingPLG />
        
        {/* FAQ específico para PLG */}
        <FAQPLG />
        
        {/* CTA Final */}
        <FinalCTA />
      </main>
      
      <Footer />
    </>
  )
}

