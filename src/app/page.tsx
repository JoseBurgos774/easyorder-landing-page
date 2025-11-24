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

  // If coming from the demo page CTA, smoothly scroll to the demo section without changing URL
  useEffect(() => {
    if (typeof window === "undefined") return;
    const shouldScroll = sessionStorage.getItem("scrollToDemo") === "1";
    if (!shouldScroll) return;

    const tryScroll = () => {
      const el = document.getElementById("demo");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        sessionStorage.removeItem("scrollToDemo");
        return true;
      }
      return false;
    };

    // Try immediately, then retry a few times in case content isn't ready yet
    if (!tryScroll()) {
      let attempts = 0;
      const interval = setInterval(() => {
        attempts += 1;
        if (tryScroll() || attempts > 20) {
          clearInterval(interval);
        }
      }, 100);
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
