"use client";

import { useDemo } from "@/contexts/DemoContext";
import { motion } from "framer-motion";
import { BarChart3, ChevronRight, Smartphone, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface RoleSelectorModalProps {
  onClose: () => void;
}

export default function RoleSelectorModal({ onClose }: RoleSelectorModalProps) {
  const { setSelectedRole } = useDemo();

  const handleRoleSelect = (role: "cliente" | "admin") => {
    setSelectedRole(role);
    onClose();
  };

  // Close on ESC key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Prevent background scroll while modal is open
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = (html.style as any).overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    (html.style as any).overscrollBehavior = "contain";

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      (html.style as any).overscrollBehavior = prevHtmlOverscroll || "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 overscroll-none"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="role-selector-title"
        className="relative z-10 w-full sm:max-w-5xl bg-white h-full sm:h-auto max-h-[calc(100vh-2rem)] sm:max-h-[90vh] rounded-none sm:rounded-3xl shadow-2xl overflow-hidden lg:w-full"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-6 sm:right-6 z-10 w-12 h-12 sm:w-10 sm:h-10 bg-neutral-100 hover:bg-neutral-200 rounded-full flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 md:p-12">
          <div className="max-h-[calc(100vh-8rem)] sm:max-h-[75vh] overflow-y-auto overscroll-contain pr-1 sm:pr-2">
            {/* Header */}
            <div className="text-center mb-10">
              <h2
                id="role-selector-title"
                className="text-3xl md:text-4xl font-bold mb-3"
              >
                Elige tu <span className="gradient-text">perspectiva</span>
              </h2>
              <p className="text-lg text-neutral-600">
                Experimenta EasyOrder desde el rol que más te interese
              </p>
            </div>

            {/* Role Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Cliente Card */}
              <motion.button
                onClick={() => handleRoleSelect("cliente")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full bg-linear-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 sm:p-8 text-white text-left overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                    <Smartphone className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3">Soy Cliente</h3>
                  <p className="text-white/90 mb-6 text-lg">
                    Experimenta ordenar desde tu mesa con el menú digital QR
                  </p>

                  {/* Preview Image */}
                  <div className="relative w-full h-40 sm:h-48 md:h-56 bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden mb-6">
                    <Image
                      src="/Beneficios/Cliente/menu4.gif"
                      alt="Menú Digital Demo"
                      fill
                      className="object-cover opacity-80"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Navega el menú digital</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Agrega productos al carrito</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Realiza un pedido completo</span>
                    </li>
                  </ul>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg">
                      Probar como Cliente
                    </span>
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.button>

              {/* Admin Card */}
              <motion.button
                onClick={() => handleRoleSelect("admin")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full bg-gradient-primary rounded-2xl p-6 sm:p-8 text-white text-left overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                    <BarChart3 className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3">
                    Soy Dueño/Administrador
                  </h3>
                  <p className="text-white/90 mb-6 text-lg">
                    Explora el dashboard con métricas de 3 sucursales
                  </p>

                  {/* Preview Image */}
                  <div className="relative w-full h-40 sm:h-48 md:h-56 bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden mb-6">
                    <Image
                      src="/Beneficios/Administrador/estadisticas.gif"
                      alt="Dashboard Admin Demo"
                      fill
                      className="object-cover opacity-80"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Dashboard multi-sucursal</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Reportes y analytics</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/90">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      <span>Control de inventario</span>
                    </li>
                  </ul>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg">
                      Probar como Admin
                    </span>
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Footer Note */}
            <div className="mt-8 text-center">
              <p className="text-sm text-neutral-500">
                💡 Puedes cambiar de perspectiva en cualquier momento
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
