"use client"

import { CheckCircle2, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

export default function VerifyEmailSuccess() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-8 text-center">
          {/* Icon */}
          <div
            className={`inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6 transition-all duration-500 transform ${
              isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          >
            <CheckCircle2 className="w-10 h-10" />
          </div>

          {/* Title */}
          <h1
            className={`text-3xl font-bold tracking-tight text-gray-900 mb-4 transition-all duration-500 transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            ¡Correo verificado!
          </h1>

          {/* Description */}
            <p
              className={`text-base leading-relaxed text-gray-600 mb-6 transition-all duration-500 transform delay-100 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
            Tu correo fue confirmado correctamente. Tu cuenta está lista para comenzar.
          </p>

          {/* Success box */}
          <div
            className={`p-4 bg-green-50 border border-green-200 rounded-xl mb-8 transition-all duration-500 transform delay-200 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <p className="text-sm text-green-700 font-medium">✓ Activación completada</p>
          </div>

          {/* Primary Button */}
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className={`w-full h-12 px-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-500 transform delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Ir al dashboard
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Secondary Button */}
          <button
            onClick={() => (window.location.href = "/")}
            className={`w-full h-12 mt-3 px-6 border border-gray-200 hover:border-gray-300 text-gray-800 font-semibold rounded-xl transition-all duration-500 transform delay-400 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Volver al inicio
          </button>

          {/* Footer */}
          <p
            className={`text-xs text-gray-500 mt-8 transition-all duration-500 delay-500 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            ¿Problemas? {" "}
            <a href="/contact" className="text-orange-600 hover:text-orange-700 font-semibold">
              Contacta soporte
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
