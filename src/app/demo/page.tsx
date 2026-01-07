"use client";

import AdminDemo from "@/components/demo/AdminDemo";
import ClienteDemo from "@/components/demo/ClienteDemo";
import RoleSelectorModal from "@/components/demo/RoleSelectorModal";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import { DemoProvider, useDemo } from "@/contexts/DemoContext";
import { trackCBQCustomEvent } from "@/lib/signals-gateway";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Check,
  Gift,
  MousePointerClick,
  Play,
  Smartphone,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

// Trial Banner Component for PLG
function TrialBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-primary text-white py-3 px-4 shadow-lg"
    >
      <div className="container-custom flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Gift className="w-5 h-5" />
          <span className="font-medium">
            <span className="font-bold">Trial Gratis 14 Días</span> - Explora todas las funciones sin límites
          </span>
        </div>
        <button
          onClick={onDismiss}
          className="p-1 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Cerrar banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}

function DemoContent() {
  const { selectedRole, plgState } = useDemo();
  const [showRoleSelector, setShowRoleSelector] = useState(!selectedRole);
  const [showTrialBanner, setShowTrialBanner] = useState(false);

  // When role is cleared (null), automatically open the role selector modal
  useEffect(() => {
    if (!selectedRole) {
      setShowRoleSelector(true);
    }
  }, [selectedRole]);

  // Handle PLG trial mode
  useEffect(() => {
    if (plgState.isTrialMode) {
      setShowTrialBanner(true);
      // Track PLG demo view
      trackCBQCustomEvent("PLGDemoView", {
        source: plgState.source || "direct",
        segment: plgState.segment || "none",
        trial_mode: true,
      });
    }
  }, [plgState]);

  // Mostrar demo según rol seleccionado
  if (selectedRole === "cliente") {
    return (
      <>
        <AnimatePresence>
          {showTrialBanner && <TrialBanner onDismiss={() => setShowTrialBanner(false)} />}
        </AnimatePresence>
        <div className={showTrialBanner ? "pt-12" : ""}>
          <ClienteDemo />
        </div>
      </>
    );
  }

  if (selectedRole === "admin") {
    return (
      <>
        <AnimatePresence>
          {showTrialBanner && <TrialBanner onDismiss={() => setShowTrialBanner(false)} />}
        </AnimatePresence>
        <div className={showTrialBanner ? "pt-12" : ""}>
          <AdminDemo />
        </div>
      </>
    );
  }

  // Si no hay rol seleccionado, mostrar landing
  return (
    <DemoLanding
      onStart={() => setShowRoleSelector(true)}
      showRoleSelector={showRoleSelector}
      setShowRoleSelector={setShowRoleSelector}
      showTrialBanner={showTrialBanner}
      setShowTrialBanner={setShowTrialBanner}
    />
  );
}

const features = [
  {
    icon: Smartphone,
    titulo: "Menú Digital Interactivo",
    descripcion: "Experimenta ordenar como un cliente real",
  },
  {
    icon: BarChart3,
    titulo: "Dashboard Multi-sucursal",
    descripcion: "Explora métricas de 3 sucursales en tiempo real",
  },
  {
    icon: Zap,
    titulo: "Sin Registro",
    descripcion: "Prueba todas las funciones sin crear cuenta",
  },
  {
    icon: MousePointerClick,
    titulo: "100% Interactivo",
    descripcion: "Datos reales, simulación completa",
  },
];

const benefits = [
  "Experimenta el menú digital QR",
  "Explora el dashboard de administrador",
  "Visualiza métricas en tiempo real",
  "Prueba el sistema de pedidos",
  "Sin límite de tiempo",
  "Datos mockup realistas",
];

function DemoLanding({
  onStart,
  showRoleSelector,
  setShowRoleSelector,
  showTrialBanner,
  setShowTrialBanner,
}: {
  onStart: () => void;
  showRoleSelector: boolean;
  setShowRoleSelector: (value: boolean) => void;
  showTrialBanner?: boolean;
  setShowTrialBanner?: (value: boolean) => void;
}) {
  return (
    <>
      <AnimatePresence>
        {showTrialBanner && setShowTrialBanner && (
          <TrialBanner onDismiss={() => setShowTrialBanner(false)} />
        )}
      </AnimatePresence>
      <Navbar />
      <main className={`bg-white ${showTrialBanner ? "pt-12" : ""}`}>
        {/* Hero Section */}
        <section className="section-padding bg-gradient-soft min-h-screen flex items-center">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-soft">
                  <Sparkles className="w-5 h-5 text-primary-yellow" />
                  <span className="font-semibold text-neutral-800">
                    Demo 100% Interactiva
                  </span>
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-center mb-6 leading-tight"
              >
                Prueba EasyOrder
                <br />
                <span className="gradient-text">ahora mismo</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-neutral-700 text-center mb-12 max-w-3xl mx-auto"
              >
                Experimenta cómo funciona EasyOrder desde la perspectiva del
                cliente o del administrador. Sin registro, sin límites.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex justify-center mb-16"
              >
                <Button
                  size="xl"
                  onClick={onStart}
                  className="group text-lg px-12 py-6 h-auto"
                >
                  <Play className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                  Iniciar Demo Interactiva
                </Button>
              </motion.div>

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
              >
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white rounded-xl p-6 shadow-soft text-center"
                    >
                      <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-bold mb-2">{feature.titulo}</h3>
                      <p className="text-sm text-neutral-600">
                        {feature.descripcion}
                      </p>
                    </div>
                  );
                })}
              </motion.div>

              {/* Benefits List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-soft"
              >
                <h3 className="text-2xl font-bold text-center mb-6">
                  ¿Qué puedes probar?
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-neutral-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-12 text-center"
              >
                <div className="flex items-center justify-center gap-8 text-sm text-neutral-600">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary-orange" />
                    <span>500+ restaurantes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-success" />
                    <span>Sin tarjeta de crédito</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary-yellow" />
                    <span>Demo instantánea</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ¿Listo para ver EasyOrder en acción?
              </h2>
              <p className="text-lg text-neutral-600 mb-8">
                Elige tu perspectiva y comienza a explorar
              </p>
              <Button size="xl" onClick={onStart}>
                Comenzar Ahora
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Role Selector Modal */}
      {showRoleSelector && (
        <RoleSelectorModal onClose={() => setShowRoleSelector(false)} />
      )}
    </>
  );
}

export default function DemoPage() {
  return (
    <DemoProvider>
      <DemoContent />
    </DemoProvider>
  );
}
