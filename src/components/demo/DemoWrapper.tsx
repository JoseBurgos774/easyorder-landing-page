"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import ResponsiveViewport from "@/components/demo/ResponsiveViewport";

interface DemoWrapperProps {
  children: ReactNode;
  type: "mobile" | "desktop";
  title: string;
  onBack?: () => void;
  onReset?: () => void;
  resizableViewport?: boolean;
  viewportInitialWidth?: number;
  // When true, keep showing the mobile phone frame even on real phones
  // (used for the Cliente demo to preserve the original look on mobile devices)
  alwaysShowFrameOnPhone?: boolean;
}

export default function DemoWrapper({
  children,
  type,
  title,
  onBack,
  onReset,
  resizableViewport = false,
  viewportInitialWidth,
  alwaysShowFrameOnPhone = false,
}: DemoWrapperProps) {
  const router = useRouter();
  const [resetKey, setResetKey] = useState(0);
  const [isPhone, setIsPhone] = useState(false);

  // Detect real device viewport to force phone-only experience
  useEffect(() => {
    const compute = () => {
      if (typeof window === "undefined") return;
      const w = window.innerWidth;
      // Use a conservative threshold so tablets fall into non-phone branch
      setIsPhone(w <= 500);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  const handleReset = () => {
    // Bump key to force remount of the demo subtree and viewport
    setResetKey((k) => k + 1);
    if (onReset) onReset();
  };

  const goToDemoOnHome = () => {
    try {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("scrollToDemo", "1");
      }
    } catch {}
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-soft py-8">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-8">
          <div className="flex items-center gap-4">
            <Image
              src="/EasyOrder.png"
              alt="EasyOrder"
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                Demo Interactiva
              </h1>
              <p className="text-sm text-neutral-600">{title}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:ml-auto">
            {onBack && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Cambiar Rol
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reiniciar
            </Button>
          </div>
        </div>

        {/* Device Frame */}
        <div className="flex justify-center">
          {isPhone && !alwaysShowFrameOnPhone ? (
            // Phone-only: render content directly, no frames, no resizer, full width
            <div className="w-full" key={resetKey}>
              {children}
            </div>
          ) : type === "mobile" ? (
            // Mobile Frame (iPhone-like)
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md"
            >
              {/* Browser Frame */}
              <div className="bg-neutral-100 rounded-t-2xl p-3 flex items-center">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div className="flex-1 mx-2 bg-white rounded-lg px-4 py-1 text-sm text-neutral-500">
                  app.easyorder.mx/cenaduria-los-compadres
                </div>
              </div>

              {/* Phone Frame */}
              <div className="relative bg-neutral-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Notch */}
                  <div className="bg-neutral-900 h-8 flex items-center justify-center relative">
                    <div className="w-28 h-6 bg-neutral-800 rounded-full" />
                  </div>

                  {/* Screen Content */}
                  <div className="relative bg-white h-[700px] sm:h-[850px]">
                    <div className="h-full overflow-hidden" key={resetKey}>
                      {resizableViewport
                        ? // For mobile we still allow width control, but bound by device frame width
                          // We'll just render children directly here to keep the phone frame
                          children
                        : children}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            // Desktop Frame (Browser-like)
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-[1440px]"
            >
              {/* Browser Frame */}
              <div className="bg-neutral-100 rounded-t-2xl p-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div className="flex-1 mx-4 bg-white rounded-lg px-4 py-1 text-sm text-neutral-500">
                  admin.easyorder.mx/dashboard
                </div>
              </div>

              {/* Content */}
              <div className="bg-white shadow-2xl rounded-b-2xl overflow-hidden min-h-[500px] sm:min-h-[700px]">
                {resizableViewport ? (
                  // Use responsive viewport iframe to simulate real viewport width
                  <div className="py-4">
                    <ResponsiveViewport
                      key={resetKey}
                      initialWidth={viewportInitialWidth ?? 1024}
                      minWidth={360}
                      maxWidth={1280}
                    >
                      {children}
                    </ResponsiveViewport>
                  </div>
                ) : (
                  <div key={resetKey}>{children}</div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* CTA Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <p className="text-neutral-700 mb-4">
              ¿Te gusta lo que ves? Agenda una demo personalizada con datos de
              tu restaurante
            </p>
            <Button
              size="lg"
              onClick={goToDemoOnHome}
              className="cursor-pointer"
            >
              Solicitar Demo Personalizada
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
