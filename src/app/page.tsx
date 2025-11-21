"use client";

import DemoFormProgressive from "@/components/sections/DemoFormProgressive";
import FAQ from "@/components/sections/FAQ";
import Features from "@/components/sections/Features";
import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import UTMTracker from "@/components/UTMTracker";
import { useScrollTracking } from "@/hooks/useScrollTracking";
import { Suspense, useEffect } from "react";
// SEO está configurado en layout.tsx usando metadata API de Next.js 13+

export default function HomePage() {
  // Track scroll depth para analytics
  useScrollTracking();

  // Force scroll to top on page load
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Disable default scroll restoration to prevent browser from remembering scroll position
      if (window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      {/* Suspense boundary para useSearchParams en UTMTracker */}
      <Suspense fallback={null}>
        <UTMTracker />
      </Suspense>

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
  );
}
