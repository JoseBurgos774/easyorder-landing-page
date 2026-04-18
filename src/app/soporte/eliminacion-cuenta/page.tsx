'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { useState } from 'react'

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000').replace(/\/$/, '')

type Step = 'form' | 'otp' | 'goodbye'

export default function EliminacionCuenta() {
  const [step, setStep] = useState<Step>('form')
  const [email, setEmail] = useState('')
  const [confirmEmail, setConfirmEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  /* ── Paso 1: solicitar OTP ── */
  const handleSolicitarOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (email.trim().toLowerCase() !== confirmEmail.trim().toLowerCase()) {
      setError('Los correos no coinciden.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/v1/eliminar-cuenta/solicitar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo_electronico: email.trim().toLowerCase() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.mensaje || 'Ocurrió un error. Intenta más tarde.')
      } else {
        setStep('otp')
      }
    } catch {
      setError('No se pudo conectar con el servidor. Intenta más tarde.')
    } finally {
      setLoading(false)
    }
  }

  /* ── Paso 2: confirmar OTP y eliminar ── */
  const handleConfirmar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/v1/eliminar-cuenta/confirmar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo_electronico: email.trim().toLowerCase(),
          codigo: otp.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.mensaje || 'Código incorrecto o expirado.')
      } else {
        setStep('goodbye')
      }
    } catch {
      setError('No se pudo conectar con el servidor. Intenta más tarde.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen">
        <div className="container-custom py-24">
          <div className="max-w-2xl mx-auto">

            {/* ─── PASO 1: Formulario de email ─── */}
            {step === 'form' && (
              <>
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <h1 className="text-4xl font-bold text-neutral-900 mb-3">Eliminar mi cuenta</h1>
                  <p className="text-neutral-700 text-lg">
                    Solicita la eliminación permanente de tu cuenta y datos personales en EasyOrder.
                  </p>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="bg-neutral-100 rounded-xl p-5">
                    <h2 className="font-semibold text-neutral-900 mb-2">¿Qué se elimina?</h2>
                    <ul className="text-neutral-700 text-sm space-y-1 list-disc list-inside">
                      <li>Tu perfil y datos personales (nombre, correo, teléfono)</li>
                      <li>Todas tus sesiones activas en cualquier dispositivo</li>
                      <li>Tu vinculación con Google, Facebook o WhatsApp</li>
                      <li>Tus preferencias y configuración de cuenta</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <h2 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Esta acción es irreversible
                    </h2>
                    <p className="text-amber-700 text-sm">
                      Si eres dueño o administrador de un restaurante, asegúrate de transferir la administración antes de continuar.
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                    <h2 className="font-semibold text-blue-800 mb-1">¿Prefieres ayuda?</h2>
                    <p className="text-blue-700 text-sm">
                      Escríbenos a{' '}
                      <a href="mailto:soporte@easyorder.mx" className="font-semibold underline">soporte@easyorder.mx</a>
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSolicitarOtp} className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm space-y-5">
                  <h2 className="text-xl font-bold text-neutral-900">Confirmar identidad</h2>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Correo electrónico de tu cuenta
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmEmail" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Confirma tu correo
                    </label>
                    <input
                      id="confirmEmail"
                      type="email"
                      required
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition"
                    />
                  </div>

                  {error && (
                    <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors"
                  >
                    {loading ? 'Enviando código...' : 'Enviar código de verificación'}
                  </button>

                  <p className="text-xs text-neutral-500 text-center">
                    Recibirás un código de 6 dígitos en tu correo para confirmar la eliminación.
                  </p>
                </form>
              </>
            )}

            {/* ─── PASO 2: Ingresar OTP ─── */}
            {step === 'otp' && (
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-50 mb-6">
                  <svg className="w-8 h-8 text-primary-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-neutral-900 mb-2">Revisa tu correo</h1>
                <p className="text-neutral-600 mb-1">Enviamos un código de verificación a</p>
                <p className="font-semibold text-neutral-900 mb-8">{email}</p>

                <form onSubmit={handleConfirmar} className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm text-left space-y-5">
                  <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Código de 6 dígitos
                    </label>
                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="000000"
                      className="w-full px-4 py-4 rounded-lg border border-neutral-300 text-neutral-900 text-center text-2xl tracking-[0.5em] placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition font-mono"
                    />
                    <p className="text-xs text-neutral-500 mt-2">El código expira en 10 minutos.</p>
                  </div>

                  {error && (
                    <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading || otp.length < 6}
                    className="w-full py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors"
                  >
                    {loading ? 'Verificando...' : 'Confirmar y eliminar mi cuenta'}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setStep('form'); setOtp(''); setError('') }}
                    className="w-full py-2 text-sm text-neutral-500 hover:text-neutral-700 transition-colors"
                  >
                    ← Volver y cambiar correo
                  </button>
                </form>
              </div>
            )}

            {/* ─── PASO 3: Pantalla de despedida ─── */}
            {step === 'goodbye' && (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neutral-100 mb-6">
                  <svg className="w-10 h-10 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>

                <h1 className="text-4xl font-bold text-neutral-900 mb-4">
                  Hasta pronto 👋
                </h1>
                <p className="text-neutral-600 text-lg max-w-md mx-auto mb-6 leading-relaxed">
                  Tu cuenta ha sido eliminada exitosamente. Lamentamos verte partir — fue un gusto acompañarte.
                </p>
                <p className="text-neutral-500 text-sm max-w-sm mx-auto mb-10">
                  Tus datos personales han sido borrados de nuestros sistemas. Si en algún momento decides volver, siempre serás bienvenido.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="/"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-[#ffc107] via-[#ff8c00] to-[#e74c3c] text-white font-semibold transition-opacity hover:opacity-90"
                  >
                    Volver al inicio
                  </a>
                  <a
                    href="mailto:soporte@easyorder.mx"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-neutral-300 text-neutral-700 font-semibold hover:bg-neutral-50 transition-colors"
                  >
                    Contactar soporte
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}