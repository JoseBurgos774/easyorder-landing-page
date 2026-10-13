'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChefHat,
  CheckCircle,
  CreditCard,
  DollarSign,
  Grid3x3,
  Package,
  QrCode,
  Smartphone,
  Store,
  Table,
  Truck,
  Users,
  Zap,
} from 'lucide-react'
import { useState } from 'react'

const categorias = [
  {
    id: 'operaciones',
    nombre: 'Operaciones del Día a Día',
    descripcion: 'Herramientas esenciales para la operación diaria de tu restaurante',
    color: 'from-orange-500 to-red-500',
    funciones: [
      {
        id: 'pos',
        nombre: 'Sistema POS',
        descripcion: 'Punto de venta intuitivo para tomar pedidos y procesar ventas rápidamente',
        icon: Grid3x3,
        color: 'from-orange-500 to-red-500',
        caracteristicas: [
          'Toma de pedidos rápida e intuitiva',
          'Modificadores y notas personalizadas',
          'División de cuentas',
          'Descuentos y promociones',
          'Modo offline disponible',
        ],
      },
      {
        id: 'mesas',
        nombre: 'Gestión de Mesas',
        descripcion: 'Configura y administra el layout de mesas de tu restaurante',
        icon: Table,
        color: 'from-purple-500 to-pink-500',
        caracteristicas: [
          'Editor visual de layout',
          'Estados de mesa en tiempo real',
          'Asignación de meseros',
          'Historial de ocupación',
          'Reservaciones integradas',
        ],
      },
      {
        id: 'kds',
        nombre: 'Kitchen Display (KDS)',
        descripcion: 'Pantalla de cocina para gestionar pedidos sin tickets de papel',
        icon: ChefHat,
        color: 'from-red-500 to-orange-500',
        caracteristicas: [
          'Visualización clara de pedidos',
          'Priorización automática',
          'Tiempos de preparación',
          'Alertas de pedidos retrasados',
          'Múltiples estaciones',
        ],
      },
      {
        id: 'cortes-caja',
        nombre: 'Cortes de Caja',
        descripcion: 'Apertura, cierre y arqueos de caja simplificados',
        icon: DollarSign,
        color: 'from-yellow-500 to-orange-500',
        caracteristicas: [
          'Apertura de caja con fondo inicial',
          'Cierre en 3 clics',
          'Arqueo de efectivo',
          'Reportes automáticos',
          'Historial de movimientos',
        ],
      },
      {
        id: 'pagos',
        nombre: 'Procesamiento de Pagos',
        descripcion: 'Acepta todos los métodos de pago que tus clientes prefieren',
        icon: CreditCard,
        color: 'from-pink-500 to-rose-500',
        caracteristicas: [
          'Efectivo y tarjetas',
          'Pagos con QR',
          'Propinas integradas',
          'Facturación automática',
          'Conciliación diaria',
        ],
      },
    ],
  },
  {
    id: 'gestion',
    nombre: 'Gestión del Negocio',
    descripcion: 'Control total sobre tu menú, inventario, personal y múltiples ubicaciones',
    color: 'from-blue-500 to-cyan-500',
    funciones: [
      {
        id: 'menu-digital',
        nombre: 'Menú Digital',
        descripcion: 'Crea y gestiona tu menú digital con código QR',
        icon: Smartphone,
        color: 'from-blue-500 to-cyan-500',
        caracteristicas: [
          'Editor visual de menú',
          'Fotos y descripciones',
          'Precios y variantes',
          'Disponibilidad por horario',
          'Actualización en tiempo real',
        ],
      },
      {
        id: 'inventario',
        nombre: 'Control de Inventario',
        descripcion: 'Gestiona stock con alertas automáticas de reorden',
        icon: Package,
        color: 'from-green-500 to-emerald-500',
        caracteristicas: [
          'Control de stock en tiempo real',
          'Alertas de bajo inventario',
          'Recetas y costos',
          'Merma y ajustes',
          'Proveedores y compras',
        ],
      },
      {
        id: 'personal',
        nombre: 'Gestión de Personal',
        descripcion: 'Administra empleados, roles y permisos',
        icon: Users,
        color: 'from-teal-500 to-cyan-500',
        caracteristicas: [
          'Roles y permisos granulares',
          'Control de asistencia',
          'Desempeño por empleado',
          'Propinas y comisiones',
          'Turnos y horarios',
        ],
      },
      {
        id: 'multi-sucursal',
        nombre: 'Multi-sucursal',
        descripcion: 'Gestión centralizada de múltiples ubicaciones',
        icon: Store,
        color: 'from-violet-500 to-purple-500',
        caracteristicas: [
          'Dashboard consolidado',
          'Menús sincronizados',
          'Comparativa entre sucursales',
          'Transferencias de inventario',
          'Reportes por ubicación',
        ],
      },
      {
        id: 'reportes',
        nombre: 'Reportes y Analytics',
        descripcion: 'Métricas y análisis para tomar mejores decisiones',
        icon: BarChart3,
        color: 'from-indigo-500 to-purple-500',
        caracteristicas: [
          'Ventas en tiempo real',
          'Productos más vendidos',
          'Horarios pico',
          'Ticket promedio',
          'Exportación a Excel',
        ],
      },
    ],
  },
  {
    id: 'canales',
    nombre: 'Canales y Automatización',
    descripcion: 'Expande tu alcance y automatiza procesos con integraciones inteligentes',
    color: 'from-green-500 to-emerald-500',
    funciones: [
      {
        id: 'whatsapp-bot',
        nombre: 'WhatsApp Bot',
        descripcion: 'Recibe pedidos automatizados por WhatsApp 24/7',
        icon: Bot,
        color: 'from-green-600 to-emerald-600',
        caracteristicas: [
          'Menú interactivo en WhatsApp',
          'Pedidos automatizados',
          'Confirmaciones automáticas',
          'Historial de clientes',
          'Promociones personalizadas',
        ],
      },
      {
        id: 'qr-codes',
        nombre: 'Códigos QR',
        descripcion: 'Genera códigos QR personalizados para mesas y delivery',
        icon: QrCode,
        color: 'from-gray-600 to-gray-800',
        caracteristicas: [
          'QR por mesa',
          'QR para menú digital',
          'Personalización de diseño',
          'Tracking de escaneos',
          'Descarga en alta resolución',
        ],
      },
      {
        id: 'integraciones-delivery',
        nombre: 'Integraciones Delivery',
        descripcion: 'Conecta con las principales apps de delivery',
        icon: Truck,
        color: 'from-blue-600 to-indigo-600',
        caracteristicas: [
          'Uber Eats, Rappi, DiDi Food',
          'Sincronización de menús',
          'Pedidos en un solo lugar',
          'Gestión de drivers',
          'Reportes unificados',
        ],
      },
    ],
  },
]

export default function FuncionesPage() {
  const { openModal } = useAuthModal()
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(null)
  const [selectedFuncion, setSelectedFuncion] = useState<string | null>(null)

  const allFunciones = categorias.flatMap(cat => cat.funciones)
  const funcionActual = selectedFuncion
    ? allFunciones.find(f => f.id === selectedFuncion)
    : null

  return (
    <>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto mb-12"
            >
              <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
                FUNCIONES
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Todo lo que necesitas
                <br />
                <span className="gradient-text">en un solo sistema</span>
              </h1>
              <p className="text-xl text-neutral-700 mb-8">
                Desde el punto de venta hasta reportes avanzados, easyorder tiene
                todas las herramientas para operar y hacer crecer tu restaurante
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" onClick={openModal} className="group">
                  Comenzar Gratis
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                {/* <Button variant="secondary" size="xl" asChild>
                  <a href="/capacitacion">Ver Tutoriales</a>
                </Button> */}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            >
              {[
                { value: '13+', label: 'Módulos incluidos' },
                { value: '50+', label: 'Funciones específicas' },
                { value: '24/7', label: 'Disponibilidad' },
                { value: '0%', label: 'Comisiones' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 text-center shadow-soft"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-neutral-600">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Categorías */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Explora por categoría
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Nuestras funciones están organizadas para cubrir cada aspecto de tu operación
              </p>
            </div>

            <div className="space-y-16">
              {categorias.map((categoria, catIndex) => (
                <motion.div
                  key={categoria.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1 }}
                >
                  {/* Categoría Header */}
                  <div className="mb-8">
                    <div className={cn(
                      'inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold mb-4',
                      `bg-gradient-to-r ${categoria.color}`
                    )}>
                      <Zap className="w-4 h-4" />
                      {categoria.nombre}
                    </div>
                    <p className="text-neutral-600 text-lg">{categoria.descripcion}</p>
                  </div>

                  {/* Funciones Grid */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoria.funciones.map((funcion, funcIndex) => {
                      const Icon = funcion.icon
                      const isSelected = selectedFuncion === funcion.id

                      return (
                        <motion.div
                          key={funcion.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: funcIndex * 0.05 }}
                          onClick={() => setSelectedFuncion(isSelected ? null : funcion.id)}
                          className={cn(
                            'bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300 cursor-pointer border-2',
                            isSelected ? 'border-primary-orange' : 'border-transparent'
                          )}
                        >
                          <div className={cn(
                            'w-14 h-14 rounded-xl flex items-center justify-center mb-4',
                            `bg-gradient-to-br ${funcion.color}`
                          )}>
                            <Icon className="w-7 h-7 text-white" />
                          </div>

                          <h3 className="font-bold text-lg mb-2">{funcion.nombre}</h3>
                          <p className="text-sm text-neutral-600 mb-4">{funcion.descripcion}</p>

                          {/* Características (expandidas si está seleccionada) */}
                          {isSelected && (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="space-y-2 pt-4 border-t"
                            >
                              {funcion.caracteristicas.map((caract, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  {caract}
                                </li>
                              ))}
                            </motion.ul>
                          )}

                          <button className="mt-4 text-sm font-medium text-primary-orange hover:underline">
                            {isSelected ? 'Ver menos' : 'Ver características'}
                          </button>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ¿Listo para transformar tu restaurante?
              </h2>
              <p className="text-lg text-neutral-700 mb-8">
                Prueba todas las funciones gratis por 14 días. Sin tarjeta de crédito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" onClick={openModal}>
                  Comenzar Trial Gratis
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <a href="/precios">Ver Precios</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
