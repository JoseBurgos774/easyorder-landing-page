'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function StatusPage() {
  const [services, setServices] = useState<any[]>([])
  const [lastUpdated, setLastUpdated] = useState('')
  const [loading, setLoading] = useState(true)

  const API_URL =
    process.env.NEXT_PUBLIC_STATUS_SERVICE_URL || 'http://localhost:3006'

  const descriptions: Record<string, string> = {
    'API Principal': 'Servicios backend principales y API de easy order.',
    'Autenticación': 'Servicio de inicio de sesión y gestión de usuarios.',
    'Panel Admin': 'Panel de control para administradores y gerentes.',
    'Panel Meseros': 'Módulo operativo para toma de pedidos y gestión en mesas.',
    'Panel Clientes': 'Interfaz para clientes y pedidos digitales.',
  }

  async function loadStatus() {
    try {
      const summaryRes = await fetch(`${API_URL}/status`, {
        cache: 'no-store'
      })

      if (!summaryRes.ok) throw new Error(`Backend status ${summaryRes.status}`)

      const summary = await summaryRes.json()

      // Obtener historial diario por servicio
      const enriched = await Promise.all(
        summary.map(async (service: any) => {
          const dailyRes = await fetch(
            `${API_URL}/status/${service.id}/daily?days=90`,
            { cache: 'no-store' }
          )

          let daily = []
          if (dailyRes.ok) daily = await dailyRes.json()

          return {
            ...service,
            uptime: service.uptime30d,
            description:
              descriptions[service.name] || 'Servicio del ecosistema easy order',
            lastIncident: service.lastIncident
              ? new Date(service.lastIncident).toLocaleString('es-MX')
              : 'Ninguno reciente',
            daily
          }
        })
      )

      setServices(enriched)
      setLastUpdated(new Date().toLocaleString('es-MX'))
    } catch (error) {
      console.error('Error cargando el status:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStatus()
    const interval = setInterval(loadStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  const statusIndicator: any = {
    operational: { color: 'bg-[#FF8A5C]', label: 'Operativo' },
    degraded: { color: 'bg-[#ffc107]', label: 'Degradado' },
    offline: { color: 'bg-primary-red', label: 'Fuera de servicio' },
  }

  const avgUptime =
    services.length > 0
      ? (
          services.reduce((acc, s) => acc + (s.uptime || 0), 0) /
          services.length
        ).toFixed(2)
      : 0

  const totalIncidents = services.filter(
    s => s.status !== 'operational'
  ).length

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-neutral-500 text-lg">Cargando estado del sistema...</p>
      </div>
    )
  }

  return (
    <div className="py-20">
      <div className="container-custom">
        <div className="bg-white rounded-xl shadow-soft p-8 mb-10 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#8bdcffa4] rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9 text-[#FF8A5C]" />
            </div>

            <h2 className="text-3xl font-bold text-neutral-900 mb-2">
              Todos los sistemas{' '}
              {services.every(s => s.status === 'operational')
                ? 'operativos'
                : 'con incidencias'}
            </h2>

            <p className="text-neutral-500 text-sm">
              Última actualización: {lastUpdated}
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-primary-orange mb-6 text-center">
          Estado de los servicios
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white border border-neutral-100 rounded-xl shadow-soft hover:shadow-md transition-shadow p-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      statusIndicator[service.status]?.color ||
                      'bg-gray-300'
                    }`}
                  />
                  <div>
                    <h4 className="font-semibold text-neutral-900">
                      {service.name}
                    </h4>
                    <p className="text-neutral-600 text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-[#38BDF8]">{service.uptime}%</p>
                  <p className="text-xs text-neutral-500">uptime (30 días)</p>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex gap-0.5">
                  {service.daily && service.daily.length > 0 ? (
                    service.daily.map((day: any, j: number) => (
                      <div
                        key={j}
                        className={`flex-1 h-6 rounded-sm ${
                          day.status === 'offline'
                            ? 'bg-primary-red'
                            : day.status === 'degraded'
                            ? 'bg-yellow-400'
                            : day.status === 'operational'
                            ? 'bg-[#FF8A5C]'
                            : 'bg-gray-300'
                        }`}
                        title={`${day.date} — ${day.status}`}
                      />
                    ))
                  ) : (
                    [...Array(90)].map((_, j) => (
                      <div
                        key={j}
                        className="flex-1 h-6 rounded-sm bg-gray-200"
                        title="Sin datos"
                      />
                    ))
                  )}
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

        <div className="mt-16 bg-white rounded-xl shadow-soft p-8 text-center">
          <h3 className="text-xl font-bold text-primary-orange mb-8">
            Rendimiento del sistema
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-neutral-600 text-sm mb-1">
                Disponibilidad promedio (30 días)
              </p>
              <p className="text-4xl font-bold text-neutral-900">{avgUptime}%</p>
            </div>

            <div>
              <p className="text-neutral-600 text-sm mb-1">Incidentes activos</p>
              <p className="text-4xl font-bold text-neutral-900">
                {totalIncidents}
              </p>
            </div>

            <div>
              <p className="text-neutral-600 text-sm mb-1">
                Tiempo de respuesta promedio
              </p>
              <p className="text-4xl font-bold text-neutral-900">~145ms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
