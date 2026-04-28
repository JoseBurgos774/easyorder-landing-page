'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const REDIRECT_DELAY_SECONDS = 5
const REDIRECT_DESTINATION = '/'

export default function NotFound() {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_DELAY_SECONDS)
  const router = useRouter()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (secondsLeft === 0) {
      router.push(REDIRECT_DESTINATION)
      return
    }
    intervalRef.current = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [secondsLeft, router])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--eo-surface-dark)] text-white px-4 text-center">
      <div className="max-w-md w-full space-y-6">
        <p
          className="text-[8rem] font-black leading-none"
          style={{
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          404
        </p>

        <h1 className="text-2xl font-bold text-white">
          Página no encontrada
        </h1>

        <p className="text-neutral-400 text-sm">
          La dirección que buscas no existe o fue movida.
        </p>

        <p className="text-sm text-neutral-300">
          Serás redirigido en{' '}
          <span className="font-bold text-[var(--eo-primary-orange)]">
            {secondsLeft}
          </span>{' '}
          {secondsLeft === 1 ? 'segundo' : 'segundos'}…
        </p>

        <Link
          href={REDIRECT_DESTINATION}
          className="inline-block rounded-full px-6 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-lg"
          style={{ background: 'var(--gradient-primary)' }}
        >
          Ir al inicio ahora
        </Link>

        <noscript>
          <p className="mt-4 text-xs text-neutral-500">
            JavaScript está deshabilitado. La redirección automática no está disponible.{' '}
            <a href={REDIRECT_DESTINATION} className="underline text-[var(--eo-primary-orange)]">
              Haz clic aquí para ir al inicio.
            </a>
          </p>
        </noscript>
      </div>
    </div>
  )
}
