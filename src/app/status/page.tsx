'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function StatusPage() {
  const [lastUpdated, setLastUpdated] = useState('')
  const [chartData, setChartData] = useState<boolean[]>([])

  useEffect(() => {
    setLastUpdated(new Date().toLocaleString('es-MX'))
    setChartData(Array.from({ length: 90 }, () => Math.random() > 0.98))
  }, [])

  const services = [
    {
      name: 'API Principal',
      status: 'operational',
      uptime: 99.95,
      lastIncident: 'hace 2 días',
      description: 'Servicios backend principales y API de EasyOrder.',
    },
    {
      name: 'Base de Datos',
      status: 'operational',
      uptime: 99.98,
      lastIncident: 'hace 5 días',
      description: 'Clúster de base de datos principal del sistema.',
    },
    {
      name: 'Panel de Administración',
      status: 'operational',
      uptime: 99.92,
      lastIncident: 'hace 1 día',
      description: 'Panel de control para administradores y gerentes.',
    },
    {
      name: 'Panel de Meseros',
      status: 'operational',
      uptime: 99.99,
      lastIncident: 'hace 1 semana',
      description: 'Módulo operativo para toma de pedidos y gestión en mesas.',
    },
    {
      name: 'Panel de Clientes',
      status: 'operational',
      uptime: 99.87,
      lastIncident: 'hace 3 horas',
      description: 'Interfaz para clientes y pedidos digitales.',
    },
    {
      name: 'Login y Autenticación',
      status: 'operational',
      uptime: 99.91,
      lastIncident: 'hace 6 horas',
      description: 'Servicio de inicio de sesión y gestión de usuarios.',
    },
  ]

  const statusIndicator = {
    operational: { color: 'bg-[#FF8A5C]', label: 'Operativo' },
    degraded: { color: 'bg-[#ffc107]', label: 'Degradado' },
    offline: { color: 'bg-[#e74c3c]', label: 'Fuera de servicio' },
  }

  return (
    <div className="py-20">
      <div className="container-custom">
        {/* Estado general */}
        <div className="bg-white rounded-xl shadow-soft p-8 mb-10 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#8bdcffa4] rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9 text-[#FF8A5C]" />
            </div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-2">
              Todos los sistemas operativos
            </h2>
            <p className="text-neutral-500 text-sm">
              Última actualización: {lastUpdated}
            </p>
          </div>
        </div>

        {/* Lista de servicios */}
        <h3 className="text-xl font-bold text-primary-orange mb-6 text-center">
          Estado de los servicios
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white border border-neutral-100 rounded-xl shadow-soft hover:shadow-md transition-shadow p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${statusIndicator[service.status as keyof typeof statusIndicator].color}`}
                  />
                  <div>
                    <h4 className="font-semibold text-neutral-900">{service.name}</h4>
                    <p className="text-neutral-600 text-sm">{service.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#38BDF8]">{service.uptime}%</p>
                  <p className="text-xs text-neutral-500">uptime</p>
                </div>
              </div>

              {/* Mini gráfico simulado */}
              <div className="mb-3">
                <div className="flex gap-0.5">
                  {chartData.map((isDown, j) => (
                    <div
                      key={j}
                      className={`flex-1 h-6 rounded-sm ${isDown ? 'bg-[#e74c3c]' : 'bg-[#FF8A5C]'
                        }`}
                      title={`${90 - j} días atrás: ${isDown ? 'Incidente' : 'Operativo'
                        }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-neutral-400 mt-2">
                  <span>Hace 90 días</span>
                  <span>Hoy</span>
                </div>
              </div>

              <p className="text-xs text-neutral-500">
                Último incidente: {service.lastIncident}
              </p>
            </div>
          ))}
        </div>

        {/* Métricas globales */}
        <div className="mt-16 bg-white rounded-xl shadow-soft p-8 text-center">
          <h3 className="text-xl font-bold text-primary-orange mb-8">
            Rendimiento del sistema
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-neutral-600 text-sm mb-1">
                Disponibilidad promedio (30 días)
              </p>
              <p className="text-4xl font-bold text-neutral-900">99.94%</p>
            </div>
            <div>
              <p className="text-neutral-600 text-sm mb-1">
                Incidentes reportados (30 días)
              </p>
              <p className="text-4xl font-bold text-neutral-900">2</p>
            </div>
            <div>
              <p className="text-neutral-600 text-sm mb-1">
                Tiempo de respuesta promedio
              </p>
              <p className="text-4xl font-bold text-neutral-900">145ms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
