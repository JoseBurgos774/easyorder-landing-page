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
import { Suspense } from "react";

export default function DeprecatedHomePage() {
  useScrollTracking();

  return (
    <>
      <Suspense fallback={null}>
        <UTMTracker />
      </Suspense>

      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <DemoFormProgressive />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
