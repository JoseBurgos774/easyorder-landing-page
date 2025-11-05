export interface RoadmapQuarter {
  id: string;
  quarter: string;
  year: number;
  period: string;
  milestones: Milestone[];
  status: "completed" | "in-progress" | "planned";
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  features: string[];
  progress: number;
  icon: string;
}

export const roadmapData: RoadmapQuarter[] = [
  {
    id: "q2-2026",
    quarter: "Q2",
    year: 2026,
    period: "Abril - Junio 2026",
    status: "in-progress",
    milestones: [
      {
        id: "geoinsights-launch",
        title: "Lanzamiento GeoInsights",
        description:
          "Sistema de inteligencia geográfica con mapas interactivos y análisis predictivo por zonas.",
        features: [
          "Mapa interactivo de sucursales",
          "Análisis VNM por zona",
          "Forecasting geográfico",
          "Panel de recomendaciones",
        ],
        progress: 75,
        icon: "🗺️",
      },
      {
        id: "mobile-app-ios",
        title: "App iOS nativa",
        description:
          "Aplicación móvil nativa para iOS con todas las funcionalidades del sistema.",
        features: [
          "Interfaz nativa optimizada",
          "Push notifications",
          "Modo offline",
          "Sincronización en tiempo real",
        ],
        progress: 60,
        icon: "📱",
      },
    ],
  },
  {
    id: "q4-2026",
    quarter: "Q4",
    year: 2026,
    period: "Octubre - Diciembre 2026",
    status: "planned",
    milestones: [
      {
        id: "ia-inventario",
        title: "IA Predictiva de Inventario",
        description:
          "Machine Learning para predicción de demanda y optimización automática de stock.",
        features: [
          "Predicción de demanda ML",
          "Optimización automática ROP/EOQ",
          "Alertas inteligentes",
          "Análisis de estacionalidad",
        ],
        progress: 0,
        icon: "🧠",
      },
      {
        id: "fidelizacion",
        title: "Sistema de Fidelización",
        description:
          "Programa de lealtad completo con puntos, recompensas y segmentación automática.",
        features: [
          "Programa de puntos flexible",
          "Segmentación por comportamiento",
          "Campañas automatizadas",
          "Integración con redes sociales",
        ],
        progress: 0,
        icon: "🎁",
      },
      {
        id: "analytics-avanzado",
        title: "Analytics Avanzado con IA",
        description:
          "Dashboard inteligente que identifica automáticamente patrones y oportunidades.",
        features: [
          "Detección automática de tendencias",
          "Predicción de ingresos",
          "Análisis de rentabilidad",
          "Reportes personalizados",
        ],
        progress: 0,
        icon: "📊",
      },
      {
        id: "recomendaciones-ia",
        title: "Motor de Recomendaciones",
        description:
          "IA que sugiere productos personalizados basándose en historial del cliente.",
        features: [
          "Sugerencias personalizadas",
          "Upselling automático",
          "Análisis de preferencias",
          "Combos dinámicos",
        ],
        progress: 0,
        icon: "✨",
      },
    ],
  },
  {
    id: "q2-2027",
    quarter: "Q2",
    year: 2027,
    period: "Abril - Junio 2027",
    status: "planned",
    milestones: [
      {
        id: "voice-commerce",
        title: "Voice Commerce",
        description:
          "Pedidos por voz con IA y procesamiento de lenguaje natural en múltiples idiomas.",
        features: [
          "Pedidos por voz multiidioma",
          "Integración con asistentes virtuales",
          "NLP avanzado",
          "Confirmación inteligente",
        ],
        progress: 0,
        icon: "🎤",
      },
      {
        id: "analisis-sentimiento",
        title: "Análisis de Sentimiento",
        description:
          "Monitoreo de reseñas con IA y detección automática de problemas críticos.",
        features: [
          "Monitoreo en tiempo real",
          "Detección de problemas críticos",
          "Análisis de sentimiento IA",
          "Sugerencias de respuestas",
        ],
        progress: 0,
        icon: "💬",
      },
      {
        id: "mesa-inteligente",
        title: "Mesa Inteligente",
        description:
          "Gestión avanzada de mesas con predicción de rotación y optimización de capacidad.",
        features: [
          "Predicción de rotación",
          "Asignación optimizada",
          "Lista de espera inteligente",
          "Notificaciones automáticas",
        ],
        progress: 0,
        icon: "🪑",
      },
    ],
  },
  {
    id: "q4-2027",
    quarter: "Q4",
    year: 2027,
    period: "Octubre - Diciembre 2027",
    status: "planned",
    milestones: [
      {
        id: "kds-ia",
        title: "Kitchen Display System con IA",
        description:
          "Sistema inteligente de cocina que optimiza flujo y predice tiempos de preparación.",
        features: [
          "Optimización de flujo",
          "Predicción de tiempos",
          "Gestión de prioridades",
          "Análisis de eficiencia",
        ],
        progress: 0,
        icon: "🍳",
      },
      {
        id: "delivery-optimizado",
        title: "Delivery Optimizado",
        description:
          "Sistema de optimización de rutas y tiempos con predicción de demanda por zona.",
        features: [
          "Optimización de rutas",
          "Predicción de tiempos",
          "Asignación inteligente",
          "Tracking mejorado",
        ],
        progress: 0,
        icon: "🚴",
      },
      {
        id: "turnos-inteligentes",
        title: "Gestión Inteligente de Turnos",
        description:
          "Programación automática de personal basada en predicción de demanda.",
        features: [
          "Programación automática",
          "Predicción de demanda",
          "Optimización de costos",
          "Control de asistencia",
        ],
        progress: 0,
        icon: "⏰",
      },
      {
        id: "sustentabilidad",
        title: "Dashboard de Sustentabilidad",
        description:
          "Monitoreo de impacto ambiental con sugerencias para reducir huella de carbono.",
        features: [
          "Medición huella de carbono",
          "Análisis de desperdicio",
          "Proveedores sustentables",
          "Certificaciones ambientales",
        ],
        progress: 0,
        icon: "🌱",
      },
    ],
  },
];

export const getQuarterProgress = (quarter: RoadmapQuarter): number => {
  const totalProgress = quarter.milestones.reduce(
    (acc, milestone) => acc + milestone.progress,
    0
  );
  return Math.round(totalProgress / quarter.milestones.length);
};

export const getCurrentQuarter = (): RoadmapQuarter | undefined => {
  return roadmapData.find((q) => q.status === "in-progress");
};

export const getUpcomingMilestones = (): Milestone[] => {
  return roadmapData
    .flatMap((q) => q.milestones)
    .filter((m) => m.progress < 100)
    .slice(0, 5);
};
