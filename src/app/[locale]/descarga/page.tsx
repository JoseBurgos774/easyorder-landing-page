'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
    Download,
    LayoutGrid,
    PieChart,
    Wallet,
    Smartphone,
    Star,
    Shield,
    Zap,
    ChevronRight,
    TrendingUp,
    Users,
    ArrowRight,
    UtensilsCrossed,
    Building2,
    BarChart3,
    Settings,
    Receipt
} from 'lucide-react'
import { trackGetApp } from '@/lib/facebook-pixel'

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
}

/* ─── Reusable Phone Frame Components ─── */

function PortraitPhone({
    src,
    alt,
    size = 'md',
    priority = false,
}: {
    src: string
    alt: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    priority?: boolean
}) {
    const sizes = {
        sm: {
            w: 'w-[140px]',
            rounded: 'rounded-[24px]',
            inner: 'rounded-[20px]',
            p: 'p-[4px]',
            bar: 'w-[36px] h-[3px] bottom-[3px]',
        },
        md: {
            w: 'w-[170px]',
            rounded: 'rounded-[30px]',
            inner: 'rounded-[25px]',
            p: 'p-[5px]',
            bar: 'w-[44px] h-[3px] bottom-[4px]',
        },
        lg: {
            w: 'w-[200px]',
            rounded: 'rounded-[36px]',
            inner: 'rounded-[30px]',
            p: 'p-[6px]',
            bar: 'w-[52px] h-[3px] bottom-[5px]',
        },
        xl: {
            w: 'w-[260px] sm:w-[280px] md:w-[300px]',
            rounded: 'rounded-[44px]',
            inner: 'rounded-[38px]',
            p: 'p-[7px]',
            bar: 'w-[70px] h-[4px] bottom-[5px]',
        },
    }
    const s = sizes[size]
    return (
        <div className={`relative ${s.w}`}>
            <div
                className={`relative bg-neutral-900 ${s.rounded} ${s.p} shadow-[0_12px_48px_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50`}
            >
                <div
                    className={`relative ${s.inner} overflow-hidden aspect-[9/19.5] bg-black`}
                >
                    <Image src={src} alt={alt} width={1206} height={2622} className="object-cover w-full h-full" quality={100} priority={priority} unoptimized />
                </div>
                <div
                    className={`absolute ${s.bar} left-1/2 -translate-x-1/2 bg-white/30 rounded-full z-30`}
                />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[60%] h-[12px] bg-primary-orange/10 blur-lg rounded-full" />
        </div>
    )
}

function LandscapePhone({
    src,
    alt,
    width = 'w-full max-w-[560px]',
    priority = false,
}: {
    src: string
    alt: string
    width?: string
    priority?: boolean
}) {
    return (
        <div className={`relative ${width} mx-auto`}>
            <div className="relative bg-neutral-900 rounded-[18px] sm:rounded-[22px] p-[4px] sm:p-[5px] shadow-[0_12px_48_rgba(0,0,0,0.20)] ring-1 ring-neutral-700/50">
                <div className="relative rounded-[14px] sm:rounded-[17px] overflow-hidden aspect-[19.5/9] bg-black">
                    <Image src={src} alt={alt} width={2622} height={1206} className="object-cover w-full h-full" quality={100} priority={priority} unoptimized />
                </div>
                <div className="absolute top-1/2 right-[6px] sm:right-[7px] -translate-y-1/2 w-[2px] sm:w-[3px] h-[30px] sm:h-[40px] bg-white/30 rounded-full z-30" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[50%] h-[10px] bg-primary-orange/10 blur-lg rounded-full" />
        </div>
    )
}

function TabletFrame({
    src,
    alt,
    width = 'w-full max-w-[640px]',
    priority = false,
}: {
    src: string
    alt: string
    width?: string
    priority?: boolean
}) {
    return (
        <div className={`relative ${width} mx-auto`}>
            <div className="relative bg-neutral-900 rounded-[32px] p-[8px] shadow-[0_24px_80px_rgba(0,0,0,0.25)] ring-1 ring-neutral-700/50 border-[3px] border-neutral-800">
                <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] bg-black">
                    <Image src={src} alt={alt} width={2732} height={2048} className="object-cover w-full h-full" quality={100} priority={priority} unoptimized />
                </div>
                <div className="absolute top-1/2 -right-[3px] -translate-y-1/2 w-[3px] h-[40px] bg-neutral-700 rounded-l-md" />
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-[20px] bg-primary-orange/5 blur-2xl rounded-full" />
        </div>
    )
}

/* ─── All screenshots with metadata ─── */

type ScreenshotOrientation = 'portrait' | 'landscape' | 'tablet'

interface Screenshot {
    id: number
    src: string
    title: string
    desc: string
    orientation: ScreenshotOrientation
}

const allScreenshots: Screenshot[] = [
    { id: 1, src: '/CapturasApp/1.png', title: 'Bienvenida', desc: 'Pantalla de inicio y acceso al sistema', orientation: 'portrait' },
    { id: 2, src: '/CapturasApp/2.png', title: 'Tu tranquilidad es nuestra prioridad', desc: 'Configuración y detalles de tu cuenta con la seguridad que se merece', orientation: 'portrait' },
    { id: 3, src: '/CapturasApp/3.png', title: 'Revisa la venta general de tu Negocio', desc: 'Conoce el rendimiento de tu negocio', orientation: 'portrait' },
    { id: 4, src: '/CapturasApp/4.png', title: 'Dashboard iPad', desc: 'Panel de control con vista completa de la operación', orientation: 'tablet' },
    { id: 5, src: '/CapturasApp/5.png', title: 'Flujo de Ventas', desc: 'Gestión detallada de pedidos y transacciones en iPad', orientation: 'tablet' },
    { id: 6, src: '/CapturasApp/6.png', title: 'Operación Pro', desc: 'Control avanzado de sucursal y finanzas desde tablet', orientation: 'tablet' },
    { id: 7, src: '/CapturasApp/7.png', title: 'Centro de Trabajadores', desc: 'Organiza y gestiona a tu equipo de trabajo', orientation: 'portrait' },
    { id: 8, src: '/CapturasApp/8.png', title: 'Maneja tu plan desde tu celular', desc: 'Controla tu plan desde tu celular', orientation: 'portrait' },
    { id: 9, src: '/CapturasApp/9.png', title: 'Ingresos por Caja', desc: 'Visualiza tus ingresos por caja', orientation: 'portrait' },
    { id: 10, src: '/CapturasApp/10.png', title: 'Menús Activas', desc: 'Gestión de menús', orientation: 'portrait' },
    { id: 11, src: '/CapturasApp/11.png', title: 'Categorias para tus productos', desc: 'Organiza tus productos por categorias', orientation: 'portrait' },
    { id: 12, src: '/CapturasApp/12.png', title: 'Gestión Inventario', desc: 'Control de stock y suministros', orientation: 'portrait' },
    { id: 13, src: '/CapturasApp/13.png', title: 'Detalle Producto', desc: 'Vista de producto con gestión de estado', orientation: 'portrait' },
    { id: 14, src: '/CapturasApp/14.png', title: 'Ficha de Producto', desc: 'Detalle completo con imagen y precio', orientation: 'portrait' },
    { id: 15, src: '/CapturasApp/15.png', title: 'Mira la venta de cada Producto', desc: 'Conoce el rendimiento de cada uno de tus productos', orientation: 'portrait' },
    { id: 16, src: '/CapturasApp/16.png', title: 'Detalle Pedido', desc: 'Pedido pagado con información completa', orientation: 'portrait' },
    { id: 17, src: '/CapturasApp/17.png', title: 'Información de tu Restaurante', desc: 'Información completa de tu restaurante', orientation: 'portrait' },
    { id: 18, src: '/CapturasApp/18.png', title: 'Graficas con la información de tu negocio', desc: 'Conoce el rendimiento de tu negocio', orientation: 'portrait' },
    { id: 19, src: '/CapturasApp/19.png', title: 'Pagos internos', desc: 'Realiza pagos internos desde la app', orientation: 'portrait' },
    { id: 20, src: '/CapturasApp/20.png', title: 'Venta de mesas', desc: 'Tendencia de venta y desglose por hora', orientation: 'portrait' },
    { id: 21, src: '/CapturasApp/21.png', title: 'Detalles de Sucursales', desc: 'Información completa de la sucursal', orientation: 'portrait' },
    { id: 22, src: '/CapturasApp/22.png', title: 'Agregar tus Sucursales', desc: 'Agrega tus sucursales para gestionar tus ventas', orientation: 'portrait' },
    { id: 23, src: '/CapturasApp/24.png', title: 'Notificaciones', desc: 'Alertas en tiempo real del negocio', orientation: 'portrait' },
    { id: 24, src: '/CapturasApp/23.png', title: 'Centro de Ayuda', desc: 'Soporte y tutoriales integrados', orientation: 'portrait' },
]

/* ─── Feature categories with their screenshot IDs ─── */

const featureCategories = [
    {
        id: 'dashboard',
        title: 'Dashboard y Análisis',
        subtitle: 'Visualiza el rendimiento de tu negocio en tiempo real',
        icon: BarChart3,
        gradient: 'from-primary-yellow to-primary-orange',
        screenshotIds: [4, 7, 9, 20, 21, 22],
    },
    {
        id: 'tables',
        title: 'Control de Salas',
        subtitle: 'Gestiona mesas, estados y asignaciones desde una sola vista',
        icon: LayoutGrid,
        gradient: 'from-emerald-500 to-green-500',
        screenshotIds: [8, 4],
    },
    {
        id: 'payments',
        title: 'Pedidos y Finanzas',
        subtitle: 'Movimientos de caja, pedidos y cortes al detalle',
        icon: Receipt,
        gradient: 'from-blue-500 to-indigo-500',
        screenshotIds: [6, 16, 19, 17],
    },
    {
        id: 'menu',
        title: 'Menú y Productos',
        subtitle: 'Administra categorías, productos y fichas técnicas',
        icon: UtensilsCrossed,
        gradient: 'from-primary-orange to-primary-red',
        screenshotIds: [10, 14, 13, 12],
    },
    {
        id: 'staff',
        title: 'Personal y Sucursales',
        subtitle: 'Controla empleados, roles y múltiples ubicaciones',
        icon: Building2,
        gradient: 'from-purple-500 to-pink-500',
        screenshotIds: [18, 11, 15],
    },
    {
        id: 'settings',
        title: 'Perfil y Configuración',
        subtitle: 'Tu cuenta, plan de suscripción y ajustes generales',
        icon: Settings,
        gradient: 'from-neutral-600 to-neutral-800',
        screenshotIds: [3, 2, 5, 1, 23, 24],
    },
]

export default function DescargaPage() {
    return (
        <>
            <Navbar />

            <main className="bg-white min-h-screen overflow-hidden">

                {/* ================================================================ */}
                {/*  HERO — Diseño ligero con gradientes suaves y stats             */}
                {/* ================================================================ */}
                <section className="relative pt-32 pb-20 overflow-hidden bg-white">
                    {/* Background layers — Soft and airy */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary-yellow/10 blur-[180px] rounded-full pointer-events-none opacity-60" />
                    <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary-orange/5 blur-[150px] rounded-full pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary-red/5 blur-[120px] rounded-full pointer-events-none" />

                    {/* Subtle grid pattern */}
                    <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)', backgroundSize: '40px 40px' }} />

                    <div className="container-custom max-w-5xl relative z-10">
                        {/* Badge */}
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.5 }}
                            className="flex justify-center mb-8"
                        >
                            <span className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-100 text-primary-orange rounded-full text-sm font-bold tracking-wider shadow-sm border border-neutral-200">
                                <Download className="w-4 h-4 animate-bounce" />
                                DESCARGA LA APP
                            </span>
                        </motion.div>

                        {/* Título */}
                        <motion.h1
                            {...fadeUp}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 text-center mb-6 leading-[1.1] sm:leading-[1.05] tracking-tight px-4"
                        >
                            Todo el control de tu restaurante,{' '}
                            <br className="hidden sm:block" />
                            <span className="gradient-text">en tu bolsillo.</span>
                        </motion.h1>

                        {/* Subtítulo */}
                        <motion.p
                            {...fadeUp}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base sm:text-lg text-neutral-600 text-center mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-6"
                        >
                            Gestiona mesas, analiza ventas y supervisa cortes de caja en tiempo real.
                            Descarga easy order hoy y transforma la operación de tu restaurante.
                        </motion.p>

                        {/* Botones de descarga */}
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-col sm:flex-row justify-center gap-5 mb-12"
                        >
                            {/* App Store */}
                            <motion.a
                                href="https://apps.apple.com/us/app/easy-order/id6767426566"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackGetApp('ios', 'descarga_page_hero')}
                                whileHover={{ scale: 1.05, y: -4 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-4 bg-neutral-900 text-white px-8 py-4.5 rounded-2xl font-bold shadow-2xl hover:bg-neutral-800 transition-all group"
                            >
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-[10px] leading-none text-white/50 mb-0.5 uppercase tracking-widest font-bold">Consíguelo en</div>
                                    <div className="text-lg leading-tight">App Store</div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-white/30 ml-2 group-hover:translate-x-1 transition-transform" />
                            </motion.a>

                            {/* Google Play */}
                            <motion.a
                                href="https://play.google.com/store/apps/details?id=com.easyorder.easyorderv1"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackGetApp('android', 'descarga_page_hero')}
                                whileHover={{ scale: 1.05, y: -4 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-4 bg-white text-neutral-900 px-8 py-4.5 rounded-2xl font-bold shadow-xl border border-neutral-200 hover:bg-neutral-50 transition-all group"
                            >
                                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.964l2.485 1.44c.672.39.672 1.244 0 1.634l-2.485 1.44-2.53-2.53 2.53-2.514zM5.864 2.658L16.8 8.99l-2.302 2.302-8.635-8.635z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-[10px] leading-none text-neutral-400 mb-0.5 uppercase tracking-widest font-bold">Disponible en</div>
                                    <div className="text-lg leading-tight">Google Play</div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-neutral-300 ml-2 group-hover:translate-x-1 transition-transform" />
                            </motion.a>
                        </motion.div>

                        {/* Stats row */}
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.6, delay: 0.45 }}
                            className="flex flex-wrap justify-center items-center gap-12 sm:gap-20"
                        >
                            {[
                                { value: '50+', label: 'Restaurantes' },
                                { value: '10K+', label: 'Pedidos' },
                                { value: '4.8', label: 'Calificación', suffix: '★' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="text-3xl sm:text-4xl font-black text-neutral-900">
                                        {stat.value}
                                        {stat.suffix && <span className="text-primary-orange ml-1">{stat.suffix}</span>}
                                    </div>
                                    <div className="text-[10px] text-neutral-400 mt-2 uppercase tracking-[0.2em] font-bold">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/*  SHOWCASE — Teléfonos flotantes sobre fondo ligero                */}
                {/* ================================================================ */}
                <section className="relative py-20 lg:py-32 bg-white overflow-hidden">
                    {/* Soft background orbs */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-yellow/5 blur-[180px] rounded-full pointer-events-none" />
                    <div className="absolute top-0 right-[-100px] w-[500px] h-[500px] bg-primary-orange/5 blur-[150px] rounded-full pointer-events-none" />

                    {/* Subtle grid pattern */}
                    <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #f3f4f6 1px, transparent 0)', backgroundSize: '64px 64px' }} />

                    <div className="container-custom max-w-6xl relative z-10">
                        {/* Section title */}
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-20"
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6 tracking-tight">
                                Una app <span className="gradient-text">diseñada para ti</span>
                            </h2>
                            <p className="text-neutral-600 text-lg max-w-2xl mx-auto leading-relaxed">
                                Cada pantalla pensada para optimizar la operación de tu restaurante con una interfaz moderna e intuitiva.
                            </p>
                        </motion.div>

                        <div className="relative flex justify-center items-center min-h-[600px] lg:min-h-[750px]">

                            {/* ── LANDSCAPE TABLET: Dashboard Pro (izquierda) ── */}
                            <motion.div
                                initial={{ opacity: 0, x: -80, rotate: -5 }}
                                whileInView={{ opacity: 1, x: 0, rotate: -2 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="hidden lg:block absolute left-[-80px] xl:left-[-120px] top-[15%] z-30"
                            >
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <div className="relative left-[-180px] group">
                                        <div className="absolute left-[-80px] xl:left-[-120px] -inset-4 bg-primary-orange/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                                        <TabletFrame src="/CapturasApp/4.png" alt="Dashboard Pro en iPad" width="lg:w-[40rem] w-full" priority />
                                    </div>
                                    <div className="flex items-center justify-center gap-2 mt-6">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 shadow-soft rounded-full">
                                            <BarChart3 className="w-3.5 h-3.5 text-primary-orange" />
                                            <span className="text-xs text-neutral-800 font-bold uppercase tracking-wider">Dashboard Pro (iPad)</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* ── SMARTPHONE CENTRAL (Portrait) ── */}
                            <motion.div
                                initial={{ opacity: 0, y: 80 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0 }}
                                className="relative z-20"
                            >
                                {/* Glow behind central phone */}
                                <div className="absolute -inset-16 bg-primary-orange/10 blur-[100px] rounded-full pointer-events-none" />
                                <div className="relative group">
                                    <div className="absolute -inset-2 bg-gradient-to-br from-primary-yellow to-primary-orange blur opacity-20 rounded-[3rem]" />
                                    <PortraitPhone src="/CapturasApp/7.png" alt="easy order App" size="xl" priority />
                                </div>
                            </motion.div>

                            {/* ── PORTRAIT PHONE (derecha arriba) ── */}
                            <motion.div
                                initial={{ opacity: 0, x: 80, rotate: 5 }}
                                whileInView={{ opacity: 1, x: 0, rotate: 3 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="hidden lg:block absolute right-4 xl:right-10 top-[5%] z-30"
                            >
                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                                >
                                    <div className="relative group">
                                        <div className="absolute -inset-4 bg-primary-yellow/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                                        <PortraitPhone src="/CapturasApp/18.png" alt="Ingresos por Categoría" size="md" />
                                    </div>
                                    <div className="flex items-center justify-center gap-2 mt-6">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 shadow-soft rounded-full">
                                            <PieChart className="w-3.5 h-3.5 text-primary-orange" />
                                            <span className="text-xs text-neutral-800 font-bold uppercase tracking-wider">Estadísticas</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* ── PORTRAIT PHONE (derecha abajo) ── */}
                            <motion.div
                                initial={{ opacity: 0, y: 80, rotate: -2 }}
                                whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="hidden lg:block absolute right-[10%] xl:right-[15%] bottom-[2%] z-30"
                            >
                                <motion.div
                                    animate={{ y: [0, -12, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                                >
                                    <div className="relative group">
                                        <div className="absolute -inset-4 bg-primary-red/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                                        <PortraitPhone src="/CapturasApp/9.png" alt="Cortes de Caja" size="sm" />
                                    </div>
                                    <div className="flex items-center justify-center gap-2 mt-4">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 shadow-soft rounded-full">
                                            <Wallet className="w-3.5 h-3.5 text-primary-orange" />
                                            <span className="text-xs text-neutral-800 font-bold uppercase tracking-wider">Cortes de Caja</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* ── PHONES MOBILE (< lg) ── */}
                        <div className="lg:hidden mt-12 sm:mt-20 space-y-16">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center px-4"
                            >
                                <TabletFrame src="/CapturasApp/4.png" alt="Control de Salas iPad" width="w-full" />
                                <div className="flex items-center gap-2 mt-6">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-neutral-100 rounded-full shadow-inner border border-neutral-200">
                                        <LayoutGrid className="w-4 h-4 text-primary-orange" />
                                        <span className="text-xs text-neutral-800 font-bold uppercase tracking-widest">Control de Salas</span>
                                    </div>
                                </div>
                            </motion.div>

                            <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-[450px] mx-auto px-4">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="flex flex-col items-center"
                                >
                                    <PortraitPhone src="/CapturasApp/18.png" alt="Estadísticas" size="sm" />
                                    <div className="flex items-center gap-2 mt-4">
                                        <PieChart className="w-4 h-4 text-primary-orange" />
                                        <span className="text-[10px] text-neutral-800 font-bold uppercase tracking-widest">Ventas</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="flex flex-col items-center"
                                >
                                    <PortraitPhone src="/CapturasApp/19.png" alt="Cortes de Caja" size="sm" />
                                    <div className="flex items-center gap-2 mt-4">
                                        <Wallet className="w-4 h-4 text-primary-orange" />
                                        <span className="text-[10px] text-neutral-800 font-bold uppercase tracking-widest">Cortes</span>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/*  FEATURES — Tarjetas premium con bordes gradiente y glow          */}
                {/* ================================================================ */}
                <section className="relative section-padding overflow-hidden">
                    {/* Subtle background glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-orange/5 blur-[200px] rounded-full pointer-events-none" />

                    <div className="container-custom max-w-5xl relative z-10">
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-16"
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold tracking-wide mb-6">
                                <Zap className="w-4 h-4" />
                                VENTAJAS
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                                ¿Por qué descargar <span className="gradient-text">easy order</span>?
                            </h2>
                            <p className="text-neutral-500 text-lg max-w-xl mx-auto">
                                La herramienta más completa para administrar tu restaurante desde cualquier lugar.
                            </p>
                        </motion.div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: Smartphone,
                                    title: 'Acceso Móvil',
                                    description: 'Supervisa tu negocio desde cualquier parte con la app en tu smartphone.',
                                    gradient: 'from-primary-yellow to-primary-orange',
                                    glow: 'group-hover:shadow-primary-orange/15',
                                },
                                {
                                    icon: Zap,
                                    title: 'Tiempo Real',
                                    description: 'Datos actualizados al instante: pedidos, ventas y estados de mesas.',
                                    gradient: 'from-primary-orange to-primary-red',
                                    glow: 'group-hover:shadow-primary-red/15',
                                },
                                {
                                    icon: Shield,
                                    title: 'Seguro y Confiable',
                                    description: 'Tu información protegida con encriptación de grado empresarial.',
                                    gradient: 'from-green-500 to-emerald-500',
                                    glow: 'group-hover:shadow-green-500/15',
                                },
                                {
                                    icon: Star,
                                    title: 'Fácil de Usar',
                                    description: 'Interfaz intuitiva diseñada para operaciones rápidas sin complicaciones.',
                                    gradient: 'from-amber-500 to-primary-orange',
                                    glow: 'group-hover:shadow-amber-500/15',
                                },
                            ].map((feature, index) => {
                                const Icon = feature.icon
                                return (
                                    <motion.div
                                        key={feature.title}
                                        {...fadeUp}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className={`relative bg-white rounded-2xl border border-neutral-200/80 p-7 shadow-soft hover:shadow-2xl ${feature.glow} transition-all duration-500 group hover:-translate-y-2 overflow-hidden`}
                                    >
                                        {/* Hover gradient border effect */}
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`} />

                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500`}>
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-neutral-900 font-bold mb-2 text-base">
                                            {feature.title}
                                        </h3>
                                        <p className="text-neutral-500 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/*  GALERÍA COMPLETA — 20 screenshots por categoría                  */}
                {/* ================================================================ */}
                <section className="section-padding bg-gradient-soft">
                    <div className="container-custom max-w-6xl">
                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-20"
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold tracking-wide mb-6">
                                <Star className="w-4 h-4" />
                                20 PANTALLAS
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                                Conoce <span className="gradient-text">cada pantalla</span>
                            </h2>
                            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
                                Cada funcionalidad diseñada para hacer tu operación más eficiente.
                                Explora todas las vistas que easy order tiene para ti.
                            </p>
                        </motion.div>

                        {/* Category sections */}
                        <div className="space-y-28">
                            {featureCategories.map((cat, catIdx) => {
                                const CatIcon = cat.icon
                                const screenshots = cat.screenshotIds.map(
                                    id => allScreenshots.find(s => s.id === id)!
                                )
                                const isReversed = catIdx % 2 !== 0

                                return (
                                    <motion.div
                                        key={cat.id}
                                        {...fadeUp}
                                        transition={{ duration: 0.6 }}
                                    >
                                        {/* Category header */}
                                        <div
                                            className={`flex flex-col md:flex-row items-center gap-4 mb-12 ${isReversed ? 'md:flex-row-reverse md:text-right' : ''
                                                }`}
                                        >
                                            <div
                                                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                                            >
                                                <CatIcon className="w-7 h-7 text-white" />
                                            </div>
                                            <div className={`text-center ${isReversed ? 'md:text-right' : 'md:text-left'}`}>
                                                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">
                                                    {cat.title}
                                                </h3>
                                                <p className="text-neutral-500 text-base mt-1">
                                                    {cat.subtitle}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Screenshots — landscape vs portrait layout */}
                                        <div
                                            className={`grid gap-6 md:gap-8 ${cat.id === 'tables' || screenshots.some(s => s.orientation === 'tablet')
                                                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:max-w-4xl mx-auto'
                                                : screenshots.length === 3
                                                    ? 'grid-cols-2 sm:grid-cols-3'
                                                    : 'grid-cols-2 sm:grid-cols-4'
                                                } justify-items-center`}
                                        >
                                            {screenshots.map((screen, idx) => (
                                                <motion.div
                                                    key={screen.id}
                                                    {...fadeUp}
                                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                                    className={`flex flex-col items-center group ${screen.orientation === 'tablet' ? 'col-span-full' : ''}`}
                                                >
                                                    <div className="transition-transform duration-300 group-hover:-translate-y-2">
                                                        {screen.orientation === 'tablet' ? (
                                                            <TabletFrame
                                                                src={screen.src}
                                                                alt={screen.title}
                                                            />
                                                        ) : screen.orientation === 'landscape' ? (
                                                            <LandscapePhone
                                                                src={screen.src}
                                                                alt={screen.title}
                                                                width="lg:w-[30rem] w-full"
                                                            />
                                                        ) : (
                                                            <PortraitPhone
                                                                src={screen.src}
                                                                alt={screen.title}
                                                                size="md"
                                                            />
                                                        )}
                                                    </div>
                                                    <div className="text-center mt-4">
                                                        <p className="text-neutral-900 font-semibold text-sm">
                                                            {screen.title}
                                                        </p>
                                                        <p className="text-neutral-500 text-xs mt-1 max-w-[200px] mx-auto">
                                                            {screen.desc}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* ================================================================ */}
                {/*  FINAL CTA — Split layout en diseño ligero                       */}
                {/* ================================================================ */}
                <section className="section-padding overflow-hidden bg-neutral-50">
                    <div className="container-custom">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative bg-white rounded-[40px] overflow-hidden border border-neutral-200 shadow-2xl"
                        >
                            {/* Decorative background elements — Soft and colorful */}
                            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-orange/5 blur-[120px] rounded-full pointer-events-none" />
                            <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-primary-yellow/10 blur-[100px] rounded-full pointer-events-none" />
                            <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #f3f4f6 1px, transparent 0)', backgroundSize: '32px 32px' }} />

                            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center p-8 sm:p-12 lg:p-20">
                                {/* Left Content */}
                                <div className="text-center lg:text-left">
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 }}
                                        className="inline-flex items-center gap-2 px-5 py-2 bg-neutral-100 border border-neutral-200 rounded-full text-primary-orange text-xs font-bold uppercase tracking-widest mb-8 shadow-sm"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary-orange animate-pulse" />
                                        LISTO PARA COMENZAR
                                    </motion.div>

                                    <motion.h2
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 }}
                                        className="text-4xl md:text-5xl font-black text-neutral-900 mb-6 leading-tight tracking-tight"
                                    >
                                        Lleva tu restaurante al <span className="gradient-text">siguiente nivel</span>
                                    </motion.h2>

                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 }}
                                        className="text-neutral-500 text-base sm:text-lg mb-8 sm:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed px-4"
                                    >
                                        Únete a los más de 50 restaurantes que ya están transformando su operación con easy order. Descarga gratis hoy mismo.
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 }}
                                        className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
                                    >
                                        <motion.a
                                            href="https://apps.apple.com/us/app/easy-order/id6767426566"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex items-center justify-center gap-4 bg-neutral-900 text-white px-10 py-4.5 rounded-2xl font-bold shadow-2xl hover:bg-neutral-800 transition-all group"
                                        >
                                            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
                                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                            </svg>
                                            App Store
                                        </motion.a>
                                        <motion.a
                                            href="https://play.google.com/store/apps/details?id=com.easyorder.easyorderv1"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex items-center justify-center gap-4 bg-white text-neutral-900 px-10 py-4.5 rounded-2xl font-bold border border-neutral-200 shadow-xl hover:bg-neutral-50 transition-all group"
                                        >
                                            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
                                                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.964l2.485 1.44c.672.39.672 1.244 0 1.634l-2.485 1.44-2.53-2.53 2.53-2.514zM5.864 2.658L16.8 8.99l-2.302 2.302-8.635-8.635z" />
                                            </svg>
                                            Google Play
                                        </motion.a>
                                    </motion.div>
                                </div>

                                {/* Right Mockup */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="relative flex justify-center lg:justify-end"
                                >
                                    <div className="relative group">
                                        {/* Floating elements around mockup */}
                                        <motion.div
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                            className="absolute -top-4 -right-4 lg:-right-8 z-20 bg-primary-orange text-white px-5 py-2.5 rounded-2xl shadow-2xl font-black text-sm flex items-center gap-2"
                                        >
                                            <Star className="w-4 h-4 fill-white" />
                                            GRATIS
                                        </motion.div>

                                        <motion.div
                                            animate={{ y: [0, 10, 0] }}
                                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                            className="absolute -bottom-4 -left-4 lg:-left-8 z-20 bg-white shadow-2xl text-neutral-800 px-5 py-2.5 rounded-2xl border border-neutral-100 text-[10px] font-black uppercase tracking-wider"
                                        >
                                            Listo en 5 min
                                        </motion.div>

                                        {/* Phone Case */}
                                        <div className="relative z-10 rotate-2 group-hover:rotate-0 transition-transform duration-700">
                                            <PortraitPhone src="/CapturasApp/1.png" alt="Final Showcase" size="xl" />
                                        </div>

                                        {/* Glow effect under phone */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-primary-yellow/20 blur-[60px] sm:blur-[100px] -z-10 rounded-full" />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </main>

            <Footer />
        </>
    )
}
