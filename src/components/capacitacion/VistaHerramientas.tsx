'use client'

import { getTutorialesByHerramienta, Herramienta, Tutorial, tutoriales } from '@/data/tutoriales'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
    BarChart3,
    Bot,
    ChefHat,
    CreditCard,
    DollarSign,
    Grid3x3,
    Package,
    QrCode,
    Smartphone,
    Store,
    Table,
    Truck,
    Users
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import TutorialCard from './TutorialCard'
import VideoModal from './VideoModal'

const herramientasConfig: Record<Herramienta, {
  nombre: string
  descripcion: string
  icon: any
  color: string
  roles: string[]
}> = {
  'menu-digital': {
    nombre: 'Menú Digital',
    descripcion: 'Crea y gestiona tu menú digital con QR',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    roles: ['Administrador', 'Gerente'],
  },
  'inventario': {
    nombre: 'Control de Inventario',
    descripcion: 'Gestiona stock y alertas automáticas',
    icon: Package,
    color: 'from-green-500 to-emerald-500',
    roles: ['Administrador', 'Gerente'],
  },
  'pos': {
    nombre: 'Sistema POS',
    descripcion: 'Punto de venta para pedidos y ventas',
    icon: Grid3x3,
    color: 'from-orange-500 to-red-500',
    roles: ['Personal', 'Gerente'],
  },
  'mesas': {
    nombre: 'Gestión de Mesas',
    descripcion: 'Configura y administra mesas',
    icon: Table,
    color: 'from-purple-500 to-pink-500',
    roles: ['Administrador', 'Personal'],
  },
  'kds': {
    nombre: 'Kitchen Display System',
    descripcion: 'Pantalla de cocina para pedidos',
    icon: ChefHat,
    color: 'from-red-500 to-orange-500',
    roles: ['Cocina', 'Administrador'],
  },
  'reportes': {
    nombre: 'Reportes y Analytics',
    descripcion: 'Métricas y análisis de negocio',
    icon: BarChart3,
    color: 'from-indigo-500 to-purple-500',
    roles: ['Administrador', 'Gerente'],
  },
  'personal': {
    nombre: 'Gestión de Personal',
    descripcion: 'Administra empleados y roles',
    icon: Users,
    color: 'from-teal-500 to-cyan-500',
    roles: ['Administrador', 'Gerente'],
  },
  'cortes-caja': {
    nombre: 'Cortes de Caja',
    descripcion: 'Apertura, cierre y arqueos',
    icon: DollarSign,
    color: 'from-yellow-500 to-orange-500',
    roles: ['Personal', 'Gerente'],
  },
  'pagos': {
    nombre: 'Procesamiento de Pagos',
    descripcion: 'Todos los métodos de pago',
    icon: CreditCard,
    color: 'from-pink-500 to-rose-500',
    roles: ['Personal'],
  },
  'multi-sucursal': {
    nombre: 'Multi-sucursal',
    descripcion: 'Gestión centralizada de ubicaciones',
    icon: Store,
    color: 'from-violet-500 to-purple-500',
    roles: ['Administrador', 'Gerente'],
  },
  'whatsapp-bot': {
    nombre: 'WhatsApp Bot',
    descripcion: 'Pedidos automatizados por WhatsApp',
    icon: Bot,
    color: 'from-green-600 to-emerald-600',
    roles: ['Administrador'],
  },
  'qr-codes': {
    nombre: 'Códigos QR',
    descripcion: 'Genera y personaliza QRs',
    icon: QrCode,
    color: 'from-gray-600 to-gray-800',
    roles: ['Administrador'],
  },
  'integraciones-delivery': {
    nombre: 'Integraciones Delivery',
    descripcion: 'Conecta con apps de delivery',
    icon: Truck,
    color: 'from-blue-600 to-indigo-600',
    roles: ['Administrador'],
  },
}

export default function VistaHerramientas() {
  const [selectedHerramienta, setSelectedHerramienta] = useState<Herramienta | null>(null)
  const [selectedTutorialId, setSelectedTutorialId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const tutorialesRef = useRef<HTMLDivElement | null>(null)

  const herramientasList = Object.keys(herramientasConfig) as Herramienta[]

  // Agrupar tutoriales por herramienta
  const tutorialesPorHerramienta = herramientasList.map(herramienta => ({
    herramienta,
    config: herramientasConfig[herramienta],
    tutoriales: getTutorialesByHerramienta(herramienta),
    count: getTutorialesByHerramienta(herramienta).length,
    duracion: getTutorialesByHerramienta(herramienta).reduce((sum, t) => sum + t.duracion, 0),
  })).filter(item => item.count > 0) // Solo mostrar herramientas con tutoriales

  const selectedTutorial = selectedTutorialId
    ? tutoriales.find(t => t.id === selectedTutorialId)
    : null

  const handleTutorialClick = (tutorial: Tutorial) => {
    setSelectedTutorialId(tutorial.id)
  }

  useEffect(() => {
    if (!selectedHerramienta) {
      setIsLoading(false)
      return
    }

    const scrollTimer = window.setTimeout(() => {
      tutorialesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsLoading(false)
    }, 200)

    return () => window.clearTimeout(scrollTimer)
  }, [selectedHerramienta])

  return (
    <>
      <div className="space-y-8">
        {/* Grid de Herramientas */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorialesPorHerramienta.map(({ herramienta, config, count, duracion }, index) => {
            const Icon = config.icon

            return (
              <motion.div
                key={herramienta}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  const nextHerramienta = selectedHerramienta === herramienta ? null : herramienta
                  setSelectedHerramienta(nextHerramienta)
                  if (nextHerramienta) {
                    setIsLoading(true)
                  }
                }}
                className={cn(
                  'bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300 cursor-pointer',
                  selectedHerramienta === herramienta
                    ? 'ring-2 ring-primary-orange bg-primary-orange/5 hover:shadow-2xl hover:-translate-y-1'
                    : 'hover:-translate-y-1'
                )}
              >
                <div className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mb-4',
                  `bg-gradient-to-br ${config.color}`
                )}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-bold text-lg mb-2">{config.nombre}</h3>
                <p className="text-sm text-neutral-600 mb-4">{config.descripcion}</p>

                {/* Tags de Roles */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {config.roles.map((rol) => (
                    <span
                      key={rol}
                      className="px-2 py-1 bg-neutral-100 text-neutral-700 rounded text-xs font-medium"
                    >
                      {rol}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-neutral-500">
                  <span>{count} tutoriales</span>
                  <span>{duracion} min</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Tutoriales de la Herramienta Seleccionada */}
        {selectedHerramienta && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gradient-soft rounded-2xl p-8"
            ref={tutorialesRef}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">
                Tutoriales de {herramientasConfig[selectedHerramienta].nombre}
              </h3>
              <p className="text-neutral-600">
                {herramientasConfig[selectedHerramienta].descripcion}
              </p>
            </div>

            {isLoading && (
              <div className="flex items-center gap-3 bg-white/80 rounded-xl px-4 py-3 mb-6 shadow-soft">
                <span className="h-4 w-4 rounded-full border-2 border-primary-orange/30 border-t-primary-orange animate-spin" />
                <p className="text-sm font-medium text-neutral-700">
                  Cargando tutoriales...
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {getTutorialesByHerramienta(selectedHerramienta).map((tutorial) => (
                <TutorialCard
                  key={tutorial.id}
                  tutorial={tutorial}
                  onClick={() => handleTutorialClick(tutorial)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Video Modal */}
      {selectedTutorial && (
        <VideoModal
          tutorial={selectedTutorial}
          onClose={() => setSelectedTutorialId(null)}
        />
      )}
    </>
  )
}

