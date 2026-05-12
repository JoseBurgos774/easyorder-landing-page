'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
    ArrowRight,
    CheckCircle2,
    Copy,
    Gift,
    ShieldCheck,
    Sparkles,
    Ticket,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'

const steps = [
    {
        icon: Ticket,
        title: 'Detecta tu código',
        description: 'Tomamos el valor que llega en la URL o lo pegas manualmente.',
    },
    {
        icon: ShieldCheck,
        title: 'Lo conservamos',
        description: 'El cupón viaja contigo hacia el siguiente paso del flujo.',
    },
    {
        icon: CheckCircle2,
        title: 'Listo para usar',
        description: 'Solo continúa con el registro y aplica el beneficio.',
    },
]

export default function ActivatePage() {
    const searchParams = useSearchParams()
    const initialCode = searchParams.get('code')?.trim() ?? ''
    const [couponCode, setCouponCode] = useState(initialCode)
    const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle')

    useEffect(() => {
        setCouponCode(initialCode)
    }, [initialCode])

    const normalizedCode = couponCode.trim().toUpperCase()
    const continueHref = useMemo(() => {
        if (!normalizedCode) {
            return '/auth'
        }

        return `/auth?couponCode=${encodeURIComponent(normalizedCode)}`
    }, [normalizedCode])

    const handleCopyCode = async () => {
        if (!normalizedCode) return

        try {
            await navigator.clipboard.writeText(normalizedCode)
            setCopyState('copied')
            window.setTimeout(() => setCopyState('idle'), 1800)
        } catch {
            setCopyState('idle')
        }
    }

    const hasCode = normalizedCode.length > 0

    return (
        <>
            <Navbar />
            <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,193,7,0.16),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(231,76,60,0.14),_transparent_28%),linear-gradient(180deg,#fffaf1_0%,#ffffff_42%,#fff8f2_100%)]">
                <section className="section-padding pt-28 md:pt-32 relative">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute left-[-6rem] top-28 h-56 w-56 rounded-full bg-primary-yellow/15 blur-3xl" />
                        <div className="absolute right-[-5rem] top-16 h-72 w-72 rounded-full bg-primary-orange/10 blur-3xl" />
                    </div>

                    <div className="container-custom relative z-10">
                        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 rounded-full border border-primary-orange/15 bg-white px-4 py-2 text-sm font-semibold text-primary-orange shadow-soft">
                                    <Sparkles className="h-4 w-4" />
                                    ACTIVACIÓN DE CUPÓN
                                </div>

                                <h1 className="mt-6 text-4xl font-bold tracking-tight text-neutral-950 md:text-6xl">
                                    Canjea tu cupón y activa tu beneficio en segundos
                                </h1>

                                <p className="mt-5 text-lg leading-8 text-neutral-700 md:text-xl">
                                    Si llegaste desde un enlace con código, aquí se captura
                                    automáticamente para que no tengas que escribirlo de nuevo.
                                </p>

                                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                                    {steps.map((step) => {
                                        const Icon = step.icon

                                        return (
                                            <div key={step.title} className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-neutral-100">
                                                <Icon className="h-5 w-5 text-primary-orange" />
                                                <h2 className="mt-4 text-sm font-semibold text-neutral-900">
                                                    {step.title}
                                                </h2>
                                                <p className="mt-2 text-sm leading-6 text-neutral-600">
                                                    {step.description}
                                                </p>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="relative">
                                <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary-yellow/20 via-white to-primary-orange/10 blur-2xl" />
                                <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-sm md:p-8">
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-orange">
                                                Tu cupón
                                            </p>
                                            <h2 className="mt-2 text-2xl font-bold text-neutral-950">
                                                {hasCode ? 'Código detectado' : 'Ingresa tu código'}
                                            </h2>
                                        </div>
                                        <div className="rounded-full bg-primary-yellow/10 p-3 text-primary-orange">
                                            <Gift className="h-6 w-6" />
                                        </div>
                                    </div>

                                    <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
                                        <label className="block">
                                            <span className="mb-2 block text-sm font-semibold text-neutral-700">
                                                Código de cupón
                                            </span>
                                            <input
                                                value={couponCode}
                                                onChange={(event) => setCouponCode(event.target.value)}
                                                placeholder="TU CUPÓN AQUÍ"
                                                className="h-14 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-base font-medium uppercase tracking-[0.16em] text-neutral-900 outline-none transition placeholder:tracking-normal placeholder:text-neutral-400 focus:border-primary-orange focus:bg-white"
                                                autoComplete="off"
                                                spellCheck={false}
                                            />
                                        </label>

                                        <div className="flex flex-col gap-3 sm:flex-row">
                                            <Button
                                                type="button"
                                                size="xl"
                                                className="flex-1"
                                                onClick={handleCopyCode}
                                                variant="secondary"
                                                disabled={!hasCode}
                                            >
                                                <Copy className="mr-2 h-4 w-4" />
                                                {copyState === 'copied' ? 'Copiado' : 'Copiar código'}
                                            </Button>

                                            <Button asChild size="xl" className="flex-1">
                                                <Link href={continueHref}>
                                                    Continuar al canje
                                                    <ArrowRight className="ml-2 h-5 w-5" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </form>

                                    {/* <div className={cn('mt-6 rounded-2xl p-5', hasCode ? 'bg-emerald-50 ring-1 ring-emerald-100' : 'bg-neutral-50 ring-1 ring-neutral-100')}>
                                        <div className="flex items-start gap-3">
                                            <div className={cn('mt-0.5 rounded-full p-2', hasCode ? 'bg-emerald-100 text-emerald-600' : 'bg-neutral-200 text-neutral-500')}>
                                                <CheckCircle2 className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-neutral-900">
                                                    {hasCode ? 'Cupón listo para usar' : 'Pega tu cupón para continuar'}
                                                </p>
                                                <p className="mt-1 text-sm leading-6 text-neutral-600">
                                                    {hasCode
                                                        ? `El código ${normalizedCode} ya quedó cargado y se mantiene en el siguiente paso.`
                                                        : 'Cuando cargues /activate?code=TU_CODIGO, el valor se prellena automáticamente.'}
                                                </p>
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}