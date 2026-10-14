'use client'

import { trackAdsConversion } from '@/lib/gtag'
import { cn } from '@/lib/utils'
import { getCoreApiBaseUrl } from '@/lib/api/auth'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useRef, useEffect, useCallback } from 'react'
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import PhoneCountrySelect from './PhoneCountrySelect'

type OTPStep = 'phone' | 'code'

// EASY-2465 resuelto: el flujo vuelve a estar disponible. Se habia ocultado
// porque el OTP salia por Baileys (WhatsApp no oficial) y los numeros se
// cayeron. Ahora el codigo lo entrega la cascada del auth-service, que tiene
// SMS via AWS End User Messaging como canal activo.
//
// OJO: requiere WHATSAPP_REGISTRO_HABILITADO=true en el auth-service. Si esa
// variable no esta puesta, /whatsapp/request-otp responde 503 y el boton falla.
const WHATSAPP_REGISTRO_HABILITADO = true

interface WhatsAppOTPResponse {
  magic_token?: string
  expira_en_segundos?: number
}

interface AuthLoginProps {
  className?: string
  onWhatsAppSubmit?: (phone: string) => Promise<WhatsAppOTPResponse | void> | void
  onWhatsAppVerify?: (phone: string, code: string) => void
  onMagicLinkSuccess?: (claimToken: string) => void
  onEmailSubmit?: (email: string) => void
  onGoogleClick?: () => void
  onFacebookClick?: () => void
  isGoogleLoading?: boolean
  isFacebookLoading?: boolean
  isEmailLoading?: boolean
  isWhatsAppLoading?: boolean
  errorMessage?: string | null
  successMessage?: string | null
  pendingVerificationEmail?: string | null
  resendCooldown?: number
  isResendLoading?: boolean
  onResendClick?: () => void
  otpStep?: OTPStep
  otpExpireSeconds?: number
  onRequestNewCode?: () => void
  onBackToPhone?: () => void
  apiUrl?: string
}

export default function AuthLogin({
  className,
  onWhatsAppSubmit,
  onWhatsAppVerify,
  onMagicLinkSuccess,
  onEmailSubmit,
  onGoogleClick,
  onFacebookClick,
  isGoogleLoading = false,
  isFacebookLoading = false,
  isEmailLoading = false,
  isWhatsAppLoading = false,
  errorMessage,
  successMessage,
  pendingVerificationEmail,
  resendCooldown = 0,
  isResendLoading = false,
  onResendClick,
  otpStep = 'phone',
  otpExpireSeconds = 300,
  onRequestNewCode,
  onBackToPhone,
  apiUrl,
}: AuthLoginProps) {
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>()
  const [email, setEmail] = useState('')
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [expireTimer, setExpireTimer] = useState(otpExpireSeconds)
  const [whatsappResendCooldown, setWhatsappResendCooldown] = useState(0)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const sseRef = useRef<EventSource | null>(null)

  // Reset timer when step changes to 'code'
  useEffect(() => {
    if (otpStep === 'code') {
      setExpireTimer(otpExpireSeconds)
      setOtpDigits(['', '', '', '', '', ''])
      // Focus first digit
      setTimeout(() => inputRefs.current[0]?.focus(), 100)
    }
  }, [otpStep, otpExpireSeconds])

  // Countdown timer
  useEffect(() => {
    if (otpStep !== 'code' || expireTimer <= 0) return
    const interval = setInterval(() => {
      setExpireTimer((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [otpStep, expireTimer])

  // Countdown timer for whatsapp resend
  useEffect(() => {
    if (whatsappResendCooldown <= 0) return
    const interval = setInterval(() => {
      setWhatsappResendCooldown((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [whatsappResendCooldown])

  // Cleanup SSE on unmount or step change
  useEffect(() => {
    return () => {
      if (sseRef.current) {
        sseRef.current.close()
        sseRef.current = null
      }
    }
  }, [])

  // Close SSE when going back to phone step
  useEffect(() => {
    if (otpStep === 'phone' && sseRef.current) {
      sseRef.current.close()
      sseRef.current = null
    }
  }, [otpStep])

  const handleDigitChange = useCallback((index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    setOtpDigits((prev) => {
      const next = [...prev]
      // Handle paste of multiple digits
      if (value.length > 1) {
        const digits = value.slice(0, 6 - index).split('')
        digits.forEach((d, i) => {
          if (index + i < 6) next[index + i] = d
        })
        const focusIdx = Math.min(index + digits.length, 5)
        setTimeout(() => inputRefs.current[focusIdx]?.focus(), 0)
      } else {
        next[index] = value
        if (value && index < 5) {
          setTimeout(() => inputRefs.current[index + 1]?.focus(), 0)
        }
      }
      return next
    })
  }, [])

  const handleDigitKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      setOtpDigits((prev) => {
        const next = [...prev]
        next[index - 1] = ''
        return next
      })
      inputRefs.current[index - 1]?.focus()
    }
  }, [otpDigits])

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted) {
      const digits = pasted.split('')
      setOtpDigits((prev) => {
        const next = [...prev]
        digits.forEach((d, i) => { next[i] = d })
        return next
      })
      const focusIdx = Math.min(digits.length, 5)
      setTimeout(() => inputRefs.current[focusIdx]?.focus(), 0)
    }
  }, [])

  const otpCode = otpDigits.join('')
  const isOtpComplete = otpCode.length === 6

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!phoneNumber || !isValidPhoneNumber(phoneNumber)) return
    
    setWhatsappResendCooldown(60)
    const result = await onWhatsAppSubmit?.(phoneNumber)
    
    // --- SSE Cross-Device: Listen for magic link click ---
    const magicToken = result?.magic_token
    if (magicToken && onMagicLinkSuccess) {
      // Close previous SSE if any
      if (sseRef.current) { 
        sseRef.current.close()
        sseRef.current = null 
      }

      const coreUrl = apiUrl || getCoreApiBaseUrl()
      const sseUrl = `${coreUrl}/api/auth/v2/whatsapp-stream?token=${magicToken}`
      const sse = new EventSource(sseUrl, { withCredentials: true })
      sseRef.current = sse

      sse.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data.status === 'consumed' && data.claim_token) {
            sse.close()
            sseRef.current = null
            onMagicLinkSuccess(data.claim_token)
          }
        } catch {
          // Ignore parse errors
        }
      }

      sse.onerror = () => {
        sse.close()
        sseRef.current = null
      }
    }
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isOtpComplete || !phoneNumber) return
    onWhatsAppVerify?.(phoneNumber, otpCode)
  }

  // Auto-submit when all 6 digits are entered
  useEffect(() => {
    if (otpStep === 'code' && isOtpComplete && phoneNumber) {
      onWhatsAppVerify?.(phoneNumber, otpCode)
    }
  }, [isOtpComplete, otpStep])

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    trackAdsConversion()
    onEmailSubmit?.(email)
  }

  const isValidEmail = (emailValue: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className={cn('w-full max-w-md mx-auto px-6', className)}>
      {/* Logo */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="relative w-12 h-12">
          <Image
            src="/EasyOrder.png"
            alt="easy order Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
        <span
          className="text-3xl"
          style={{
            background:
              "linear-gradient(to bottom, rgb(255, 193, 7) 0%, rgb(255, 140, 0) 50%, rgb(231, 76, 60) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            fontFamily: "'vag-rounded-Thin', sans-serif",
          }}
        >
          easy order
        </span>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
          {otpStep === 'code' ? 'Ingresa el código' : 'Bienvenido'}
        </h1>
        <p className="text-neutral-600">
          {otpStep === 'code'
            ? `Enviamos un código de 6 dígitos a tu WhatsApp`
            : 'Crea una cuenta para comenzar a tomar el control.'}
        </p>
        {otpStep === 'code' && phoneNumber && (
          <p className="text-sm text-neutral-500 mt-1 font-medium">{phoneNumber}</p>
        )}
      </div>

      {pendingVerificationEmail && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-amber-800 mb-1">
                Verificación pendiente
              </p>
              <p className="text-sm text-amber-700 mb-3">
                Ya existe una cuenta con <strong className="break-all">{pendingVerificationEmail}</strong> pendiente de verificación. Revisa tu bandeja de entrada o reenvía el correo.
              </p>
              <button
                type="button"
                onClick={onResendClick}
                disabled={isResendLoading || resendCooldown > 0}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isResendLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Reenviando...
                  </>
                ) : resendCooldown > 0 ? (
                  `Reenviar en ${resendCooldown}s`
                ) : (
                  <>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 4 23 10 17 10" />
                      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                    </svg>
                    Reenviar correo de verificación
                  </>
                )}
              </button>
            </div>
          </div>

          {successMessage && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700 text-center">{successMessage}</p>
            </div>
          )}
          {errorMessage && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 text-center">{errorMessage}</p>
            </div>
          )}
        </div>
      )}

      {/* ===== STEP: PHONE NUMBER ===== */}
      {otpStep === 'phone' && (
        <>
          <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
            {/* Phone Input with Country Selector */}
            {WHATSAPP_REGISTRO_HABILITADO && (
              <PhoneInput
                international
                defaultCountry="MX"
                countrySelectComponent={PhoneCountrySelect}
                value={phoneNumber}
                onChange={setPhoneNumber}
                placeholder="Número de teléfono"
                className="phone-input-custom"
              />
            )}

            {/* Email Input */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Correo electrónico"
              className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent"
            />

            {/* WhatsApp Button */}
            {WHATSAPP_REGISTRO_HABILITADO && (
              <button
                type="submit"
                disabled={isWhatsAppLoading || !phoneNumber || !isValidPhoneNumber(phoneNumber)}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isWhatsAppLoading ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Enviando código...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Continuar con WhatsApp
                  </>
                )}
              </button>
            )}

            {/* Email Button */}
            <button
              type="button"
              onClick={handleEmailSubmit}
              disabled={isEmailLoading || !email || !isValidEmail(email)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary-orange hover:bg-orange-600 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              {isEmailLoading ? 'Registrando...' : 'Continuar con Correo'}
            </button>

            {/* Success Message */}
            {successMessage && !pendingVerificationEmail && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-sm text-green-700 text-center">{successMessage}</p>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-neutral-200" />
            <span className="text-sm text-neutral-500">o continúa con</span>
            <div className="flex-1 h-px bg-neutral-200" />
          </div>

          {/* Social Buttons */}
          <div className="space-y-3">
            {/* Google Button */}
            <button
              type="button"
              onClick={onGoogleClick}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-neutral-700 font-medium">
                {isGoogleLoading ? 'Conectando...' : 'Continuar con Google'}
              </span>
            </button>

            {/* Facebook Button */}
            <button
              type="button"
              onClick={onFacebookClick}
              disabled={isFacebookLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-neutral-700 font-medium">
                {isFacebookLoading ? 'Conectando con Facebook...' : 'Continuar con Facebook'}
              </span>
            </button>

            {errorMessage && !successMessage && !pendingVerificationEmail && (
              <p className="text-sm text-red-600 text-center pt-2">{errorMessage}</p>
            )}
          </div>
        </>
      )}

      {/* ===== STEP: OTP CODE ===== */}
      {otpStep === 'code' && (
        <form onSubmit={handleOtpSubmit} className="space-y-6">
          {/* OTP Digits */}
          <div className="flex justify-center gap-2" onPaste={handlePaste}>
            {otpDigits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                onKeyDown={(e) => handleDigitKeyDown(i, e)}
                className="w-12 h-14 text-center text-2xl font-bold border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:border-[#25D366] transition-all"
                autoComplete="one-time-code"
              />
            ))}
          </div>

          {/* Timer */}
          <div className="text-center">
            {expireTimer > 0 ? (
              <p className="text-sm text-neutral-500">
                El código expira en <span className="font-semibold text-neutral-700">{formatTime(expireTimer)}</span>
              </p>
            ) : (
              <p className="text-sm text-red-500 font-medium">El código ha expirado</p>
            )}
          </div>

          {/* Error */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600 text-center">{errorMessage}</p>
            </div>
          )}

          {/* Verify Button */}
          <button
            type="submit"
            disabled={!isOtpComplete || isWhatsAppLoading || expireTimer === 0}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isWhatsAppLoading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Verificando...
              </>
            ) : (
              'Verificar código'
            )}
          </button>

          {/* Resend / Back */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setWhatsappResendCooldown(0)
                onBackToPhone?.()
              }}
              className="text-sm text-neutral-500 hover:text-neutral-700 transition-colors"
            >
              ← Cambiar número
            </button>
            <button
              type="button"
              onClick={() => {
                setWhatsappResendCooldown(60)
                onRequestNewCode?.()
              }}
              disabled={isWhatsAppLoading || whatsappResendCooldown > 0}
              className="text-sm text-[#25D366] hover:text-[#128C7E] font-medium transition-colors disabled:opacity-50"
            >
              {whatsappResendCooldown > 0 ? `Reenviar en ${whatsappResendCooldown}s` : 'Reenviar código'}
            </button>
          </div>
        </form>
      )}

      {/* Terms */}
      <p className="text-center text-sm text-neutral-500 mt-8">
        Al continuar, aceptas nuestros{' '}
        <Link href="/terminos-condiciones" className="text-primary-orange hover:underline">
          Términos
        </Link>
        {' '}y{' '}
        <Link href="/politica-privacidad" className="text-primary-orange hover:underline">
          Privacidad
        </Link>
        .
      </p>
    </div>
  )
}
