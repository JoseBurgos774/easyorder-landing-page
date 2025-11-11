"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, Lock, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function SetPasswordPage() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  // Password strength validation
  const passwordStrength = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumbers: /\d/.test(password),
    hasSpecial: /[!@#$%^&*]/.test(password),
  }

  const isStrong =
    passwordStrength.minLength &&
    passwordStrength.hasUpperCase &&
    passwordStrength.hasLowerCase &&
    passwordStrength.hasNumbers

  const passwordsMatch = password && confirmPassword && password === confirmPassword

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!password || !confirmPassword) {
      setError("Por favor completa todos los campos")
      return
    }

    if (!isStrong) {
      setError("La contraseña no es lo suficientemente fuerte")
      return
    }

    if (!passwordsMatch) {
      setError("Las contraseñas no coinciden")
      return
    }

    setLoading(true)
    try {
      // Simular envío al servidor
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSuccess(true)
      setPassword("")
      setConfirmPassword("")
      // En producción, redirigir al dashboard
      setTimeout(() => {
        // window.location.href = '/dashboard'
      }, 2000)
    } catch (err) {
      setError("Error al establecer la contraseña. Intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center px-4 py-12">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-bl from-orange-200 to-transparent rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-linear-to-tr from-emerald-200 to-transparent rounded-full blur-3xl opacity-20" />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl text-slate-900">EasyOrder</span>
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 mb-2">Crea tu contraseña</h1>
          <p className="text-slate-600">Establece una contraseña segura para proteger tu cuenta</p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-emerald-900">¡Contraseña establecida!</p>
              <p className="text-sm text-emerald-700">Serás redirigido en breve...</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && !success && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-amber-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-900 mb-2">
                Contraseña Nueva
              </label>
              <div className="relative">
                <div className="absolute left-3 top-3.5 text-orange-500">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu nueva contraseña"
                  className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        isStrong ? "bg-emerald-500" : password.length >= 8 ? "bg-amber-500" : "bg-red-500"
                      }`}
                    />
                  </div>
                  <p className="text-xs font-medium text-slate-600 mb-3">
                    {isStrong ? "Contraseña fuerte" : password.length >= 8 ? "Contraseña media" : "Contraseña débil"}
                  </p>

                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-xs">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          passwordStrength.minLength ? "bg-emerald-100" : "bg-slate-100"
                        }`}
                      >
                        {passwordStrength.minLength && <span className="w-2 h-2 bg-emerald-600 rounded-full" />}
                      </div>
                      <span className={passwordStrength.minLength ? "text-slate-700" : "text-slate-500"}>
                        Mínimo 8 caracteres
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-xs">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          passwordStrength.hasUpperCase ? "bg-emerald-100" : "bg-slate-100"
                        }`}
                      >
                        {passwordStrength.hasUpperCase && <span className="w-2 h-2 bg-emerald-600 rounded-full" />}
                      </div>
                      <span className={passwordStrength.hasUpperCase ? "text-slate-700" : "text-slate-500"}>
                        Una letra mayúscula
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-xs">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          passwordStrength.hasLowerCase ? "bg-emerald-100" : "bg-slate-100"
                        }`}
                      >
                        {passwordStrength.hasLowerCase && <span className="w-2 h-2 bg-emerald-600 rounded-full" />}
                      </div>
                      <span className={passwordStrength.hasLowerCase ? "text-slate-700" : "text-slate-500"}>
                        Una letra minúscula
                      </span>
                    </li>
                    <li className="flex items-center gap-2 text-xs">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          passwordStrength.hasNumbers ? "bg-emerald-100" : "bg-slate-100"
                        }`}
                      >
                        {passwordStrength.hasNumbers && <span className="w-2 h-2 bg-emerald-600 rounded-full" />}
                      </div>
                      <span className={passwordStrength.hasNumbers ? "text-slate-700" : "text-slate-500"}>
                        Un número
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-900 mb-2">
                Confirmar Contraseña
              </label>
              <div className="relative">
                <div className="absolute left-3 top-3.5 text-orange-500">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirma tu contraseña"
                  className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-700"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Match Indicator */}
              {confirmPassword && (
                <div className="mt-2">
                  {passwordsMatch ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Las contraseñas coinciden</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <span>Las contraseñas no coinciden</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isStrong || !passwordsMatch || loading || success}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                isStrong && passwordsMatch && !loading && !success
                  ? "bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Estableciendo contraseña...
                </>
              ) : success ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  ¡Contraseña establecida!
                </>
              ) : (
                "Establecer Contraseña"
              )}
            </button>
          </form>

          {/* Security Info */}
          <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
            <p className="text-xs font-semibold text-emerald-900 mb-2">Consejos de Seguridad:</p>
            <ul className="text-xs text-emerald-700 space-y-1">
              <li>• Usa una contraseña única que no uses en otros sitios</li>
              <li>• Guarda tu contraseña en un lugar seguro</li>
              <li>• Nunca compartas tu contraseña con nadie</li>
            </ul>
          </div>
        </div>

        {/* Footer Links */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-sm text-slate-600">
            ¿Necesitas ayuda?{" "}
            <a href="#" className="text-orange-500 hover:text-orange-600 font-semibold">
              Contacta al soporte
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}