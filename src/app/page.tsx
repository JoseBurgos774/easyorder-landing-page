'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import UTMTracker from '@/components/UTMTracker'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { Suspense } from 'react'

// PLG Landing Components
import FAQPLG from '@/components/landing/FAQPLG'
import FinalCTA from '@/components/landing/FinalCTA'
import HeroPLG from '@/components/landing/HeroPLG'
import HowItWorks from '@/components/landing/HowItWorks'
import Integrations from '@/components/landing/Integrations'
import PricingPLG from '@/components/landing/PricingPLG'
import ProblemSolution from '@/components/landing/ProblemSolution'
import SegmentTabs from '@/components/landing/SegmentTabs'
import SuccessStories from '@/components/landing/SuccessStories'

export default function HomePage() {
  useScrollTracking()

  return (
    <>
      <Suspense fallback={null}>
        <UTMTracker />
      </Suspense>

      <Navbar />
      
      <main>
        <HeroPLG />
        <ProblemSolution />
        <HowItWorks />
        <SegmentTabs />
        <SuccessStories />
        <Integrations />
        <PricingPLG />
        <FAQPLG />
        <FinalCTA />
      </main>
      
      <Footer />
    </>
  )
}
