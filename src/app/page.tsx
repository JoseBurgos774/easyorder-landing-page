'use client'

import DemoFormProgressive from '@/components/sections/DemoFormProgressive'
import FAQ from '@/components/sections/FAQ'
import Features from '@/components/sections/Features'
import Hero from '@/components/sections/Hero'
import Pricing from '@/components/sections/Pricing'
import Testimonials from '@/components/sections/Testimonials'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { useUTMTracking } from '@/hooks/useUTMTracking'
// SEO está configurado en layout.tsx usando metadata API de Next.js 13+

export default function HomePage() {
  // Track scroll depth para analytics
  useScrollTracking()

  // Captura automática de parámetros UTM para atribución de campañas
  useUTMTracking()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        {/* <Testimonials /> */}
        <DemoFormProgressive />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
