'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function DownloadSection() {
    return (
        <section id="descarga" className="relative py-24 bg-neutral-50 overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-orange/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container-custom relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight"
                    >
                        Todo el control de tu restaurante,{' '}
                        <span className="gradient-text">en tu bolsillo.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-neutral-600 mb-10"
                    >
                        Gestiona mesas, analiza ventas y supervisa cortes de caja en tiempo real.
                        Descarga EasyOrder hoy.
                    </motion.p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <motion.a
                            href="#"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block"
                        >
                            <Image
                                src="/svg/app-store-badge.svg"
                                alt="Download on App Store"
                                width={160}
                                height={48}
                                className="h-12 w-auto"
                            />
                        </motion.a>
                        <motion.a
                            href="#"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block"
                        >
                            <Image
                                src="/svg/google-play-badge.svg"
                                alt="Get it on Google Play"
                                width={180}
                                height={48}
                                className="h-12 w-auto"
                            />
                        </motion.a>
                    </div>
                </div>

                {/* Visual Showcase — Phone Mockups */}
                <div className="relative max-w-5xl mx-auto mt-20">
                    {/* Central Phone */}
                    <div className="relative flex justify-center z-20">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative w-[260px] sm:w-[280px] md:w-[300px]"
                        >
                            <div className="relative bg-neutral-900 rounded-[44px] p-[7px] shadow-[0_20px_80px_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50">
                                {/* Screen */}
                                <div className="relative rounded-[38px] overflow-hidden aspect-[9/19.5] bg-black">
                                    <Image
                                        src="/CapturasApp/7.png"
                                        alt="EasyOrder Dashboard"
                                        width={1206}
                                        height={2622}
                                        className="object-cover w-full h-full"
                                        quality={100}
                                        priority
                                        unoptimized
                                    />
                                </div>
                                {/* Home bar */}
                                <div className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-[70px] h-[4px] bg-white/30 rounded-full z-30" />
                            </div>
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[200px] h-[20px] bg-primary-orange/10 blur-xl rounded-full" />
                        </motion.div>
                    </div>

                    {/* Left Floating Phone — Landscape (Control de Salas) */}
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block absolute left-0 top-1/4 z-30"
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <div className="relative w-[320px] sm:w-[380px]">
                                <div className="relative bg-neutral-900 rounded-[28px] p-[6px] shadow-[0_12px_48px_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50 border-[2px] border-neutral-800">
                                    <div className="relative rounded-[22px] overflow-hidden aspect-[4/3] bg-black">
                                        <Image
                                            src="/CapturasApp/6.png"
                                            alt="Control de Mesas iPad"
                                            width={2732}
                                            height={2048}
                                            className="object-cover w-full h-full"
                                            quality={100}
                                            unoptimized
                                        />
                                    </div>
                                </div>
                            </div>
                            <p className="text-center text-xs text-neutral-600 font-medium mt-3">Control de Salas</p>
                        </motion.div>
                    </motion.div>

                    {/* Right Floating Phone — Portrait (Estadísticas) */}
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block absolute right-4 top-[10%] z-30"
                    >
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                        >
                            <div className="relative w-[160px]">
                                <div className="relative bg-neutral-900 rounded-[28px] p-[5px] shadow-[0_12px_48px_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50">
                                    <div className="relative rounded-[23px] overflow-hidden aspect-[9/19.5] bg-black">
                                        <Image
                                            src="/CapturasApp/9.png"
                                            alt="Estadísticas de Ventas"
                                            width={1206}
                                            height={2622}
                                            className="object-cover w-full h-full"
                                            quality={100}
                                            unoptimized
                                        />
                                    </div>
                                    <div className="absolute bottom-[4px] left-1/2 -translate-x-1/2 w-[42px] h-[3px] bg-white/30 rounded-full z-30" />
                                </div>
                            </div>
                            <p className="text-center text-xs text-neutral-600 font-medium mt-3">Estadísticas</p>
                        </motion.div>
                    </motion.div>

                    {/* Bottom Floating Phone — Portrait (Cortes de Caja) */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block absolute right-8 bottom-[-10%] z-30"
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                        >
                            <div className="relative w-[140px]">
                                <div className="relative bg-neutral-900 rounded-[24px] p-[4px] shadow-[0_12px_48px_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50">
                                    <div className="relative rounded-[20px] overflow-hidden aspect-[9/19.5] bg-black">
                                        <Image
                                            src="/CapturasApp/19.png"
                                            alt="Cortes de Caja"
                                            width={1206}
                                            height={2622}
                                            className="object-cover w-full h-full"
                                            quality={100}
                                            unoptimized
                                        />
                                    </div>
                                    <div className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-[36px] h-[3px] bg-white/30 rounded-full z-30" />
                                </div>
                            </div>
                            <p className="text-center text-xs text-neutral-600 font-medium mt-3">Cortes de Caja</p>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Mobile Alternative — stacked mockups */}
                <div className="lg:hidden mt-16 space-y-6 px-4">
                    {/* Tablet mockup */}
                    <div className="flex flex-col items-center">
                        <div className="relative w-full max-w-[420px]">
                            <div className="relative bg-neutral-900 rounded-[28px] p-[6px] shadow-xl ring-1 ring-neutral-700/50">
                                <div className="relative rounded-[22px] overflow-hidden aspect-[4/3] bg-black">
                                    <Image src="/CapturasApp/6.png" alt="Control de Salas" width={2732} height={2048} className="object-cover w-full h-full" quality={100} unoptimized />
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-neutral-600 font-medium mt-3">Control de Salas (iPad)</p>
                    </div>

                    {/* Portrait phones grid */}
                    <div className="grid grid-cols-2 gap-4 max-w-[320px] mx-auto">
                        <div className="flex flex-col items-center">
                            <div className="relative w-[140px]">
                                <div className="relative bg-neutral-900 rounded-[24px] p-[4px] shadow-xl ring-1 ring-neutral-700/50">
                                    <div className="relative rounded-[20px] overflow-hidden aspect-[9/19.5] bg-black">
                                        <Image src="/CapturasApp/9.png" alt="Estadísticas" width={1206} height={2622} className="object-cover w-full h-full" quality={100} unoptimized />
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs text-neutral-600 font-medium mt-3">Estadísticas</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="relative w-[140px]">
                                <div className="relative bg-neutral-900 rounded-[24px] p-[4px] shadow-xl ring-1 ring-neutral-700/50">
                                    <div className="relative rounded-[20px] overflow-hidden aspect-[9/19.5] bg-black">
                                        <Image src="/CapturasApp/19.png" alt="Cortes de Caja" width={1206} height={2622} className="object-cover w-full h-full" quality={100} unoptimized />
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs text-neutral-600 font-medium mt-3">Cortes de Caja</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
