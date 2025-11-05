'use client'

import {
    capasMapa,
    horizontes,
    rubros,
} from '@/data/geoInsightsMockData'
import { Eye, EyeOff, Layers, ZoomIn } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState } from 'react'

// Dynamic import para evitar errores de SSR
const MapContainer = dynamic(() => import('./MapContainer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-neutral-100 rounded-2xl flex items-center justify-center border-2 border-neutral-200">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-orange mx-auto mb-4" />
        <p className="text-neutral-600 font-medium">Cargando mapa de Culiacán...</p>
        <p className="text-neutral-500 text-sm mt-2">Inicializando MapLibre GL JS</p>
      </div>
    </div>
  ),
})

interface MapVisualizationProps {
  selectedRubro: string
  selectedHorizonte: string
  onRubroChange: (rubro: string) => void
  onHorizonteChange: (horizonte: string) => void
  onSucursalClick: (id: string) => void
}

export default function MapVisualization({
  selectedRubro,
  selectedHorizonte,
  onRubroChange,
  onHorizonteChange,
  onSucursalClick,
}: MapVisualizationProps) {
  const [activeLayers, setActiveLayers] = useState(
    capasMapa.filter((c) => c.enabled).map((c) => c.id)
  )

  const toggleLayer = (layerId: string) => {
    setActiveLayers((prev) =>
      prev.includes(layerId)
        ? prev.filter((id) => id !== layerId)
        : [...prev, layerId]
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Map Container */}
      <MapContainer
        selectedRubro={selectedRubro}
        selectedHorizonte={selectedHorizonte}
        activeLayers={activeLayers}
        onSucursalClick={onSucursalClick}
      />

      {/* Filtros y controles */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Rubro */}
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Rubro
          </label>
          <select
            value={selectedRubro}
            onChange={(e) => onRubroChange(e.target.value)}
            className="w-full px-4 py-2.5 border-2 border-neutral-200 rounded-lg focus:border-primary-orange focus:outline-none transition-colors bg-white"
          >
            {rubros.map((rubro) => (
              <option key={rubro.id} value={rubro.id}>
                {rubro.label}
              </option>
            ))}
          </select>
        </div>

        {/* Horizonte */}
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-2">
            Horizonte temporal
          </label>
          <select
            value={selectedHorizonte}
            onChange={(e) => onHorizonteChange(e.target.value)}
            className="w-full px-4 py-2.5 border-2 border-neutral-200 rounded-lg focus:border-primary-orange focus:outline-none transition-colors bg-white"
          >
            {horizontes.map((horizonte) => (
              <option key={horizonte.id} value={horizonte.id}>
                {horizonte.label}
              </option>
            ))}
          </select>
        </div>

        {/* Capas del mapa */}
        <div>
          <label className="block text-sm font-semibold text-neutral-700 mb-2 flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Capas del mapa
          </label>
          <div className="flex flex-wrap gap-2">
            {capasMapa.map((capa) => {
              const isActive = activeLayers.includes(capa.id)
              return (
                <button
                  key={capa.id}
                  onClick={() => toggleLayer(capa.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-primary-orange text-white shadow-md'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {isActive ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                  {capa.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Leyenda del mapa */}
      <div className="bg-white rounded-xl p-4 border-2 border-neutral-100">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-neutral-700" />
          <h4 className="text-sm font-bold text-neutral-900">Leyenda</h4>
        </div>
        <div className="grid md:grid-cols-3 gap-4 text-xs">
          {/* Tendencias */}
          <div>
            <p className="font-semibold text-neutral-700 mb-2">Tendencias</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-600 rounded-full" />
                <span className="text-neutral-600">Positiva (+%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-600 rounded-full" />
                <span className="text-neutral-600">Negativa (-%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded-full" />
                <span className="text-neutral-600">Neutral</span>
              </div>
            </div>
          </div>

          {/* Zonas */}
          <div>
            <p className="font-semibold text-neutral-700 mb-2">Zonas (8)</p>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#3B82F6] rounded border-2 border-[#3B82F6]" />
                <span className="text-neutral-600 text-xs">Noroeste</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#06B6D4] rounded border-2 border-[#06B6D4]" />
                <span className="text-neutral-600 text-xs">Noreste</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#A855F7] rounded border-2 border-[#A855F7]" />
                <span className="text-neutral-600 text-xs">Oeste</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#10B981] rounded border-2 border-[#10B981]" />
                <span className="text-neutral-600 text-xs">Centro</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#8B5CF6] rounded border-2 border-[#8B5CF6]" />
                <span className="text-neutral-600 text-xs">Este</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#F59E0B] rounded border-2 border-[#F59E0B]" />
                <span className="text-neutral-600 text-xs">Suroeste</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#EC4899] rounded border-2 border-[#EC4899]" />
                <span className="text-neutral-600 text-xs">Sur</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#EF4444] rounded border-2 border-[#EF4444]" />
                <span className="text-neutral-600 text-xs">Sureste</span>
              </div>
            </div>
          </div>

          {/* Heatmap */}
          <div>
            <p className="font-semibold text-neutral-700 mb-2">Valor Neto de Mercado</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#FFC107] rounded" />
                <span className="text-neutral-600">Bajo (&lt;$300k)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#FF8C00] rounded" />
                <span className="text-neutral-600">Medio ($300k-$400k)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#E74C3C] rounded" />
                <span className="text-neutral-600">Alto (&gt;$400k)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info adicional */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 md:p-4">
        <div className="flex gap-2 md:gap-3">
          <div className="flex-shrink-0 hidden sm:block">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <ZoomIn className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-xs md:text-sm font-semibold text-blue-900 mb-1">
              Mapa Interactivo de Culiacán, Sinaloa
            </p>
            <p className="text-xs text-blue-700 leading-relaxed">
              • Haz clic en los marcadores para ver detalles
              <br className="hidden md:block" />
              <span className="md:hidden">• Usa zoom para acercarte</span>
              <span className="hidden md:inline">• Usa los controles de zoom o el scroll para acercarte</span>
              <br className="hidden md:block" />
              <span className="hidden md:inline">• Las capas se pueden activar/desactivar desde los botones</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
