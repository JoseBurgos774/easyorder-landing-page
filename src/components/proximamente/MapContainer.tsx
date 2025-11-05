'use client'

import {
    heatmapData,
    sucursalesMock,
    zonasGeoJSON,
    type Sucursal,
} from '@/data/geoInsightsMockData'
import { MAPLIBRE_CONFIG, MAP_STYLES } from '@/lib/maplibre-config'
import { MapPin, TrendingDown, TrendingUp } from 'lucide-react'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Map, {
    Layer,
    Marker,
    NavigationControl,
    Popup,
    Source,
    type MapRef,
} from 'react-map-gl/maplibre'
import './map-styles.css'

interface MapContainerProps {
  selectedRubro: string
  selectedHorizonte: string
  activeLayers: string[]
  onSucursalClick: (id: string) => void
}

export default function MapContainer({
  selectedRubro,
  selectedHorizonte,
  activeLayers,
  onSucursalClick,
}: MapContainerProps) {
  const mapRef = useRef<MapRef>(null)
  const [selectedSucursal, setSelectedSucursal] = useState<Sucursal | null>(null)
  const [viewState, setViewState] = useState({
    longitude: MAPLIBRE_CONFIG.center[0],
    latitude: MAPLIBRE_CONFIG.center[1],
    zoom: MAPLIBRE_CONFIG.zoom,
  })
  const [isLoading, setIsLoading] = useState(true)

  // Memoize marker elements
  const markers = useMemo(() => {
    if (!activeLayers.includes('sucursales')) return null

    return sucursalesMock.map((sucursal) => {
      const getTrendColor = (tendencia: number) => {
        if (tendencia > 0) return 'text-green-600'
        if (tendencia < 0) return 'text-red-600'
        return 'text-blue-600'
      }

      const getTrendIcon = (tendencia: number) => {
        if (tendencia > 0) return TrendingUp
        if (tendencia < 0) return TrendingDown
        return MapPin
      }

      const TrendIcon = getTrendIcon(sucursal.tendencia)

      return (
        <Marker
          key={sucursal.id}
          longitude={sucursal.lon}
          latitude={sucursal.lat}
          anchor="bottom"
          onClick={(e) => {
            e.originalEvent.stopPropagation()
            setSelectedSucursal(sucursal)
            onSucursalClick(sucursal.id)
          }}
        >
          <div className="custom-marker relative">
            <MapPin
              className={`w-8 h-8 ${getTrendColor(sucursal.tendencia)}`}
              fill="currentColor"
            />
            <div className="absolute -top-2 -right-2 bg-white rounded-full p-0.5 shadow-lg">
              <TrendIcon className={`w-3 h-3 ${getTrendColor(sucursal.tendencia)}`} />
            </div>
          </div>
        </Marker>
      )
    })
  }, [activeLayers, onSucursalClick])

  // Handle map load
  const handleMapLoad = useCallback(() => {
    setIsLoading(false)
  }, [])

  // Fly to sucursal when selected
  useEffect(() => {
    if (selectedSucursal && mapRef.current) {
      mapRef.current.flyTo({
        center: [selectedSucursal.lon, selectedSucursal.lat],
        zoom: 14,
        duration: 1500,
      })
    }
  }, [selectedSucursal])

  return (
    <div className="map-container">
      {isLoading && (
        <div className="map-loading-overlay">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-orange mx-auto mb-4" />
            <p className="text-neutral-600">Cargando mapa de Culiacán...</p>
          </div>
        </div>
      )}

      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        onLoad={handleMapLoad}
        mapStyle={MAP_STYLES.streets}
        style={{ width: '100%', height: '100%' }}
        minZoom={MAPLIBRE_CONFIG.minZoom}
        maxZoom={MAPLIBRE_CONFIG.maxZoom}
        reuseMaps
        attributionControl={{ compact: true }}
      >
        {/* Navigation Controls */}
        <NavigationControl position="top-right" showCompass={false} />

        {/* Zonas Layer */}
        {activeLayers.includes('zonas') && (
          <Source id="zonas" type="geojson" data={zonasGeoJSON}>
            <Layer
              id="zonas-fill"
              type="fill"
              paint={{
                'fill-color': ['get', 'color'],
                'fill-opacity': 0.2,
              }}
            />
            <Layer
              id="zonas-outline"
              type="line"
              paint={{
                'line-color': ['get', 'color'],
                'line-width': 2,
                'line-opacity': 0.8,
              }}
            />
            <Layer
              id="zonas-labels"
              type="symbol"
              layout={{
                'text-field': ['get', 'nombre'],
                'text-size': 14,
                'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
              }}
              paint={{
                'text-color': '#1A1A1A',
                'text-halo-color': '#FFFFFF',
                'text-halo-width': 2,
              }}
            />
          </Source>
        )}

        {/* Heatmap Layer */}
        {activeLayers.includes('heatmap') && (
          <Source id="heatmap" type="geojson" data={heatmapData}>
            <Layer
              id="heatmap-layer"
              type="heatmap"
              paint={{
                'heatmap-weight': [
                  'interpolate',
                  ['linear'],
                  ['get', 'vnm'],
                  0,
                  0,
                  500000,
                  1,
                ],
                'heatmap-intensity': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  0,
                  1,
                  15,
                  3,
                ],
                'heatmap-color': [
                  'interpolate',
                  ['linear'],
                  ['heatmap-density'],
                  0,
                  'rgba(255, 193, 7, 0)',
                  0.3,
                  'rgba(255, 193, 7, 0.5)',
                  0.6,
                  'rgb(255, 140, 0)',
                  1,
                  'rgb(231, 76, 60)',
                ],
                'heatmap-radius': [
                  'interpolate',
                  ['linear'],
                  ['zoom'],
                  0,
                  5,
                  15,
                  25,
                ],
                'heatmap-opacity': 0.7,
              }}
            />
          </Source>
        )}

        {/* Markers */}
        {markers}

        {/* Popup */}
        {selectedSucursal && (
          <Popup
            longitude={selectedSucursal.lon}
            latitude={selectedSucursal.lat}
            anchor="top"
            onClose={() => setSelectedSucursal(null)}
            closeButton={true}
            closeOnClick={false}
            offset={20}
          >
            <div className="p-4">
              <h4 className="font-bold text-base mb-3 text-neutral-900">
                {selectedSucursal.nombre}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Ventas:</span>
                  <span className="font-semibold">
                    ${selectedSucursal.ventas.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Tendencia:</span>
                  <span
                    className={`font-semibold ${
                      selectedSucursal.tendencia > 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {selectedSucursal.tendencia > 0 ? '+' : ''}
                    {selectedSucursal.tendencia}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Capacidad:</span>
                  <span className="font-semibold">{selectedSucursal.capacidad}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Ticket promedio:</span>
                  <span className="font-semibold">
                    ${selectedSucursal.ticketPromedio}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Rating:</span>
                  <span className="font-semibold">
                    ⭐ {selectedSucursal.rating}
                  </span>
                </div>
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  )
}

