"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Mail, Clock, RotateCcw } from "lucide-react"

const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL

export default function VerifyEmailForm() {
  const params = useSearchParams()
  const token = params.get("token")
  const resendParam = params.get("resend")

  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [timeLeft, setTimeLeft] = useState<number | null>(null) // tiempo real en segundos
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [info, setInfo] = useState("")

  // Disminuye contador real cada segundo
  useEffect(() => {
    if (timeLeft === null) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  // Consulta estado del token para obtener tiempo restante real
  useEffect(() => {
    const fetchStatus = async () => {
      if (!token || !AUTH_URL) return
      try {
        const resp = await fetch(`${AUTH_URL}/api/auth/verify/status?token=${encodeURIComponent(token)}`)
        const data = await resp.json().catch(() => ({}))
        if (resp.ok && typeof data.restante === "number") {
          setTimeLeft(data.restante)
          if (data.correo_electronico && !email) setEmail(data.correo_electronico)
        }
      } catch (e) {
        // silencioso
      }
    }
    fetchStatus()
  }, [token])

  // Auto-verificación por token en URL
  useEffect(() => {
    const autoVerify = async () => {
      if (!token || !AUTH_URL) return
      setIsLoading(true)
      setError("")
      setInfo("Verificando tu cuenta…")
      try {
        const resp = await fetch(`${AUTH_URL}/api/auth/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        })
        const data = await resp.json().catch(() => ({}))
        if (!resp.ok) {
          throw new Error(data?.mensaje || "No fue posible verificar el token.")
        }
        // Éxito → redirigir
        window.location.href = "/verify-email-success"
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Ocurrió un error. Inténtalo de nuevo."
        setError(msg)
        setInfo("")
      } finally {
        setIsLoading(false)
      }
    }
    autoVerify()
  }, [token])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setInfo("")

    if (!AUTH_URL) {
      setError("No está configurada la URL del servicio de autenticación.")
      return
    }
    if (!email) {
      setError("Ingresa el correo con el que te registraste.")
      return
    }
    if (code.length !== 6) {
      setError("Ingresa el código de 6 dígitos.")
      return
    }

    setIsLoading(true)
    try {
      const resp = await fetch(`${AUTH_URL}/api/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo_electronico: email, codigo_verificacion: code }),
      })
      const data = await resp.json().catch(() => ({}))
      if (!resp.ok) {
        throw new Error(data?.mensaje || "El código ingresado es incorrecto o expiró.")
      }
      window.location.href = "/verify-email-success"
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Ocurrió un error al verificar."
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    if (!AUTH_URL) return
    setError("")
    setInfo("Reenviando código…")
    try {
      const body: Record<string, string> = {}
      if (token) {
        body.token = token
      } else if (email) {
        body.correo_electronico = email
      } else {
        setError("Ingresa tu correo para reenviar el código.")
        setInfo("")
        return
      }
      const resp = await fetch(`${AUTH_URL}/api/auth/resend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await resp.json().catch(() => ({}))
      if (!resp.ok) {
        throw new Error(data?.mensaje || "No fue posible reenviar el código.")
      }
      // Después de reenviar volvemos a consultar para obtener nuevo tiempo real
      if (token) {
        const statusResp = await fetch(`${AUTH_URL}/api/auth/verify/status?token=${encodeURIComponent(token)}`)
        const statusData = await statusResp.json().catch(() => ({}))
        if (statusResp.ok && typeof statusData.restante === "number") {
          setTimeLeft(statusData.restante)
        } else {
          setTimeLeft(900) // fallback 15 min
        }
      } else {
        setTimeLeft(900) // fallback si no hay token
      }
      setCode("")
      setInfo("Se envió un nuevo código a tu correo.")
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error reenviando código."
      setError(msg)
      setInfo("")
    }
  }

  // Si el usuario hizo clic en "Reenviar" desde el correo, autodisparar el reenvío
  useEffect(() => {
    if (resendParam === "1" && token) {
      // Evita multiples disparos en hot reload: solo si timeLeft es null o 0
      if (timeLeft === null || timeLeft === 0) {
        handleResend()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resendParam, token])

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-500 rounded-full mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h1 className="text-3xl leading-tight font-bold text-gray-900 mb-2">Verifica tu correo</h1>
            <p className="text-gray-600 text-base">
              {token
                ? "Procesando verificación automática…"
                : "Ingresa tu correo y el código de verificación que te enviamos"}
            </p>
          </div>

          {/* Info */}
          {info && (
            <div className="p-3 mb-6 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700">{info}</div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-3 mb-6 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Form - visible si no hay token o si falló la auto verificación */}
          <form onSubmit={handleVerify} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="w-full h-12 px-4 border border-gray-200 rounded-xl text-base placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                disabled={isLoading}
                autoComplete="email"
              />
            </div>

            {/* Code */}
            <div className="space-y-2">
              <label htmlFor="code" className="block text-sm font-semibold text-gray-900">
                Código de verificación
              </label>
              <input
                id="code"
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="w-full h-12 px-4 text-center text-2xl tracking-[0.5em] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                disabled={isLoading}
                inputMode="numeric"
              />
            </div>

            {/* Timer + Resend */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 text-gray-700">
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Código vence en:{" "}
                  <span className="text-orange-600 font-semibold">{formatTime(timeLeft ?? 0)}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleResend}
                disabled={(timeLeft ?? 0) > 0 && (token ? true : false) || isLoading}
                className="flex items-center gap-1 px-3 py-1 text-sm font-medium text-orange-600 hover:text-orange-700 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reenviar
              </button>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isLoading || code.length !== 6 || !email}
              className="w-full h-12 px-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors"
            >
              {isLoading ? "Verificando..." : "Verificar código"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          ¿No recibiste el código?{" "}
          <button className="text-orange-600 hover:text-orange-700 font-semibold">Contacta soporte</button>
        </p>
      </div>
    </div>
  )
}
