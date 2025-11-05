'use client'

import FeaturesGrid from '@/components/proximamente/FeaturesGrid'
import GeoInsightsDemo from '@/components/proximamente/GeoInsightsDemo'
import HeroProximamente from '@/components/proximamente/HeroProximamente'
import NotificationForm from '@/components/proximamente/NotificationForm'
import TimelineRoadmap from '@/components/proximamente/TimelineRoadmap'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { useScrollTracking } from '@/hooks/useScrollTracking'

export default function ProximamentePage() {
  useScrollTracking()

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

