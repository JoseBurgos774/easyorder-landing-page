export interface Sucursal {
  id: string;
  nombre: string;
  lat: number;
  lon: number;
  ventas: number;
  tendencia: number;
  capacidad: number;
  ticketPromedio: number;
  rating: number;
  zona: string;
}

export interface Zona {
  id: string;
  nombre: string;
  tipo: "ciudad" | "estado" | "zona";
  vnm: number;
  tendencia: number;
  participacion: number;
  color: string;
}

export interface Insight {
  id: string;
  zona: string;
  rubro: string;
  tipo: "growth" | "expansion" | "marketing" | "pricing";
  titulo: string;
  descripcion: string;
  score: number;
  confianza: number;
  acciones: string[];
  metricas: {
    label: string;
    value: string;
  }[];
}

export const rubros = [
  { id: "mariscos", label: "Mariscos" },
  { id: "sushi", label: "Sushi" },
  { id: "italiana", label: "Italiana" },
  { id: "mexicana", label: "Mexicana" },
  { id: "postres", label: "Postres" },
];

export const horizontes = [
  { id: "actual", label: "Actual" },
  { id: "4w", label: "4 Semanas" },
  { id: "3m", label: "3 Meses" },
];

// Sucursales ubicadas en Culiacán, Sinaloa
export const sucursalesMock: Sucursal[] = [
  {
    id: "suc-1",
    nombre: "Easy order Tres Ríos",
    lat: 24.825,
    lon: -107.41,
    ventas: 285000,
    tendencia: 12.5,
    capacidad: 85,
    ticketPromedio: 450,
    rating: 4.8,
    zona: "noroeste",
  },
  {
    id: "suc-2",
    nombre: "Easy order Forum Culiacán",
    lat: 24.815,
    lon: -107.395,
    ventas: 420000,
    tendencia: 18.2,
    capacidad: 92,
    ticketPromedio: 680,
    rating: 4.9,
    zona: "centro",
  },
  {
    id: "suc-3",
    nombre: "Easy order Centro Histórico",
    lat: 24.809,
    lon: -107.394,
    ventas: 310000,
    tendencia: 8.7,
    capacidad: 78,
    ticketPromedio: 520,
    rating: 4.7,
    zona: "centro",
  },
  {
    id: "suc-4",
    nombre: "Easy order Chapultepec",
    lat: 24.81,
    lon: -107.425,
    ventas: 380000,
    tendencia: 15.3,
    capacidad: 88,
    ticketPromedio: 620,
    rating: 4.8,
    zona: "oeste",
  },
  {
    id: "suc-5",
    nombre: "Easy order Desarrollo Urbano",
    lat: 24.79,
    lon: -107.39,
    ventas: 245000,
    tendencia: -2.1,
    capacidad: 65,
    ticketPromedio: 420,
    rating: 4.6,
    zona: "sureste",
  },
  {
    id: "suc-6",
    nombre: "Easy order Las Quintas",
    lat: 24.83,
    lon: -107.38,
    ventas: 298000,
    tendencia: 10.4,
    capacidad: 82,
    ticketPromedio: 485,
    rating: 4.7,
    zona: "noreste",
  },
  {
    id: "suc-7",
    nombre: "Easy order Insurgentes",
    lat: 24.805,
    lon: -107.388,
    ventas: 335000,
    tendencia: 14.8,
    capacidad: 90,
    ticketPromedio: 550,
    rating: 4.8,
    zona: "centro",
  },
  {
    id: "suc-8",
    nombre: "Easy order Zona Dorada",
    lat: 24.795,
    lon: -107.41,
    ventas: 395000,
    tendencia: 16.9,
    capacidad: 95,
    ticketPromedio: 640,
    rating: 4.9,
    zona: "suroeste",
  },
];

export const zonasMock: Zona[] = [
  {
    id: "noroeste",
    nombre: "Zona Noroeste",
    tipo: "zona",
    vnm: 520000,
    tendencia: 12.8,
    participacion: 16.2,
    color: "#3B82F6",
  },
  {
    id: "noreste",
    nombre: "Zona Noreste",
    tipo: "zona",
    vnm: 485000,
    tendencia: 15.6,
    participacion: 15.1,
    color: "#06B6D4",
  },
  {
    id: "este",
    nombre: "Zona Este",
    tipo: "zona",
    vnm: 395000,
    tendencia: 9.2,
    participacion: 12.3,
    color: "#8B5CF6",
  },
  {
    id: "centro",
    nombre: "Zona Centro",
    tipo: "zona",
    vnm: 930000,
    tendencia: 11.7,
    participacion: 29.0,
    color: "#10B981",
  },
  {
    id: "oeste",
    nombre: "Zona Oeste",
    tipo: "zona",
    vnm: 425000,
    tendencia: 14.2,
    participacion: 13.3,
    color: "#A855F7",
  },
  {
    id: "suroeste",
    nombre: "Zona Suroeste",
    tipo: "zona",
    vnm: 380000,
    tendencia: 8.4,
    participacion: 11.8,
    color: "#F59E0B",
  },
  {
    id: "sur",
    nombre: "Zona Sur",
    tipo: "zona",
    vnm: 320000,
    tendencia: 4.5,
    participacion: 10.0,
    color: "#EC4899",
  },
  {
    id: "sureste",
    nombre: "Zona Sureste",
    tipo: "zona",
    vnm: 285000,
    tendencia: -1.8,
    participacion: 8.9,
    color: "#EF4444",
  },
];

export const insightsMock: Insight[] = [
  {
    id: "ins-1",
    zona: "Zona Noreste",
    rubro: "Mariscos",
    tipo: "growth",
    titulo: "Oportunidad de crecimiento en mariscos",
    descripcion:
      "La Zona Noreste muestra un aumento sostenido del 15.6% en consumo de mariscos en las últimas 4 semanas, superando el promedio de la ciudad (+4.2%). La Zona Sureste presenta una leve caída del -1.8%.",
    score: 0.87,
    confianza: 0.82,
    acciones: [
      "Aumentar exposición en redes sociales",
      "Activar campaña en Google Maps",
      "Considerar apertura de nueva sucursal",
      "Ampliar menú de mariscos en sucursales noreste",
    ],
    metricas: [
      { label: "Tendencia Zona Noreste", value: "+15.6%" },
      { label: "Tendencia Ciudad", value: "+4.2%" },
      { label: "Tendencia Zona Sureste", value: "-1.8%" },
      { label: "VNM estimado", value: "$485,000" },
    ],
  },
  {
    id: "ins-2",
    zona: "Zona Oeste",
    rubro: "Sushi",
    tipo: "expansion",
    titulo: "Alta demanda requiere nueva sucursal",
    descripcion:
      "La Zona Oeste (Chapultepec) tiene un VNM de $425,000 y capacidad de sucursales al 88%. La distancia promedio de clientes es de 7.2 km, indicando oportunidad de expansión hacia esta zona.",
    score: 0.92,
    confianza: 0.88,
    acciones: [
      "Abrir sucursal en punto estratégico",
      "Análisis de ubicaciones óptimas",
      "Estudio de factibilidad financiera",
      "Negociación con propiedades disponibles",
    ],
    metricas: [
      { label: "VNM Zona Oeste", value: "$425,000" },
      { label: "Capacidad promedio", value: "88%" },
      { label: "Distancia promedio", value: "7.2 km" },
      { label: "ROI estimado", value: "18 meses" },
    ],
  },
  {
    id: "ins-3",
    zona: "Zona Centro",
    rubro: "Italiana",
    tipo: "marketing",
    titulo: "Incrementar presencia digital",
    descripcion:
      "La Zona Centro tiene el mayor VNM ($930,000) pero participación de mercado del 36.9% vs potencial del 45%. Análisis muestra baja visibilidad en búsquedas locales.",
    score: 0.78,
    confianza: 0.75,
    acciones: [
      "Optimizar SEO local",
      "Aumentar presupuesto en Google Ads",
      "Campaña en redes sociales dirigida",
      "Promociones especiales para zona centro",
    ],
    metricas: [
      { label: "Participación actual", value: "36.9%" },
      { label: "Potencial estimado", value: "45%" },
      { label: "Gap de mercado", value: "$205,000" },
      { label: "Visibilidad digital", value: "62%" },
    ],
  },
  {
    id: "ins-4",
    zona: "Zona Sureste",
    rubro: "Mexicana",
    tipo: "pricing",
    titulo: "Ajustar estrategia de precios",
    descripcion:
      "La Zona Sureste tiene tendencia negativa (-1.8%) con ticket promedio $420, muy por debajo del benchmark de la ciudad ($545). Oportunidad de optimizar value proposition.",
    score: 0.71,
    confianza: 0.68,
    acciones: [
      "Revisar estructura de precios",
      "Introducir combos de valor",
      "Analizar percepción de marca",
      "Campaña de comunicación de valor",
    ],
    metricas: [
      { label: "Ticket promedio Zona Sureste", value: "$420" },
      { label: "Benchmark ciudad", value: "$545" },
      { label: "Gap de precio", value: "-23%" },
      { label: "Tendencia ventas", value: "-1.8%" },
    ],
  },
  {
    id: "ins-5",
    zona: "Zona Noroeste",
    rubro: "Postres",
    tipo: "growth",
    titulo: "Tendencia alcista en categoría postres",
    descripcion:
      "Los postres en Zona Noroeste crecen 22.5%, el mayor incremento en todas las categorías. Sucursales Tres Ríos y Las Quintas lideran con ticket promedio de postres en $180.",
    score: 0.84,
    confianza: 0.79,
    acciones: [
      "Expandir menú de postres premium",
      "Cross-selling con platillos principales",
      "Campaña visual en Instagram",
      "Programa de degustación",
    ],
    metricas: [
      { label: "Crecimiento postres", value: "+22.5%" },
      { label: "Ticket promedio postre", value: "$180" },
      { label: "Attach rate", value: "42%" },
      { label: "Potencial adicional", value: "$125,000" },
    ],
  },
];

export const capasMapa = [
  { id: "sucursales", label: "Sucursales", enabled: true },
  { id: "heatmap", label: "Heatmap VNM", enabled: true },
  { id: "zonas", label: "Zonas", enabled: true },
  { id: "tendencias", label: "Tendencias", enabled: false },
];

// Datos para simulaciones
export const simulaciones = [
  {
    id: "ads-10",
    label: "+10% inversión en Ads",
    impacto: {
      vnm: "+8.5%",
      participacion: "+2.3%",
      ventas: "+$125,000",
    },
  },
  {
    id: "nueva-sucursal",
    label: "Nueva sucursal Zona Oeste",
    impacto: {
      vnm: "+15.2%",
      participacion: "+4.8%",
      ventas: "+$285,000",
    },
  },
  {
    id: "menu-expand",
    label: "Expandir menú regional",
    impacto: {
      vnm: "+6.8%",
      participacion: "+1.9%",
      ventas: "+$95,000",
    },
  },
];

// GeoJSON para polígonos de zonas de Culiacán (cobertura completa de la ciudad - 8 zonas)
export const zonasGeoJSON = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: {
        id: "noroeste",
        nombre: "Zona Noroeste",
        vnm: 520000,
        tendencia: 12.8,
        color: "#3B82F6",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.45, 24.81],
            [-107.395, 24.81],
            [-107.395, 24.86],
            [-107.45, 24.86],
            [-107.45, 24.81],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "noreste",
        nombre: "Zona Noreste",
        vnm: 485000,
        tendencia: 15.6,
        color: "#06B6D4",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.395, 24.81],
            [-107.34, 24.81],
            [-107.34, 24.86],
            [-107.395, 24.86],
            [-107.395, 24.81],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "oeste",
        nombre: "Zona Oeste",
        vnm: 425000,
        tendencia: 14.2,
        color: "#A855F7",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.45, 24.795],
            [-107.42, 24.795],
            [-107.42, 24.81],
            [-107.45, 24.81],
            [-107.45, 24.795],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "centro",
        nombre: "Zona Centro",
        vnm: 930000,
        tendencia: 11.7,
        color: "#10B981",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.42, 24.795],
            [-107.38, 24.795],
            [-107.38, 24.81],
            [-107.42, 24.81],
            [-107.42, 24.795],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "este",
        nombre: "Zona Este",
        vnm: 395000,
        tendencia: 9.2,
        color: "#8B5CF6",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.38, 24.795],
            [-107.34, 24.795],
            [-107.34, 24.81],
            [-107.38, 24.81],
            [-107.38, 24.795],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "suroeste",
        nombre: "Zona Suroeste",
        vnm: 380000,
        tendencia: 8.4,
        color: "#F59E0B",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.45, 24.76],
            [-107.42, 24.76],
            [-107.42, 24.795],
            [-107.45, 24.795],
            [-107.45, 24.76],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "sur",
        nombre: "Zona Sur",
        vnm: 320000,
        tendencia: 4.5,
        color: "#EC4899",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.42, 24.76],
            [-107.38, 24.76],
            [-107.38, 24.795],
            [-107.42, 24.795],
            [-107.42, 24.76],
          ],
        ],
      },
    },
    {
      type: "Feature" as const,
      properties: {
        id: "sureste",
        nombre: "Zona Sureste",
        vnm: 285000,
        tendencia: -1.8,
        color: "#EF4444",
      },
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [-107.38, 24.76],
            [-107.34, 24.76],
            [-107.34, 24.795],
            [-107.38, 24.795],
            [-107.38, 24.76],
          ],
        ],
      },
    },
  ],
};

// Datos para heatmap
export const heatmapData = {
  type: "FeatureCollection" as const,
  features: sucursalesMock.map((sucursal) => ({
    type: "Feature" as const,
    properties: {
      vnm: sucursal.ventas,
      nombre: sucursal.nombre,
      zona: sucursal.zona,
    },
    geometry: {
      type: "Point" as const,
      coordinates: [sucursal.lon, sucursal.lat],
    },
  })),
};
