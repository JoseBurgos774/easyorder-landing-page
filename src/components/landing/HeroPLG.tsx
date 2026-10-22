"use client";

import { Button } from "@/components/ui/button";
import {
  trackCBQCTAClick,
  trackCBQCustomEvent,
  trackCBQLead,
} from "@/lib/signals-gateway";
import {
  trackSignupStarted,
  trackLandingSectionViewed,
  trackFeatureUsed,
  trackEmailSubmitted,
  trackSignupCompleted,
  trackRegistrationPendingVerification,
} from "@/lib/rybbit-tracking";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  Play,
  Star,
  QrCode,
  Wallet,
  Package,
  BarChart3,
  HelpCircle,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { useAuthModal } from "@/contexts/AuthModalContext";
import { useEffect, useRef, useState } from "react";
import { registerOwnerEmail } from "@/lib/api/auth";

const trustBadges = [
  { icon: CreditCard, text: "Sin tarjeta de crédito" },
  { icon: Clock, text: "Configuración en 5 min" },
  { icon: Calendar, text: "Cancela cuando quieras" },
];

const benefits = [
  { icon: QrCode, text: "QR para menú digital" },
  { icon: Wallet, text: "Control de pagos" },
  { icon: Package, text: "Gestión de stock" },
  { icon: BarChart3, text: "Reportes en tiempo real" },
];

const stats = [
  { value: "500+", label: "Restaurantes activos" },
  { value: "10 min", label: "Cierre promedio" },
  { value: "0%", label: "Comisiones ocultas" },
  { value: "14 días", label: "Trial gratis" },
];

export default function HeroPLG() {
  const { openModal } = useAuthModal();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasTrackedVideoRef = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTrackedSectionRef = useRef(false);

  // Inline email form state
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    // Track PLG Landing View
    trackCBQCustomEvent("PLGLandingView", {
      page: "home",
      section: "hero",
    });
  }, []);

  // Track section viewed con IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current || hasTrackedSectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            trackLandingSectionViewed({ section_key: "hero" });
            hasTrackedSectionRef.current = true;
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {
        // Browser blocked autoplay, no action needed
      });
    }
  }, []);

  const handleTrialCTA = () => {
    // Rybbit: signup_started
    trackSignupStarted({ cta_location: "hero" });

    trackCBQLead({
      contentName: "PLG Hero Trial CTA",
      contentCategory: "CTA",
      value: 30,
    });
    trackCBQCTAClick({
      ctaName: "Prueba Gratis 14 Días",
      ctaLocation: "hero_plg_main",
    });
    trackCBQCustomEvent("PLGTrialCTAClicked", {
      plan_type: "trial",
      location: "hero",
    });
    openModal();
  };

  const handleSecondaryClick = () => {
    trackCBQCTAClick({
      ctaName: "Ver Cómo Funciona",
      ctaLocation: "hero_plg_secondary",
    });
    // Smooth scroll to HowItWorks section
    document
      .getElementById("como-funciona")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleVideoPlay = () => {
    if (hasTrackedVideoRef.current) return;
    hasTrackedVideoRef.current = true;

    // Rybbit: feature_used
    trackFeatureUsed({ feature_key: "video_played", context: "hero" });

    trackCBQCustomEvent("PLGVideoPlayed", {
      video_id: "hero_demo",
      location: "hero_plg",
    });
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    // Track email submission attempt
    const emailDomain = email.split("@")[1];
    trackEmailSubmitted({ email_domain: emailDomain });
    trackCBQLead({
      contentName: "Hero Inline Email Form",
      contentCategory: "Lead Capture",
      value: 40,
    });

    try {
      const result = await registerOwnerEmail(email, {
        source: "landing_hero_inline",
        metadata: { form_type: "inline_hero" },
      });

      if (result.pendingVerification) {
        trackRegistrationPendingVerification({
          auth_method: "email",
          email_domain: emailDomain,
        });

        trackCBQCustomEvent("InlineEmailFormSuccess", {
          location: "hero",
          pending_verification: true,
        });

        window.location.href = `/verify-email?email=${encodeURIComponent(result.correo || email)}`;
        return;
      }

      if (result.success) {
        trackSignupCompleted({ auth_method: "email" });

        trackCBQCustomEvent("InlineEmailFormSuccess", {
          location: "hero",
          pending_verification: false,
        });

        // Redirigir a verificación de correo
        window.location.href = `/verify-email?email=${encodeURIComponent(result.correo || email)}`;
        return;
      } else {
        setSubmitError(result.message || "Error al registrar el correo");
      }
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : "Error al procesar la solicitud";
      setSubmitError(errorMsg);
      trackCBQCustomEvent("InlineEmailFormError", {
        location: "hero",
        error: errorMsg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-soft"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-72 h-72 bg-primary-yellow/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-primary-orange/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-success/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Tu restaurante <span className="gradient-text">funcionando</span>
              <br />
              en 10 minutos
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-neutral-700 mb-4 leading-relaxed"
            >
              Pedidos, operación, cierre y reporte en un solo lugar.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-lg md:text-xl font-semibold text-neutral-900 mb-8 leading-relaxed"
            >
              Configura tu menú y recibe tu primer pedido hoy mismo.
            </motion.p>

            {/* Benefits List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-x-8 gap-y-3 mb-8 p-4 rounded-lg"
            >
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-neutral-700"
                  >
                    <Icon className="w-5 h-5 text-[#4d9863]" />
                    <span className="text-sm font-medium">{benefit.text}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Inline Email Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-6"
            >
              {submitSuccess ? (
                <div className="bg-[#eaf6ee] border-2 border-[#4d9863] rounded-2xl p-6 text-center">
                  <CheckCircle className="w-12 h-12 text-[#4d9863] mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    ¡Registro exitoso!
                  </h3>
                  <p className="text-neutral-700">
                    Revisa tu correo para verificar tu cuenta y comenzar a usar
                    easy order.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tucorreo@ejemplo.com"
                      required
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-4 text-base rounded-xl border-2 border-neutral-200 focus:border-primary-orange focus:outline-none focus:ring-2 focus:ring-primary-orange/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    <Button
                      type="submit"
                      size="xl"
                      disabled={isSubmitting || !email}
                      className="group whitespace-nowrap min-w-[200px]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                          Procesando...
                        </>
                      ) : (
                        <>
                          Comenzar Gratis
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                  {submitError && (
                    <p className="text-sm text-red-600 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" />
                      {submitError}
                    </p>
                  )}
                </form>
              )}
            </motion.div>

            {/* Secondary CTA - Modal fallback */}
            {!submitSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 }}
                className="flex flex-col sm:flex-row gap-3 mb-6"
              >
                <button
                  onClick={handleTrialCTA}
                  className="text-sm text-neutral-600 hover:text-primary-orange transition-colors underline"
                >
                  O usa el registro completo
                </button>
                <span className="hidden sm:inline text-neutral-300">|</span>
                <a
                  href="/precios"
                  className="text-sm text-neutral-600 hover:text-primary-orange transition-colors underline"
                >
                  Ver planes y precios
                </a>
              </motion.div>
            )}

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-3 mb-6"
            >
              {trustBadges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-neutral-600"
                  >
                    <Icon className="w-5 h-5 text-[#4d9863]" />
                    <span className="text-sm font-medium">{badge.text}</span>
                  </div>
                );
              })}
            </motion.div>
            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[
                  { name: "Lilou", src: "/restaurantes/Lilou.png" },
                  { name: "San Lucero", src: "/restaurantes/San Lucero.jpg" },
                  {
                    name: "Taberna del León",
                    src: "/restaurantes/Taberna del Leon.png",
                  },
                  { name: "Trastevere", src: "/restaurantes/Trastevere.png" },
                ].map((restaurant, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-white shadow-sm"
                  >
                    <Image
                      src={restaurant.src}
                      alt={restaurant.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary-yellow text-primary-yellow"
                    />
                  ))}
                </div>
                <p className="text-sm text-neutral-600">
                  <span className="font-semibold">500+ restaurantes</span>{" "}
                  cierran el día con easy order
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Video/Demo Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-20 scale-110" />

              {/* Main visual container */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Browser-like header */}
                <div className="bg-neutral-100 px-4 py-3 flex items-center gap-2 border-b border-neutral-200">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="bg-white rounded-full px-4 py-1 text-xs text-neutral-500 border border-neutral-200">
                      admin.easyorder.mx
                    </div>
                  </div>
                </div>

                {/* Video/Demo content */}
                <div className="aspect-[4/3] relative bg-[#FFF8E7]">
                  <video
                    ref={videoRef}
                    src="https://easyorder-landing-page.s3.us-east-2.amazonaws.com/Videos/CORTE+DE+CAJA+LP+CS.mp4"
                    //poster="/video-poster.jpg"
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    playsInline
                    loop
                    preload="auto"
                    onPlay={handleVideoPlay}
                  />

                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/80 to-transparent" />
                </div>

                {/* Caption bar */}
                <div className="bg-white px-6 py-4 border-t border-neutral-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#4d9863]" />
                      <span className="text-sm font-medium text-neutral-700">
                        Cierre del día completado
                      </span>
                    </div>
                    <span className="text-xs text-neutral-500">Hace 2 min</span>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              {/* Help Bubble */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
                style={{ cursor: "pointer", opacity: 0.95 }}
              >
                <div className="w-10 h-10 bg-[#4d9863]/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-[#4d9863]" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Reporte enviado</p>
                  <p className="text-sm font-bold text-neutral-900">WhatsApp</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-[#4d9863]/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#4d9863]" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">Tiempo de cierre</p>
                  <p className="text-sm font-bold text-neutral-900">10 min</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white rounded-2xl shadow-soft"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
