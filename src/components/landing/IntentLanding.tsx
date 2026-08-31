'use client'

import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { buttonVariants } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Check, MessageCircle, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Landing de una sola intencion, para trafico pagado.
 *
 * Por que existe: cada anuncio manda a una landing con UN solo CTA, para que
 * la intencion del anuncio (utm_content) y lo que la persona puede hacer en la
 * pagina sean lo mismo. Por eso aqui NO va el modal de registro ni los botones
 * de plan: cualquier CTA extra reparte la conversion y ensucia la medicion de
 * que campana funciona.
 *
 * El CTA pasa por WhatsAppLink, que le agrega la linea "Ref EO:" con la
 * fuente/intencion/campana leidas de los UTM de la URL del anuncio.
 */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

export interface IntentLandingProps {
  /** Texto del badge superior, ej. "DEMO PRESENCIAL" */
  badge: string
  badgeIcon: LucideIcon
  /** Titulo del hero. El span con gradient-text va aqui como JSX. */
  title: ReactNode
  subtitle: string
  /** Intencion por defecto si el anuncio no trae utm_content. */
  intent: string
  /** Mensaje prellenado de WhatsApp. La linea "Ref EO:" la agrega WhatsAppLink. */
  waText: string
  ctaLabel: string
  /** Identificador del boton para el evento del pixel. */
  source: string
  /** Lo que la persona obtiene. 3 o 4 items. */
  garantias: string[]
  pasosTitle: string
  pasos: { title: string; desc: string }[]
  incluyeTitle: string
  incluye: { icon: LucideIcon; title: string; desc: string }[]
  cierreTitle: string
  cierreText: string
}

export default function IntentLanding({
  badge,
  badgeIcon: BadgeIcon,
  title,
  subtitle,
  intent,
  waText,
  ctaLabel,
  source,
  garantias,
  pasosTitle,
  pasos,
  incluyeTitle,
  incluye,
  cierreTitle,
  cierreText,
}: IntentLandingProps) {
  const cta = (variante: string, extraClass = '') => (
    <WhatsAppLink
      intent={intent}
      text={waText}
      source={`${source}_${variante}`}
      className={buttonVariants({
        size: 'xl',
        className: `gap-2.5 whitespace-normal sm:whitespace-nowrap ${extraClass}`,
      })}
    >
      <MessageCircle className="w-5 h-5 flex-shrink-0" />
      {ctaLabel}
    </WhatsAppLink>
  )

  return (
    <>
      <Navbar />

      <main className="bg-white min-h-screen overflow-hidden">
        {/* ============================================================ */}
        {/*  HERO — un solo CTA                                          */}
        {/* ============================================================ */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-white">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary-yellow/10 blur-[180px] rounded-full pointer-events-none opacity-60" />
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary-orange/5 blur-[150px] rounded-full pointer-events-none" />

          <div
            className="absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="container-custom max-w-4xl relative z-10">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="flex justify-center mb-8"
            >
              <span className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-100 text-primary-orange rounded-full text-sm font-bold tracking-wider shadow-sm border border-neutral-200">
                <BadgeIcon className="w-4 h-4" />
                {badge}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 text-center mb-6 leading-[1.1] sm:leading-[1.05] tracking-tight px-4"
            >
              {title}
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-600 text-center mb-10 max-w-2xl mx-auto leading-relaxed px-6"
            >
              {subtitle}
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center px-6"
            >
              {cta('hero')}
            </motion.div>

            <motion.ul
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-x-7 gap-y-3 mt-8 px-6"
            >
              {garantias.map((g) => (
                <li
                  key={g}
                  className="flex items-center gap-2 text-sm text-neutral-700"
                >
                  <Check className="w-4 h-4 text-success flex-shrink-0" />
                  {g}
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  PASOS — numerados porque si son una secuencia real          */}
        {/* ============================================================ */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom max-w-5xl">
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900"
            >
              {pasosTitle}
            </motion.h2>

            <div className="grid sm:grid-cols-3 gap-6">
              {pasos.map((paso, i) => (
                <motion.div
                  key={paso.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  className="bg-white rounded-2xl p-7 shadow-soft flex flex-col gap-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-gradient-primary text-white font-bold flex items-center justify-center text-lg">
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-lg text-neutral-900">
                    {paso.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {paso.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  QUE INCLUYE                                                 */}
        {/* ============================================================ */}
        <section className="section-padding bg-white">
          <div className="container-custom max-w-5xl">
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900"
            >
              {incluyeTitle}
            </motion.h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {incluye.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: 0.08 * i }}
                    className="flex gap-4 bg-white rounded-xl p-6 shadow-soft border border-neutral-100"
                  >
                    <span className="w-11 h-11 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </span>
                    <div>
                      <h3 className="font-semibold mb-1 text-neutral-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/*  CIERRE — mismo CTA, no uno distinto                         */}
        {/* ============================================================ */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom max-w-3xl">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-soft px-8 py-12 text-center flex flex-col items-center gap-5"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
                {cierreTitle}
              </h2>
              <p className="text-neutral-600 max-w-xl leading-relaxed">
                {cierreText}
              </p>
              <div className="pt-2">{cta('cierre')}</div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
