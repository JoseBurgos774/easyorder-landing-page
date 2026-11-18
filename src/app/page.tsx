'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import SectionTracker from '@/components/SectionTracker'
import { useScrollTracking } from '@/hooks/useScrollTracking'

// PLG Landing Components
import FAQPLG from '@/components/landing/FAQPLG'
import FinalCTA from '@/components/landing/FinalCTA'
import HeroPLG from '@/components/landing/HeroPLG'
import HowItWorks from '@/components/landing/HowItWorks'
import PricingPLG from '@/components/landing/PricingPLG'
import ProblemSolution from '@/components/landing/ProblemSolution'
import SegmentTabs from '@/components/landing/SegmentTabs'
// RETIRO-TESTIMONIOS (2026-11-18) — seccion "Casos de Exito" desactivada: sus
// tres casos eran negocios, duenos y metricas inventadas. El componente se
// conserva en el repo, pero no debe volver a montarse.
// import SuccessStories from '@/components/landing/SuccessStories'

export default function HomePage() {
  useScrollTracking()

  return (
    <>
      {/* UTMTracker vive en el layout raiz: cubre todas las paginas, no solo esta. */}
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
        {/* order 5 y 6 no se renumeran: los valores 7, 8 y 9 conservan la serie
            historica de section_order en Rybbit.

            RETIRO-TESTIMONIOS: la seccion 5 no se monta porque su contenido era
            prueba social inventada. El componente sigue en el repo, inutilizado:
        <SectionTracker sectionKey="success_stories" order={5}>
          <SuccessStories />
        </SectionTracker>
        */}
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
