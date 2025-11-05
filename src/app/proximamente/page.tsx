'use client'

import FeaturesGrid from '@/components/proximamente/FeaturesGrid'
import GeoInsightsDemo from '@/components/proximamente/GeoInsightsDemo'
import HeroProximamente from '@/components/proximamente/HeroProximamente'
import NotificationForm from '@/components/proximamente/NotificationForm'
import TimelineRoadmap from '@/components/proximamente/TimelineRoadmap'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { useEffect } from 'react'

export default function ProximamentePage() {
  useScrollTracking()

  // Asegurar que la página inicie desde arriba
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <HeroProximamente />
        <GeoInsightsDemo />
        <FeaturesGrid />
        <TimelineRoadmap />
        <NotificationForm />
      </main>
      <Footer />
    </>
  )
}

