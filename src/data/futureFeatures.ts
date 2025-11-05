import {
  BarChart3,
  Brain,
  Clock,
  Gift,
  MapPin,
  MessageSquare,
  Mic,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Utensils,
} from "lucide-react";

export type FeatureStatus = "proximamente" | "desarrollo" | "beta";

export interface FutureFeature {
  id: string;
  title: string;
  description: string;
  icon: any;
  status: FeatureStatus;
  estimatedDate: string;
  benefits: string[];
  color: string;
  isHighlight?: boolean;
}

export const futureFeatures: FutureFeature[] = [
  {
    id: "geoinsights",
    title: "GeoInsights",
    description:
      "Inteligencia geográfica avanzada con mapas interactivos, análisis de mercado por zona y recomendaciones basadas en ubicación.",
    icon: MapPin,
    status: "beta",
    estimatedDate: "Q2 2026",
    benefits: [
      "Mapa de mercado interactivo con todas tus sucursales",
      "Análisis de valor neto de mercado por zona",
      "Predicción de demanda geográfica con IA",
      "Recomendaciones de expansión y marketing por territorio",
      "Heatmaps de tendencias de consumo",
    ],
    color: "from-blue-500 to-cyan-500",
    isHighlight: true,
  },
  {
    id: "ia-inventario",
    title: "IA Predictiva de Inventario",
    description:
      "Sistema de Machine Learning que predice la demanda de productos y optimiza automáticamente tus niveles de stock.",
    icon: Brain,
    status: "desarrollo",
    estimatedDate: "Q4 2026",
    benefits: [
      "Predicción de demanda con 95% de precisión",
      "Optimización automática de punto de reorden",
      "Alertas inteligentes de reabastecimiento",
      "Reducción de merma hasta 40%",
      "Análisis de estacionalidad y tendencias",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "fidelizacion",
    title: "Sistema de Fidelización Avanzado",
    description:
      "Programa de puntos y recompensas completamente personalizable con segmentación inteligente de clientes.",
    icon: Gift,
    status: "desarrollo",
    estimatedDate: "Q4 2026",
    benefits: [
      "Programas de puntos personalizados",
      "Segmentación automática por comportamiento",
      "Campañas de marketing automatizadas",
      "Cupones y promociones dinámicas",
      "Integración con redes sociales",
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    id: "voice-commerce",
    title: "Voice Commerce",
    description:
      "Realiza pedidos por voz con inteligencia artificial avanzada y procesamiento de lenguaje natural.",
    icon: Mic,
    status: "proximamente",
    estimatedDate: "Q2 2027",
    benefits: [
      "Pedidos por voz en múltiples idiomas",
      "Integración con Alexa, Google Assistant y Siri",
      "Procesamiento de lenguaje natural avanzado",
      "Confirmación inteligente de pedidos",
      "Accesibilidad mejorada para todos",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "analisis-sentimiento",
    title: "Análisis de Sentimiento",
    description:
      "Monitoreo en tiempo real de reseñas y comentarios con detección automática de problemas y respuestas sugeridas.",
    icon: MessageSquare,
    status: "proximamente",
    estimatedDate: "Q2 2027",
    benefits: [
      "Monitoreo de reseñas en tiempo real",
      "Detección automática de problemas críticos",
      "Análisis de sentimiento con IA",
      "Sugerencias de respuestas personalizadas",
      "Dashboard de reputación online",
    ],
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "kds-ia",
    title: "Kitchen Display System con IA",
    description:
      "Sistema inteligente de visualización de cocina que optimiza el flujo de trabajo y predice tiempos de preparación.",
    icon: Utensils,
    status: "proximamente",
    estimatedDate: "Q4 2027",
    benefits: [
      "Optimización automática del flujo de cocina",
      "Predicción precisa de tiempos de preparación",
      "Gestión inteligente de prioridades",
      "Alertas de cuellos de botella",
      "Análisis de eficiencia del personal",
    ],
    color: "from-red-500 to-pink-500",
  },
  {
    id: "analytics-avanzado",
    title: "Analytics Avanzado",
    description:
      "Dashboard con IA que identifica patrones, tendencias y oportunidades de negocio automáticamente.",
    icon: BarChart3,
    status: "desarrollo",
    estimatedDate: "Q4 2026",
    benefits: [
      "Identificación automática de tendencias",
      "Predicción de ingresos futuros",
      "Análisis de rentabilidad por producto",
      "Comparativas con competencia",
      "Reportes personalizados automáticos",
    ],
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: "mesa-inteligente",
    title: "Mesa Inteligente",
    description:
      "Sistema de gestión de mesas con predicción de tiempos de rotación y optimización de capacidad.",
    icon: Users,
    status: "proximamente",
    estimatedDate: "Q2 2027",
    benefits: [
      "Predicción de tiempos de rotación",
      "Optimización automática de asignación",
      "Lista de espera inteligente",
      "Notificaciones automáticas a clientes",
      "Análisis de ocupación en tiempo real",
    ],
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: "recomendaciones-ia",
    title: "Recomendaciones Personalizadas",
    description:
      "Motor de recomendaciones con IA que sugiere productos basándose en el historial y preferencias del cliente.",
    icon: Sparkles,
    status: "desarrollo",
    estimatedDate: "Q4 2026",
    benefits: [
      "Sugerencias personalizadas por cliente",
      "Upselling y cross-selling automático",
      "Análisis de preferencias y alergias",
      "Combos dinámicos optimizados",
      "Incremento de ticket promedio hasta 25%",
    ],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "delivery-optimizado",
    title: "Delivery Optimizado con IA",
    description:
      "Sistema de optimización de rutas y tiempos de entrega con predicción de demanda por zona.",
    icon: ShoppingCart,
    status: "proximamente",
    estimatedDate: "Q4 2027",
    benefits: [
      "Optimización automática de rutas",
      "Predicción de tiempos de entrega",
      "Asignación inteligente de repartidores",
      "Tracking en tiempo real mejorado",
      "Reducción de costos de delivery hasta 30%",
    ],
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: "turnos-inteligentes",
    title: "Gestión Inteligente de Turnos",
    description:
      "Sistema de programación de personal que optimiza turnos basándose en predicción de demanda.",
    icon: Clock,
    status: "proximamente",
    estimatedDate: "Q1 2028",
    benefits: [
      "Programación automática de turnos",
      "Predicción de demanda de personal",
      "Optimización de costos laborales",
      "Control de asistencia biométrico",
      "Análisis de productividad por empleado",
    ],
    color: "from-violet-500 to-purple-500",
  },
  {
    id: "sustentabilidad",
    title: "Dashboard de Sustentabilidad",
    description:
      "Monitoreo de impacto ambiental con sugerencias para reducir huella de carbono y desperdicio.",
    icon: TrendingUp,
    status: "proximamente",
    estimatedDate: "Q1 2028",
    benefits: [
      "Medición de huella de carbono",
      "Análisis de desperdicio de alimentos",
      "Sugerencias de proveedores sustentables",
      "Certificaciones ambientales",
      "Reportes de sustentabilidad",
    ],
    color: "from-green-500 to-teal-500",
  },
];

export const getFeaturesByStatus = (status: FeatureStatus) => {
  return futureFeatures.filter((feature) => feature.status === status);
};

export const getHighlightFeatures = () => {
  return futureFeatures.filter((feature) => feature.isHighlight);
};
