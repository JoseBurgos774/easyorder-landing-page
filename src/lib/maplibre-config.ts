export const MAPLIBRE_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_MAPTILER_API_KEY || "zH5JlnJ0RBGUTfHrSbkb",
  center: [
    Number(process.env.NEXT_PUBLIC_MAP_CENTER_LNG) || -107.394,
    Number(process.env.NEXT_PUBLIC_MAP_CENTER_LAT) || 24.809,
  ] as [number, number],
  zoom: Number(process.env.NEXT_PUBLIC_MAP_ZOOM) || 12,
  pitch: 0,
  bearing: 0,
  minZoom: 10,
  maxZoom: 18,
};

export const MAP_STYLES = {
  streets: `https://api.maptiler.com/maps/streets-v2/style.json?key=${MAPLIBRE_CONFIG.apiKey}`,
  satellite: `https://api.maptiler.com/maps/satellite/style.json?key=${MAPLIBRE_CONFIG.apiKey}`,
  hybrid: `https://api.maptiler.com/maps/hybrid/style.json?key=${MAPLIBRE_CONFIG.apiKey}`,
  basic: `https://api.maptiler.com/maps/basic-v2/style.json?key=${MAPLIBRE_CONFIG.apiKey}`,
};

export const CULIACAN_BOUNDS = {
  north: 24.85,
  south: 24.75,
  east: -107.35,
  west: -107.45,
};

// Colores para las zonas (matching con el sistema de colores)
export const ZONE_COLORS = {
  noroeste: "#3B82F6", // Blue
  noreste: "#06B6D4", // Cyan
  este: "#8B5CF6", // Violet
  centro: "#10B981", // Green
  oeste: "#A855F7", // Purple
  suroeste: "#F59E0B", // Orange
  sur: "#EC4899", // Pink
  sureste: "#EF4444", // Red
};

// Configuración de la leyenda del mapa
export const MAP_LEGEND = {
  heatmap: {
    title: "Valor Neto de Mercado",
    colors: ["#FFC107", "#FF8C00", "#E74C3C"],
    labels: ["Bajo", "Medio", "Alto"],
  },
  tendencias: {
    positive: "#10B981",
    negative: "#EF4444",
    neutral: "#3B82F6",
  },
};
