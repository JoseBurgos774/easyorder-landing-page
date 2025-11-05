'use client'

import { simulaciones } from '@/data/geoInsightsMockData'
import { motion } from 'framer-motion'
import { Sparkles, Zap } from 'lucide-react'
import { useState } from 'react'
import InsightsPanel from './InsightsPanel'
import MapVisualization from './MapVisualization'

export default function GeoInsightsDemo() {
  const [selectedRubro, setSelectedRubro] = useState('mariscos')
  const [selectedHorizonte, setSelectedHorizonte] = useState('4w')
  const [selectedSucursal, setSelectedSucursal] = useState<string | null>(null)
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null)

  const handleSimulation = (simId: string) => {
    setActiveSimulation(simId)
    setTimeout(() => setActiveSimulation(null), 5000)
  }

  return (
    <section id="geoinsights-demo" className="py-12 md:py-16 lg:py-20 bg-gradient-soft">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2.5 mb-6 shadow-soft">
            <Sparkles className="w-5 h-5 text-primary-yellow" />
            <span className="text-sm font-bold gradient-text">
              Demo Interactiva - Beta
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">GeoInsights</span>
            <br />
            Inteligencia Geográfica Avanzada
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto mb-4">
            Visualiza el potencial de mercado, identifica oportunidades de
            crecimiento y toma decisiones basadas en datos geográficos en
            tiempo real.
          </p>
          <p className="text-sm text-neutral-600 bg-blue-50 inline-block px-4 py-2 rounded-lg">
            💡 <span className="font-semibold">Tip:</span> Haz clic en las
            sucursales del mapa para ver detalles
          </p>
        </motion.div>

        {/* Main Demo Layout */}
        <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          {/* Map - 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-neutral-900">
                  Mapa de Mercado
                </h3>
                {activeSimulation && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold"
                  >
                    <Zap className="w-4 h-4" />
                    Simulación activa
                  </motion.div>
                )}
              </div>

              <MapVisualization
                selectedRubro={selectedRubro}
                selectedHorizonte={selectedHorizonte}
                onRubroChange={setSelectedRubro}
                onHorizonteChange={setSelectedHorizonte}
                onSucursalClick={setSelectedSucursal}
              />

              {/* Simulaciones (What-if scenarios) */}
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-sm font-semibold text-neutral-900 mb-3">
                  Simulaciones "What-If"
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {simulaciones.map((sim) => (
                    <button
                      key={sim.id}
                      onClick={() => handleSimulation(sim.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        activeSimulation === sim.id
                          ? 'border-primary-orange bg-orange-50'
                          : 'border-neutral-200 hover:border-neutral-300 bg-white'
                      }`}
                    >
                      <p className="text-sm font-semibold text-neutral-900 mb-3">
                        {sim.label}
                      </p>
                      <div className="space-y-1 text-xs text-neutral-600">
                        <div className="flex justify-between">
                          <span>VNM:</span>
                          <span className="font-bold text-green-600">
                            {sim.impacto.vnm}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Ventas:</span>
                          <span className="font-bold text-blue-600">
                            {sim.impacto.ventas}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Insights Panel - 1 column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-soft lg:sticky lg:top-24 max-h-[600px] lg:max-h-[800px] overflow-y-auto">
              <InsightsPanel
                selectedRubro={selectedRubro}
                selectedHorizonte={selectedHorizonte}
              />
            </div>
          </motion.div>
        </div>

        {/* Features Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-4 gap-6"
        >
          {[
            {
              icon: '🗺️',
              title: 'Mapa Interactivo',
              desc: 'Visualiza todas tus sucursales y zonas de mercado',
            },
            {
              icon: '📊',
              title: 'Análisis VNM',
              desc: 'Valor Neto de Mercado por zona y rubro',
            },
            {
              icon: '🎯',
              title: 'Recomendaciones IA',
              desc: 'Insights accionables basados en datos',
            },
            {
              icon: '🔮',
              title: 'Forecasting Geo',
              desc: 'Predicción de demanda por territorio',
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 text-center shadow-soft hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h4 className="font-bold text-neutral-900 mb-2">
                {feature.title}
              </h4>
              <p className="text-sm text-neutral-600">{feature.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-gradient-primary rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para revolucionar tu análisis de mercado?
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Sé de los primeros en probar GeoInsights cuando esté disponible
          </p>
          <button
            onClick={() => {
              const section = document.querySelector('#notificaciones')
              section?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-white text-primary-orange px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-all duration-200"
          >
            Solicitar acceso beta
          </button>
        </motion.div>
      </div>
    </section>
  )
}

