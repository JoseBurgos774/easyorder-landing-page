'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import SectionTracker from '@/components/SectionTracker'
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
        <SectionTracker sectionKey="hero" order={1}>
          <HeroPLG />
        </SectionTracker>
        <SectionTracker sectionKey="problem_solution" order={2}>
          <ProblemSolution />
        </SectionTracker>
        <SectionTracker sectionKey="how_it_works" order={3}>
          <HowItWorks />
        </SectionTracker>
        <SectionTracker sectionKey="segment_tabs" order={4}>
          <SegmentTabs />
        </SectionTracker>
        <SectionTracker sectionKey="success_stories" order={5}>
          <SuccessStories />
        </SectionTracker>
        <SectionTracker sectionKey="integrations" order={6}>
          <Integrations />
        </SectionTracker>
        <SectionTracker sectionKey="pricing" order={7}>
          <PricingPLG />
        </SectionTracker>
        <SectionTracker sectionKey="faq" order={8}>
          <FAQPLG />
        </SectionTracker>
        <SectionTracker sectionKey="final_cta" order={9}>
          <FinalCTA />
        </SectionTracker>
      </main>

      <Footer />
    </>
  )
}
