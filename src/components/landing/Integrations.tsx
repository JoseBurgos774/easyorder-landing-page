'use client'

import WhatsAppLink from '@/components/shared/WhatsAppLink'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  CreditCard,
  FileText,
  Package,
  Smartphone,
  Utensils,
} from 'lucide-react'
import Image, { StaticImageData } from 'next/image'
import { useState, useEffect, useRef } from 'react'

// Importar logos desde assets
import ClipLogo from '@/assets/logos/Clip_logo.png'
import DiDiLogo from '@/assets/logos/didi_food.png'
import FacturamaLogo from '@/assets/logos/facturama.jpg'
import MercadoPagoLogo from '@/assets/logos/mercado_pago.png'
import OpenTableLogo from '@/assets/logos/open_table.png'
import RappiLogo from '@/assets/logos/rappi.jpg'
import UberEatsLogo from '@/assets/logos/uber_eats.png'
import WhatsAppLogo from '@/assets/logos/whatsapp.png'

// Tipo para posición del tooltip
type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

// Componente IntegrationLogo con tooltip
interface IntegrationLogoProps {
  integration: {
    name: string
    logo: StaticImageData
    category: string
    description: string
  }
  position: TooltipPosition
  className?: string
  motionProps?: object
}

function IntegrationLogo({ integration, position, className = '', motionProps = {} }: IntegrationLogoProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Cerrar tooltip al hacer clic fuera (móvil)
  useEffect(() => {
    if (!isMobile || !isOpen) return
    
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [isMobile, isOpen])

  const handleMouseEnter = () => {
    if (isMobile) return
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    if (isMobile) return
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150)
  }

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isMobile) return
    e.preventDefault()
    e.stopPropagation()
    setIsOpen(prev => !prev)
  }

  // Estilos de posicionamiento del tooltip
  const tooltipPositionStyles: Record<TooltipPosition, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-3',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-3',
    left: 'right-full top-1/2 -translate-y-1/2 mr-3',
    right: 'left-full top-1/2 -translate-y-1/2 ml-3',
  }

  // Estilos de la flecha del tooltip (usando naranja del gradiente)
  const arrowStyles: Record<TooltipPosition, string> = {
    top: 'top-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#F97316]',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-[#F97316]',
    left: 'left-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-[#F97316]',
    right: 'right-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-[#F97316]',
  }

  return (
    <motion.div
      {...motionProps}
      className={`${className} z-20`}
      ref={containerRef}
    >
      <div className="relative z-20">
        <div
          className="bg-white rounded-2xl shadow-md border border-neutral-100 w-14 h-14 md:w-16 md:h-16 hover:shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          onTouchEnd={handleClick}
        >
          <div className="relative w-full h-full p-1.5">
            <Image src={integration.logo} alt={integration.name} fill className="object-contain" />
          </div>
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className={`absolute z-[100] ${tooltipPositionStyles[position]}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 text-white rounded-2xl px-4 py-3 shadow-lg min-w-[180px] max-w-[220px]">
                <p className="font-bold text-sm mb-1">{integration.name}</p>
                <p className="text-xs text-orange-100 mb-1">{integration.category}</p>
                <p className="text-xs leading-relaxed">{integration.description}</p>
              </div>
              <div className={`absolute w-0 h-0 ${arrowStyles[position]}`} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

const integrations = [
  {
    name: 'Uber Eats',
    logo: UberEatsLogo,
    category: 'Delivery',
    description: 'Recibe pedidos de Uber Eats directamente en tu sistema',
  },
  {
    name: 'Rappi',
    logo: RappiLogo,
    category: 'Delivery',
    description: 'Sincroniza tu menú y pedidos con Rappi automáticamente',
  },
  {
    name: 'DiDi Food',
    logo: DiDiLogo,
    category: 'Delivery',
    description: 'Integración completa con DiDi Food en tiempo real',
  },
  {
    name: 'OpenTable',
    logo: OpenTableLogo,
    category: 'Reservaciones',
    description: 'Gestiona reservaciones desde OpenTable en un solo lugar',
  },
  {
    name: 'Mercado Pago',
    logo: MercadoPagoLogo,
    category: 'Pagos',
    description: 'Acepta pagos con QR, tarjetas y punto de venta',
  },
  {
    name: 'Clip',
    logo: ClipLogo,
    category: 'Pagos',
    description: 'Terminal de pago integrada con tu punto de venta',
  },
  {
    name: 'WhatsApp Business',
    logo: WhatsAppLogo,
    category: 'Comunicación',
    description: 'Recibe pedidos y envía notificaciones por WhatsApp',
  },
  {
    name: 'Facturama',
    logo: FacturamaLogo,
    category: 'Facturación',
    description: 'Genera facturas automáticas CFDI 4.0',
  },
]

const categories = [
  { 
    id: 'delivery', 
    name: 'Delivery', 
    icon: Package, 
    brands: [
      { name: 'Uber Eats', logo: UberEatsLogo },
      { name: 'Rappi', logo: RappiLogo },
      { name: 'DiDi Food', logo: DiDiLogo }
    ] 
  },
  { 
    id: 'pagos', 
    name: 'Pagos', 
    icon: CreditCard, 
    brands: [
      { name: 'Mercado Pago', logo: MercadoPagoLogo },
      { name: 'Clip', logo: ClipLogo }
    ] 
  },
  { 
    id: 'reservaciones', 
    name: 'Reservaciones', 
    icon: Utensils, 
    brands: [
      { name: 'OpenTable', logo: OpenTableLogo }
    ] 
  },
  { 
    id: 'comunicacion', 
    name: 'Comunicación', 
    icon: Smartphone, 
    brands: [
      { name: 'WhatsApp', logo: WhatsAppLogo },
      { name: 'Facturama', logo: FacturamaLogo }
    ] 
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Integrations() {
  return (
    <section id="integraciones" className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-[#c9d1e8] rounded-full text-sm font-semibold mb-4 text-[#0e1121]">
            INTEGRACIONES
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Conecta con las apps que{' '}
            <span className="gradient-text">ya usas</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Sincroniza tu restaurante con las principales plataformas de delivery, pagos y reservaciones.
            Todo en un solo lugar.
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.id}
                className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 min-h-[44px] shadow-sm"
              >
                <Icon className="w-5 h-5 text-neutral-600 flex-shrink-0" />
                <span className="text-sm font-medium text-neutral-700">{category.name}:</span>
                <div className="flex items-center gap-2">
                  {category.brands.map((brand, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <div className="relative w-5 h-5 flex-shrink-0">
                        <Image 
                          src={brand.logo} 
                          alt={brand.name} 
                          fill 
                          className="object-contain"
                        />
                      </div>
                      <span className="text-xs text-neutral-500">{brand.name}</span>
                      {idx < category.brands.length - 1 && (
                        <span className="text-xs text-neutral-300 mx-1">·</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </motion.div>

        {/* Integration Hub - easy order en el centro */}
        <div className="relative max-w-4xl mx-auto h-[400px] md:h-[450px]">
          {/* CSS para animación de flujo - más lenta */}
          <style jsx>{`
            @keyframes flowToCenter {
              0% {
                stroke-dashoffset: 20;
              }
              100% {
                stroke-dashoffset: 0;
              }
            }
            .flow-line {
              animation: flowToCenter 3s linear infinite;
            }
          `}</style>
          
          {/* Líneas de conexión SVG con animación de flujo */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ zIndex: 0 }}>
            <defs>
              {/* Gradientes para cada línea - amarillo -> naranja -> rojo */}
              {/* Arriba - userSpaceOnUse para líneas verticales */}
              <linearGradient id="gradientTop" gradientUnits="userSpaceOnUse" x1="50" y1="8" x2="50" y2="50">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Arriba izquierda (diagonal) */}
              <linearGradient id="gradientTopLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Arriba derecha (diagonal) */}
              <linearGradient id="gradientTopRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Izquierda - userSpaceOnUse para líneas horizontales */}
              <linearGradient id="gradientLeft" gradientUnits="userSpaceOnUse" x1="8" y1="50" x2="50" y2="50">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Derecha - userSpaceOnUse para líneas horizontales */}
              <linearGradient id="gradientRight" gradientUnits="userSpaceOnUse" x1="92" y1="50" x2="50" y2="50">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Abajo izquierda (diagonal) */}
              <linearGradient id="gradientBottomLeft" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Abajo - userSpaceOnUse para líneas verticales */}
              <linearGradient id="gradientBottom" gradientUnits="userSpaceOnUse" x1="50" y1="92" x2="50" y2="50">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              {/* Abajo derecha (diagonal) */}
              <linearGradient id="gradientBottomRight" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
            </defs>
            
            {/* Líneas base (fondo) */}
            <line x1="50" y1="50" x2="50" y2="8" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="20" y2="20" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="80" y2="20" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="8" y2="50" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="92" y2="50" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="20" y2="80" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="50" y2="92" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="50" y1="50" x2="80" y2="80" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.15" />
            
            {/* Líneas animadas (flujo hacia el centro) con degradado */}
            {/* OpenTable - arriba */}
            <line x1="50" y1="8" x2="50" y2="50" stroke="url(#gradientTop)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0s' }} />
            {/* Uber Eats - arriba izquierda */}
            <line x1="20" y1="20" x2="50" y2="50" stroke="url(#gradientTopLeft)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.1s' }} />
            {/* Rappi - arriba derecha */}
            <line x1="80" y1="20" x2="50" y2="50" stroke="url(#gradientTopRight)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.2s' }} />
            {/* DiDi - izquierda */}
            <line x1="8" y1="50" x2="50" y2="50" stroke="url(#gradientLeft)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.3s' }} />
            {/* Mercado Pago - derecha */}
            <line x1="92" y1="50" x2="50" y2="50" stroke="url(#gradientRight)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.4s' }} />
            {/* Clip - abajo izquierda */}
            <line x1="20" y1="80" x2="50" y2="50" stroke="url(#gradientBottomLeft)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.5s' }} />
            {/* WhatsApp - abajo */}
            <line x1="50" y1="92" x2="50" y2="50" stroke="url(#gradientBottom)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.6s' }} />
            {/* Facturama - abajo derecha */}
            <line x1="80" y1="80" x2="50" y2="50" stroke="url(#gradientBottomRight)" strokeWidth="0.8" strokeDasharray="2,3" className="flow-line" style={{ animationDelay: '0.7s' }} />
          </svg>

          {/* Logo EasyOrder real en el centro */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
          >
            <div className="relative bg-white rounded-full w-24 h-24 md:w-32 md:h-32 flex items-center justify-center shadow-xl overflow-hidden"
              style={{ 
                border: '4px solid transparent',
                backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #FBBF24, #F97316, #EF4444)',
                backgroundOrigin: 'border-box',
                backgroundClip: 'padding-box, border-box'
              }}
            >
              <Image 
                src="/EasyOrder.png" 
                alt="EasyOrder Logo" 
                width={100} 
                height={100} 
                className="object-contain"
              />
            </div>
            {/* Efecto de pulso con degradado */}
            <div className="absolute inset-0 rounded-full animate-ping opacity-20"
              style={{
                border: '4px solid transparent',
                backgroundImage: 'linear-gradient(transparent, transparent), linear-gradient(135deg, #FBBF24, #F97316, #EF4444)',
                backgroundOrigin: 'border-box',
                backgroundClip: 'padding-box, border-box'
              }}
            />
          </motion.div>

          {/* OpenTable - arriba centro */}
          <IntegrationLogo
            integration={integrations[3]}
            position="bottom"
            className="absolute left-1/2 -translate-x-1/2 top-0"
            motionProps={{
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: 0.2 }
            }}
          />

          {/* Uber Eats - arriba izquierda */}
          <IntegrationLogo
            integration={integrations[0]}
            position="right"
            className="absolute left-[12%] md:left-[15%] top-[12%] md:top-[15%]"
            motionProps={{
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.3 }
            }}
          />

          {/* Rappi - arriba derecha */}
          <IntegrationLogo
            integration={integrations[1]}
            position="left"
            className="absolute right-[12%] md:right-[15%] top-[12%] md:top-[15%]"
            motionProps={{
              initial: { opacity: 0, x: 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.4 }
            }}
          />

          {/* DiDi Food - izquierda */}
          <IntegrationLogo
            integration={integrations[2]}
            position="right"
            className="absolute left-0 top-1/2 -translate-y-1/2"
            motionProps={{
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.5 }
            }}
          />

          {/* Mercado Pago - derecha */}
          <IntegrationLogo
            integration={integrations[4]}
            position="left"
            className="absolute right-0 top-1/2 -translate-y-1/2"
            motionProps={{
              initial: { opacity: 0, x: 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.6 }
            }}
          />

          {/* Clip - abajo izquierda */}
          <IntegrationLogo
            integration={integrations[5]}
            position="right"
            className="absolute left-[12%] md:left-[15%] bottom-[12%] md:bottom-[15%]"
            motionProps={{
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.7 }
            }}
          />

          {/* WhatsApp - abajo centro */}
          <IntegrationLogo
            integration={integrations[6]}
            position="top"
            className="absolute left-1/2 -translate-x-1/2 bottom-0"
            motionProps={{
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: 0.8 }
            }}
          />

          {/* Facturama - abajo derecha */}
          <IntegrationLogo
            integration={integrations[7]}
            position="left"
            className="absolute right-[12%] md:right-[15%] bottom-[12%] md:bottom-[15%]"
            motionProps={{
              initial: { opacity: 0, x: 20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: 0.9 }
            }}
          />
        </div>

        {/* Features list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center items-center gap-8 text-neutral-600 text-sm"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#4d9863] bg-[#c9d1e8]/10 rounded-full" />
            <span>Sincronización en tiempo real</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#4d9863] bg-[#c9d1e8]/10 rounded-full" />
            <span>Sin costos adicionales</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#4d9863] bg-[#c9d1e8]/10 rounded-full" />
            <span>Configuración en minutos</span>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-soft p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-3">
              ¿No ves tu integración favorita?
            </h3>
            <p className="text-neutral-600 mb-6">
              Estamos constantemente agregando nuevas integraciones.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <WhatsAppLink
                intent="voto_integracion"
                text="Hola, quiero votar por una integración"
                source="integraciones_voto"
                className="inline-flex items-center gap-2 bg-gradient-primary text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
              >
                Vota por la próxima integración
                <ArrowRight className="w-4 h-4" />
              </WhatsAppLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
