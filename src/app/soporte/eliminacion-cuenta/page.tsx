'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { useState } from 'react'

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000').replace(/\/$/, '')

type Step = 'info' | 'form' | 'otp' | 'goodbye'

export default function EliminacionCuenta() {
  const [step, setStep] = useState<Step>('info')
  const [email, setEmail] = useState('')
  const [confirmEmail, setConfirmEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
        <div className="container-custom py-20">
          <div className="max-w-3xl mx-auto">

            {/* ── VISTA INFORMATIVA + FORMULARIO ── */}
            {(step === 'info' || step === 'form') && (
              <>
                {/* Header */}
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <h1 className="text-4xl font-bold text-neutral-900 mb-3">
                    Eliminación de cuenta — easy order
                  </h1>
                  <p className="text-neutral-600 text-lg max-w-xl mx-auto">
                    Desde esta página puedes solicitar la eliminación permanente de tu cuenta y tus datos personales en la aplicación <strong>easy order</strong>.
                  </p>
                </div>

                {/* ── Pasos del proceso ── */}
                <section className="mb-8">
                  <h2 className="text-xl font-bold text-neutral-900 mb-4">
                    ¿Cómo funciona el proceso?
                  </h2>
                  <div className="space-y-3">
                    {[
                      { n: '1', title: 'Ingresa tu correo', desc: 'Escribe el correo electrónico con el que creaste tu cuenta en easy order.' },
                      { n: '2', title: 'Verifica tu identidad', desc: 'Te enviaremos un código de 6 dígitos a ese correo. Tienes 10 minutos para usarlo.' },
                      { n: '3', title: 'Confirma la eliminación', desc: 'Ingresa el código recibido y tu cuenta quedará eliminada de forma permanente e inmediata.' },
                    ].map(({ n, title, desc }) => (
                      <div key={n} className="flex gap-4 bg-neutral-50 rounded-xl p-4">
                        <span className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#ffc107] to-[#e74c3c] text-white font-bold flex items-center justify-center text-sm">{n}</span>
                        <div>
                          <p className="font-semibold text-neutral-900 text-sm">{title}</p>
                          <p className="text-neutral-600 text-sm">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* ── Datos que se eliminan vs retienen ── */}
                <section className="mb-8 grid sm:grid-cols-2 gap-4">
                  <div className="bg-red-50 border border-red-100 rounded-xl p-5">
                    <h2 className="font-bold text-red-700 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Se elimina de forma inmediata
                    </h2>
                    <ul className="text-red-800 text-sm space-y-1.5">
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Nombre, correo electrónico y teléfono</li>
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Contraseña y datos de autenticación</li>
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Vinculación con Google, Facebook y WhatsApp</li>
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Foto de perfil y preferencias</li>
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Sesiones activas en todos los dispositivos</li>
                      <li className="flex gap-2"><span className="text-red-400 mt-0.5">✕</span>Tokens de notificaciones push</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                    <h2 className="font-bold text-amber-700 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      Se retiene temporalmente
                    </h2>
                    <ul className="text-amber-800 text-sm space-y-1.5">
                      <li className="flex gap-2"><span className="text-amber-500 mt-0.5">⏱</span>Registros de pedidos y transacciones — <strong>5 años</strong> por obligación fiscal (SAT México)</li>
                      <li className="flex gap-2"><span className="text-amber-500 mt-0.5">⏱</span>Registros de actividad para auditorías de seguridad — <strong>90 días</strong></li>
                      <li className="flex gap-2"><span className="text-amber-500 mt-0.5">⏱</span>Copias de seguridad cifradas — eliminadas en el siguiente ciclo de purga, máximo <strong>30 días</strong></li>
                    </ul>
                  </div>
                </section>

                {/* Aviso importante */}
                <div className="bg-neutral-900 rounded-xl p-5 mb-8 flex gap-4">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    <strong className="text-white">Esta acción es irreversible.</strong> Una vez eliminada tu cuenta no podrás recuperarla ni acceder a los datos asociados. Si eres dueño o administrador de un restaurante, transfiere la administración antes de continuar.
                  </p>
                </div>

                {/* ── Formulario o botón para ir al formulario ── */}
                {step === 'info' && (
                  <div className="text-center">
                    <button
                      onClick={() => setStep('form')}
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors"
                    >
                      Solicitar eliminación de mi cuenta
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <p className="text-sm text-neutral-500 mt-3">
                      ¿Prefieres ayuda?{' '}
                      <a href="mailto:soporte@easyorder.mx" className="underline hover:text-neutral-700">
                        Escríbenos a soporte@easyorder.mx
                      </a>
                    </p>
                  </div>
                )}

                {step === 'form' && (
                  <form onSubmit={handleSolicitarOtp} className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm space-y-5">
                    <h2 className="text-xl font-bold text-neutral-900">Paso 1 — Confirma tu correo</h2>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1.5">
                        Correo electrónico de tu cuenta easy order
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="confirmEmail" className="block text-sm font-medium text-neutral-700 mb-1.5">
                        Confirma tu correo electrónico
                      </label>
                      <input
                        id="confirmEmail"
                        type="email"
                        required
                        value={confirmEmail}
                        onChange={(e) => setConfirmEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
                      />
                    </div>

                    {error && (
                      <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
                    )}

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => { setStep('info'); setError('') }}
                        className="flex-1 py-3 rounded-lg border border-neutral-300 text-neutral-700 font-medium hover:bg-neutral-50 transition-colors text-sm"
                      >
                        ← Volver
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-2 flex-grow py-3 px-6 rounded-lg bg-red-500 hover:bg-red-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors"
                      >
                        {loading ? 'Enviando código...' : 'Enviar código de verificación'}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {/* ── PASO OTP ── */}
            {step === 'otp' && (
              <div className="text-center max-w-md mx-auto">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-50 mb-6">
                  <svg className="w-8 h-8 text-primary-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h1 className="text-3xl font-bold text-neutral-900 mb-2">Revisa tu correo</h1>
                <p className="text-neutral-600 mb-1">Enviamos un código de 6 dígitos a</p>
                <p className="font-semibold text-neutral-900 mb-8 break-all">{email}</p>

                <form onSubmit={handleConfirmar} className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-sm text-left space-y-5">
                  <h2 className="text-lg font-bold text-neutral-900 text-center">Paso 2 — Ingresa tu código</h2>

                  <div>
                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                      autoFocus
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="000000"
                      className="w-full px-4 py-4 rounded-lg border border-neutral-300 text-neutral-900 text-center text-3xl tracking-[0.6em] placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition font-mono"
                    />
                    <p className="text-xs text-neutral-500 mt-2 text-center">El código expira en 10 minutos.</p>
                  </div>

                  {error && (
                    <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-center">{error}</p>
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
                    className="w-full py-2 text-sm text-neutral-500 hover:text-neutral-700 transition-colors text-center"
                  >
                    ← Volver y cambiar correo
                  </button>
                </form>
              </div>
            )}

            {/* ── PANTALLA DE DESPEDIDA ── */}
            {step === 'goodbye' && (
              <div className="text-center py-16 max-w-lg mx-auto">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neutral-100 mb-6">
                  <svg className="w-10 h-10 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>
                <h1 className="text-4xl font-bold text-neutral-900 mb-4">Hasta pronto 👋</h1>
                <p className="text-neutral-600 text-lg max-w-md mx-auto mb-4 leading-relaxed">
                  Tu cuenta de <strong>easy order</strong> ha sido eliminada exitosamente y todas tus sesiones han sido cerradas.
                </p>
                <p className="text-neutral-500 text-sm max-w-sm mx-auto mb-3">
                  Tus datos personales han sido borrados de nuestros sistemas. Los registros de transacciones se conservarán el tiempo requerido por la legislación fiscal mexicana y serán eliminados posteriormente.
                </p>
                <p className="text-neutral-500 text-sm mb-10">
                  Si en algún momento decides volver, siempre serás bienvenido.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="/"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gradient-to-r from-[#ffc107] via-[#ff8c00] to-[#e74c3c] text-white font-semibold hover:opacity-90 transition-opacity"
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